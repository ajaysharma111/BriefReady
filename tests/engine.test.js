import { describe, expect, it } from "vitest";
import { getModelFallbackSequence } from "../api/analyze.js";
import {
  analyzeRequest, detectContradictions, maskSensitiveInfo,
  mergeClientReply, verifyAIResponse, buildBrief
} from "../src/engine.js";

describe("BriefReady evidence and privacy engine", function() {
  it("masks email addresses and phone numbers before AI submission", function() {
    const result = maskSensitiveInfo("Contact ajay@example.com at +91 98765 43210");
    expect(result.redactions.emails).toBe(1);
    expect(result.redactions.phones).toBe(1);
    expect(result.maskedText).not.toContain("ajay@example.com");
    expect(result.maskedText).not.toContain("98765 43210");
  });

  it("keeps vague timing unclear and deduplicates ASAP", function() {
    const result = analyzeRequest("Build a modern website. Finish ASAP.");
    const asap = result.unclear.filter(function(item) {
      return item.text.replace(/[“”"]/g, "").toLowerCase() === "asap";
    });
    expect(asap).toHaveLength(1);
  });

  it("detects page-count contradictions and preserves both source quotes", function() {
    const result = detectContradictions("Build a one-page website. It must have separate pages for About and Contact.");
    expect(result).toHaveLength(1);
    expect(result[0].quotes).toHaveLength(2);
  });

  it("downgrades an AI claim when its exact source quote is absent", function() {
    const items = verifyAIResponse(
      { findings: [{ type: "Feature", text: "Crypto payments", quote: "Add crypto payments", status: "Confirmed" }] },
      "Create a brochure site.",
      "Create a brochure site."
    );
    expect(items[0].status).toBe("Unclear");
    expect(items[0].verified).toBe(false);
  });

  it("previews reply merges and records the client evidence", function() {
    const result = analyzeRequest("Build a brochure website.");
    const merged = mergeClientReply(result, "Our budget is ₹40,000.");
    expect(merged.changes.some(function(change) { return change.item === "Budget"; })).toBe(true);
    expect(result.missing.some(function(item) { return item.key === "budget"; })).toBe(true);
  });

  it("does not confirm a numeric value that is absent from its source quote", function() {
    const items = verifyAIResponse(
      { findings: [{ type: "Budget", text: "Budget ₹50,000", quote: "The budget is reasonable.", status: "Confirmed" }] },
      "The budget is reasonable.",
      "The budget is reasonable."
    );
    expect(items[0].status).toBe("Unclear");
    expect(items[0].verified).toBe(false);
  });

  it("recognizes a day-month-year deadline", function() {
    const result = analyzeRequest("Finish the website by 18 December 2026.");
    expect(result.missing.some(function(item) { return item.key === "deadline"; })).toBe(false);
  });

  it("creates an ordered Gemini fallback list without duplicate model names", function() {
    expect(getModelFallbackSequence("gemini-3.5-flash-lite")).toEqual([
      "gemini-3.5-flash-lite",
      "gemini-3.1-flash-lite",
      "gemini-3.8-flash"
    ]);
    expect(getModelFallbackSequence("gemini-3.1-flash-lite")).toEqual([
      "gemini-3.1-flash-lite",
      "gemini-3.8-flash"
    ]);
  });

  it("detects a conflict between excluding login and requiring sign-in", function() {
    const result = detectContradictions("Do not include login. Users must log in.");
    const conflict = result.find(function(item) { return item.id === "login-conflict"; });
    expect(conflict).toBeTruthy();
    expect(conflict.quotes).toEqual(["Do not include login.", "Users must log in."]);
  });

  it("shows distinct evidence fragments for a device conflict in one sentence", function() {
    const result = detectContradictions("Make it mobile only and desktop only.");
    const conflict = result.find(function(item) { return item.id === "device-conflict"; });
    expect(conflict).toBeTruthy();
    expect(conflict.quotes).toEqual(["mobile only", "desktop only"]);
  });

  it("does not treat an approved budget as acceptance criteria in Reply Merge", function() {
    const result = analyzeRequest("Build a brochure website.");
    const merged = mergeClientReply(result, "The approved budget is INR 40,000.");
    expect(merged.changes.map(function(change) { return change.item; })).toEqual(["Budget"]);
    expect(merged.result.missing.some(function(item) { return item.key === "acceptance"; })).toBe(true);
    const explicit = mergeClientReply(result, "The approved budget is INR 40,000. The project is accepted when all checkout tests pass.");
    expect(explicit.changes.some(function(change) { return change.item === "Acceptance criteria"; })).toBe(true);
  });

  it("keeps rejected findings out of confirmed output and records them in the brief", function() {
    const result = analyzeRequest("Build a home page.");
    result.rejected = [{ type: "Feature", text: "unrequested chat widget", quote: "none", status: "Rejected" }];
    expect(buildBrief(result, "Build a home page.")).toContain("Rejected / excluded findings");
    expect(buildBrief(result, "Build a home page.")).toContain("unrequested chat widget");
  });
});

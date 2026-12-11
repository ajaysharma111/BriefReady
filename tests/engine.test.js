import { describe, expect, it } from "vitest";
import {
  analyzeRequest, detectContradictions, maskSensitiveInfo,
  mergeClientReply, verifyAIResponse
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
});

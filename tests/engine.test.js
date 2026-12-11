import test from "node:test";
import assert from "node:assert/strict";
import {
  analyzeRequest, detectContradictions, maskSensitiveInfo,
  mergeClientReply, verifyAIResponse
} from "../src/engine.js";

test("masks email addresses and phone numbers", function() {
  const result = maskSensitiveInfo("Contact ajay@example.com at +91 98765 43210");
  assert.equal(result.redactions.emails, 1);
  assert.equal(result.redactions.phones, 1);
  assert.ok(!result.maskedText.includes("ajay@example.com"));
  assert.ok(!result.maskedText.includes("98765 43210"));
});

test("keeps vague timing unclear and avoids duplicate ASAP", function() {
  const result = analyzeRequest("Build a modern website. Finish ASAP.");
  const asap = result.unclear.filter(function(item) { return item.text.toLowerCase() === "asap"; });
  assert.equal(asap.length, 1);
});

test("detects contradictory page-count statements with both quotes", function() {
  const result = detectContradictions("Build a one-page website. It must have separate pages for About and Contact.");
  assert.equal(result.length, 1);
  assert.equal(result[0].quotes.length, 2);
});

test("downgrades AI findings whose quote is not present", function() {
  const items = verifyAIResponse({ findings: [{ type: "Feature", text: "Payments", quote: "Add crypto payments", status: "Confirmed" }] }, "Create a brochure site.", "Create a brochure site.");
  assert.equal(items[0].status, "Unclear");
  assert.equal(items[0].verified, false);
});

test("reply merge records evidence for matched missing items", function() {
  const result = analyzeRequest("Build a brochure website.");
  const merged = mergeClientReply(result, "Our budget is ₹40,000.");
  assert.ok(merged.changes.some(function(change) { return change.item === "Budget"; }));
});

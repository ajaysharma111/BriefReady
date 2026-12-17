import { describe, expect, it } from "vitest";
import {
  PROJECT_TEMPLATES, detectProjectTemplate, detectRequestLanguage,
  getTemplateQuestions, localizeClarificationQuestions, buildReplyProposals,
  applyReplyProposal, calculateReadiness, analyzeMultilingualRequest,
  mergeQuestionDrafts, mergeReplyFollowupQuestionDraft, assessDeadlineCompleteness,
  isDeadlineComplete
} from "../src/round3.js";

describe("Round 3 — Adaptive Project Templates", function() {
  it("provides the five committed template categories", function() {
    expect(Object.keys(PROJECT_TEMPLATES)).toEqual(["general", "website", "mobile", "api", "uiux"]);
  });

  it("suggests a website template from a clear website request", function() {
    expect(detectProjectTemplate("Build an e-commerce website with checkout.").templateId).toBe("website");
  });

  it("suggests an API template from backend and endpoint wording", function() {
    expect(detectProjectTemplate("Create a REST API with endpoints and a backend.").templateId).toBe("api");
  });

  it("keeps ambiguous or empty requests on the safe General template", function() {
    expect(detectProjectTemplate("Build something useful.").templateId).toBe("general");
    expect(detectProjectTemplate("").templateId).toBe("general");
  });

  it("labels all generated prompts as unconfirmed template questions", function() {
    const prompts = getTemplateQuestions("mobile", "en");
    expect(prompts.length).toBeGreaterThan(4);
    expect(prompts.every(function(item) { return item.status === "To be confirmed" && item.source === "Project template"; })).toBe(true);
  });

  it("returns localized prompts without changing their English source prompt", function() {
    const english = getTemplateQuestions("website", "en");
    const hindi = getTemplateQuestions("website", "hi");
    expect(hindi[0].prompt).not.toBe(english[0].prompt);
    expect(hindi[0].englishPrompt).toBe(english[0].prompt);
  });

  it("appends template prompts without overwriting edited client questions", function() {
    const manual = "1. Keep this manually edited question?\n2. Confirm our custom payment provider?";
    const additions = "1. [Website / E-commerce · template prompt] Which pages are required?\n2. [Website / E-commerce · template prompt] Confirm our custom payment provider?";
    const merged = mergeQuestionDrafts(manual, additions);
    expect(merged).toContain("1. Keep this manually edited question?");
    expect(merged).toContain("2. Confirm our custom payment provider?");
    expect(merged).toContain("3. [Website / E-commerce · template prompt] Which pages are required?");
    expect(merged.match(/custom payment provider/g)).toHaveLength(1);
    expect(mergeQuestionDrafts(merged, additions)).toBe(merged);
  });
});

describe("Round 3 — Reply Merge 2.0", function() {
  const result = {
    confirmed: [],
    unclear: [],
    missing: [
      { key: "budget", text: "Budget", question: "What is the budget?" },
      { key: "deadline", text: "Deadline", question: "What is the deadline?" },
      { key: "acceptance", text: "Acceptance criteria", question: "What defines done?" }
    ],
    changes: [],
    contradictions: [],
    questions: []
  };

  it("creates field-specific proposals with exact source quotations", function() {
    const reply = "Our budget is ₹40,000. The project is accepted when all checkout tests pass.";
    const proposals = buildReplyProposals(result, reply);
    expect(proposals.map(function(item) { return item.fieldKey; })).toEqual(["budget", "acceptance"]);
    expect(proposals[0].quote).toBe("Our budget is ₹40,000.");
    expect(reply.includes(proposals[0].quote)).toBe(true);
    expect(proposals[0].confidenceBand).toBe("High");
  });

  it("flags two different budget answers as a conflict", function() {
    const proposals = buildReplyProposals(result, "Our budget is ₹40,000. Our budget is ₹50,000.");
    const budget = proposals.find(function(item) { return item.fieldKey === "budget"; });
    expect(budget.status).toBe("Conflict");
    expect(budget.alternatives).toHaveLength(1);
    expect(budget.confidenceBand).toBe("Low");
  });

  it("flags incompatible deadline answers instead of choosing one", function() {
    const proposals = buildReplyProposals(result, "The delivery deadline is 18 December 2026. The delivery deadline is 20 December 2026.");
    const deadline = proposals.find(function(item) { return item.fieldKey === "deadline"; });
    expect(deadline.status).toBe("Conflict");
  });

  it("keeps date-only deadlines in clarification with medium confidence", function() {
    const proposals = buildReplyProposals(result, "The delivery deadline is 18 December 2026.");
    const deadline = proposals.find(function(item) { return item.fieldKey === "deadline"; });
    expect(deadline.status).toBe("Needs clarification");
    expect(deadline.confidenceBand).toBe("Medium");
    expect(deadline.question).toBe("What exact delivery time and time zone should apply to 18 December 2026?");
    expect(deadline.confidenceReason).toContain("delivery time and time zone");
  });

  it("accepts a complete deadline only when date, time and time zone are present", function() {
    const complete = "The delivery deadline is 18 December 2026 at 5:00 PM IST.";
    const partial = "The delivery deadline is 18 December 2026 at 5:00 PM.";
    const completeProposal = buildReplyProposals(result, complete).find(function(item) { return item.fieldKey === "deadline"; });
    const partialProposal = buildReplyProposals(result, partial).find(function(item) { return item.fieldKey === "deadline"; });
    expect(assessDeadlineCompleteness(complete).complete).toBe(true);
    expect(isDeadlineComplete(complete)).toBe(true);
    expect(completeProposal.status).toBe("Proposed");
    expect(partialProposal.status).toBe("Needs clarification");
    expect(partialProposal.question).toBe("Which time zone should apply to the delivery time for 18 December 2026?");
  });

  it("asks only for the missing time when a date and time zone are supplied", function() {
    const deadline = buildReplyProposals(result, "The delivery deadline is 18 December 2026 IST.")
      .find(function(item) { return item.fieldKey === "deadline"; });
    expect(deadline.status).toBe("Needs clarification");
    expect(deadline.question).toBe("What exact delivery time should apply on 18 December 2026?");
  });

  it("replaces generic deadline prompts with one targeted follow-up and preserves manual questions", function() {
    const existing = [
      "1. What is the exact delivery deadline, including date, time and time zone?",
      "2. What visual style defines modern?",
      "3. [General / Not sure · template prompt] What is the target delivery date and time zone?",
      "4. My custom launch question?"
    ].join("\n");
    const proposal = {
      fieldKey: "deadline",
      question: "What exact delivery time and time zone should apply to 18 December 2026?"
    };
    const updated = mergeReplyFollowupQuestionDraft(existing, proposal);
    expect(updated).toContain("1. What visual style defines modern?");
    expect(updated).toContain("2. My custom launch question?");
    expect(updated).toContain("3. What exact delivery time and time zone should apply to 18 December 2026?");
    expect(updated).not.toContain("What is the exact delivery deadline");
    expect(updated).not.toContain("What is the target delivery date and time zone?");
    expect(mergeReplyFollowupQuestionDraft(updated, proposal)).toBe(updated);
  });

  it("keeps vague budget answers in clarification instead of confirming them", function() {
    const proposals = buildReplyProposals(result, "The budget is reasonable.");
    expect(proposals[0].status).toBe("Needs clarification");
    expect(proposals[0].confidenceBand).toBe("Low");
  });

  it("does not create proposals for fields that are not open", function() {
    const closed = { ...result, missing: [{ key: "acceptance", text: "Acceptance criteria" }] };
    const proposals = buildReplyProposals(closed, "Our budget is ₹40,000. The project is accepted when all checkout tests pass.");
    expect(proposals.map(function(item) { return item.fieldKey; })).toEqual(["acceptance"]);
  });

  it("does not mutate the brief until a proposal is explicitly applied", function() {
    const proposals = buildReplyProposals(result, "Our budget is ₹40,000.");
    expect(result.missing).toHaveLength(3);
    const applied = applyReplyProposal(result, proposals[0], "₹40,000");
    expect(applied.applied).toBe(true);
    expect(applied.result.missing.some(function(item) { return item.key === "budget"; })).toBe(false);
    expect(result.missing).toHaveLength(3);
    expect(applied.result.confirmed[0].quote).toBe(proposals[0].quote);
    expect(applied.result.confirmed[0].humanReviewed).toBe(true);
  });

  it("does not apply an empty edit", function() {
    const proposals = buildReplyProposals(result, "Our budget is ₹40,000.");
    expect(applyReplyProposal(result, proposals[0], " ").applied).toBe(false);
  });

  it("calculates a reason-based readiness state without inventing a percentage", function() {
    const readiness = calculateReadiness(result, [{ status: "Conflict" }], "website");
    expect(readiness.status).toBe("Blocked");
    expect(readiness.missing).toBe(3);
    expect(readiness.pendingProposals).toBe(1);
    expect(readiness).not.toHaveProperty("score");
  });

  it("detects contradictory multilingual login instructions and keeps both quotes", function() {
    const analyzed = analyzeMultilingualRequest("लॉगिन नहीं चाहिए। लॉगिन चाहिए।");
    expect(analyzed.contradictions).toHaveLength(1);
    expect(analyzed.contradictions[0].quotes).toEqual(["लॉगिन नहीं चाहिए।", "लॉगिन चाहिए।"]);
  });
});

const evaluationCases = [
  // English — 10
  ["en", "Build a website for a local bakery."],
  ["en", "Create a mobile app for delivery drivers."],
  ["en", "We need a REST API for order status."],
  ["en", "Design a Figma prototype for a booking flow."],
  ["en", "The budget is ₹45,000."],
  ["en", "The deadline is 18 December 2026."],
  ["en", "Users must log in before checkout."],
  ["en", "Do not include login in the first release."],
  ["en", "Add online booking and payment support."],
  ["en", "Finish soon; the exact date is not decided."],
  // Hindi — 10
  ["hi", "हमें एक वेबसाइट बनानी है।"],
  ["hi", "मोबाइल ऐप बनाना है।"],
  ["hi", "हमें एक बैकएंड बनाना है।"],
  ["hi", "लॉगिन नहीं चाहिए।"],
  ["hi", "लॉगिन चाहिए।"],
  ["hi", "ऑनलाइन बुकिंग सुविधा चाहिए।"],
  ["hi", "पेमेंट सुविधा चाहिए।"],
  ["hi", "बजट ₹25,000 है।"],
  ["hi", "काम 18 दिसंबर 2026 तक चाहिए।"],
  ["hi", "काम जल्दी पूरा करें।"],
  // Marathi — 10
  ["mr", "आम्हाला वेबसाइट हवी आहे."],
  ["mr", "मोबाईल अॅप आवश्यक आहे."],
  ["mr", "बॅकएंड सेवा तयार करायची आहे."],
  ["mr", "लॉगिन आवश्यक नाही."],
  ["mr", "लॉगिन आवश्यक आहे."],
  ["mr", "ऑनलाइन बुकिंग सुविधा पाहिजे."],
  ["mr", "पेमेंट सुविधा पाहिजे."],
  ["mr", "बजेट ₹२५,००० आहे."],
  ["mr", "काम 18 डिसेंबर 2026 पर्यंत हवे आहे."],
  ["mr", "काम लवकर पूर्ण करा."],
  // Hinglish — 10
  ["hinglish", "Website banana hai for my cafe."],
  ["hinglish", "Android app banana hai for customers."],
  ["hinglish", "Backend banana hai with REST API."],
  ["hinglish", "Login nahi chahiye."],
  ["hinglish", "Login chahiye for customers."],
  ["hinglish", "Online booking chahiye."],
  ["hinglish", "Payment chahiye at checkout."],
  ["hinglish", "Budget ₹25000 hai."],
  ["hinglish", "Deadline 18 December 2026 hai."],
  ["hinglish", "Jaldi launch karna hai."]
];

describe("Round 3 — 40-case multilingual clarification evaluation", function() {
  evaluationCases.forEach(function(testCase, index) {
    const language = testCase[0];
    const source = testCase[1];
    it("case " + String(index + 1).padStart(2, "0") + " (" + language + ") detects language and preserves source", function() {
      expect(detectRequestLanguage(source)).toBe(language);
      const findings = analyzeMultilingualRequest(source);
      findings.confirmed.concat(findings.unclear).forEach(function(item) {
        expect(source.slice(item.start, item.end)).toBe(item.quote);
      });
      expect(getTemplateQuestions("general", language).length).toBeGreaterThan(0);
      const draft = localizeClarificationQuestions(["What is the target delivery date?"], language);
      expect(draft).toHaveLength(1);
      expect(source).toBe(testCase[1]);
    });
  });
});

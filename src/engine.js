export const demoRequest = "Build a modern website for our fitness studio. We need a home page, about page and contact page. It should include class schedules and an online booking feature. We will provide the logo and photos. Please finish ASAP. The site should work well on mobile.";

const VAGUE_RULES = [
  ["modern", "What visual style, examples or brand guidelines define “modern”?", ["Clean and minimal", "Bold and visual", "Match a reference website"]],
  ["simple", "What does “simple” mean: fewer steps, minimal design, or limited functionality?", ["Fewer steps", "Minimal design", "Limited functionality"]],
  ["easy", "Which user task should be easy, and what would a successful flow look like?", ["Easy navigation", "Fewer checkout steps", "A guided workflow"]],
  ["ASAP", "What is the exact delivery date and time?", ["Within 2 days", "By a specific calendar date", "Agree a milestone plan"]],
  ["quickly", "What is the target delivery date?", ["Within 1 week", "By a specific calendar date", "Agree milestone dates"]],
  ["soon", "What date should the work be delivered by?", ["This week", "Next week", "A specific calendar date"]],
  ["user-friendly", "Which users and usability expectations should the product support?", ["First-time users", "Experienced users", "Users who need accessibility support"]],
  ["professional", "Are there reference websites or brand guidelines for the expected look?", ["Corporate and restrained", "Premium and editorial", "Share a reference website"]],
  ["high-quality", "What measurable quality or acceptance criteria should be met?", ["Performance targets", "Accessibility standards", "A review checklist"]],
  ["responsive", "Which screen sizes and browsers must be supported?", ["Mobile and desktop", "Mobile, tablet and desktop", "Specific browsers and devices"]]
];

const MISSING_RULES = [
  { key: "deadline", label: "Deadline", priority: 1, question: "What is the exact delivery deadline, including date, time and time zone?", test: function(s) { return /\b(?:by|before|on|due|deadline|launch|deliver|finish)\b[^.!?]{0,70}\b(?:\d{1,2}(?:st|nd|rd|th)?[/-]\d{1,2}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{1,2}|\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+20\d{2}|\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)|monday|tuesday|wednesday|thursday|friday|saturday|sunday|202\d)\b/i.test(s); } },
  { key: "scope", label: "Scope and pages", priority: 2, question: "Are there any additional pages, user roles, workflows or deliverables beyond those listed?", test: function(s) { return /\b(home ?page|homepage|landing page|about page|contact page|pricing page|services page|dashboard|checkout|deliverables|scope)\b/i.test(s); } },
  { key: "features", label: "Core functionality", priority: 3, question: "What must each main feature do, and which features are essential for the first release?", test: function(s) { return /\b(feature|functionality|must support|booking|payment|login|search|upload|download|checkout|workflow)\b/i.test(s); } },
  { key: "budget", label: "Budget", priority: 4, question: "What is the approved project budget or budget range, and in which currency?", test: function(s) { return /(?:₹|inr|usd|\$|€|£)\s?\d|\d[\d,]*(?:\.\d+)?\s?(?:inr|rupees|usd|dollars|eur|euros)/i.test(s); } },
  { key: "content", label: "Content and assets", priority: 5, question: "Who will supply final text, images, logo and other assets, and when will they be ready?", test: function(s) { return /\b(?:we|i|client|you)\s+(?:will|can|shall)\s+(?:provide|send|supply)|(?:provide|send|supply)\s+(?:the|our|all)?\s?(?:logo|photos|images|copy|content|assets)\b/i.test(s); } },
  { key: "acceptance", label: "Acceptance criteria", priority: 6, question: "What observable checks define completion and client approval?", test: function(s) { return /\b(acceptance criteria|definition of done|done when|approved when|success criteria|sign[- ]off)\b/i.test(s); } },
  { key: "revisions", label: "Revisions", priority: 7, question: "How many review and revision rounds are included?", test: function(s) { return /\b\d+\s+(?:revision|review|feedback)\s+rounds?\b|\b(?:revision|review) rounds?:?\s*\d+/i.test(s); } },
  { key: "responsibility", label: "Responsibilities", priority: 8, question: "Who is responsible for content, approvals, testing and other dependencies?", test: function(s) { return /\b(responsible for|owner of|we will provide|client will provide|i will provide|provided by client)\b/i.test(s); } },
  { key: "ownership", label: "Ownership and handover", priority: 9, question: "Who will own the source code, domain, hosting account and final assets after handover?", test: function(s) { return /\b(source code|repository|domain|hosting|handover|ownership|own the)\b/i.test(s); } }
];

function sentenceList(source) {
  return (source.match(/[^.!?]+[.!?]?/g) || []).map(function(s) { return s.trim(); }).filter(Boolean);
}

function exactLocation(source, quote) {
  if (!quote) return -1;
  return source.toLocaleLowerCase().indexOf(quote.toLocaleLowerCase());
}

function itemFromMatch(source, match, type, status, question) {
  const start = match.index;
  const end = start + match[0].length;
  const sentence = sentenceList(source).find(function(s) { return s.toLocaleLowerCase().includes(match[0].toLocaleLowerCase()); }) || match[0];
  const sentenceStart = source.toLocaleLowerCase().indexOf(sentence.toLocaleLowerCase());
  return {
    id: type + "-" + start + "-" + match[0].toLocaleLowerCase().replace(/\W+/g, "-"),
    type: type,
    text: match[0].trim(),
    quote: sentence,
    status: status,
    question: question || "",
    start: sentenceStart >= 0 ? sentenceStart : start,
    end: sentenceStart >= 0 ? sentenceStart + sentence.length : end,
    source: "Original request",
    priority: 5
  };
}

export function maskSensitiveInfo(source) {
  let masked = String(source || "");
  let emails = 0;
  let phones = 0;
  masked = masked.replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, function() {
    emails += 1;
    return "[EMAIL REDACTED]";
  });
  masked = masked.replace(/(?:\+\d{1,3}[\s().-]?)?(?:\(?\d{2,5}\)?[\s().-]?)?\d[\d\s().-]{7,}\d/g, function(value) {
    const digits = value.replace(/\D/g, "");
    if (digits.length >= 10 && digits.length <= 15) {
      phones += 1;
      return "[PHONE REDACTED]";
    }
    return value;
  });
  return { maskedText: masked, redactions: { emails: emails, phones: phones, total: emails + phones } };
}

export function detectContradictions(source) {
  const sentences = sentenceList(source);
  const contradictions = [];
  const quotePair = function(firstSentence, secondSentence, firstPattern, secondPattern) {
    if (firstSentence === secondSentence) {
      const first = firstSentence.match(firstPattern);
      const second = secondSentence.match(secondPattern);
      return [first ? first[0] : firstSentence, second ? second[0] : secondSentence];
    }
    return [firstSentence, secondSentence];
  };

  const singlePagePattern = /\b(?:one|single|1)[ -]page\b/i;
  const multiplePagesPattern = /\b(?:separate|multiple|several)\s+(?:pages|screens)\b|\b(?:home|about|contact|pricing)\s+page\b/i;
  const singlePage = sentences.find(function(s) { return singlePagePattern.test(s); });
  const multiplePages = sentences.find(function(s) { return multiplePagesPattern.test(s); });
  if (singlePage && multiplePages) {
    contradictions.push({
      id: "scope-page-conflict",
      label: "Page-count conflict",
      issue: "The request appears to ask for one page and multiple or separately named pages.",
      quotes: quotePair(singlePage, multiplePages, singlePagePattern, multiplePagesPattern),
      question: "Should this be a single-page website or a multi-page website?"
    });
  }

  const noLoginPattern = /\b(?:no|without|exclude|do not include)\s+(?:a\s+)?login\b/i;
  const needsLoginPattern = /\b(?:login required|must log in|users?\s+(?:must|need to)\s+log in|sign in required|login is required)\b/i;
  const noLogin = sentences.find(function(s) { return noLoginPattern.test(s); });
  const needsLogin = sentences.find(function(s) { return needsLoginPattern.test(s); });
  if (noLogin && needsLogin) {
    contradictions.push({
      id: "login-conflict",
      label: "Login requirement conflict",
      issue: "One statement excludes login while another requires it.",
      quotes: quotePair(noLogin, needsLogin, noLoginPattern, needsLoginPattern),
      question: "Should users log in, or should the product work without accounts?"
    });
  }

  const mobileOnlyPattern = /\bmobile only\b/i;
  const desktopOnlyPattern = /\bdesktop only\b/i;
  const mobileOnly = sentences.find(function(s) { return mobileOnlyPattern.test(s); });
  const desktopOnly = sentences.find(function(s) { return desktopOnlyPattern.test(s); });
  if (mobileOnly && desktopOnly) {
    contradictions.push({
      id: "device-conflict",
      label: "Device-support conflict",
      issue: "The request specifies both mobile-only and desktop-only support.",
      quotes: quotePair(mobileOnly, desktopOnly, mobileOnlyPattern, desktopOnlyPattern),
      question: "Which device types must the product support?"
    });
  }

  return contradictions;
}

export function analyzeRequest(source) {
  const text = String(source || "").trim();
  const confirmed = [];
  const unclear = [];
  const missing = [];
  const rules = [
    { re: /\b(home ?page|homepage|landing page|about page|contact page|pricing page|services page|dashboard|checkout page)\b/ig, type: "Page / deliverable" },
    { re: /\b(online booking|booking|payment integration|payment|user login|login|sign[- ]?up|search|filter|upload|download|chat|contact form|class schedule|schedule)\b/ig, type: "Feature" },
    { re: /\b(mobile|responsive|desktop|tablet|ios|android|chrome|safari)\b/ig, type: "Constraint" },
    { re: /\b(?:we|i|client)\s+will\s+(?:provide|send|supply)\b[^.!?]*/ig, type: "Responsibility" },
    { re: /\b(?:ASAP|tomorrow|next week|soon|within\s+\d+\s+days?)\b/ig, type: "Timeline wording", unclear: true }
  ];

  rules.forEach(function(rule) {
    for (const match of text.matchAll(rule.re)) {
      const item = itemFromMatch(text, match, rule.type, rule.unclear ? "Unclear" : "Confirmed");
      (rule.unclear ? unclear : confirmed).push(item);
    }
  });

  VAGUE_RULES.forEach(function(rule) {
    const term = rule[0];
    const question = rule[1];
    const escaped = term.replace(/[.*+?^$()|[\]\\]/g, "\\$&");
    const re = new RegExp("\\b" + escaped + "\\b", "ig");
    for (const match of text.matchAll(re)) {
      const item = itemFromMatch(text, match, "Vague wording", "Unclear", question);
      item.options = rule[2];
      item.priority = 4;
      unclear.push(item);
    }
  });

  const seen = new Set();
  function dedupe(items) {
    return items.filter(function(item) {
      const key = item.type.toLowerCase() + "|" + item.text.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  const cleanConfirmed = dedupe(confirmed);
  const unclearSeen = new Set();
  const cleanUnclear = dedupe(unclear).filter(function(item) {
    const normalized = item.text.replace(/[“”"]/g, "").trim().toLowerCase();
    if (unclearSeen.has(normalized)) return false;
    unclearSeen.add(normalized);
    return !cleanConfirmed.some(function(c) { return c.text.toLowerCase() === normalized; });
  });

  MISSING_RULES.forEach(function(rule) {
    if (!rule.test(text)) {
      missing.push({ key: rule.key, text: rule.label, question: rule.question, priority: rule.priority, status: "Missing" });
    }
  });

  const questionCandidates = cleanUnclear.map(function(item) {
    return { text: item.question, priority: item.priority || 4 };
  }).concat(missing.map(function(item) {
    return { text: item.question, priority: item.priority };
  })).filter(function(item) { return item.text; });
  const questions = questionCandidates.sort(function(a, b) { return a.priority - b.priority; })
    .filter(function(item, index, arr) { return arr.findIndex(function(x) { return x.text === item.text; }) === index; })
    .slice(0, 5).map(function(item) { return item.text; });

  return {
    confirmed: cleanConfirmed,
    unclear: cleanUnclear,
    missing: missing,
    questions: questions,
    contradictions: detectContradictions(text),
    forks: cleanUnclear.filter(function(item) { return item.options && item.options.length; }),
    changes: []
  };
}

export function verifyAIResponse(payload, maskedSource, originalSource) {
  const findings = Array.isArray(payload && payload.findings) ? payload.findings : [];
  return findings.slice(0, 30).map(function(item, index) {
    const quote = typeof item.quote === "string" ? item.quote.trim() : "";
    const matched = Boolean(quote) && exactLocation(maskedSource, quote) >= 0;
    const claimNumbers = (String(item.text || "").match(/\d+(?:[.,]\d+)?/g) || []);
    const quoteNumbers = quote.match(/\d+(?:[.,]\d+)?/g) || [];
    const numericSupport = claimNumbers.every(function(number) { return quoteNumbers.includes(number); });
    const vagueWording = /\b(modern|simple|easy|ASAP|quickly|soon|user-friendly|professional|high-quality|responsive)\b/i.test(quote);
    const status = matched && numericSupport && !vagueWording && item.status === "Confirmed" ? "Confirmed" : "Unclear";
    const originalStart = quote ? exactLocation(originalSource, quote) : -1;
    return {
      id: "ai-" + index,
      type: typeof item.type === "string" ? item.type : "Requirement",
      text: typeof item.text === "string" ? item.text : "Unspecified requirement",
      quote: quote,
      status: status,
      question: typeof item.question === "string" ? item.question : "",
      start: originalStart,
      end: originalStart >= 0 ? originalStart + quote.length : -1,
      source: "Gemini",
      verified: Boolean(matched) && numericSupport,
      verificationNote: !matched ? "Quote not found exactly; downgraded to Unclear." : !numericSupport ? "A numeric claim was not present in the quote; downgraded to Unclear." : vagueWording ? "The quote contains vague wording and remains Unclear." : "Exact quote and numeric values checked against the redacted request."
    };
  });
}

export function mergeClientReply(result, reply) {
  const text = String(reply || "").trim();
  const lines = sentenceList(text);
  const changes = [];
  const answerPatterns = {
    deadline: /\b(?:by|before|on|due|launch|deliver|finish)\b|\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b20\d{2}\b|\b\d{1,2}[/-]\d{1,2}\b/i,
    scope: /\b(?:page|pages|screen|screens|single page|multiple pages|homepage|home page|about page|contact page)\b/i,
    features: /\b(?:feature|booking|payment|login|search|upload|download|checkout|must support)\b/i,
    budget: /(?:₹|inr|usd|\$|€|£)\s?\d|\d[\d,]*(?:\.\d+)?\s?(?:inr|rupees|usd|dollars|eur|euros)/i,
    content: /\b(?:provide|send|supply|content|copy|photos|images|logo|assets)\b/i,
    acceptance: /\b(?:acceptance criteria|definition of done|success criteria|sign[- ]off|approval criteria|approved when|accepted when|done when|complete when|all tests? pass|passes? (?:all )?(?:tests|checks|criteria))\b/i,
    revisions: /\b\d+\s+(?:revision|review|feedback)\s+rounds?\b|\b(?:one|two|three|four|five)\s+(?:revision|review)\s+rounds?\b/i,
    responsibility: /\b(?:responsible for|responsibility for|we will handle|client will handle|i will handle|you will handle|client is responsible|we are responsible|assigned to|person responsible)\b/i,
    ownership: /\b(?:own|ownership|source code|repository|domain|hosting|handover)\b/i
  };

  const remaining = [];
  const confirmed = (result.confirmed || []).slice();

  (result.missing || []).forEach(function(item) {
    const regex = answerPatterns[item.key];
    const answer = regex && lines.find(function(line) { return regex.test(line); });
    if (answer) {
      confirmed.push({
        id: "reply-" + item.key + "-" + changes.length,
        type: item.text,
        text: answer,
        quote: answer,
        status: "Confirmed",
        source: "Client reply",
        verified: true,
        start: -1,
        end: -1
      });
      changes.push({ item: item.text, before: "Missing", after: "Answered from client reply", quote: answer });
    } else {
      remaining.push(item);
    }
  });

  const unclear = (result.unclear || []).slice();
  unclear.forEach(function(item, index) {
    const word = item.text.replace(/[“”"]/g, "").trim();
    const answer = lines.find(function(line) {
      return line.toLowerCase().includes(word.toLowerCase()) || (item.options || []).some(function(option) {
        return line.toLowerCase().includes(option.toLowerCase());
      });
    });
    if (answer) {
      unclear[index] = Object.assign({}, item, { status: "Clarified in reply", source: "Client reply", replyQuote: answer });
      changes.push({ item: item.text, before: "Unclear", after: "Clarified in client reply", quote: answer });
    }
  });

  return {
    result: Object.assign({}, result, { confirmed: confirmed, missing: remaining, unclear: unclear, changes: (result.changes || []).concat(changes) }),
    changes: changes
  };
}

export function buildBrief(result, source, reply) {
  const deliverables = result.confirmed.filter(function(item) {
    return item.type === "Page / deliverable" || item.type === "Feature";
  });
  const lines = [
    "PROJECT BRIEF",
    "",
    "Project overview",
    source.trim(),
    "",
    "Confirmed requirements",
    ...(result.confirmed.length ? result.confirmed.map(function(item) {
      return "- " + item.type + ": " + item.text + (item.source === "Client reply" ? " [Client reply]" : "");
    }) : ["- No explicit requirements were confidently extracted. Review the original request."]),
    "",
    "Open items — to be confirmed",
    ...(result.unclear.length ? result.unclear.map(function(item) {
      return "- " + item.text + " (Source: “" + item.quote + "”) — " + (item.status === "Unclear" ? "clarification needed" : "reply received; human review required");
    }) : ["- No unclear wording detected by current rules."]),
    ...result.missing.map(function(item) { return "- " + item.text + ": TO BE CONFIRMED"; }),
    "",
    "Rejected / excluded findings",
    ...(result.rejected && result.rejected.length ? result.rejected.map(function(item) {
      return "- " + item.type + ": " + item.text + (item.quote ? " (Source: “" + item.quote + "”)" : "");
    }) : ["- None."]),
    "",
    "Contradictions to resolve",
    ...(result.contradictions.length ? result.contradictions.map(function(item) { return "- " + item.label + ": " + item.issue; }) : ["- None detected by current checks."]),
    "",
    "Deliverables checklist",
    ...(deliverables.length ? deliverables.map(function(item) { return "- [ ] " + item.text; }) : ["- [ ] Confirm required deliverables with the client."]),
    "",
    "Definition of done",
    "- TO BE CONFIRMED with the client."
  ];
  if (reply) lines.push("", "Client reply received", reply.trim());
  if (result.changes && result.changes.length) {
    lines.push("", "Change log");
    result.changes.forEach(function(change) {
      lines.push("- " + change.item + ": " + change.before + " → " + change.after + " (Quote: “" + change.quote + "”)");
    });
  }
  return lines.join("\n");
}

export { VAGUE_RULES, MISSING_RULES };

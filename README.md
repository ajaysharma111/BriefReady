# BriefReady — AskFirst Labs

BriefReady turns an incomplete client request into an evidence-backed, reviewable project brief. It separates confirmed requirements from unclear wording and missing decisions, drafts focused client questions, and keeps people in control of every change.

**Round 3 extends the existing Round 2 product. It does not replace the original workflow.**

## Live project

- **Application:** https://brief-ready-roan-seven.vercel.app/
- **Source repository:** https://github.com/ajaysharma111/BriefReady

## Features

### Existing request-analysis workflow
- Paste a project request and preserve the original text as the source of truth.
- Deterministic rule-based analysis works without an account or an AI key.
- Separate **Confirmed**, **Unclear**, and **Missing** requirements.
- Show exact source quotations, highlight the original wording, and identify selected scope/login/device contradictions.
- Accept, move to Unclear, or reject findings; rejected items remain recorded in the brief.
- Generate an editable brief and prioritised client questions.
- Optional Gemini structured-output analysis; users opt in before a redacted copy is sent.
- Browser-side email and phone pattern masking before optional AI requests.
- Zod validation plus exact-quote and numeric checks; unsupported AI claims remain Unclear.
- Optional local draft persistence in the browser. It is off by default and can be disabled to remove saved draft data.

### Round 3 improvement 1 — Adaptive Project Templates
Five project templates are available:
1. Website / E-commerce
2. Mobile application
3. API / Backend
4. UI/UX design
5. General / Not sure

Each template adds project-specific clarification prompts, deliverable suggestions, dependencies, and acceptance-check prompts. The app can suggest a template from request wording, or the user can select one manually. Template questions are labelled as prompts and **are never promoted to confirmed client requirements**. The prompts can be added to the editable question list.

### Round 3 improvement 2 — Reply Merge 2.0
- Analyse a client reply into per-field proposals for currently missing decisions.
- Show the target question, exact reply quotation, proposed value, qualitative confidence band, and explanation.
- Flag multiple conflicting budget or deadline values and vague/incomplete answers for clarification.
- Explicitly accept, edit and accept, reject, or draft a follow-up question for each proposal.
- Update the brief only after an approval action.
- Record accepted/rejected/restored decisions in a visible, append-only decision history.
- Restore the previous accepted brief version while retaining a history event.
- No messages are sent to clients automatically.

Reply matching is deliberately heuristic and limited to supported field patterns. A confidence band describes the matching rule, not a calibrated probability.

### Round 3 improvement 3 — Multilingual Clarification
- English, Hindi, Marathi, and Hinglish clarification language options.
- Automatic language suggestion from common script/word signals, with manual override.
- Localised template prompts and common clarification questions.
- Conservative multilingual source-signal extraction for common project terms, login instructions, booking/payment wording, amounts, dates, and relative timing.
- Original request text and extracted source quotations remain in their original script; changing question language does not rewrite the evidence.
- Gemini receives the chosen clarification language when AI assist is enabled, with instructions to preserve exact original-script quotations and numbers.

The multilingual evaluation suite contains 40 synthetic examples (10 per language). The tests verify language-routing behaviour, selected phrase extraction, exact quote preservation for extracted findings, and availability of question prompts. This is a curated regression suite, not a claim of general-purpose translation or language-understanding accuracy.

### Supporting quality layer
The Brief Quality Gate reports missing decisions, unclear findings, contradictions, and pending reply proposals. It displays reason counts and a status; it does not invent an AI confidence score or readiness percentage.

## Architecture

- **Frontend:** React 18, JavaScript, Vite, CSS, lucide-react.
- **Requirement engine:** deterministic rules in \`src/engine.js\`.
- **Round 3 logic:** template registry, multilingual phrase helpers, proposal matching, approval and readiness logic in \`src/round3.js\`.
- **Optional AI endpoint:** Vercel Serverless Function in \`api/analyze.js\`.
- **AI provider:** Google Gemini, server-side API key, explicit user opt-in, request limits, bounded retries and model fallbacks.
- **Validation:** Zod schema validation and source quote/numeric support checks.
- **Tests:** Vitest in \`tests/engine.test.js\` and \`tests/round3.test.js\`.

### Main data flow
1. User enters a request and chooses or accepts a suggested project template.
2. Local rules and supported multilingual phrase checks create findings while preserving the original source.
3. Template prompts add project-specific questions, deliverables, dependencies, and acceptance checks as unconfirmed prompts.
4. User chooses the language for the editable client questions.
5. Optional Gemini findings are validated against redacted text and exact quotes.
6. A client reply is mapped to open fields and shown as proposals.
7. The user accepts, edits, rejects, or drafts follow-up questions.
8. Approved values are added to the editable brief and visible history.

## Run locally

Requirements: Node.js 20 or later and npm.

\`\`\`bash
git clone https://github.com/ajaysharma111/BriefReady.git
cd BriefReady
npm ci
npm test
npm run build
npm run dev
\`\`\`

The deterministic request analysis and Round 3 local features work without a Gemini key. The \`/api/analyze\` route is a Vercel function; to test it locally, use the Vercel CLI after linking the project.

## Optional Gemini AI assist

1. Create a Gemini API key in Google AI Studio.
2. In Vercel → Project Settings → Environment Variables, set:
   - \`GEMINI_API_KEY\` — private API key
   - \`GEMINI_MODEL\` — optional model override
3. Apply the variable to the required deployment environments and redeploy.
4. In the app, the user must explicitly enable Gemini AI assist before the browser sends the redacted request.

Never commit a real API key. Do not send passwords or confidential information. Browser-side email and phone masking is a basic pattern-based safeguard, not full data-loss prevention.

## Known limitations

- Automatic project-template suggestion uses keyword hints. Ambiguous requests fall back to General and should be reviewed by the user.
- Multilingual extraction is conservative and phrase-based; it is not a full Hindi/Marathi/Hinglish natural-language parser. Language detection can be uncertain, especially with short or mixed-script text.
- Localised question coverage is curated. An unrecognised clarification string may retain English wording; users can edit the question before sending.
- Reply Merge 2.0 matches only supported patterns and currently missing fields. It is not a universal semantic conflict resolver; all proposals require human review.
- Conflict detection covers selected categories such as differing budgets/deadlines and incompatible one-page/multi-page scope answers.
- Decision history and draft persistence are browser-local. There is no user account, database, or cloud synchronisation.
- The original contradiction checker covers selected common patterns; it is not a complete logical contradiction engine.
- Gemini capacity, quota, or credential failures do not block the deterministic analysis workflow.
- Full development-dependency audit reports three advisories in the Vitest 3 dependency tree (one moderate, two critical); the suggested remediation requires a major Vitest 5 upgrade and was not applied without a separate compatibility review. `npm audit --omit=dev` reports zero production-dependency vulnerabilities.
- The 40 synthetic multilingual examples are regression checks, not a formal external user study or benchmark.

## Development and AI disclosure

The Round 3 changes extend the pre-existing Round 2 BriefReady application. The project uses React, Vite, lucide-react, Vitest, Zod, Vercel Functions, and the optional Google Gemini API. AI-assisted development tools were used during implementation; Google Gemini is also an optional runtime analysis provider. No API key is stored in this repository.

## Tests

\`npm test\` runs the original evidence/privacy regression tests and the Round 3 template, reply-proposal, readiness, and 40-case multilingual tests. \`npm run build\` runs the test suite and the Vite production build.


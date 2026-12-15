# BriefReady Round 3 — Pre-event preparation plan

> **PLANNING DOCUMENT ONLY — NOT ROUND 3 IMPLEMENTATION.**  
> Prepared before the official Round 3 build window. This file contains architecture notes, acceptance criteria, sequencing and test scenarios only. It does not contain feature code. Keep it on the \`round3-preparation\` branch; do not merge it into the Round 2 production baseline before the event. During the event, create a fresh implementation branch from \`main\` and record actual work with real commit timestamps.

**Team:** AskFirst Labs  
**Participant:** Ajay Sharma (solo entry)  
**Project:** BriefReady  
**Prepared:** 15 December 2026  
**Official Round 3 window:** 16 December 2026, 23:59 IST – 19 December 2026, 23:59 IST  
**Starting baseline:** public \`main\` branch, Round 2 production application

## 0. Rules and scope guard

The official event page says:
- Round 3 is a 72-hour final product-improvement round.
- The three substantial improvements named in Round 2 are required deliverables.
- The problem statement is released one hour before the round begins.
- Research, planning and discussion may happen before the round; building must happen inside the window.
- Earlier code or templates must be disclosed. Only work done during the event counts towards judging.
- AI tools, APIs, libraries and open-source components are allowed, but significant tools must be disclosed.
- Judges may ask for evidence that work was completed during the event.

Official page: https://wecodecoders.in/events/tryhackingme  
Terms: https://wecodecoders.in/terms

**Execution rule:** At 22:59 IST on 16 December, read the released problem statement and compare it to this plan. At 23:59 IST, begin implementation. If the official brief changes scope or adds constraints, follow the official brief first and map the three promised improvements to it. Do not build any of the three Round 3 feature implementations before the start time. Do not backdate commits or represent Round 2 work as Round 3 work.

## 1. Round 2 baseline — preserve and disclose

Current public baseline:
- Live app: https://brief-ready-roan-seven.vercel.app/
- Repository: https://github.com/ajaysharma111/BriefReady
- Default branch: \`main\`
- Current stack: React 18, JavaScript, Vite, CSS, lucide-react, Vercel Serverless Functions, Google Gemini API, Zod, Vitest.
- Existing test suite on the Round 2 baseline: 12 automated tests.
- Existing core features: request input and original-text preservation; rule-based analysis; optional Gemini extraction; Confirmed / Unclear / Missing findings; quotation and numeric checks; missing-decision checklist; editable brief and questions; source highlighting; individual Accept / Move to Unclear / Reject; selected contradiction checks; heuristic Reply Merge; Fork Questions; optional localStorage draft persistence; email/phone pattern masking.

**Baseline boundary:** These are Round 2 capabilities and must be described as the starting point. Round 3 credit is for demonstrable improvements made during the official window.

Keep \`main\` unchanged until kickoff. At kickoff:
1. Record the current \`main\` commit SHA in the event log.
2. Run \`npm ci\`, \`npm test\`, and \`npm run build\` against that baseline.
3. Create a new implementation branch from \`main\`, for example \`round3-final-build\`.
4. Save the event problem statement and a short scope decision note.
5. Record the tools used, including ChatGPT / AI assistance, Gemini, GitHub, Vercel and any other significant tool used.

## 2. The three promised improvements

These are the three Round 3 commitments from the Round 2 submission. Keep these as the only three headline improvements. Additional polish should strengthen these deliverables rather than distract from them.

### Improvement 1 — Adaptive Project Templates

**Problem:** A generic checklist does not ask the right questions for every project type. A website, mobile application, API and design engagement have different dependencies and definitions of done.

**Outcome:** The user chooses or confirms a project template. BriefReady adds project-specific missing-decision questions, deliverable prompts and acceptance-criteria prompts while preserving the original request as the source of truth.

**Initial template set:**
1. Website / E-commerce
2. Mobile application
3. API / Backend
4. UI/UX design
5. General / Not sure

**Template data definition (design target):**
- Stable template ID, name, description and version.
- Category hints and manual selection label.
- Template-specific missing-decision rules.
- Deliverable prompts.
- Dependency prompts.
- Acceptance-criteria prompts.
- Optional risk prompts.
- Priority and blocking/non-blocking designation.
- Example wording to help the user understand each question.

**Core rules:**
- A template may add a question or missing decision; it must never manufacture a Confirmed requirement.
- Show which questions came from the selected template.
- Let the user change the template and re-analyse without losing the original request or manually edited brief.
- If the project category is ambiguous, ask the user to choose or use General. Do not silently infer a category.
- Keep shared fields such as budget, deadline, ownership, responsibilities, revisions and definition of done available across templates.

**Template-specific content to consider:**
- Website / E-commerce: page inventory, responsive breakpoints, content and assets, CMS, hosting/domain, forms, payments, checkout, analytics, accessibility, browser support, SEO and acceptance criteria.
- Mobile application: iOS/Android scope, supported OS/device versions, authentication, offline mode, notifications, permissions, app-store release, analytics, accessibility and backend dependencies.
- API / Backend: consumers, endpoint inventory, authentication/authorization, data contracts, rate limits, error handling, versioning, uptime, observability, data retention and deployment.
- UI/UX design: target users, user journeys, brand references, design system, responsive states, accessibility, prototype fidelity, source files, handoff and acceptance criteria.

**Acceptance criteria:**
- A website request receives website-specific questions, not mobile-only questions.
- An API request receives API-specific questions, not e-commerce checkout assumptions.
- An ambiguous request can stay General until a human chooses.
- Unmentioned fields remain Missing / To be confirmed.
- Switching templates does not delete the original request or promote prompts to facts.
- Template-generated questions can be edited and copied.

### Improvement 2 — Reply Merge 2.0

**Problem:** The Round 2 merge uses heuristic matching. A reply sentence can be associated with the wrong open decision, vague responses can be over-interpreted, and conflicting answers need stronger handling.

**Outcome:** Convert a client reply into evidence-linked, per-question proposals. Every proposal is individually reviewed before the project brief changes.

**Proposal data model (design target):**
- \`proposalId\`: stable unique identifier.
- \`questionId\`: the exact open question this may answer.
- \`fieldKey\`: deadline, budget, scope, content, acceptance, revisions, ownership, responsibility or a template-specific key.
- \`replyQuote\`: exact contiguous quotation from the client reply.
- \`proposedValue\`: concise candidate answer, not yet confirmed.
- \`confidenceBand\`: High / Medium / Low, with an explanation. Do not display fake precision or unsupported numeric confidence.
- \`status\`: Proposed / Needs clarification / Conflict / Accepted / Rejected.
- \`previousValue\`: current value before the reply.
- \`replyVersion\`: identifier for the reply version that produced the proposal.
- \`createdAt\`: real timestamp.
- \`evidenceCheck\`: exact quote and numeric support verification status.

**Required user flow:**
1. Paste the client's reply.
2. Split it into source-preserving sentences.
3. Map each sentence to a specific unanswered question/field.
4. Show exact quotation, proposed value, target field, confidence band and explanation.
5. Flag multiple incompatible answers as Conflict.
6. Flag vague or incomplete responses as Needs clarification.
7. Let the user Accept, Edit & Accept, Reject or draft a follow-up question for each item.
8. Update the brief only after explicit approval.
9. Add an append-only history item containing before, after, quote, user decision and timestamp.
10. Support restoring a previous brief version without silently deleting the history.

**Safety rules:**
- A sentence about an approved budget must not satisfy acceptance criteria merely because it contains the word “approved”.
- One budget answer must not answer a deadline or ownership question.
- Two different deadlines in the same reply must create a conflict, not an arbitrary winner.
- A vague answer such as “soon”, “reasonable” or “as usual” remains unresolved.
- A quotation must be present exactly in the client reply before it can support a proposal.
- No message is sent to the client automatically.

**Acceptance criteria:**
- A reply that only answers budget updates only the budget proposal.
- Conflicting deadlines are surfaced with both quotations.
- Vague answers remain Needs clarification.
- A user can accept one proposal and reject another.
- Every accepted change retains its original reply quotation and previous value.
- Undo/restore leaves an auditable history.
- The original project request is never mutated by Reply Merge.

### Improvement 3 — Multilingual Clarification

**Problem:** Clients may write in Hindi, Marathi, English or Hinglish. Translation can lose negation, dates, amounts or intent; translated quotations cannot be used as proof of what the client actually wrote.

**Outcome:** Analyse requests and generate clarification questions in English, Hindi, Marathi and Hinglish while preserving exact original evidence.

**Language control design:**
- Auto-detect
- English
- Hindi (हिन्दी)
- Marathi (मराठी)
- Hinglish (Romanised Hindi + English mix)

**Required behaviour:**
- Preserve the original request byte-for-byte / text-for-text as the source of truth.
- Preserve source quotations exactly, in their original script and language. Never translate an evidence quote.
- Generate clarification questions in the selected or confirmed language.
- Allow switching the question language without changing original source text or quotations.
- Keep Hinglish Romanisation when requested; do not automatically convert it to Devanagari.
- If language detection is uncertain, ask the user to choose.
- Mask email and phone patterns in the browser before optional Gemini submission.
- Keep Zod validation, exact quote verification, numeric checks and conservative downgrade-to-Unclear behaviour.
- Keep names, dates, amounts, currency and negation unchanged.
- Use Unicode-safe normalization carefully; do not normalize away meaningful characters or script distinctions.

**Acceptance criteria:**
- Hindi input produces Hindi questions and exact Hindi source quotations.
- Marathi input produces Marathi questions and exact Marathi source quotations.
- Hinglish input can retain Romanised wording and generate Hinglish questions.
- Mixed-language input does not have evidence quotes translated.
- Dates, numbers, currency and negative instructions are preserved.
- A quote mismatch or uncertain language is marked Unclear and routed to human review.

**Evaluation set:** Build at least 40 labelled synthetic requests during the event: 10 English, 10 Hindi, 10 Marathi and 10 Hinglish. Include clear requirements, vague wording, missing decisions, negation, dates, money, mixed scripts, and contradictions. Record expected language, expected exact quote, expected classification and expected clarification question. Report actual results; do not claim accuracy without measured results.

## 3. One cross-cutting differentiator — Evidence & Readiness Gate

This is a supporting quality layer for the three commitments, not a fourth headline Round 3 promise.

Create a concise **Brief Quality Gate** that shows:
- Number of requirements backed by source quotations.
- Number of unanswered blocking decisions.
- Number of unresolved contradictions.
- Number of Reply Merge proposals awaiting human review.
- Selected template and template-specific gaps.
- Whether acceptance criteria have been captured.
- Which requirements have owner / responsibility and deadline.

Avoid a made-up “AI confidence score” or unvalidated readiness percentage. Use clear states such as **Blocked**, **Needs review**, and **Ready for client confirmation**, with the reasons listed.

Why it helps: judges can immediately see that BriefReady is not just generating a document; it is helping users decide whether the scope is sufficiently understood to begin work.

## 4. Architecture plan — extend, do not rewrite

Current files to extend during the event:
- \`src/engine.js\`: template registry, template-specific rules, Reply Merge 2.0 proposal pipeline, language-aware evidence helpers and readiness calculations.
- \`src/App.jsx\`: template selection, template provenance, proposal review and history, language selector, readiness panel.
- \`api/analyze.js\`: language-aware structured-output prompt/schema and verification while retaining server-side API key handling, request limits, timeout, retries and fallback.
- \`tests/engine.test.js\`: template, merge, multilingual and readiness regression tests.
- \`src/style.css\`: responsive layout for the new controls and panels.
- \`README.md\`: update only after the event implementation is real; include actual stack, supported languages, limits, setup and AI/tool disclosure.

Keep the current React + JavaScript + Vite + CSS + Vercel + Gemini + Zod + Vitest stack unless the official brief creates a specific need to change it. Do not add a database or external service unless it solves a demonstrated Round 3 requirement and can be tested within 72 hours.

## 5. Suggested 72-hour schedule

The official window runs 16 Dec 23:59 to 19 Dec 23:59 IST. Reconcile this schedule with the actual Round 3 problem statement released one hour before the start.

| Window | Focus | Required exit condition |
|---|---|---|
| 16 Dec 23:59 – 17 Dec 02:00 | Kickoff, statement mapping, baseline and event branch | Problem statement mapped to three improvements; baseline tests/build recorded |
| 17 Dec 02:00 – 17 Dec 12:00 | Adaptive Project Templates | Five template paths selectable; questions remain unconfirmed; tests pass |
| 17 Dec 12:00 – 17 Dec 16:00 | Template integration and quality gate | Template-specific missing decisions and readiness reasons visible |
| 17 Dec 16:00 – 18 Dec 04:00 | Reply Merge 2.0 engine and UI | Per-question proposals, conflicts, explicit approval and history work |
| 18 Dec 04:00 – 18 Dec 08:00 | Reply Merge regression and integration | Wrong-field matches are blocked; accept/reject/restore tests pass |
| 18 Dec 08:00 – 18 Dec 18:00 | Hindi, Marathi and Hinglish pipeline | Language controls, output and exact original quote preservation work |
| 18 Dec 18:00 – 18 Dec 22:00 | Multilingual evaluation set | 40 labelled cases run; failures captured honestly |
| 18 Dec 22:00 – 19 Dec 08:00 | Full integration and regression | Three promised features work together with the original workflow |
| 19 Dec 08:00 – 19 Dec 14:00 | Browser tests, accessibility, mobile and security | No blocking browser errors; desktop/mobile and private-window checks pass |
| 19 Dec 14:00 – 19 Dec 19:00 | Reliability, deployment and fixes | Production deployment and public repository verified |
| 19 Dec 19:00 – 19 Dec 22:00 | Updated PDF and final evidence | Feature list, technical report, tests, screenshots and disclosure complete |
| 19 Dec 22:00 – 19 Dec 23:59 | Final private-window and submission checks | Every required link opens; individual entry submitted and receipt saved |

## 6. Test plan

### Adaptive Templates
- One positive example per template.
- Ambiguous category remains General / asks the user.
- A website request must not receive API-only prompts.
- A mobile request must not inherit e-commerce payment assumptions.
- Template changes do not erase request, history or edits.
- Template questions never appear as Confirmed facts.

### Reply Merge 2.0
- One clear answer to one open question.
- One reply that answers several different fields.
- Two different deadlines in the same reply.
- Two different budgets in the same reply.
- Budget sentence containing “approved” but no acceptance criteria.
- Vague “soon”, “reasonable” or “as usual” answer.
- Client reply that contradicts an already approved value.
- Accept one proposal and reject another.
- Edit & Accept; undo/restore; verify append-only history.
- Verify exact reply quote for every accepted proposal.

### Multilingual Clarification
- English, Hindi, Marathi and Hinglish inputs.
- Devanagari, Romanised Hindi and mixed scripts.
- Negation such as “login nahi chahiye” and “login hona chahiye”.
- Dates, INR amounts, quantities and names.
- Contact detail masking in each language.
- Exact quotation preservation.
- Switch output language without modifying source text.
- Quote mismatch or uncertain language safely downgrades to Unclear.

### End-to-end browser test
1. Open the public app in a private window.
2. Paste a synthetic request and select a project template.
3. Review source evidence and template-specific missing decisions.
4. Generate clarification questions.
5. Paste a synthetic client reply in Hindi, Marathi or Hinglish.
6. Preview per-question merge proposals.
7. Resolve a deliberate conflict; accept one proposal and reject another.
8. Confirm the version history and readiness gate update.
9. Copy the final brief.
10. Reload with local draft saving enabled and disabled.
11. Repeat at desktop and mobile widths.
12. Confirm no client message is sent automatically.

## 7. Top-three quality improvements (integrated, not extra headline promises)

1. **Evidence provenance everywhere:** every template prompt, AI finding and accepted reply should show whether it came from the original request, a client reply, a template, or a human edit.
2. **A clear scope-readiness gate:** list blockers and unresolved items rather than relying on a vague AI score.
3. **Measured multilingual evaluation:** show a small results table with total cases, exact-quote pass rate, classification results and unresolved failures. Include failures, not just successful examples.

These capabilities reinforce the three promised improvements and make the product easier for judges to inspect and trust.

## 8. Submission evidence to preserve

During the official window, preserve:
- Start-time baseline commit SHA and baseline test/build result.
- The exact released Round 3 problem statement and a short scope mapping.
- Real Git commits with actual timestamps; do not rebase/backdate to make work appear earlier or later.
- Test results and browser screenshots using synthetic data only.
- The 40-case multilingual evaluation set and measured results.
- Production deployment URL and public repository.
- Updated PDF explaining what was actually delivered in Round 3.
- Completed-features list, technical details, known limitations and test notes.
- Clear disclosure of Round 2 baseline, pre-existing libraries, APIs, frameworks, AI models and significant AI-assisted development tools.
- Solo contribution statement in Ajay Sharma's own words and the per-participant form submission required by the organiser.

## 9. Pre-start checklist — planning only

- [ ] Read the latest event page and the official Round 3 problem statement when it is released.
- [ ] Confirm the team fee / seat reservation and keep the payment receipt.
- [ ] Keep Round 2 \`main\` unchanged as the disclosed baseline.
- [ ] Keep this preparation document on the separate \`round3-preparation\` branch.
- [ ] Prepare synthetic English, Hindi, Marathi and Hinglish examples.
- [ ] Prepare a task board using the 72-hour schedule.
- [ ] Confirm access to GitHub, Vercel and Google AI Studio.
- [ ] Ensure API keys are stored in Vercel Secrets / local environment and never committed.
- [ ] Do not implement, commit or deploy the three Round 3 improvements before 16 Dec 2026, 23:59 IST.

---
**Reminder:** This is a planning document. It is not evidence that any Round 3 feature has been implemented. The implementation branch and final report must show what was actually built during the official event window.

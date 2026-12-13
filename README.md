# BriefReady — AskFirst Labs

BriefReady turns an incomplete project request into a reviewable project brief. It separates **Confirmed**, **Unclear**, and **Missing** items, preserves source quotations, and helps the person receiving the request ask focused follow-up questions before work begins.

## Round 2 working features

- Paste a client request and keep the original text visible.
- Deterministic rule-based analysis works without an account or an AI key.
- Detect deliverables, features, constraints, responsibilities and vague timeline wording.
- Identify missing decisions with an ordered clarification checklist.
- Detect selected scope, login and device-support contradictions, showing both source sentences.
- Click a finding to highlight the source sentence in the original request.
- Accept a finding, move it to Unclear, or reject it individually; rejected suggestions are retained in the brief.
- Generate an editable brief and prioritized client questions; copy either output.
- Fork Questions: choose among possible meanings of vague terms and copy a draft question. Choices are proposals, not confirmed requirements.
- Reply Merge: paste a client reply, preview candidate changes, review the quotations and explicitly apply the changes. The brief includes a change log.
- Optional Gemini structured-output analysis. It is off by default and requires a server-side API key.
- Optional localStorage draft persistence is off by default; when enabled, the request, result, brief, questions and reply are saved on that browser. Unchecking it removes the saved draft.
- The browser masks email addresses and phone numbers before it sends an AI request. The raw request is not sent to the AI endpoint by the client.
- The API validates model output with Zod and checks verbatim quotations. AI findings with unsupported numeric values or vague wording remain Unclear.

## Stack

- React 18 and Vite
- JavaScript modules
- Vercel Serverless Function at \`api/analyze.js\`
- Google Gemini API (optional, user opt-in)
- Zod response validation
- Vitest tests

## Run locally

\`\`\`bash
npm install
npm test
npm run build
npm run dev
\`\`\`

The Vite development server supports the deterministic local analyzer. The \`/api/analyze\` endpoint is a Vercel function; test the function locally with the Vercel CLI after linking the project.

## Gemini availability and fallback behavior

The Gemini API function uses the configured primary model first. On transient model-capacity errors (503/504), it retries the primary model once with a short backoff, then tries `gemini-3.1-flash-lite` and `gemini-3.8-flash` in order. A successful fallback is reported in the API response. Authentication and quota errors are returned directly instead of being retried as capacity errors. If every model is unavailable, the user still receives the deterministic rule-based analysis and a clear retry message.

## Enable Gemini AI assist

1. Create a Gemini API key in Google AI Studio.
2. In Vercel → Project Settings → Environment Variables, add:
   - \`GEMINI_API_KEY\` — your private key
   - \`GEMINI_MODEL\` — optional; defaults to \`gemini-3.8-flash\`
3. Apply the variables to Preview and Production, then redeploy.
4. The app defaults to rule-based mode. A user must opt in to Gemini AI assist before an API request is made.

Never commit a real API key. Do not paste secrets or highly sensitive content into the demo. Browser-side masking is a basic privacy measure, not a guarantee that every form of personal or confidential information will be detected. Local draft persistence is opt-in and stores data in that browser's local storage.

## Verification and limitations

The analyzer is deliberately conservative. A verbatim quote proves the words were present, not that the model interpreted them correctly; users must review all results. The rule-based contradiction checks cover selected common patterns and are not a complete logical contradiction engine. Reply Merge proposes matches for human review and does not automatically send anything to a client.

The in-memory API request throttle is per warm serverless instance and is not a globally coordinated rate limiter. For a public high-traffic deployment, configure Vercel Firewall or an external shared rate-limit store.

## Project links

- GitHub: https://github.com/ajaysharma111/BriefReady
- Live app: https://brief-ready-roan-seven.vercel.app

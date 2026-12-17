# Round 3 multilingual evaluation notes

## Purpose

This document describes the 40-case synthetic regression set in \`tests/round3.test.js\`. It exists to exercise the supported language-selection and source-preservation behaviour delivered in Round 3.

## Test composition

| Language | Cases |
|---|---:|
| English | 10 |
| Hindi | 10 |
| Marathi | 10 |
| Hinglish | 10 |
| **Total** | **40** |

The examples cover project categories, booking/payment wording, login required/not required, budget amounts, delivery dates, and relative timing.

## What the automated checks assert

For each sample, the suite verifies:
1. The language detector returns the expected language label for that curated sample.
2. Any extracted multilingual finding points to a contiguous exact quotation in the original source string.
3. The selected-language template-question set is available.
4. The clarification-question helper returns a question without rewriting the source string.

Additional Round 3 tests cover Hindi/Marathi/Hinglish template prompt differences, field-specific reply proposals, conflicting budget and deadline responses, vague answers, per-proposal approval, and readiness status.

## Recorded result

The Round 3 branch was run in a Node 22 Vercel Sandbox after dependency installation.

- \`tests/round3.test.js\`: 55 tests passed.
- \`tests/engine.test.js\`: 12 tests passed.
- **Total at that run: 67 tests passed, 0 failed.**
- Vite production build completed successfully after the test suite.

The final Round 3 branch was tested in a Node 22 Vercel Sandbox with a clean lockfile install. The merged production deployment also reran the repository's test-and-build pipeline: npm ci passed, 67 tests passed with 0 failures, and the Vite production build succeeded. The live production /api/analyze smoke test with Marathi language selection returned a Marathi clarification question and retained the original Marathi quote. These are automated regression and smoke-test results for the documented examples, not a general translation benchmark or proof of every end-to-end browser path.

## Important interpretation

This is a small, curated phrase-level regression set. It is **not** a statistically representative language benchmark, a translation-quality certification, or evidence that all free-form Hindi, Marathi, or Hinglish requests are understood correctly. Detection is heuristic and short/mixed-language inputs can remain ambiguous. Users must review all generated questions and evidence before sharing a brief.

Evidence quotations are never translated by the source-preservation helpers; language selection is intended to change clarification wording, not the original client text.

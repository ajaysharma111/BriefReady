
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Sparkles,
  ClipboardList,
  FileText,
  CircleHelp,
  Copy,
  Check,
  RotateCcw,
  ShieldCheck,
  ArrowRight,
  AlertTriangle,
  Quote,
  WandSparkles
} from "lucide-react";
import "./style.css";

const demo = `Build a modern website for our fitness studio. We need a home page, about page and contact page. It should include class schedules and an online booking feature. We will provide the logo and photos. Please finish ASAP. The site should work well on mobile.`;

const vaguePatterns = [
  ["modern", "What visual style, examples or brand guidelines define “modern”?"],
  ["simple", "What does “simple” mean here: fewer steps, minimal design, or limited functionality?"],
  ["easy", "Which user task should be easy, and what would a successful flow look like?"],
  ["ASAP", "What is the exact delivery date and time?"],
  ["quickly", "What is the target delivery date?"],
  ["soon", "What date should the work be delivered by?"],
  ["user-friendly", "Which users and usability expectations should the product support?"],
  ["professional", "Are there reference websites or brand guidelines for the expected look?"],
  ["high-quality", "What measurable quality or acceptance criteria should be met?"],
  ["responsive", "Which screen sizes and browsers must be supported?"]
];

const missingChecks = [
  ["deadline", /\b(by|before|on|deadline|due|finish|deliver)\b.*\b(\d{1,2}[/-]\d{1,2}|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|monday|tuesday|wednesday|thursday|friday|saturday|sunday|202\d)\b/i, "What is the exact deadline, including date and time?"],
  ["budget", /\b(budget|₹|inr|usd|\$|€|£)\b/i, "What is the project budget or budget range?"],
  ["pages", /\b(page|pages|screen|screens)\b/i, "How many pages or screens are required, and what are their names?"],
  ["content", /\b(content|copy|text|photos|images|logo|assets)\b/i, "Who will provide the final text, images, logo and other content, and by when?"],
  ["acceptance", /\b(acceptance criteria|definition of done|done when|approved when|success criteria)\b/i, "What are the acceptance criteria or definition of done?"],
  ["revisions", /\b(revision|revisions|rounds of changes|feedback round)\b/i, "How many revision rounds are included?"],
  ["ownership", /\b(own|ownership|source code|repository|domain|hosting|handover)\b/i, "Who will own the source code, domain, hosting and final assets?"],
  ["responsibility", /\b(i will|we will|client will|you will|provide|supplied by)\b/i, "Who is responsible for each remaining input, approval and dependency?"]
];

function sentenceList(text) {
  return (text.match(/[^.!?]+[.!?]?/g) || [])
    .map(s => s.trim())
    .filter(Boolean);
}

function unique(arr) {
  return [...new Set(arr)];
}

function analyzeRequest(source) {
  const sentences = sentenceList(source);
  const confirmed = [];
  const unclear = [];
  const missing = [];

  const patterns = [
    {
      re: /\b(home page|homepage|landing page|about page|contact page|pricing page|services page|dashboard|checkout page)\b/ig,
      type: "Page / deliverable"
    },
    {
      re: /\b(booking|online booking|payment|login|sign[- ]?up|search|filter|upload|download|chat|contact form|class schedule|schedule)\b/ig,
      type: "Feature"
    },
    {
      re: /\b(mobile|responsive|desktop|tablet|ios|android|chrome|safari)\b/ig,
      type: "Constraint"
    },
    {
      re: /\b(we will provide|client will provide|i will provide|provided by us|provided by client)\b[^.!?]*/ig,
      type: "Responsibility"
    },
    {
      re: /\b(by\s+\d{1,2}[/-]\d{1,2}(?:[/-]\d{2,4})?|\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+202\d|ASAP|tomorrow|next week|within\s+\d+\s+days?)\b/ig,
      type: "Timeline wording"
    }
  ];

  for (const group of patterns) {
    for (const match of source.matchAll(group.re)) {
      const phrase = match[0].trim();

      if (!phrase) continue;

      const sentence =
        sentences.find(s =>
          s.toLowerCase().includes(phrase.toLowerCase())
        ) || phrase;

      const isVague =
        /\b(ASAP|tomorrow|next week|soon|within\s+\d+\s+days?)\b/i.test(phrase);

      const item = {
        type: group.type,
        text: phrase,
        quote: sentence,
        status: isVague ? "Unclear" : "Confirmed"
      };

      (isVague ? unclear : confirmed).push(item);
    }
  }

  for (const [term, question] of vaguePatterns) {
    const match = source.match(
      new RegExp("\\b" + term + "\\b", "i")
    );

    if (match) {
      const sentence =
        sentences.find(s =>
          s.toLowerCase().includes(match[0].toLowerCase())
        ) || match[0];

     const alreadyDetected = unclear.some(
  item =>
    item.text
      .replace(/[“”"]/g, "")
      .trim()
      .toLowerCase() === match[0].toLowerCase()
);

if (!alreadyDetected) {
  unclear.push({
    type: "Vague wording",
    text: `“${match[0]}”`,
    quote: sentence,
    status: "Unclear",
    question
  });
}
    }
  }

  for (const [key, regex, question] of missingChecks) {
    if (!regex.test(source)) {
      missing.push({
        key,
        text: key[0].toUpperCase() + key.slice(1),
        question,
        status: "Missing"
      });
    }
  }

  const dedupeItems = items => {
    const seen = new Set();

    return items.filter(item => {
      const key = `${item.type}|${item.text.toLowerCase()}`;

      if (seen.has(key)) return false;

      seen.add(key);
      return true;
    });
  };

  const c = dedupeItems(confirmed);

  const u = dedupeItems(unclear).filter(
    item =>
      !c.some(
        confirmedItem =>
          confirmedItem.text.toLowerCase() ===
          item.text.toLowerCase()
      )
  );

  const questions = unique([
    ...u.map(item => item.question).filter(Boolean),
    ...missing.map(item => item.question)
  ]).slice(0, 8);

  const deliverables = c
    .filter(item =>
      ["Page / deliverable", "Feature"].includes(item.type)
    )
    .map(item => item.text);

  const brief = [
    "PROJECT BRIEF",
    "",
    "Project overview",
    source.trim(),
    "",
    "Confirmed requirements",
    ...(c.length
      ? c.map(item => `- ${item.type}: ${item.text}`)
      : [
          "- No explicit requirements were confidently extracted. Review the original request."
        ]),
    "",
    "Open items — to be confirmed",
    ...(u.length
      ? u.map(
          item =>
            `- ${item.text} (Source: “${item.quote}”)`
        )
      : [
          "- No unclear wording detected by the current rules."
        ]),
    ...missing.map(
      item => `- ${item.text}: TO BE CONFIRMED`
    ),
    "",
    "Deliverables checklist",
    ...(deliverables.length
      ? deliverables.map(item => `- [ ] ${item}`)
      : [
          "- [ ] Confirm the required deliverables with the client."
        ]),
    "",
    "Definition of done",
    "- TO BE CONFIRMED with the client."
  ].join("\n");

  return {
    confirmed: c,
    unclear: u,
    missing,
    questions,
    deliverables: unique(deliverables),
    brief
  };
}

function App() {
  const [request, setRequest] = useState(demo);

  const [result, setResult] = useState(
    () => analyzeRequest(demo)
  );

  const [active, setActive] = useState("overview");

  const [brief, setBrief] = useState(
    () => analyzeRequest(demo).brief
  );

  const [questionText, setQuestionText] = useState(
    () =>
      analyzeRequest(demo).questions
        .map((q, i) => `${i + 1}. ${q}`)
        .join("\n")
  );

  const [toast, setToast] = useState("");

  const runAnalysis = () => {
    if (!request.trim()) {
      setToast("Paste a project request first.");
      return;
    }

    const next = analyzeRequest(request);

    setResult(next);
    setBrief(next.brief);

    setQuestionText(
      next.questions
        .map((q, i) => `${i + 1}. ${q}`)
        .join("\n")
    );

    setActive("overview");

    setToast(
      "Request reviewed. Check every finding before sharing."
    );
  };

  const copy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(`${label} copied.`);
    } catch {
      setToast(
        "Clipboard unavailable. Select and copy the text manually."
      );
    }
  };

  const total =
    result.confirmed.length +
    result.unclear.length +
    result.missing.length;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <WandSparkles size={19} />
          </div>
          <div>
            <b>BriefReady</b>
            <span>by AskFirst Labs</span>
          </div>
        </div>

        <div className="side-label">WORKSPACE</div>

        <button
          className={`nav-item ${
            active === "overview" ? "selected" : ""
          }`}
          onClick={() => setActive("overview")}
        >
          <FileText size={17} /> Request review
        </button>

        <button
          className={`nav-item ${
            active === "brief" ? "selected" : ""
          }`}
          onClick={() => setActive("brief")}
        >
          <ClipboardList size={17} /> Editable brief
        </button>

        <button
          className={`nav-item ${
            active === "questions" ? "selected" : ""
          }`}
          onClick={() => setActive("questions")}
        >
          <CircleHelp size={17} /> Client questions
        </button>

        <div className="sidebar-bottom">
          <ShieldCheck size={16} />
          <span>Human-reviewed by design</span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="eyebrow">
              PROJECT CLARITY WORKSPACE
            </span>
            <h1>
              Turn vague <em>into clear.</em>
            </h1>
          </div>

          <div className="top-pill">
            <span className="live-dot"></span>
            Local demo · No account needed
          </div>
        </header>

        <section className="intro">
          <div>
            <h2>Start with the client's words.</h2>
            <p>
              Paste a project request. BriefReady separates
              what was actually said from what still needs an answer.
            </p>
          </div>

          <div className="intro-icon">
            <Sparkles size={24} />
          </div>
        </section>

        <section className="input-card">
          <div className="section-head">
            <div>
              <span className="step">01</span>
              <h3>Original project request</h3>
            </div>

            <button
              className="text-button"
              onClick={() => setRequest("")}
            >
              <RotateCcw size={14} /> Clear
            </button>
          </div>

          <textarea
            value={request}
            onChange={e => setRequest(e.target.value)}
            placeholder="Example: Build a modern website quickly..."
            rows={5}
          />

          <div className="input-footer">
            <span>
              {request.trim().length} characters · Keep confidential
              information out of this demo
            </span>

            <button
              className="primary-btn"
              onClick={runAnalysis}
            >
              <Sparkles size={16} />
              Review request
              <ArrowRight size={16} />
            </button>
          </div>
        </section>

        <div className="results-head">
          <div>
            <span className="step">02</span>
            <h2>Request review</h2>
            <p>
              Every finding is a draft for you to verify—not a
              silent assumption.
            </p>
          </div>

          <button
            className="outline-btn"
            onClick={runAnalysis}
          >
            <RotateCcw size={15} /> Re-analyze
          </button>
        </div>

        <div className="stats">
          <div className="stat confirmed">
            <span>CONFIRMED</span>
            <b>{result.confirmed.length}</b>
            <small>Found in request</small>
          </div>

          <div className="stat unclear">
            <span>UNCLEAR</span>
            <b>{result.unclear.length}</b>
            <small>Needs clarification</small>
          </div>

          <div className="stat missing">
            <span>MISSING</span>
            <b>{result.missing.length}</b>
            <small>Not specified</small>
          </div>

          <div className="stat total">
            <span>TOTAL FINDINGS</span>
            <b>{total}</b>
            <small>Review before sharing</small>
          </div>
        </div>

        {active === "overview" && (
          <div className="review-grid">
            <section className="panel">
              <div className="panel-title">
                <div>
                  <span className="status-dot green"></span>
                  <h3>Confirmed requirements</h3>
                </div>
                <span className="count">
                  {result.confirmed.length}
                </span>
              </div>

              <p className="panel-help">
                Explicit details detected in the request.
                Check the quoted source before accepting.
              </p>

              {result.confirmed.length ? (
                result.confirmed.map((item, i) => (
                  <Finding key={`c${i}`} item={item} />
                ))
              ) : (
                <Empty text="No explicit requirements detected yet." />
              )}
            </section>

            <section className="panel">
              <div className="panel-title">
                <div>
                  <span className="status-dot amber"></span>
                  <h3>Unclear wording</h3>
                </div>
                <span className="count">
                  {result.unclear.length}
                </span>
              </div>

              <p className="panel-help">
                The words appear in the request, but their
                meaning or timing is not precise.
              </p>

              {result.unclear.length ? (
                result.unclear.map((item, i) => (
                  <Finding key={`u${i}`} item={item} />
                ))
              ) : (
                <Empty text="No obvious vague terms detected." />
              )}
            </section>

            <section className="panel missing-panel">
              <div className="panel-title">
                <div>
                  <span className="status-dot red"></span>
                  <h3>Missing decisions</h3>
                </div>
                <span className="count">
                  {result.missing.length}
                </span>
              </div>

              <p className="panel-help">
                Important decisions not found in the request.
                These are not assumed facts.
              </p>

              {result.missing.length ? (
                result.missing.map((item, i) => (
                  <div className="missing-item" key={i}>
                    <b>{item.text}</b>
                    <span>TO BE CONFIRMED</span>
                    <p>{item.question}</p>
                  </div>
                ))
              ) : (
                <Empty text="No gaps detected by this checklist. Confirm with the client anyway." />
              )}
            </section>
          </div>
        )}

        {active === "brief" && (
          <section className="panel editor-panel">
            <div className="panel-title">
              <div>
                <FileText size={18} />
                <h3>Editable project brief</h3>
              </div>

              <button
                className="outline-btn small"
                onClick={() => copy(brief, "Brief")}
              >
                <Copy size={14} /> Copy brief
              </button>
            </div>

            <p className="panel-help">
              Generated from the original request. Edit any line
              before using it with a client.
            </p>

            <textarea
              className="editor"
              value={brief}
              onChange={e => setBrief(e.target.value)}
              rows={23}
            />
          </section>
        )}

        {active === "questions" && (
          <section className="panel editor-panel">
            <div className="panel-title">
              <div>
                <CircleHelp size={18} />
                <h3>Questions for the client</h3>
              </div>

              <button
                className="outline-btn small"
                onClick={() => copy(questionText, "Questions")}
              >
                <Copy size={14} /> Copy questions
              </button>
            </div>

            <p className="panel-help">
              Prioritized clarification questions based on
              unclear wording and missing decisions. Edit before sending.
            </p>

            <textarea
              className="editor"
              value={questionText}
              onChange={e => setQuestionText(e.target.value)}
              rows={14}
            />

            <div className="question-note">
              <AlertTriangle size={16} />
              No message is sent automatically. You stay in control.
            </div>
          </section>
        )}

        <section className="original-card">
          <div className="original-heading">
            <Quote size={17} />
            <b>Original request preserved</b>
            <span>Source of truth</span>
          </div>

          <p>
            {request || "Your original request will appear here."}
          </p>
        </section>

        <footer>
          <span>BRIEFREADY · ASKFIRST LABS</span>
          <span>Evidence first. Assumptions never.</span>
        </footer>
      </main>

      {toast && (
        <div
          className="toast"
          role="status"
          onAnimationEnd={() => setToast("")}
        >
          <Check size={15} />
          {toast}
          <button onClick={() => setToast("")}>×</button>
        </div>
      )}
    </div>
  );
}

function Finding({ item }) {
  return (
    <article className="finding">
      <div className="finding-top">
        <span className="type">{item.type}</span>
        <span
          className={`mini-badge ${
            item.status === "Confirmed" ? "ok" : "warn"
          }`}
        >
          {item.status}
        </span>
      </div>

      <b>{item.text}</b>

      {item.quote && (
        <div className="quote">
          <Quote size={12} />
          <span>“{item.quote}”</span>
        </div>
      )}

      {item.question && (
        <p className="suggestion">Ask: {item.question}</p>
      )}
    </article>
  );
}

function Empty({ text }) {
  return <div className="empty">{text}</div>;
}

createRoot(document.getElementById("root")).render(<App />);

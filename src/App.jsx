import React, { useEffect, useMemo, useState } from "react";
import {
  Sparkles, ClipboardList, FileText, CircleHelp, Copy, Check,
  RotateCcw, ShieldCheck, ArrowRight, AlertTriangle, Quote,
  WandSparkles, GitMerge, GitBranch, Shield, Eye, MessageSquareText
} from "lucide-react";
import {
  analyzeRequest, buildBrief, demoRequest, detectContradictions,
  maskSensitiveInfo, verifyAIResponse
} from "./engine.js";
import {
  PROJECT_TEMPLATES, TEMPLATE_LANGUAGE_OPTIONS, detectProjectTemplate,
  detectRequestLanguage, getTemplateQuestions, localizeClarificationQuestions,
  buildReplyProposals, applyReplyProposal as applyRound3ReplyProposal,
  analyzeMultilingualRequest, calculateReadiness, mergeQuestionDrafts,
  mergeReplyFollowupQuestionDraft, isDeadlineComplete
} from "./round3.js";
import "./style.css";

function loadDraftValue(key, fallback) {
  try {
    if (localStorage.getItem("briefready:remember") !== "true") return fallback;
    const stored = localStorage.getItem("briefready:" + key);
    return stored === null ? fallback : JSON.parse(stored);
  } catch {
    return fallback;
  }
}

function copyText(text, setToast, label) {
  navigator.clipboard.writeText(text)
    .then(function() { setToast(label + " copied."); })
    .catch(function() { setToast("Clipboard unavailable. Select and copy the text manually."); });
}

function FindingCard(props) {
  const item = props.item;
  const isConfirmed = item.status === "Confirmed";
  return (
    <article className={"finding finding-card " + (props.selected ? "finding-selected" : "")}>
      <div className="finding-top">
        <span className="type">{item.type}</span>
        <span className={"mini-badge " + (isConfirmed ? "ok" : "warn")}>{item.status}</span>
      </div>
      <b>{item.text}</b>
      {item.quote && <div className="quote"><Quote size={12} /><span>“{item.quote}”</span></div>}
      {item.question && <p className="suggestion">Ask: {item.question}</p>}
      {item.verificationNote && <p className="verification-note">{item.verificationNote}</p>}
      <button className="source-hint source-hint-button" type="button" onClick={props.onSelect}>Highlight source in original request</button>
      <div className="finding-actions">
        <button type="button" className="finding-action" onClick={function() { props.onStatusChange(item, isConfirmed ? "Unclear" : "Confirmed"); }}>
          {isConfirmed ? "Move to Unclear" : "Accept as Confirmed"}
        </button>
        <button type="button" className="finding-action reject" onClick={function() { props.onStatusChange(item, "Rejected"); }}>Reject finding</button>
      </div>
      {item.reviewedByUser && <p className="verification-note">Reviewed by you</p>}
    </article>
  );
}

function App() {
  const [rememberDraft, setRememberDraft] = useState(function() { try { return localStorage.getItem("briefready:remember") === "true"; } catch { return false; } });
  const [request, setRequest] = useState(function() { return loadDraftValue("request", demoRequest); });
  const [result, setResult] = useState(function() { return loadDraftValue("result", analyzeRequest(demoRequest)); });
  const [active, setActive] = useState("overview");
  const [brief, setBrief] = useState(function() { return loadDraftValue("brief", buildBrief(analyzeRequest(demoRequest), demoRequest)); });
  const [questionText, setQuestionText] = useState(function() { return loadDraftValue("questions", analyzeRequest(demoRequest).questions.map(function(q, i) { return (i + 1) + ". " + q; }).join("\n")); });
  const [aiEnabled, setAiEnabled] = useState(false);
  const [aiStatus, setAiStatus] = useState("Rule-based analysis is ready. AI is optional.");
  const [aiBusy, setAiBusy] = useState(false);
  const [redactionCount, setRedactionCount] = useState(0);
  const [selectedQuote, setSelectedQuote] = useState("");
  const [reply, setReply] = useState(function() { return loadDraftValue("reply", ""); });
  const [mergePreview, setMergePreview] = useState(null);
  const [forkChoices, setForkChoices] = useState({});
  const [templateChoice, setTemplateChoice] = useState("auto");
  const [questionLanguage, setQuestionLanguage] = useState("auto");
  const [replyProposals, setReplyProposals] = useState(function() { return loadDraftValue("replyProposals", []); });
  const [mergeHistory, setMergeHistory] = useState(function() { return loadDraftValue("mergeHistory", []); });
  const [toast, setToast] = useState("");

  const activeTemplateId = templateChoice === "auto" ? detectProjectTemplate(request).templateId : templateChoice;
  const activeQuestionLanguage = questionLanguage === "auto" ? detectRequestLanguage(request) : questionLanguage;
  const templateQuestions = getTemplateQuestions(activeTemplateId, activeQuestionLanguage);
  const readiness = calculateReadiness(result, replyProposals, activeTemplateId);
  const total = result.confirmed.length + result.unclear.length + result.missing.length;

  const makeQuestionDraft = function(nextResult, nextTemplateId, nextLanguage) {
    const base = localizeClarificationQuestions(nextResult.questions || [], nextLanguage);
    const template = getTemplateQuestions(nextTemplateId, nextLanguage).map(function(item) {
      return "[" + PROJECT_TEMPLATES[nextTemplateId].label + " · template prompt] " + item.prompt;
    });
    const combined = base.concat(template);
    return combined.filter(function(item, index) { return combined.indexOf(item) === index; })
      .map(function(item, index) { return (index + 1) + ". " + item; }).join("\n");
  };

  const updateFindingStatus = function(item, nextStatus) {
    const next = Object.assign({}, result, {
      confirmed: result.confirmed.filter(function(old) { return old.id !== item.id; }),
      unclear: result.unclear.filter(function(old) { return old.id !== item.id; }),
      rejected: (result.rejected || []).slice()
    });
    if (nextStatus === "Confirmed") {
      next.confirmed.push(Object.assign({}, item, { status: "Confirmed", reviewedByUser: true }));
    } else if (nextStatus === "Unclear") {
      next.unclear.push(Object.assign({}, item, { status: "Unclear", reviewedByUser: true }));
    } else {
      next.rejected.push(Object.assign({}, item, { status: "Rejected", reviewedByUser: true }));
    }
    setResult(next);
    setBrief(buildBrief(next, request, reply));
    setQuestionText(makeQuestionDraft(next, activeTemplateId, activeQuestionLanguage));
    setToast(nextStatus === "Rejected" ? "Finding rejected and recorded in the brief." : "Finding status updated. Review the brief before sharing.");
  };

  useEffect(function() {
    try {
      if (!rememberDraft) {
        ["remember", "request", "result", "brief", "questions", "reply", "replyProposals", "mergeHistory"].forEach(function(key) {
          localStorage.removeItem("briefready:" + key);
        });
        return;
      }
      localStorage.setItem("briefready:remember", "true");
      localStorage.setItem("briefready:request", JSON.stringify(request));
      localStorage.setItem("briefready:result", JSON.stringify(result));
      localStorage.setItem("briefready:brief", JSON.stringify(brief));
      localStorage.setItem("briefready:questions", JSON.stringify(questionText));
      localStorage.setItem("briefready:reply", JSON.stringify(reply));
      localStorage.setItem("briefready:replyProposals", JSON.stringify(replyProposals));
      localStorage.setItem("briefready:mergeHistory", JSON.stringify(mergeHistory));
    } catch (error) {
      setToast("Browser storage is unavailable. Your current work remains in this tab.");
    }
  }, [rememberDraft, request, result, brief, questionText, reply, replyProposals, mergeHistory]);


  const selectedIndex = selectedQuote ? request.toLowerCase().indexOf(selectedQuote.toLowerCase()) : -1;

  const highlightedRequest = useMemo(function() {
    if (!selectedQuote || selectedIndex < 0) return request;
    return {
      before: request.slice(0, selectedIndex),
      match: request.slice(selectedIndex, selectedIndex + selectedQuote.length),
      after: request.slice(selectedIndex + selectedQuote.length)
    };
  }, [request, selectedQuote, selectedIndex]);

  const runAnalysis = async function() {
    if (!request.trim()) {
      setToast("Paste a project request first.");
      return;
    }
    setAiBusy(true);
    setMergePreview(null);
    setReplyProposals([]);
    setMergeHistory([]);
    setForkChoices({});
    setSelectedQuote("");
    const base = analyzeRequest(request);
    const multilingual = analyzeMultilingualRequest(request);
    base.confirmed = base.confirmed.concat(multilingual.confirmed.filter(function(item) {
      return !base.confirmed.some(function(old) { return old.text === item.text && old.quote === item.quote; });
    }));
    base.unclear = base.unclear.concat(multilingual.unclear);
    base.missing = base.missing.filter(function(item) { return !multilingual.resolvedMissingKeys.includes(item.key); });
    base.contradictions = base.contradictions.concat(multilingual.contradictions);
    base.questions = base.questions.concat(multilingual.unclear.map(function(item) { return item.question; })).filter(Boolean);
    setResult(base);
    setBrief(buildBrief(base, request));
    setQuestionText(makeQuestionDraft(base, activeTemplateId, activeQuestionLanguage));
    setActive("overview");
    setAiStatus("Rule-based analysis completed.");
    if (aiEnabled) {
      const redacted = maskSensitiveInfo(request);
      setRedactionCount(redacted.redactions.total);
      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ source: redacted.maskedText, language: activeQuestionLanguage })
        });
        const data = await response.json().catch(function() { return {}; });
        if (!response.ok) throw new Error(data.error || "AI analysis is unavailable.");
        const aiFindings = verifyAIResponse(data, redacted.maskedText, request);
        const merged = Object.assign({}, base, {
          confirmed: base.confirmed.slice(),
          unclear: base.unclear.slice(),
          aiModel: data.model || "Gemini",
          aiUsed: true
        });
        aiFindings.forEach(function(item) {
          const existing = merged.confirmed.concat(merged.unclear).some(function(old) {
            return old.text.toLowerCase() === item.text.toLowerCase() || (item.quote && old.quote && old.quote.toLowerCase() === item.quote.toLowerCase());
          });
          if (!existing) {
            if (item.status === "Confirmed" && item.verified) merged.confirmed.push(item);
            else merged.unclear.push(item);
          }
        });
        setResult(merged);
        setBrief(buildBrief(merged, request));
        setQuestionText(makeQuestionDraft(merged, activeTemplateId, activeQuestionLanguage));
        setAiStatus("Gemini-assisted analysis ran. Exact quotes were checked against the redacted request; unsupported claims remain Unclear.");
        setToast("Request reviewed with AI assistance and evidence checks.");
      } catch (error) {
        const message = error && error.message ? error.message : "AI analysis is temporarily unavailable.";
        setAiStatus(message + " Rule-based results are retained.");
        setToast(message.length > 68 ? "Gemini unavailable. Rule-based review is ready." : message);
      }
    } else {
      setRedactionCount(0);
      setToast("Request reviewed. Check every finding before sharing.");
    }
    setAiBusy(false);
  };

  const chooseQuote = function(item) {
    if (item.quote) {
      setSelectedQuote(item.quote);
      setActive("overview");
    }
  };

  const copyBrief = function() { copyText(brief, setToast, "Brief"); };
  const copyQuestions = function() { copyText(questionText, setToast, "Questions"); };

  const applyReplyMerge = function() {
    if (!reply.trim()) {
      setToast("Paste the client's reply first.");
      return;
    }
    const proposals = buildReplyProposals(result, reply);
    setReplyProposals(proposals);
    if (!proposals.length) {
      setToast("No reply sentence matched a currently missing decision. No brief changes were made.");
      return;
    }
    setToast(proposals.length + " per-question proposal(s) ready for review. Nothing has been applied.");
  };

  const decideReplyProposal = function(proposal, action) {
    if (action === "reject") {
      setReplyProposals(function(old) { return old.map(function(item) { return item.id === proposal.id ? Object.assign({}, item, { status: "Rejected" }) : item; }); });
      setMergeHistory(function(old) { return old.concat([{ id: Date.now(), action: "Rejected", fieldLabel: proposal.fieldLabel, quote: proposal.quote, timestamp: new Date().toISOString() }]); });
      setToast("Proposal rejected. The project brief was not changed.");
      return;
    }
    if (action === "followup") {
      setQuestionText(function(old) { return mergeReplyFollowupQuestionDraft(old, proposal); });
      setReplyProposals(function(old) { return old.map(function(item) { return item.id === proposal.id ? Object.assign({}, item, { status: "Follow-up drafted" }) : item; }); });
      setActive("questions");
      setToast("Follow-up added to your editable client questions. Nothing was sent.");
      return;
    }
    if (action === "accept" && proposal.status !== "Proposed") {
      setToast("This item needs clarification or conflict resolution. Use Edit & Accept only after entering a clear value.");
      return;
    }
    const acceptedValue = action === "edit" ? proposal.editedValue : proposal.proposedValue;
    if (action === "edit" && proposal.fieldKey === "deadline" && proposal.status === "Needs clarification" && !isDeadlineComplete(acceptedValue)) {
      setToast("Add the missing delivery date, time and time zone before accepting this deadline.");
      return;
    }
    const applied = applyRound3ReplyProposal(result, proposal, acceptedValue);
    if (!applied.applied) {
      setToast("A non-empty value and exact client quotation are required.");
      return;
    }
    const nextBrief = buildBrief(applied.result, request, reply);
    const timestamp = new Date().toISOString();
    const event = {
      id: Date.now(), action: "Accepted", fieldLabel: proposal.fieldLabel,
      quote: proposal.quote, acceptedValue: acceptedValue, timestamp: timestamp,
      beforeResult: result, beforeBrief: brief
    };
    setMergeHistory(function(old) { return old.concat([event]); });
    setResult(applied.result);
    setBrief(nextBrief);
    setReplyProposals(function(old) { return old.map(function(item) { return item.id === proposal.id ? Object.assign({}, item, { status: "Accepted", acceptedValue: acceptedValue }) : item; }); });
    setToast("Approved reply value added to the brief with its source quote and history entry.");
  };

  const restoreLastAccepted = function() {
    const previous = mergeHistory.slice().reverse().find(function(item) { return item.action === "Accepted" && item.beforeResult; });
    if (!previous) {
      setToast("There is no accepted Reply Merge change to restore.");
      return;
    }
    setResult(previous.beforeResult);
    setBrief(previous.beforeBrief);
    setReplyProposals(function(old) { return old.map(function(item) { return item.fieldLabel === previous.fieldLabel && item.status === "Accepted" ? Object.assign({}, item, { status: "Proposed" }) : item; }); });
    setMergeHistory(function(old) { return old.concat([{ id: Date.now(), action: "Restored previous brief version", fieldLabel: previous.fieldLabel, quote: previous.quote, timestamp: new Date().toISOString() }]); });
    setToast("Previous brief version restored. The history entry was retained.");
  };

  const changeTemplate = function(value) {
    setTemplateChoice(value);
    const nextId = value === "auto" ? detectProjectTemplate(request).templateId : value;
    const outputLanguage = questionLanguage === "auto" ? detectRequestLanguage(request) : questionLanguage;
    setQuestionText(makeQuestionDraft(result, nextId, outputLanguage));
  };

  const changeQuestionLanguage = function(value) {
    setQuestionLanguage(value);
    const nextLanguage = value === "auto" ? detectRequestLanguage(request) : value;
    setQuestionText(makeQuestionDraft(result, activeTemplateId, nextLanguage));
    setToast("Client questions regenerated in the selected language. Original source quotations are unchanged.");
  };

  const forkDraft = result.forks.map(function(item) {
    const choice = forkChoices[item.id];
    return choice ? "For “" + item.text + "”, ask the client to confirm: " + choice : "";
  }).filter(Boolean).join("\n");

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><WandSparkles size={19} /></div>
          <div><b>BriefReady</b><span>by AskFirst Labs</span></div>
        </div>
        <div className="side-label">WORKSPACE</div>
        <button className={"nav-item " + (active === "overview" ? "selected" : "")} onClick={function() { setActive("overview"); }}><FileText size={17} /> Request review</button>
        <button className={"nav-item " + (active === "brief" ? "selected" : "")} onClick={function() { setActive("brief"); }}><ClipboardList size={17} /> Editable brief</button>
        <button className={"nav-item " + (active === "questions" ? "selected" : "")} onClick={function() { setActive("questions"); }}><CircleHelp size={17} /> Client questions</button>
        <button className={"nav-item " + (active === "reply" ? "selected" : "")} onClick={function() { setActive("reply"); }}><GitMerge size={17} /> Reply merge</button>
        <button className={"nav-item " + (active === "forks" ? "selected" : "")} onClick={function() { setActive("forks"); }}><GitBranch size={17} /> Fork questions</button>
        <div className="sidebar-bottom"><ShieldCheck size={16} /><span>Human-reviewed by design</span></div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><span className="eyebrow">PROJECT CLARITY WORKSPACE</span><h1>Turn vague <em>into clear.</em></h1></div>
          <div className="top-pill"><span className="live-dot"></span> No account needed</div>
        </header>

        <section className="intro">
          <div><h2>Start with the client's words.</h2><p>Paste a project request. BriefReady separates what was actually said from what still needs an answer.</p></div>
          <div className="intro-icon"><Sparkles size={24} /></div>
        </section>

        <section className="input-card">
          <div className="section-head">
            <div><span className="step">01</span><h3>Original project request</h3></div>
            <button className="text-button" onClick={function() { setRequest(""); }}><RotateCcw size={14} /> Clear</button>
          </div>
          <textarea value={request} onChange={function(e) { setRequest(e.target.value); }} placeholder="Example: Build a modern website quickly..." rows={5} maxLength={12000} />
          <div className="input-footer">
            <span>{request.trim().length} characters · Do not paste passwords or payment details.</span>
            <button className="primary-btn" onClick={runAnalysis} disabled={aiBusy}><Sparkles size={16} /> {aiBusy ? "Reviewing..." : "Review request"} <ArrowRight size={16} /></button>
          </div>
          <div className="round3-controls">
            <label>Project template
              <select value={templateChoice} onChange={function(e) { changeTemplate(e.target.value); }}>
                <option value="auto">Auto-suggest from request</option>
                {Object.keys(PROJECT_TEMPLATES).map(function(key) { return <option key={key} value={key}>{PROJECT_TEMPLATES[key].label}</option>; })}
              </select>
            </label>
            <label>Clarification language
              <select value={questionLanguage} onChange={function(e) { changeQuestionLanguage(e.target.value); }}>
                <option value="auto">Auto-detect from request</option>
                {TEMPLATE_LANGUAGE_OPTIONS.map(function(item) { return <option key={item.value} value={item.value}>{item.label}</option>; })}
              </select>
            </label>
            <div className="template-detection">
              <b>{PROJECT_TEMPLATES[activeTemplateId].label}</b>
              <span>{templateChoice === "auto" ? "Auto-suggested from wording; choose another template when needed." : "Selected by you."} Questions: {activeQuestionLanguage === "hi" ? "Hindi" : activeQuestionLanguage === "mr" ? "Marathi" : activeQuestionLanguage === "hinglish" ? "Hinglish" : "English"}. Original evidence quotes remain unchanged.</span>
            </div>
          </div>
          <div className="template-prompts">
            <div className="panel-title"><div><ClipboardList size={16} /><h3>Adaptive template prompts</h3></div><span className="count">{templateQuestions.length} questions</span></div>
            <p className="panel-help">{PROJECT_TEMPLATES[activeTemplateId].description} Source: project template, not client evidence.</p>
            <ul>{templateQuestions.map(function(item) { return <li key={item.key}>{item.prompt}</li>; })}</ul>
            <div className="template-extra">
              <b>Deliverables to agree:</b> {PROJECT_TEMPLATES[activeTemplateId].deliverables.join(" ")}
              <br /><b>Dependencies to confirm:</b> {PROJECT_TEMPLATES[activeTemplateId].dependencies.join(" ")}
              <br /><b>Acceptance checks to define:</b> {PROJECT_TEMPLATES[activeTemplateId].acceptance.join(" ")}
            </div>
            <button className="outline-btn small" type="button" onClick={function() { setQuestionText(function(old) { return mergeQuestionDrafts(old, makeQuestionDraft(result, activeTemplateId, activeQuestionLanguage)); }); setActive("questions"); setToast("Template prompts added without removing your existing client questions."); }}>Add template prompts to client questions</button>
          </div>
          <div className="privacy-row">
            <label className="consent-toggle"><input type="checkbox" checked={aiEnabled} onChange={function(e) { setAiEnabled(e.target.checked); }} /> <span>Enable Gemini AI assist using a redacted copy only</span></label>
            <span className="privacy-note"><Shield size={14} /> Email and phone masking runs in your browser before AI is called.</span>
          </div>
          <p className="privacy-disclosure">When Gemini is enabled, only the redacted request is sent to Google. Do not include confidential, financial, medical or password information.</p>
          <label className="remember-toggle">
            <input type="checkbox" checked={rememberDraft} onChange={function(e) { setRememberDraft(e.target.checked); }} />
            <span>Remember my draft on this device (localStorage). Uncheck to remove the saved draft.</span>
          </label>
          <p className="ai-status" role="status">{aiStatus}{redactionCount ? " Redacted " + redactionCount + " contact detail(s)." : ""}</p>
        </section>

        <div className="results-head">
          <div><span className="step">02</span><h2>Request review</h2><p>Every finding is a draft for you to verify—not a silent assumption.</p></div>
          <button className="outline-btn" onClick={runAnalysis} disabled={aiBusy}><RotateCcw size={15} /> Re-analyze</button>
        </div>

        <div className="stats">
          <div className="stat confirmed"><span>CONFIRMED</span><b>{result.confirmed.length}</b><small>Evidence-backed</small></div>
          <div className="stat unclear"><span>UNCLEAR</span><b>{result.unclear.length}</b><small>Needs clarification</small></div>
          <div className="stat missing"><span>MISSING</span><b>{result.missing.length}</b><small>Not specified</small></div>
          <div className="stat total"><span>TOTAL FINDINGS</span><b>{total}</b><small>Review before sharing</small></div>
        </div>
        <section className="quality-gate">
          <div><span className="eyebrow">BRIEF QUALITY GATE</span><h3>{readiness.status}</h3><p>Reasons are shown below; this is not an AI confidence score.</p></div>
          <div className="gate-metrics">
            <span><b>{readiness.missing}</b> missing decisions</span>
            <span><b>{readiness.unclear}</b> unclear items</span>
            <span><b>{readiness.contradictions}</b> contradictions</span>
            <span><b>{readiness.pendingProposals}</b> reply proposals to review</span>
          </div>
          <small>Active template: {readiness.template}. Template questions remain unconfirmed until the client answers.</small>
        </section>

        {active === "overview" && (
          <div className="review-grid">
            <section className="panel">
              <div className="panel-title"><div><span className="status-dot green"></span><h3>Confirmed requirements</h3></div><span className="count">{result.confirmed.length}</span></div>
              <p className="panel-help">Explicit details detected in the request. Click a finding to highlight its original words.</p>
              {result.confirmed.length ? result.confirmed.map(function(item) { return <FindingCard key={item.id} item={item} selected={selectedQuote === item.quote} onSelect={function() { chooseQuote(item); }} onStatusChange={updateFindingStatus} />; }) : <Empty text="No explicit requirements detected yet." />}
            </section>
            <section className="panel">
              <div className="panel-title"><div><span className="status-dot amber"></span><h3>Unclear wording</h3></div><span className="count">{result.unclear.length}</span></div>
              <p className="panel-help">Vague meaning and imprecise timing stay Unclear until the client answers.</p>
              {result.unclear.length ? result.unclear.map(function(item) { return <FindingCard key={item.id} item={item} selected={selectedQuote === item.quote} onSelect={function() { chooseQuote(item); }} onStatusChange={updateFindingStatus} />; }) : <Empty text="No obvious vague terms detected." />}
            </section>
            <section className="panel missing-panel">
              <div className="panel-title"><div><span className="status-dot red"></span><h3>Missing decisions</h3></div><span className="count">{result.missing.length}</span></div>
              <p className="panel-help">Important decisions not found in the request. These are not assumed facts.</p>
              {result.missing.length ? result.missing.map(function(item) { return <div className="missing-item" key={item.key}><b>{item.text}</b><span>TO BE CONFIRMED</span><p>{item.question}</p></div>; }) : <Empty text="No gaps detected by this checklist. Confirm with the client anyway." />}
            </section>
            <section className="panel missing-panel">
              <div className="panel-title"><div><AlertTriangle size={17} /><h3>Contradiction check</h3></div><span className="count">{result.contradictions.length}</span></div>
              {result.contradictions.length ? result.contradictions.map(function(item) {
                return <div className="conflict-item" key={item.id}><b>{item.label}</b><p>{item.issue}</p>{item.quotes.map(function(q, i) { return <button className="conflict-quote" key={i} onClick={function() { setSelectedQuote(q); }} type="button">“{q}”</button>; })}<p className="suggestion">Ask: {item.question}</p></div>;
              }) : <Empty text="No contradictions were detected by the current checks." />}
            </section>
          </div>
        )}

        {active === "brief" && <section className="panel editor-panel">
          <div className="panel-title"><div><FileText size={18} /><h3>Editable project brief</h3></div><button className="outline-btn small" onClick={copyBrief}><Copy size={14} /> Copy brief</button></div>
          <p className="panel-help">Generated from the original request. Edit any line before using it with a client.</p>
          <textarea className="editor" value={brief} onChange={function(e) { setBrief(e.target.value); }} rows={24} />
        </section>}

        {active === "questions" && <section className="panel editor-panel">
          <div className="panel-title"><div><CircleHelp size={18} /><h3>Questions for the client</h3></div><button className="outline-btn small" onClick={copyQuestions}><Copy size={14} /> Copy questions</button></div>
          <p className="panel-help">Prioritised by what blocks work first. Edit before sending.</p>
          <textarea className="editor" value={questionText} onChange={function(e) { setQuestionText(e.target.value); }} rows={14} />
          <div className="question-note"><AlertTriangle size={16} /> No message is sent automatically. You stay in control.</div>
        </section>}

        {active === "reply" && <section className="panel editor-panel">
          <div className="panel-title"><div><GitMerge size={18} /><h3>Reply Merge 2.0</h3></div><button className="outline-btn small" onClick={restoreLastAccepted} disabled={!mergeHistory.some(function(item) { return item.action === "Accepted" && item.beforeResult; })}>Restore previous version</button></div>
          <p className="panel-help">Each reply sentence is mapped only to an open decision. Review the exact quote, confidence explanation and proposed value. Nothing changes until you approve it.</p>
          <textarea className="editor reply-editor" value={reply} onChange={function(e) { setReply(e.target.value); }} placeholder="Example: Our budget is ₹40,000. The delivery deadline is 18 December 2026. We will provide all photos." rows={7} />
          <button className="primary-btn" onClick={applyReplyMerge}><GitMerge size={15} /> Analyse reply and create proposals</button>
          {replyProposals.length > 0 && <div className="proposal-list">
            <h3>Per-question proposals</h3>
            {replyProposals.map(function(proposal) {
              return <article className="proposal-card" key={proposal.id}>
                <div className="proposal-heading"><b>{proposal.fieldLabel}</b><span className={"mini-badge " + (proposal.status === "Accepted" ? "ok" : proposal.status === "Conflict" || proposal.status === "Needs clarification" ? "warn" : "")}>{proposal.status}</span></div>
                <p className="panel-help">Target question: {proposal.question}</p>
                <q className="proposal-quote">{proposal.quote}</q>
                {proposal.alternatives && proposal.alternatives.map(function(quote, index) { return <q className="proposal-quote conflict-quote" key={index}>{proposal.status === "Conflict" ? "Conflicting answer: " : "Additional matching sentence: "}{quote}</q>; })}
                <label className="proposal-value">Proposed value (edit before accepting)
                  <input value={proposal.editedValue} onChange={function(e) { setReplyProposals(function(old) { return old.map(function(item) { return item.id === proposal.id ? Object.assign({}, item, { editedValue: e.target.value }) : item; }); }); }} />
                </label>
                <div className="proposal-confidence"><b>{proposal.confidenceBand} confidence</b><span>{proposal.confidenceReason}</span></div>
                <div className="proposal-actions">
                  <button className="finding-action" type="button" disabled={proposal.status !== "Proposed"} onClick={function() { decideReplyProposal(proposal, "accept"); }}>Accept proposal</button>
                  <button className="finding-action" type="button" disabled={!proposal.editedValue.trim() || proposal.status === "Accepted" || proposal.status === "Rejected"} onClick={function() { decideReplyProposal(proposal, "edit"); }}>Edit &amp; accept</button>
                  <button className="finding-action reject" type="button" disabled={proposal.status === "Accepted" || proposal.status === "Rejected"} onClick={function() { decideReplyProposal(proposal, "reject"); }}>Reject</button>
                  <button className="outline-btn small" type="button" disabled={proposal.status === "Accepted"} onClick={function() { decideReplyProposal(proposal, "followup"); }}>Draft follow-up</button>
                </div>
              </article>;
            })}
          </div>}
          <div className="history-panel">
            <div className="panel-title"><h3>Append-only decision history</h3><span className="count">{mergeHistory.length} events</span></div>
            {mergeHistory.length ? mergeHistory.slice().reverse().map(function(event) {
              return <div className="history-row" key={event.id}><b>{event.action}: {event.fieldLabel}</b><span>{event.quote}</span><small>{new Date(event.timestamp).toLocaleString()}</small></div>;
            }) : <Empty text="Accepted, rejected and restored decisions will appear here. The history is not silently cleared by undo." />}
          </div>
        </section>}

        {active === "forks" && <section className="panel editor-panel">
          <div className="panel-title"><div><GitBranch size={18} /><h3>Fork questions</h3></div><button className="outline-btn small" disabled={!forkDraft} onClick={function() { copyText(forkDraft, setToast, "Fork questions"); }}><Copy size={14} /> Copy selected questions</button></div>
          <p className="panel-help">Choose a possible meaning for each vague term to draft a concise client question. A choice here is a proposal, not a confirmed requirement.</p>
          {result.forks.length ? result.forks.map(function(item) {
            return <div className="fork-item" key={item.id}><div className="finding-top"><b>{item.text}</b><span className="mini-badge warn">Not confirmed</span></div><p>{item.question}</p><div className="fork-options">{item.options.map(function(option, i) {
              return <button className={"fork-option " + (forkChoices[item.id] === option ? "active" : "")} key={option} onClick={function() { setForkChoices(function(old) { return Object.assign({}, old, { [item.id]: option }); }); }} type="button"><span>{String.fromCharCode(65 + i)}</span>{option}</button>;
            })}</div></div>;
          }) : <Empty text="Run a request review with vague wording to generate Fork Questions." />}
          {forkDraft && <div className="fork-draft"><b>Draft questions to send</b><p>{forkDraft}</p></div>}
        </section>}

        <section className="original-card">
          <div className="original-heading"><Quote size={17} /><b>Original request preserved</b><span>Source of truth</span></div>
          <p className="source-view">
            {typeof highlightedRequest === "string" ? highlightedRequest : <>{highlightedRequest.before}<mark>{highlightedRequest.match}</mark>{highlightedRequest.after}</>}
          </p>
          {selectedQuote && <button className="text-button clear-highlight" onClick={function() { setSelectedQuote(""); }}>Clear source highlight</button>}
        </section>

        <footer><span>BRIEFREADY · ASKFIRST LABS</span><span>Evidence first. Assumptions never.</span></footer>
      </main>
      {toast && <div className="toast" role="status"><Check size={15} />{toast}<button onClick={function() { setToast(""); }}>×</button></div>}
    </div>
  );
}

function Empty(props) {
  return <div className="empty">{props.text}</div>;
}

export default App;

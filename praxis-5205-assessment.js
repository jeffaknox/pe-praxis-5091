"use strict";

const praxisReadingGuide = {
  route: praxisReadingRoute,
  title: "Praxis 5205 study guide",
  sections: praxisReadingSections.slice(0, 5),
  storagePrefix: "praxis-5205-assessment-v1-",
  writingRoute: "assessment-instruction",
  writingLink: "Open Response Preparation",
  writingGuide: praxisReadingCompanion + "#page=23",
  writingGuideLabel: "ETS constructed-response scoring guidance",
  timedExamRoute: "full-exam",
  scoreOptions: [0, 1, 2, 3],
  topScore: 3,
  rubric: "Score each response on a 0–3 practice scale. Use 3 for a complete, well-supported response, 2 for generally sound work with limited detail, 1 for partial understanding, and 0 for a blank or off-topic response or one that shows no relevant understanding."
};

const nesReadingGuide = {
  route: nesReadingRoute,
  title: "NES 890 study guide",
  sections: nesReadingSections.slice(0, 3),
  storagePrefix: "nes-890-assessment-v1-",
  writingRoute: "open-response",
  writingLink: "Practice NES 890 open responses",
  writingGuide: nesReadingOpenResponseGuide,
  writingGuideLabel: "Pearson open-response scoring guidance",
  resultsHeading: "Multiple-Choice Results by Subarea",
  timedExamRoute: "full-exam",
  responseDirections: "Write approximately 150–300 words.",
  scoreOptions: [1, 2, 3, 4, "U"],
  topScore: 4,
  rubric: "Use Pearson’s 1–4 scale for scorable responses. Check the task’s purpose, reading knowledge, evidence, and rationale. A 4 is thorough and well supported, a 3 is adequate, a 2 is limited, and a 1 shows weak understanding. Use U for a response that is unscorable. Skipped responses appear as unanswered."
};

const readingAssessments = {
  [nes114DiagnosticKey]: {
    guide:nes114Guide, route:"diagnostic", title:"NES 114 Diagnostic",
    description:"Answer 48 untimed multiple-choice questions, with six in each of the eight competencies.",
    pacing:"Review exact lesson links after submitting. Sign in to create and save a study plan. A six-question sample can identify areas to check further.",
    get items() { return nes114DiagnosticItems(); }, written:[]
  },
  [nes114FullKey]: {
    guide:nes114Guide, route:"full-exam", title:"NES 114 Full-Length Practice Exam",
    description:"Answer 80 multiple-choice questions in 150 minutes.",
    pacing:"Practice with 20 Numeracy, 20 Algebra, Geometry, Measurement, and Data Analysis, 24 Science, and 16 Arts, Health, and Fitness questions. Work without reference materials and leave time to revisit flagged items. Your result is a practice raw score.",
    minutes:150, items:nes114FullItems, written:[]
  },
  [nes113DiagnosticKey]: {
    guide: nes113Guide, route: "diagnostic", title: "NES 113 Diagnostic",
    description: "Answer 42 untimed questions, with six per competency across Literacy, English Language Arts, and Social Studies.",
    pacing: "Afterward, use the competency results and lesson links to plan what to study. A six-question sample can guide review and does not predict a licensure score.",
    items: nes113Diagnostic, written: []
  },
  [nes113FullKey]: {
    guide: nes113Guide, route: "full-exam", title: "NES 113 Full-Length Practice Exam",
    description: "Work through 80 multiple-choice questions in 150 minutes across all seven competencies.",
    pacing: "This practice form uses Pearson’s blueprint: 24 Literacy, 24 English Language Arts, and 32 Social Studies questions. Work without notes and leave time to revisit flags. The practice score is a raw count.",
    minutes: 150, items: nes113FullItems, written: []
  },
  "praxis-5005-diagnostic": {
    guide:praxis5005Guide, route:"diagnostic", title:"Praxis 5005 Diagnostic",
    description:"Answer 58 untimed questions across 14 reporting clusters. Anyone can review results. Sign in to create and save an individual study plan.",
    pacing:"Work without notes, then use each missed item’s exact lesson link and a fresh check. Each cluster has four or five items, so treat it as a study signal.",
    items:praxis5005Diagnostic,written:[]
  },
  "praxis-5005-full-exam": {
    guide:praxis5005Guide, route:"full-exam", title:"Praxis 5005 Full-Length Practice Exam",
    description:"Practice 55 selected-response questions in 60 minutes. Allow roughly one minute per question and reserve time to review flagged items.",
    pacing:"Use the supplied graphs, tables, and simulated investigation records to answer the questions that refer to them. Open the data disclosure below a graph to read its plotted values. Open Scientific Calculator from the exam toolbar as needed. The timer keeps running while you use it. The official ETS calculator may use different controls.",
    minutes:60, optionRevision:1, evidenceForm:true, items:withFullExamEvidence("praxis-5005",praxis5005Full), written:[]
  },
  "praxis-5004-diagnostic": {
    guide:praxis5004Guide, route:"diagnostic", title:"Praxis 5004 Diagnostic",
    description:"Answer 72 untimed original questions, four per study topic. The category totals are 32, 16, and 24.",
    pacing:"Each topic has a small evidence sample. Treat a single miss or unanswered items as a reason to try an independent check.",
    items:praxis5004Diagnostic,written:[]
  },
  "praxis-5004-full-exam": {
    guide:praxis5004Guide, route:"full-exam", title:"Praxis 5004 Full-Length Practice Exam",
    description:"Answer 60 original selected-response questions in 60 minutes. Categories contain 27, 18, and 15 items.",
    pacing:"The timer continues if you leave or refresh. Flag items and review skipped questions before submitting.",
    minutes:60,items:praxis5004Full,written:[]
  },
  "praxis-5003-diagnostic": {
    guide: praxis5003Guide, route: "diagnostic", title: "Praxis 5003 Diagnostic",
    description: "Answer 64 untimed questions. Each of the 15 topics has four questions, with eight for rational-number operations.",
    pacing: "Items use single selection, exact-set multiple selection, or numeric entry. Try every question. Skips indicate incomplete evidence.",
    items: praxis5003Diagnostic, written: []
  },
  "praxis-5003-full-exam": {
    guide: praxis5003Guide, route: "full-exam", title: "Praxis 5003 Full-Length Practice Exam",
    description: "Answer 50 original questions in 65 minutes. The category counts are 20, 15, and 15.",
    pacing: "Practice with single selection, exact-set multiple selection, and numeric entry. Some questions use fictional student work, graphs, or original data tables. Open the data disclosure below a graph to read its plotted values. The timer continues away from this page. The practice calculator uses typed expressions and has its own controls.",
    minutes: 65, optionRevision: 1, evidenceForm: true, items: withFullExamEvidence("praxis-5003", praxis5003Full), written: []
  },
  "praxis-5002-diagnostic": {
    guide: praxis5002Guide,
    route: "diagnostic",
    title: "Praxis 5002 Diagnostic",
    description: "Answer 72 untimed questions, with four in each of 18 study topics. Reading has 32 questions and Writing, Speaking, and Listening has 40.",
    items: praxis5002AssessmentBank.diagnostic,
    written: []
  },
  "praxis-5002-full-exam": {
    guide: praxis5002Guide,
    route: "full-exam",
    title: "Praxis 5002 Full-Length Practice Exam",
    description: "Answer 80 original practice questions in 90 minutes, with 38 Reading questions and 42 Writing, Speaking, and Listening questions.",
    pacing: "This simulation includes single-answer and multiple-answer questions. The timer continues if you leave or refresh. Aim to answer a question in about a minute, flag harder items, and use remaining time for review.",
    minutes: 90,
    items: praxis5002AssessmentBank["full-exam"],
    written: []
  },
  diagnostic: {
    guide: praxisReadingGuide,
    route: "diagnostic",
    title: "Praxis 5205 Diagnostic",
    description: "Answer 50 untimed selected-response questions, with ten in each of Categories I–V, and write one response for Category VI. Use the rubrics to self-score your written responses after submission.",
    items: praxisReadingAssessmentBanks.diagnostic,
    written: [praxisReadingExamWriting.diagnostic]
  },
  "full-exam": {
    guide: praxisReadingGuide,
    route: "full-exam",
    title: "Praxis 5205 Full-Length Practice Exam",
    description: "Allow 150 minutes for 90 selected-response questions and three written responses. The timer starts when you begin and keeps running if you leave or refresh.",
    minutes: 150,
    optionRevision: 1,
    items: praxisReadingAssessmentBanks["full-exam"],
    written: praxisReadingExamWriting.full
  },
  "nes-890-diagnostic": {
    guide: nesReadingGuide,
    route: "diagnostic",
    title: "NES 890 Diagnostic",
    description: "Answer 54 untimed multiple-choice questions, with six for each of the nine selected-response objectives across Subareas I–III. Complete two written assignments for Subarea IV and self-score them after submission.",
    items: nesReadingDiagnosticItems,
    written: nesReadingDiagnosticWriting
  },
  "nes-890-full-exam": {
    guide: nesReadingGuide,
    route: "full-exam",
    title: "NES 890 Full-Length Practice Exam",
    description: "Allow four hours for 100 multiple-choice questions and two open responses. The timer starts when you begin and keeps running if you leave or refresh.",
    pacing: "For online-test pacing, aim to finish the multiple-choice questions in 150 minutes and leave 90 minutes for writing. This practice uses one continuous timer and lets you revisit both parts until you submit.",
    minutes: 240,
    optionRevision: 1,
    items: nesReadingFullExamItems,
    written: nesReadingFullExamWriting
  }
};
const readingAssessmentMemory = new Map();

function readingAssessmentPath(kind) {
  const config = readingAssessments[kind];
  return config.guide.route + "/" + config.route;
}

function readingStateKey(kind) {
  const config = readingAssessments[kind];
  return elementaryLocalKey(config.guide.storagePrefix + config.route);
}

function readReadingAssessmentState(kind) {
  const key = readingStateKey(kind);
  const local = stored(key) || readingAssessmentMemory.get(key) || {};
  const synced = profileKey === storageKey ? null :
    kind === "diagnostic" ? saved.praxis5205DiagnosticReport :
    kind === nes109DiagnosticKey ? saved.nes109DiagnosticReport : null;
  if (!synced || (local.report?.completedAt ?? 0) > synced.completedAt) return local;
  return { ...local, report: synced };
}

function keepPraxis5205DiagnosticReport(report) {
  if (profileKey !== storageKey && report?.completedAt >= (saved.praxis5205DiagnosticReport?.completedAt ?? 0)) {
    saved.praxis5205DiagnosticReport = report;
  }
}

function saveReadingAssessmentState(kind, state) {
  const key = readingStateKey(kind);
  readingAssessmentMemory.set(key, state);
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    // Keep this session usable if browser storage is unavailable.
  }
}

function praxisReadingPageContent(topic, activity, section, contentTopic) {
  if (!topic) return praxisReadingHome();
  if (contentTopic) return praxis5205TopicPage(section, contentTopic);
  if (section === praxisAcrossCategories) return activity ? notFound() : praxis5205AssessmentOverview();
  if (topic === "assessment-instruction" && activity === "workshop") return praxis5205WritingPage();
  if (section && (!activity || /^topic-[1-9]\d*$/.test(activity))) return praxisReadingSection(section);
  return Object.hasOwn(readingAssessments, topic) && readingAssessments[topic].guide === praxisReadingGuide ?
    readingAssessmentPage(topic, activity) : notFound();
}

function readingAssessmentPage(kind, activity) {
  if (!Object.hasOwn(readingAssessments, kind)) return notFound();
  const state = readReadingAssessmentState(kind);
  if (readingAssessmentTimeExpired(state.run)) finishReadingAssessment(kind, state);
  const latest = readReadingAssessmentState(kind);
  if (activity === "results") return readingAssessmentResults(kind, latest.report);
  if (activity === "session" && latest.run) return readingAssessmentSession(kind, latest.run);
  if (activity === "session" && latest.report) return readingAssessmentResults(kind, latest.report);
  if (!activity || activity === "session") return readingAssessmentIntro(kind, latest);
  return notFound();
}

function readingAssessmentItems(kind, attempt) {
  const { items, optionRevision, evidenceForm } = readingAssessments[kind];
  if (!attempt || !optionRevision || attempt.optionRevision === optionRevision) return items;
  if (evidenceForm) return items.map(item => item.previous || item);
  return items.map(({ previous, ...item }) => previous ? { ...item, ...previous } : item);
}

function readingAssessmentWriting(kind, record) {
  const items = readingAssessments[kind].written;
  return items.slice(0, record.writtenCount ?? (kind === "diagnostic" ? 1 : items.length));
}

function readingAssessmentTimeExpired(run) {
  return Boolean(run?.deadline && Date.now() >= run.deadline);
}

function newReadingAssessmentRun(kind) {
  const config = readingAssessments[kind];
  return {
    id: globalThis.crypto?.randomUUID?.() || Date.now() + "-" + Math.random(),
    index: 0,
    answers: {},
    responses: {},
    flags: {},
    order: readingAssessmentItems(kind).map(item => shuffled(item.options.map((_, index) => index))),
    ...(config.optionRevision ? { optionRevision: config.optionRevision } : {}),
    writtenCount: config.written.length,
    deadline: config.minutes ? Date.now() + config.minutes * 60_000 : null
  };
}

function finishReadingAssessment(kind, state) {
  if (!state.run) return;
  const { answers, responses, order, optionRevision } = state.run;
  const report = { answers, responses, order,
    ...(optionRevision ? { optionRevision } : {}),
    ...(readingAssessments[kind].route === "full-exam" ? { id: state.run.id, flags: state.run.flags || {}, notes: state.run.notes || {} } : {}),
    writtenCount: readingAssessmentWriting(kind, state.run).length,
    completedAt: Date.now(), selfScores: {}, timedOut: readingAssessmentTimeExpired(state.run) };
  saveReadingAssessmentState(kind, { report });
  const exam = readingDiagnosticExam(kind);
  if (exam) {
    if (kind === "diagnostic") keepPraxis5205DiagnosticReport(report);
    if (kind === nes109DiagnosticKey && diagnosticSignedIn()) saved.nes109DiagnosticReport = report;
    keepDiagnosticSummary(exam, readingDiagnosticSummary(kind, report));
    persist();
  }
  if (kind === "praxis-5003-full-exam" && diagnosticSignedIn()) {
    saved.praxis5003FullPlan = praxis5003FullSummary(report);
    persist();
  }
  if (kind === "praxis-5004-full-exam" && diagnosticSignedIn()) {
    updateElementaryDashboardProgress(praxis5004Exam,{fullFocus:praxis5004FullSummary(report)});
  }
  if (kind === "praxis-5005-full-exam" && diagnosticSignedIn()) {
    updateElementaryDashboardProgress(praxis5005Exam,{fullFocus:praxis5005FullSummary(report),fullStudy:praxis5005StudyItems(report)});
  }
  if (kind === praxis5025FullKey) praxis5025SaveFullPlan(report);
  if (kind !== nes109DiagnosticKey) literacyQueueAssessment(kind, report);
  window.tleUsage?.assessment("submitted", readingAssessmentPath(kind));
}

function readingAssessmentIntro(kind, state) {
  const config = readingAssessments[kind];
  const diagnostic = config.route === "diagnostic";
  const planningPath = readingAssessmentPath(kind);
  return `
    <div class="narrow">
      <a class="breadcrumb" href="#${config.guide.route}">${config.guide.title}</a>
      ${intro(config.title, config.description)}
      <section class="panel">
        <p>${!diagnostic ? "All questions appear on one page. Flag items to revisit. After submission, review each answer and get a study guide based on what you missed." : !config.written.length ? "Flag questions and review your choices before submitting. Explanations are available after submission." : diagnostic ? "After submission, compare your writing with the model and record a self-score. The plan also gives you practice recommendations for skipped written items." : "The practice questions in this version use single-answer choices. You can flag items and review your answers before submitting. After submission, score your written responses against the included criteria."}</p>
        ${diagnostic ? diagnosticAccess(readingDiagnosticExam(kind)) : ""}
        ${diagnostic ? '<p>For the clearest baseline, take the diagnostic before the topic quizzes and work without notes. Try every question so each study area has enough evidence.</p>' : ""}
        ${config.pacing ? `<p>${html(config.pacing)}</p>` : ""}
        <p class="muted">${kind === "diagnostic" ?
          "In-progress work stays in this browser. When you submit while signed in, your completed answers, written responses, and self-scores sync to your account." :
          kind === nes109DiagnosticKey ?
            "An in-progress attempt stays in this browser. Signed-in accounts can save completed results and study plans. A retake uses the same questions." :
            "Attempts and written drafts save in this browser for the active profile."}</p>
        ${!diagnostic?fullExamIssueOverview(kind):""}
        ${!diagnostic?button("Exam Coverage and Targeted Sets",examCoverageRoute(kind)):""}
        <div class="actions">
          ${state.run ? button("Resume attempt", planningPath + "/session", true) :
            `<button type="button" class="button primary" data-reading-start="${kind}">${state.report ? "Start another attempt" : "Begin assessment"}</button>`}
          ${state.report ? button("Review Latest Results", planningPath + "/results") : ""}
        </div>
      </section>
    </div>`;
}

function readingAssessmentPosition(run, questionCount) {
  const answered = Array.from({length: questionCount}, (_, index) => Object.hasOwn(run.answers, index)).filter(Boolean).length;
  const written = Object.values(run.responses).filter(response => response.trim()).length;
  return { answered, written };
}

function readingAssessmentProgressLabel(run, kind) {
  const items = run.order.length;
  const count = readingAssessmentPosition(run, items);
  const written = readingAssessmentWriting(kind, run).length;
  return count.answered + " of " + items + (readingAssessments[kind].guide === praxis5003Guide ? " questions answered" : " selected responses") +
    (written ? " · " + count.written + " of " + written + " written responses" : "");
}

function readingAssessmentJumpState(run, index, itemCount) {
  const written = index >= itemCount;
  const answered = written ? Boolean(run.responses[index - itemCount]?.trim()) : Object.hasOwn(run.answers, index);
  const title = written ? "Written response " + (index - itemCount + 1) : "Question " + (index + 1);
  const label = title + (answered ? ", answered" : ", unanswered") + (run.flags[index] ? ", flagged" : "");
  return { answered, label };
}

function updateReadingAssessmentProgress(active) {
  const { holder, kind, state } = active;
  const index = state.run.index;
  const progress = holder.querySelector("[data-reading-progress]");
  const labelText = readingAssessmentProgressLabel(state.run, kind);
  if (progress.textContent !== labelText) progress.textContent = labelText;
  const jump = holder.querySelector('.reading-jump[data-reading-index="' + index + '"]');
  if (!jump) return;
  const { answered, label } = readingAssessmentJumpState(state.run, index, state.run.order.length);
  jump.classList.toggle("reading-answered", answered);
  jump.setAttribute("aria-label", label);
}

function readingWrittenEvidence(item) {
  return `<p>${html(item.scenario)}</p>${(item.exhibits || []).map(([title, evidence]) =>
    `<p>${html(title)}. ${html(evidence)}</p>`).join("")}`;
}

function readingAssessmentSession(kind, run) {
  if (readingAssessments[kind].route === "full-exam") return fullExamSession(kind,run);
  const config = readingAssessments[kind];
  const items = readingAssessmentItems(kind, run).slice(0, run.order.length);
  const writing = readingAssessmentWriting(kind, run);
  const total = items.length + writing.length;
  const count = readingAssessmentPosition(run, items.length);
  const question = items[run.index];
  const selected = run.answers[run.index];
  const atReview = run.index === total;
  const writtenIndex = run.index - items.length;
  const written = writing[writtenIndex];
  const marked = Object.keys(run.flags).filter(index => run.flags[index]).map(Number);
  const itemLinks = (first, last) => Array.from({length: last - first}, (_, offset) => {
    const index = first + offset;
    const isWritten = index >= items.length;
    const { answered, label } = readingAssessmentJumpState(run, index, items.length);
    return `<li><button type="button" class="button reading-jump${answered ? " reading-answered" : ""}" data-reading-index="${index}" aria-label="${label}"${run.index === index ? ' aria-current="step"' : ""}>${isWritten ? "W" + (index - items.length + 1) : index + 1}${run.flags[index] ? " ⚑" : ""}</button></li>`;
  }).join("");
  return `
    <div class="narrow" data-reading-run="${kind}" data-reading-run-id="${html(run.id)}" data-reading-run-index="${run.index}">
      <a class="breadcrumb" href="#${readingAssessmentPath(kind)}">Assessment overview</a>
      <div class="page-intro"><h1>${config.title}</h1></div>
      <div class="quizbar">
        <span data-reading-progress aria-live="polite" aria-atomic="true">${readingAssessmentProgressLabel(run, kind)}</span>
        ${run.deadline ? '<span id="praxis-reading-clock" aria-label="Time remaining"></span>' : ""}
      </div>
      ${question && config.guide === praxis5003Guide ? praxis5003Calculator() : ""}
      ${question && config.guide === praxis5005Guide ? `<div class="actions subsection">${praxis5005CalculatorButton()}</div>` : ""}
      <section class="lesson" aria-labelledby="reading-exam-item">
        ${question ? `
          <h2 id="reading-exam-item" tabindex="-1" aria-describedby="reading-exam-prompt">Question ${run.index + 1} of ${items.length}</h2>
          <fieldset class="literacy-question reading-exam-choices">
            <legend id="reading-exam-prompt">${html(question.prompt)}</legend>
            ${question.exhibit?.() ?? ""}
            ${question.numeric !== undefined ? `<label for="reading-numeric">Your Numeric Answer</label>
              <input id="reading-numeric" type="text" maxlength="40" autocomplete="off" spellcheck="false" value="${html(selected ?? "")}" data-reading-numeric aria-describedby="reading-numeric-help">
              <p id="reading-numeric-help" class="meta">Enter a number as an integer, decimal, or fraction using /. Use the unit requested by the question.</p>` :
              run.order[run.index].map(option => `<label class="choice">
              <input name="reading-exam-answer" type="${question.correct ? "checkbox" : "radio"}" value="${option}" data-reading-answer
                ${(question.correct ? Array.isArray(selected) && selected.includes(option) : selected === option) ? "checked" : ""}>
              <span>${html(question.options[option])}</span></label>`).join("")}
          </fieldset>` : written ? `
          <h2 id="reading-exam-item" tabindex="-1">Written Response ${writtenIndex + 1} of ${writing.length}</h2>
          <p>${html(written.title)}</p>
          ${readingWrittenEvidence(written)}
          <ol class="refs">${written.tasks.map(task => `<li>${html(task)}</li>`).join("")}</ol>
          ${config.guide.responseDirections ? `<p class="literacy-note">${html(config.guide.responseDirections)}</p>` : ""}
          <label class="reading-draft-label" for="reading-exam-draft">Your response</label>
          <textarea id="reading-exam-draft" data-reading-draft="${writtenIndex}" rows="12" maxlength="16000">${html(run.responses[writtenIndex] || "")}</textarea>` : `
          <h2 id="reading-exam-item" tabindex="-1" aria-describedby="reading-review-count">Review and Submit</h2>
          <p id="reading-review-count">${items.length - count.answered} unanswered ${config.guide === praxis5003Guide ? "questions" : "selected-response questions"}${writing.length ? " and " + (writing.length - count.written) + " unanswered written responses" : ""}.</p>
          ${marked.length ? `<p>Flagged for review: ${marked.sort((a, b) => a - b).map(index => index < items.length ? "Question " + (index + 1) : "Written response " + (index - items.length + 1)).join(", ")}.</p>` : ""}
          <p>Submitting ends this attempt and reveals the answers and explanations${writing.length ? ", along with the writing rubrics" : ""}.</p>`}
        <div class="actions">
          ${run.index > 0 ? `<button type="button" class="button" data-reading-index="${run.index - 1}">Previous</button>` : ""}
          ${atReview
            ? '<button type="button" class="button primary" data-reading-submit>Submit assessment</button>'
            : `<button type="button" class="button primary" data-reading-index="${run.index + 1}">${run.index + 1 === total ? "Review and submit" : "Next"}</button>
              <button type="button" class="button" data-reading-flag aria-pressed="${Boolean(run.flags[run.index])}">Flag for Review</button>
              ${question ? '<button type="button" class="button" data-reading-clear>Clear answer</button>' : ""}`}
        </div>
        ${examAnnouncement()}
      </section>
      <details class="panel subsection reading-exam-navigation" ${atReview ? "open" : ""}>
        <summary>Jump to a question${writing.length ? " or written response" : ""}</summary>
        <ol class="reading-jump-list">${itemLinks(0, items.length)}</ol>
        ${writing.length ? `<ol class="reading-jump-list">${itemLinks(items.length, total)}</ol>` : ""}
        <button type="button" class="button" data-reading-index="${total}">Review and submit</button>
      </details>
    </div>`;
}

function tickReadingAssessment(kind) {
  const timer = document.querySelector("#praxis-reading-clock");
  const state = readReadingAssessmentState(kind);
  if (!timer || !state.run || !state.run.deadline) return false;
  if (readingAssessmentTimeExpired(state.run)) {
    finishReadingAssessment(kind, state);
    location.hash = readingAssessmentPath(kind) + "/results";
    return false;
  }
  const seconds = Math.ceil((state.run.deadline - Date.now()) / 1000);
  const output = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0") + " remaining";
  if (timer.textContent !== output) timer.textContent = output;
  return true;
}

function readingAssessmentItemResults(kind, report) {
  return readingAssessmentItems(kind, report).slice(0, report.order?.length).map((item, index) => {
    const selected = report.answers[index];
    const right = item.correct
      ? Array.isArray(selected) && selected.length === item.correct.length && item.correct.every(option => selected.includes(option))
      : item.numeric !== undefined ? praxis5003NumericCorrect(selected, item.numeric) : selected === 0;
    return { ...item, number: index + 1, selected, right };
  });
}

function readingAssessmentOptionText(item, selection) {
  if (item.numeric !== undefined) {
    if (selection === undefined) return item.numeric === 1/6 ? "1/6" : String(item.numeric);
    return String(selection);
  }
  return (Array.isArray(selection) ? selection : [selection]).map(option => item.options[option]).join(" · ");
}

function nesReadingRevisionPicker(index, report) {
  return `
    <label class="reading-score-label">Revision focus
      <select data-reading-revision="${index}">
        <option value="">Choose a focus</option>
        ${Object.entries(nesWritingRevisionGoals).map(([key, [label]]) =>
          `<option value="${key}" ${report.revisionGoals?.[index] === key ? "selected" : ""}>${html(label)}</option>`).join("")}
      </select>
    </label>`;
}

function readingAssessmentExamTitle(exam, title) {
  const name = literacyStudyRoutes[exam]?.name;
  return name ? name + " " + title : title;
}

function readingAssessmentResults(kind, report) {
  const config = readingAssessments[kind];
  const diagnostic = config.route === "diagnostic";
  const title = diagnostic ? "Diagnostic Results" : "Full-Length Practice Exam Results";
  const exam = diagnostic ? readingDiagnosticExam(kind) : null;
  const overview = readingAssessmentPath(kind);
  if (!report) return `<div class="narrow">${intro(title, "Complete the assessment to see your results.")}${button("Open assessment", overview, true)}</div>`;
  const model = !diagnostic && fullExamModel(kind, report, true);
  const outcomes = model && fullExamOutcomes(model);
  const results = readingAssessmentItemResults(kind, report);
  const writing = readingAssessmentWriting(kind, report);
  const summary = diagnostic ? readingDiagnosticSummary(kind, report) : null;
  const right = results.filter(item => item.right).length;
  const answered = results.filter(item => diagnosticResponseAnswered(item.selected)).length;
  return `
    <div class="narrow${model?" science-exam":""}" data-reading-report="${kind}" ${model?`data-full-kind="${kind}" data-full-review="${fullExamIdentity(model,true)}"`:""}>
      <a class="breadcrumb" href="#${config.guide.route}">${config.guide.title}</a>
      ${examResultsIntro(model ? model.names+" "+title : readingAssessmentExamTitle(exam, title), model ? fullExamTotals(model,outcomes) : (report.timedOut ? "Time expired. " : "") + right + " of " + results.length + (config.guide === praxis5003Guide || config.guide === praxis5004Guide || config.guide === praxis5005Guide ?
        " questions correct. " + (answered - right) + " incorrect. " : " selected-response questions correct. " + (answered - right) + " incorrect. ") +
        (results.length - answered) + " skipped.")}
      ${model ? fullExamReviewActions(model) : diagnosticReviewActions()}
      ${config.guide === praxis5003Guide ? '<p class="meta">Each practice question counts as one point. Multiple selections must match the full correct set. Numeric entry accepts equivalent numbers. Unanswered questions receive no point and are shown separately.</p>' : ""}
      ${diagnostic ? diagnosticResultsBySection(summary) + diagnosticNextSteps(exam, summary) +
        '<div data-reading-diagnostic-plan>' + individualDiagnosticPlan(exam, summary) + '</div>' : `
        <section class="panel">
          <h2>${config.guide.resultsHeading || "Selected Responses by Category"}</h2>
          <ul class="refs">
            ${config.guide.sections.map(section => {
              const category = results.filter(item => item.section === section.id);
              return `<li><a href="#${section.path || config.guide.route + "/" + section.id}">${html(section.title)}</a> · ${category.filter(item => item.right).length} of ${category.length} correct</li>`;
            }).join("")}
          </ul>
          <p class="literacy-note">These results show the number of practice questions answered correctly. Official score reports use a scaled score.</p>
        </section>`}
      ${kind === nes113FullKey ? nes113FullCompetencyResults(results) : ""}
      ${!diagnostic && config.guide === praxis5002Guide && diagnosticSignedIn() ? praxis5002StudyPriorities(kind, report) : ""}
      ${!diagnostic && config.guide === praxis5003Guide ? praxis5003FullPlan(praxis5003FullSummary(report)) : ""}
      ${!diagnostic && config.guide === praxis5004Guide ? praxis5004FullPlan(praxis5004FullSummary(report)) : ""}
      ${!diagnostic ? literacyAssessmentComparison(readReadingAssessmentState(literacyExamForAssessment(kind).diagnostic).report, kind, report) : ""}
      <div class="actions">
         ${exam === nes109Exam ? "" : exam === nes113Exam ? button("Open Missed-Question Review", config.guide.route + "/practice") :
          `<button type="button" class="button" data-literacy-review-assessment="${kind}">Add missed and skipped items to review</button>`}
        ${button("Open my study plan", config.guide.route + "/progress")}
      </div>
      ${model?`<nav class="subsection" data-full-flagged aria-label="Flagged exam questions">${fullExamFlaggedLinks(model)}</nav>
        ${fullExamStudyGuide(model,outcomes)}`:""}
      ${writing.length ? `<section class="lesson subsection praxis-reading-written">
        <h2>Review Your Written Responses</h2>
        <p>${config.guide.rubric} Review the model and scoring points before choosing.</p>
        ${writing.map((item, index) => {
          const response = report.responses[index]?.trim();
          const questionIndex = results.length + index;
          return `${model?`<div class="science-exam-item-title"><h3 id="full-exam-heading-${questionIndex}" tabindex="-1">
              Written Response ${index+1} · ${html(item.title)}</h3>${fullExamFlag(model,questionIndex,true)}</div>`:`<h3>${html(item.title)}</h3>`}
            <details class="literacy-reveal">
              <summary>Review the prompt, your response, and the model</summary>
              ${readingWrittenEvidence(item)}
              <ol class="refs">${item.tasks.map(task => `<li>${html(task)}</li>`).join("")}</ol>
              <p>Your response</p>
              <p class="reading-response-copy">${html(response || "Unanswered")}</p>
              <p>Model response</p>
              ${item.model.map(paragraph => `<p>${html(paragraph)}</p>`).join("")}
              <p>Scoring check. ${html(item.scoring)}</p>
              ${readingExamCalibration(kind,index)}
              ${response ? `<label class="reading-score-label">Your self-score
                <select data-reading-score="${index}">
                  <option value="">Choose a score</option>
                  ${config.guide.scoreOptions.map(score => `<option value="${score}" ${report.selfScores[index] === score ? "selected" : ""}>${score === "U" ? "U · Unscorable" : score + " of " + config.guide.topScore}</option>`).join("")}
                </select>
              </label>
              ${config.guide === nesReadingGuide ? nesReadingRevisionPicker(index, report) : ""}
              <p data-reading-score-status role="status"></p>` : ""}
            </details>
            ${config.guide === nesReadingGuide && !diagnostic ? `<div data-reading-recommendation="${index}">${nesWritingNextCase(index, report)}</div>` : ""}`;
        }).join("")}
        <p class="literacy-note">${link(config.guide.writingGuide, config.guide.writingGuideLabel)}</p>
      </section>` : ""}
      ${model ? fullExamSelectedReview(model,outcomes)+fullExamIssueOverview(kind)+examAnnouncement()+fullExamDialog() : `<details class="panel subsection reading-review" id="diagnostic-answer-review">
        <summary>Review all ${results.length} answers</summary>
        <ol class="quiz-results">
          ${results.map(item => `<li>${html(item.prompt)}
            ${item.exhibit?.() ?? ""}
            <p>${item.right ? "Correct." : !diagnosticResponseAnswered(item.selected) ? "Skipped." : "Incorrect. Your answer was “" + html(readingAssessmentOptionText(item, item.selected)) + ".”"}</p>
            ${item.right ? "" : `<p>${item.correct ? "Correct answers." : "Correct answer."} ${html(readingAssessmentOptionText(item, item.numeric !== undefined ? undefined : item.correct || 0))}</p>`}
            ${[praxis5025DiagnosticKey, nes109DiagnosticKey].includes(kind) && item.selected != null && !item.right && item.explanations?.[item.selected] &&
              item.explanations[item.selected] !== item.explanation ? `<p>${html(item.explanations[item.selected])}</p>` : ""}
            <p>${html(item.explanation)}</p>
            ${diagnostic ? diagnosticQuestionActions(exam, readingDiagnosticTarget(exam, kind, item), !item.right) : config.guide === praxis5005Guide ? readingDiagnosticItemLink(praxis5005Exam, kind, item) : config.guide === praxis5004Guide ? readingDiagnosticItemLink(praxis5004Exam, kind, item) : config.guide === praxis5003Guide ?
              readingDiagnosticItemLink(praxis5003Exam, kind, item) : item.topic && config.guide === praxis5002Guide ?
              `<p>${diagnosticStudyLink(literacyTopicByExam[praxis5002Exam].get(item.topic).path, "Study " + item.skill)}</p>` : ""}
          </li>`).join("")}
        </ol>
      </details>`}
      <div class="actions">${button("Assessment overview", overview)}</div>
    </div>`;
}

function redrawReadingAssessmentItem() {
  render();
  document.querySelector("#reading-exam-item")?.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function activeReadingAssessmentRun(element) {
  const holder = element.closest("[data-reading-run]");
  if (!holder) return null;
  const kind = holder.dataset.readingRun;
  const state = readReadingAssessmentState(kind);
  if (state.run?.id !== holder.dataset.readingRunId || state.run.index !== Number(holder.dataset.readingRunIndex)) {
    render();
    return null;
  }
  if (readingAssessmentTimeExpired(state.run)) {
    finishReadingAssessment(kind, state);
    location.hash = readingAssessmentPath(kind) + "/results";
    return null;
  }
  return { kind, state, holder };
}

document.addEventListener("click", event => {
  const control = event.target.closest("[data-reading-start], [data-reading-index], [data-reading-submit], [data-reading-flag], [data-reading-clear]");
  if (!control) return;
  if (control.dataset.readingStart) {
    const kind = control.dataset.readingStart;
    const state = readReadingAssessmentState(kind);
    if (!state.run) {
      saveReadingAssessmentState(kind, { ...state, run: newReadingAssessmentRun(kind) });
      window.tleUsage?.assessment("started", readingAssessmentPath(kind));
    }
    location.hash = readingAssessmentPath(kind) + "/session";
    return;
  }
  const active = activeReadingAssessmentRun(control);
  if (!active) return;
  const { kind, state } = active;
  const run = state.run;
  if (control.hasAttribute("data-reading-submit")) {
    finishReadingAssessment(kind, state);
    location.hash = readingAssessmentPath(kind) + "/results";
    return;
  }
  if (control.hasAttribute("data-reading-index")) {
    run.index = Number(control.dataset.readingIndex);
    saveReadingAssessmentState(kind, state);
    redrawReadingAssessmentItem();
    return;
  }
  const { holder } = active;
  const label = run.index < run.order.length ? "Question " + (run.index + 1) : "Written response " + (run.index - run.order.length + 1);
  let announcement;
  if (control.hasAttribute("data-reading-flag")) {
    const flagged = !run.flags[run.index];
    run.flags[run.index] = flagged;
    control.setAttribute("aria-pressed", String(flagged));
    announcement = label + (flagged ? " flagged." : " flag removed.");
  } else {
    delete run.answers[run.index];
    holder.querySelectorAll("[data-reading-answer]:checked").forEach(field => { field.checked = false; });
    const numeric = holder.querySelector("[data-reading-numeric]");
    if (numeric) { numeric.value = ""; numeric.removeAttribute("aria-invalid"); }
    announcement = "Answer cleared for " + label + ".";
  }
  saveReadingAssessmentState(kind, state);
  updateReadingAssessmentProgress(active);
  const jump = holder.querySelector('.reading-jump[data-reading-index="' + run.index + '"]');
  if (jump) {
    const base = run.index < run.order.length ? run.index + 1 : "W" + (run.index - run.order.length + 1);
    jump.textContent = base + (run.flags[run.index] ? " ⚑" : "");
  }
  holder.querySelector("[data-exam-announcement]").textContent = announcement;
});

document.addEventListener("input", event => {
  const field = event.target;
  if (field.hasAttribute("data-reading-numeric")) {
    const active = activeReadingAssessmentRun(field);
    if (!active) return;
    const { kind, state } = active;
    const value = field.value.trim();
    if (Number.isFinite(praxis5003NumericValue(value))) state.run.answers[state.run.index] = value;
    else delete state.run.answers[state.run.index];
    field.setAttribute("aria-invalid", String(Boolean(value && !Number.isFinite(praxis5003NumericValue(value)))));
    saveReadingAssessmentState(kind, state);
    updateReadingAssessmentProgress(active);
    return;
  }
  if (!field.hasAttribute("data-reading-draft")) return;
  const active = activeReadingAssessmentRun(field);
  if (!active) return;
  const { kind, state } = active;
  state.run.responses[field.dataset.readingDraft] = field.value;
  saveReadingAssessmentState(kind, state);
  updateReadingAssessmentProgress(active);
});

document.addEventListener("change", event => {
  const field = event.target;
  if (field.hasAttribute("data-reading-answer")) {
    const active = activeReadingAssessmentRun(field);
    if (!active) return;
    const { kind, state } = active;
    const { run } = state;
    if (field.type === "checkbox") {
      const options = [...field.closest("fieldset").querySelectorAll("[data-reading-answer]:checked")]
        .map(option => Number(option.value));
      if (options.length) run.answers[run.index] = options;
      else delete run.answers[run.index];
    } else {
      run.answers[run.index] = Number(field.value);
    }
    saveReadingAssessmentState(kind, state);
    updateReadingAssessmentProgress(active);
  }
  if (field.hasAttribute("data-reading-score") || field.hasAttribute("data-reading-revision")) {
    const holder = field.closest("[data-reading-report]");
    const kind = holder.dataset.readingReport;
    const config = readingAssessments[kind];
    const state = readReadingAssessmentState(kind);
    if (!state.report) return;
    const index = Number(field.dataset.readingScore ?? field.dataset.readingRevision);
    const isRevision = field.hasAttribute("data-reading-revision");
    const selections = isRevision ? (state.report.revisionGoals ??= {}) : state.report.selfScores;
    const value = isRevision ? (Object.hasOwn(nesWritingRevisionGoals, field.value) ? field.value : undefined) :
      config.guide.scoreOptions.find(score => String(score) === field.value);
    if (value === undefined) delete selections[index];
    else selections[index] = value;
    saveReadingAssessmentState(kind, state);
    const status = field.closest("details").querySelector("[data-reading-score-status]");
    if (config.route === "diagnostic") {
      const exam = readingDiagnosticExam(kind);
      const summary = readingDiagnosticSummary(kind, state.report);
      if (summary.completedAt >= (activeDiagnosticSummary(exam)?.completedAt || 0)) {
        if (kind === "diagnostic") keepPraxis5205DiagnosticReport(state.report);
        keepDiagnosticSummary(exam, summary);
        persist();
      }
      holder.querySelector("[data-reading-diagnostic-plan]").innerHTML = individualDiagnosticPlan(exam, summary);
      formatStudyHeadings(holder);
      status.textContent = diagnosticSignedIn() ? "Study plan updated." : "Self-score updated.";
    } else if (config.guide === nesReadingGuide) {
      holder.querySelector('[data-reading-recommendation="' + index + '"]').innerHTML = nesWritingNextCase(index, state.report);
      status.textContent = "Practice recommendation updated.";
    } else {
      status.textContent = "Self-score updated.";
    }
  }
});

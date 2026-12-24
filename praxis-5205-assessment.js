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
  "praxis-5002-diagnostic": {
    guide: praxis5002Guide,
    route: "diagnostic",
    title: "Praxis 5002 Diagnostic",
    description: "Complete 32 untimed questions across the two ETS content categories. Submit to receive a study plan linked to the exact topics you missed.",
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
    description: "Complete 30 untimed selected-response questions across Categories I–V and one written case for Category VI. Submit before reviewing answers and getting a study plan.",
    items: praxisReadingAssessmentBanks.diagnostic,
    written: [praxisReadingExamWriting.diagnostic]
  },
  "full-exam": {
    guide: praxisReadingGuide,
    route: "full-exam",
    title: "Praxis 5205 Full-Length Practice Exam",
    description: "Allow 150 minutes for 90 selected-response questions and three written responses. The timer starts when you begin and keeps running if you leave or refresh.",
    minutes: 150,
    items: praxisReadingAssessmentBanks["full-exam"],
    written: praxisReadingExamWriting.full
  },
  "nes-890-diagnostic": {
    guide: nesReadingGuide,
    route: "diagnostic",
    title: "NES 890 Diagnostic",
    description: "Complete 30 untimed multiple-choice questions across Subareas I–III and two open responses for Subarea IV. After submitting, use your results to build a study plan.",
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
    items: nesReadingFullExamItems,
    written: nesReadingFullExamWriting
  }
};
const readingAssessmentMemory = {};

function readingAssessmentPath(kind) {
  const config = readingAssessments[kind];
  return config.guide.route + "/" + config.route;
}

function readingStateKey(kind) {
  const config = readingAssessments[kind];
  return config.guide.storagePrefix + config.route;
}

function readReadingAssessmentState(kind) {
  try {
    return JSON.parse(localStorage.getItem(readingStateKey(kind))) || readingAssessmentMemory[kind] || {};
  } catch {
    return readingAssessmentMemory[kind] || {};
  }
}

function saveReadingAssessmentState(kind, state) {
  readingAssessmentMemory[kind] = state;
  try {
    localStorage.setItem(readingStateKey(kind), JSON.stringify(state));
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

function readingAssessmentItems(kind) {
  return readingAssessments[kind].items;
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
    deadline: config.minutes ? Date.now() + config.minutes * 60_000 : null
  };
}

function finishReadingAssessment(kind, state) {
  if (!state.run) return;
  const { answers, responses, order } = state.run;
  const report = { answers, responses, order, selfScores: {}, timedOut: readingAssessmentTimeExpired(state.run) };
  saveReadingAssessmentState(kind, { report });
  literacyQueueAssessment(kind, report);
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
        <p>${!config.written.length ? "Flag questions and review your choices before submitting. Explanations are available after submission." : diagnostic ? "After submission, compare your writing with the model and record a self-score. The plan also gives you practice recommendations for skipped written items." : "The practice questions in this version use single-answer choices. You can flag items and review your answers before submitting. After submission, score your written responses against the included criteria."}</p>
        ${config.pacing ? `<p>${html(config.pacing)}</p>` : ""}
        <p class="muted">Attempts and results are saved in this browser when local storage is available.</p>
        <div class="actions">
          ${state.run ? button("Resume attempt", planningPath + "/session", true) :
            `<button type="button" class="button primary" data-reading-start="${kind}">${state.report ? "Start another attempt" : "Begin assessment"}</button>`}
          ${state.report ? button(diagnostic ? "Open latest study plan" : "Review latest results", planningPath + "/results") : ""}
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
  const items = readingAssessmentItems(kind).length;
  const count = readingAssessmentPosition(run, items);
  const written = readingAssessments[kind].written.length;
  return count.answered + " of " + items + " selected responses" +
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
  holder.querySelector("[data-reading-progress]").textContent = readingAssessmentProgressLabel(state.run, kind);
  const jump = holder.querySelector('.reading-jump[data-reading-index="' + index + '"]');
  if (!jump) return;
  const { answered, label } = readingAssessmentJumpState(state.run, index, readingAssessmentItems(kind).length);
  jump.classList.toggle("reading-answered", answered);
  jump.setAttribute("aria-label", label);
}

function readingWrittenEvidence(item) {
  return `<p>${html(item.scenario)}</p>${(item.exhibits || []).map(([title, evidence]) =>
    `<p><strong>${html(title)}.</strong> ${html(evidence)}</p>`).join("")}`;
}

function readingAssessmentSession(kind, run) {
  const config = readingAssessments[kind];
  const items = readingAssessmentItems(kind);
  const total = items.length + config.written.length;
  const count = readingAssessmentPosition(run, items.length);
  const question = items[run.index];
  const selected = run.answers[run.index];
  const atReview = run.index === total;
  const writtenIndex = run.index - items.length;
  const written = config.written[writtenIndex];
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
        <span data-reading-progress>${readingAssessmentProgressLabel(run, kind)}</span>
        ${run.deadline ? '<span id="praxis-reading-clock" aria-label="Time remaining"></span>' : ""}
      </div>
      <section class="lesson" aria-labelledby="reading-exam-item">
        ${question ? `
          <h2 id="reading-exam-item" tabindex="-1">Question ${run.index + 1} of ${items.length}</h2>
          <fieldset class="literacy-question reading-exam-choices">
            <legend>${html(question.prompt)}</legend>
            ${run.order[run.index].map(option => `<label class="choice">
              <input name="reading-exam-answer" type="${question.correct ? "checkbox" : "radio"}" value="${option}" data-reading-answer
                ${(question.correct ? Array.isArray(selected) && selected.includes(option) : selected === option) ? "checked" : ""}>
              <span>${html(question.options[option])}</span></label>`).join("")}
          </fieldset>` : written ? `
          <h2 id="reading-exam-item" tabindex="-1">Written Response ${writtenIndex + 1} of ${config.written.length}</h2>
          <p><strong>${html(written.title)}</strong></p>
          ${readingWrittenEvidence(written)}
          <ol class="refs">${written.tasks.map(task => `<li>${html(task)}</li>`).join("")}</ol>
          ${config.guide.responseDirections ? `<p class="literacy-note">${html(config.guide.responseDirections)}</p>` : ""}
          <label class="reading-draft-label" for="reading-exam-draft">Your response</label>
          <textarea id="reading-exam-draft" data-reading-draft="${writtenIndex}" rows="12" maxlength="16000">${html(run.responses[writtenIndex] || "")}</textarea>` : `
          <h2 id="reading-exam-item" tabindex="-1">Review and Submit</h2>
          <p>${items.length - count.answered} selected-response ${config.written.length ? "and " + (config.written.length - count.written) + " written " : ""}items unanswered.</p>
          ${marked.length ? `<p>Flagged for review: ${marked.sort((a, b) => a - b).map(index => index < items.length ? "Question " + (index + 1) : "Written response " + (index - items.length + 1)).join(", ")}.</p>` : ""}
          <p>Submitting ends this attempt and reveals the answers and explanations${config.written.length ? ", along with the writing rubrics" : ""}.</p>`}
        <div class="actions">
          ${run.index > 0 ? `<button type="button" class="button" data-reading-index="${run.index - 1}">Previous</button>` : ""}
          ${atReview
            ? '<button type="button" class="button primary" data-reading-submit>Submit assessment</button>'
            : `<button type="button" class="button primary" data-reading-index="${run.index + 1}">${run.index + 1 === total ? "Review and submit" : "Next"}</button>
              <button type="button" class="button" data-reading-flag aria-pressed="${Boolean(run.flags[run.index])}">Flag for review</button>
              ${question ? '<button type="button" class="button" data-reading-clear>Clear answer</button>' : ""}`}
        </div>
      </section>
      <details class="panel subsection reading-exam-navigation" ${atReview ? "open" : ""}>
        <summary>Jump to a question${config.written.length ? " or written response" : ""}</summary>
        <ol class="reading-jump-list">${itemLinks(0, items.length)}</ol>
        ${config.written.length ? `<ol class="reading-jump-list">${itemLinks(items.length, total)}</ol>` : ""}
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
  return readingAssessmentItems(kind).map((item, index) => {
    const selected = report.answers[index];
    const right = item.correct
      ? Array.isArray(selected) && selected.length === item.correct.length && item.correct.every(option => selected.includes(option))
      : selected === 0;
    return { ...item, number: index + 1, selected, right };
  });
}

function readingAssessmentOptionText(item, selection) {
  return (Array.isArray(selection) ? selection : [selection]).map(option => item.options[option]).join(" · ");
}

function readingAssessmentStudyPlan(kind, results, report) {
  const config = readingAssessments[kind];
  const guide = config.guide;
  const priorities = guide.sections.map(section => {
    const items = results.filter(result => result.section === section.id);
    const missed = items.filter(item => !item.right);
    return { section, count: items.length, missed };
  }).sort((left, right) => right.missed.length / right.count - left.missed.length / left.count ||
    right.section.weight - left.section.weight);
  return `
    <section class="panel subsection" aria-labelledby="reading-plan-title">
      <h2 id="reading-plan-title">Your Study Plan</h2>
      ${priorities.some(entry => entry.missed.length) ? `
        <p>Start with the area with the highest share of missed or skipped items. Study the linked topics, complete their quizzes, and retry missed questions before taking the timed exam.</p>
        <ol class="refs">
          ${priorities.filter(entry => entry.missed.length).map(({section, count, missed}) => `
            <li><a href="#${config.guide.route}/${section.id}">${html(section.title)}</a>
              <strong> · ${count - missed.length} of ${count} correct</strong>
              <div>Review ${html([...new Set(missed.map(item => item.skill))].join(", "))}.</div>
              ${literacyDiagnosticLinks(kind, missed)}
              <a href="#${guide.route}/practice/${section.id}">Practice this area</a>
            </li>`).join("")}
        </ol>` : `<p>You answered every selected-response question correctly. ${config.written.length ? "Review your written work next." : "Use a timed attempt to check pacing and transfer."}</p>`}
      ${config.written.length ? `<h3 class="literacy-note">Written Response Practice</h3>
      <ul class="refs">
        ${config.written.map((item, index) => {
          const writingScore = report.selfScores[index];
          const wroteResponse = Boolean(report.responses[index]?.trim());
          const next = !wroteResponse ? "Write a response to this case, then compare it with the model." :
            writingScore == null ? "Compare your response with the model below and enter a self-score." :
            writingScore !== guide.topScore ? "Revise your response using the criteria you missed, then practice another case." :
            "Try a different case without notes to see if you can repeat your performance.";
          return `<li><strong>${html(item.title)}.</strong> ${next}
            ${guide === nesReadingGuide ? nesWritingNextCase(index, report) : ""}
          </li>`;
        }).join("")}
      </ul>` : ""}
      <div class="actions">
        ${config.written.length ? button(guide.writingLink, guide.route + "/" + guide.writingRoute + (guide === praxisReadingGuide ? "/workshop" : "")) : ""}
        ${guide.timedExamRoute ? button("Open full-length exam", guide.route + "/" + guide.timedExamRoute, true) : ""}
      </div>
    </section>`;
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

function readingAssessmentResults(kind, report) {
  const config = readingAssessments[kind];
  const diagnostic = config.route === "diagnostic";
  const title = diagnostic ? "Diagnostic Results and Study Plan" : "Full-Length Practice Exam Results";
  const overview = readingAssessmentPath(kind);
  if (!report) return `<div class="narrow">${intro(title, "Complete the assessment to see your results.")}${button("Open assessment", overview, true)}</div>`;
  const results = readingAssessmentItemResults(kind, report);
  const right = results.filter(item => item.right).length;
  const answered = results.filter(item => item.selected != null).length;
  return `
    <div class="narrow" data-reading-report="${kind}">
      <a class="breadcrumb" href="#${config.guide.route}">${config.guide.title}</a>
      ${intro(title, (report.timedOut ? "Time expired. " : "") + right + " of " + results.length + " selected-response questions correct. " +
        (results.length - answered) + " unanswered.")}
      ${diagnostic ? (config.guide === praxis5002Guide ? praxis5002StudyPriorities(kind, report) : readingAssessmentStudyPlan(kind, results, report)) : `
        <section class="panel">
          <h2>${config.guide.resultsHeading || "Selected Responses by Category"}</h2>
          <ul class="refs">
            ${config.guide.sections.map(section => {
              const category = results.filter(item => item.section === section.id);
              return `<li><a href="#${config.guide.route}/${section.id}">${html(section.title)}</a> · ${category.filter(item => item.right).length} of ${category.length} correct</li>`;
            }).join("")}
          </ul>
          <p class="literacy-note">These results show the number of practice questions answered correctly. Official score reports use a scaled score.</p>
        </section>`}
      ${!diagnostic && config.guide === praxis5002Guide ? praxis5002StudyPriorities(kind, report) : ""}
      ${!diagnostic ? literacyAssessmentComparison(readReadingAssessmentState(literacyExamForAssessment(kind).diagnostic).report, kind, report) : ""}
      <div class="actions">
        <button type="button" class="button" data-literacy-review-assessment="${kind}">Add missed and skipped items to review</button>
        ${button("Open my study plan", config.guide.route + "/progress")}
      </div>
      ${config.written.length ? `<section class="lesson subsection praxis-reading-written">
        <h2>Review Your Written Responses</h2>
        <p>${config.guide.rubric} Review the model and scoring points before choosing.</p>
        ${config.written.map((item, index) => {
          const response = report.responses[index]?.trim();
          return `<h3>${html(item.title)}</h3>
            <details class="literacy-reveal">
              <summary>Review the prompt, your response, and the model</summary>
              ${readingWrittenEvidence(item)}
              <ol class="refs">${item.tasks.map(task => `<li>${html(task)}</li>`).join("")}</ol>
              <p><strong>Your response</strong></p>
              <p class="reading-response-copy">${html(response || "Unanswered")}</p>
              <p><strong>Model response</strong></p>
              ${item.model.map(paragraph => `<p>${html(paragraph)}</p>`).join("")}
              <p><strong>Scoring check.</strong> ${html(item.scoring)}</p>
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
        <p class="literacy-note"><a href="${config.guide.writingGuide}">${config.guide.writingGuideLabel}</a></p>
      </section>` : ""}
      <details class="panel subsection reading-review">
        <summary>Review all ${results.length} selected-response answers</summary>
        <ol class="quiz-results">
          ${results.map(item => `<li><strong>${html(item.prompt)}</strong>
            <p>${item.right ? "Correct." : item.selected == null ? "Unanswered." : "Your answer was “" + html(readingAssessmentOptionText(item, item.selected)) + ".”"}</p>
            ${item.right ? "" : `<p><strong>${item.correct ? "Correct answers." : "Correct answer."}</strong> ${html(readingAssessmentOptionText(item, item.correct || 0))}</p>`}
            <p>${html(item.explanation)}</p>
            ${item.topic ? `<p><a href="#${literacyTopicByExam[praxis5002Exam].get(item.topic).path}">Study ${html(item.skill)}</a></p>` : ""}
          </li>`).join("")}
        </ol>
      </details>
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
    if (!state.run) saveReadingAssessmentState(kind, { ...state, run: newReadingAssessmentRun(kind) });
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
  if (control.hasAttribute("data-reading-index")) run.index = Number(control.dataset.readingIndex);
  if (control.hasAttribute("data-reading-flag")) run.flags[run.index] = !run.flags[run.index];
  if (control.hasAttribute("data-reading-clear")) delete run.answers[run.index];
  saveReadingAssessmentState(kind, state);
  if (control.hasAttribute("data-reading-index")) {
    redrawReadingAssessmentItem();
  } else {
    const navigation = active.holder.querySelector(".reading-exam-navigation");
    const open = navigation?.open;
    render();
    const updated = document.querySelector(".reading-exam-navigation");
    if (updated) updated.open = Boolean(open);
    document.querySelector(control.hasAttribute("data-reading-flag") ? "[data-reading-flag]" : "[data-reading-clear]")?.focus();
  }
});

document.addEventListener("input", event => {
  const field = event.target;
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
      holder.querySelector("#reading-plan-title").parentElement.outerHTML = readingAssessmentStudyPlan(kind, readingAssessmentItemResults(kind, state.report), state.report);
      formatStudyHeadings(holder);
      status.textContent = "Study plan updated.";
    } else if (config.guide === nesReadingGuide) {
      holder.querySelector('[data-reading-recommendation="' + index + '"]').innerHTML = nesWritingNextCase(index, state.report);
      status.textContent = "Practice recommendation updated.";
    } else {
      status.textContent = "Self-score updated.";
    }
  }
});

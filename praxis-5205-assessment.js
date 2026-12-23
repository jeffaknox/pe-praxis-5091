"use strict";

const praxisReadingAssessments = {
  diagnostic: { title: "Praxis 5205 Diagnostic", items: 30, written: [praxisReadingExamWriting.diagnostic] },
  "full-exam": { title: "Praxis 5205 Full-Length Practice Exam", items: 90, minutes: 150, written: praxisReadingExamWriting.full }
};
const praxisReadingStoragePrefix = "praxis-5205-assessment-v1-";
const praxisReadingMemory = {};

function readPraxisReadingState(kind) {
  try {
    return JSON.parse(localStorage.getItem(praxisReadingStoragePrefix + kind)) || praxisReadingMemory[kind] || {};
  } catch {
    return praxisReadingMemory[kind] || {};
  }
}

function savePraxisReadingState(kind, state) {
  praxisReadingMemory[kind] = state;
  try {
    localStorage.setItem(praxisReadingStoragePrefix + kind, JSON.stringify(state));
  } catch {
    // Keep this session usable if browser storage is unavailable.
  }
}

function praxisReadingPageContent(topic, activity, section) {
  if (!topic) return praxisReadingHome();
  if (section && !activity) return praxisReadingSection(section);
  if (!Object.hasOwn(praxisReadingAssessments, topic)) return notFound();
  const state = readPraxisReadingState(topic);
  if (praxisReadingTimeExpired(state.run)) finishPraxisReading(topic, state);
  const latest = readPraxisReadingState(topic);
  if (activity === "results") return praxisReadingAssessmentResults(topic, latest.report);
  if (activity === "session" && latest.run) return praxisReadingAssessmentSession(topic, latest.run);
  if (activity === "session" && latest.report) return praxisReadingAssessmentResults(topic, latest.report);
  if (!activity || activity === "session") return praxisReadingAssessmentIntro(topic, latest);
  return notFound();
}

function praxisReadingItems(kind) {
  return praxisReadingAssessmentBanks[kind];
}

function praxisReadingTimeExpired(run) {
  return Boolean(run?.deadline && Date.now() >= run.deadline);
}

function newPraxisReadingRun(kind) {
  const config = praxisReadingAssessments[kind];
  return {
    id: globalThis.crypto?.randomUUID?.() || Date.now() + "-" + Math.random(),
    index: 0,
    answers: {},
    responses: {},
    flags: {},
    order: praxisReadingItems(kind).map(item => shuffled(item.options.map((_, index) => index))),
    deadline: config.minutes ? Date.now() + config.minutes * 60_000 : null
  };
}

function finishPraxisReading(kind, state) {
  if (!state.run) return;
  const { answers, responses, order } = state.run;
  savePraxisReadingState(kind, {
    report: { answers, responses, order, selfScores: {}, timedOut: praxisReadingTimeExpired(state.run) }
  });
}

function praxisReadingAssessmentIntro(kind, state) {
  const config = praxisReadingAssessments[kind];
  const diagnostic = kind === "diagnostic";
  const planningPath = praxisReadingRoute + "/" + kind;
  return `
    <div class="narrow">
      <a class="breadcrumb" href="#${praxisReadingRoute}">Praxis 5205 study guide</a>
      ${intro(config.title, diagnostic
        ? "Complete 30 untimed selected-response questions across Categories I–V and one written case for Category VI. Submit before reviewing answers and getting a study plan."
        : "Allow 150 minutes for 90 selected-response questions and three written responses. The timer starts when you begin and keeps running if you leave or refresh.")}
      <section class="panel">
        <p>${diagnostic ? "If you skip the written case, the plan will recommend written practice. Review your response against the model to record a self-score after submission." : "The practice questions in this version use single-answer choices. You can flag items and review your answers before submitting. After submission, score your written responses against the included criteria."}</p>
        <p class="muted">Attempts and results are saved in this browser when local storage is available.</p>
        <div class="actions">
          ${state.run ? button("Resume attempt", planningPath + "/session", true) :
            `<button type="button" class="button primary" data-reading-start="${kind}">${state.report ? "Start another attempt" : "Begin assessment"}</button>`}
          ${state.report ? button(diagnostic ? "Open latest study plan" : "Review latest results", planningPath + "/results") : ""}
        </div>
      </section>
    </div>`;
}

function praxisReadingPosition(run, questionCount) {
  const answered = Array.from({length: questionCount}, (_, index) => Object.hasOwn(run.answers, index)).filter(Boolean).length;
  const written = Object.values(run.responses).filter(response => response.trim()).length;
  return { answered, written };
}

function praxisReadingProgressLabel(run, kind) {
  const items = praxisReadingItems(kind).length;
  const count = praxisReadingPosition(run, items);
  return count.answered + " of " + items + " selected responses · " +
    count.written + " of " + praxisReadingAssessments[kind].written.length + " written responses";
}

function praxisReadingJumpState(run, index, itemCount) {
  const written = index >= itemCount;
  const answered = written ? Boolean(run.responses[index - itemCount]?.trim()) : Object.hasOwn(run.answers, index);
  const title = written ? "Written response " + (index - itemCount + 1) : "Question " + (index + 1);
  const label = title + (answered ? ", answered" : ", unanswered") + (run.flags[index] ? ", flagged" : "");
  return { answered, label };
}

function updatePraxisReadingProgress(active) {
  const { holder, kind, state } = active;
  const index = state.run.index;
  holder.querySelector("[data-reading-progress]").textContent = praxisReadingProgressLabel(state.run, kind);
  const jump = holder.querySelector('.reading-jump[data-reading-index="' + index + '"]');
  if (!jump) return;
  const { answered, label } = praxisReadingJumpState(state.run, index, praxisReadingItems(kind).length);
  jump.classList.toggle("reading-answered", answered);
  jump.setAttribute("aria-label", label);
}

function praxisReadingAssessmentSession(kind, run) {
  const config = praxisReadingAssessments[kind];
  const items = praxisReadingItems(kind);
  const total = items.length + config.written.length;
  const count = praxisReadingPosition(run, items.length);
  const question = items[run.index];
  const atReview = run.index === total;
  const writtenIndex = run.index - items.length;
  const written = config.written[writtenIndex];
  const marked = Object.keys(run.flags).filter(index => run.flags[index]).map(Number);
  const itemLinks = (first, last) => Array.from({length: last - first}, (_, offset) => {
    const index = first + offset;
    const isWritten = index >= items.length;
    const { answered, label } = praxisReadingJumpState(run, index, items.length);
    return `<li><button type="button" class="button reading-jump${answered ? " reading-answered" : ""}" data-reading-index="${index}" aria-label="${label}"${run.index === index ? ' aria-current="step"' : ""}>${isWritten ? "W" + (index - items.length + 1) : index + 1}${run.flags[index] ? " ⚑" : ""}</button></li>`;
  }).join("");
  return `
    <div class="narrow" data-reading-run="${kind}" data-reading-run-id="${html(run.id)}" data-reading-run-index="${run.index}">
      <a class="breadcrumb" href="#${praxisReadingRoute}/${kind}">Assessment overview</a>
      <div class="page-intro"><h1>${config.title}</h1></div>
      <div class="quizbar">
        <span data-reading-progress>${praxisReadingProgressLabel(run, kind)}</span>
        ${run.deadline ? '<span id="praxis-reading-clock" aria-label="Time remaining"></span>' : ""}
      </div>
      <section class="lesson" aria-labelledby="reading-exam-item">
        ${question ? `
          <h2 id="reading-exam-item" tabindex="-1">Question ${run.index + 1} of ${items.length}</h2>
          <fieldset class="literacy-question reading-exam-choices">
            <legend>${html(question.prompt)}</legend>
            ${run.order[run.index].map(option => `<label class="choice">
              <input name="reading-exam-answer" type="radio" value="${option}" data-reading-answer ${run.answers[run.index] === option ? "checked" : ""}>
              <span>${html(question.options[option])}</span></label>`).join("")}
          </fieldset>` : written ? `
          <h2 id="reading-exam-item" tabindex="-1">Written Response ${writtenIndex + 1} of ${config.written.length}</h2>
          <p><strong>${html(written.title)}</strong></p>
          <p>${html(written.scenario)}</p>
          <ol class="refs">${written.tasks.map(task => `<li>${html(task)}</li>`).join("")}</ol>
          <label class="reading-draft-label" for="reading-exam-draft">Your response</label>
          <textarea id="reading-exam-draft" data-reading-draft="${writtenIndex}" rows="12" maxlength="16000">${html(run.responses[writtenIndex] || "")}</textarea>` : `
          <h2 id="reading-exam-item" tabindex="-1">Review and Submit</h2>
          <p>${items.length - count.answered} selected-response and ${config.written.length - count.written} written items unanswered.</p>
          ${marked.length ? `<p>Flagged for review: ${marked.sort((a, b) => a - b).map(index => index < items.length ? "Question " + (index + 1) : "Written response " + (index - items.length + 1)).join(", ")}.</p>` : ""}
          <p>Submitting ends this attempt and reveals the answers, explanations, and writing rubrics.</p>`}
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
        <summary>Jump to a question or written response</summary>
        <ol class="reading-jump-list">${itemLinks(0, items.length)}</ol>
        <ol class="reading-jump-list">${itemLinks(items.length, total)}</ol>
        <button type="button" class="button" data-reading-index="${total}">Review and submit</button>
      </details>
    </div>`;
}

function tickPraxisReadingExam() {
  const timer = document.querySelector("#praxis-reading-clock");
  const state = readPraxisReadingState("full-exam");
  if (!timer || !state.run || !state.run.deadline) return false;
  if (praxisReadingTimeExpired(state.run)) {
    finishPraxisReading("full-exam", state);
    location.hash = praxisReadingRoute + "/full-exam/results";
    return false;
  }
  const seconds = Math.ceil((state.run.deadline - Date.now()) / 1000);
  const output = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0") + " remaining";
  if (timer.textContent !== output) timer.textContent = output;
  return true;
}

function praxisReadingResults(kind, report) {
  return praxisReadingItems(kind).map((item, index) => ({
    ...item,
    number: index + 1,
    selected: report.answers[index],
    right: report.answers[index] === 0
  }));
}

function praxisReadingStudyPlan(results, report) {
  const priorities = praxisReadingSections.slice(0, 5).map(section => {
    const items = results.filter(result => result.section === section.id);
    const missed = items.filter(item => !item.right);
    return { section, count: items.length, missed };
  }).sort((left, right) => right.missed.length / right.count - left.missed.length / left.count ||
    right.section.weight - left.section.weight);
  const writingScore = report.selfScores[0];
  const wroteResponse = Boolean(report.responses[0]?.trim());
  return `
    <section class="panel subsection" aria-labelledby="reading-plan-title">
      <h2 id="reading-plan-title">Your Study Plan</h2>
      ${priorities.some(entry => entry.missed.length) ? `
        <p>Start with the areas where you missed the most. Review the topics listed, then take that section’s quiz.</p>
        <ol class="refs">
          ${priorities.filter(entry => entry.missed.length).map(({section, count, missed}) => `
            <li><a href="#${praxisReadingRoute}/${section.id}">${html(section.title)}</a>
              <strong> · ${count - missed.length} of ${count} correct</strong>
              <div>Review ${html([...new Set(missed.map(item => item.skill))].join(", "))}.</div>
            </li>`).join("")}
        </ol>` : '<p>You answered every selected-response question correctly. Review writing next, then use the timed exam to practice pacing.</p>'}
      <p class="literacy-note"><strong>Written response.</strong>
        ${!wroteResponse ? "Complete a written case before attempting the timed exam." : writingScore == null ?
          "Compare your response with the model below and enter a self-score to finish this part of your plan." :
          writingScore < 3 ? "Revise your answer using the criteria you missed, then practice another case." :
          "Try a different case without notes to see if you can repeat your performance."}
        <a href="#${praxisReadingRoute}/assessment-instruction">Practice instructional decision making</a>.
      </p>
      <div class="actions">${button("Open full-length exam", praxisReadingRoute + "/full-exam", true)}</div>
    </section>`;
}

function praxisReadingAssessmentResults(kind, report) {
  const diagnostic = kind === "diagnostic";
  const config = praxisReadingAssessments[kind];
  const title = diagnostic ? "Diagnostic Results and Study Plan" : "Full-Length Practice Exam Results";
  const overview = praxisReadingRoute + "/" + kind;
  if (!report) return `<div class="narrow">${intro(title, "Complete the assessment to see your results.")}${button("Open assessment", overview, true)}</div>`;
  const results = praxisReadingResults(kind, report);
  const right = results.filter(item => item.right).length;
  const answered = results.filter(item => item.selected != null).length;
  return `
    <div class="narrow" data-reading-report="${kind}">
      <a class="breadcrumb" href="#${praxisReadingRoute}">Praxis 5205 study guide</a>
      ${intro(title, (report.timedOut ? "Time expired. " : "") + right + " of " + results.length + " selected-response questions correct. " +
        (results.length - answered) + " unanswered.")}
      ${diagnostic ? praxisReadingStudyPlan(results, report) : `
        <section class="panel">
          <h2>Selected Responses by Category</h2>
          <ul class="refs">
            ${praxisReadingSections.slice(0, 5).map(section => {
              const category = results.filter(item => item.section === section.id);
              return `<li><a href="#${praxisReadingRoute}/${section.id}">${html(section.title)}</a> · ${category.filter(item => item.right).length} of ${category.length} correct</li>`;
            }).join("")}
          </ul>
          <p class="literacy-note">These are practice scores. ETS reports an official scaled score using its own scoring process.</p>
        </section>`}
      <section class="lesson subsection praxis-reading-written">
        <h2>Review Your Written Responses</h2>
        <p>Score each response on a 0–3 practice scale. Use 3 for a complete, well-supported response, 2 for generally sound work with limited detail, 1 for partial understanding, and 0 for a blank or off-topic response or one that shows no relevant understanding. Review the model and scoring points before choosing.</p>
        ${config.written.map((item, index) => {
          const response = report.responses[index]?.trim();
          return `<h3>${html(item.title)}</h3>
            <details class="literacy-reveal">
              <summary>Review the prompt, your response, and the model</summary>
              <p>${html(item.scenario)}</p>
              <ol class="refs">${item.tasks.map(task => `<li>${html(task)}</li>`).join("")}</ol>
              <p><strong>Your response</strong></p>
              <p class="reading-response-copy">${html(response || "Unanswered")}</p>
              <p><strong>Model response</strong></p>
              ${item.model.map(paragraph => `<p>${html(paragraph)}</p>`).join("")}
              <p><strong>Scoring check.</strong> ${html(item.scoring)}</p>
              ${response ? `<label class="reading-score-label">Your self-score
                <select data-reading-score="${index}">
                  <option value="">Choose a score</option>
                  ${[0, 1, 2, 3].map(score => `<option value="${score}" ${report.selfScores[index] === score ? "selected" : ""}>${score} of 3</option>`).join("")}
                </select>
              </label>
              ${diagnostic ? '<p data-reading-score-status role="status"></p>' : ""}` : ""}
            </details>`;
        }).join("")}
        <p class="literacy-note"><a href="${praxisReadingCompanion}#page=23">ETS constructed-response scoring guidance</a></p>
      </section>
      <details class="panel subsection reading-review">
        <summary>Review all ${results.length} selected-response answers</summary>
        <ol class="quiz-results">
          ${results.map(item => `<li><strong>${html(item.prompt)}</strong>
            <p>${item.right ? "Correct." : item.selected == null ? "Unanswered." : "Your answer was “" + html(item.options[item.selected]) + ".”"}</p>
            ${item.right ? "" : `<p><strong>Correct answer.</strong> ${html(item.options[0])}</p>`}
            <p>${html(item.explanation)}</p>
          </li>`).join("")}
        </ol>
      </details>
      <div class="actions">${button("Assessment overview", overview)}</div>
    </div>`;
}

function redrawPraxisReadingItem() {
  render();
  document.querySelector("#reading-exam-item")?.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function activePraxisReadingRun(element) {
  const holder = element.closest("[data-reading-run]");
  if (!holder) return null;
  const kind = holder.dataset.readingRun;
  const state = readPraxisReadingState(kind);
  if (state.run?.id !== holder.dataset.readingRunId || state.run.index !== Number(holder.dataset.readingRunIndex)) {
    render();
    return null;
  }
  if (praxisReadingTimeExpired(state.run)) {
    finishPraxisReading(kind, state);
    location.hash = praxisReadingRoute + "/" + kind + "/results";
    return null;
  }
  return { kind, state, holder };
}

document.addEventListener("click", event => {
  const control = event.target.closest("[data-reading-start], [data-reading-index], [data-reading-submit], [data-reading-flag], [data-reading-clear]");
  if (!control) return;
  if (control.dataset.readingStart) {
    const kind = control.dataset.readingStart;
    const state = readPraxisReadingState(kind);
    if (!state.run) savePraxisReadingState(kind, { ...state, run: newPraxisReadingRun(kind) });
    location.hash = praxisReadingRoute + "/" + kind + "/session";
    return;
  }
  const active = activePraxisReadingRun(control);
  if (!active) return;
  const { kind, state } = active;
  const run = state.run;
  if (control.hasAttribute("data-reading-submit")) {
    finishPraxisReading(kind, state);
    location.hash = praxisReadingRoute + "/" + kind + "/results";
    return;
  }
  if (control.hasAttribute("data-reading-index")) run.index = Number(control.dataset.readingIndex);
  if (control.hasAttribute("data-reading-flag")) run.flags[run.index] = !run.flags[run.index];
  if (control.hasAttribute("data-reading-clear")) delete run.answers[run.index];
  savePraxisReadingState(kind, state);
  if (control.hasAttribute("data-reading-index")) {
    redrawPraxisReadingItem();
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
  const active = activePraxisReadingRun(field);
  if (!active) return;
  const { kind, state } = active;
  state.run.responses[field.dataset.readingDraft] = field.value;
  savePraxisReadingState(kind, state);
  updatePraxisReadingProgress(active);
});

document.addEventListener("change", event => {
  const field = event.target;
  if (field.hasAttribute("data-reading-answer")) {
    const active = activePraxisReadingRun(field);
    if (!active) return;
    const { kind, state } = active;
    state.run.answers[state.run.index] = Number(field.value);
    savePraxisReadingState(kind, state);
    updatePraxisReadingProgress(active);
  }
  if (field.hasAttribute("data-reading-score")) {
    const holder = field.closest("[data-reading-report]");
    const kind = holder.dataset.readingReport;
    const state = readPraxisReadingState(kind);
    if (!state.report) return;
    const index = Number(field.dataset.readingScore);
    if (field.value === "") delete state.report.selfScores[index];
    else state.report.selfScores[index] = Number(field.value);
    savePraxisReadingState(kind, state);
    if (kind === "diagnostic") {
      holder.querySelector("#reading-plan-title").parentElement.outerHTML = praxisReadingStudyPlan(praxisReadingResults(kind, state.report), state.report);
      holder.querySelector("[data-reading-score-status]").textContent = "Study plan updated.";
    }
  }
});

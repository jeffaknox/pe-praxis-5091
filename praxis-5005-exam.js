"use strict";

const praxis5005FullKind = "praxis-5005-full-exam";

function praxis5005ExamQuestionState(run, index) {
  const answered = Object.hasOwn(run.answers, index);
  const flagged = Boolean(run.flags?.[index]);
  return { answered, flagged, label: "Question " + (index + 1) + (answered ? ", answered" : ", unanswered") + (flagged ? ", flagged" : "") };
}

function praxis5005ExamSession(run) {
  const items = readingAssessmentItems(praxis5005FullKind).slice(0, run.order.length);
  return `<article class="narrow science-exam" data-science-exam="${html(run.id)}">
    <a class="breadcrumb" href="#${readingAssessmentPath(praxis5005FullKind)}">Assessment Overview</a>
    ${intro("Praxis 5005 Full-Length Practice Exam", "Answer in any order. Flag a question to revisit it before or after submitting.")}
    <div class="quizbar science-exam-bar">
      <span data-science-exam-count aria-live="polite">${praxis5005ExamCount(run)}</span>
      <span id="praxis-reading-clock" role="timer" aria-label="Time remaining"></span>
      <button type="button" class="button primary" data-science-submit>Submit Exam</button>
    </div>
    <nav class="panel subsection" aria-label="Exam questions">
      <h2>Jump to a Question</h2>
      <ul class="reading-jump-list">
        ${items.map((_, index) => {
          const status = praxis5005ExamQuestionState(run, index);
          return `<li><button type="button" class="button reading-jump${status.answered ? " reading-answered" : ""}"
            data-science-jump="${index}" aria-label="${status.label}">${index + 1}${status.flagged ? " ⚑" : ""}</button></li>`;
        }).join("")}
      </ul>
    </nav>
    ${praxis5003Calculator()}
    ${items.map((item, index) => `<section class="lesson subsection science-exam-item" aria-labelledby="science-exam-heading-${index}">
      <div class="science-exam-item-title">
        <h2 id="science-exam-heading-${index}" tabindex="-1">Question ${index + 1}</h2>
        ${praxis5005FlagButton(index, run.flags)}
      </div>
      <fieldset class="literacy-question reading-exam-choices">
        <legend>${html(item.prompt)}</legend>
        ${item.exhibit?.() ?? ""}
        ${run.order[index].map(option => `<label class="choice">
          <input name="science-answer-${index}" type="radio" value="${option}" data-science-answer="${index}" ${run.answers[index] === option ? "checked" : ""}>
          <span>${html(item.options[option])}</span></label>`).join("")}
      </fieldset>
      <div class="actions"><button type="button" class="button" data-science-clear="${index}">Clear Answer</button>
      <button type="button" class="button" data-science-jump="top">Question List</button></div>
    </section>`).join("")}
    <div class="actions"><button type="button" class="button primary" data-science-submit>Submit Exam</button></div>
    ${praxis5005ExamDialog()}
  </article>`;
}

function praxis5005ExamCount(run) {
  return Object.keys(run.answers).length + " of " + run.order.length + " answered · " +
    Object.values(run.flags || {}).filter(Boolean).length + " flagged";
}

function praxis5005FlagButton(index, flags, onResults = false) {
  const flagged = Boolean(flags?.[index]);
  return `<button type="button" class="button science-exam-flag" data-science-flag="${index}" aria-pressed="${flagged}">
    ${flagged ? "⚑ Flagged · Edit Note" : onResults ? "Report a Question Issue" : "Flag for Review"}</button>`;
}

function praxis5005ExamDialog() {
  return `<dialog class="panel science-exam-dialog" data-science-dialog aria-labelledby="science-flag-title">
    <form data-science-note-form>
      <h2 id="science-flag-title">Flag for Review</h2>
      <p>Flag this question to find it later. If you see a problem, describe it below. Leave out names or other personal information.</p>
      <p class="meta">Notes save in this browser. Use Copy Issue to share a note with the project.</p>
      <label for="science-question-note">Question issue (optional)</label>
      <textarea id="science-question-note" name="note" maxlength="1200" rows="4"></textarea>
      <p role="status" data-science-note-status></p>
      <div class="actions">
        <button class="button primary" type="submit">Save Flag</button>
        ${window.PraxisAccountConfig?.questionReports ? `<button class="button" type="button" data-science-send>Send Issue</button>` : ""}
        <button class="button" type="button" data-science-copy>Copy Issue</button>
        <button class="button" type="button" data-science-unflag>Remove Flag</button>
        <button class="button" type="button" data-science-close>Close</button>
      </div>
    </form>
  </dialog>`;
}

function praxis5005ExamActive(control) {
  const holder = control.closest("[data-science-exam], [data-science-results]");
  if (!holder) return null;
  const state = readReadingAssessmentState(praxis5005FullKind);
  const isRun = holder.hasAttribute("data-science-exam");
  const attempt = isRun ? state.run : state.report;
  if (!attempt || (isRun ? attempt.id !== holder.dataset.scienceExam : String(attempt.completedAt) !== holder.dataset.scienceResults)) return null;
  if (isRun && readingAssessmentTimeExpired(attempt)) {
    finishReadingAssessment(praxis5005FullKind, state);
    location.hash = readingAssessmentPath(praxis5005FullKind) + "/results";
    return null;
  }
  return { state, attempt, holder, isRun };
}

function praxis5005UpdateExamState(active, index) {
  saveReadingAssessmentState(praxis5005FullKind, active.state);
  const { holder, attempt } = active;
  const progress = holder.querySelector("[data-science-exam-count]");
  if (progress) progress.textContent = praxis5005ExamCount(attempt);
  const status = praxis5005ExamQuestionState(attempt, index);
  const jump = holder.querySelector(`[data-science-jump="${index}"]`);
  if (jump) {
    jump.classList.toggle("reading-answered", status.answered);
    jump.setAttribute("aria-label", status.label);
    jump.textContent = (index + 1) + (status.flagged ? " ⚑" : "");
  }
  const flag = holder.querySelector(`[data-science-flag="${index}"]`);
  flag?.setAttribute("aria-pressed", String(status.flagged));
  if (flag) flag.textContent = status.flagged ? "⚑ Flagged · Edit Note" : active.isRun ? "Flag for Review" : "Report a Question Issue";
  if (!active.isRun) {
    const nav = holder.querySelector("[data-science-flagged-results]");
    if (nav) nav.innerHTML = praxis5005FlaggedResultLinks(attempt);
  }
}

const praxis5005IssueMemory = new Map();

function praxis5005IssueKey() {
  return elementaryLocalKey("praxis-5005-question-issues-v1");
}

function praxis5005Issues() {
  const key = praxis5005IssueKey();
  return stored(key) || praxis5005IssueMemory.get(key) || {};
}

function praxis5005KeepIssue(report) {
  const key = praxis5005IssueKey();
  const issues = { ...praxis5005Issues(), [report.id]: report };
  praxis5005IssueMemory.set(key, issues);
  try { localStorage.setItem(key, JSON.stringify(issues)); } catch {}
}

function praxis5005IssueText(report) {
  const item = readingAssessmentItems(praxis5005FullKind)[report.index];
  return `Praxis 5005 Full-Length Practice Exam · Question ${report.index + 1} (${item.id})\n${item.prompt}\n\nIssue: ${report.text}`;
}

function praxis5005IssueOverview() {
  const count = Object.keys(praxis5005Issues()).length;
  return count ? `<p>${count} question ${count === 1 ? "issue is" : "issues are"} saved in this browser.
    <button type="button" class="button" data-science-copy-all>Copy Saved Question Issues</button></p>
    <p role="status" data-science-copy-status></p>` : "";
}

function praxis5005ExamNote(active, dialog) {
  const index = Number(dialog.dataset.index);
  const note = dialog.querySelector("textarea").value.trim();
  active.attempt.notes ||= {};
  const existing = active.attempt.notes[index];
  if (note) {
    const report = existing?.text === note ? existing : { text: note, index, id: crypto.randomUUID(), sent: false };
    active.attempt.notes[index] = report;
    praxis5005KeepIssue(report);
  }
  else delete active.attempt.notes[index];
  active.attempt.flags ||= {};
  active.attempt.flags[index] = true;
  praxis5005UpdateExamState(active, index);
  return active.attempt.notes[index];
}

async function praxis5005SendIssue(control, active, dialog) {
  const report = praxis5005ExamNote(active, dialog);
  const status = dialog.querySelector("[data-science-note-status]");
  if (!report) {
    status.textContent = "Describe the issue before sending it.";
    dialog.querySelector("textarea").focus();
    return;
  }
  if (report.sent) { status.textContent = "Report received by the site."; return; }
  if (!account?.state().user) {
    status.textContent = "Saved in this browser. Sign in to send your issue to the site or copy it to share.";
    return;
  }
  const index = Number(dialog.dataset.index);
  const identity = readingStateKey(praxis5005FullKind);
  control.disabled = true;
  status.textContent = "Sending issue…";
  try {
    await account.sendScienceQuestionReport({ report_id: report.id, question_number: index + 1, issue_text: report.text });
    if (readingStateKey(praxis5005FullKind) === identity) {
      praxis5005KeepIssue({ ...report, sent: true });
      const latest = readReadingAssessmentState(praxis5005FullKind);
      const attempt = active.isRun && latest.run?.id === active.attempt.id ? latest.run :
        (active.isRun ? latest.report?.id === active.attempt.id : latest.report?.completedAt === active.attempt.completedAt) ? latest.report : null;
      if (attempt?.notes?.[index]?.id === report.id) {
        attempt.notes[index].sent = true;
        saveReadingAssessmentState(praxis5005FullKind, latest);
      }
    }
    status.textContent = "Report received by the site.";
  } catch {
    status.textContent = "The site could not receive the report. Your note is saved in this browser. You can retry or copy the issue.";
  } finally {
    control.disabled = false;
  }
}

document.addEventListener("click", async event => {
  if (event.target.closest("[data-science-copy-all]")) {
    const status = document.querySelector("[data-science-copy-status]");
    try {
      await navigator.clipboard.writeText(Object.values(praxis5005Issues()).map(praxis5005IssueText).join("\n\n---\n\n"));
      status.textContent = "Saved question issues copied.";
    } catch {
      status.textContent = "Clipboard access was unavailable. Open an issue and copy the note text.";
    }
    return;
  }
  const control = event.target.closest("[data-science-jump], [data-science-clear], [data-science-flag], [data-science-submit], [data-science-close], [data-science-unflag], [data-science-copy], [data-science-send]");
  if (!control) return;
  const active = praxis5005ExamActive(control);
  if (!active) return;
  const { attempt, holder } = active;
  if (control.hasAttribute("data-science-submit")) {
    const skipped = attempt.order.length - Object.keys(attempt.answers).length;
    const message = skipped ? `Submit this exam with ${skipped} unanswered ${skipped === 1 ? "question" : "questions"}?` : "Submit the exam and reveal the answers?";
    if (window.confirm(message)) {
      finishReadingAssessment(praxis5005FullKind, active.state);
      location.hash = readingAssessmentPath(praxis5005FullKind) + "/results";
    }
    return;
  }
  if (control.hasAttribute("data-science-jump")) {
    const target = control.dataset.scienceJump;
    const heading = target === "top" ? holder.querySelector("[data-science-jump='0']") : holder.querySelector("#science-exam-heading-" + target);
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: "start" });
    return;
  }
  if (control.hasAttribute("data-science-clear")) {
    const index = Number(control.dataset.scienceClear);
    delete attempt.answers[index];
    const field = holder.querySelector(`[data-science-answer="${index}"]:checked`);
    if (field) field.checked = false;
    praxis5005UpdateExamState(active, index);
    return;
  }
  const dialog = holder.querySelector("[data-science-dialog]");
  if (control.hasAttribute("data-science-flag")) {
    const index = Number(control.dataset.scienceFlag);
    attempt.flags ||= {};
    attempt.flags[index] = true;
    praxis5005UpdateExamState(active, index);
    dialog.dataset.index = index;
    dialog.querySelector("h2").textContent = "Flag for Review · Question " + (index + 1);
    dialog.querySelector("textarea").value = attempt.notes?.[index]?.text || "";
    dialog.querySelector("[data-science-note-status]").textContent = attempt.notes?.[index]?.sent ? "Report received by the site." : "";
    dialog.showModal();
    dialog.querySelector("textarea").focus();
  } else if (control.hasAttribute("data-science-close")) {
    dialog.close();
  } else if (control.hasAttribute("data-science-unflag")) {
    const index = Number(dialog.dataset.index);
    delete attempt.flags[index];
    praxis5005UpdateExamState(active, index);
    dialog.close();
  } else if (control.hasAttribute("data-science-send")) {
    await praxis5005SendIssue(control, active, dialog);
  } else if (control.hasAttribute("data-science-copy")) {
    const note = praxis5005ExamNote(active, dialog);
    const status = dialog.querySelector("[data-science-note-status]");
    if (!note) { status.textContent = "Describe the issue before copying it."; return; }
    try {
      await navigator.clipboard.writeText(praxis5005IssueText(note));
      status.textContent = "Issue copied with the question number and prompt.";
    } catch {
      dialog.querySelector("textarea").select();
      status.textContent = "Use your device’s Copy command to copy the selected note.";
    }
  }
});

document.addEventListener("submit", event => {
  const form = event.target.closest("[data-science-note-form]");
  if (!form) return;
  event.preventDefault();
  const active = praxis5005ExamActive(form);
  if (!active) return;
  const dialog = form.closest("dialog");
  praxis5005ExamNote(active, dialog);
  dialog.close();
});

document.addEventListener("change", event => {
  const field = event.target.closest("[data-science-answer]");
  if (!field) return;
  const active = praxis5005ExamActive(field);
  if (!active) return;
  const index = Number(field.dataset.scienceAnswer);
  active.attempt.answers[index] = Number(field.value);
  praxis5005UpdateExamState(active, index);
});

function praxis5005StudyItems(report) {
  return readingAssessmentItemResults(praxis5005FullKind, report)
    .filter(item => !item.right)
    .map(({number, selected}) => ({ number, selected }));
}

function praxis5005PersonalStudyGuide(missed) {
  const items = readingAssessmentItems(praxis5005FullKind);
  const byLesson = new Map();
  for (const result of missed) {
    const item = items[result.number - 1];
    if (!item) continue;
    if (!byLesson.has(item.path)) byLesson.set(item.path, []);
    byLesson.get(item.path).push({ ...result, item });
  }
  const priorities = [...byLesson].sort(([, first], [, second]) =>
    second.filter(result => result.selected != null).length - first.filter(result => result.selected != null).length ||
    second.length - first.length);
  return `<section class="panel subsection" aria-labelledby="science-study-guide-heading">
    <h2 id="science-study-guide-heading">Your Updated Science Study Guide</h2>
    ${priorities.length ? `<p>Start with the lessons tied to the most incorrect answers. Then complete the practice for topics you skipped.</p>
    <ol class="refs science-study-priorities">${priorities.map(([path, results]) => {
      const lesson = praxis5005Lessons.get(path.split("/").at(-1));
      const wrong = results.filter(result => result.selected != null).length;
      return `<li><h3>${html(lesson.title)}</h3>
        <p class="meta">${wrong} incorrect · ${results.length - wrong} unanswered</p>
        <p>${html(lesson.concept)}</p>
        <ul>${results.map(({number, selected, item}) => `<li>Question ${number}. ${html(
          selected == null ? item.explanation : item.explanations[selected] + " " + item.explanation
        )}</li>`).join("")}</ul>
        <p><a href="#${path}">Study ${html(lesson.title)} and take its 15-question quiz</a></p>
      </li>`;
    }).join("")}</ol>` : "<p>You answered every question correctly on this attempt.</p>"}
    ${missed.length ? `<div class="actions">${button("Retry Missed Questions",praxis5005Route+"/practice",true)}</div>` : ""}
  </section>`;
}

function praxis5005FlaggedResultLinks(report) {
  const flags = Object.keys(report.flags || {}).map(Number)
    .filter(index => report.flags[index] && index >= 0 && index < report.order.length).sort((a, b) => a - b);
  return flags.length ? `<h2>Flagged Questions</h2><ul class="reading-jump-list">
    ${flags.map(index => `<li><button type="button" class="button" data-science-jump="${index}">Question ${index + 1}</button></li>`).join("")}
    </ul>` : "";
}

function praxis5005ExamResults(report) {
  const overview = readingAssessmentPath(praxis5005FullKind);
  const title = "Praxis 5005 Full-Length Practice Exam Results";
  if (!report) return `<article class="narrow">${intro(title,"Complete an exam to see your results.")}
    ${button("Open Assessment",overview,true)}</article>`;
  const items = readingAssessmentItemResults(praxis5005FullKind, report);
  const correct = items.filter(item => item.right).length;
  const wrong = items.filter(item => !item.right && item.selected != null).length;
  return `<article class="narrow science-exam" data-science-results="${report.completedAt}">
    <a class="breadcrumb" href="#${overview}">Assessment Overview</a>
    ${intro(title,(report.timedOut ? "Time expired. " : "") + correct + " of " + items.length + " correct · " + wrong + " incorrect · " + (items.length-correct-wrong) + " unanswered")}
    ${praxis5005FullPlan(praxis5005FullSummary(report))}
    <nav class="subsection" data-science-flagged-results aria-label="Flagged exam questions">${praxis5005FlaggedResultLinks(report)}</nav>
    ${praxis5005PersonalStudyGuide(praxis5005StudyItems(report))}
    ${literacyAssessmentComparison(readReadingAssessmentState("praxis-5005-diagnostic").report,praxis5005FullKind,report)}
    <section class="lesson subsection">
      <h2>Review Every Answer</h2>
      ${items.map((item, index) => {
        const outcome = item.right ? "Correct" : item.selected == null ? "Unanswered" : "Incorrect";
        const feedback = !item.right && item.selected != null ? item.explanations[item.selected] : "";
        return `<section class="science-exam-result-item">
          <div class="science-exam-item-title">
            <h3 id="science-exam-heading-${index}" tabindex="-1">Question ${item.number} · ${outcome}</h3>
            ${praxis5005FlagButton(index, report.flags, true)}
          </div>
          <p>${html(item.prompt)}</p>
          ${item.exhibit?.() ?? ""}
          <p>Your answer · ${html(item.selected == null ? "Unanswered" : item.options[item.selected])}</p>
          ${item.right ? "" : `<p>Correct answer · ${html(item.options[0])}</p>`}
          ${feedback ? `<p>${html(feedback)}</p>` : ""}
          <p>${html(item.explanation)}</p>
          ${item.right ? "" : `<p><a href="#${item.path}">Review ${html(item.skill)}</a></p>`}
        </section>`;
      }).join("")}
    </section>
    ${praxis5005IssueOverview()}
    <div class="actions">
      ${button("Assessment Overview",overview)}
      ${button("Open My Study Plan",praxis5005Route+"/progress")}
    </div>
    ${praxis5005ExamDialog()}
  </article>`;
}

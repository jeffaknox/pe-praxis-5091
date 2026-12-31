"use strict";

function nesReviewItem(source, index) {
  if (source === "checkpoint" || source === "earlier-mixed") {
    const [code, ...question] = (source === "checkpoint" ? nesCheckpoint : nesMixedPractice)[index] ?? [];
    return code && { question, route: "nes/competency/" + code };
  }
  if (Object.hasOwn(nesModes, source)) {
    const [code, ...question] = nesModes[source].items[index] ?? [];
    const lesson = source === "exam" && nes516FullExamLesson(index);
    const diagnostic = source === "diagnostic" && nes516DiagnosticTarget(index);
    if (diagnostic) return { question, route: diagnostic.route, title: diagnostic.title };
    if (lesson) return { question, route: "nes/lesson/" + lesson.id, title: lesson.title };
    return code && { question, route: "nes/competency/" + code };
  }
  const lesson = nesLessonById.get(source);
  const question = lesson && nesLessonQuestions(lesson)[index];
  return question && { question, route: "nes/lesson/" + lesson.id };
}

function recordNesReview(queue, source, index, answer) {
  const key = source + ":" + index;
  if (answer === 0) delete queue[key];
  else queue[key] = true;
}

function nesMissedQueue() {
  if (saved.nes.missedReview) return saved.nes.missedReview;
  const queue = {};
  // Older profiles have the latest result per mode and the latest answers per lesson.
  const { lessons, checkpointResult, mixedAnswers, assessments } = saved.nes;
  for (const [id, answers] of Object.entries(lessons)) {
    for (const [index, answer] of Object.entries(answers)) recordNesReview(queue, id, index, answer);
  }
  for (const [index, answer] of Object.entries(checkpointResult ?? {})) recordNesReview(queue, "checkpoint", index, answer);
  for (const [index, answer] of Object.entries(mixedAnswers ?? {})) recordNesReview(queue, "earlier-mixed", index, answer);
  for (const [mode, report] of Object.entries(assessments?.results ?? {})) {
    report.order.forEach((index, step) => recordNesReview(queue, mode, index, report.answers[step]));
  }
  return saved.nes.missedReview = queue;
}

function nesMissedEntries() {
  return Object.keys(nesMissedQueue()).flatMap(key => {
    const [source, index] = key.split(":");
    const item = nesReviewItem(source, Number(index));
    return item ? [{ key, ...item }] : [];
  });
}

function nesMissedLink() {
  const count = nesMissedEntries().length;
  return button("Review Missed Questions" + (count ? " (" + count + ")" : ""), "nes/missed");
}

function nesMissedPage() {
  const entries = nesMissedEntries();
  return '<div class="narrow"><a class="breadcrumb" href="#nes/practice">NES Practice</a>' +
    intro("NES 516 Missed Questions", entries.length ?
      "Retry missed and skipped questions. A correct answer clears the question from this list." :
      "Your review list is empty. Questions appear here after an incorrect answer or when you skip them in a submitted assessment.") +
    '<p id="nes-missed-status" role="status">' + entries.length + ' to review</p>' +
    entries.map(({key, question, route, title}, index) =>
      '<section class="lesson subsection" data-nes-missed-item="' + html(key) + '">' +
      nesQuestion(question, index, undefined, '<p class="meta"><a href="#' + html(route) + '">' +
        html(title ? "Study " + title : "Study this topic") + '</a></p>') +
      '</section>').join("") +
    '<div class="actions">' + button("Open NES Practice", "nes/practice") + '</div></div>';
}

function answerNesMissed(trigger) {
  const key = trigger.closest("[data-nes-missed-item]")?.dataset.nesMissedItem;
  if (!key || !Object.hasOwn(nesMissedQueue(), key)) return;
  const [source, index] = key.split(":");
  const item = nesReviewItem(source, Number(index));
  if (!item) return;
  answerNesQuestion(trigger, item.question);
  if (trigger.dataset.nesAnswer !== "0") return;
  delete nesMissedQueue()[key];
  persist();
  const count = nesMissedEntries().length;
  main.querySelector("#nes-missed-status").textContent = count + " to review. Correct answer cleared from your list.";
}

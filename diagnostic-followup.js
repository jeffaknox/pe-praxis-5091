"use strict";

// Diagnostic bank order, independent of the order a learner sees.
const nes516DiagnosticLessons = [
  "motor-practice-and-feedback",
  "movement-concepts-and-mechanics",
  "physical-literacy",
  "movement-concepts-and-mechanics",
  "fundamental-skills-and-development",
  "development-perception-and-motor-control",
  "motor-practice-and-feedback",
  "fundamental-skills-and-development",
  "territorial-games-and-tactics",
  "game-families",
  "territorial-games-and-tactics",
  "territorial-games-and-tactics",
  "softball-and-baseball",
  "territorial-games-and-tactics",
  "track-field-and-relay-skills", // This specific lesson teaches the exchange progression.
  "dance-rhythm-and-composition",
  "dance-rhythm-and-composition",
  "dance-rhythm-and-composition",
  "cooperative-challenges-and-debrief",
  "dance-rhythm-and-composition",
  "track-field-and-relay-skills",
  "cooperative-challenges-and-debrief",
  "skeletal-muscular-anatomy",
  "fitness-monitoring-and-adaptation",
  "skill-related-fitness-and-stress",
  "training-principles",
  "cardiorespiratory-and-energy-systems",
  "fitness-monitoring-and-adaptation",
  "fitness-components-and-training",
  "muscular-strength-endurance-flexibility",
  "nutrition-hydration-media-labels",
  "interpret-fitness-and-body-composition",
  "design-personal-fitness-plans",
  "interpret-fitness-and-body-composition",
  "nutrition-hydration-media-labels",
  "interpret-fitness-and-body-composition",
  "fitness-planning",
  "nutrition-media-and-active-living",
  "relationships-and-conflict-resolution",
  "reflection-and-critical-thinking",
  "relationships-and-conflict-resolution",
  "relationships-and-conflict-resolution",
  "motivation-and-self-management",
  "motivation-and-self-management",
  "motivation-and-self-management",
  "instructional-feedback-in-pe",
  "observing-and-recording-learning",
  "teaching-styles-and-practice-organization",
  "differentiation-and-teaching-decisions",
  "lesson-unit-planning-and-objectives",
  "instructional-technology-and-interdisciplinary-pe",
  "assessment-validity-reliability-data",
  "differentiation-and-teaching-decisions",
  "risk-management-and-emergency-action",
  "risk-management-and-emergency-action",
  "student-rights-and-professional-judgment",
  "advocacy-partnerships-and-media-literacy",
  "student-rights-and-professional-judgment",
  "risk-management-and-emergency-action",
  "advocacy-career-community-resources",
];

function nes516DiagnosticTarget(index) {
  const lesson = nesLessonById.get(nes516DiagnosticLessons[index]);
  return lesson ? { route: "nes/lesson/" + lesson.id, title: lesson.title } : null;
}

function readingDiagnosticTarget(exam, kind, item) {
  const id = item.topic || literacyDiagnosticTopics[kind]?.[item.number - 1];
  const lessons = literacyStudyEntries(exam);
  const topic = (item.path && lessons.find(entry => entry.path === item.path)) ||
    lessons.find(entry => entry.id === id);
  return topic ? { route: topic.path, title: topic.title } : null;
}

function diagnosticResultsRoute(exam) {
  if (exam === "praxis-5091") return "assessment-results";
  if (exam === "nes-516") return "nes/review/diagnostic";
  return diagnosticRoutes(exam).entry + "/results";
}

function diagnosticFollowupRoute(exam, topic) {
  if (exam === "praxis-5205") {
    const entry = literacyStudyEntries(exam).find(item => item.path === topic.route);
    if (entry && Object.hasOwn(praxis5205FreshCases, entry.id)) return topic.route + "/fresh-check";
  }
  return "diagnostic-check/" + exam + "/" + topic.route;
}

function diagnosticQuestionActions(exam, target, needsCheck = true) {
  if (!target) return "";
  return '<div class="actions">' + diagnosticStudyLink(target.route, "Review " + target.title) +
    (needsCheck ? diagnosticStudyLink(diagnosticFollowupRoute(exam, target), "Fresh Check for " + target.title) : "") +
    '</div>';
}

function diagnosticFocusList(exam, focus) {
  return '<ul class="refs">' + focus.map(topic => {
    const details = [topic.misses ? topic.misses + " incorrect" : "", topic.skips ? topic.skips + " skipped" : ""].filter(Boolean);
    return '<li class="subsection"><strong>' + html(topic.title) + '</strong>' +
      (details.length ? ' · ' + details.join(' · ') : '') + diagnosticQuestionActions(exam, topic) +
      diagnosticFreshCheckStatus(exam, topic) + '</li>';
  }).join("") + '</ul>';
}

function diagnosticFreshCheckStatus(exam, topic) {
  if (exam === "praxis-5205") {
    const entry = literacyStudyEntries(exam).find(item => item.path === topic.route);
    if (entry && Object.hasOwn(praxis5205FreshCases, entry.id)) {
      const record = literacyTopicRecord(exam, entry.id).freshCheck;
      return record ? '<p class="meta">' + html(praxis5205FreshScore(record)) + '</p>' : "";
    }
  }
  const record = exam === nes109Exam ? nes109FreshCheckRecord(topic.route) : saved.diagnosticChecks?.[exam]?.[topic.route];
  return record ? '<p class="meta">' + (exam === nes109Exam ? 'Fresh Check: ' : 'Latest fresh check: ') + record.right + ' of ' + record.total + ' correct.</p>' : "";
}

function diagnosticReviewActions() {
  return '<nav class="actions subsection" aria-label="Diagnostic results actions">' +
    '<button type="button" class="button primary" data-diagnostic-jump="next">Open Recommended Study</button>' +
    '<button type="button" class="button" data-diagnostic-jump="answers">Review Your Answers</button></nav>';
}

document.addEventListener("click", event => {
  const control = event.target.closest("[data-diagnostic-jump]");
  if (!control) return;
  const destination = main.querySelector(control.dataset.diagnosticJump === "next" ?
    "#diagnostic-next-title" : "#diagnostic-answer-review");
  if (destination?.tagName === "DETAILS") destination.open = true;
  examJumpTo(destination?.tagName === "DETAILS" ? destination.querySelector("summary") : destination);
});

function diagnosticNextSteps(exam, summary) {
  const focus = new Map();
  for (const section of summary.sections) for (const topic of section.focus) {
    const previous = focus.get(topic.route);
    focus.set(topic.route, {
      ...topic, misses: (previous?.misses ?? 0) + (topic.misses ?? 0),
      skips: (previous?.skips ?? 0) + (topic.skips ?? 0)
    });
  }
  const priorities = [...focus.values()].sort((a,b) => b.misses - a.misses || b.skips - a.skips);
  const missed = priorities.filter(item => item.misses);
  const skipped = priorities.filter(item => !item.misses && item.skips);
  return '<section class="panel subsection" aria-labelledby="diagnostic-next-title">' +
    '<h2 id="diagnostic-next-title">What to Study Next</h2>' +
    '<p>Open a lesson, then try a short check on the same skill using questions different from this diagnostic.</p>' +
    (missed.length ? '<details open><summary>Lessons for incorrect answers (' + missed.length + ')</summary>' +
      diagnosticFocusList(exam, missed) + '</details>' : '') +
    (skipped.length ? '<details' + (missed.length ? '' : ' open') + '><summary>Lessons for skills you skipped (' +
      skipped.length + ')</summary><p>Try these checks to see which skills need review.</p>' +
      diagnosticFocusList(exam, skipped) + '</details>' : '') +
    (!priorities.length ? '<p>' + (summary.sections.some(section => section.total > section.right) ?
      'Use the results by study area and the answer review to decide what to revisit.' :
      'You answered every scored question correctly. Try a different practice set to confirm your understanding.') + '</p>' : '') +
    '</section>';
}

const diagnosticFollowupHistory = new Map();
const diagnosticFollowupRuns = new Map();

function diagnosticFollowupTarget(exam, route) {
  if (exam === "praxis-5091") {
    const topic = topicById.get(route.split("/").at(-1));
    return topic && topicRoute(topic) === route ? {id: topic.id, title: topic.title} : null;
  }
  if (exam === "nes-516") {
    const lesson = nesLessonById.get(route.split("/").at(-1));
    return lesson && "nes/lesson/" + lesson.id === route ? lesson : null;
  }
  return Object.hasOwn(literacyStudyRoutes, exam) ? literacyStudyEntries(exam).find(entry => entry.path === route) : null;
}

function diagnosticResponseAnswered(selection) {
  if (Array.isArray(selection)) return selection.length > 0;
  return selection != null && (typeof selection !== "string" || selection.trim() !== "");
}

function diagnosticPromptKey(prompt) {
  return prompt.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function diagnosticFollowupItems(exam, target) {
  if (exam === nes109Exam) return nes109FreshChecks.get(target.id) || [];
  let items, excluded;
  if (exam === "praxis-5091") {
    const topic = topicById.get(target.id);
    items = bank.filter(question => question.lesson === topic.id).map(question => ({
      ...question, options: question.choices
    }));
    const current = activeDiagnosticSummary(exam);
    const report = saved.lastAssessmentResult;
    const askedKeys = new Set(current?.usedQuestionKeys ||
      (report?.completedAt === current?.completedAt ? report?.items?.map(item => item.key) : []) || []);
    excluded = [...askedKeys].map(key => questionByKey.get(key)?.prompt).filter(Boolean);
  } else if (exam === "nes-516") {
    items = nesLessonQuestions(target).map(([prompt, options, explanation]) => ({ prompt, options, explanation }));
    excluded = nesModes.diagnostic.items.map(([, prompt]) => prompt);
  } else {
    const kind = literacyStudyRoutes[exam].diagnostic;
    items = literacyQuizItems(exam, target.id);
    const { report } = readReadingAssessmentState(kind);
    excluded = [...readingAssessmentItems(kind), ...readingAssessmentItems(kind, report)]
      .flatMap(item => [item.prompt, item.previous?.prompt]).filter(Boolean);
  }
  const seen = new Set(excluded.map(diagnosticPromptKey));
  return items.filter(item => {
    const key = diagnosticPromptKey(item.prompt);
    if (seen.has(key) || item.options.length < 2) return false;
    seen.add(key);
    return true;
  });
}

function diagnosticFollowupKey(exam, route) {
  const attempt = exam === nes109Exam ? ":" + nes109DiagnosticCompletion() : "";
  return profileKey + ":diagnostic-check:" + exam + ":" + route + attempt;
}

function newDiagnosticFollowup(items, key) {
  const old = diagnosticFollowupHistory.get(key) || [];
  const fresh = shuffled(items.filter(item => !old.includes(item.prompt)));
  const candidates = fresh.length ? fresh : shuffled(items);
  const families = new Set();
  const chosen = [];
  for (const item of candidates) {
    const family = item.family || item.prompt;
    if (families.has(family)) continue;
    chosen.push({ item, choices: shuffled(item.options.map((_, index) => index)) });
    families.add(family);
    if (chosen.length === 3) break;
  }
  diagnosticFollowupHistory.set(key, [...(fresh.length ? old : []), ...chosen.map(({item}) => item.prompt)]);
  return { chosen, id: globalThis.crypto?.randomUUID?.() || Date.now() + "-" + Math.random() };
}

function diagnosticFollowupPage(exam, route) {
  const target = diagnosticFollowupTarget(exam, route);
  if (!target) return notFound();
  const key = diagnosticFollowupKey(exam, route);
  let run = diagnosticFollowupRuns.get(key);
  if (!run) {
    run = newDiagnosticFollowup(diagnosticFollowupItems(exam, target), key);
    diagnosticFollowupRuns.set(key, run);
  }
  const retry = exam === nes109Exam ? "" :
    '<button type="button" class="button" data-diagnostic-check-next>Try Another Set</button>';
  const freshRecord = exam === nes109Exam ? nes109FreshCheckRecord(route) : null;
  const feedback = run.feedback ?? "";
  const maySubmit = exam !== nes109Exam || !feedback;
  return '<article class="narrow" data-diagnostic-check="' + html(exam) + '" data-diagnostic-check-route="' + html(route) + '" data-diagnostic-check-id="' + html(run.id) + '">' +
    '<a class="breadcrumb" href="#' + html(route) + '">Back to ' + html(target.title) + '</a>' +
    intro("Fresh Check for " + target.title, "Try these questions after reviewing the lesson. You’ll see the reasoning when you submit.") +
    diagnosticFreshCheckStatus(exam, { route }) +
    (freshRecord && !feedback ? '<p>These are the same cases you already checked. You can practice them again. Your study plan keeps the result from your first check for this diagnostic.</p>' : '') +
    (run.chosen.length ? '<section class="lesson">' + (maySubmit ? '<form class="concept-check" data-diagnostic-check-form>' +
      run.chosen.map(({item, choices}, index) => '<fieldset><legend>' + (index + 1) + '. ' + html(item.prompt) + '</legend>' +
        (item.exhibit?.() ?? "") + choices.map(choice =>
          '<label class="choice"><input type="radio" name="check-' + index + '" value="' + choice + '" required> ' +
          html(item.options[choice]) + '</label>').join("") + '</fieldset>').join("") +
      '<button class="button primary" type="submit">Check My Reasoning</button></form>' : '') +
      '<div class="subsection" data-diagnostic-check-result tabindex="-1"' + (feedback ? '' : ' hidden') + '>' + feedback + '</div></section>' :
      '<p>There are no different questions available for this check. Review the lesson and apply the skill to a new example.</p>') +
    '<nav class="actions subsection" aria-label="Fresh check navigation">' + button("Review the Lesson", route) +
    button("Back to Diagnostic Results", diagnosticResultsRoute(exam)) +
    button("Open My Study Plan", diagnosticRoutes(exam).progress) +
    (exam === nes109Exam && feedback ?
      '<button type="button" class="button" data-diagnostic-check-next>Practice These Cases Again</button>' :
      run.chosen.length ? retry : "") + '</nav></article>';
}

document.addEventListener("submit", event => {
  const form = event.target.closest("[data-diagnostic-check-form]");
  if (!form) return;
  event.preventDefault();
  const holder = form.closest("[data-diagnostic-check]");
  const run = diagnosticFollowupRuns.get(diagnosticFollowupKey(holder.dataset.diagnosticCheck, holder.dataset.diagnosticCheckRoute));
  if (!run || run.id !== holder.dataset.diagnosticCheckId) return;
  const data = new FormData(form);
  const selections = run.chosen.map((_, index) => data.get("check-" + index));
  if (selections.some(value => value === null)) return;
  const count = selections.filter(value => Number(value) === 0).length;
  const output = holder.querySelector("[data-diagnostic-check-result]");
  const exam = holder.dataset.diagnosticCheck;
  const route = holder.dataset.diagnosticCheckRoute;
  const isNES109 = exam === nes109Exam;
  if (isNES109 && run.feedback) return;
  const alreadyChecked = isNES109 && Boolean(nes109FreshCheckRecord(route));
  output.innerHTML = '<h2>' + (alreadyChecked ? 'Practice Result' : 'Fresh Check Result') + '</h2><p>' + count + ' of ' + run.chosen.length + ' correct.</p><ol class="refs">' +
    run.chosen.map(({item}, index) => '<li>' + html(item.prompt) +
      literacyAnswerFeedback({...item, answer: 0}, Number(selections[index])) + '</li>').join("") +
    '</ol><p>' + (isNES109 ?
      (alreadyChecked ? 'Your first check is still the result shown in your study plan.' :
        count === run.chosen.length ? 'Both checks support your understanding. Try applying the skill in another classroom context.' :
          'Revisit the exact lesson and explain how you would apply its strategy in a new situation.') :
      count === run.chosen.length ? 'Try another set to test the skill with different examples.' :
        'Review the lesson, then try another set.') + '</p>';
  if (!alreadyChecked) {
    const record = { right: count, total: run.chosen.length };
    if (isNES109) record.diagnosticCompletedAt = nes109DiagnosticCompletion();
    saved.diagnosticChecks = {
      ...saved.diagnosticChecks,
      [exam]: { ...saved.diagnosticChecks?.[exam], [route]: record }
    };
    persist();
  }
  if (isNES109) {
    run.feedback = output.innerHTML;
    form.hidden = true;
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "button";
    retry.dataset.diagnosticCheckNext = "";
    retry.textContent = "Practice These Cases Again";
    holder.querySelector("nav").append(retry);
  }
  output.hidden = false;
  output.focus();
});

document.addEventListener("click", event => {
  const button = event.target.closest("[data-diagnostic-check-next]");
  if (!button) return;
  const holder = button.closest("[data-diagnostic-check]");
  diagnosticFollowupRuns.delete(diagnosticFollowupKey(holder.dataset.diagnosticCheck, holder.dataset.diagnosticCheckRoute));
  render();
  main.querySelector("h1")?.setAttribute("tabindex", "-1");
  main.querySelector("h1")?.focus();
});

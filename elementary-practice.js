"use strict";

const literacyPracticeBanks = new Map();
const literacyPracticeMemory = new Map();

function literacyPracticeSections(exam) {
  if (exam === nes109Exam) return nes109DiagnosticSections;
  if (exam === praxis5025Exam) return praxis5025Sections;
  if (exam === nes114Exam) return nes114Sections;
  if (exam === nes113Exam) return nes113Sections;
  if (exam === praxis5003Exam) return praxis5003Sections;
  if (exam === praxis5004Exam) return praxis5004Sections;
  if (exam === praxis5005Exam) return praxis5005Sections;
  if (exam === praxis5002Exam) return praxis5002Sections;
  return exam === "praxis-5205" ? praxisReadingSections : nesReadingSections;
}

function literacyPracticeRight(item, selected) {
  return Boolean(item) && (item.numeric === undefined ? selected === item.answer : praxis5003NumericCorrect(selected, item.numeric));
}

function literacyAssessmentPracticeKey(kind, index, revision) {
  const config = readingAssessments[kind];
  const versioned = revision && (config.route === "diagnostic" || config.evidenceForm) && config.items[index].previous;
  return "exam:" + kind + ":" + index + (versioned ? ":revision-" + revision : "");
}

function literacyPracticePool(exam) {
  if (literacyPracticeBanks.has(exam)) return literacyPracticeBanks.get(exam);
  const { diagnostic, full } = literacyStudyRoutes[exam];
  const guide = readingAssessments[diagnostic].guide;
  const bank = new Map();
  const add = (key, item) => bank.set(key, { ...item, key });
  const sections = literacyPracticeSections(exam);
  for (const section of sections) {
    (literacyChecks.get(exam + "-" + section.id + "-check") || []).forEach((item, index) =>
      add("section:" + section.id + ":" + index, { ...item, section: section.id, path: guide.route + "/" + section.id }));
  }
  function addLessonItems(id, withLocation) {
    const { items, retired } = reviseLessonQuiz(exam, id, baseLiteracyQuizItems(exam, id));
    const key = (item, index) => item.reviewKey ?? ("topic:" + id + ":" + index);
    items.forEach((item, index) => add(key(item, index), { ...withLocation(item), answer: 0 }));
    for (const { item, index } of retired) {
      add(key(item, index), { ...withLocation(item), answer: 0, assessment: true });
    }
  }
  for (const topic of literacyTopicByExam[exam].values()) {
    addLessonItems(topic.id, item => ({
      ...item, section: topic.section.id, topic: topic.id, path: exam === nes113Exam ? topic.path : item.path || topic.path
    }));
  }
  if (exam === "praxis-5205") {
    // Retired questions remain reachable from older saved review and practice records.
    for (const topic of literacyTopicByExam[exam].values()) {
      praxis5205LegacyTopicQuizItems(topic.id).forEach((item, index) => {
        const key = "topic:" + topic.id + ":" + index;
        if (!bank.has(key)) add(key, { ...item, answer: 0, assessment: true,
          section: topic.section.id, topic: topic.id, path: topic.path });
      });
    }
  }
  if (exam === nes114Exam) {
    // Keep existing saved misses and in-progress sets attached to their original quiz items.
    for (const topic of nes114Catalog) for (const item of nes114PracticeMaterial(topic).replaced) {
      if (!bank.has(item.reviewKey)) add(item.reviewKey,{...item,answer:0,assessment:true});
    }
  }
  if (exam === praxis5005Exam) {
    // Keep older questions available for previously saved misses and practice sets.
    for (const id of ["III.B.1", "I.A.4"]) {
      praxis5005DefinitionQuiz(id).forEach((item, index) => {
        const key = "topic:" + id + ":" + index;
        if (!bank.has(key)) add(key, { ...item, topic: id, answer: 0, assessment: true });
      });
    }
  }
  if (exam === praxis5003Exam) {
    for (const [skillId] of praxis5003SkillLessons) {
      addLessonItems(skillId, item => item);
    }
  }
  if (exam === nes113Exam) {
    for (const competency of nes113Competencies) {
      literacyQuizItems(exam, competency.id).forEach((item, index) => {
        const topic = nes113Catalog.find(entry => entry.competency === competency &&
          nes113LessonData.get(entry.id).prompt === item.prompt);
        add("topic:" + competency.id + ":" + index, {
          ...item, answer: 0, section: competency.section.id, topic: topic?.id, path: topic?.path || competency.path
        });
      });
    }
  }
  for (const kind of [diagnostic, full].filter(Boolean)) {
    const config = readingAssessments[kind];
    const addAssessmentItem = (item, index, revision) => {
      const key = literacyAssessmentPracticeKey(kind, index, revision);
      const wrong = item.correct && item.options.map((_, option) => option).filter(option => !item.correct.includes(option));
      const selections = wrong ? [
        item.correct,
        [item.correct[0], wrong[0]],
        [item.correct[1], wrong[1]]
      ] : item.options.map((_, option) => option);
      const options = wrong ? selections.map(pair => readingAssessmentOptionText(item, pair)) : item.options;
      const topicCode = item.topic || (exam === "praxis-5205" ?
        (kind === diagnostic ? literacyDiagnosticTopics[kind] : fullExamLiteracyTopics[exam])?.[index] : undefined);
      const topic = literacyTopicByExam[exam].get(topicCode);
      const explanations = kind === full && item.numeric === undefined ? selections.map((selected, option) => {
        const reviewModel = { kind, attempt: { optionRevision: revision } };
        const feedback = fullExamFeedback(reviewModel, { ...item, number: index + 1, selected, right: option === 0 });
        return feedback.map(({ label, text }) => [label, text].filter(Boolean).join(". ")).join(" ") || item.explanation;
      }) : item.correct ? undefined : item.explanations;
      add(key, {
        ...item, options, explanations, numericFullExam: kind === full && item.numeric !== undefined ? kind : undefined,
        answer: 0, assessment: true, topic: topicCode, path: item.path || topic?.path || guide.route + "/" + item.section
      });
    };
    readingAssessmentItems(kind).forEach((item, index) => {
      addAssessmentItem(item, index, config.optionRevision);
      if (literacyAssessmentPracticeKey(kind, index, config.optionRevision) !== literacyAssessmentPracticeKey(kind, index)) {
        addAssessmentItem(config.evidenceForm ? item.previous : { ...item, ...item.previous }, index);
      }
    });
  }
  literacyPracticeBanks.set(exam, bank);
  return bank;
}

function literacyQuizItems(exam, id) {
  return reviseLessonQuiz(exam, id, baseLiteracyQuizItems(exam, id)).items;
}

function baseLiteracyQuizItems(exam, id) {
  if (Object.hasOwn(earlyChildhoodExams,exam)) return earlyChildhoodQuizItems(exam,id);
  if (exam === nes114Exam) return nes114QuizItems(id);
  if (exam === nes113Exam) return nes113QuizItems(id);
  if (exam === praxis5003Exam) return praxis5003QuizBank[id] || praxis5003SkillQuiz(id);
  if (exam === praxis5004Exam) return praxis5004SkillQuiz(id);
  if (exam === praxis5005Exam) return praxis5005SkillQuiz(id);
  if (exam === praxis5002Exam) return praxis5002QuizBank[id] || [];
  if (exam === "praxis-5205") return praxis5205TopicQuizItems(id);
  const cases = nes890TopicQuizCases[id] || [];
  return nes890TopicQuizPrompts.flatMap((_, type) => cases.map((studyCase, index) => ({
    ...nes890QuizItem(id, index, type), family: id + ":" + index
  })));
}

function literacyReviewKeys(exam) {
  return elementaryDashboardProgress(exam).missed || {};
}

function updateLiteracyReview(exam, responses) {
  const current = literacyReviewKeys(exam);
  const missed = { ...current };
  for (const [key, right] of responses) {
    if (right) delete missed[key];
    else missed[key] = true;
  }
  const keys = Object.keys(missed);
  if (keys.length !== Object.keys(current).length || keys.some(key => !current[key])) {
    updateElementaryDashboardProgress(exam, { missed });
  }
}

function literacyQueueAssessment(kind, report) {
  const entry = literacyExamForAssessment(kind);
  const exam = Object.keys(literacyStudyRoutes).find(id => literacyStudyRoutes[id] === entry);
  updateLiteracyReview(exam, readingAssessmentItemResults(kind, report).map((item, index) => [
    literacyAssessmentPracticeKey(kind, index, report.optionRevision), item.right
  ]));
}

function literacyPracticeKey(exam) {
  return profileKey + ":literacy-practice-v1:" + exam;
}

function readLiteracyPractice(exam) {
  const key = literacyPracticeKey(exam);
  return stored(key) || literacyPracticeMemory.get(key) || {};
}

function saveLiteracyPractice(exam, state) {
  const key = literacyPracticeKey(exam);
  literacyPracticeMemory.set(key, state);
  try { localStorage.setItem(key, JSON.stringify(state)); }
  catch { storageEnabled = false; }
}

function literacyPracticeCards(exam, selectedSection) {
  const { route, name, diagnostic, full } = literacyStudyRoutes[exam];
  const state = readLiteracyPractice(exam);
  const bank = literacyPracticePool(exam);
  const queueCount = Object.keys(literacyReviewKeys(exam)).filter(key => bank.has(key)).length;
  const sections = literacyPracticeSections(exam);
  const selected = sections.find(section => section.id === selectedSection);
  const selectedTopic = (exam === praxis5025Exam || exam === praxis5003Exam || exam === praxis5004Exam || exam === praxis5005Exam || exam === nes114Exam) &&
    literacyTopicByExam[exam].get(selectedSection);
  const start = (mode, label, section = "") => `<button type="button" class="button" data-literacy-practice-start="${mode}" data-literacy-practice-section="${section}" ${state.run ? "disabled" : ""}>${html(label)}</button>`;
  const actions = state.run
    ? `<div class="panel subsection"><p>A ${html(state.run.title.toLowerCase())} set is in progress.</p><div class="actions">
        ${button("Resume practice set", route + "/practice/session", true)}
        <button type="button" class="button" data-literacy-practice-discard>Discard unfinished set</button>
      </div></div>` : "";
  return `
    <article class="narrow" data-literacy-practice="${exam}">
      <a class="breadcrumb" href="#${route}">${name} study guide</a>
      ${intro(name + " Practice", full ? "Use short sets between the diagnostic and full-length exam." : "Retry missed questions or practice with fresh questions from the study guide.")}
      ${actions}
      ${state.report ? `<div class="actions">${button("Latest short-set results", route + "/practice/results")}</div>` : ""}
      <div class="grid subsection">
        <section class="card"><h2>Mixed Review</h2><p>15 questions across study areas with explanations after each answer.</p>
          ${start("mixed", "Start mixed review")}</section>
        <section class="card"><h2>Short Timed Practice</h2><p>20 questions in 25 minutes. Review explanations after submission.</p>
          ${start("timed", "Start timed practice")}</section>
        <section class="card"><h2>Missed-Question Review</h2><p>${queueCount} ${queueCount === 1 ? "question" : "questions"} ready to retry. A correct retry clears the question from the queue.</p>
          ${queueCount ? start("missed", "Retry missed questions") : "<p>Questions appear here after an incorrect answer in a topic quiz or a practice set, or after an assessment is submitted.</p>"}</section>
      </div>
      <section class="panel subsection"><h2>Practice by ${exam === "nes-890" ? "Subarea" : "Content Category"}</h2>
        ${selected ? `<p>Recommended review · ${html(selected.title)}</p>` : ""}
        ${selectedTopic ? `<div class="actions">${start("topic", "Practice " + selectedTopic.title, selectedTopic.id)}</div>` : ""}
        <p>Answer 15 questions from one area with feedback as you go.</p>
        <div class="actions">${sections.map(section => start("section", section.title, section.id)).join("")}</div>
      </section>
      ${exam === praxis5025Exam || exam === praxis5003Exam || exam === praxis5004Exam || exam === praxis5005Exam || exam === nes114Exam ? `<details class="panel subsection"><summary>Practice by Study Topic</summary>
        <div class="actions">${(exam === praxis5004Exam ? praxis5004TopicCatalog : exam === praxis5005Exam ? praxis5005TopicCatalog : [...literacyTopicByExam[exam].values()]).map(topic => start("topic", topic.title, topic.id)).join("")}</div>
      </details>` : ""}
      <div class="actions">${button("Open diagnostic", readingAssessmentPath(diagnostic))}
        ${full ? button("Open full-length exam", readingAssessmentPath(full)) : ""}
        ${button("Open my study plan", route + "/progress")}</div>
    </article>`;
}

function newLiteracyPractice(exam, mode, section) {
  const bank = literacyPracticePool(exam);
  const sections = literacyPracticeSections(exam);
  const selected = sections.find(item => item.id === section);
  const topic = (exam === praxis5025Exam || exam === praxis5003Exam || exam === praxis5004Exam || exam === praxis5005Exam || exam === nes114Exam) &&
    literacyTopicByExam[exam].get(section);
  const titles = { mixed: "Mixed Review", timed: "Short Timed Practice", missed: "Missed-Question Review", section: selected?.title, topic: topic?.title };
  if (!Object.hasOwn(titles, mode) || !titles[mode]) return null;
  const candidates = mode === "missed"
    ? Object.keys(literacyReviewKeys(exam)).map(key => bank.get(key)).filter(Boolean)
    : [...bank.values()].filter(item => !item.assessment && (mode !== "section" || item.section === section) &&
      (mode !== "topic" || item.topic === topic.id || (exam === praxis5004Exam && praxis5004TopicId(item.topic||"") === topic.id) || (exam === praxis5005Exam && praxis5005TopicId(item.topic||"") === topic.id)) &&
      (mode !== "timed" || sections.find(group => group.id === item.section)?.number !== "VI") &&
      (mode !== "timed" || item.section !== "open-response"));
  const bySection = new Map();
  const families = new Set();
  for (const item of shuffled(candidates)) {
    const family = item.family || item.prompt;
    if (mode !== "missed" && !([praxis5004Exam, nes114Exam].includes(exam) && mode === "topic") && families.has(family)) continue;
    families.add(family);
    if (!bySection.has(item.section)) bySection.set(item.section, []);
    bySection.get(item.section).push(item);
  }
  const ordered = [];
  const groups = shuffled([...bySection.values()]);
  const count = mode === "timed" ? 20 : 15;
  while (ordered.length < count && groups.some(group => group.length)) {
    for (const group of groups) {
      if (ordered.length < count && group.length) ordered.push(group.shift());
    }
  }
  if (!ordered.length) return null;
  return {
    id: globalThis.crypto?.randomUUID?.() || Date.now() + "-" + Math.random(), title: titles[mode], index: 0,
    questions: ordered.map(item => item.key), options: ordered.map(item => shuffled(item.options.map((_, index) => index))),
    answers: {}, deadline: mode === "timed" ? Date.now() + 25 * 60_000 : null
  };
}

function finishLiteracyPractice(exam, state) {
  const run = state.run;
  if (!run) return;
  const bank = literacyPracticePool(exam);
  const timedOut = Boolean(run.deadline && run.deadline <= Date.now());
  saveLiteracyPractice(exam, { report: { ...run, timedOut } });
  updateLiteracyReview(exam, run.questions.map((key, index) => [key, literacyPracticeRight(bank.get(key), run.answers[index])]));
  window.tleUsage?.assessment("submitted", literacyStudyRoutes[exam].route + "/practice");
}

function literacyPracticeView(exam, activity) {
  const { route } = literacyStudyRoutes[exam];
  const state = readLiteracyPractice(exam);
  if (state.run?.deadline && state.run.deadline <= Date.now()) {
    finishLiteracyPractice(exam, state);
    if (activity === "session") return literacyPracticeResults(exam, readLiteracyPractice(exam).report);
  }
  if (activity === "results") return literacyPracticeResults(exam, state.report);
  if (activity !== "session" || !state.run) {
    return activity === "session" && state.report ? literacyPracticeResults(exam, state.report) : literacyPracticeCards(exam, activity);
  }
  const run = state.run;
  const item = literacyPracticePool(exam).get(run.questions[run.index]);
  if (!item) return literacyPracticeCards(exam);
  const selected = run.answers[run.index];
  const reveal = !run.deadline && selected !== undefined;
  return `
    <article class="narrow" data-literacy-practice="${exam}" data-literacy-practice-run="${html(run.id)}" data-literacy-practice-index="${run.index}">
      <a class="breadcrumb" href="#${route}/practice">Practice sets</a>
      ${intro(run.title, "Question " + (run.index + 1) + " of " + run.questions.length + " · " + Object.keys(run.answers).length + " answered")}
      ${run.deadline ? '<p id="literacy-short-clock" role="timer"></p>' : ""}
      ${exam === praxis5005Exam ? `<div class="actions subsection">${praxis5005CalculatorButton()}</div>` : ""}
      <section class="panel concept-check">
        <fieldset><legend id="literacy-practice-question" tabindex="-1">${html(item.prompt)}</legend>
          ${item.exhibit?.() ?? ""}
          ${item.numeric !== undefined ? `<label for="literacy-practice-numeric">Numeric Answer</label>
            <input id="literacy-practice-numeric" type="text" maxlength="40" spellcheck="false" autocomplete="off" value="${html(selected ?? "")}" ${reveal ? "readonly" : ""}>
            ${reveal ? "" : '<button class="button" type="button" data-literacy-practice-answer="numeric">Check Answer</button>'}` :
            run.options[run.index].map(index => `<button type="button"
            class="choice concept-answer${reveal && index === item.answer ? " correct" : selected === index && reveal ? " missed" : ""}"
            data-literacy-practice-answer="${index}" ${reveal ? "disabled" : ""} ${run.deadline ? `aria-pressed="${selected === index}"` : ""}>${html(item.options[index])}</button>`).join("")}
        </fieldset>
        <div id="literacy-practice-feedback" data-literacy-practice-feedback aria-live="polite">${reveal ? literacyAnswerFeedback(item, selected) : ""}</div>
        <p class="meta" data-literacy-set-count>${Object.keys(run.answers).length} of ${run.questions.length} answered.</p>
        <div class="actions">
          ${run.index ? '<button class="button" type="button" data-literacy-practice-step="-1">Previous</button>' : ""}
          ${run.index < run.questions.length - 1 ? '<button class="button primary" type="button" data-literacy-practice-step="1">Next question</button>' : ""}
          <button class="button" type="button" data-literacy-practice-finish>Finish practice set</button>
        </div>
      </section>
    </article>`;
}

function literacyAnswerFeedback(item, selected) {
  const correct = literacyPracticeRight(item, selected);
  if (!correct && selected !== undefined && item.reviewKey?.startsWith("nes114:")) {
    return nes114IncorrectFeedback(item, selected) +
      (item.path ? `<p><a href="#${html(item.path)}">Review the lesson</a></p>` : "");
  }
  const numericNote = item.numericFullExam && fullExamFeedback(
    { kind: item.numericFullExam, attempt: {} }, { ...item, selected, right: correct })[0]?.text;
  const explanation = numericNote ? numericNote + " " + item.explanation : item.explanations?.[selected] || item.explanation || "";
  const right = correct ? "" : `<br>Correct answer · ${html(item.numeric === undefined ? item.options[item.answer] : readingAssessmentOptionText(item))}`;
  const reasoning = !correct && selected !== undefined && item.explanations?.[item.answer] && !explanation.includes(item.explanations[item.answer])
    ? " " + item.explanations[item.answer] : "";
  const lesson = !correct && item.path ? ` <a href="#${item.path}">Review the lesson</a>` : "";
  return `<p class="feedback">${correct ? "Correct." : selected === undefined ? "Unanswered." : "Incorrect."} ${html((explanation || item.explanations?.[item.answer] || "") + reasoning)}${right}${lesson}</p>`;
}

function literacyPracticeResults(exam, report) {
  const route = literacyStudyRoutes[exam].route;
  if (!report) return literacyPracticeCards(exam);
  const bank = literacyPracticePool(exam);
  const questions = report.questions.map(key => bank.get(key));
  const correct = questions.filter((item, index) => literacyPracticeRight(item, report.answers[index])).length;
  return `
    <article class="narrow">
      <a class="breadcrumb" href="#${route}/practice">Practice sets</a>
      ${intro(report.title + " Results", (report.timedOut ? "Time expired. " : "") + correct + " of " + questions.length + " correct.")}
      <div class="actions">${button("Open missed-question review", route + "/practice", true)} ${button("Open my study plan", route + "/progress")}</div>
      <section class="lesson subsection"><h2>Review Your Answers</h2>
        <ol class="quiz-results">${questions.map((item, index) => item ? `<li>${html(item.prompt)}
          ${item.exhibit?.() ?? ""}
          <p>Your answer · ${html(item.numeric === undefined ? item.options[report.answers[index]] ?? "Unanswered" : report.answers[index] ?? "Unanswered")}</p>${literacyAnswerFeedback(item, report.answers[index])}</li>` : "").join("")}</ol>
      </section>
    </article>`;
}

function tickLiteracyPractice(exam) {
  const timer = document.querySelector("#literacy-short-clock");
  const state = readLiteracyPractice(exam);
  if (!timer || !state.run?.deadline) return false;
  const left = Math.ceil((state.run.deadline - Date.now()) / 1000);
  if (left <= 0) {
    finishLiteracyPractice(exam, state);
    location.hash = literacyStudyRoutes[exam].route + "/practice/results";
    return false;
  }
  timer.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0") + " remaining";
  return true;
}

document.addEventListener("click", event => {
  const control = event.target.closest("[data-literacy-practice-start], [data-literacy-practice-discard], [data-literacy-practice-answer], [data-literacy-practice-step], [data-literacy-practice-finish], [data-literacy-review-assessment]");
  if (!control) return;
  const assessment = control.dataset.literacyReviewAssessment;
  if (assessment) {
    const config = readingAssessments[assessment];
    const report = config && readReadingAssessmentState(assessment).report;
    if (!report) return;
    literacyQueueAssessment(assessment, report);
    location.hash = config.guide.route + "/practice";
    return;
  }
  const holder = control.closest("[data-literacy-practice]");
  const exam = holder.dataset.literacyPractice;
  const route = literacyStudyRoutes[exam].route;
  const state = readLiteracyPractice(exam);
  if (control.hasAttribute("data-literacy-practice-discard")) {
    if (state.run && window.confirm("Discard this unfinished practice set?")) {
      saveLiteracyPractice(exam, { report: state.report });
      render();
    }
    return;
  }
  if (control.dataset.literacyPracticeStart) {
    if (!state.run) {
      const run = newLiteracyPractice(exam, control.dataset.literacyPracticeStart, control.dataset.literacyPracticeSection);
      if (!run) return;
      saveLiteracyPractice(exam, { ...state, run });
      window.tleUsage?.assessment("started", route + "/practice");
    }
    location.hash = route + "/practice/session";
    return;
  }
  const run = state.run;
  if (!run || holder.dataset.literacyPracticeRun !== run.id || Number(holder.dataset.literacyPracticeIndex) !== run.index) {
    render();
    return;
  }
  const expired = Boolean(run.deadline && run.deadline <= Date.now());
  if (expired || control.hasAttribute("data-literacy-practice-finish")) {
    const remaining = run.questions.length - Object.keys(run.answers).length;
    if (expired || !remaining || window.confirm("Finish with " + remaining + " unanswered questions?")) {
      finishLiteracyPractice(exam, state);
      location.hash = route + "/practice/results";
    }
    return;
  }
  if (control.dataset.literacyPracticeAnswer !== undefined) {
    if (!run.deadline && Object.hasOwn(run.answers, run.index)) return;
    const item = literacyPracticePool(exam).get(run.questions[run.index]);
    const field = item.numeric !== undefined && holder.querySelector("#literacy-practice-numeric");
    const value = field ? field.value.trim() : Number(control.dataset.literacyPracticeAnswer);
    if (field && !Number.isFinite(praxis5003NumericValue(value))) {
      field.setAttribute("aria-invalid", "true");
      field.focus();
      holder.querySelector("[data-literacy-practice-feedback]").textContent = "Enter an integer, decimal, or fraction with a nonzero denominator.";
      return;
    }
    run.answers[run.index] = value;
    saveLiteracyPractice(exam, state);
    if (!run.deadline) {
      updateLiteracyReview(exam, [[item.key, literacyPracticeRight(item, value)]]);
      if (field) {
        render();
        document.querySelector("#literacy-practice-feedback")?.setAttribute("tabindex", "-1");
        document.querySelector("#literacy-practice-feedback")?.focus();
        return;
      }
      for (const option of holder.querySelectorAll("[data-literacy-practice-answer]")) {
        const key = Number(option.dataset.literacyPracticeAnswer);
        option.disabled = option !== control;
        option.setAttribute("aria-disabled", "true");
        option.classList.toggle("correct", key === item.answer);
        option.classList.toggle("missed", key === value && value !== item.answer);
      }
      control.setAttribute("aria-describedby", "literacy-practice-feedback");
      holder.querySelector("[data-literacy-practice-feedback]").innerHTML = literacyAnswerFeedback(item, value);
      holder.querySelector("[data-literacy-set-count]").textContent = Object.keys(run.answers).length + " of " + run.questions.length + " answered.";
      return;
    }
  } else {
    run.index = Math.min(run.questions.length - 1, Math.max(0, run.index + Number(control.dataset.literacyPracticeStep)));
    saveLiteracyPractice(exam, state);
  }
  render();
  document.querySelector("#literacy-practice-question")?.focus();
});

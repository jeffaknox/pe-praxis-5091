"use strict";

const nesModes = {
  mixed: { title: "NES 516 Mixed Practice", count: 19, items: [...nesMixedPractice, ...nesExpandedBanks.mixed] },
  diagnostic: { title: "NES 516 Diagnostic", count: 60, items: nesExpandedBanks.diagnostic },
  exam: { title: "NES 516 Timed Practice Exam", count: 100, items: nesExpandedBanks.exam },
};

function nesAssessmentState() {
  return saved.nes.assessments ??= { sessions: {}, results: {}, mixedSeen: [] };
}

function startNesAssessment(mode) {
  const config = nesModes[mode];
  if (!config) return;
  const state = nesAssessmentState();
  if (!state.sessions[mode]) {
    const candidates = config.items.map((_, index) => index);
    let order;
    if (mode === "mixed") {
      const seen = new Set(state.mixedSeen);
      order = nesDomains.flatMap((domain, index) => {
        const codes = new Set(nesCompetencies.filter(([, id]) => id === domain.id).map(([code]) => code));
        const eligible = candidates.filter(key => codes.has(config.items[key][0]));
        const unused = shuffled(eligible.filter(key => !seen.has(key)));
        const count = [7, 5, 7][index];
        if (unused.length >= count) return unused.slice(0, count);
        // Reset only the exhausted domain, after using all its remaining items.
        eligible.forEach(key => seen.delete(key));
        const priorSet = new Set(state.results.mixed?.order ?? []);
        const previous = eligible.filter(key => priorSet.has(key) && !unused.includes(key));
        const older = eligible.filter(key => !priorSet.has(key) && !unused.includes(key));
        return [...unused, ...shuffled(older), ...shuffled(previous)].slice(0, count);
      });
      order.forEach(key => seen.add(key));
      state.mixedSeen = [...seen];
    } else {
      order = candidates;
    }
    state.sessions[mode] = {
      id: globalThis.crypto?.randomUUID?.()||String(Date.now()),
      order: shuffled(order),
      choices: order.map(() => shuffled([0, 1, 2, 3])),
      answers: {},
      index: 0,
      deadline: mode === "exam" ? Date.now() + 120 * 60 * 1000 : null,
    };
    persist();
    window.tleUsage?.assessment("started", mode === "diagnostic" ? "nes/diagnostic" : "nes/practice", mode === "exam");
  }
  location.hash = "nes/session/" + mode;
}

function finishNesAssessment(mode) {
  const state = nesAssessmentState();
  const session = state.sessions[mode];
  if (!session) return;
  const queue = nesMissedQueue();
  session.order.forEach((key, index) => recordNesReview(queue, mode, key, session.answers[index]));
  state.results[mode] = { order: session.order, answers: session.answers, completedAt: Date.now(),
    ...(mode==="exam"?{id:session.id||String(session.deadline),flags:session.flags,timedOut:session.deadline<=Date.now()}:{} ) };
  if (mode === "diagnostic") keepDiagnosticSummary("nes-516", nesPeDiagnosticSummary(state.results[mode]));
  delete state.sessions[mode];
  persist();
  window.tleUsage?.assessment("submitted", mode === "diagnostic" ? "nes/diagnostic" : "nes/practice", mode === "exam");
  location.hash = "nes/review/" + mode;
}

function nesSetCard(mode, description) {
  const state = nesAssessmentState();
  const config = nesModes[mode];
  const active = state.sessions[mode];
  return '<section class="card"><h2>' + html(config.title) + '</h2><p>' + html(description) + '</p>' +
    '<div class="actions">' + (mode === "diagnostic" ? button(active ? "Resume Diagnostic" : "Open Diagnostic", "nes/diagnostic", true) :
      '<button class="button primary" type="button" data-nes-start="' + mode + '">' +
      (active ? 'Resume' : mode === 'exam' ? 'Start 2-hour timer' : 'Start') + '</button>') +
    (mode === "exam" ? button("Exam Coverage and Targeted Sets", examCoverageRoute("nes-516")) : '') +
    (state.results[mode] ? button("Latest results", "nes/review/" + mode) : '') + '</div></section>';
}

function nesAssessmentMenu() {
  return intro("NES 516 Practice", "Study with original questions aligned to the eight NES competencies.") +
    '<div class="grid">' +
    nesSetCard("mixed", "Draw 19 questions from a 100-question bank. Get an explanation after each answer.") +
    nesSetCard("diagnostic", "Answer 60 untimed questions, with seven or eight per competency. Sign in to build your study plan.") +
    nesSetCard("exam", "Answer 100 questions in any order and flag items to revisit. The two-hour timer continues if you leave the page. Review explanations and study priorities after submitting.") +
    '<section class="card"><h2>Study checkpoint</h2><p>Use the shorter 16-question checkpoint for a quick review across all eight competencies.</p>' +
    '<div class="actions">' + button("Open checkpoint", "nes/checkpoint") + '</div></section></div>' +
    '<div class="actions">' + button("My NES Progress", "nes/progress") + nesMissedLink() + button("Find a lesson quiz", "nes/study") + '</div>' + fullExamIssueOverview("nes-516");
}

function nesAssessmentPage(mode) {
  const session = nesAssessmentState().sessions[mode];
  const config = nesModes[mode];
  if (!session || !config) return nesAssessmentMenu();
  if (mode==="exam") return fullExamSession("nes-516",session);
  const index = session.index;
  const [code, ...question] = config.items[session.order[index]];
  const [prompt, options] = question;
  const picked = session.answers[index];
  const showFeedback = mode === "mixed" && picked !== undefined;
  const [, domainId, title] = nesCompetencies.find(([id]) => id === code);
  return '<div class="narrow"><a class="breadcrumb" href="#nes/practice">NES Practice</a>' +
    intro(config.title, 'Question ' + (index + 1) + ' of ' + session.order.length + ' · ' +
      Object.keys(session.answers).length + ' answered') +
    '<section class="lesson concept-check"><h2 data-exam-start-heading tabindex="-1" aria-describedby="nes-assessment-prompt">Question ' + (index + 1) + ' of ' + config.count + '</h2>' +
    (session.deadline ? '<p id="nes-clock" class="meta"></p>' : '') +
    '<form id="nes-assessment-answer"><fieldset><legend id="nes-assessment-prompt">' + html(prompt) + '</legend>' +
    session.choices[index].map(choice => '<label class="choice' +
      (showFeedback && choice === 0 ? ' correct' : showFeedback && choice === picked ? ' missed' : '') +
      '"><input type="radio" name="answer" required value="' + choice + '"' +
      (choice === picked ? ' checked' : '') + (showFeedback ? ' disabled' : '') +
      '> ' + html(options[choice]) + '</label>').join("") + '</fieldset>' +
    (showFeedback ? nesAnswerFeedback(question, picked) +
      '<p class="meta"><a href="#nes/domain/' + domainId + '">' + html(code + ' · ' + title) + '</a></p>' :
      mode === "mixed" ? '<button class="button primary" type="submit">Check answer</button>' : '') +
    '</form><div class="actions">' +
    '<button class="button" data-nes-step="-1"' + (index === 0 ? ' disabled' : '') + '>Previous</button>' +
    '<button class="button" data-nes-step="1"' + (index === config.count - 1 ? ' disabled' : '') + '>Next</button>' +
    '<button class="button" data-nes-finish>Submit ' + (mode === "exam" ? 'exam' : 'set') + '</button></div>' +
    '<details class="subsection"><summary>Jump to a question</summary><div class="actions">' +
    session.order.map((_, number) => '<button class="button" data-nes-jump="' + number +
      '" aria-label="Question ' + (number + 1) + (session.answers[number] === undefined ? ', unanswered' : ', answered') +
      '"' + (index === number ? ' aria-current="step"' : '') + '>' + (number + 1) + '</button>').join("") +
    '</div></details></section></div>';
}

function nesAssessmentReview(mode) {
  const result = nesAssessmentState().results[mode];
  if (!result || !nesModes[mode]) return nesAssessmentMenu();
  if (mode==="exam") return fullPhysicalExamResults("nes-516",result);
  const summary = mode === "diagnostic" ? nesPeDiagnosticSummary(result) : null;
  return nesCheckpointResults(result.order.map((_, index) => result.answers[index] ?? -1),
    result.order.map(key => nesModes[mode].items[key]), nesModes[mode].title + " Results",
    summary ? diagnosticResultsBySection(summary, "Results by Competency") + diagnosticNextSteps("nes-516", summary) +
      individualDiagnosticPlan("nes-516", summary) : "",
    summary ? result.order.map(nes516DiagnosticTarget) : []);
}

function saveNesAssessmentAnswer(mode, answer) {
  const session = nesAssessmentState().sessions[mode];
  if (!session || !Number.isInteger(answer) || answer < 0 || answer > 3) return;
  if (session.deadline && session.deadline <= Date.now()) {
    finishNesAssessment(mode);
    return;
  }
  session.answers[session.index] = answer;
  if (mode === "mixed") recordNesReview(nesMissedQueue(), mode, session.order[session.index], answer);
  persist();
}

function tickNesExam() {
  const session = nesAssessmentState().sessions.exam;
  if (!session?.deadline) return;
  const seconds = Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));
  const counter = main.querySelector("#nes-clock");
  if (counter) counter.textContent = Math.floor(seconds / 60) + ":" +
    String(seconds % 60).padStart(2, "0") + " remaining";
  if (!seconds) {
    clearInterval(clock);
    finishNesAssessment("exam");
  }
}

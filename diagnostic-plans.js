"use strict";

const peDiagnosticItemsPerSection = 6;
const peDiagnosticCount = 12 * peDiagnosticItemsPerSection;

function diagnosticRoutes(exam) {
  if (exam === "praxis-5091") return { entry: "diagnostic", progress: "plan", next: "exam-practice" };
  if (exam === "nes-516") return { entry: "nes/diagnostic", progress: "nes/progress", next: "nes/practice" };
  const { route, full } = literacyStudyRoutes[exam];
  return { entry: route + "/diagnostic", progress: route + "/progress", next: route + (exam === nes109Exam ? "/coverage" : full ? "/full-exam" : "/practice") };
}

function diagnosticSignedIn() {
  return Boolean(account?.state()?.user);
}

function diagnosticAccess(exam) {
  return '<p>Anyone can take this diagnostic and review the results. Sign in to create and save an individual study plan based on your results.</p>' +
    (diagnosticSignedIn() ? '<p class="meta">You’re signed in. Your study plan will be available under My Study Plan.</p>' :
      '<div class="actions">' + button("Sign In for a Study Plan", "account/" + exam) + '</div>');
}

function diagnosticPlanGate(exam) {
  return '<section class="panel subsection" aria-labelledby="diagnostic-plan-title">' +
    '<h2 id="diagnostic-plan-title">Your Individual Study Plan</h2>' +
    '<p>Sign in to create a plan from your diagnostic. If you already finished as a guest here, you can use that result after signing in.</p>' +
    '<div class="actions">' + button("Sign In", "account/" + exam, true) +
    button("Open Diagnostic", diagnosticRoutes(exam).entry) + '</div></section>';
}

function diagnosticStudyLink(route, label) {
  return '<a href="#' + html(route) + '">' + html(label) + '</a>';
}

function diagnosticSection(id, title, route, items, practice = "") {
  const answered = items.filter(item => item.answered);
  const focus = new Map();
  for (const item of items) {
    if (item.right || !item.target) continue;
    const { route, title } = item.target;
    if (!focus.has(route)) focus.set(route, { route, title, misses: 0, skips: 0 });
    focus.get(route)[item.answered ? "misses" : "skips"]++;
  }
  return {
    id, title, route, practice, total: items.length, answered: answered.length,
    right: answered.filter(item => item.right).length,
    focus: [...focus.values()].sort((left, right) => right.misses - left.misses || right.skips - left.skips)
  };
}

function praxisPeDiagnosticSummary(report) {
  if (!report) return null;
  const sections = assessmentSections.map(section => {
    const category = section.topics.map(id => topicById.get(id)?.category).find(Boolean);
    const route = "study/" + category;
    const items = report.items.filter(item => item.section === section.id).map(item => {
      const topic = topicById.get(item.lesson);
      return { answered: item.response != null, right: item.correct,
        target: topic ? { route: topicRoute(topic), title: topic.title } : null };
    });
    return diagnosticSection(section.id, section.title, route, items, "practice");
  });
  return { completedAt: report.completedAt || 0, sections, writing: [], usedQuestionKeys: report.items.map(item => item.key).filter(Boolean) };
}

function nesPeDiagnosticSummary(report) {
  if (!report) return null;
  const items = report.order.map((key, position) => ({ code: nesModes.diagnostic.items[key]?.[0],
    answered: report.answers[position] != null, right: report.answers[position] === 0, target: nes516DiagnosticTarget(key) }));
  const sections = nesCompetencies.map(([code, , title]) => diagnosticSection(code, title,
    "nes/competency/" + code, items.filter(item => item.code === code), "nes/competency-review/" + code));
  return { completedAt: report.completedAt || 0, sections, writing: [] };
}

function readingDiagnosticSummary(kind, report) {
  if (!report) return null;
  const exam = readingDiagnosticExam(kind);
  const { guide } = readingAssessments[kind];
  const items = readingAssessmentItemResults(kind, report).map(item => {
    const topic = literacyTopicByExam[exam].get(item.topic || literacyDiagnosticTopics[kind]?.[item.number - 1]);
    return { section: item.section, topic: topic?.id, answered: diagnosticResponseAnswered(item.selected), right: item.right,
      target: readingDiagnosticTarget(exam, kind, item) };
  });
  let sections;
  if (exam === nes109Exam) {
    sections = guide.sections.map(section => diagnosticSection(section.id, section.title,
      section.path, items.filter(item => item.section === section.id)));
  } else if (exam === praxis5025Exam) {
    sections = praxis5025Sections.map(section =>
      diagnosticSection(section.id, section.title, section.path, items.filter(item => item.section === section.id),
        guide.route + "/practice/" + section.id));
  } else if (exam === praxis5005Exam) {
    sections = praxis5005DiagnosticClusters.map(({id,title,topics,section}) => ({
      ...diagnosticSection(id,title,praxis5005Route+"/"+section.id,items.filter(item=>topics.includes(item.topic)),guide.route+"/practice/"+section.id),
      weight:section.weight
    }));
  } else if (exam === praxis5003Exam || exam === praxis5004Exam) {
    sections = (exam === praxis5004Exam ? praxis5004TopicCatalog : [...literacyTopicByExam[exam].values()]).map(({ id, title, path, section }) => ({
      ...diagnosticSection(id, title, path, items.filter(item => item.topic === id), guide.route + "/practice/" + id),
      weight: section.weight
    }));
  } else if (exam === "praxis-5002") {
    sections = [...literacyTopicByExam[exam].values()].map(({ id, title, path, section }) =>
      diagnosticSection(id, title, path, items.filter(item => item.topic === id), guide.route + "/practice/" + section.id));
  } else if (exam === nes113Exam || exam === nes114Exam) {
    const competencies = exam === nes114Exam ? nes114Competencies : nes113Competencies;
    sections = competencies.map(({ id, title, path, section }) => ({
      ...diagnosticSection(id, title, path, items.filter(item => item.topic?.startsWith(id + ".")),
        guide.route + "/practice/" + section.id),
      weight: section.weight
    }));
  } else if (exam === "nes-890") {
    sections = nes890Objectives.filter(objective => items.some(item => item.topic?.startsWith(objective.id + ".")))
      .map(({ id, title, section }) => diagnosticSection(id, title, nes890ObjectivePath(id),
        items.filter(item => item.topic?.startsWith(id + ".")), guide.route + "/practice/" + section.id));
  } else {
    sections = guide.sections.map(section => diagnosticSection(section.id, section.title,
      guide.route + "/" + section.id, items.filter(item => item.section === section.id), guide.route + "/practice/" + section.id));
  }
  const writing = readingAssessmentWriting(kind, report).map((item, index) => {
    let route = guide.route + "/" + guide.writingRoute;
    let focus = "";
    const score = report.selfScores?.[index];
    if (exam === "praxis-5205") route = praxis5205WrittenTopic(index)?.path ?? route + "/workshop";
    if (exam === "nes-890") {
      const selected = report.revisionGoals?.[index];
      const goal = Object.hasOwn(nesWritingRevisionGoals, selected) ? nesWritingRevisionGoals[selected] : null;
      const caseId = goal?.[index === 0 ? 2 : 3] || (score === 4 ?
        ["passage-phrasing", "academic-sentence"][index] : ["vowel-teams", "character-inference"][index]);
      route += "/case-" + caseId;
      focus = goal?.[0] || "";
    }
    return { title: item.title, responded: Boolean(report.responses?.[index]?.trim()), score,
      max: guide.topScore, route, focus };
  });
  return { completedAt: report.completedAt || 0, sections, writing };
}

function readingDiagnosticExam(kind) {
  return Object.keys(literacyStudyRoutes).find(exam => literacyStudyRoutes[exam].diagnostic === kind);
}

function keepDiagnosticSummary(exam, summary) {
  saved.diagnosticPlans = { ...saved.diagnosticPlans, [exam]: summary };
}

function activeDiagnosticSummary(exam) {
  const current = saved.diagnosticPlans?.[exam];
  if (exam === "praxis-5091") {
    const report = saved.lastAssessmentResult;
    return report?.title.toLowerCase().includes("diagnostic") && (report.completedAt ?? 0) >= (current?.completedAt ?? 0) ?
      praxisPeDiagnosticSummary(report) : current || null;
  }
  if (exam === "nes-516") {
    const report = saved.nes.assessments?.results.diagnostic;
    return report && (report.completedAt ?? 0) >= (current?.completedAt ?? 0) ? nesPeDiagnosticSummary(report) : current || null;
  }
  const { diagnostic } = literacyStudyRoutes[exam];
  const { report } = readReadingAssessmentState(diagnostic);
  return report && (report.completedAt ?? 0) >= (current?.completedAt ?? 0) ?
    readingDiagnosticSummary(diagnostic, report) : current || null;
}

function guestDiagnosticSummary(exam) {
  const guest = stored(storageKey);
  const current = guest?.diagnosticPlans?.[exam];
  let candidate;
  if (exam === "praxis-5091") {
    const report = guest?.lastAssessmentResult;
    if (report?.title.toLowerCase().includes("diagnostic")) candidate = praxisPeDiagnosticSummary(report);
  } else if (exam === "nes-516") {
    candidate = nesPeDiagnosticSummary(guest?.nes?.assessments?.results.diagnostic);
  } else {
    const { diagnostic } = literacyStudyRoutes[exam];
    const config = readingAssessments[diagnostic];
    const key = config.guide.storagePrefix + config.route;
    candidate = readingDiagnosticSummary(diagnostic, (stored(key) || readingAssessmentMemory.get(key))?.report);
  }
  return candidate && (candidate.completedAt ?? 0) >= (current?.completedAt ?? 0) ? candidate : current || null;
}

function guestDiagnosticToUse(exam) {
  const guest = guestDiagnosticSummary(exam);
  const current = activeDiagnosticSummary(exam);
  return guest && (!current || guest.completedAt > current.completedAt) ? guest : null;
}

function diagnosticGuestAction(exam) {
  return diagnosticSignedIn() && guestDiagnosticToUse(exam) ?
    '<p>A guest diagnostic is available in this browser. Use it only if you completed it.</p><div class="actions">' +
    '<button class="button" type="button" data-use-guest-diagnostic="' + exam + '">Use My Guest Diagnostic</button></div>' : "";
}

function diagnosticEvidenceStatus(section) {
  if (section.answered < Math.max(3, Math.ceil(section.total / 2))) return "Take a fresh check";
  if (section.weight && section.answered - section.right === 1) return "Take a fresh check";
  const rate = section.right / section.answered;
  if (rate < 0.65) return "Study first";
  if (rate < 0.8 || section.answered < section.total) return "Review";
  return "Maintain";
}

function diagnosticResultsBySection(summary, heading = "Results by Study Area") {
  return depthTable([heading, ["Study Area", "Correct", "Incorrect", "Answered", "Skipped"],
    summary.sections.filter(section => section.total).map(section =>
      [section.title, String(section.right), String(section.answered - section.right), section.answered + " of " + section.total, String(section.total - section.answered)])]);
}

function individualDiagnosticPlan(exam, summary = activeDiagnosticSummary(exam)) {
  if (!diagnosticSignedIn()) return diagnosticPlanGate(exam);
  const routes = diagnosticRoutes(exam);
  const panels = diagnosticGuestAction(exam);
  if (!summary) return '<section class="panel subsection"><h2>Your Individual Study Plan</h2>' +
    '<p>Finish the diagnostic to see your study priorities.</p>' +
    '<div class="actions">' + button("Open Diagnostic", routes.entry, true) + '</div>' + panels + '</section>';
  if (exam === nes109Exam) return nes109IndividualPlan(summary, panels);
  const sections = summary.sections.filter(section => section.total);
  const groups = ["Study first", "Review", "Take a fresh check", "Maintain"];
  const ordered = [...sections].sort((left, right) => left.right / Math.max(1, left.answered) -
    right.right / Math.max(1, right.answered) || (right.weight || 0) - (left.weight || 0) || right.answered - left.answered);
  return '<section class="panel subsection" aria-labelledby="diagnostic-plan-title">' +
    '<h2 id="diagnostic-plan-title">Your Individual Study Plan</h2>' +
    (exam === praxis5003Exam ? '<p>These priorities come from your diagnostic. One incorrect answer is a cue to take the linked fresh check. Revisit place value and fraction operations before proportional reasoning if those skills are flagged.</p>' : '') +
    '<p>Start with the lowest scores from areas you answered. Review the linked lessons, then use the Fresh Check for each skill. Skipped questions identify skills to check. These practice results estimate where to study.</p>' +
    groups.map(status => {
      const group = ordered.filter(section => diagnosticEvidenceStatus(section) === status);
      if (!group.length) return "";
      return '<h3>' + status + '</h3><ol class="refs">' + group.map(section =>
        '<li class="subsection">' + diagnosticStudyLink(section.route, section.title) + ' · ' + section.right +
        ' correct out of ' + section.answered + ' answered · ' + (section.answered - section.right) + ' incorrect' + (section.total > section.answered ?
          ' · ' + (section.total - section.answered) + ' skipped' : '') +
        (section.focus.length ? diagnosticFocusList(exam, section.focus) : '') +
        (section.practice && status !== "Maintain" ? '<div>' + diagnosticStudyLink(section.practice, "Practice This Area") + '</div>' : '') +
        '</li>').join("") + '</ol>';
    }).join("") +
    (summary.writing.length ? '<h3>Written Response Priorities</h3><ul class="refs">' +
      summary.writing.map(item => '<li>' + diagnosticStudyLink(item.route, item.title) + '. ' +
        (!item.responded ? 'Try a fresh response and compare it with the model.' :
          item.score == null ? (exam === "praxis-5205" && saved.praxis5205DiagnosticReport ?
            'Open Diagnostic Results to score your response, or try a fresh case with its rubric.' :
            'Use the results screen on the device where you wrote the response to score it, or try a fresh case with its rubric.') :
          item.score !== item.max ? 'Revise the response, then apply the scoring criteria to another case.' :
          'Confirm your reasoning with a fresh case.') +
        (item.focus ? ' Revision focus: ' + html(item.focus) + '.' : '') + '</li>').join("") + '</ul>' : '') +
    '<div class="actions">' + button("Open Full-Length Practice", routes.next) +
    (exam === "praxis-5205" && summary.writing.length ? button("Open Constructed-Response Workshop", praxisReadingRoute + "/assessment-instruction/workshop") +
      (readReadingAssessmentState("diagnostic").report ? button("Open Diagnostic Results", praxisReadingRoute + "/diagnostic/results") : "") : "") +
    ([nes113Exam, nes114Exam].includes(exam) ? button("Open Missed-Question Review", literacyStudyRoutes[exam].route + "/practice") : "") +
    '</div>' + panels + '</section>';
}

function praxisPeDiagnosticPage() {
  return '<div class="narrow">' +
    intro("Praxis 5091 Diagnostic", peDiagnosticCount + " untimed questions, with six in each of 12 study areas across the four ETS categories.") +
    '<section class="panel">' + diagnosticAccess("praxis-5091") +
    '<p>Work without notes. You can flag questions or change answers before submitting. Your answers and explanations appear after submission.</p>' +
    '<div class="actions">' + startButton(quiz?.mode === "diagnostic" ? "Resume Diagnostic" : "Start Diagnostic", "diagnostic", true) +
    '</div></section></div>';
}

function nesPeDiagnosticPage() {
  return '<div class="narrow">' +
    intro("NES 516 Diagnostic", "60 untimed questions, with seven or eight in each of the eight competencies across three Pearson domains.") +
    '<section class="panel">' + diagnosticAccess("nes-516") +
    '<p>Work without notes and try every question. After you submit, you can review the explanations and see your results by competency.</p>' +
    '<div class="actions"><button class="button primary" type="button" data-nes-start="diagnostic">' +
    (nesAssessmentState().sessions.diagnostic ? "Resume Diagnostic" : "Start Diagnostic") + '</button></div></section></div>';
}

document.addEventListener("click", event => {
  const exam = event.target.closest("[data-use-guest-diagnostic]")?.dataset.useGuestDiagnostic;
  if (!exam || !diagnosticSignedIn() || !["praxis-5091", "nes-516", ...Object.keys(literacyStudyRoutes)].includes(exam)) return;
  const candidate = guestDiagnosticToUse(exam);
  if (!candidate || !window.confirm("Use the guest diagnostic you completed on this device to create your account study plan?")) return;
  keepDiagnosticSummary(exam, candidate);
  if (["praxis-5205", nes113Exam, nes114Exam, praxis5025Exam, nes109Exam].includes(exam)) {
    const {diagnostic} = literacyStudyRoutes[exam];
    const config = readingAssessments[diagnostic];
    const guestKey = config.guide.storagePrefix + config.route;
    const guestReport = (stored(guestKey) || readingAssessmentMemory.get(guestKey))?.report;
    if (exam === nes109Exam) {
      if (guestReport?.completedAt === candidate.completedAt) saved.nes109DiagnosticReport = guestReport;
      const guestChecks = stored(storageKey)?.diagnosticChecks?.[exam] || {};
      const currentChecks = Object.fromEntries(Object.entries(guestChecks)
        .filter(([, record]) => record.diagnosticCompletedAt === candidate.completedAt));
      saved.diagnosticChecks = { ...saved.diagnosticChecks, [exam]: currentChecks };
    } else if (guestReport?.completedAt === candidate.completedAt) {
      if (exam === "praxis-5205") keepPraxis5205DiagnosticReport(guestReport);
      const misses = readingAssessmentItemResults(diagnostic, guestReport)
        .filter(item => !item.right)
        .map(item => [literacyAssessmentPracticeKey(diagnostic, item.number - 1, guestReport.optionRevision), false]);
      updateLiteracyReview(exam, misses);
    }
  }
  persist();
  const destination = "#" + diagnosticRoutes(exam).progress;
  if (location.hash === destination) render();
  else location.hash = destination;
});

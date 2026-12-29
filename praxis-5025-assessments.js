"use strict";

const praxis5025Exam = "praxis-5025";
const praxis5025Route = earlyChildhoodRoute + "/" + praxis5025Exam;
const praxis5025DiagnosticKey = praxis5025Exam + "-diagnostic";
const praxis5025FullKey = praxis5025Exam + "-full-exam";

const praxis5025Sections = earlyChildhoodExams[praxis5025Exam].domains.map(([title, percent, summary, id], index) => ({
  id, title, summary, weight: Number.parseInt(percent, 10), number: ["I","II","III","IV","V"][index],
  count: [36,30,17,17,20][index], path: praxis5025Route + "/" + id
}));

const praxis5025Catalog = praxis5025Sections.flatMap(section =>
  praxis5025StudyTopics[section.id].map(([code, title, id]) => {
    const lesson = earlyChildhoodLessons.find(item => item.exam === praxis5025Exam && item.id === id);
    return { id, title, code, section, path: earlyChildhoodLessonRoute(lesson), terms: lesson.target };
  })
);
const praxis5025Guide = {
  route: praxis5025Route,
  title: "Praxis 5025 Early Childhood Education Study Guide",
  sections: praxis5025Sections,
  storagePrefix: "praxis-5025-assessment-v1-",
  resultsHeading: "Results by Content Category",
  timedExamRoute: "full-exam"
};

function praxis5025AssessmentItem(topic, form, key, tuple) {
  const [prompt, options, explanation, ...feedback] = tuple;
  return { id: "5025-" + form + "-" + topic.id + "-" + key, topic: topic.id,
    section: topic.section.id, path: topic.path, skill: topic.title, prompt,
    options, explanation, explanations: [explanation, ...feedback] };
}

const praxis5025DiagnosticItems = praxis5025Catalog.map(topic => praxis5025AssessmentItem(topic, "diag", 1,
  praxis5025OriginalDiagnostic.get(topic.id) ?? praxis5025AssessmentCases.get(topic.id)[0]
));

const praxis5025FullItems = praxis5025Sections.flatMap(section => {
  const topics = praxis5025Catalog.filter(topic => topic.section === section);
  const queues = topics.map(topic => {
    const original = [...praxis5025OriginalFull, ...praxis5025FullDirect].filter(([id]) => id === topic.id);
    const reserved = praxis5025AssessmentCases.get(topic.id) || [];
    return [
      ...original.map(([, question], index) => praxis5025AssessmentItem(topic, "full", "a" + (index + 1), question)),
      ...reserved.slice(1).map((question, index) => praxis5025AssessmentItem(topic, "full", "b" + (index + 1), question))
    ];
  });
  const items = [];
  for (let round = 0; round < Math.max(...queues.map(queue => queue.length)); round += 1) {
    const roundItems = queues.map(queue => queue[round]).filter(Boolean);
    items.push(...roundItems.slice(0, section.count - items.length));
    if (items.length === section.count) break;
  }
  return items;
});

const praxis5025ExamExhibits = {
  "5025-full-map-skills-a1": () => earlyChildhoodTableExhibit([
    "Neighborhood Route Grid, North at the Top",["Row","A","B","C"],
    [["1","Path","Library","Garden"],["2","Path","Footpath","Trees"],["3","Bus stop","Playground","School"]]
  ]),
  "5025-full-organisms-and-habitats-a1": () => earlyChildhoodReadingExhibit([
    "Two Observation Notes",["Roots extend into moist soil.","Flat leaves face the brightly lit window."]
  ]),
  "5025-full-force-and-motion-a1": () => earlyChildhoodTableExhibit([
    "Cart Position From a Fixed Start",["Time","Position East"],[["0 s","0 cm"],["1 s","3 cm"],["2 s","6 cm"],["3 s","9 cm"]]
  ]),
  "5025-full-compare-texts-and-media-a1": () => earlyChildhoodBarExhibit([
    "Seedlings That Sprouted",[["Light",8],["Shade",6]],10
  ]),
  "5025-full-visual-art-models-a1": () => earlyChildhoodReadingExhibit([
    "Poster Design Task",["Goal: use repeated shapes to lead the eye toward a focal shape.","Constraints: use flat shapes and retain one bright shape."]
  ])
};
for (const item of praxis5025FullItems) {
  if (Object.hasOwn(praxis5025ExamExhibits, item.id)) item.exhibit = praxis5025ExamExhibits[item.id];
}

Object.assign(readingAssessments, {
  [praxis5025DiagnosticKey]: {
    guide: praxis5025Guide, route: "diagnostic", title: "Praxis 5025 Diagnostic",
    description: "Answer 71 untimed questions, with one question per topic across the five exam categories.",
    pacing: "Use the result to choose where to study. Follow a missed question to its exact lesson and use a fresh lesson quiz to confirm the gap. One response per topic provides an initial signal.",
    items: praxis5025DiagnosticItems, written: []
  },
  [praxis5025FullKey]: {
    guide: praxis5025Guide, route: "full-exam", title: "Praxis 5025 Full-Length Practice Exam",
    description: "Answer 120 selected-response questions in 120 minutes.",
    pacing: "The practice form follows the ETS category counts: 36 Language and Literacy, 30 Mathematics, 17 Social Studies, 17 Science, and 20 Health, Physical Education, and the Arts. Work without a calculator or notes. Leave time for flagged questions. Results show a practice raw score.",
    minutes: 120, items: praxis5025FullItems, written: []
  }
});

function praxis5025SaveFullPlan(report) {
  if (!diagnosticSignedIn()) return;
  const groups = new Map();
  for (const item of readingAssessmentItemResults(praxis5025FullKey, report)) {
    if (item.right) continue;
    const group = groups.get(item.topic) || { title: item.skill, route: item.path, wrong: 0, skipped: 0 };
    if (item.selected == null) group.skipped += 1;
    else group.wrong += 1;
    groups.set(item.topic, group);
  }
  const focus = [...groups.values()].sort((a, b) => b.wrong - a.wrong || b.skipped - a.skipped);
  updateElementaryDashboardProgress(praxis5025Exam, { fullPlan: { completedAt: report.completedAt, focus } });
}

function praxis5025SavedFullPlan() {
  const plan = elementaryDashboardProgress(praxis5025Exam).fullPlan;
  if (!diagnosticSignedIn() || !plan) return "";
  return `<section class="panel subsection"><h2>Lessons to Revisit After the Full-Length Exam</h2>
    ${plan.focus.length ? '<ol class="refs">' + plan.focus.map(item =>
      '<li>' + diagnosticStudyLink(item.route, item.title) + ' · ' + item.wrong + ' incorrect · ' + item.skipped + ' unanswered</li>').join("") + '</ol>' :
      '<p>You answered every question on the latest practice exam correctly.</p>'}
    ${button("Open Missed-Question Review", praxis5025Route + "/practice")}
  </section>`;
}

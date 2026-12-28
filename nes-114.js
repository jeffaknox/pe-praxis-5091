"use strict";

const nes114Exam = "nes-114";
const nes114Route = "tennessee/elementary-education/" + nes114Exam;
const nes114DiagnosticKey = nes114Exam + "-diagnostic";
const nes114FullKey = nes114Exam + "-full-exam";
const nes114Preparation = "https://www.nestest.com/prepare/114";
const nes114Details = "https://www.nestest.com/test/114";

const nes114Sections = [
  {id:"numeracy", title:"Numeracy", weight:25, questions:20, competencies:[
    ["0001", "Counting and Whole-Number Operations"], ["0002", "Fractions, Decimals, Percents, Ratios, and Proportions"]
  ]},
  {id:"algebra-geometry-data", title:"Algebra, Geometry, Measurement, and Data Analysis", weight:25, questions:20, competencies:[
    ["0003", "Operations, Patterns, Algebra, and Functions"], ["0004", "Geometry, Measurement, Data, and Probability"]
  ]},
  {id:"science", title:"Science", weight:30, questions:24, competencies:[
    ["0005", "Life Sciences"], ["0006", "Earth and Space Sciences"], ["0007", "Physical Sciences"]
  ]},
  {id:"arts-health-fitness", title:"The Arts, Health, and Fitness", weight:20, questions:16, competencies:[
    ["0008", "The Arts, Health, and Fitness"]
  ]}
];
const nes114Competencies = nes114Sections.flatMap(section => section.competencies.map(([id,title]) => ({
  id, title, section, path: nes114Route + "/competency-" + id
})));
const nes114ByCompetency = new Map(nes114Competencies.map(entry => [entry.id, entry]));
const nes114Catalog = nes114Rows.map(([id, row, title, related, basics, worked, reteach, caseRow, sourcePages, target, transfer]) => {
  const competency = nes114ByCompetency.get(id.split(".")[0]);
  return {id, row, title, related, basics, worked, reteach, caseRow, sourcePages, target, transfer, competency, section:competency.section,
    path:competency.path + "/" + id, terms:basics};
});
const nes114TopicById = new Map(nes114Catalog.map(entry => [entry.id, entry]));
const nes114Guide = {
  route:nes114Route, title:"NES 114 Study Guide", sections:nes114Sections,
  storagePrefix:"nes-114-assessment-v1-", resultsHeading:"Results by Domain", timedExamRoute:"full-exam"
};

function nes114AssessmentItem(entry, id, row) {
  const [prompt, correct, first, second, third, explanation] = row;
  const options = nes114AssessmentEditorial[id] || [correct, first, second, third];
  return {id, topic:entry.id, section:entry.section.id, path:entry.path, skill:entry.title,
    prompt, options, explanation};
}

function nes114CaseKey(entry) {
  if (nes114CaseData[entry.id]) return entry.id;
  if (["0001.1","0001.2"].includes(entry.id)) return "counting";
  if (entry.competency.id === "0001" && Number(entry.id.split(".")[1]) >= 10) return "whole-teaching";
  if (entry.competency.id === "0002" && Number(entry.id.split(".")[1]) >= 10) return "rational-teaching";
  return "";
}

function nes114CaseQuestions(entry) {
  const scenarios = nes114CaseData[nes114CaseKey(entry)] ?? [];
  return scenarios.flatMap(([label, scene], index) => {
    const rotated = [...scenarios.slice(index + 1), ...scenarios.slice(0, index)];
    const overlapping = entry.id === "0008.14" ? ["Spatial Awareness", "Levels", "Directionality"] : [];
    const alternatives = rotated.filter(([term]) =>
      term !== label && !(overlapping.includes(term) && overlapping.includes(label)));
    const wrongCases = [...new Map(alternatives)].slice(0, 3);
    const direct = {prompt:scene + " Which concept best applies?", options:[label, ...wrongCases.map(([term]) => term)],
      explanation:label + " fits the observed action or evidence. " + entry.basics, key:"recognize-" + index};
    direct.explanations = [direct.explanation, ...wrongCases.map(([term, example]) =>
      term + " would fit this different example: " + example + " In this case, look for " + label.toLowerCase() + ".")];
    if (scenarios.findIndex(([term]) => term === label) !== index) return [direct];
    return [direct, {prompt:nes114CaseApplicationPrompt(label, scene),
      options:[scene, ...wrongCases.map(([,example]) => example)],
      explanation:scene + " " + label + " is the idea that accounts for this evidence. " + entry.basics, key:"apply-" + index}];
  });
}

function nes114RelatedQuiz(entry) {
  const source = Number(entry.competency.id) <= 4 ? praxis5003SkillQuiz : praxis5005SkillQuiz;
  const lists = entry.related.map(code => source(code).filter(item =>
    item.numeric === undefined && item.options?.length >= 3 && new Set(item.options).size === item.options.length
    && item.prompt && (item.explanation || item.explanations?.[0])));
  return Array.from({length: Math.max(0, ...lists.map(list => list.length))}, (_, index) =>
    lists.map((list, code) => list[index] && {...list[index], key:"model-" + entry.related[code] + "-" + index})).flat().filter(Boolean);
}

const nes114FullTopics = [
  ["0001", [1,2,3,4,5,6,7,9,11,13]], ["0002", [1,2,3,4,5,6,7,8,11,15]],
  ["0003", [1,2,3,4,5,6,7,8,9,10]], ["0004", [1,2,3,4,5,6,7,8,11,12]],
  ["0005", [1,2,3,4,5,6,8,9]], ["0006", [1,2,3,4,5,6,7,8]], ["0007", [1,2,3,4,5,6,7,9]],
  ["0008", Array.from({length:16}, (_, index) => index + 1)]
];
const nes114FullItems = nes114FullTopics.flatMap(([id, positions]) => positions.map(position => {
  const entry = nes114TopicById.get(id + "." + position);
  return nes114AssessmentItem(entry, "114-full-" + entry.id, entry.caseRow);
}));
const nes114FullPrompts = new Set(nes114FullItems.map(item => item.prompt));
let nes114DiagnosticCache;

function nes114DiagnosticItems() {
  if (nes114DiagnosticCache) return nes114DiagnosticCache;
  const workbook = nes114WorkbookItems.map(([id,...row], index) =>
    nes114AssessmentItem(nes114TopicById.get(id), "114-diagnostic-workbook-" + (index + 1), row));
  nes114DiagnosticCache = nes114Competencies.flatMap(({id}) => {
    const entries = nes114Catalog.filter(entry => entry.competency.id === id);
    const questions = workbook.filter(item => item.topic.startsWith(id + "."));
    const seenTopics = new Set(questions.map(item => item.topic));
    for (const entry of entries) {
      if (questions.length >= 6) break;
      if (seenTopics.has(entry.id)) continue;
      const [prompt] = entry.caseRow;
      if (!nes114FullPrompts.has(prompt)) {
        questions.push(nes114AssessmentItem(entry, "114-diagnostic-" + entry.id, entry.caseRow));
        seenTopics.add(entry.id);
      }
    }
    for (const entry of entries) {
      if (questions.length >= 6) break;
      if (seenTopics.has(entry.id)) continue;
      const source = [...nes114CaseQuestions(entry), ...nes114RelatedQuiz(entry)].find(item =>
        item.options.length === 4 && !item.exhibit && !nes114FullPrompts.has(item.prompt) && !questions.some(q => q.prompt === item.prompt));
      if (!source) continue;
      questions.push(nes114AssessmentItem(entry, "114-diagnostic-" + entry.id,
        [source.prompt, ...source.options, source.explanation || source.explanations[0]]));
      seenTopics.add(entry.id);
    }
    return questions;
  });
  return nes114DiagnosticCache;
}

const nes114PracticeCache = new Map();
function nes114QuizCandidates(entry) {
  const excluded = new Set([...nes114FullPrompts, ...nes114DiagnosticItems().map(item => item.prompt)]);
  const cases = nes114CaseQuestions(entry);
  const related = nes114RelatedQuiz(entry);
  const alternateCases = Number(entry.competency.id) === 8 ? [] : [
    // Within-competency model practice stays available when a directly related bank is narrow.
    ...nes114Catalog.filter(peer => peer.competency === entry.competency && peer !== entry && peer.related.some(code => entry.related.includes(code)))
      .flatMap(peer => nes114CaseQuestions(peer).slice(0, 2))
  ];
  const ordered = cases.length ? [...cases, ...related, ...alternateCases] : [...related];
  const candidates = ordered.filter(item => {
    if (excluded.has(item.prompt)) return false;
    excluded.add(item.prompt);
    return true;
  }).map(item => {
    const explanation = item.explanation || item.explanations[0];
    return {...item, path:entry.path, section:entry.section.id, topic:entry.id, skill:entry.title, explanation,
      reviewKey:"nes114:" + entry.id + ":" + item.key,
      explanations:item.explanations ?? item.options.map(() => explanation)};
  });
  return candidates;
}

function prepareNes114LessonQuizzes() {
  const promptUses = new Map();
  const auditedUses = new Map();
  for (const entry of nes114Catalog) {
    const candidates = nes114QuizCandidates(entry);
    const teachingItems = (nes114TeachingItems[entry.id] ?? []).map((row,index) => {
      const key = "teaching-" + (index + 1);
      const item = nes114AssessmentItem(entry, "114-" + entry.id + "-" + key, row);
      return {...item, key, reviewKey:"nes114:" + entry.id + ":" + key,
        explanations:item.options.map(() => item.explanation)};
    });
    const questions = [...teachingItems];
    const families = new Set();
    const pick = (available, target) => {
      while (questions.length < target && available.length) {
        // Favor new evidence across lessons and an unused question family within this quiz.
        const rank = item => (promptUses.get(item.prompt) ?? 0) * 10 + (families.has(item.family) ? 2 : 0);
        const index = available.reduce((best, item, i) => rank(item) < rank(available[best]) ? i : best, 0);
        const [item] = available.splice(index, 1);
        questions.push(item);
        if (item.family) families.add(item.family);
        promptUses.set(item.prompt, (promptUses.get(item.prompt) ?? 0) + 1);
      }
    };
    if (teachingItems.length) {
      pick(candidates.filter(item => !item.key.startsWith("model-")), 9);
    }
    const selected = new Set(questions.map(item => item.prompt));
    pick(candidates.filter(item => !selected.has(item.prompt)), 15);
    const newQuestions = [nes114TransferQuestions[entry.id], ...(nes114AdditionalTransfer[entry.id] || [])]
      .map((row,index) => {
        const key = "transfer-" + (index + 1);
        const item = nes114AssessmentItem(entry,"114-" + entry.id + "-" + key,row);
        return {...item,key,reviewKey:"nes114:" + entry.id + ":" + key,
          explanations:item.options.map(() => item.explanation)};
      });
    const active = [...newQuestions,...teachingItems];
    const available = [...new Map([...questions, ...candidates].map(item => [item.reviewKey,item])).values()]
      .filter(item => !teachingItems.some(lead => lead.reviewKey === item.reviewKey))
      .map(item => nes114QuizEditedItem(entry, item))
      .filter(item => !item.options.some(option => nes114ForbiddenChoice.test(option)));
    const originalKeys = new Set(questions.map(item => item.reviewKey));
    const seen = new Set(active.map(item => item.prompt));
    const forms = new Map();
    const form = item => {
      const mirror = item.key.match(/^(?:apply|recognize)-(\d+)$/);
      if (mirror) return "case-" + mirror[1];
      if (Number(entry.competency.id) >= 5 && /^model-/.test(item.key)) {
        const index = item.key.lastIndexOf("-");
        return item.key.slice(0,index) + "-" + Math.floor(Number(item.key.slice(index+1)) / 3);
      }
      return item.family || item.key;
    };
    const minimum = entry.id === "0006.2" ? 16 : 15;
    while (active.length < minimum && available.length) {
      const rank = item => (originalKeys.has(item.reviewKey) ? 0 : 4) +
        (auditedUses.get(item.prompt) || 0) * 13 + (forms.get(form(item)) || 0) * 7 +
        nes114QuizLengthPenalty(item.options) + nes114QuizTopicPenalty(entry,item);
      const index = available.reduce((best,item,i) => rank(item) < rank(available[best]) ? i : best, 0);
      const [item] = available.splice(index,1);
      if (seen.has(item.prompt)) continue;
      seen.add(item.prompt);
      active.push(item);
      forms.set(form(item),(forms.get(form(item)) || 0) + 1);
    }
    for (const item of active) auditedUses.set(item.prompt,(auditedUses.get(item.prompt) || 0) + 1);
    const currentKeys = new Set(active.map(item => item.reviewKey));
    // Saved review links can refer to any earlier placement of a model question.
    const replaced = [...new Map([...questions, ...candidates].map(item => [item.reviewKey,item])).values()]
      .filter(item => !currentKeys.has(item.reviewKey))
      .map(item => nes114QuizEditedItem(entry,item));
    nes114PracticeCache.set(entry.id,{questions:active,replaced,check:entry.transfer});
  }
}

function nes114PracticeMaterial(entry) {
  if (!nes114PracticeCache.size) prepareNes114LessonQuizzes();
  return nes114PracticeCache.get(entry.id);
}

function nes114QuizItems(id) {
  const entry = nes114TopicById.get(id);
  return entry ? nes114PracticeMaterial(entry).questions : [];
}

function nes114Title(topic, activity) {
  if (topic === "topics") return "NES 114 Study Topics";
  if (topic === "diagnostic") return activity === "results" ? "NES 114 Diagnostic Results" : "NES 114 Diagnostic";
  if (topic === "full-exam") return activity === "results" ? "NES 114 Full-Length Practice Exam Results" : "NES 114 Full-Length Practice Exam";
  return nes114TopicById.get(activity)?.title ?? nes114ByCompetency.get(topic?.replace(/^competency-/, ""))?.title ??
    nes114Sections.find(section => section.id === topic)?.title ?? "NES 114 · Subtest II with Numeracy Study Guide";
}

function nes114Home(topics) {
  const {lastTopic,topics:records={}} = elementaryDashboardProgress(nes114Exam);
  const recent = nes114TopicById.get(lastTopic);
  const completed = nes114Catalog.filter(entry => records[entry.id]?.done).length;
  return `<article class="narrow">
    <a class="breadcrumb" href="#${topics ? nes114Route : "tennessee/elementary-education"}">${topics ? "NES 114 Study Guide" : "Elementary Education K–5"}</a>
    ${intro(nes114Title(topics ? "topics" : ""), "Study 95 lessons in Numeracy, Algebra and Geometry, Science, and The Arts, Health, and Fitness.")}
    ${topics ? "" : `<section class="panel subsection">
      <h2>Diagnostic and Practice</h2>
      <p>Pearson lists 80 multiple-choice questions, 150 minutes of testing time, and no reference materials. The timed practice exam uses the same question count and time limit.</p>
      <div class="actions">${button("Open Diagnostic", nes114Route + "/diagnostic", true)}
        ${button("Full-Length Practice Exam", nes114Route + "/full-exam")}
        ${button("Practice Sets", nes114Route + "/practice")}
        ${button("My Study Plan", nes114Route + "/progress")}${button("Account", "account/" + nes114Exam)}</div>
    </section><section class="panel subsection">
      <h2>My Study Progress</h2><p>${completed} of ${nes114Catalog.length} lessons marked complete.</p>
      <progress max="${nes114Catalog.length}" value="${completed}" aria-label="NES 114 lessons completed"></progress>
      <div class="actions">${recent ? button("Resume · " + recent.title, recent.path, true) : button("Browse Study Topics", nes114Route + "/topics", true)}</div>
    </section>`}
    ${nes114Sections.map(section => `<section class="panel subsection"><h2><a href="#${nes114Route}/${section.id}">${html(section.title)}</a></h2>
      <p>About ${section.weight}% of the official test score.</p><ol class="refs">${nes114Competencies.filter(entry => entry.section === section).map(entry =>
        `<li><a href="#${entry.path}">${html(entry.id + " · " + entry.title)}</a></li>`).join("")}</ol></section>`).join("")}
    <section class="panel subsection"><h2>Official Test Resources</h2><div class="actions">
      ${resourceLink(nes114Preparation,"Pearson Preparation Materials and Competencies","Pearson")}
      ${resourceLink(nes114Details,"Pearson Test Details and Registration","Pearson")}
    </div></section></article>`;
}

function nes114LessonMedia(entry) {
  const explicit = nes114Diagrams[entry.id];
  if (explicit) return explicit();
  if (Number(entry.competency.id) <= 4 && !nes114ModelsByLesson[entry.id]) {
    return entry.related.map(code =>
      (praxis5003ModelFigures[code] ?? praxis5003Visuals[code])?.() ?? "").find(Boolean) ?? "";
  }
  return "";
}

function nes114ArtsModel(id) {
  if (id === "0008.1") return depthTable(["Beat and Rhythm Across Four Counts", ["Count","1","2","3","4"],
    [["Steady beat","Tap","Tap","Tap","Tap"],["One rhythm","Clap","Rest","Clap","Clap"]]]) +
    '<p>Tap the top row and clap the second row over the same four counts. Notice that the beat continues during the rest.</p>';
  if (id === "0008.3") return depthTable(["Change One Movement Element", ["Trial","Path","Levels","Count"],
    [["First","Curved","Low","Four beats"],["Second","Straight","Low","Four beats"],["Third","Straight","High","Four beats"]]]) +
    '<p>Try the three versions in a safe space. Name the one change between each pair.</p>';
  const caseRows = nes114CaseData[id];
  return caseRows ? depthTable(["Examples to Compare", ["Concept","Classroom Evidence"],caseRows.slice(0, 4)]) : "";
}

function nes114IndependentFigure(id) {
  if (id === "0004.11") return mathChart("Weekly Seedling Height", "Week", "Height in Centimeters",
    [1,2,3,4,5], [0,2,4,6,8,10], [["Height",[[1,2],[2,4],[3,5],[4,9],[5,9]],true]],
    "The steepest segment is from week 3 to week 4. The flat segment from week 4 to week 5 shows no change.");
  return "";
}

function nes114LessonPage(entry) {
  const index = nes114Catalog.indexOf(entry);
  const [task, modelAnswer] = entry.transfer;
  const [explanation, error, correction, activity] = nes114Teaching[entry.id];
  rememberLiteracyTopic(nes114Exam, entry.id, entry.section.id);
  return `<article class="narrow">
    <a class="breadcrumb" href="#${entry.competency.path}">${html(entry.competency.title)}</a>
    ${intro(entry.title, "NES 114 · Study Topic " + entry.id)}
    <section class="lesson subsection"><h2>What You Need to Learn</h2><p>${html(entry.target)}</p></section>
    <section class="lesson subsection"><h2>Start With the Basics</h2><p>${html(entry.basics)}</p>
      <h3>How the Concept Works</h3><p>${html(explanation)}</p>
      <h3>Worked Example</h3><p>${html(entry.worked)}</p>${nes114LessonMedia(entry)}
      ${nes114Diagrams[entry.id] ? "" : nes114ArtsModel(entry.id)}</section>
    <section class="lesson subsection"><h2>Recognize and Reteach</h2>
      <h3>What a Common Error Looks Like</h3><p>${html(error)}</p>
      <h3>How to Address It</h3><p>${html(correction)}</p>
      <details class="literacy-reveal"><summary>Another Clue to Look For</summary><p>${html(entry.reteach)}</p></details>
    </section>
    <section class="lesson subsection"><h2>Teach It With a Model or Activity</h2>
      <p>${html(activity)}</p>${nes114MaterialsPhoto(entry.id)}${nes114LessonLabs(entry.id) || nes114InteractiveModel(entry.id)}
    </section>
    <section class="lesson subsection"><h2>Try It</h2><p>${html(task)}</p>
      <details class="literacy-reveal"><summary>Check Your Reasoning</summary><p>${html(modelAnswer)}</p>${nes114IndependentFigure(entry.id)}</details>
    </section>
    ${nes114ExternalLearning(entry.id)}
    ${literacyTopicControls(nes114Exam,entry.id)}
    ${readingTopicQuiz(nes114Exam,entry.id)}
    <div class="actions">${button("Practice This Topic", nes114Route + "/practice/" + entry.id)}</div>
    ${studyTopicNavigation(nes114Catalog[index-1],nes114Catalog[index+1],{
      back:{title:"Competency Overview",path:entry.competency.path},
      finish:{title:"Open My Study Plan",path:nes114Route + "/progress"}
    })}
  </article>`;
}

function nes114PageContent(topic, activity, child) {
  if (child) return notFound();
  if ((!topic || topic === "topics") && !activity) return nes114Home(topic === "topics");
  if (topic === "diagnostic") return readingAssessmentPage(nes114DiagnosticKey, activity);
  if (topic === "full-exam") return readingAssessmentPage(nes114FullKey, activity);
  const section = nes114Sections.find(entry => entry.id === topic);
  if (section && !activity) return `<article class="narrow"><a class="breadcrumb" href="#${nes114Route}/topics">NES 114 Study Topics</a>
    ${intro(section.title,"About " + section.weight + "% of the official test score.")}
    <section class="panel subsection"><h2>Study by Competency</h2><ol class="refs">${nes114Competencies.filter(entry => entry.section === section).map(entry =>
      `<li><a href="#${entry.path}">${html(entry.id + " · " + entry.title)}</a></li>`).join("")}</ol>
      ${button("Practice This Domain", nes114Route + "/practice/" + section.id)}
    </section></article>`;
  const competency = topic?.startsWith("competency-") && nes114ByCompetency.get(topic.slice("competency-".length));
  if (!competency) return notFound();
  if (activity) {
    const entry = nes114TopicById.get(activity);
    return entry?.competency === competency ? nes114LessonPage(entry) : notFound();
  }
  const entries = nes114Catalog.filter(entry => entry.competency === competency);
  return `<article class="narrow"><a class="breadcrumb" href="#${nes114Route}/${competency.section.id}">${html(competency.section.title)}</a>
    ${intro(competency.title,"NES 114 · Competency " + competency.id)}
    <section class="panel subsection"><h2>Study Topics</h2><ol class="refs">${entries.map(entry =>
      `<li><a href="#${entry.path}">${html(entry.id + " · " + entry.title)}</a></li>`).join("")}</ol></section></article>`;
}

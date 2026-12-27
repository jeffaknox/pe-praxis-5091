"use strict";

const nes113Exam = "nes-113";
const nes113Route = "tennessee/elementary-education/" + nes113Exam;
const nes113Framework = "https://www.nestest.com/static/docs/NES_Framework_113.pdf";
const nes113Sections = [
  {id:"literacy", title:"Literacy", weight:30, competencies:[
    ["0001","Emergent Literacy, Sound Awareness, and Phonics"],
    ["0002","Vocabulary, Fluency, and Comprehension"],
  ]},
  {id:"language-arts", title:"English Language Arts", weight:30, competencies:[
    ["0003","Texts, Visuals, and Literary Analysis"],
    ["0004","Writing, Language, and Communication"],
  ]},
  {id:"social-studies", title:"Social Studies", weight:40, competencies:[
    ["0005","Civics, Government, and Economics"],
    ["0006","U.S. and World History"],
    ["0007","Geography and Social Studies Inquiry"],
  ]},
];

const nes113Competencies = nes113Sections.flatMap(section =>
  section.competencies.map(([id,title]) => ({id,title,section,path:nes113Route+"/competency-"+id})));
const nes113Catalog = nes113Workbook.map(([id,target,prompt]) => {
  const competency = nes113Competencies.find(entry => id.startsWith(entry.id+"."));
  return {id,target,prompt,competency,title:nes113LessonData.get(id).title,path:competency.path+"/"+id};
});
const nes113TopicById = new Map(nes113Catalog.map(entry => [entry.id,entry]));

// Review uses related instruction and item families already taught on the site.
const nes113ReviewAlignment = {
  "0001": ["0001.5","0001.6","0001.4","0001.1","0001.2","0001.11","0001.3","0001.3",
    "0002.8","0001.6","0002.4","0002.6","0002.5","0003.4","0003.4","0002.11"],
  "0002": ["0005.9","0005.5","0005.6","0005.5","0003.1","0004.1","0004.9","0004.7",
    "0004.1","0004.4","0006.2","0006.7","0006.4","0007.4","0006.10"],
  "0003": ["0006.5","0006.4","0006.5","0006.3","0006.1","0009.7","I.B.2","I.B.2","I.B.4",
    "I.B.2","0007.8","I.B.4","0007.6"],
  "0004": ["II.A.3","II.A.2","II.C.1","II.A.2","II.A.5","II.A.5","II.A.5","II.B.3","II.C.2","II.B.1","II.B.1","II.B.3"],
  "0005": ["I.F.1","I.F.2","I.G.1","I.F.4","I.F.3","I.H.1","I.F.1","III.B.3","III.D.1","III.D.5",
    "III.D.4","III.D.3","III.F.1","III.E.2"],
  "0006": ["I.C.1","III.A.1","III.C.1","III.B.2","I.A.2","I.A.3","I.B.1","I.A.4","I.C.2","I.C.3",
    "I.C.5","III.B.1","I.C.6","I.D.3","II.B.5","III.C.2"],
  "0007": ["II.A.1","II.A.5","II.A.3","II.B.3","II.B.5","II.D.4","II.D.1","II.A.2","II.C.2",
    "III.C.2","III.C.2","III.C.2","III.C.2"],
};

function nes113LessonQuestion(entry) {
  const lesson = nes113LessonData.get(entry.id);
  const explanation = {
    "0001.15": "The conventional split is rab/bit, between the two written b’s. Rab is a closed first syllable, which cues the short a. The spelling split does not mean you pronounce two separate /b/ sounds.",
    "0004.11": "Set is the singular subject, so use is. Of folders describes the set and does not control agreement. If folders were the subject, use the plural verb: The folders are on the shelf.",
  }[entry.id] ?? lesson.example;
  return { prompt:lesson.prompt, options:lesson.options,
    explanations:[explanation,...lesson.options.slice(1).map(() => explanation)] };
}

function nes113RelatedQuestions(entry) {
  const [competency, index] = entry.id.split(".");
  const match = nes113ReviewAlignment[competency][Number(index)-1];
  if (match.startsWith("000")) return literacyQuizItems("nes-890",match);
  if (Number(competency) <= 4) return literacyQuizItems(praxis5002Exam,match);
  return praxis5004SkillQuiz(match);
}

function nes113QuizItems(id) {
  const entry = nes113TopicById.get(id);
  const competency = entry?.competency.id ?? id;
  const peers = nes113Catalog.filter(topic => topic.competency.id === competency);
  if (!peers.length) return [];
  const workbookQuestions = nes113WorkbookPractice.filter(row => row[0] === competency).map(
    ([,prompt,correct,first,second,third,reason]) => ({
      prompt,options:[correct,first,second,third],explanations:[reason,reason,reason,reason],
    }));
  const index = peers.indexOf(entry);
  const localItems = [...peers.slice(index+1),...peers.slice(0,Math.max(index,0))].map(nes113LessonQuestion);
  const selected = [];
  const seen = new Set();
  const add = items => items.forEach(item => {
    if (selected.length < 15 && !seen.has(item.prompt)) {
      selected.push(item);
      seen.add(item.prompt);
    }
  });
  if (entry) {
    add([nes113LessonQuestion(entry)]);
    const related = nes113RelatedQuestions(entry).filter(item => item.options.length>=3 &&
      !item.exhibit && item.explanations?.length===item.options.length);
    const families = new Set();
    const varied = related.filter(item => {
      const key = item.family ?? item.prompt;
      if (families.has(key)) return false;
      families.add(key);
      return true;
    });
    add(varied.slice(0,6));
    add(workbookQuestions);
    add(localItems);
  } else {
    add(workbookQuestions);
    add(localItems);
  }
  if (!entry) return selected;
  // Keep stored review and in-progress practice IDs attached to their original prompts.
  const previous = selected.map((item, position) => ({
    ...item, reviewKey: item.reviewKey ?? ("topic:" + id + ":" + position)
  }));
  return [previous[0], ...nes113ExactLessonChecks(id), ...previous.slice(1)];
}

function nes113Title(topic, activity, child) {
  if (topic === "topics") return "NES 113 Study Topics";
  if (topic === "full-exam") return activity === "results" ? "NES 113 Full-Length Practice Exam Results" : "NES 113 Full-Length Practice Exam";
  const section = nes113Sections.find(entry => entry.id === topic);
  if (section) return "NES 113 · " + section.title;
  if (topic === "diagnostic") return activity === "results" ? "NES 113 Diagnostic Results" : "NES 113 Diagnostic";
  const competency = nes113Competencies.find(entry => "competency-"+entry.id === topic);
  const lesson = nes113TopicById.get(activity);
  if (child === "study-lab" && lesson) return nes113Labs[lesson.id]?.title ?? lesson.title;
  return lesson?.title || competency?.title || "NES 113 · Subtest I with Literacy Study Guide";
}

function nes113Outline() {
  return nes113Sections.map(section => `<section class="panel subsection">
    <h2>${html(section.title)}</h2><p>About ${section.weight}% of the test score</p>
    <ul class="refs">${section.competencies.map(([id,title]) =>
      `<li><a href="#${nes113Route}/competency-${id}">${html(id+" · "+title)}</a></li>`).join("")}</ul>
  </section>`).join("");
}

function nes113Home(topics) {
  const {lastTopic,topics:records={}} = elementaryDashboardProgress(nes113Exam);
  const recent = nes113TopicById.get(lastTopic);
  const completed = nes113Catalog.filter(entry => records[entry.id]?.done).length;
  return `<article class="narrow">
    <a class="breadcrumb" href="#${topics ? nes113Route : "tennessee/elementary-education"}">${topics ? "NES 113 Study Guide" : "Elementary Education K–5"}</a>
    ${intro(topics ? "NES 113 Study Topics" : "NES 113 · Subtest I with Literacy Study Guide",
      "Study all 99 workbook topics across Literacy, English Language Arts, and Social Studies. Begin with a competency, work through the lessons, and check your understanding with immediate feedback.")}
    ${topics ? "" : `<section class="panel subsection"><h2>My Study Progress</h2>
      <p>${completed} of ${nes113Catalog.length} topics marked complete.</p>
      <progress max="${nes113Catalog.length}" value="${completed}" aria-label="NES 113 study topics completed"></progress>
      <div class="actions">${recent ? button("Resume · "+recent.title,recent.path,true) :
        button("Start With Literacy",nes113Competencies[0].path,true)}</div>
    </section>`}
    ${topics ? "" : `<section class="panel subsection"><h2>Diagnostic and Practice Exams</h2>
      <p>Use the diagnostic to decide what to study first. When you're ready, take the timed full-length exam and use your results to plan your next study session.</p>
      <div class="actions">
        ${button("Open Diagnostic",nes113Route+"/diagnostic",true)}
        ${button("Full-Length Practice Exam",nes113Route+"/full-exam")}
        ${button("My Study Plan",nes113Route+"/progress")}
        ${button("Missed-Question Review",nes113Route+"/practice")}
      </div>
    </section>`}
    ${nes113Outline()}
    <section class="panel subsection"><h2>Official Test Resources</h2>
      <div class="actions">
        ${resourceLink(nes113Framework,"Pearson Test Framework","Pearson")}
        ${resourceLink("https://www.nestest.com/prepare/113","Pearson Preparation Materials","Pearson")}
        ${resourceLink("https://www.nestest.com/test/113","Pearson Test Details and Registration","Pearson")}
      </div>
    </section>
  </article>`;
}

function nes113CompetencyPage(competency) {
  const entries = nes113Catalog.filter(entry => entry.competency === competency);
  const first = entries[0];
  return `<article class="narrow">
    <a class="breadcrumb" href="#${nes113Route}">NES 113 Study Guide</a>
    ${intro(competency.title,"NES 113 · Competency "+competency.id+" · "+competency.section.title)}
    <section class="lesson subsection science-foundations"><h2>Start With the Basics</h2>
      <p>${html(nes113CompetencyBridges[competency.id])}</p>
      <div class="actions">${button("Start With "+first.title,first.path,true)}</div>
    </section>
    <section class="panel subsection"><h2>Study Topics</h2>
      <ol class="refs">${entries.map(entry =>
        `<li><a href="#${entry.path}">${html(entry.id+" · "+entry.title)}</a><p>${html(entry.target)}</p></li>`).join("")}</ol>
    </section>
    ${readingTopicQuiz(nes113Exam,competency.id)}
  </article>`;
}

function nes113TopicPage(entry) {
  const lesson = nes113LessonData.get(entry.id);
  const position = nes113Catalog.indexOf(entry);
  const previous = nes113Catalog[position-1];
  const next = nes113Catalog[position+1];
  rememberLiteracyTopic(nes113Exam,entry.id,entry.competency.section.id);
  return `<article class="narrow">
    <a class="breadcrumb" href="#${entry.competency.path}">${html(entry.competency.title)}</a>
    ${intro(lesson.title,"NES 113 · Study Topic "+entry.id)}
    <section class="lesson subsection"><h2>What You Need to Learn</h2><p>${html(entry.target)}</p></section>
    <section class="lesson subsection science-foundations"><h2>Start With the Basics</h2>
      <p>${html(lesson.explanation)}</p>
      <h3>Worked Example</h3><p>${html(lesson.example)}</p>
      ${nes113TopicVisual(entry.id)}
      ${nes113LessonDepth.has(entry.id) ? "" : nes113DepthVisuals[entry.id]?.() ?? ""}
      <h3>Check Your Understanding</h3><p>${html(entry.prompt)}</p>
      <details class="literacy-reveal"><summary>Reveal the Explanation</summary><p>${html(lesson.model)}</p></details>
      ${nes113Video(entry.id)}
      ${nes113LabLink(entry.id)}
    </section>
    ${nes113DepthSection(entry.id)}
    ${literacyTopicControls(nes113Exam,entry.id)}
    <p class="meta">Start with practice on this lesson, then use the remaining questions to review related concepts in the competency.</p>
    ${readingTopicQuiz(nes113Exam,entry.id)}
    <nav class="actions subsection" aria-label="Study topic navigation">
      ${previous ? button("Previous Topic",previous.path) : ""}
      ${button("Competency Overview",entry.competency.path)}
      ${next ? button("Next Topic · "+next.title,next.path,true) : button("All Study Topics",nes113Route+"/topics",true)}
    </nav>
  </article>`;
}

function nes113PageContent(topic, activity, child) {
  if (!topic || topic === "topics") return nes113Home(topic === "topics");
  if (topic === "diagnostic" && !child) return readingAssessmentPage(nes113DiagnosticKey, activity);
  if (topic === "full-exam" && !child) return readingAssessmentPage(nes113FullKey, activity);
  const section = nes113Sections.find(entry => entry.id === topic);
  if (section && !activity && !child) return `<article class="narrow">
    <a class="breadcrumb" href="#${nes113Route}">NES 113 Study Guide</a>
    ${intro(section.title, "About " + section.weight + "% of the test score.")}
    <section class="panel subsection"><h2>Study by Competency</h2>
      <ul class="refs">${nes113Competencies.filter(entry => entry.section === section).map(entry =>
        `<li><a href="#${entry.path}">${html(entry.id + " · " + entry.title)}</a></li>`).join("")}</ul>
    </section>
  </article>`;
  const competency = nes113Competencies.find(entry => "competency-"+entry.id === topic);
  if (!competency) return notFound();
  if (!activity) return child ? notFound() : nes113CompetencyPage(competency);
  const entry = nes113TopicById.get(activity);
  if (entry?.competency !== competency) return notFound();
  if (child) return child === "study-lab" && nes113Labs[entry.id] ? nes113LabPage(entry) : notFound();
  return nes113TopicPage(entry);
}

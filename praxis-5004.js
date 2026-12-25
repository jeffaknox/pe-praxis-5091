"use strict";

const praxis5004Exam = "praxis-5004";
const praxis5004Route = "tennessee/elementary-education/" + praxis5004Exam;
const praxis5004Details = "https://praxis.ets.org/test/elementary-education-social-studies-subtest-5004.html";
const praxis5004Companion = "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5001.pdf#page=18";
const praxis5004Resources = "https://www.etsu.edu/coe/educator-preparation/residency/documents/study-resources-5004.pdf";
const praxis5004Sections = [
  {id:"us-history-civics",number:"I",title:"United States History, Government, and Citizenship",weight:45,count:27,
    summary:"Explain historical developments, connect founding principles to institutions, and evaluate civic choices using evidence."},
  {id:"geography-culture",number:"II",title:"Geography, Anthropology, and Sociology",weight:30,count:18,
    summary:"Read maps and spatial evidence, compare physical and human systems, and interpret cultural interaction in context."},
  {id:"world-history-economics",number:"III",title:"World History and Economics",weight:25,count:15,
    summary:"Compare societies and global changes, read historical sources, and explain economic choices using simplified models."}
];
const praxis5004Topics = {
  "I.A":"Indigenous Societies, Colonization, and Expansion","I.B":"The American Revolution and Founding",
  "I.C":"Major U.S. Developments","I.D":"Twentieth-Century United States","I.E":"Historical Reasoning",
  "I.F":"Government and Constitutional Principles","I.G":"Founding Documents and Speeches","I.H":"Citizenship and Participation",
  "II.A":"World and Regional Geography","II.B":"Physical and Human Systems","II.C":"Applied Geography",
  "II.D":"Culture, Society, and Migration","III.A":"Ancient and Classical Societies","III.B":"Conflict and Global Interconnection",
  "III.C":"Comparative History and Sources","III.D":"Economic Concepts and Systems",
  "III.E":"Production and Interdependence","III.F":"Government and the Economy"
};
const praxis5004Guide = {route:praxis5004Route,title:"Praxis 5004 Study Guide",sections:praxis5004Sections,
  storagePrefix:"praxis-5004-assessment-v1-",timedExamRoute:"full-exam",resultsHeading:"Practice Results by Content Category"};

function praxis5004TopicId(id) { return id.split(".").slice(0,2).join("."); }
function praxis5004Section(id) { return praxis5004Sections.find(section => section.number === id.split(".")[0]); }
function praxis5004Path(id) {
  const topic = praxis5004TopicId(id);
  return praxis5004Route + "/" + praxis5004Section(id).id + "/" + topic + (topic === id ? "" : "/skill/" + id);
}

const praxis5004Lessons = new Map(
  [praxis5004HistoryRows,praxis5004GeographyRows,praxis5004WorldRows,praxis5004SupplementRows]
    .flatMap(block => block.trim().split("\n")).map(line => {
      const [id,title,concept,worked,tryIt,answer,...cards] = line.split("|");
      return [id,{id,title,concept,worked,tryIt,answer,cards:cards.map(card => card.split("~"))}];
    }).sort(([left],[right]) => left.localeCompare(right,"en",{numeric:true}))
);
const praxis5004LessonCatalog = [...praxis5004Lessons.values()].map(({id,title,concept,cards}) => ({
  id,title,section:praxis5004Section(id),path:praxis5004Path(id),terms:concept+" "+cards.flat().join(" ")
}));
const praxis5004TopicCatalog = Object.entries(praxis5004Topics).map(([id,title]) => ({
  id,title,section:praxis5004Section(id),path:praxis5004Path(id),terms:title
}));

function praxis5004Outline(sections, includeLessons) {
  return sections.map(section => `<section class="panel subsection"><h2><a href="#${praxis5004Route}/${section.id}">${html(section.title)}</a></h2>
    <p>${section.weight}% of the subtest · approximately ${section.count} questions</p><p>${html(section.summary)}</p>
    <ul class="refs">${praxis5004TopicCatalog.filter(topic=>topic.section===section).map(topic=>`<li><a href="#${topic.path}">${html(topic.id+" · "+topic.title)}</a>
      ${includeLessons ? `<ol class="math-skill-list">${praxis5004LessonCatalog.filter(item=>praxis5004TopicId(item.id)===topic.id).map(item=>`<li><a href="#${item.path}">${html(item.id+" · "+item.title)}</a></li>`).join("")}</ol>` : ""}
    </li>`).join("")}</ul></section>`).join("");
}

function praxis5004PageContent(category, topic, id) {
  const base = praxis5004Route;
  if (category === "maps-timelines" && !topic) {
    document.title = "Maps and Timelines | Praxis 5004";
    return praxis5004AtlasIndex();
  }
  if (["diagnostic","full-exam"].includes(category)) return readingAssessmentPage(praxis5004Exam+"-"+category,topic);
  if (!category || category === "topics") return `<article>
    <a class="breadcrumb" href="#${category ? base : "tennessee/elementary-education"}">${category ? "Praxis 5004 Study Guide" : "Elementary Education K–5"}</a>
    ${intro(category ? "Praxis 5004 Study Topics" : "Praxis 5004 · Social Studies",
      "Study 89 skills across U.S. history and civics, geography and culture, and world history and economics. The subtest uses 60 selected-response questions in 60 minutes.")}
    ${category ? literacySearchControls(praxis5004Exam) : elementaryStudyDashboard(praxis5004Exam,praxis5004Sections,base)}
    <div class="actions">${button("Maps and Timelines",base+"/maps-timelines")}</div>
    <div data-literacy-topic-outline>${praxis5004Outline(praxis5004Sections,Boolean(category))}</div>
    <section class="panel subsection"><h2>Official Preparation and Registration</h2><div class="actions">
      ${literacyProviderLink(praxis5004Exam,"details")} ${literacyProviderLink(praxis5004Exam,"preparation")}
      ${link(praxis5004Resources,"ETS Supplementary Study Resources (PDF)")}
      ${button("Which Exam Should I Take?","tennessee/elementary-education/exam-choice")}
    </div></section></article>`;
  const section = praxis5004Sections.find(candidate=>candidate.id===category);
  if (!section) return notFound();
  if (!topic) return `<article class="narrow"><a class="breadcrumb" href="#${base}/topics">Praxis 5004 Study Topics</a>
    ${intro(section.title,section.summary)}${praxis5004Outline([section],true)}
    ${button("Practice This Category",base+"/practice/"+category,true)}</article>`;
  const cluster = praxis5004TopicCatalog.find(candidate=>candidate.id===topic && candidate.section===section);
  if (!cluster) return notFound();
  const lessons = praxis5004LessonCatalog.filter(item=>praxis5004TopicId(item.id)===topic);
  if (!id) return `<article class="narrow"><a class="breadcrumb" href="#${base}/${category}">${html(section.title)}</a>
    ${intro(cluster.title,"Praxis 5004 · "+topic)}
    <ol class="math-skill-list">${lessons.map(item=>`<li><a href="#${item.path}">${html(item.id+" · "+item.title)}</a></li>`).join("")}</ol>
    ${praxis5004Exhibit(topic)}${button("Practice This Topic",base+"/practice/"+topic,true)}</article>`;
  const lesson = praxis5004Lessons.get(id);
  if (!lesson || praxis5004TopicId(id)!==topic) return notFound();
  rememberLiteracyTopic(praxis5004Exam,id,category);
  const index = praxis5004LessonCatalog.findIndex(item=>item.id===id);
  const previous = praxis5004LessonCatalog[index-1], next = praxis5004LessonCatalog[index+1];
  return `<article class="narrow"><a class="breadcrumb" href="#${cluster.path}">${html(cluster.title)}</a>
    ${intro(lesson.title,"Praxis 5004 · "+id)}
    <section class="lesson subsection"><h2>What You Need to Learn</h2><p>${html(lesson.concept)}</p>
      <h2>Distinguish the Evidence</h2>${depthTable(["Concepts and Examples",["Concept","How to Recognize It"],lesson.cards])}
      <h2>Worked Example</h2><p>${html(lesson.worked)}</p>
    </section>
    ${praxis5004Exhibit(id)}
    <section class="lesson subsection"><h2>Try It</h2><p>${html(lesson.tryIt)}</p>
      <details class="literacy-reveal"><summary>Check Your Reasoning</summary><p>${html(lesson.answer)}</p></details></section>
    ${literacyTopicControls(praxis5004Exam,id)}
    ${readingTopicQuiz(praxis5004Exam,id)}
    <div class="actions">${previous ? button("Previous Skill · "+previous.title,previous.path) : ""}
      ${button("Back to Topic",cluster.path)}
      ${next ? button("Next Skill · "+next.title,next.path,true) : button("Open My Study Plan",base+"/progress",true)}
    </div></article>`;
}

function praxis5004FullSummary(report) {
  const results = readingAssessmentItemResults("praxis-5004-full-exam",report);
  return praxis5004TopicCatalog.map(topic => {
    const items = results.filter(item=>item.topic===topic.id);
    const answered = items.filter(item=>item.selected != null);
    return {id:topic.id,total:items.length,answered:answered.length,correct:answered.filter(item=>item.right).length,
      focus:[...new Set(answered.filter(item=>!item.right).map(item=>item.path))]};
  });
}

function praxis5004FullPlan(summary) {
  if (!diagnosticSignedIn()) return "";
  const latest = summary ?? elementaryDashboardProgress(praxis5004Exam).fullFocus;
  if (!latest) return "";
  const priorities = latest.filter(topic=>topic.answered).sort((a,b)=>a.correct/a.answered-b.correct/b.answered);
  return `<section class="panel subsection"><h2>Full-Length Follow-Up</h2>
    <p>Revisit lessons linked to missed items. Use a fresh practice set when a topic has only a few observations.</p>
    ${priorities.length ? `<ul class="refs">${priorities.map(row=>`<li>${diagnosticStudyLink(praxis5004Path(row.id),praxis5004Topics[row.id])} · ${row.correct} of ${row.answered} answered correct
      ${row.answered<row.total ? ` · ${row.total-row.answered} skipped` : ""}
      ${row.focus.length ? `<ul>${row.focus.map(path=>`<li>${diagnosticStudyLink(path,praxis5004Lessons.get(path.split("/").at(-1)).title)}</li>`).join("")}</ul>` : ""}
    </li>`).join("")}</ul>` : "<p>Answer more questions to build follow-up priorities.</p>"}
    </section>`;
}

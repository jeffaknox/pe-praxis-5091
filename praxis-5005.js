"use strict";

const praxis5005Exam = "praxis-5005";
const praxis5005Route = "tennessee/elementary-education/" + praxis5005Exam;
const praxis5005Details = "https://praxis.ets.org/test/elementary-education-science-subtest-5005.html";
const praxis5005Companion = "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5001.pdf#page=23";
const praxis5005Sections = [
  {id:"earth-science",number:"I",title:"Earth Science",weight:33,count:18,summary:"Use observations and models to explain Earth’s structure, changing surface, weather, history, and place in space."},
  {id:"life-science",number:"II",title:"Life Science",weight:33,count:18,summary:"Connect cells, heredity, evolution, behavior, ecosystems, and health to the evidence that supports them."},
  {id:"physical-science",number:"III",title:"Physical Science",weight:33,count:19,summary:"Predict and explain what happens to matter, motion, energy, light, sound, circuits, and magnets."}
];

const praxis5005Topics = {
  "I.A":"Structure of the Earth System","I.B":"Processes of the Earth System","I.C":"Earth History",
  "I.D":"Earth and the Universe","I.E":"Earth Patterns and Cycles","I.F":"Earth Science as a Human Endeavor",
  "I.G":"Earth Science Inquiry","I.H":"Earth Science Resources and Research","I.I":"Unifying Processes in Earth Science",
  "II.A":"Structure and Function of Living Systems","II.B":"Reproduction and Heredity","II.C":"Change Over Time",
  "II.D":"Regulation and Behavior","II.E":"Unity, Diversity, and Classification","II.F":"Interdependence of Organisms",
  "II.G":"Personal Health","II.H":"Life Science as a Human Endeavor","II.I":"Life Science Inquiry",
  "II.J":"Life Science Resources and Research","II.K":"Unifying Processes in Life Science",
  "III.A":"Structure and Properties of Matter","III.B":"Forces and Motion","III.C":"Energy",
  "III.D":"Interactions of Energy and Matter","III.E":"Physical Science as a Human Endeavor","III.F":"Physical Science Inquiry",
  "III.G":"Physical Science Resources and Research","III.H":"Unifying Processes in Physical Science"
};

const praxis5005Guide = {route:praxis5005Route,title:"Praxis 5005 Study Guide",sections:praxis5005Sections,
  storagePrefix:"praxis-5005-assessment-v1-",timedExamRoute:"full-exam",resultsHeading:"Practice Results by Content Category"};

function praxis5005TopicId(id) { return id.split(".").slice(0,2).join("."); }
function praxis5005Section(id) { return praxis5005Sections.find(section => section.number === id.split(".")[0]); }
function praxis5005Path(id) {
  const topic = praxis5005TopicId(id);
  return praxis5005Route + "/" + praxis5005Section(id).id + "/" + topic + (topic === id ? "" : "/skill/" + id);
}

const praxis5005Lessons = new Map([praxis5005EarthRows,praxis5005LifeRows,praxis5005PhysicalRows]
  .flatMap(block=>block.trim().split("\n")).map(line=>{
    const [id,title,concept,worked,task,...cards] = line.split("|");
    const [tryIt,answer] = task.split("~");
    return [id,{id,title,concept,worked,tryIt,answer,cards:cards.map(card=>card.split("~"))}];
  }).sort(([left],[right])=>left.localeCompare(right,"en",{numeric:true})));
const praxis5005LessonCatalog = [...praxis5005Lessons.values()].map(({id,title,concept,cards})=>({
  id,title,section:praxis5005Section(id),path:praxis5005Path(id),terms:concept+" "+cards.flat().join(" ")
}));
const praxis5005TopicCatalog = Object.entries(praxis5005Topics).map(([id,title])=>({
  id,title,section:praxis5005Section(id),path:praxis5005Path(id),terms:title
}));

function praxis5005LessonList(lessons) {
  return '<ol class="math-skill-list">'+lessons.map(item=>'<li><a href="#'+item.path+'">'+html(item.id+" · "+item.title)+'</a></li>').join("")+'</ol>';
}

function praxis5005Outline(sections, includeLessons) {
  return sections.map(section=>'<section class="panel subsection"><h2><a href="#'+praxis5005Route+"/"+section.id+'">'+html(section.title)+'</a></h2>'+
    '<p>'+html(section.summary)+'</p><ul class="refs">'+praxis5005TopicCatalog.filter(topic=>topic.section===section).map(topic=>
      '<li><a href="#'+topic.path+'">'+html(topic.id+" · "+topic.title)+'</a>'+
      (includeLessons ? praxis5005LessonList(praxis5005LessonCatalog.filter(lesson=>praxis5005TopicId(lesson.id)===topic.id)) : "")+'</li>').join("")+
    '</ul></section>').join("");
}

function praxis5005ResourceList(id) {
  const resources = praxis5005Resources[id];
  return resources ? '<h2>Supplemental Study Resources</h2><ul class="refs">'+resources.map(([label,url])=>'<li>'+link(url,label)+'</li>').join("")+'</ul>' : "";
}

function praxis5005PageContent(category, topic, id, activity) {
  const base = praxis5005Route;
  if (category === "study-resources" && !topic) return `<article class="narrow">
    <a class="breadcrumb" href="#${base}">Praxis 5005 Study Guide</a>
    ${intro("Praxis 5005 Study Resources","Find Khan Academy resources listed by ETS and additional videos and visual labs on the lessons where you can use them.")}
    ${praxis5005Sections.map(section=>`<section class="panel subsection"><h2>${html(section.title)}</h2>
      ${praxis5005LessonList(praxis5005LessonCatalog.filter(lesson=>lesson.section===section && (praxis5005Resources[lesson.id] || praxis5005NewMedia[lesson.id])))}</section>`).join("")}
    </article>`;
  if (["diagnostic","full-exam"].includes(category)) return readingAssessmentPage(praxis5005Exam+"-"+category,topic);
  if (!category || category === "topics") return `<article>
    <a class="breadcrumb" href="#${category ? base : "tennessee/elementary-education"}">${category ? "Praxis 5005 Study Guide" : "Elementary Education K–5"}</a>
    ${intro(category ? "Praxis 5005 Study Topics" : "Praxis 5005 · Science",
      "Work through 120 skills in Earth, life, and physical science. The ETS Study Companion specifies 55 selected-response questions in 60 minutes and an on-screen scientific calculator.")}
    ${category ? literacySearchControls(praxis5005Exam) : elementaryStudyDashboard(praxis5005Exam,praxis5005Sections,base)}
    <div class="actions">${button("Study Resources",base+"/study-resources")}</div>
    <div data-literacy-topic-outline>${praxis5005Outline(praxis5005Sections,Boolean(category))}</div>
    <section class="panel subsection"><h2>Official Preparation and Registration</h2><div class="actions">
      ${literacyProviderLink(praxis5005Exam,"details")} ${literacyProviderLink(praxis5005Exam,"preparation")}
      ${button("Which Exam Should I Take?","tennessee/elementary-education/exam-choice")}
    </div></section></article>`;
  const section = praxis5005Sections.find(candidate=>candidate.id===category);
  if (!section) return notFound();
  if (!topic) return `<article class="narrow"><a class="breadcrumb" href="#${base}/topics">Praxis 5005 Study Topics</a>
    ${intro(section.title,section.summary)}${praxis5005Outline([section],true)}
    ${button("Practice This Category",base+"/practice/"+category,true)}</article>`;
  const cluster = praxis5005TopicCatalog.find(candidate=>candidate.id===topic && candidate.section===section);
  if (!cluster) return notFound();
  if (!id) {
    const position = praxis5005TopicCatalog.indexOf(cluster);
    return `<article class="narrow"><a class="breadcrumb" href="#${base}/${category}">${html(section.title)}</a>
      ${intro(cluster.title,"Praxis 5005 · "+topic)}
      ${praxis5005LessonList(praxis5005LessonCatalog.filter(item=>praxis5005TopicId(item.id)===topic))}
      ${button("Practice This Topic",base+"/practice/"+topic,true)}
      ${studyTopicNavigation(praxis5005TopicCatalog[position - 1], praxis5005TopicCatalog[position + 1], {
        back: {title: "Back to Content Category", path: base + "/" + category},
        finish: {title: "All Study Topics", path: base + "/topics"}
      })}</article>`;
  }
  const lesson = praxis5005Lessons.get(id);
  if (!lesson || praxis5005TopicId(id)!==topic) return notFound();
  if (activity) return activity === "visual-lab" && Object.hasOwn(praxis5005MediaLabs,id) ? praxis5005MediaLab(id) : notFound();
  rememberLiteracyTopic(praxis5005Exam,id,category);
  const index = praxis5005LessonCatalog.findIndex(item=>item.id===id);
  const previous = praxis5005LessonCatalog[index-1], next = praxis5005LessonCatalog[index+1];
  const visual = praxis5005Exhibits[id];
  const motion = id === "III.B.1";
  const depthVisual = praxis5005DepthVisuals[id];
  return `<article class="narrow"><a class="breadcrumb" href="#${cluster.path}">${html(cluster.title)}</a>
    ${intro(lesson.title,"Praxis 5005 · "+id)}
    <section class="lesson subsection"><h2>What You Need to Learn</h2><p>${html(motion ?
      "Describe a trip from a chosen observer’s point of view. Use a route sketch or data table to calculate distance, displacement, average speed, and average velocity. Explain how the measurements can differ when the observer moves." : lesson.concept)}</p>
    </section>
    ${id === "I.A.4" ? praxis5005TeachAuroras() : praxis5005TeachFoundations(id)}
    ${praxis5005FoundationSupport(id)}
    ${motion ? praxis5005TeachMotion() : `<section class="lesson subsection">
      ${praxis5005DepthInstruction(id)}
      <details class="literacy-reveal"><summary>Review the Key Ideas</summary>
        ${depthTable(["Key Ideas",["Concept","How to Recognize It"],lesson.cards])}
      </details>
    </section>`}
    ${depthVisual ? depthVisual() : ""}
    ${visual ? visual() : ""}
    ${motion ? "" : praxis5005DepthCheck(id)}
    <section class="lesson subsection"><h2>Try It</h2><p>${html(motion ?
      "A robot starts at +4 m, travels to −5 m, waits, then finishes at −2 m. The entire trip takes 8 s. Using east as positive, sketch its path and find its distance, displacement, average speed, and average velocity." : lesson.tryIt)}</p>
      <details class="literacy-reveal"><summary>Check Your Reasoning</summary><p>${html(motion ?
        "Distance is 9 + 3 = 12 m. Displacement is −2 − 4 = −6 m, or 6 m west. Average speed is 12 ÷ 8 = 1.5 m/s. Average velocity is −6 ÷ 8 = −0.75 m/s, or 0.75 m/s west. The robot finished west of its start even though the last leg ran east." : lesson.answer)}</p></details>
      ${praxis5005ResourceList(id)}
    </section>
    ${literacyTopicControls(praxis5005Exam,id)}
    ${readingTopicQuiz(praxis5005Exam,id)}
    ${studyTopicNavigation(previous, next, {
      back: {title: "Back to Topic", path: cluster.path},
      finish: {title: "Open My Study Plan", path: base + "/progress"}
    })}</article>`;
}

function praxis5005FullSummary(report) {
  const results = readingAssessmentItemResults("praxis-5005-full-exam",report);
  return praxis5005Sections.map(section=>{
    const items = results.filter(item=>item.section===section.id);
    const answered = items.filter(item=>item.selected != null);
    return {title:section.title,total:items.length,answered:answered.length,correct:answered.filter(item=>item.right).length,
      paths:[...new Set(answered.filter(item=>!item.right).map(item=>item.path))]};
  });
}

function praxis5005FullPlan(summary) {
  const latest = summary ?? elementaryDashboardProgress(praxis5005Exam).fullFocus;
  if (!latest || (!summary && !diagnosticSignedIn())) return "";
  return `<section class="panel subsection"><h2>Full-Length Follow-Up</h2>
    ${depthTable(["Results by Content Category",["Category","Correct","Incorrect","Unanswered"],latest.map(row=>[row.title,String(row.correct),String(row.answered-row.correct),String(row.total-row.answered)])])}
    </section>` + (!summary && Array.isArray(elementaryDashboardProgress(praxis5005Exam).fullStudy)
      ? praxis5005PersonalStudyGuide(elementaryDashboardProgress(praxis5005Exam).fullStudy)
      : !summary ? `<ul class="refs">${latest.flatMap(row=>row.paths).map(path=>`<li>${diagnosticStudyLink(path,praxis5005Lessons.get(path.split("/").at(-1)).title)}</li>`).join("")}</ul>` : "");
}

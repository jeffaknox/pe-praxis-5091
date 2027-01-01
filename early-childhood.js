"use strict";

const earlyChildhoodRoute = "tennessee/integrated-early-childhood";
const earlyChildhoodPolicy = "https://www.tn.gov/content/dam/tn/stateboardofeducation/documents/2026-sbe-meetings/february-27,-2026-sbe-meeting/02-27-26%20VI%20E%20Professional%20Assessments%20for%20TN%20Educators%20Policy%205.105%20Attachment.pdf#page=11";
const earlyChildhoodExams = {
  "praxis-5025": {
    title:"Early Childhood Education", code:"5025", provider:"ETS", name:"Praxis 5025", score:156,
    details:"https://praxis.ets.org/test/early-childhood-education-5025.html",
    prep:"https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/dwfc7c590f/pdfs/5025.pdf",
    format:"120 selected-response questions in 120 minutes. ETS does not permit a calculator.",
    domains:[
      ["Language and Literacy","30%","Oral language, print and sounds, word reading, fluency, comprehension, and writing.","language-literacy"],
      ["Mathematics","25%","Counting, operations, algebraic reasoning, geometry, measurement, and data.","mathematics"],
      ["Social Studies","14%","History, geography, economics, and civic life in contexts young children can investigate.","social-studies"],
      ["Science","14%","Investigation and evidence in life, physical, and Earth and space science.","science"],
      ["Health, Physical Education, and the Arts","17%","Movement, health concepts, and the tools and elements of the visual and performing arts.","health-physical-education-and-arts"]
    ]
  },
  "nes-109": {
    title:"Early Childhood Education Subtest II", code:"109", provider:"Pearson", name:"NES 109", score:220,
    details:"https://www.nestest.com/test/109", prep:"https://www.nestest.com/prepare/109",
    framework:"https://www.nestest.com/static/docs/NES_Framework_109.pdf",
    format:"80 multiple-choice questions in 120 minutes of testing time.",
    domains:[
      ["Assessment, Language, and Literacy","57%","Authentic assessment, oral language and emergent literacy, reading instruction, and written expression. Competencies 0001–0004."],
      ["Mathematics, Social Studies, Science, Physical Education, and the Arts","43%","Early numeracy, inquiry in social studies and science, wellness and movement, and the creative arts. Competencies 0005–0007."]
    ]
  },
  "praxis-5692": {
    title:"Special Education: Early Childhood/Early Intervention", code:"5692", provider:"ETS", name:"Praxis 5692", score:159,
    details:"https://praxis.ets.org/test/special-education-early-childhoodearly-intervention-5692.html",
    prep:"https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5692.pdf",
    format:"120 selected-response questions in 120 minutes.",
    domains:[
      ["Child Development and Early Learning","21%","Developmental domains, factors that influence learning, and implications of developmental theories."],
      ["Curriculum, Planning, and Instruction","25%","Accessible environments, individualized goals, intentional instruction, communication, play, and interventions."],
      ["Assessment","20%","Purposes and tools, bias and access, assessment for intervention, and evidence of progress."],
      ["Partnering and Collaborating","18%","Family-centered collaboration, strengths and priorities, transitions, and interdisciplinary teaming."],
      ["Legal and Ethical Practice and Professionalism","16%","Legal foundations and safeguards, ethical decisions, inclusive services, and reflective practice."]
    ]
  }
};

const earlyChildhoodLessonRoute = lesson => earlyChildhoodRoute + "/" + lesson.exam + "/" + lesson.category + "/" + lesson.id;

function earlyChildhoodSources(exam) {
  const links = [[exam.prep,"Preparation Materials"],[exam.details,"Test Details and Registration"]];
  if (exam.framework) links.push([exam.framework,"Official Test Framework"]);
  return '<ul class="refs">' + links.map(([url,label]) =>
    '<li>' + resourceLink(url,html(label + " · " + exam.provider),exam.provider) + '</li>').join("") + '</ul>';
}

function earlyChildhoodExamCard(key) {
  const exam = earlyChildhoodExams[key];
  return `<article class="card elementary-option">
    <h3>${html(exam.code + " · " + exam.title + " Study Guide")}</h3>
    <p>${html(exam.name)} · Tennessee qualifying score ${exam.score}</p>
    ${button("Open " + exam.name + " Study Guide",earlyChildhoodRoute + "/" + key,true)}
    ${earlyChildhoodSources(exam)}
  </article>`;
}

function earlyChildhoodLiteracyCard(exam,name,title,score,guide) {
  return `<article class="card elementary-option">
    <h3>${html(title)}</h3><p>${html(name)} · Tennessee qualifying score ${score}</p>
    ${button("Open " + name + " Study Guide",guide,true)}
    ${literacyProviderLink(exam,"preparation")}${literacyProviderLink(exam,"details")}
  </article>`;
}

function earlyChildhoodEndorsement() {
  return `
    <a class="breadcrumb" href="#tennessee">Tennessee Endorsements</a>
    <header class="hero elementary-hero" aria-labelledby="early-childhood-title">
      <div class="hero-copy">
        <span class="kicker">Tennessee · Endorsement 2001</span>
        <h1 id="early-childhood-title">Integrated Early Childhood <span class="grade-range">PK–3</span></h1>
        <p>Prepare for three requirements covering early childhood education, early childhood special education, and literacy.</p>
        <div class="actions">${button("Compare Exam Options",earlyChildhoodRoute + "/exam-choice",true)}</div>
      </div>
      <div class="elementary-hero-image"><img src="./elementary-classroom.jpg" width="1200" height="900" alt="A teacher sharing a picture book with three children"></div>
    </header>
    <section class="elementary-requirement" aria-labelledby="early-content-title">
      <div class="heading"><h2 id="early-content-title">1. Choose an Early Childhood Education Exam</h2><p>Pass either Praxis 5025 or NES 109.</p></div>
      <div class="grid">${earlyChildhoodExamCard("praxis-5025")}${earlyChildhoodExamCard("nes-109")}</div>
    </section>
    <section class="elementary-requirement" aria-labelledby="early-special-title">
      <div class="heading"><h2 id="early-special-title">2. Complete Early Childhood Special Education</h2><p>Carson-Newman’s 2026–27 roadmap specifies Praxis 5692.</p></div>
      <div class="grid">${earlyChildhoodExamCard("praxis-5692")}</div>
    </section>
    <section class="elementary-requirement" aria-labelledby="early-literacy-title">
      <div class="heading"><h2 id="early-literacy-title">3. Choose a Literacy Exam</h2><p>Both options have a study guide, diagnostic, and timed practice exam.</p></div>
      <div class="grid">
        ${earlyChildhoodLiteracyCard("praxis-5205","Praxis 5205","5205 · Teaching Reading: Elementary Study Guide",159,praxisReadingRoute)}
        ${earlyChildhoodLiteracyCard("nes-890","NES 890","890 · Foundations of Reading Study Guide",240,nesReadingRoute)}
      </div>
    </section>
    <section class="panel subsection"><h2>Teacher Licensure Exams Account</h2>
      <p>Sign in to sync lesson progress and completed quizzes across devices.</p>${button("Open Account","account")}
    </section>
    <p class="elementary-source muted">This pathway follows the Carson-Newman advising roadmap for October 6, 2026 through August 31, 2027. Confirm your exam selections with your advisor before registering.
      ${resourceLink(earlyChildhoodPolicy,"Tennessee Assessment Policy, Table 3 · Tennessee State Board of Education","Tennessee State Board of Education")}
    </p>`;
}

function earlyChildhoodExamChoice() {
  return `<div class="narrow"><a class="breadcrumb" href="#${earlyChildhoodRoute}">Integrated Early Childhood PK–3</a>
    ${intro("Compare Exam Options","Select an early childhood exam and a literacy exam. The Carson-Newman pathway also requires Praxis 5692.")}
    <section class="panel"><h2>Early Childhood Education</h2>
      <p>Praxis 5025 emphasizes subject knowledge applied in early childhood contexts. NES 109 also asks how you assess and teach young children, with more than half the score assigned to assessment, language, and literacy.</p>
      <div class="table-scroll"><table><caption>Early Childhood Test Formats and Qualifying Scores</caption>
      <thead><tr><th scope="col">Exam</th><th scope="col">Questions</th><th scope="col">Testing Time</th><th scope="col">Score</th></tr></thead>
      <tbody><tr><th scope="row"><a href="#${earlyChildhoodRoute}/praxis-5025">Praxis 5025</a></th><td>120</td><td>120 minutes</td><td>156</td></tr>
      <tr><th scope="row"><a href="#${earlyChildhoodRoute}/nes-109">NES 109</a></th><td>80</td><td>120 minutes</td><td>220</td></tr></tbody></table></div>
    </section>
    <section class="panel subsection"><h2>Special Education and Literacy</h2>
      <p>Study child development, assessment, family collaboration, inclusive teaching, and legal practice for Praxis 5692. Open either literacy guide to compare formats and written-response practice.</p>
      <div class="actions">${button("Praxis 5692 Study Guide",earlyChildhoodRoute + "/praxis-5692")}
        ${button("Praxis 5205 Study Guide",praxisReadingRoute)}${button("NES 890 Study Guide",nesReadingRoute)}</div>
    </section></div>`;
}

function praxis5025TopicOutline() {
  const exam = earlyChildhoodExams["praxis-5025"];
  return exam.domains.map(([title,weight,summary,category],index) => {
    const entries = praxis5025StudyTopics[category];
    const ready = new Map(earlyChildhoodLessons.filter(lesson=>lesson.exam==="praxis-5025" && lesson.category===category)
      .map(lesson=>[lesson.id,lesson]));
    const rows = entries.map(([code,name,id]) => {
      const lesson = ready.get(id);
      const destination = lesson ? '<a href="#'+earlyChildhoodLessonRoute(lesson)+'">'+html(name)+'</a>' : html(name);
      return '<li>'+destination+' <span class="muted">· '+html(code)+(lesson ? '' : ' · Planned')+'</span></li>';
    }).join("");
    return `<details class="literacy-reveal"${index===0 ? " open" : ""}>
      <summary>${html(title)} · ${html(weight)} of Exam</summary>
      <p>${html(summary)}</p><ul class="refs">${rows}</ul>
    </details>`;
  }).join("");
}

function praxis5025TopicsPage(section) {
  const topics = praxis5025Catalog.filter(topic => !section || topic.section === section);
  const title = section?.title || "Praxis 5025 Study Topics";
  const description = section ? section.summary + " About " + section.weight + "% of the ETS exam." :
    "Browse all " + topics.length + " lessons across the five content categories.";
  return `<a class="breadcrumb" href="#${praxis5025Route}">Praxis 5025 Study Guide</a>
    ${intro(title, description)}
    <section class="panel subsection"><h2>${section ? "Lessons" : "Exam Content"}</h2>
      ${section ? '<ol class="refs">' + topics.map(topic => '<li><a href="#' + topic.path + '">' + html(topic.title) +
        '</a><p>' + html(topic.terms) + '</p></li>').join("") + '</ol>' : praxis5025TopicOutline()}
      ${section ? button("Practice This Category", praxis5025Route + "/practice/" + section.id) : ""}
    </section>`;
}

function earlyChildhoodGuide(id) {
  const exam = earlyChildhoodExams[id];
  if (id === praxis5025Exam) return `<a class="breadcrumb" href="#${earlyChildhoodRoute}">Integrated Early Childhood PK–3</a>
    ${intro(exam.code + " · " + exam.title + " Study Guide", exam.format + " Tennessee qualifying score " + exam.score + ".")}
    ${elementaryStudyDashboard(praxis5025Exam, praxis5025Sections, praxis5025Route)}
    <section class="panel subsection"><h2>Exam Content</h2>${praxis5025TopicOutline()}</section>
    <section class="panel subsection"><h2>Preparation and Registration</h2>${earlyChildhoodSources(exam)}</section>`;
  if (id === "nes-109") return nes109Guide(exam);
  const available = earlyChildhoodLessons.filter(lesson=>lesson.exam===id);
  const topicCards = exam.domains.map(([title,weight,summary]) =>
    `<article class="card"><p class="kicker">${html(weight)} of Exam</p><h3>${html(title)}</h3><p>${html(summary)}</p></article>`).join("");
  return `<a class="breadcrumb" href="#${earlyChildhoodRoute}">Integrated Early Childhood PK–3</a>
    ${intro(exam.code + " · " + exam.title + " Study Guide",exam.format + " Tennessee qualifying score " + exam.score + ".")}
    <section class="panel subsection"><h2>Start Studying</h2><p>The lessons below are the first practice topics for this guide.</p><ul class="refs">
      ${available.map(lesson=>'<li><a href="#'+earlyChildhoodLessonRoute(lesson)+'">'+html(lesson.title)+'</a><p>'+html(lesson.target)+'</p></li>').join("")}
    </ul></section>
    <section class="panel subsection"><h2>Exam Content</h2>
      <div class="grid">${topicCards}</div>
    </section>
    <section class="panel subsection"><h2>Preparation and Registration</h2>${earlyChildhoodSources(exam)}</section>`;
}

const nes109Route = earlyChildhoodRoute + "/nes-109";

function nes109Lessons(code) {
  return earlyChildhoodLessons.filter(lesson => lesson.exam === "nes-109" && (!code || lesson.code === "Competency " + code));
}

function nes109CompetencyPage(code) {
  const [, title] = nes109Competencies.find(([number]) => number === code);
  const lessons = nes109Lessons(code);
  return `<div class="narrow"><a class="breadcrumb" href="#${nes109Route}">NES 109 Study Guide</a>
    ${intro(title, "NES 109 · Competency " + code)}
    <section class="panel subsection"><h2>Lessons</h2>
      <ol class="refs">${lessons.map(lesson => `<li><a href="#${earlyChildhoodLessonRoute(lesson)}">${html(lesson.title)}</a><p>${html(lesson.target)}</p></li>`).join("")}</ol>
    </section></div>`;
}

function nes109Guide(exam) {
  return `<a class="breadcrumb" href="#${earlyChildhoodRoute}">Integrated Early Childhood PK–3</a>
    ${intro("109 · Early Childhood Education Subtest II Study Guide", exam.format + " Tennessee qualifying score " + exam.score + ".")}
    <section class="panel subsection"><h2>Diagnostic and Study Plan</h2>
      <p>Start with the diagnostic to see which lessons to review. After studying, use the Fresh Checks to apply the same skills in new situations.</p>
      <div class="actions">${button("Open NES 109 Diagnostic", nes109Route + "/diagnostic", true)}
        ${button("My NES 109 Study Plan", nes109Route + "/progress")}</div>
    </section>
    <section class="panel subsection"><h2>Full-Length Practice Exam</h2>
      <p>Take the timed 80-question exam, review your answers, and practice the skills sampled lightly on this form.</p>
      <div class="actions">${button("Open NES 109 Full-Length Practice Exam", nes109Route + "/full-exam", true)}
        ${button("Exam Coverage and Targeted Sets", examCoverageRoute(nes109FullKey))}</div>
    </section>
    <section class="panel subsection"><h2>Exam Content</h2>
      <p>${button("View the Framework Coverage Map", nes109Route + "/coverage")}</p>
      ${exam.domains.map(([title, weight], index) => `<h3>${html(title)} · ${weight}</h3>
        <ul class="refs">${nes109Competencies.slice(index ? 4 : 0,index ? undefined : 4).map(([code, name]) => {
          const label = html(code + " · " + name);
          const count = nes109Lessons(code).length;
          return count
            ? `<li><a href="#${nes109Route}/competency-${code}">${label}</a> <span class="muted">· ${count} lessons</span></li>`
            : `<li>${label} <span class="muted">· Planned</span></li>`;
        }).join("")}</ul>`).join("")}
    </section>
    <section class="panel subsection"><h2>Preparation and Registration</h2>${earlyChildhoodSources(exam)}</section>`;
}

function earlyChildhoodSoundBoxes(boxes, showPrint) {
  return '<div class="early-sound-boxes" style="--sound-columns:'+boxes.length+'">' +
    boxes.map(([sound,spelling])=>'<div class="early-sound-cell"><span>'+html(sound)+'</span>'+
      (showPrint ? '' : '<i></i>')+'</div>').join("") +
    (showPrint ? boxes.map(([,spelling],index)=>spelling ?
      '<span class="early-sound-tile'+ (boxes[index+1]?.[1]==="" ? ' spans-two' : '') +'">'+html(spelling)+'</span>' :
      '').join("") : '') +
    '</div>';
}

function earlyChildhoodPrintPage(focus) {
  const tokens = ["We","plant","the","beans","and","then","","water","them","."];
  const draw = index => {
    const highlighted = index === focus || focus===4 && index===3;
    const classes = [highlighted ? "print-spotlight" : "",index===6 ? "print-space" : ""].filter(Boolean).join(" ");
    return '<span'+(classes ? ' class="'+classes+'"' : '')+'>'+html(tokens[index])+'</span>';
  };
  const lineOne = [0,1,2,3].map(draw).join(" ");
  const lineTwo = draw(4)+" "+draw(5)+draw(6)+draw(7)+" "+draw(8)+draw(9);
  return '<div class="early-print-page"><div>'+lineOne+'</div><div>'+lineTwo+'</div></div>';
}

function earlyChildhoodLabArt(lesson, choice, showPrint = false) {
  if (lesson.id === "phonological-awareness") return earlyChildhoodSoundBoxes(lesson.lab.choices[choice][2],showPrint);
  if (lesson.id === "counting-collections") {
    return '<div class="early-counters arrangement-' + choice + '">' + '<i></i>'.repeat(6) + '</div>';
  }
  const {type,choices} = lesson.lab;
  const visual = choices[choice][2];
  if (type === "cards") return nes114LabCards(visual);
  if (type === "tiles") return '<div class="early-sound-boxes" style="--sound-columns:'+visual.length+'">' +
    visual.map(tile=>'<span class="early-sound-tile">'+html(tile)+'</span>').join("") + '</div>';
  if (type === "print-page") return earlyChildhoodPrintPage(visual);
  const rows = [
    ["Eligible","Wait","Requests","Record Independent"],
    ["Eligible","Gesture","Requests","Record Prompted"],
    ["Opened Early","No Chance to Ask","Record Missed Opportunity"],
    ["Eligible","Wait and Agreed Cue","No Request","Record No Response"]
  ];
  return nes114LabPath(rows[choice]);
}

function earlyChildhoodLab(lesson) {
  const {lab,id} = lesson;
  return `<section class="panel subsection" data-early-childhood-lab="${id}"><h2>${html(lab.title)}</h2>
    <div class="nes114-lab-controls"><label>${html(lab.label)}<select data-early-childhood-choice>
      ${lab.choices.map(([label],index)=>'<option value="'+index+'">'+html(label)+'</option>').join("")}
    </select></label>
      ${id==="phonological-awareness" ? '<label>Representation<select data-early-childhood-print><option value="sounds">Sounds and counters</option><option value="print">Sounds and spelling</option></select></label>' : ""}
    </div>
    <div class="nes114-lab-graphic"${lesson.exam === "nes-109" && lab.type === "cards" ? "" : ' aria-hidden="true"'}>${earlyChildhoodLabArt(lesson,0)}</div>
    <p class="nes114-lab-result" role="status" aria-live="polite" aria-atomic="true">${html(lab.choices[0][1])}</p>
  </section>`;
}

function earlyChildhoodReadingExhibit(exhibit) {
  if (!exhibit) return "";
  const [title, paragraphs] = exhibit;
  return `<figure class="early-reading-exhibit"><figcaption>${html(title)}</figcaption>
    <blockquote>${paragraphs.map(copy=>'<p>'+html(copy)+'</p>').join("")}</blockquote>
    </figure>`;
}

function earlyChildhoodBarExhibit(exhibit) {
  if (!exhibit) return "";
  const [title, rows, maximum] = exhibit;
  return `<figure class="early-reading-exhibit early-data-exhibit">
    <figcaption>${html(title)}</figcaption>
    ${nes114LabBars(rows,maximum)}
    <p class="meta">Scale: 0 to ${html(maximum)}</p>
  </figure>`;
}

function earlyChildhoodTableExhibit(exhibit) {
  if (!exhibit) return "";
  const [caption, headers, rows] = exhibit;
  return '<div class="literacy-table-wrap early-reading-exhibit" tabindex="0" role="region" aria-label="' + html(caption) + '"><table class="literacy-table"><caption>' + html(caption) +
    '</caption><thead><tr>' + headers.map(label => '<th scope="col">' + html(label) + '</th>').join("") +
    '</tr></thead><tbody>' + rows.map(([label, ...cells]) => '<tr><th scope="row">' + html(label) + '</th>' +
      cells.map(cell => '<td>' + html(cell) + '</td>').join("") + '</tr>').join("") + '</tbody></table></div>';
}

function earlyChildhoodLessonPage(lesson) {
  const exam = earlyChildhoodExams[lesson.exam];
  const base = earlyChildhoodRoute + "/" + lesson.exam;
  const resources = lesson.resources || [lesson.resource];
  const available = earlyChildhoodLessons.filter(item=>item.exam===lesson.exam);
  const sequence = lesson.exam==="praxis-5025"
    ? Object.values(praxis5025StudyTopics).flat().map(([, ,id])=>available.find(item=>item.id===id)).filter(Boolean)
    : available;
  const index = sequence.indexOf(lesson);
  const navigation = item => item && {title:item.title,path:earlyChildhoodLessonRoute(item)};
  return `<div class="narrow">
    <a class="breadcrumb" href="#${base}">${html(exam.name + " Study Guide")}</a>
    ${lesson.exam === "nes-109" ? `<a class="breadcrumb" href="#${nes109Route}/competency-${lesson.code.slice(-4)}">${html(lesson.code)}</a>` : ""}
    ${intro(lesson.title,exam.name + " · " + lesson.code + (lesson.also ? " · Also supports " + lesson.also : ""))}
    <section class="panel"><h2>What You Need to Learn</h2><p>${html(lesson.target)}</p>
      ${lesson.sections.map(([heading,copy])=>'<h3>'+html(heading)+'</h3><p>'+html(copy)+'</p>').join("")}
      ${lesson.image ? `<figure class="early-reading-exhibit"><img src="./${html(lesson.image[0])}" alt="${html(lesson.image[1])}" loading="lazy"><figcaption>${html(lesson.image[2])}</figcaption></figure>` : ""}
      <h3>Worked Example</h3>${lesson.workedDiagram?.() || ""}${earlyChildhoodReadingExhibit(lesson.workedText)}${earlyChildhoodBarExhibit(lesson.workedVisual)}${earlyChildhoodTableExhibit(lesson.workedTable)}<p>${html(lesson.worked)}</p>
    </section>
    <section class="panel subsection"><h2>Recognize and Reteach</h2><p>${html(lesson.contrast)}</p></section>
    ${lesson.interactiveLab || lesson.mathLab ? nes114RenderLab(...(lesson.interactiveLab || lesson.mathLab)) : earlyChildhoodLab(lesson)}
    ${lesson.exam === praxis5025Exam ? praxis5025ExtraModels(lesson.id) : ""}
    <section class="panel subsection"><h2>Try It</h2>${earlyChildhoodReadingExhibit(lesson.taskText)}${earlyChildhoodBarExhibit(lesson.taskVisual)}<p>${html(lesson.task)}</p>
      <details class="literacy-reveal"><summary>Check Your Reasoning</summary><p>${html(lesson.solution)}</p></details>
    </section>
    <section class="panel subsection"><h2>Watch or Explore</h2>
      <ul class="refs">${resources.map(([url,title,publisher,task])=>'<li>'+resourceLink(url,html(title + " · " + publisher),publisher)+'<p>'+html(task)+'</p></li>').join("")}</ul>
      ${button("Content and Media Credits","credits")}
    </section>
    ${literacyTopicControls(lesson.exam,lesson.id)}
    ${readingTopicQuiz(lesson.exam,lesson.id)}
    ${studyTopicNavigation(navigation(sequence[index-1]),navigation(sequence[index+1]),{back:{path:base,title:"Back to " + exam.name + " Study Guide"}})}
  </div>`;
}

function earlyChildhoodPage(detail,category,id) {
  if (!detail) return earlyChildhoodEndorsement();
  if (detail === "exam-choice" && !category) return earlyChildhoodExamChoice();
  if (!category && Object.hasOwn(earlyChildhoodExams, detail)) return earlyChildhoodGuide(detail);
  if (detail === nes109Exam && category === "diagnostic") return readingAssessmentPage(nes109DiagnosticKey, id);
  if (detail === nes109Exam && category === "full-exam") return readingAssessmentPage(nes109FullKey, id);
  if (detail === nes109Exam && category === "practice") return literacyPracticeView(nes109Exam, id);
  if (detail === nes109Exam && category === "progress" && !id) return nes109StudyPlanPage();
  if (detail === "nes-109" && category === "coverage" && !id) return nes109CoveragePage();
  if (detail === "nes-109" && !id && category?.startsWith("competency-")) {
    const code = category.slice("competency-".length);
    return nes109Lessons(code).length ? nes109CompetencyPage(code) : notFound();
  }
  if (detail === praxis5025Exam) {
    if (category === "diagnostic") return readingAssessmentPage(praxis5025DiagnosticKey, id);
    if (category === "full-exam") return readingAssessmentPage(praxis5025FullKey, id);
    if (category === "topics" && !id) return praxis5025TopicsPage();
    const section = praxis5025Sections.find(entry => entry.id === category);
    if (section && !id) return praxis5025TopicsPage(section);
  }
  const lesson = earlyChildhoodLessons.find(item=>item.id===id && item.exam===detail && item.category===category);
  return lesson ? earlyChildhoodLessonPage(lesson) : notFound();
}

function earlyChildhoodTitle(detail,category,id) {
  if (detail === nes109Exam && category === "diagnostic") return id === "results" ? "NES 109 Diagnostic Results" : "NES 109 Diagnostic";
  if (detail === nes109Exam && category === "progress" && !id) return "NES 109 Study Plan";
  if (detail === nes109Exam && category === "full-exam") return id === "results" ? "NES 109 Full-Length Practice Exam Results" : "NES 109 Full-Length Practice Exam";
  if (detail === nes109Exam && category === "practice") return "NES 109 Practice and Missed-Question Review";
  if (detail === "nes-109" && category === "coverage" && !id) return "NES 109 Framework Coverage";
  if (detail === "nes-109" && !id && category?.startsWith("competency-")) {
    const code = category.slice("competency-".length);
    const competency = nes109Competencies.find(([number]) => number === code);
    if (competency && nes109Lessons(code).length) return competency[1] + " | NES 109";
  }
  if (detail === praxis5025Exam) {
    if (category === "diagnostic") return readingAssessments[praxis5025DiagnosticKey].title;
    if (category === "full-exam") return readingAssessments[praxis5025FullKey].title;
    if (category === "topics") return "Praxis 5025 Study Topics";
    const section = !id && praxis5025Sections.find(entry => entry.id === category);
    if (section) return section.title + " | Praxis 5025";
  }
  const lesson = earlyChildhoodLessons.find(item=>item.id===id && item.exam===detail && item.category===category);
  if (lesson) return lesson.title;
  if (Object.hasOwn(earlyChildhoodExams, detail)) {
    const exam = earlyChildhoodExams[detail];
    return exam.name + " " + exam.title + " Study Guide";
  }
  if (detail === "exam-choice") return "Compare Integrated Early Childhood Exams";
  return "Integrated Early Childhood PK–3";
}

document.addEventListener("change", ({target}) => {
  if (!target.matches("[data-early-childhood-choice], [data-early-childhood-print]")) return;
  const root = target.closest("[data-early-childhood-lab]");
  const lesson = earlyChildhoodLessons.find(item=>item.id===root.dataset.earlyChildhoodLab);
  const index = Number(root.querySelector("[data-early-childhood-choice]").value);
  const showPrint = root.querySelector("[data-early-childhood-print]")?.value === "print";
  const [, explanation, boxes] = lesson.lab.choices[index];
  const mapping = showPrint ? " Spelling from left to right: " + boxes.filter(([,spelling])=>spelling).map(([,spelling])=>spelling).join(", ") + "." : "";
  root.querySelector(".nes114-lab-graphic").innerHTML = earlyChildhoodLabArt(lesson,index,showPrint);
  root.querySelector(".nes114-lab-result").textContent = explanation + mapping;
});

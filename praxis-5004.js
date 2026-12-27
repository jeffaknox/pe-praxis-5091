"use strict";

const praxis5004Exam = "praxis-5004";
const praxis5004Route = "tennessee/elementary-education/" + praxis5004Exam;
const praxis5004Details = "https://praxis.ets.org/test/elementary-education-social-studies-subtest-5004.html";
const praxis5004Companion = "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5001.pdf#page=18";
const praxis5004Resources = "https://www.etsu.edu/coe/educator-preparation/residency/documents/study-resources-5004.pdf";
const praxis5004SupplementalLinks = {
  "I.A.2": [
    ["Motives for European Conquest", "https://www.khanacademy.org/humanities/us-history/precontact-and-early-colonial-era/old-and-new-worlds-collide/a/motivations-for-conquest-of-the-new-world"]
  ],
  "I.A.3": [
    ["Colonial America", "https://www.khanacademy.org/humanities/us-history/colonial-america"]
  ],
  "I.A.5": [
    ["Spanish Colonization", "https://www.khanacademy.org/humanities/us-history/precontact-and-early-colonial-era/spanish-colonization/v/spanish-colonization"]
  ],
  "I.B.1": [
    ["The Seven Years’ War", "https://www.khanacademy.org/humanities/us-history/road-to-revolution/the-american-revolution/v/the-seven-years-war-part-1"]
  ],
  "I.B.3": [
    ["The Articles of Confederation", "https://www.khanacademy.org/humanities/us-history/road-to-revolution/creating-a-nation/v/the-articles-of-confederation"]
  ],
  "I.C.5": [
    ["Herbert Hoover’s Presidency", "https://www.khanacademy.org/humanities/us-history/rise-to-world-power/great-depression/a/the-presidency-of-herbert-hoover"]
  ],
  "I.C.7": [
    ["The Economy of Slavery", "https://www.khanacademy.org/humanities/us-history/civil-war-era/sectional-tension-1850s/a/the-slave-economy"],
    ["Slavery and the Missouri Compromise", "https://www.khanacademy.org/humanities/us-history/civil-war-era/slavery-and-the-civil-war/v/slavery-and-missouri-compromise-in-early-1800s"]
  ],
  "I.C.8": [
    ["Reconstruction", "https://www.khanacademy.org/humanities/us-history/civil-war-era/reconstruction/v/the-reconstruction-amendments-overview-and-13th-amendment"]
  ],
  "I.C.9": [
    ["Life After Emancipation", "https://www.khanacademy.org/humanities/us-history/the-gilded-age/south-after-civil-war/a/life-after-slavery"]
  ],
  "I.C.10": [
    ["The Gilded Age", "https://www.khanacademy.org/humanities/us-history/the-gilded-age/gilded-age/v/the-gilded-age-part-1"]
  ],
  "I.C.11": [
    ["The California Gold Rush", "https://www.khanacademy.org/humanities/us-history/the-gilded-age/american-west/a/the-gold-rush"],
    ["The Homestead Act and the Exodusters", "https://www.khanacademy.org/humanities/ap-us-history/period-6/apush-westward-expansion-social-and-cultural-development-lesson/a/the-homestead-act-and-the-exodusters"]
  ],
  "I.C.12": [
    ["Woodrow Wilson’s Presidency", "https://www.khanacademy.org/humanities/us-history/rise-to-world-power/us-in-wwi/a/the-presidency-of-woodrow-wilson"],
    ["World War II", "https://www.khanacademy.org/humanities/us-history/rise-to-world-power/us-wwii/v/beginning-of-world-war-ii"]
  ],
  "I.C.13": [
    ["Franklin Roosevelt and the Great Depression", "https://www.khanacademy.org/humanities/ap-us-history/period-7/apush-the-new-deal-lesson/a/franklin-delano-roosevelt-as-president"]
  ],
  "I.D.5": [
    ["Industrial Change During the Gilded Age", "https://www.khanacademy.org/humanities/ap-us-history/period-6/apush-technological-innovation-lesson/v/the-gilded-age-part-1"]
  ],
  "I.E.3": [
    ["Comparison in the Period from 1844 to 1877", "https://www.khanacademy.org/humanities/ap-us-history/period-5/apush-comparison-in-the-period-from-1844-to-1877-lesson/v/big-takeaways-from-the-civil-war"],
    ["Continuity and change over time in the period from 1865 to 1898", "https://www.khanacademy.org/humanities/ap-us-history/period-6/apush-continuity-and-change-over-time-in-the-period-from-1865-to-1898-lesson/v/continuity-and-change-in-the-gilded-age"]
  ],
  "I.E.4": [
    ["Comparison in the period from 1890 to 1945", "https://www.khanacademy.org/humanities/ap-us-history/period-7/apush-comparison-in-the-period-from-1890-to-1945-lesson/v/shaping-american-national-identity-from-1890-to-1945"],
    ["Continuity and change over time in the period from 1945 to 1980", "https://www.khanacademy.org/humanities/ap-us-history/period-8/continuity-and-change-over-time-in-1945-to-1980/v/continuity-and-change-in-the-postwar-era"]
  ],
  "I.F.1": [
    ["Ideals of democracy", "https://www.khanacademy.org/humanities/ap-us-government-and-politics/foundations-of-american-democracy/ideals-of-democracy/v/thomas-hobbes-and-social-contract"]
  ],
  "I.F.2": [
    ["Separation of Powers and Checks and Balances", "https://www.khanacademy.org/humanities/us-government-and-civics/us-gov-foundations/us-gov-principles-of-american-government/v/separation-of-powers-and-checks-and-balances"]
  ],
  "I.F.4": [
    ["The relationship between the states and the federal government", "https://www.khanacademy.org/humanities/us-government-and-civics/us-gov-foundations/us-gov-relationship-between-the-states-and-the-federal-government/v/federalism-in-the-united-states"]
  ],
  "I.G.1": [
    ["Articles of Confederation", "https://www.khanacademy.org/humanities/ap-us-history/period-3/articles-of-confederation-ush-lesson/v/the-articles-of-confederation"],
    ["The Constitution", "https://www.khanacademy.org/humanities/ap-us-history/period-3/apush-constitution/v/the-us-constitution"],
    ["America’s Founding Documents", "https://www.archives.gov/founding-docs", "National Archives"]
  ],
  "I.G.3": [
    ["Federalist No. 10", "https://www.khanacademy.org/humanities/us-government-and-civics/us-gov-foundations/us-gov-government-power-and-individual-rights/v/federalist-papers-10-part-1"],
    ["The Constitutional Convention and Debates Over Ratification", "https://www.khanacademy.org/humanities/ap-us-history/period-3/apush-the-constitutional-convention-and-debates-over-ratification/v/the-constitutional-convention"]
  ],
  "I.G.4": [
    ["The Emancipation Proclamation", "https://www.khanacademy.org/humanities/ap-us-history/period-5/apush-government-policies-during-the-civil-war-lesson/a/the-emancipation-proclamation"]
  ],
  "I.H.3": [
    ["Voting rights and models of voter behavior", "https://www.khanacademy.org/humanities/us-government-and-civics/us-gov-political-participation/us-gov-voting-rights-and-models-of-voter-behavior/v/voting-rights"]
  ],
  "II.D.4": [
    ["Human migration", "https://www.khanacademy.org/humanities/ap-world-history/600-1450-regional-and-interregional-interactions/copy-of-human-migration/v/causes-and-effects-of-human-migration"]
  ],
  "III.A.1": [
    ["Ancient Egypt", "https://www.khanacademy.org/humanities/ap-world-history/ap-world-history-beginnings/ap-ancient-egypt-hittites/v/overview-of-ancient-egypt"]
  ],
  "III.A.2": [
    ["Classical Greece", "https://www.khanacademy.org/humanities/ap-world-history/ap-ancient-medieval/ap-classical-greece/v/overview-of-ancient-greece"]
  ],
  "III.A.3": [
    ["The rise and fall of Rome", "https://www.khanacademy.org/humanities/ap-world-history/ap-ancient-medieval/rise-of-rome/v/overview-of-the-roman-empire"]
  ],
  "III.A.5": [
    ["Ancient Mesopotamia", "https://www.khanacademy.org/humanities/ap-world-history/ap-world-history-beginnings/ap-ancient-mesopotamia/v/ancient-mesopotamia"]
  ],
  "III.A.6": [
    ["Shang China", "https://www.khanacademy.org/humanities/ap-world-history/ap-world-history-beginnings/ap-shang-dynasty-china/v/shang-dynasty-in-ancient-china"],
    ["Ancient and Imperial China", "https://www.khanacademy.org/humanities/ap-world-history/ap-ancient-medieval/ap-zhou-qin-han-china/v/zhou-qin-and-han-dynasties"]
  ],
  "III.A.7": [
    ["Reading the Standard of Ur", "https://www.khanacademy.org/humanities/ap-world-history/ap-world-history-beginnings/supplemental-materials/v/standard-of-ur-c-2600-2400-b-c-e"]
  ],
  "III.B.4": [
    ["Western and Eastern fronts of WWI", "https://www.khanacademy.org/humanities/world-history/euro-hist/world-war-i-fighting/v/schlieffen-plan-and-the-first-battle-of-the-marne"],
    ["Other fronts of WWI", "https://www.khanacademy.org/humanities/world-history/euro-hist/other-fronts-ww1/v/serbian-and-macedonian-fronts"],
    ["Overview of WWII", "https://www.khanacademy.org/humanities/world-history/euro-hist/wo/v/beginning-of-world-war-ii"]
  ],
  "III.B.5": [
    ["An Introduction to Communism", "https://www.khanacademy.org/humanities/world-history/euro-hist/cold-war/v/communism"]
  ],
  "III.D.1": [
    ["Scarcity and Economic Choices", "https://www.khanacademy.org/economics-finance-domain/macroeconomics/macro-basic-economics-concepts/macro-scarcity/v/introduction-to-economics"]
  ],
  "III.D.3": [
    ["Demand", "https://www.khanacademy.org/economics-finance-domain/macroeconomics/macro-basic-economics-concepts/macro-demand/v/law-of-demand"],
    ["Supply", "https://www.khanacademy.org/economics-finance-domain/macroeconomics/macro-basic-economics-concepts/macro-supply/v/law-of-supply"],
    ["Markets", "https://www.khanacademy.org/economics-finance-domain/macroeconomics/macro-basic-economics-concepts/macro-market-equilibrium-disequilibrium-and-changes-in-equilibrium/v/market-equilibrium"]
  ],
  "III.D.6": [
    ["Opportunity cost and the production possibilities curve", "https://www.khanacademy.org/economics-finance-domain/macroeconomics/macro-basic-economics-concepts/macro-opportunity-cost-and-the-production-possibilities-curve/v/production-possibilities-frontier"]
  ],
  "III.E.3": [
    ["The business cycle", "https://www.khanacademy.org/economics-finance-domain/macroeconomics/macro-economic-indicators-and-the-business-cycle/macro-business-cycles/v/the-business-cycle?modal=1"]
  ],
  "III.E.4": [
    ["Natural, cyclical, structural, and frictional unemployment rates", "https://www.khanacademy.org/economics-finance-domain/macroeconomics/macro-economic-indicators-and-the-business-cycle/macro-unemployment/v/natural-cyclical-structural-and-frictional-unemployment-rates-khan-academy?modal=1"]
  ],
  "III.F.3": [
    ["Long-run consequences of stabilization policies", "https://www.khanacademy.org/economics-finance-domain/macroeconomics/macro-long-run-consequences-of-stabilization-policies"]
  ],
  "III.F.4": [
    ["Open economy: open trade and finance", "https://www.khanacademy.org/economics-finance-domain/macroeconomics/forex-trade-topic"]
  ]
};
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

function praxis5004ResourceList(resources) {
  return `<ul class="refs">${resources.map(([title,url,publisher = "Khan Academy"]) =>
    `<li>${link(url,title+" · "+publisher)}</li>`).join("")}</ul>`;
}

function praxis5004ResourceIndex() {
  return `<article class="narrow">
    <a class="breadcrumb" href="#${praxis5004Route}">Praxis 5004 Study Guide</a>
    ${intro("Praxis 5004 Study Resources","Find the resources from the ETS study guide and additional videos and primary-source labs on the individual lessons where they apply.")}
    <p>${link(praxis5004Resources,"Study Resources PDF · ETS")}</p>
    <p>The PDF’s primary-documents entry points to a video on the Gilded Age. The video appears under ${diagnosticStudyLink(praxis5004Path("I.D.5"),praxis5004Lessons.get("I.D.5").title)}. The National Archives resource appears under ${diagnosticStudyLink(praxis5004Path("I.G.1"),praxis5004Lessons.get("I.G.1").title)}.</p>
    ${praxis5004Sections.map(section=>`<section class="panel subsection"><h2>${html(section.title)}</h2>
      <ul class="refs">${praxis5004LessonCatalog.filter(lesson=>lesson.section===section && (praxis5004SupplementalLinks[lesson.id] || praxis5004NewMedia[lesson.id] || praxis5004FoundationImages[lesson.id])).map(lesson=>
        `<li><a href="#${lesson.path}">${html(lesson.title)}</a></li>`).join("")}</ul>
    </section>`).join("")}
  </article>`;
}

function praxis5004PageContent(category, topic, id, activity) {
  const base = praxis5004Route;
  if (category === "study-resources" && !topic) {
    document.title = "Study Resources | Praxis 5004";
    return praxis5004ResourceIndex();
  }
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
    <div class="actions">${button("Maps and Timelines",base+"/maps-timelines")} ${button("Study Resources",base+"/study-resources")}</div>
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
  if (!id) {
    const position = praxis5004TopicCatalog.indexOf(cluster);
    return `<article class="narrow"><a class="breadcrumb" href="#${base}/${category}">${html(section.title)}</a>
      ${intro(cluster.title,"Praxis 5004 · "+topic)}
      <ol class="math-skill-list">${lessons.map(item=>`<li><a href="#${item.path}">${html(item.id+" · "+item.title)}</a></li>`).join("")}</ol>
      ${praxis5004Exhibit(topic)}
      ${button("Practice This Topic",base+"/practice/"+topic,true)}
      ${studyTopicNavigation(praxis5004TopicCatalog[position - 1], praxis5004TopicCatalog[position + 1], {
        back: {title: "Back to Content Category", path: base + "/" + category},
        finish: {title: "All Study Topics", path: base + "/topics"}
      })}</article>`;
  }
  const lesson = praxis5004Lessons.get(id);
  if (!lesson || praxis5004TopicId(id)!==topic) return notFound();
  if (activity) return activity === "study-lab" && Object.hasOwn(praxis5004StudyLabs,id) ? praxis5004StudyLab(id) : notFound();
  const resources = praxis5004SupplementalLinks[id];
  rememberLiteracyTopic(praxis5004Exam,id,category);
  const index = praxis5004LessonCatalog.findIndex(item=>item.id===id);
  const previous = praxis5004LessonCatalog[index-1], next = praxis5004LessonCatalog[index+1];
  return `<article class="narrow"><a class="breadcrumb" href="#${cluster.path}">${html(cluster.title)}</a>
    ${intro(lesson.title,"Praxis 5004 · "+id)}
    <section class="lesson subsection"><h2>What You Need to Learn</h2><p>${html(lesson.concept)}</p></section>
    ${praxis5004TeachFoundations(id)}
    ${praxis5004FoundationSupport(id)}
    <section class="lesson subsection">
      <details class="literacy-reveal"><summary>Review the Concepts and Evidence</summary>
        ${depthTable(["Concepts and Examples",["Concept","How to Recognize It"],lesson.cards])}
      </details>
      <h2>Worked Example</h2><p>${html(lesson.worked)}</p>
      ${resources ? `<h2>Supplemental Study Resources</h2>${praxis5004ResourceList(resources)}` : ""}
    </section>
    ${praxis5004Exhibit(id)}
    <section class="lesson subsection"><h2>Try It</h2><p>${html(lesson.tryIt)}</p>
      <details class="literacy-reveal"><summary>Check Your Reasoning</summary><p>${html(lesson.answer)}</p></details></section>
    ${literacyTopicControls(praxis5004Exam,id)}
    ${readingTopicQuiz(praxis5004Exam,id)}
    ${studyTopicNavigation(previous, next, {
      back: {title: "Back to Topic", path: cluster.path},
      finish: {title: "Open My Study Plan", path: base + "/progress"}
    })}</article>`;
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

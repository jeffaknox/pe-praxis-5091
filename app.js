"use strict";

const { concepts, lessons, sources, videos, mock, assessmentSections, statistics, anatomyPractice } = window.PraxisCurriculum;
const videoCatalog = { ...videos, ...nesSharedStudy.videos };
const categories = [
  { id: 1, roman: "I", title: "Content Knowledge and Student Growth and Development", short: "Content & development", weight: 30, count: 36 },
  { id: 2, roman: "II", title: "Management, Motivation, and Communication", short: "Management & motivation", weight: 25, count: 30 },
  { id: 3, roman: "III", title: "Planning, Instruction, and Student Assessment", short: "Instruction & assessment", weight: 25, count: 30 },
  { id: 4, roman: "IV", title: "Collaboration, Reflection, and Technology", short: "Collaboration & technology", weight: 20, count: 24 },
];
const conceptGroups = {
  "1.A": "Core Concepts", "1.B": "Student Growth and Development",
  "2.A": "Management and Motivation", "2.B": "Communication",
  "3.A": "Planning and Instruction", "3.B": "Student Assessment",
  "4.A": "Collaboration", "4.B": "Reflection", "4.C": "Technology",
};
const topics = [...concepts, ...lessons];
const topicById = new Map(topics.map(topic => [topic.id, topic]));
const topicRoute = topic => (topic.group ? "concept/" : "lesson/") + topic.id;
const bank = topics.flatMap(lesson => lesson.questions.map((question, index) => ({
  ...question, key: lesson.id + ":" + (index + 1), lesson: lesson.id, category: lesson.category,
})));
const questionByKey = new Map(bank.map(question => [question.key, question]));
const reviewQuestions = topic => topic.reviewKeys.map(key => questionByKey.get(key));
const storageKey = "pe-praxis-5091-v1";
let storageEnabled = true;
let profileKey = storageKey;
// Keep legacy browser-wide literacy data in the guest profile. There is no owner ID on those records.
function elementaryLocalKey(legacyKey) {
  return profileKey === storageKey ? legacyKey : profileKey + ":elementary:" + legacyKey;
}
const sessionKey = storageKey + "-session";
const emptyProgress = () => ({ plan: {}, attempts: [], missed: [], seenPractice: [], nes: { lessons: {}, checkpointDraft: {} } });
function stored(key) {
  try { return JSON.parse(localStorage.getItem(key)); }
  catch { storageEnabled = false; return null; }
}
let saved = { ...emptyProgress(), ...stored(profileKey) };
const main = document.querySelector("main");
let quiz = stored(sessionKey);
let results = saved.lastAssessmentResult;
try { quiz ??= JSON.parse(sessionStorage.getItem(sessionKey)); } catch {}

const account = window.createPraxisAccount?.({
  readProgress: () => {
    // Include a local result saved by an older release when this account next syncs.
    if (profileKey !== storageKey) {
      const { report } = readReadingAssessmentState("diagnostic");
      if (report && report.completedAt === saved.diagnosticPlans?.["praxis-5205"]?.completedAt &&
          report.completedAt > (saved.praxis5205DiagnosticReport?.completedAt ?? 0)) {
        keepPraxis5205DiagnosticReport(report);
      }
    }
    return { saved, quiz };
  },
  guestProgress: () => {
    const guest = stored(storageKey);
    const activeQuiz = stored(sessionKey);
    if (!guest && !activeQuiz) return null;
    const snapshot = { ...(guest || emptyProgress()) };
    if (snapshot.diagnosticPlans) {
      snapshot.diagnosticPlans = { ...snapshot.diagnosticPlans };
      delete snapshot.diagnosticPlans["praxis-5205"];
      delete snapshot.diagnosticPlans[praxis5003Exam];
      delete snapshot.diagnosticPlans[praxis5004Exam];
      delete snapshot.diagnosticPlans[praxis5005Exam];
      delete snapshot.diagnosticPlans[nes113Exam];
      delete snapshot.diagnosticPlans[nes114Exam];
      delete snapshot.diagnosticPlans[praxis5025Exam];
      delete snapshot.diagnosticPlans[nes109Exam];
    }
    if (snapshot.diagnosticChecks?.[nes109Exam]) {
      snapshot.diagnosticChecks = { ...snapshot.diagnosticChecks };
      delete snapshot.diagnosticChecks[nes109Exam];
    }
    return { saved: snapshot, quiz: activeQuiz };
  },
  switchProgress: (id, snapshot) => {
    profileKey = id ? storageKey + ":" + id : storageKey;
    saved = { ...emptyProgress(), ...(snapshot ? snapshot.saved : stored(profileKey)) };
    quiz = snapshot ? snapshot.quiz || null : stored(profileKey + "-session");
    results = saved.lastAssessmentResult;
    writeProgress();
    render();
  },
  refreshView: () => {
    if (["#plan", "#tennessee/elementary-education", "#" + praxisReadingRoute, "#" + nesReadingRoute, "#" + praxis5002Route].includes(location.hash) ||
      location.hash === "#account" || location.hash.startsWith("#account/") ||
      location.hash === "#" + praxis5003Route || location.hash.startsWith("#" + praxis5003Route + "/") ||
      location.hash === "#" + praxis5004Route || location.hash.startsWith("#" + praxis5004Route + "/") ||
      location.hash === "#" + praxis5005Route || location.hash.startsWith("#" + praxis5005Route + "/") ||
      location.hash === "#" + nes113Route || location.hash === "#" + nes113Route + "/progress" ||
      location.hash === "#" + nes114Route || location.hash === "#" + nes114Route + "/progress" ||
      ["", "/progress", "/diagnostic", "/diagnostic/results"].some(suffix => location.hash === "#" + nes109Route + suffix) ||
      location.hash === "#" + praxis5025Route || location.hash === "#" + praxis5025Route + "/progress" ||
      location.hash === "#" + praxis5025Route + "/diagnostic" || location.hash === "#" + praxis5025Route + "/diagnostic/results") render();
    // NES 113 lesson quizzes keep their answers in the page. Account switches render separately.
  },
});

function writeProgress() {
  try {
    localStorage.setItem(profileKey, JSON.stringify(saved));
    if (quiz) localStorage.setItem(profileKey + "-session", JSON.stringify(quiz));
    else localStorage.removeItem(profileKey + "-session");
    if (profileKey === storageKey) sessionStorage.removeItem(sessionKey);
  } catch { storageEnabled = false; }
}
function saveSession() {
  writeProgress();
  account?.changed();
}
let clock;
let search = "";
let selectedCategory = 0;
const html = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);
const sentence = value => html(/[.!?]$/.test(value) ? value : value + ".");
function resourceLink(url, content, publisher, className = "") {
  const attributes = className ? ' class="' + html(className) + '"' : "";
  const credit = publisher ? ' data-publisher="' + html(publisher) + '"' : "";
  return '<a' + attributes + credit + ' href="' + html(url) + '" target="_blank" rel="noopener noreferrer">' + content + '</a>';
}

function resourceLinkLabel(label, publisher) {
  if (!publisher) return label;
  const words = text => " " + text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";
  return words(label).includes(words(publisher)) ? label : label + " · " + publisher;
}

function link(url, label, className) {
  const publisher = /^https?:\/\//i.test(url) ? externalResourcePublisher(url) : "";
  return resourceLink(url, html(resourceLinkLabel(label, publisher)), publisher, className);
}
const button = (label, target, primary = false, className = "") =>
  '<a class="button' + (primary ? " primary" : "") + (className ? " " + html(className) : "") +
  '" href="#' + target + '">' + html(label) + '</a>';
function studyTopicNavigation(previous, next, { back, finish } = {}) {
  const primary = next
    ? button("Next Topic · " + next.title, next.path, true, "study-topic-next")
    : finish ? button(finish.title, finish.path, true, "study-topic-next") : "";
  return `<nav class="actions subsection study-topic-navigation" aria-label="Study topic navigation">
    ${previous ? button("Previous Topic · " + previous.title, previous.path, false, "study-topic-previous") : ""}
    ${primary}
    ${back ? button(back.title, back.path, false, "study-topic-back") : ""}
  </nav>`;
}
const intro = (title, description) => '<div class="page-intro"><h1>' + html(title) +
  '</h1><p>' + html(description) + '</p></div>';
const startButton = (label, mode, primary = false) => '<button type="button" class="button' +
  (primary ? ' primary' : '') + '" data-start="' + html(mode) + '">' + html(label) + '</button>';
const completedCount = () => concepts.filter(concept => saved.plan[concept.id]?.done).length;
function persist() {
  writeProgress();
  account?.changed();
}
function shuffled(values) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function categoryCard(category) {
  return '<a class="card category-card" href="#study/' + category.id + '"><span class="weight">' +
    category.weight + '%</span><h3>' + html(category.title) + '</h3><span class="meta">' +
    concepts.filter(concept => concept.category === category.id).length + ' concept pages · About ' + category.count + ' exam questions</span></a>';
}
function home() {
  return '<section class="hero"><div class="hero-copy"><span class="kicker">Physical Education · Praxis 5091</span>' +
    '<h1>PE Praxis<br>Study Guide</h1><p>Read the concepts in the 5091 outline, watch worked examples, and check what you learned at the end of each page.</p>' +
    '<div class="actions">' + button("Browse concept pages", "study", true) + button("Take the Diagnostic", "diagnostic") +
    '</div></div><div class="hero-image" role="img" aria-label="Physical education teacher demonstrating a skill in a school gym"></div></section>' +
    '<nav class="strip" aria-label="Study shortcuts">' +
    '<a href="#study"><span class="strip-title">Browse ' + concepts.length + ' Concepts</span><span>Read a lesson and take its quiz.</span><span class="strip-arrow" aria-hidden="true">→</span></a>' +
    '<a href="#practice"><span class="strip-title">Practice With ' + (bank.length + mock.length + statistics.length) + ' Questions</span><span>Choose a diagnostic, drill, or review set.</span><span class="strip-arrow" aria-hidden="true">→</span></a>' +
    '<a href="#exam-practice"><span class="strip-title">Full-Length Practice Exam</span><span>120 questions · 2 hours</span><span class="strip-arrow" aria-hidden="true">→</span></a></nav>' +
    '<section aria-labelledby="categories"><div class="heading"><h2 id="categories">Study by Category</h2>' +
    '<p>Use the exam weights to plan your time, then spend extra time on the topics you miss.</p></div>' +
    '<div class="grid category-grid">' + categories.map(categoryCard).join("") + '</div></section>';
}
function topicCard(topic) {
  return '<a class="card topic" href="#' + topicRoute(topic) + '"><h3>' + html(topic.title) +
    '</h3><p class="meta">ETS ' + html(topic.codes) +
    (saved.plan[topic.id]?.done ? ' · <span class="completed">Complete</span>' : '') + '</p></a>';
}
const saTopics = [
  ["Planning, Instruction, and Student Assessment", [
    ["Sequencing activities from simple to complex", "3.A.2", "Change one task demand at a time, then check for consistent performance before increasing complexity."],
    ["Teaching progressions and skill development", "3.A.2", "Move from a predictable drill to practice that requires a decision. Return to an earlier step if the new demand causes the skill to break down."],
    ["Formative vs. summative assessments", "3.B.4", "Ask how the teacher uses the evidence. An observation can guide the next lesson or document achievement at the end of a unit."],
    ["Peer assessment and self-assessment", "3.B.7", "Teach one observable criterion, model how to use it, and give students time to apply the feedback."],
    ["SHAPE America and Tennessee standards", "3.A.5", "Connect the applicable grade-band standard to a measurable objective and evidence of learning."],
    ["Effective instructional feedback", "3.A.3", "Name an observed feature, give one actionable cue, and check what changes on the retry."],
    ["Lesson and unit planning", "3.A.7", "Choose the final evidence first, work backward to prerequisites, and check progress along the way."],
  ]],
  ["Collaboration, Reflection, and Technology", [
    ["Parent and community communication", "4.A.3", "Use private channels for individual progress. Share specific observations and invite input about access and participation."],
    ["Integrating other subjects into PE", "4.A.2", "Keep both learning goals visible. For example, graph running splits in math and use the pattern to revise pacing in PE."],
    ["Professional development", "4.B.2", "Choose professional learning for a specific teaching question, try a change, and check its effect."],
    ["Reflective teaching practices", "4.B.1", "Ask a focused question, gather evidence, revise the lesson, and compare results under similar conditions."],
    ["Using student assessment results to improve instruction", "3.B.6", "Use the pattern to decide whether to reteach the class, adjust practice for a few students, or advance the task."],
    ["Technology for teaching and assessment", "4.C.1", "Choose a tool that helps teach or assess the intended skill. A step count cannot tell you whether a student lands with control."],
    ["Technology for communication and record keeping", "4.C.2", "Use school-approved tools and share individual results privately, with evidence and a next step."],
    ["Promoting physical activity outside school", "4.A.4", "Help students find enjoyable and feasible activity options, then address barriers such as cost or transportation."],
  ]],
];

const saFocus = [
  ["Sport rules, scoring, and technique", [
    "sports-rules-and-skill-cues", "golf-rules-scoring-and-technique",
    "tennis-serving-boundaries-and-opening-space", "softball-force-plays-tactics-and-skill-cues",
    "soccer-spacing-restarts-and-decisions", "swimming-stroke-identification-and-sequencing",
    "track-and-field-pacing-relays-and-safe-progressions", "volleyball-controlled-contacts-rotation-and-team-play",
  ]],
  ["Feedback, assessment, and tactics", [
    "feedback-in-physical-education", "concept-3-a-3", "assessment-in-physical-education",
    "concept-3-b-4", "concept-3-b-7", "tactical-understanding-in-physical-education",
  ]],
  ["Cognitive, psychomotor, and affective learning", [
    "the-three-learning-domains-in-physical-education", "cognitive-learning-in-physical-education",
    "psychomotor-learning-in-physical-education", "affective-learning-in-physical-education",
  ]],
  ["Professional development and SHAPE America", [
    "professional-development-for-pe-teachers", "shape-america-national-and-state-pe-standards",
  ]],
];

function saPage() {
  return '<div class="narrow"><section class="lesson sa-intro"><span class="sa-mark" aria-hidden="true">SA</span>' +
    '<div><h1>SA Study Guide</h1><p>Start with the focus areas below. Open a topic to study examples and practice applying what you know.</p></div></section>' +
    '<section class="panel subsection sa-feature"><h2>Concurrent feedback</h2>' +
    '<p>Concurrent feedback is available during the movement. A teacher saying “bend your knees” while a student lowers into a squat gives concurrent feedback. The same cue after the movement ends is terminal feedback. The timing tells you which label to choose.</p>' +
    '<div class="actions">' + button("Study feedback types and timing", "lesson/feedback-in-physical-education", true) + '</div></section>' +
    saFocus.map(([heading, ids]) => '<section class="subsection sa-topics"><h2>' + html(heading) +
      '</h2><div class="grid">' + ids.map(id => topicCard(topicById.get(id))).join("") + '</div></section>').join("") +
    '<section class="panel subsection sa-feature"><h2>Assistive technology ranking</h2>' +
    '<p>Practice ranking supports from least to most effective. Identify the learning goal and the barrier first, then compare how well each choice supports safe, independent participation.</p>' +
    '<div class="actions">' + button("Try the ranking exercises", "assistive-technology", true) + '</div></section>' +
    '<section class="panel subsection"><h2>Follow a complete PE unit</h2><p>Use a five-lesson passing unit to connect objectives, progressions, feedback, and assessment.</p>' +
    '<div class="actions">' + button("Open the worked unit", "concept/concept-3-a-7") + '</div></section>' +
    '<section class="panel subsection"><h2>Quick references for teaching decisions</h2><div class="actions">' +
    button("Skill proficiency levels", "concept/concept-1-b-3") + button("Feedback timing", "concept/concept-3-a-3") +
    button("Worked assessment portfolio", "concept/concept-3-b-4") + '</div></section>' +
    saTopics.map(([section, items]) => '<section class="subsection sa-topics"><h2>' + html(section) + '</h2><div class="grid">' +
      items.map(([label, code, summary]) => {
        const concept = concepts.find(concept => concept.codes === code);
        return '<a class="card topic" href="#' + topicRoute(concept) + '"><span class="kicker">ETS ' + html(code) +
          '</span><h3>' + html(label) + '</h3><p>' + html(summary) + '</p></a>';
      }).join("") + '</div></section>').join("") + '</div>';
}

function topicRows() {
  const query = search.trim().toLowerCase();
  const matches = concepts.filter(concept => (!selectedCategory || concept.category === selectedCategory) &&
    (!query || [concept.title, concept.codes, concept.topic, ...concept.sections.flat(), ...concept.prompts].join(" ").toLowerCase().includes(query)));
  const guides = query ? lessons.filter(lesson => lesson.studyGuide &&
    (!selectedCategory || lesson.category === selectedCategory) &&
    [lesson.title, lesson.codes, ...lesson.reading].join(" ").toLowerCase().includes(query)) : [];
  if (!matches.length && !guides.length) return '<p class="panel">No study topics match your search.</p>';
  return categories.map(category => {
    const listed = matches.filter(concept => concept.category === category.id);
    const matchingGuides = guides.filter(lesson => lesson.category === category.id);
    if (!listed.length && !matchingGuides.length) return "";
    const groups = [...new Set(listed.map(concept => concept.group))];
    return '<section class="group"><h2>' + category.roman + '. ' + html(category.title) + '</h2>' +
      groups.map(group => '<section class="concept-group"><h3>' + html(group.slice(2)) + '. ' +
        html(conceptGroups[group]) + '</h3><div class="grid topic-grid">' +
        listed.filter(concept => concept.group === group).map(topicCard).join("") + '</div></section>').join("") +
      (matchingGuides.length ? '<section class="concept-group"><h3>Study guides</h3><div class="grid topic-grid">' +
        matchingGuides.map(topicCard).join("") + '</div></section>' : '') + '</section>';
  }).join("");
}
function study() {
  return intro("Study by Category", "Work through the 53 concepts in the study-topics workbook. Every page includes a reading, a video with a focus question, and a quiz.") +
    '<div class="actions">' + button("Open the Workbook Crosswalk", "pe-workbook") + '</div>' +
    '<div class="filters"><label>Search study topics<input type="search" id="lesson-search" placeholder="Try 3.B.5, biomechanics, or FitnessGram" value="' + html(search) +
    '"></label><label>Category<select id="category-filter"><option value="0">All categories</option>' +
    categories.map(category => '<option value="' + category.id + '"' + (selectedCategory === category.id ? ' selected' : '') + '>' +
      html(category.short) + '</option>').join("") + '</select></label></div><div id="topic-results" aria-live="polite">' + topicRows() + '</div>';
}
function videoEntry(key) {
  const [title, creator, id, prompt, start] = videoCatalog[key];
  const publisher = resourceVideoPublishers[id];
  return '<div class="video"><h3>' + html(title) + '</h3>' + (publisher ? '<p class="meta">' + html(publisher) + '</p>' : '') + '<p>' + html(prompt) +
    '</p>' + (creator === "Jeff Knox" ?
      '<details data-video="' + html(key) + '"><summary>Play video</summary><div class="video-player"></div></details>' : '') +
    link("https://www.youtube.com/watch?v=" + id + (start ? "&t=" + start + "s" : ""), "Open on YouTube") + '</div>';
}
function completeButton(topic) {
  const done = Boolean(saved.plan[topic.id]?.done);
  return '<button class="button" type="button" data-complete="' + topic.id + '" aria-pressed="' + done + '">' +
    (done ? "Marked complete" : "Mark complete") + '</button>';
}
const rankings = [
  {
    title: "Follow a stop signal independently",
    scenario: "A student who is deaf or hard of hearing misses the whistle in a busy gym. The goal is for the student to stop safely and independently anywhere in the activity area. A stationary signal can be missed when the student turns away. In a trial and with the student's input, a school-approved vibrating receiver worked reliably throughout the gym. Rank the options for this goal.",
    choices: [
      ["Repeat the whistle louder.", "Still relies on a sound the student misses."],
      ["Pair the whistle with one stationary visual card.", "Adds visual access when the card is in view, but turning away can block the cue."],
      ["Use the agreed vibrating receiver with the shared class signal and rehearse the routine.", "The trial shows that the cue reaches the student across the activity area and supports independent action."],
    ],
  },
  {
    title: "Track a rolling ball during a partner drill",
    scenario: "A student with low vision is learning to track and receive a rolling ball. In the quiet practice lane, the student followed an audible ball through the full roll. High-contrast tape helped locate the lane but did not reveal the moving ball. Rank the options for independent tracking during the roll.",
    choices: [
      ["Use a regular ball and tell the student to watch more closely.", "The ball is still difficult to track, and the instruction does not add accessible information."],
      ["Mark the lane with high-contrast tape and keep the regular ball.", "The lane is easier to locate, but the moving ball is still difficult to track."],
      ["Use the audible ball in the quiet lane and verify controlled receiving.", "The audible ball provides continuous information about the moving object under the observed conditions."],
    ],
  },
  {
    title: "Reconsider the rolling-ball support in a noisy gym",
    scenario: "The same student now practices in a busy gym. Trials show that the bell is masked by noise and the student reliably tracks a bright ball against the dark floor. A nearby partner can give occasional verbal direction, but the cues are too intermittent for continuous tracking. Rank the choices for independent receiving in this setting.",
    choices: [
      ["Use the audible ball alone.", "The trial showed that background noise masks the cue the student needs."],
      ["Ask a partner to call out the ball’s direction during the roll.", "The calls supply some information, but the trial showed that they are intermittent and require an extra partner."],
      ["Use a high-contrast ball that the student tracked reliably during the trial.", "The visible ball provides continuous information about its path in the actual setting."],
    ],
  },
];

function rankingExercises() {
  return rankings.map((item, index) => '<section class="subsection concept-check"><h2>' + html(item.title) + '</h2><p>' +
      html(item.scenario) + '</p><form data-ranking="' + index + '">' +
      shuffled([0, 1, 2]).map(choice => '<label class="choice ranking-option"><span>' + html(item.choices[choice][0]) +
        '</span><select name="rank-' + choice + '" required aria-label="Rank: ' + html(item.choices[choice][0]) +
        '"><option value="">Choose rank</option><option value="0">1. Least Effective</option><option value="1">2. Partly Effective</option><option value="2">3. Most Effective</option></select></label>').join("") +
      '<button class="button primary" type="submit">Check my ranking</button><div data-ranking-feedback aria-live="polite"></div></form></section>').join("");
}

function rankingPage() {
  return '<div class="narrow"><a class="breadcrumb" href="#study/4">Collaboration &amp; technology</a>' +
    '<article class="lesson"><span class="kicker">ETS IV.C · Assistive technology</span><h1>Rank the supports</h1>' +
    '<section class="subsection reading-block"><h2>Choose a support that preserves the learning goal</h2>' +
    '<p>Assistive technology supports a student’s access and participation. In a rolling-ball drill, start with what the student must still do: track the ball, move into its path, and receive it with control. Identify which information is hard to perceive. Ask the student what works and compare options in the conditions where the skill will be performed.</p>' +
    '<p>A cue can help a student find the lane or anticipate release. Tracking requires information during the roll. Assess the same receiving skill with the selected support, and note how consistently the student performs it and how much prompting is needed. If the environment changes, check whether the support still works.</p>' +
    referenceTable(["Support","What it adds","What to check"], [
      ["High-contrast ball","A visual cue that moves with the ball","Can the student see the ball against this floor and under this lighting?"],
      ["Audible ball","A sound cue that moves with the ball","Can the student hear and locate it across the full roll?"],
      ["Verbal cue","Information about release or direction","Does it arrive early enough and provide enough information for this goal?"],
      ["Peer assistance","Orientation, setup, or supplemental cueing","Can the student still track and receive the ball independently?"],
    ]) + '<p>' + link("https://aphconnectcenter.org/familyconnect/education/ecc/recreation-and-leisure/physical-education-and-sports/", "APH ConnectCenter adapted PE examples") +
    '</p></section><section class="subsection"><h2>Watch and apply</h2>' + videoEntry("adaptPE") +
    '</section><section class="subsection"><h2>Check your understanding</h2><p>Rank the options from least to most effective for the stated goal. Use the trial evidence in each scenario.</p></section>' +
    rankingExercises() +
    '<div class="actions">' + button("Read the technology lesson", "concept/concept-4-c-1") +
    button("Read about inclusive assessment", "concept/concept-3-b-8") + '</div></article></div>';
}

function scoreRanking(form) {
  const item = rankings[Number(form.dataset.ranking)];
  const ranks = item.choices.map((_, index) => Number(form.elements.namedItem("rank-" + index).value));
  const feedback = form.querySelector("[data-ranking-feedback]");
  if (new Set(ranks).size !== item.choices.length) {
    feedback.innerHTML = '<p class="feedback">Use each rank once before checking your answer.</p>';
    return;
  }
  const correct = ranks.every((rank, index) => rank === index);
  feedback.innerHTML = '<div class="feedback">' + (correct ? 'Correct ranking.' : 'Review the ranking below.') +
    '<ol class="refs">' + item.choices.map(([option, reason]) =>
      '<li>' + html(option) + ' ' + html(reason) + '</li>').join("") + '</ol></div>';
}

function referenceTable(headers, rows, caption) {
  return '<div class="study-table-wrap" tabindex="0" role="region" aria-label="' + html(caption) + '"><table class="study-table"><thead><tr>' +
    headers.map(value => '<th scope="col">' + html(value) + '</th>').join("") + '</tr></thead><tbody>' +
    rows.map(([name, ...cells]) => '<tr><th scope="row">' + html(name) + '</th>' +
      cells.map(value => '<td>' + html(value) + '</td>').join("") + '</tr>').join("") + '</tbody></table></div>';
}

function anatomyAtlas(plates) {
  return '<div class="anatomy-atlas">' + plates.map(plate =>
    '<figure class="atlas-plate"><h3>' + html(plate.title) + '</h3><p>' + html(plate.hint) + '</p>' +
    resourceLink(plate.source, '<img loading="lazy" src="' + html(plate.image) +
      '" alt="' + html(plate.title + ' anatomy plate with labels') + '">' +
      '<span>View source for ' + html(plate.title.toLowerCase()) + ' · ' + html(plate.credit) + ' ↗</span>',
      externalResourcePublisher(plate.source), "atlas-image") + '<figcaption>' +
    link(plate.source, plate.credit) + ' · ' +
    link("https://creativecommons.org/licenses/" + (plate.shareAlike ? "by-sa/" : "by/") + plate.license + "/",
      (plate.shareAlike ? "CC BY-SA " : "CC BY ") + plate.license) +
    '</figcaption></figure>').join("") + '</div>';
}

function workedReference(resource) {
  const flow = resource.flow ? '<h3>Blood flow through the body</h3><ol class="circulation-flow">' +
    resource.flow.map(stop => '<li>' + html(stop) + '</li>').join("") + '</ol>' : '';
  const references = resource.links ? '<ul class="refs">' +
    resource.links.map(([label, url]) => '<li>' + link(url, label) + '</li>').join("") + '</ul>' : '';
  const figures = resource.figures ?? (resource.figure ? [resource.figure] : []);
  const illustrations = figures.map(([url, caption]) =>
    '<figure class="study-figure"><a href="' + html(url) + '" target="_blank" rel="noopener noreferrer">' +
    '<img loading="lazy" src="' + html(url) + '" alt="' + html(caption) + '">' +
    '<span>Open full-size illustration ↗</span></a><figcaption>' + html(caption) + '</figcaption></figure>').join("");
  return '<section class="subsection reading-block"><h2>' + html(resource.title) + '</h2>' +
    illustrations + (resource.atlas ? anatomyAtlas(resource.atlas) : "") + referenceTable(resource.headers, resource.rows, resource.title) + '<p>' + html(resource.after) + '</p>' + flow + references + '</section>';
}

const passingUnit = [
  ["Set the objective", "3.A.6"], ["Sequence the practices", "3.A.2"],
  ["Give feedback", "3.A.3"], ["Set up peer and self-assessment", "3.B.7"],
  ["Compare formative and summative uses", "3.B.4"], ["Plan the next lesson from results", "3.B.6"],
];

function appliedCase(resource, code, showVideo = true) {
  return '<section class="subsection reading-block applied-case"><h2>' + html(resource.title) + '</h2>' +
    resource.sections.map(([heading, body]) => '<h3>' + html(heading) + '</h3><p>' + html(body) + '</p>').join("") +
    (resource.decisions ?? []).map(decision =>
      '<aside><p class="decision-prompt">' + html(decision.prompt) + '</p>' +
      decision.options.map(([label, feedback]) =>
        '<details><summary>' + html(label) + '</summary><p>' + html(feedback) + '</p></details>').join("") +
      '</aside>').join("") +
    '<aside><h3>Try it in another situation</h3><p>' + html(resource.transfer.prompt) +
    '</p><details><summary>Compare with a model response</summary><p>' + html(resource.transfer.model) + '</p></details></aside>' +
    (showVideo ? '<h3>Watch and apply</h3>' + videoEntry(resource.video) : '') +
    (code === "3.A.7" ? '<h3>Follow the unit planning decisions</h3><ol class="refs">' +
      passingUnit.map(([name, target]) => '<li><a href="#' +
        topicRoute(concepts.find(concept => concept.codes === target)) + '">' + html(name) + '</a></li>').join("") +
      '</ol>' : '') + '</section>';
}

let anatomyRound;
function anatomyChoices(plate, target) {
  const selected = [target];
  const remaining = shuffled(plate.targets.map((_, index) => index).filter(index => index !== target));
  const distance = (a, b) => Math.hypot(plate.targets[a][1] - plate.targets[b][1], plate.targets[a][2] - plate.targets[b][2]);
  const clearance = candidate => Math.min(...selected.map(marker => distance(marker, candidate)));
  while (selected.length < 4) {
    remaining.sort((a, b) => clearance(b) - clearance(a));
    selected.push(remaining.shift());
  }
  return shuffled(selected);
}
function startAnatomyRound(plateId) {
  const plate = anatomyPractice[plateId];
  const order = shuffled(plate.targets.map((_, index) => index));
  anatomyRound = { plateId, order, index: 0, correct: 0, response: null, choices: anatomyChoices(plate, order[0]) };
}
function anatomyExercise() {
  if (!anatomyRound) startAnatomyRound("bones");
  return '<section class="subsection concept-check" aria-labelledby="anatomy-heading"><h2 id="anatomy-heading">Identify anatomy on a diagram</h2>' +
    '<p>Choose a diagram and select the numbered marker that best matches each prompt. If needed, use the labels on the study figures above. Use Tab and Enter to select a marker from the keyboard.</p>' +
    '<div class="actions" aria-label="Anatomy diagrams">' +
    Object.entries(anatomyPractice).map(([id, plate]) => '<button type="button" class="button" data-anatomy-plate="' + id +
      '" aria-pressed="' + (anatomyRound.plateId === id) + '">' + html(plate.title) + '</button>').join("") +
    '</div><div id="anatomy-activity">' + anatomyActivity() + '</div></section>';
}
function anatomyActivity() {
  const { plateId, order, index, correct, response, choices } = anatomyRound;
  const plate = anatomyPractice[plateId];
  if (index === order.length) return '<p class="feedback" tabindex="-1" id="anatomy-prompt" role="status">' + correct + ' of ' +
    order.length + ' identified on the first try. Review the diagrams and try again.</p>' +
    '<button class="button" type="button" data-anatomy-plate="' + plateId + '">Repeat this diagram</button>';
  const target = order[index];
  const [name, , , explanation] = plate.targets[target];
  const [left, top, width, height] = plate.crop;
  const [imageWidth, imageHeight] = plate.size;
  const frame = '<div class="anatomy-frame" style="aspect-ratio:' + width + '/' + height + '">' +
    '<img src="' + html(plate.image) + '" alt="' + html(plate.name) + '" loading="lazy" style="width:' + 100 * imageWidth / width +
    '%;height:' + 100 * imageHeight / height + '%;left:' + -100 * left / width + '%;top:' + -100 * top / height + '%">' +
    choices.map((choice, marker) => {
      const [, x, y] = plate.targets[choice];
      const state = response === null ? "" : choice === target ? " correct" : choice === response ? " missed" : "";
      return '<button type="button" class="anatomy-marker' + state + '" data-anatomy-guess="' + choice +
        '" aria-label="Marker ' + (marker + 1) + '" style="left:' + 100 * (x - left) / width +
        '%;top:' + 100 * (y - top) / height + '%"' + (response === null ? '' : ' disabled') + '>' +
        (marker + 1) + '</button>';
    }).join("") + '</div>';
  return '<p class="meta">Identification ' + (index + 1) + ' of ' + order.length + '</p>' +
    '<h3 tabindex="-1" id="anatomy-prompt">Find the ' + html(name) + '</h3>' + frame +
    (response === null ? '' : '<p class="feedback" role="status">' + (response === target ? 'Correct. ' : 'The correct position is marker ' +
      (choices.indexOf(target) + 1) + '. ') + html(explanation) + '</p>' +
      '<button class="button primary" type="button" data-anatomy-next>' +
      (index + 1 === order.length ? 'See identification score' : 'Next identification') + '</button>') +
    (plate.source ? '<p class="meta">' + link(plate.source, plate.credit) + ' · ' + link(plate.license, "Diagram License") +
      '. Cropped and marked for practice by Teacher Licensure Exams. The diagram retains the linked license.</p>' : '');
}
function refreshAnatomy(headingFocus) {
  const activity = main.querySelector("#anatomy-activity");
  activity.innerHTML = anatomyActivity();
  formatStudyHeadings(activity);
  main.querySelectorAll("[data-anatomy-plate][aria-pressed]").forEach(button =>
    button.setAttribute("aria-pressed", String(button.dataset.anatomyPlate === anatomyRound.plateId)));
  activity.querySelector(headingFocus ? "#anatomy-prompt" : "[data-anatomy-next]")?.focus();
}

function conceptPage(concept) {
  if (!concept) return notFound();
  const category = categories[concept.category - 1];
  const position = concepts.indexOf(concept);
  const next = concepts[position + 1];
  const previous = concepts[position - 1];
  const prior = saved.plan[concept.id]?.check;
  return '<div class="narrow"><a class="breadcrumb" href="#study/' + concept.category + '">' +
    html(category.short) + '</a><article class="lesson concept-page"><span class="kicker">ETS ' + html(concept.codes) +
    ' · ' + html(conceptGroups[concept.group]) + '</span><h1>' + html(concept.title) +
    '</h1><p class="meta concept-meta">Workbook cell ' + html(concept.cell) + ' · ' +
    concept.videoIds.length + (concept.videoIds.length === 1 ? ' video' : ' videos') + '</p>' +
    '<div class="concept-objective">Study focus<p>' + html(concept.topic) + '</p></div>' +
    (concept.codes === "1.A.5" ? '<div class="actions"><button type="button" class="button primary" data-anatomy-open>Try diagram identification</button></div>' : '') +
    concept.sections.map(([heading, body]) => '<section class="subsection reading-block"><h2>' + html(heading) +
      '</h2><p>' + html(body) + '</p></section>').join("") +
    auditDepthPractice(concept.id) + peWorkbookDecisionCase(concept.id) +
    (concept.appliedCase ? appliedCase(concept.appliedCase, concept.codes) : '') +
    (concept.workedReferences ?? []).map(workedReference).join("") +
    (concept.codes === "1.A.5" ? anatomyExercise() : "") +
    '<aside><h2>Apply it in PE</h2><p>' + html(concept.example) + '</p></aside>' +
    '<section class="subsection reading-block"><h2>Background and connections</h2>' +
    concept.context.map(p => '<p>' + html(p) + '</p>').join("") + '</section>' +
    (concept.videoIds.some(id => id !== concept.appliedCase?.video) ?
      '<section class="subsection"><h2>' + (concept.appliedCase ? 'More videos to study' : 'Watch and apply') + '</h2>' +
      concept.videoIds.filter(id => id !== concept.appliedCase?.video).map(videoEntry).join("") + '</section>' : '') +
    (concept.supplements?.length ? '<section class="subsection"><h2>Applied lessons</h2><div class="grid">' +
      concept.supplements.map(id => topicCard(topicById.get(id))).join("") + '</div></section>' : '') +
    (["3.B.8", "4.C.1", "4.C.2"].includes(concept.codes) ?
      '<aside><h2>Assistive technology practice</h2><p>Compare supports from least to most effective across three scenarios, including a change in gym conditions.</p><div class="actions">' +
      button("Try the ranking exercises", "assistive-technology", true) + '</div></aside>' : '') +
    (concept.prompts.length ? '<section class="subsection"><h2>Discussion and Application</h2><ul class="refs">' +
      concept.prompts.map(prompt => '<li>' + html(prompt) + '</li>').join("") + '</ul></section>' : '') +
    '<details class="subsection extra-reading"><summary>Sources and related applied lessons</summary><ul class="refs">' +
      concept.sources.map(key => '<li>' + link(sources[key][1], sources[key][0]) + '</li>').join("") +
      concept.related.map(id => '<li><a href="#lesson/' + id + '">' + html(topicById.get(id).title) + '</a></li>').join("") +
    '</ul></details>' +
    '<section class="subsection concept-check" aria-labelledby="check-heading"><h2 id="check-heading">Check your understanding</h2>' +
    '<p>' + concept.reviewKeys.length + ' questions. Select an answer to see its explanation immediately. Try mixed or timed practice to check your understanding across topics.</p>' +
    (prior ? '<p class="meta">Last check: ' + prior.right + ' of ' + prior.total + ' correct.' +
      (prior.total !== concept.reviewKeys.length ? ' This lesson now has a longer review.' : '') + '</p>' : '') +
    '<form id="concept-check" data-concept="' + concept.id + '">' +
    reviewQuestions(concept).map((question, index) => {
      const choices = shuffled([0, 1, 2, 3]);
      return '<fieldset data-check-index="' + index + '"><legend>' + html(question.prompt) + '</legend>' + choices.map(choice =>
        '<button class="choice concept-answer" type="button" data-check-answer="' + choice + '">' +
        html(question.choices[choice]) + '</button>').join("") +
        '<div data-answer-feedback aria-live="polite"></div></fieldset>';
    }).join("") +
    '<div id="check-feedback" aria-live="polite"></div></form></section>' +
    '<div class="actions">' + completeButton(concept) + '</div>' +
    studyTopicNavigation(previous && {title: previous.title, path: topicRoute(previous)},
      next && {title: next.title, path: topicRoute(next)},
      {finish: {title: "All Study Topics", path: "study"}}) + '</article></div>';
}
function explainAnswer(question, correct) {
  return '' + (correct ? 'Correct.' : 'Correct answer: ' + sentence(question.choices[0])) +
    ' ' + html(question.explanation);
}
function recordPracticeAnswer(question, correct) {
  const missed = new Set(saved.missed);
  if (correct) missed.delete(question.key);
  else missed.add(question.key);
  saved.missed = [...missed];
}
function answerConceptQuestion(button) {
  const fieldset = button.closest("[data-check-index]");
  const form = button.form;
  const concept = topicById.get(form.dataset.concept);
  const questions = reviewQuestions(concept);
  const question = questions[Number(fieldset.dataset.checkIndex)];
  const correct = button.dataset.checkAnswer === "0";
  if (fieldset.dataset.answered !== undefined) return;
  fieldset.dataset.answered = correct ? "correct" : "incorrect";
  recordPracticeAnswer(question, correct);
  for (const option of fieldset.querySelectorAll("[data-check-answer]")) {
    option.disabled = option !== button;
    option.setAttribute("aria-disabled", "true");
    option.classList.toggle("correct", option.dataset.checkAnswer === "0");
    option.classList.toggle("missed", option === button && !correct);
  }
  button.setAttribute("aria-describedby", concept.id + "-feedback-" + fieldset.dataset.checkIndex);
  const related = topicById.get(question.lesson);
  const feedback = fieldset.querySelector("[data-answer-feedback]");
  feedback.id = concept.id + "-feedback-" + fieldset.dataset.checkIndex;
  feedback.innerHTML = '<p class="feedback">' + explainAnswer(question, correct) +
    (!correct && related !== concept ? ' <a href="#' + topicRoute(related) + '">Review ' + html(related.title) + '</a>' : '') + '</p>';
  const answered = form.querySelectorAll("[data-answered]");
  const right = [...answered].filter(item => item.dataset.answered === "correct").length;
  form.querySelector("#check-feedback").textContent = answered.length === questions.length ?
    right + ' of ' + questions.length + ' correct. Review any explanations and retry missed questions from Practice.' :
    answered.length + ' of ' + questions.length + ' answered';
  if (answered.length === questions.length) updatePlan(concept.id, "check", { right, total: questions.length });
  else persist();
}
function lessonParagraph(paragraph) {
  if (typeof paragraph !== "string") {
    const caption = html(paragraph.caption);
    return '<figure class="study-figure"><img loading="lazy" src="' + html(paragraph.image) +
      '" alt="' + caption + '"><figcaption>' + caption + '</figcaption></figure>';
  }
  return paragraph.startsWith("### ") ? '<h3>' + html(paragraph.slice(4)) + '</h3>' : '<p>' + html(paragraph) + '</p>';
}

function lessonPage(lesson) {
  if (!lesson) return notFound();
  const category = categories[lesson.category - 1];
  return '<div class="narrow"><a class="breadcrumb" href="#study/' + lesson.category + '">' + html(category.short) +
    '</a><article class="lesson"><span class="kicker">ETS ' + html(lesson.codes) + '</span><h1>' + html(lesson.title) +
    '</h1>' + (lesson.subpages?.length ? '<section class="subsection"><h2>Related study guides</h2><div class="grid topic-grid">' +
      lesson.subpages.map(id => topicCard(topicById.get(id))).join("") + '</div></section>' : '') +
    '<section class="subsection"><h2>What to know</h2>' + lesson.reading.map(lessonParagraph).join("") +
    '</section><aside><h2>Apply it in PE</h2><p>' + html(lesson.scenario) + '</p></aside>' +
    (lesson.id === "teaching-games-for-understanding-and-small-sided-games" ? peThinkingLesson(false) : "") +
    (lesson.id === "teaching-strategies-cues-and-task-progressions" ?
      '<p class="subsection"><a href="#lesson/teaching-games-for-understanding-and-small-sided-games">Study Critical Thinking and Problem Solving in PE</a></p>' : '') +
    deepStudyLesson(lesson.id) + auditDepthPractice(lesson.id) + peWorkbookDecisionCase(lesson.id) +
    (lesson.videos.length ? '<section class="subsection"><h2>Watch and apply</h2>' + lesson.videos.map(videoEntry).join("") + '</section>' : '') +
    '<section class="subsection"><h2>Read further</h2><ul class="refs">' +
    lesson.sources.map(key => '<li>' + link(sources[key][1], sources[key][0]) + '</li>').join("") + '</ul></section>' +
    '<section class="subsection"><h2>Workbook concept pages</h2><ul class="refs">' +
    concepts.filter(concept => concept.related.includes(lesson.id)).map(concept => '<li><a href="#' +
      topicRoute(concept) + '">' + html(concept.codes + ' · ' + concept.title) + '</a></li>').join("") + '</ul></section>' +
    '<div class="actions">' + startButton("Practice this lesson · " + lesson.reviewKeys.length + " questions", "lesson:" + lesson.id, true) +
    '<button class="button" type="button" data-complete="' + lesson.id + '" aria-pressed="' + Boolean(saved.plan[lesson.id]?.done) +
    '">' + (saved.plan[lesson.id]?.done ? "Lesson complete" : "Mark complete") + '</button></div></article></div>';
}
function practiceCard(title, description, mode, disabled = false) {
  return '<section class="card practice-card"><h2>' + html(title) + '</h2><p>' + html(description) +
    '</p><div class="actions">' + (disabled ? '<span class="meta">Available after you miss a question.</span>' :
      startButton("Start " + title.toLowerCase(), mode, mode === "diagnostic")) + '</div></section>';
}
function examPractice() {
  return intro("Full-length practice exam", "This 120-question, two-hour practice exam uses a separate question pool matched to the four ETS category weights. Answer in any order, flag questions, and get an updated study guide after submitting.") +
    '<div class="actions">' + startButton("Start full-length exam", "full", true) + button("See other practice options", "practice") + button("Exam Coverage and Targeted Sets", examCoverageRoute("praxis-5091")) +
    (saved.lastAssessmentResult?.mode === "full" ? button("Latest Full-Length Results", "assessment-results") : "") + '</div>' + fullExamIssueOverview("praxis-5091");
}
function practice() {
  return intro("Practice", "Use original selected-response questions to test both recall and classroom decisions. The full-length exam uses a separate question pool. Scores are raw practice results, not ETS scaled scores.") +
    '<div class="grid">' +
    ('<section class="card practice-card"><h2>Diagnostic</h2><p>' + peDiagnosticCount +
      ' untimed questions across 12 study areas.</p><div class="actions">' + button("Open Diagnostic", "diagnostic", true) + '</div></section>') +
    practiceCard("Full-length exam", "120 reserved questions in 120 minutes, matched to the four ETS category weights. Review answers at the end.", "full") +
    practiceCard("Timed practice", "40 questions in 40 minutes. Check answers and explanations at the end.", "timed") +
    practiceCard("Mixed review", "16 questions with feedback after each response.", "mixed") +
    practiceCard("Statistics and data interpretation", "20 questions on PE performance data, scoring, and comparisons. Draws from " + statistics.length + " practice scenarios.", "statistics") +
    practiceCard("Missed questions", saved.missed.length + " questions in your review queue. Correct answers clear questions from the queue.", "missed", !saved.missed.length) +
    '<section class="card practice-card"><h2>Assistive technology ranking</h2><p>Compare supports from least to most effective for three PE scenarios, then see the rationale for each choice.</p><div class="actions">' +
    button("Try the ranking exercises", "assistive-technology") + '</div></section>' +
    '</div><section class="subsection"><h2>Practice by category</h2><div class="actions">' +
    categories.map(category => startButton(category.short, "category:" + category.id)).join("") + '</div></section>';
}
function assessmentProgress() {
  const { diagnostic, full } = saved.assessments || {};
  const planMarkup = individualDiagnosticPlan("praxis-5091");
  if (!diagnosticSignedIn() || !full || (diagnostic?.finishedAt ?? 0) > full.finishedAt) return planMarkup;
  const latest = full;
  const revised = latest === full;
  const ranked = [...latest.sections].filter(section => section.total).sort((a, b) =>
    a.right / a.total - b.right / b.total || b.total - b.right - (a.total - a.right));
  const priorities = ranked.filter(section => section.right < section.total);
  const strengths = ranked.filter(section => section.right / section.total >= 0.8).reverse();
  const comparison = revised && diagnostic && diagnostic.finishedAt <= full.finishedAt ? diagnostic : null;
  const stage = revised ? "Your revised plan after the full-length exam" : "Your personalized plan from the pre-test";
  return planMarkup + '<section class="panel subsection"><h2>' + stage + '</h2>' +
    '<p>' + latest.right + ' of ' + latest.total + ' correct. ' +
    (latest.unanswered ? latest.unanswered + ' unanswered. Review skipped sections and practice pacing. ' : '') +
    'Section results are based on the questions sampled.</p>' +
    (strengths.length ? '<p>Current strengths: ' + html(strengths.map(section => section.title).join(", ")) +
      '. Revisit them with short mixed practice.</p>' : '') +
    '<div class="study-table-wrap" tabindex="0" role="region" aria-label="Scores by study section"><table class="study-table"><caption>Scores by study section</caption><thead><tr><th scope="col">Section</th>' +
    (comparison ? '<th scope="col">Pre-test</th>' : '') + '<th scope="col">Latest</th><th scope="col">Study focus</th></tr></thead><tbody>' +
    ranked.map(section => {
      const baseline = comparison?.sections.find(item => item.id === section.id);
      const label = section.right / section.total >= 0.8 ? "Maintain" : section.right / section.total >= 0.6 ? "Review" : "Start here";
      return '<tr><th scope="row">' + html(section.title) + '</th>' +
        (baseline ? '<td>' + baseline.right + '/' + baseline.total + '</td>' : '') +
        '<td>' + section.right + '/' + section.total + '</td><td>' + label + '</td></tr>';
    }).join("") + '</tbody></table></div>' +
    '<div class="actions">' + (saved.lastAssessmentResult ? button("Review latest assessment answers", "assessment-results") : '') +
    '</div></section>' +
    '<section class="panel subsection"><h2>Study in this order</h2>' +
    (priorities.length ? '<p>Start with the first section. Read each listed topic, write out why you missed or skipped the question, and complete the topic check. Revisit errors in missed-question practice before moving on.</p>' +
      '<ol class="refs">' + priorities.map(section =>
      '<li>' + html(section.title) + '<ul>' + section.review.map(id => topicById.get(id)).filter(Boolean).map(topic =>
        '<li><a href="#' + topicRoute(topic) + '">' + html(topic.title) + '</a>' +
        (saved.plan[topic.id]?.done ? ' · Marked complete' : '') + '</li>').join("") +
      '</ul></li>').join("") + '</ol>' :
      '<p>Every sampled question was correct. Explain your reasoning on any questions you guessed and do a short mixed review before moving on.</p>') +
    '<div class="actions">' + (saved.missed.length ? startButton("Practice missed questions", "missed") : '') + button("Choose another practice set", "practice") +
    '</div></section>' +
    '<section class="panel subsection"><h2>' + (revised ? "Recheck readiness" : "Finish with the full-length exam") + '</h2>' +
    '<p>' + (revised ? "After you can explain the missed ideas and apply them in practice, take a timed set to check pacing. The full-length exam uses the same question bank on a retake." :
      "After reviewing your priority sections and completing their checks, take the 120-question, two-hour exam. It uses a separate question bank and generates a revised plan.") + '</p>' +
    '<div class="actions">' + (revised ? startButton("Start timed practice", "timed", true) : button("Continue to the full-length exam", "exam-practice", true)) +
    '</div></section>';
}
const studyAccountAreas = [
  {
    id: "early-childhood",
    name: "Integrated Early Childhood PK–3",
    route: earlyChildhoodRoute,
    exams: [{ id: praxis5025Exam, name: "Praxis 5025", route: praxis5025Route,
      progress: praxis5025Route + "/progress", label: "Praxis 5025 Study Plan" },
    { id: nes109Exam, name: "NES 109", route: nes109Route,
      progress: nes109Route + "/progress", label: "NES 109 Study Plan" }]
  },
  {
    id: "physical-education",
    name: "Physical Education",
    route: "tennessee/physical-education",
    exams: [
      { id: "praxis-5091", name: "Praxis 5091", route: "home", progress: "plan", label: "Praxis 5091 Study Plan" },
      { id: "nes-516", name: "NES 516", route: "nes", progress: "nes/progress", label: "NES 516 Progress" }
    ]
  },
  {
    id: "elementary",
    name: "Elementary Education K–5",
    route: "tennessee/elementary-education",
    exams: [
      { id: praxis5005Exam, name: "Praxis 5005", route: praxis5005Route, progress: praxis5005Route + "/progress", label: "Praxis 5005 Study Plan" },
      { id: praxis5004Exam, name: "Praxis 5004", route: praxis5004Route, progress: praxis5004Route + "/progress", label: "Praxis 5004 Study Plan" },
      { id: praxis5003Exam, name: "Praxis 5003", route: praxis5003Route, progress: praxis5003Route + "/progress", label: "Praxis 5003 Study Plan" },
      { id: praxis5002Exam, name: "Praxis 5002", route: praxis5002Route, progress: praxis5002Route + "/progress", label: "Praxis 5002 Study Plan" },
      { id: "praxis-5205", name: "Praxis 5205", route: praxisReadingRoute, progress: praxisReadingRoute + "/progress", label: "Praxis 5205 Study Plan" },
      { id: "nes-890", name: "NES 890", route: nesReadingRoute, progress: nesReadingRoute + "/progress", label: "NES 890 Study Plan" },
      { id: nes113Exam, name: "NES 113", route: nes113Route, progress: nes113Route + "/progress", label: "NES 113 Study Plan" },
      { id: nes114Exam, name: "NES 114", route: nes114Route, progress: nes114Route + "/progress", label: "NES 114 Study Plan" }
    ]
  }
];

function accountPage(context) {
  const state = account?.state() || {};
  const returnGuide = studyAccountAreas.flatMap(area => [area, ...area.exams]).find(guide => guide.id === context);
  const returnLink = returnGuide
    ? '<p><a class="breadcrumb" href="#' + returnGuide.route + '">Return to ' + html(returnGuide.name) + '</a></p>'
    : '';
  const progress = '<section class="subsection" aria-labelledby="account-progress"><h2 id="account-progress">Study Progress by Exam</h2>' +
    '<div class="grid subsection">' + studyAccountAreas.map(area => '<section class="panel"><h3>' + html(area.name) + '</h3>' +
      '<ul class="refs">' + area.exams.map(exam => '<li><a href="#' + exam.progress + '">' + html(exam.label) + '</a></li>').join("") +
      '</ul></section>').join("") + '</div></section>';
  const benefits = '<p>Sign in with one account to sync progress across devices. Each exam keeps its own study record. You can also study and view progress as a guest.</p>' +
    '<p class="meta">Individual diagnostic study plans and submitted Praxis 5205 diagnostic results save to your account. In-progress drafts and full-length practice exam attempts save in this browser.</p>';
  const status = state.status ? '<p role="status">' + html(state.status) + '</p>' : '';
  let controls;
  if (!state.configured) {
    controls = '<p>Account sign-in is awaiting setup. You can keep studying as a guest, with progress saved in this browser.</p>';
  } else if (!state.ready) {
    controls = status;
  } else if (state.user) {
    controls = '<p>Signed in as ' + html(state.username) + '.</p>' + status +
      '<div class="actions">' + (state.conflict
        ? '<button type="button" class="button" data-account-action="keep-account">Use account progress</button>' +
          '<button type="button" class="button" data-account-action="keep-device">Keep this device’s progress</button>'
        : '<button type="button" class="button" data-account-action="retry">Retry sync</button>') +
      (state.canImport ? '<button type="button" class="button" data-account-action="import-guest">Copy guest progress to this account</button>' : '') +
      '<button type="button" class="button" data-account-action="sign-out">Sign out</button></div>';
  } else {
    const username = '<label>Username <input type="text" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" minlength="3" maxlength="24" pattern="[A-Za-z0-9][A-Za-z0-9_\\-]{2,23}" required></label>';
    const password = (type, length) => '<label>Password <input type="password" name="password" autocomplete="' + type +
      '" minlength="' + length + '" required></label>';
    controls = status + '<h2>Sign in</h2><form data-account-form="sign-in">' + username + password("current-password", 1) +
      '<div class="actions"><button class="button primary">Sign in</button></div></form>' +
      (state.publicRegistration ?
        '<section class="subsection"><h2>Create an optional account</h2><p>Use the same username and password on each device to pick up where you left off.</p>' +
        '<p>Choose a username of 3–24 characters. Save your password somewhere safe. If you forget it, you cannot reset it or recover your synced progress.</p>' +
        '<form data-account-form="create">' + username + password("new-password", 8) +
        '<div class="actions"><button class="button">Create account</button></div></form></section>' :
        '<p>Account creation is temporarily closed. You can continue as a guest.</p>');
  }
  return '<div class="narrow">' + returnLink + '<header class="page-intro"><h1>Teacher Licensure Exams Account</h1></header>' +
    '<section class="panel reading-block">' + benefits + controls +
    (state.user && returnGuide?.progress ? diagnosticGuestAction(context) + '<div class="actions">' +
      button("Open My Study Plan", returnGuide.progress) + '</div>' : '') + '</section>' + progress + '</div>';
}
function plan() {
  return intro("My Study Plan", "Take the pre-test, work through your priorities, and take the full-length exam to get a revised plan.") +
    '<div class="panel plan-summary">' + completedCount() + ' of ' + concepts.length + ' concepts complete.' +
    '<p class="meta">' + (account?.state().user ? html(account.state().status) :
      storageEnabled ? 'Guest progress and results are saved in this browser.' : 'Browser storage is unavailable. Progress is kept for this session.') + '</p>' +
    '<div class="actions">' + button(account?.state().user ? "Manage account" : "Sign In for an Individual Study Plan", "account/praxis-5091") + '</div></div>' +
    assessmentProgress() +
    categories.map(category => '<section class="panel group"><h2>' + html(category.short) + '</h2>' +
      concepts.filter(lesson => lesson.category === category.id).map(lesson => {
        const record = saved.plan[lesson.id] || {};
        return '<div class="plan-row"><a href="#' + topicRoute(lesson) + '">' + html(lesson.title) +
          '</a><label>Confidence<select data-lesson="' + lesson.id + '" data-field="confidence"><option value="">Unrated</option>' +
          [1, 2, 3, 4, 5].map(n => '<option value="' + n + '"' + (String(n) === record.confidence ? ' selected' : '') +
            '>' + n + (n === 1 ? ' · Begin here' : n === 5 ? ' · Ready' : '') + '</option>').join("") +
          '</select></label><label>Study date<input type="date" data-lesson="' + lesson.id + '" data-field="date" value="' +
          html(record.date || "") + '"></label><label class="check"><input type="checkbox" data-lesson="' + lesson.id +
          '" data-field="done"' + (record.done ? ' checked' : '') + '> Complete</label></div>';
      }).join("") + '</section>').join("");
}
const examResources = {
  praxis: "https://praxis.ets.org/test/physical-education-content-knowledge-5091.html",
  register: "https://praxis.ets.org/test-taker/register-process.html",
  state: "https://www.tn.gov/education/educators/licensing/educator-licensure/praxis-requirements.html",
  tnEts: "https://praxis.ets.org/state-requirements/tennessee-tests.html",
  tnNes: "https://www.memphis.edu/tep/praxis/2026docs/nesexamsfortennessee.pdf",
  nes: "https://www.nestest.com/test/516",
  nesPrepare: "https://www.nestest.com/prepare/516",
  tnProgram: "https://www.apsu.edu/education/currentstudents/assessments.php",
  waiver: "https://praxis.ets.org/test/takers/register-waivers.html",
  accommodations: "https://praxis.ets.org/test-takers/disability-accommodations.html",
  anxiety: "https://praxis.ets.org/tomorrows-teacher/overcoming-test-anxiety.html",
  cnu: "https://study.240tutoring.com/subscribe/CNU",
  guide240: "https://www.240tutoring.com/praxis/praxis-physical-education/",
  terms240: "https://www.240tutoring.com/240-tutoring-guarantee/",
  price240: "https://www.240tutoring.com/how-much-does-240-tutoring-cost/",
  studyCom: "https://study.com/buy/course/praxis-ii-physical-education-practice-and-study-guide.html",
  mometrix: "https://www.mometrix.com/academy/?s=5091",
};

function registrationPage() {
  return '<div class="narrow"><article class="lesson exam-guide"><h1>Registration and Study Strategies</h1>' +
    '<p class="subsection"><a href="#home">Praxis 5091</a> includes a diagnostic and full-length practice. <a href="#nes">NES 516</a> includes competency-based lessons, quizzes, a diagnostic, and full-length practice.</p>' +
    '<section class="subsection reading-block"><h2>Compare Praxis 5091 and NES 516</h2>' +
    '<p>Tennessee educator preparation programs list both assessments for the K–12 PE content requirement when an exam is required. Confirm the test code, score deadline, and any other requirements with your preparation program before paying. If you seek licensure in another state, check that state’s requirements separately.</p>' +
    referenceTable(["Feature", "ETS Praxis 5091", "Pearson NES 516"], [
      ["Tennessee qualifying score", "152 (scaled)", "220 (scaled)"],
      ["Questions and format", "120 selected-response questions", "100 multiple-choice questions"],
      ["Testing time and average pace", "2 hours · about 60 seconds per question", "2 hours · about 72 seconds per question, plus 15 minutes of appointment time for the tutorial and agreement"],
      ["Listed exam fee", "$130", "$119"],
      ["Where to test", "Test center or online at home, subject to appointment availability", "Test center by appointment year-round. Online appointments are offered during one-week windows each month."],
      ["Prep aligned to the exam", "This site’s diagnostic, study plan, and full-length practice plus ETS preparation materials.", "This site’s diagnostic, study plan, and full-length practice plus Pearson preparation materials."],
    ]) +
    '<p class="meta">Fees and delivery details checked December 16, 2026. Confirm them when you register. The two scaled scores use different scales. The question counts and score cutoffs do not establish which exam is easier.</p>' +
    '<p>' + [link(examResources.state,"Tennessee candidate assessment guidance"), link(examResources.tnProgram,"Tennessee K–12 PE exam codes and scores"),
      link(examResources.praxis,"ETS 5091 test details"), link(examResources.nes,"Pearson 516 test details")].join(" · ") + '</p>' +
    '<h3>What each exam emphasizes</h3>' +
    '<p>Praxis 5091. About 30% covers content knowledge and student development, 25% management, motivation, and communication, 25% planning, instruction, and assessment, and 20% collaboration, reflection, and technology.</p>' +
    '<p>NES 516. About 37% covers physical literacy and movement skills, 26% lifelong health-related fitness, and 37% the PE program, including instruction, assessment, and professional responsibilities. Both exams cover movement, fitness, and teaching. Their frameworks group and weight those topics differently.</p>' +
    '<p>' + link(sources.ets[1],"ETS Preparation Materials (5091)") + ' · ' + link(examResources.nesPrepare,"Pearson Preparation Materials (516)") + '</p>' +
    '<h3>Advantages and trade-offs</h3><ul class="refs">' +
    '<li>Praxis 5091. Choose it if you want your practice to match the diagnostic, pacing, and full-length exam on this site. The trade-offs are more questions in the same testing time and a slightly higher listed fee. Eligible candidates can check the ETS fee waiver below.</li>' +
    '<li>NES 516. Consider it if you prefer fewer questions in the same testing time, a lower listed fee, or the included Pearson practice test. Check at-home testing dates early. Use the NES diagnostic to plan your review, then use the study checkpoint and full-length practice to check your progress.</li></ul></section>' +
    '<section class="subsection reading-block"><h2>Before you book either exam</h2><ol class="refs">' +
    '<li>Confirm the exam, qualifying score, and score deadline with your program. Carson-Newman candidates should check their program instructions.</li>' +
    '<li>Review accommodations and any available fee assistance before scheduling or paying.</li>' +
    '<li>Check your ID, testing location, official score-report date, and score recipients before confirming.</li></ol>' +
    '<div class="actions">' + link(examResources.praxis,"Open ETS Praxis 5091 registration") + ' · ' +
    link(examResources.nes,"Open Pearson NES 516 registration") + '</div></section>' +
    '<section class="subsection reading-block"><h2>How to register for Praxis 5091</h2><ol class="refs">' +
    '<li>Open the ETS 5091 test page, sign in or create a Praxis account, and select Physical Education: Content Knowledge (5091). Enter your name as it appears on your required test-day ID.</li>' +
    '<li>Choose a test center or at-home testing if offered. Pick a date that gives you time to prepare and receive scores by your program deadline. For at-home testing, review the equipment, room, and check-in requirements first.</li>' +
    '<li>Follow ETS Tennessee score-reporting instructions. Select the Tennessee Department of Education, recipient 8190, and confirm the correct Carson-Newman recipient with your program if it needs a copy.</li>' +
    '<li>Review the total fee and test date, then submit. Save the confirmation and review the ID, arrival, and score reporting instructions in your account.</li></ol>' +
    '<p>' + link(examResources.praxis,"ETS Praxis 5091 test and scheduling page") + ' · ' + link(examResources.register,"ETS registration steps") + '</p>' +
    '<h3>Fee waivers and accommodations</h3><p>Eligible candidates may have the fee waived for one Praxis Subject Test. ETS limits waivers and lists the financial aid, enrollment, and documentation requirements. Apply early and review the instructions before paying.</p>' +
    '<p>For disability or health-related accommodations, apply through ETS Disability Services and wait for approval before scheduling. Allow time to gather documentation and receive a decision. For NES, use Pearson’s accommodations process.</p>' +
    '<p>' + link(examResources.waiver,"ETS fee waiver criteria and application") + ' · ' + link(examResources.accommodations,"ETS accommodations") + '</p></section>' +
    '<section class="subsection reading-block"><h2>How to register for NES 516</h2><ol class="refs">' +
    '<li>Open Pearson’s Physical Education (516) page and choose Register Now. Confirm your state accepts this exam for the endorsement you’re pursuing.</li>' +
    '<li>Choose a test center or an available online testing window. Check Pearson’s score-report schedule and alternative testing arrangements before booking.</li>' +
    '<li>Follow Pearson’s score-reporting instructions and confirm the recipients with your program. Use the included Pearson practice test to rehearse the 100-question format.</li></ol>' +
    '<p>' + link(examResources.nes,"Pearson NES 516 registration and score reporting") + ' · ' +
    link(examResources.nesPrepare,"Pearson NES 516 preparation materials") + '</p></section>' +
    '<section class="subsection reading-block"><h2>How to study for Praxis 5091</h2><ol class="refs">' +
    '<li>Start with a diagnostic. Take it without notes and list the concepts you missed or guessed. Use the four ETS categories and their weights to set priorities.</li>' +
    '<li>Study in short, spaced sessions. Read a weak topic, use its video prompt, then explain the idea without notes. End with the lesson quiz and revisit missed concepts several days later.</li>' +
    '<li>Practice PE decisions. Explain why your choice fits the grade band, learning target, and evidence. In ranking questions, identify the barrier and compare how well each choice addresses it.</li>' +
    '<li>Rehearse the real format. Set aside two hours for a 120-question simulation. Use the results to revisit errors by topic. Practice percentages are useful for setting priorities, while Tennessee’s qualifying scores are scaled official scores.</li></ol>' +
    '<p>For test anxiety, rehearse your testing routine, practice pacing, and prepare your ID and test environment in advance. If you get stuck during practice, flag the question, keep moving, and return when time allows.</p>' +
    '<div class="actions">' + button("Take the Diagnostic", "diagnostic", true) + button("Open My Study Plan", "plan") + button("Practice a timed exam", "practice") + '</div>' +
    '<p>' + link(sources.ets[1],sources.ets[0]) + ' · ' + link(examResources.anxiety,"ETS guide to reducing test anxiety") + '</p></section>' +
    '<section class="subsection reading-block"><h2>240 Tutoring with the Carson-Newman discount</h2>' +
    '<p>Carson-Newman’s instructions advertise at least 50% off through the CNU link. Confirm the current checkout price, eligibility, and test coverage before paying. 240 Tutoring lists Praxis 5091. The Praxis subscription includes access to the available Praxis guides in that series, with no separate subscription for each included test.</p>' +
    '<p>Subscribe when you are ready to start. The subscription bills when you enroll and renews monthly until you cancel. Review the renewal date and cancellation instructions when signing up.</p>' +
    '<p>Take the diagnostic and use the personalized study plan. Work through the lessons in the recommended order before jumping into flashcards and quizzes. Use the three included practice-test attempts to check readiness after working through the material.</p>' +
    '<p>Refund terms. The provider requires at least 90% on one of the three matching practice-test attempts before the official exam. If you fail the matching official exam, you may qualify for a refund of up to two months of subscription payments. The provider also requires you to take the exam within 30 days after the qualifying subscription ends and submit an unaltered official score report and request within three months of the failed attempt. Read the full terms before relying on the offer.</p>' +
    '<div class="actions">' + link(examResources.cnu, "Open the CNU discount", "button primary") + '</div>' +
    '<p>' + link(examResources.guide240,"240 Tutoring 5091 guide") + ' · ' + link(examResources.price240,"Billing and cancellation") + ' · ' + link(examResources.terms240,"Full refund terms") + '</p></section>' +
    '<section class="subsection reading-block"><h2>Other commercial prep options</h2><ul class="refs"><li>' +
    link(examResources.studyCom,"Study.com Praxis Physical Education 5091 course") + '</li><li>' +
    link(examResources.mometrix,"Mometrix Praxis Physical Education 5091 resources") + '</li></ul>' +
    '<p>Compare what each option includes, the cost, and any renewal terms before subscribing.</p></section></article></div>';
}

function sourcesPage() {
  return '<div class="narrow">' + intro("Sources and exam information", "ETS sets the exam blueprint. The teaching explanations and practice items here were written for this study guide.") +
    '<section class="panel"><h2>Official exam information</h2><ul class="refs"><li>' +
    link(sources.ets[1], sources.ets[0]) + '</li><li>' +
    link("https://praxis.ets.org/test/physical-education-content-knowledge-5091.html", "ETS test page and practice forms") +
    '</li></ul></section><section class="panel subsection"><h2>Instruction and content references</h2><ul class="refs">' +
    Object.entries(sources).filter(([key]) => key !== "ets").map(([, entry]) => '<li>' + link(entry[1], entry[0]) + '</li>').join("") +
    '</ul></section></div>';
}
function notFound() {
  return intro("Page unavailable", "Choose a lesson from the study guide.") + button("Browse lessons", "study", true);
}
const sessionModes = {
  timed: { title: "Timed practice", quotas: [12, 10, 10, 8], minutes: 40, deferred: true },
  mixed: { title: "Mixed review", quotas: [5, 4, 4, 3] },
};
function freshPracticeQuestions(pool, count, seen) {
  const fresh = shuffled(pool.filter(question => !seen.has(question.key)));
  const used = shuffled(pool.filter(question => seen.has(question.key)));
  // Restart this category’s cycle only after using its remaining unseen items.
  if (fresh.length < count) for (const question of pool) seen.delete(question.key);
  const selected = [...fresh, ...used].slice(0, count);
  for (const question of selected) seen.add(question.key);
  return selected;
}
function begin(mode) {
  let chosen;
  let settings = sessionModes[mode];
  if (quiz) {
    if (quiz.mode === mode) {
      location.hash = "quiz";
      return;
    }
    if (!window.confirm("Replace the practice session currently in progress?")) return;
  }
  if (mode === "diagnostic") {
    settings = { title: "Diagnostic pre-test", deferred: true, full: true };
    chosen = shuffled(assessmentSections.flatMap(section => {
      const pools = shuffled(section.topics).map(id => shuffled(bank.filter(question => question.lesson === id)));
      const rounds = Math.max(...pools.map(pool => pool.length));
      return Array.from({ length: rounds }, (_, index) => pools.map(pool => pool[index]).filter(Boolean))
        .flat().slice(0, peDiagnosticItemsPerSection).map(question => ({ ...question, section: section.id }));
    }));
  } else if (mode === "full") {
    settings = { title: "Full-length exam", minutes: 120, deferred: true, full: true };
    chosen = shuffled(mock);
  } else if (settings) {
    const seen = new Set(saved.seenPractice);
    chosen = shuffled(settings.quotas.flatMap((count, index) =>
      freshPracticeQuestions(bank.filter(q => q.category === index + 1), count, seen)));
    saved.seenPractice = [...seen];
    persist();
  } else if (mode === "statistics") {
    settings = { title: "Statistics and data interpretation" };
    const seen = new Set(saved.seenPractice);
    const kinds = new Map();
    for (const question of statistics) {
      const kind = question.key.split(":")[1];
      if (!kinds.has(kind)) kinds.set(kind, []);
      kinds.get(kind).push(question);
    }
    chosen = shuffled([...kinds.values()].flatMap(pool => freshPracticeQuestions(pool, 2, seen)));
    saved.seenPractice = [...seen];
    persist();
  } else if (mode === "missed") {
    settings = { title: "Missed questions" };
    chosen = shuffled([...bank, ...mock, ...statistics].filter(question => saved.missed.includes(question.key)));
  } else {
    const [type, key] = mode.split(":");
    const lesson = type === "lesson" ? lessons.find(item => item.id === key) : null;
    const category = type === "category" ? categories.find(item => item.id === Number(key)) : null;
    if (!lesson && !category) return;
    settings = { title: lesson?.title || category.short };
    chosen = lesson ? shuffled(reviewQuestions(lesson)) : shuffled(bank.filter(question => question.category === category.id));
  }
  if (!chosen.length) return;
  quiz = {
    ...settings, mode, id:globalThis.crypto?.randomUUID?.()||String(Date.now()), questions: chosen.map(q => ({ ...q, options: shuffled(q.choices) })),
    index: 0, answers: [], selected: null, flags: {},
    deadline: settings.minutes ? Date.now() + settings.minutes * 60_000 : null,
  };
  results = null;
  saveSession();
  window.tleUsage?.assessment("started", peUsagePracticePage(mode));
  if (location.hash === "#quiz") render();
  else location.hash = "quiz";
}
function peUsagePracticePage(mode) {
  return mode === "full" ? "exam-practice" : mode === "diagnostic" ? "diagnostic" : "practice";
}
function quizPage() {
  if (!quiz) return intro("Practice session", "Choose a practice set to begin or resume from the practice page.") + button("Choose practice", "practice", true);
  if (quiz.mode === "full") return fullExamSession("praxis-5091",quiz);
  const item = quiz.questions[quiz.index];
  const response = quiz.answers[quiz.index];
  const reviewed = !quiz.full && typeof response === "string";
  const answered = quiz.answers.filter(value => typeof value === "string").length;
  const correct = item.choices[0];
  const showFeedback = reviewed && !quiz.deferred;
  return '<div class="narrow"><section class="lesson"><div class="quizbar"><span>' + html(quiz.title) +
    '</span><h2 data-exam-start-heading tabindex="-1" aria-describedby="pe-question-prompt">Question ' + (quiz.index + 1) + ' of ' + quiz.questions.length +
    '</h2>' + (quiz.deadline ? '<span id="clock" aria-label="Time remaining"></span>' : '') + '</div>' +
    '<progress max="' + quiz.questions.length + '" value="' + answered + '" aria-label="Questions answered"></progress>' +
    '<form id="answer-form"><fieldset style="border:0;padding:0;margin:0;min-width:0"><legend class="question" id="pe-question-prompt">' + html(item.prompt) + '</legend>' +
    item.options.map((option, index) => {
      const status = showFeedback && option === correct ? " correct" : showFeedback && option === response ? " missed" : "";
      return '<label class="choice' + status + '"><input type="radio" name="choice" value="' + index +
        '"' + ((quiz.full ? response === option : reviewed ? response === option : quiz.selected === index) ? ' checked' : '') +
        (reviewed ? ' disabled' : quiz.full ? '' : ' required') + '><span>' + html(option) + '</span></label>';
    }).join("") + '</fieldset>' +
    (showFeedback ? '<p class="feedback" role="status">' + explainAnswer(item, response === correct) + '</p>' : '') +
    (quiz.full ? '<div class="actions"><button type="button" class="button" data-jump="' +
      (quiz.index - 1) + '"' + (quiz.index === 0 ? ' disabled' : '') + '>Previous</button>' +
      '<button type="button" class="button" data-flag aria-pressed="' + Boolean(quiz.flags[quiz.index]) + '">' +
      (quiz.flags[quiz.index] ? 'Flagged for review' : 'Flag for review') + '</button>' +
      (quiz.index < quiz.questions.length - 1 ? '<button class="button primary" type="button" data-jump="' +
        (quiz.index + 1) + '">Next question</button>' : '') +
      '<button type="button" class="button" data-finish>Submit assessment</button></div>' + examAnnouncement() + reviewNav(answered) :
    '<div class="actions">' + (reviewed ? '<button type="button" class="button primary" data-next>' +
      (quiz.index + 1 === quiz.questions.length ? 'See results' : 'Next question') + '</button>' :
      '<button class="button primary" type="submit">' + (quiz.deferred ? (quiz.index + 1 === quiz.questions.length ? 'Finish practice' : 'Next question') : 'Check answer') +
      '</button>') + '</div>') + '</form></section></div>';
}
function reviewNav(answered) {
  return '<details class="subsection"><summary>' + answered + ' of ' + quiz.questions.length +
    ' answered · ' + Object.values(quiz.flags).filter(Boolean).length + ' flagged</summary>' +
    '<div class="question-nav">' + quiz.questions.map((_, index) => '<button type="button" class="button" data-jump="' +
      index + '" aria-label="Question ' + (index + 1) + (quiz.flags[index] ? ', flagged' : '') +
      (quiz.answers[index] ? ', answered' : ', unanswered') + '"' + (quiz.index === index ? ' aria-current="step"' : '') +
      '>' + (index + 1) + (quiz.flags[index] ? ' ⚑' : '') + '</button>').join("") + '</div></details>';
}
function jump(index) {
  if (!quiz || index < 0 || index >= quiz.questions.length) return;
  quiz.index = index;
  saveSession();
  render();
  (main.querySelector("[data-exam-start-heading]") ?? main).focus();
}
function advance() {
  if (quiz.index + 1 >= quiz.questions.length) {
    finish();
    return;
  }
  quiz.index++;
  quiz.selected = null;
  saveSession();
  render();
  main.focus();
}
function finish() {
  const scored = quiz.questions.map((item, index) => ({
    ...item, response: quiz.answers[index], correct: quiz.answers[index] === item.choices[0],
  }));
  const missed = new Set(saved.missed);
  scored.forEach(item => {
    if (item.correct) missed.delete(item.key);
    else missed.add(item.key);
  });
  saved.missed = [...missed];
  results = {
    title: quiz.title,
    mode: quiz.mode,
    ...(quiz.mode==="full"?{id:quiz.id||String(quiz.deadline),flags:quiz.flags}:{}),
    completedAt: Date.now(),
    items: scored,
    right: scored.filter(item => item.correct).length,
    total: scored.length,
    timedOut: quiz.deadline !== null && Date.now() >= quiz.deadline,
  };
  if (quiz.mode === "diagnostic") keepDiagnosticSummary("praxis-5091", praxisPeDiagnosticSummary(results));
  if (quiz.mode === "diagnostic" || quiz.mode === "full") {
    const sections = assessmentSections.map(section => {
      const items = scored.filter(item => item.section === section.id ||
        (!item.section && (section.topics.includes(item.lesson) || mock.find(question => question.key === item.key)?.section === section.id)));
      const errors = new Map();
      for (const item of items.filter(item => !item.correct)) {
        errors.set(item.lesson, (errors.get(item.lesson) || 0) + 1);
      }
      return { id: section.id, title: section.title, total: items.length, right: items.filter(item => item.correct).length,
        review: [...errors].sort((a, b) => b[1] - a[1]).map(([id]) => id) };
    });
    if (sections.reduce((total, section) => total + section.total, 0) === scored.length) {
      saved.assessments = { ...saved.assessments, [quiz.mode]: {
        finishedAt: Date.now(), right: results.right, total: results.total, sections,
        unanswered: scored.filter(item => item.response == null).length,
      } };
    }
    saved.lastAssessmentResult = results;
  }
  saved.attempts = [...saved.attempts, { right: results.right, total: results.total }].slice(-25);
  persist();
  window.tleUsage?.assessment("submitted", peUsagePracticePage(quiz.mode));
  quiz = null;
  saveSession();
  location.hash = "results";
}
function resultPage(report = results || saved.lastAssessmentResult) {
  if (!report) return notFound();
  if (report.mode==="full") return fullPhysicalExamResults("praxis-5091",report);
  const sections = categories.map(category => {
    const subset = report.items.filter(item => item.category === category.id);
    if (!subset.length) return "";
    return '<li>' + html(category.short) + ': ' + subset.filter(item => item.correct).length + ' of ' + subset.length +
      ' correct · <a href="#study/' + category.id + '">Review lessons</a></li>';
  }).join("");
  const diagnostic = report.mode === "diagnostic" || report.title.toLowerCase().includes("diagnostic");
  const overview = diagnostic ? examResultsIntro : intro;
  return '<div class="narrow">' + overview(report.title + " results", (report.timedOut ? "Time expired. " : "") + report.right +
    " of " + report.total + " correct. Review the explanations and revisit any topics you missed.") +
    (diagnostic ? diagnosticReviewActions() : "") +
    '<section class="panel"><h2>Results by category</h2><ul class="refs">' + sections +
    '</ul><div class="actions">' + button("Open my study plan", "plan", true) + button("More practice", "practice") + '</div></section>' +
    (diagnostic ?
      diagnosticResultsBySection(praxisPeDiagnosticSummary(report)) +
      diagnosticNextSteps("praxis-5091", praxisPeDiagnosticSummary(report)) +
      individualDiagnosticPlan("praxis-5091", praxisPeDiagnosticSummary(report)) : '') +
    '<section class="panel subsection"><h2 id="diagnostic-answer-review">Question review</h2><ol class="quiz-results">' +
    report.items.map(item => '<li><p class="result-prompt">' + html(item.prompt) + '</p><p>' + (item.correct ? 'Correct' : item.response == null ? 'Skipped' : 'Incorrect') +
      ' · Your answer: ' + html(item.response || 'Unanswered') + '</p><p>Correct answer: ' +
      sentence(item.choices[0]) + ' ' + html(item.explanation) + '</p><a href="#' + topicRoute(topicById.get(item.lesson)) +
      '">Study ' + html(topicById.get(item.lesson).title) + '</a></li>').join("") + '</ol></section></div>';
}
function tick() {
  if (!quiz?.deadline) return;
  const seconds = Math.max(0, Math.ceil((quiz.deadline - Date.now()) / 1000));
  const element = document.querySelector("#clock");
  if (element) element.textContent = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0") + " remaining";
  if (!seconds) finish();
}
function render() {
  clearInterval(clock);
  const route = location.hash.slice(1) || "licensure";
  const [page, id, detail, topic, activity, subpage, subId, child] = route.split("/");
  const state = licensureStates.find(state => state.slug === page);
  const endorsement = state?.endorsements.find(endorsement => endorsement.slug === id);
  const earlyChildhood = endorsement?.slug === "integrated-early-childhood";
  const praxis5025Page = earlyChildhood && detail === praxis5025Exam;
  const literacyPage = endorsement?.slug === "elementary-education" && detail === "literacy";
  const elementaryChoicePage = endorsement?.slug === "elementary-education" && detail === "exam-choice";
  const praxisReadingPage = endorsement?.slug === "elementary-education" && detail === "praxis-5205";
  const readingSection = praxisReadingPage ? [...praxisReadingSections, praxisAcrossCategories].find(section => section.id === topic) : null;
  const praxisContentTopic = praxis5205TopicFor(readingSection, activity);
  const praxisFreshCheck = praxisReadingPage && praxisContentTopic && subpage === "fresh-check" && (!subId || subId === "alternate") && !child;
  const nes113Page = endorsement?.slug === "elementary-education" && detail === nes113Exam;
  const nes114Page = endorsement?.slug === "elementary-education" && detail === nes114Exam;
  const nesReadingPage = endorsement?.slug === "elementary-education" && detail === "nes-890";
  const nesReadingSection = nesReadingPage ? nesReadingSections.find(section => section.id === topic) : null;
  const nes890Objective = nesReadingPage && topic?.startsWith("objective-")
    ? nes890Objectives.find(objective => topic === "objective-" + objective.id) : null;
  const nes890Topic = nes890Objective?.topics.find(([id]) => id === activity);
  const praxis5002Page = endorsement?.slug === "elementary-education" && detail === praxis5002Exam;
  const praxis5002Section = praxis5002Page && praxis5002Sections.find(section => section.id === topic);
  const praxis5003Page = endorsement?.slug === "elementary-education" && detail === praxis5003Exam;
  const praxis5003Category = praxis5003Page && praxis5003Sections.find(section => section.id === topic);
  const praxis5003Skill = praxis5003Category && subpage === "skill" ? praxis5003SkillLessons.get(subId) : null;
  const praxis5004Page = endorsement?.slug === "elementary-education" && detail === praxis5004Exam;
  const praxis5004Category = praxis5004Page && praxis5004Sections.find(section => section.id === topic);
  const praxis5005Page = endorsement?.slug === "elementary-education" && detail === praxis5005Exam;
  const praxis5005Category = praxis5005Page && praxis5005Sections.find(section => section.id === topic);
  const literacyExam = praxisReadingPage || nes113Page || nes114Page || nesReadingPage || praxis5002Page || praxis5003Page || praxis5004Page || praxis5005Page || praxis5025Page ? detail : null;
  const literacyTool = literacyExam && ["practice", "progress", "registration"].includes(topic) ? topic :
    earlyChildhood && detail === nes109Exam && topic === "practice" ? "practice" : null;
  const practiceExam = literacyTool === "practice" ? literacyExam || nes109Exam : null;
  const elementaryReadingSection = (readingSection === praxisAcrossCategories ? null : readingSection) || nesReadingSection || nes890Objective?.section;
  const praxis5025Lesson = praxis5025Page && praxis5025Catalog.find(item => item.id === activity && item.section.id === topic);
  if (praxis5025Lesson) rememberLiteracyTopic(praxis5025Exam, praxis5025Lesson.id, topic);
  if (praxisContentTopic || nes890Topic) {
    rememberLiteracyTopic(detail, (praxisContentTopic || nes890Topic)[0], elementaryReadingSection?.id);
  } else if (elementaryReadingSection && (!activity || /^topic-[1-9]\d*$/.test(activity))) {
    rememberElementaryLesson(detail, elementaryReadingSection.id);
  }
  const nesReadingAssessmentKey = "nes-890-" + topic;
  const nesReadingAssessment = nesReadingPage && Object.hasOwn(readingAssessments, nesReadingAssessmentKey) ? readingAssessments[nesReadingAssessmentKey] : null;
  const nes109FreshCheck = page === "diagnostic-check" && id === nes109Exam;
  const directoryPage = page === "licensure" || Boolean(state) || nes109FreshCheck;
  const peEndorsementPage = Boolean(endorsement?.study);
  const sharedPage = peEndorsementPage || ["exams", "register", "account", "main"].includes(page);
  const nesPage = page === "nes";
  document.title = page === "exam-coverage" ? "Practice Exam Coverage and Targeted Sets | Teacher Licensure Exams" : praxisFreshCheck ? "Fresh Check for " + praxisContentTopic[1] + " | Teacher Licensure Exams" : literacyTool ? literacyStudyRoutes[literacyExam || nes109Exam].name + " " + ({practice: "Practice", progress: "Study Plan", registration: "Registration and Study"})[literacyTool] + " | Teacher Licensure Exams" : praxisReadingPage ? ((topic === "assessment-instruction" && activity === "workshop" ? "Open Response Preparation" : praxisContentTopic?.[1]) || readingSection?.title ||
    (Object.hasOwn(readingAssessments, topic) && readingAssessments[topic].guide === praxisReadingGuide ? readingAssessments[topic].title : "Praxis 5205 Study Guide")) + " | Teacher Licensure Exams" :
    praxis5005Page ? ((child === "visual-lab" && praxis5005MediaLabs[subId]?.[0]) || readingAssessments[praxis5005Exam + "-" + topic]?.title || (subpage === "skill" && praxis5005Lessons.get(subId)?.title) || praxis5005Topics[activity] ||
      praxis5005Category?.title || (topic === "topics" ? "Praxis 5005 Study Topics" : "Praxis 5005 Science Guide")) + " | Teacher Licensure Exams" :
    praxis5004Page ? ((child === "study-lab" && praxis5004StudyLabs[subId]?.title) || readingAssessments[praxis5004Exam + "-" + topic]?.title || (subpage === "skill" && praxis5004Lessons.get(subId)?.title) || praxis5004Topics[activity] ||
      praxis5004Category?.title || (topic === "topics" ? "Praxis 5004 Study Topics" : "Praxis 5004 Social Studies Guide")) + " | Teacher Licensure Exams" :
    praxis5003Page ? (readingAssessments[praxis5003Exam + "-" + topic]?.title ||
      (praxis5003Skill && child === "model-lab" && praxis5003FoundationLabs[subId]?.title) || praxis5003Skill?.title || praxis5003Topics[activity] ||
      praxis5003Category?.title || (topic === "topics" ? "Praxis 5003 Study Topics" : "Praxis 5003 Mathematics Study Guide")) + " | Teacher Licensure Exams" :
    praxis5002Page ? (readingAssessments[praxis5002Exam + "-" + topic]?.title ||
      (praxis5002Section && subpage === "study-lab" && praxis5002FoundationsLabs[activity]?.title) || (praxis5002Section && praxis5002Lessons[activity]?.[0]) ||
      praxis5002Section?.title || (topic === "topics" ? "Praxis 5002 Study Topics" : "Praxis 5002 Study Guide")) + " | Teacher Licensure Exams" :
    nes113Page ? nes113Title(topic, activity, subpage) + " | Teacher Licensure Exams" :
    nes114Page ? nes114Title(topic, activity) + " | Teacher Licensure Exams" :
    nesReadingPage ? (nesReadingAssessment?.title ||
      (nes890Topic && subpage === "study-lab" && nes890FoundationLabs[nes890Topic[0]]?.title) || nes890Topic?.[1] || nes890Objective?.title || nesReadingSection?.title || "NES 890 Study Guide") + " | Teacher Licensure Exams" :
    earlyChildhood ? earlyChildhoodTitle(detail,topic,activity) + " | Teacher Licensure Exams" :
    elementaryChoicePage ? "Which Exam Should I Take? | Elementary Education K–5" :
    literacyPage ? "Elementary Literacy | Teacher Licensure Exams" :
    page === "account" ? "Account | Teacher Licensure Exams" :
    endorsement ? endorsement.title + " | Teacher Licensure Exams" :
    directoryPage ? "Teacher Licensure Exams" : "PE Teacher Licensure Study Guide";
  document.querySelectorAll("[data-pe-nav]").forEach(item => {
    item.hidden = page === "account" || directoryPage && !peEndorsementPage;
  });
  document.querySelectorAll("[data-praxis-nav]").forEach(item => {
    item.hidden = nesPage || directoryPage || sharedPage;
  });
  document.querySelectorAll("[data-nes-nav]").forEach(item => {
    item.hidden = !nesPage;
  });
  document.querySelectorAll("[data-science-calculator-nav]").forEach(item => { item.hidden = !praxis5005Page; });
  document.querySelectorAll("[data-literacy-nav]").forEach(item => {
    const target = item.dataset.literacyNav;
    item.hidden = !literacyExam;
    if (literacyExam) item.href = "#" + literacyStudyRoutes[literacyExam].route + "/" + target;
    const active = target === "topics" ? topic === "topics" || Boolean(readingSection || ((nes113Page || nes114Page) && topic?.startsWith("competency-")) || nesReadingSection || nes890Objective || praxis5002Section || praxis5003Category || praxis5004Category || praxis5005Category || praxis5025Lesson || (praxis5025Page && praxis5025Sections.some(section => section.id === topic))) :
      topic === target || target === "practice" && ["diagnostic", "full-exam"].includes(topic);
    if (literacyExam && active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  const sourcesLink = document.querySelector("#exam-sources");
  sourcesLink.hidden = page === "account" || directoryPage && !endorsement?.study;
  sourcesLink.href = nesPage ? "#nes/about" : "#sources";
  const nesNav = { study: "nes-study", domain: "nes-study", lesson: "nes-study",
    competency: "nes-study", "competency-review": "nes-study", workbook: "nes-study",
    practice: "nes-practice", diagnostic: "nes-practice", checkpoint: "nes-practice", mixed: "nes-practice", results: "nes-practice",
    session: "nes-practice", review: "nes-practice", missed: "nes-practice",
    progress: "nes-progress" };
  const navPage = nesPage ? nesNav[id] ?? "nes" : ["lesson", "concept", "pe-workbook"].includes(page) ? "study" : ["quiz", "results", "diagnostic", "assistive-technology", "exam-practice"].includes(page) ? "practice" : page;
  document.querySelectorAll("[data-nav]").forEach(a => {
    if (a.dataset.nav === navPage) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
    if (a.dataset.nav === "account") {
      const context = literacyExam || (nes109FreshCheck || earlyChildhood && detail === nes109Exam ? nes109Exam : null) || (nes113Page ? nes113Exam : null) || (endorsement?.slug === "elementary-education" ? "elementary" :
        peEndorsementPage || page === "exams" || page === "register" ? "physical-education" :
        nesPage ? "nes-516" : !directoryPage ? "praxis-5091" : "");
      a.href = page === "account" ? "#" + route : "#account" + (context ? "/" + context : "");
    }
  });
  if (page === "study") selectedCategory = categories.some(category => category.id === Number(id)) ? Number(id) : 0;
  const pages = { licensure: licensureHome, exams: peExamHome, home, study, diagnostic: praxisPeDiagnosticPage, "pe-workbook": () => peWorkbookCrosswalk(false), practice, plan, account: () => accountPage(id), register: registrationPage, sa: saPage, "exam-practice": examPractice, "assistive-technology": rankingPage, sources: sourcesPage, credits: contentCredits, quiz: quizPage, results: resultPage, "assessment-results": () => resultPage(saved.lastAssessmentResult) };
  main.innerHTML = literacyTool === "practice" ? literacyPracticeView(practiceExam, activity) :
    literacyTool === "progress" ? literacyProgressPage(literacyExam) :
    literacyTool === "registration" ? literacyRegistrationPage(literacyExam) :
    nes113Page ? nes113PageContent(topic, activity, subpage) :
    nes114Page ? nes114PageContent(topic, activity, subpage) :
    praxis5005Page ? praxis5005PageContent(topic, activity, subpage === "skill" ? (subId || "unknown") : undefined, child) :
    praxis5004Page ? praxis5004PageContent(topic, activity, subpage === "skill" ? (subId || "unknown") : undefined, child) :
    praxis5003Page ? praxis5003PageContent(topic, activity, subpage === "skill" ? (subId || "unknown") : undefined, child) :
    praxis5002Page ? praxis5002TopicPage(topic, activity, subpage, subId, child) :
    praxisReadingPage && topic === "topics" ? praxis5205TopicIndex() :
    nesReadingPage && topic === "topics" ? nes890ObjectiveIndex() :
    nes890Objective && (!activity || nes890Topic) ? nes890ObjectivePage(nes890Objective, nes890Topic, subpage) :
    praxisFreshCheck ? praxis5205FreshCheckPage(readingSection, praxisContentTopic, subId === "alternate") :
    praxisReadingPage ? praxisReadingPageContent(topic, activity, readingSection, praxisContentTopic) :
    nesReadingAssessment ? readingAssessmentPage(nesReadingAssessmentKey, activity) :
    nesReadingPage ? (topic ? (nesReadingSection ? nesReadingLesson(nesReadingSection) : notFound()) : nesReadingHome()) :
    earlyChildhood ? earlyChildhoodPage(detail,topic,activity) :
    elementaryChoicePage ? elementaryExamChoice(state) :
    state ? (literacyPage ? elementaryLiteracyPage(state) : id ? endorsementPage(state, endorsement) : licensureHome(state)) :
    nesPage ? nesRoute(id, detail) : page === "lesson" ? lessonPage(lessons.find(lesson => lesson.id === id)) :
    page === "concept" ? conceptPage(concepts.find(concept => concept.id === id)) :
    page === "exam-coverage" ? examCoveragePage(id, detail, topic) :
    page === "diagnostic-check" ? diagnosticFollowupPage(id, route.split("/").slice(2).join("/")) :
    Object.hasOwn(pages, page) ? pages[page]() : notFound();
  if (["practice", "exam-practice", "plan"].includes(page) && quiz) {
    main.insertAdjacentHTML("afterbegin", '<p class="panel">A practice session is in progress. ' + button("Resume practice", "quiz") + '</p>');
  }
  formatStudyHeadings(main);
  document.title = titleCaseHeading(document.title);
  window.tleUsage?.pageRendered(route);
  if (nesPage && id === "session" && detail === "exam") {
    tickNesExam();
    if (saved.nes.assessments?.sessions.exam) clock = setInterval(tickNesExam, 1000);
  }
  if (page === "quiz" && quiz?.deadline) {
    tick();
    if (quiz) clock = setInterval(tick, 1000);
  }
  if (literacyTool === "practice" && activity === "session" && tickLiteracyPractice(practiceExam)) {
    clock = setInterval(() => tickLiteracyPractice(practiceExam), 1000);
  }
  const timedReadingKey = praxisReadingPage && topic === "full-exam" ? "full-exam" :
    praxis5002Page && topic === "full-exam" ? "praxis-5002-full-exam" :
    praxis5003Page && topic === "full-exam" ? "praxis-5003-full-exam" :
    praxis5005Page && topic === "full-exam" ? "praxis-5005-full-exam" :
    praxis5004Page && topic === "full-exam" ? "praxis-5004-full-exam" :
    nes113Page && topic === "full-exam" ? nes113FullKey :
    nes114Page && topic === "full-exam" ? nes114FullKey :
    praxis5025Page && topic === "full-exam" ? praxis5025FullKey :
    earlyChildhood && detail === nes109Exam && topic === "full-exam" ? nes109FullKey :
    nesReadingAssessment?.minutes ? nesReadingAssessmentKey : null;
  if (timedReadingKey && activity === "session" && tickReadingAssessment(timedReadingKey)) {
    clock = setInterval(() => tickReadingAssessment(timedReadingKey), 1000);
  }
}
function updatePlan(id, field, value) {
  saved.plan[id] = { ...saved.plan[id], [field]: value };
  persist();
}
main.addEventListener("input", event => {
  if (event.target.id === "lesson-search") {
    search = event.target.value;
    const results = document.querySelector("#topic-results");
    results.innerHTML = topicRows();
    formatStudyHeadings(results);
  }
});
main.addEventListener("change", event => {
  const item = event.target;
  if (item.id === "category-filter") {
    selectedCategory = Number(item.value);
    history.replaceState(null, "", selectedCategory ? "#study/" + selectedCategory : "#study");
    const results = document.querySelector("#topic-results");
    results.innerHTML = topicRows();
    formatStudyHeadings(results);
  }
  if (item.dataset.field) updatePlan(item.dataset.lesson, item.dataset.field, item.type === "checkbox" ? item.checked : item.value);
  if (item.form?.id === "nes-checkpoint" && item.type === "radio" && item.checked) {
    const index = Number(item.name.slice(4));
    saved.nes.checkpointDraft[index] = Number(item.value);
    persist();
  }
  if (item.form?.id === "nes-assessment-answer" && item.name === "answer" && item.checked) {
    const mode = location.hash.split("/")[2];
    if (mode !== "mixed") {
      saveNesAssessmentAnswer(mode, Number(item.value));
      const summary = main.querySelector(".page-intro p");
      const session = saved.nes.assessments?.sessions[mode];
      if (summary && session) summary.textContent = "Question " + (session.index + 1) + " of " +
        session.order.length + " · " + Object.keys(session.answers).length + " answered";
    }
  }
  if (item.name === "choice" && quiz) {
    quiz.selected = Number(item.value);
    if (quiz.full) {
      quiz.answers[quiz.index] = quiz.questions[quiz.index].options[quiz.selected];
      saveSession();
      const progress = main.querySelector("progress");
      if (progress) progress.value = quiz.answers.filter(value => typeof value === "string").length;
    }
  }
});
main.addEventListener("click", event => {
  const nesAnswer = event.target.closest("[data-nes-answer]");
  if (nesAnswer && !nesAnswer.hasAttribute("aria-disabled")) {
    if (location.hash === "#nes/missed") {
      answerNesMissed(nesAnswer);
      return;
    }
    const [branch, kind, id] = location.hash.slice(1).split("/");
    if (branch === "nes" && kind === "mixed" && id === "previous") {
      const answers = saved.nes.mixedAnswers ??= {};
      const index = Number(nesAnswer.dataset.nesQuestion);
      recordNesReview(nesMissedQueue(), "earlier-mixed", index, Number(nesAnswer.dataset.nesAnswer));
      answers[index] = Number(nesAnswer.dataset.nesAnswer);
      answerNesQuestion(nesAnswer, nesMixedPractice[index].slice(1));
      persist();
      updateNesMixedCount();
    } else if (branch === "nes" && (kind === "lesson" || kind === "competency-review")) {
      const lesson = nesLessonById.get(kind === "lesson" ? id : nesAnswer.dataset.nesReviewLesson);
      const index = Number(nesAnswer.dataset.nesQuestion);
      const questions = lesson ? (kind === "lesson" ? nesLessonQuestions(lesson) : lesson.questions) : [];
      if (questions[index]) {
        const answers = saved.nes.lessons[lesson.id] ??= {};
        recordNesReview(nesMissedQueue(), lesson.id, index, Number(nesAnswer.dataset.nesAnswer));
        answers[index] = Number(nesAnswer.dataset.nesAnswer);
        answerNesQuestion(nesAnswer, questions[index]);
        persist();
        if (kind === "competency-review") updateNesCompetencyCount(id);
        else updateNesLessonCount(lesson);
      }
    }
    return;
  }
  const trigger = event.target.closest("button");
  if (!trigger) return;
  if (trigger.dataset.nesGo) {
    const target = document.getElementById(trigger.dataset.nesGo);
    target?.focus();
    target?.scrollIntoView({ block: "start" });
    return;
  }
  if (trigger.dataset.nesStart) {
    startNesAssessment(trigger.dataset.nesStart);
    return;
  }
  if (trigger.dataset.nesStep !== undefined || trigger.dataset.nesJump !== undefined || trigger.hasAttribute("data-nes-finish")) {
    const mode = location.hash.split("/")[2];
    const session = saved.nes.assessments?.sessions[mode];
    if (!session) return;
    if (session.deadline && session.deadline <= Date.now()) {
      finishNesAssessment(mode);
    } else if (trigger.hasAttribute("data-nes-finish")) {
      const remaining = session.order.length - Object.keys(session.answers).length;
      if (!remaining || window.confirm("Submit with " + remaining + " unanswered questions?")) finishNesAssessment(mode);
    } else {
      const next = trigger.dataset.nesJump !== undefined ? Number(trigger.dataset.nesJump) :
        session.index + Number(trigger.dataset.nesStep);
      session.index = Math.max(0, Math.min(session.order.length - 1, next));
      persist();
      render();
      window.scrollTo(0, 0);
      (main.querySelector("[data-exam-start-heading]") ?? main).focus({ preventScroll: true });
    }
    return;
  }
  if (trigger.hasAttribute("data-nes-mixed-retry")) {
    saved.nes.mixedAnswers = {};
    persist();
    render();
    main.querySelector("[data-nes-answer]")?.focus();
    return;
  }
  if (trigger.hasAttribute("data-nes-competency-retry")) {
    const code = location.hash.split("/")[2];
    const lessons = nesCompetencyLessons.filter(lesson => lesson.code === code);
    if (lessons.some(lesson => nesLessonAnswered(lesson, lesson.questions).length) &&
        window.confirm("Restart the core questions in this competency review?")) {
      lessons.forEach(lesson => {
        const answers = saved.nes.lessons[lesson.id];
        if (answers) lesson.questions.forEach((_, index) => { delete answers[index]; });
      });
      persist();
      render();
      main.querySelector("[data-nes-answer]")?.focus();
    }
    return;
  }
  if (trigger.dataset.nesRetry) {
    delete saved.nes.lessons[trigger.dataset.nesRetry];
    persist();
    render();
    main.querySelector("[data-nes-answer]")?.focus();
    return;
  }
  if (trigger.dataset.accountAction) {
    account?.action(trigger.dataset.accountAction).catch(() => {
      const status = main.querySelector('[role="status"]');
      if (status) status.textContent = "Could not reach the account service. Try again.";
    });
    return;
  }
  if (trigger.dataset.checkAnswer !== undefined) answerConceptQuestion(trigger);
  if (trigger.hasAttribute("data-anatomy-open")) main.querySelector("#anatomy-prompt")?.focus();
  if (trigger.dataset.anatomyPlate) {
    startAnatomyRound(trigger.dataset.anatomyPlate);
    refreshAnatomy(true);
  }
  if (trigger.dataset.anatomyGuess !== undefined && anatomyRound.response === null) {
    anatomyRound.response = Number(trigger.dataset.anatomyGuess);
    if (anatomyRound.response === anatomyRound.order[anatomyRound.index]) anatomyRound.correct++;
    refreshAnatomy(false);
  }
  if (trigger.hasAttribute("data-anatomy-next") && anatomyRound.response !== null) {
    anatomyRound.index++;
    anatomyRound.response = null;
    const next = anatomyRound.order[anatomyRound.index];
    if (next !== undefined) anatomyRound.choices = anatomyChoices(anatomyPractice[anatomyRound.plateId], next);
    refreshAnatomy(true);
  }
  if (trigger.dataset.start) begin(trigger.dataset.start);
  if (trigger.hasAttribute("data-next") && quiz) advance();
  if (trigger.hasAttribute("data-jump")) jump(Number(trigger.dataset.jump));
  if (trigger.hasAttribute("data-flag") && quiz) {
    quiz.flags[quiz.index] = !quiz.flags[quiz.index];
    saveSession();
    render();
    main.querySelector("[data-flag]")?.focus();
    const status = main.querySelector("[data-exam-announcement]");
    const message = "Question " + (quiz.index + 1) + (quiz.flags[quiz.index] ? " flagged." : " flag removed.");
    if (status) requestAnimationFrame(() => { status.textContent = message; });
  }
  if (trigger.hasAttribute("data-finish") && quiz) {
    const remaining = quiz.questions.length - quiz.answers.filter(value => typeof value === "string").length;
    if (!remaining || window.confirm("Submit with " + remaining + " unanswered questions?")) finish();
  }
  if (trigger.dataset.complete) {
    const id = trigger.dataset.complete;
    const done = !saved.plan[id]?.done;
    updatePlan(id, "done", done);
    trigger.textContent = done ? "Lesson complete" : "Mark complete";
    trigger.setAttribute("aria-pressed", String(done));
  }
});
function answerPracticeQuestion() {
  if (!quiz || quiz.full || quiz.answers[quiz.index] !== undefined || !Number.isInteger(quiz.selected)) return;
  const item = quiz.questions[quiz.index];
  const response = item.options[quiz.selected];
  quiz.answers[quiz.index] = response;
  if (!quiz.deferred) {
    recordPracticeAnswer(item, response === item.choices[0]);
    persist();
  }
  saveSession();
  if (quiz.deferred) advance();
  else {
    render();
    main.querySelector("[data-next]")?.focus();
  }
}

main.addEventListener("submit", event => {
  if (event.target.id === "nes-assessment-answer") {
    event.preventDefault();
    if (location.hash !== "#nes/session/mixed") return;
    const choice = new FormData(event.target).get("answer");
    const session = saved.nes.assessments?.sessions.mixed;
    if (choice !== null && session && session.answers[session.index] === undefined) {
      saveNesAssessmentAnswer("mixed", Number(choice));
      render();
      (main.querySelector('[data-nes-step="1"]:enabled') ?? main.querySelector("[data-nes-finish]"))?.focus();
    }
    return;
  }
  if (event.target.id === "nes-checkpoint") {
    event.preventDefault();
    const formData = new FormData(event.target);
    const responses = nesCheckpoint.map((_, index) => formData.get("nes-" + index));
    if (responses.every(response => response !== null)) {
      const queue = nesMissedQueue();
      saved.nes.checkpointResult = responses.map(Number);
      saved.nes.checkpointResult.forEach((answer, index) => recordNesReview(queue, "checkpoint", index, answer));
      saved.nes.checkpointDraft = {};
      persist();
      location.hash = "nes/results";
    }
    return;
  }
  if (event.target.dataset.accountForm) {
    event.preventDefault();
    account?.submit(event.target);
    return;
  }
  if (event.target.dataset.ranking !== undefined) {
    event.preventDefault();
    scoreRanking(event.target);
    return;
  }
  if (event.target.id === "concept-check") {
    event.preventDefault();
    return;
  }
  if (event.target.id !== "answer-form" || !quiz) return;
  event.preventDefault();
  answerPracticeQuestion();
});
main.addEventListener("toggle", event => {
  const details = event.target;
  if (!details.open || !details.dataset.video) return;
  const holder = details.querySelector(".video-player");
  if (holder.firstChild) return;
  const [title, , id, , start] = videoCatalog[details.dataset.video];
  const iframe = document.createElement("iframe");
  iframe.title = title;
  iframe.src = "https://www.youtube-nocookie.com/embed/" + id + (start ? "?start=" + start : "");
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  holder.append(iframe);
}, true);
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener("hashchange", () => {
  render();
  window.scrollTo(0, 0);
  const examHeading = main.querySelector("[data-exam-result-heading], [data-exam-start-heading], #reading-exam-item");
  (examHeading ?? main).focus({ preventScroll: true });
  if (!examHeading) focusElementaryTopic();
});
render();
focusElementaryTopic();
account?.connect();

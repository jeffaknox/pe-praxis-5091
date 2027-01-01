"use strict";

const allNesLessons = [...nesLessons, ...nesCompetencyLessons]
  .sort((a, b) => a.code.localeCompare(b.code));
const nesLessonById = new Map(allNesLessons.map(lesson => [lesson.id, lesson]));
const nesInstructionLessons = [
  "differentiation-in-physical-education", "accommodations-and-access-in-pe",
  "instructional-feedback-in-pe", "classroom-management-in-pe",
].map(id => nesLessonById.get(id));

const nesFocusedGroups = {
  "territorial-games-and-tactics": [
    "basketball-skills-and-tactics",
    "soccer-skills-and-tactics",
    "flag-football-and-ultimate",
    "field-hockey-lacrosse-handball"
  ],
  "net-wall-striking-and-target": [
    "volleyball-skills-and-rotation",
    "tennis-and-pickleball",
    "golf-and-target-games",
    "badminton-table-tennis"
  ],
  "sport-tactics-and-officiating-cases": [
    "softball-and-baseball",
    "cricket-archery-cycling"
  ],
  "outdoor-aquatic-and-recreation": [
    "swimming-strokes-and-water-safety",
    "track-field-and-relay-skills",
    "outdoor-orienteering-and-adventure"
  ],
  "body-systems-and-energy": [
    "skeletal-muscular-anatomy",
    "cardiorespiratory-and-energy-systems",
    "biomechanics-force-motion"
  ],
  "fitness-components-and-training": [
    "muscular-strength-endurance-flexibility",
    "skill-related-fitness-and-stress"
  ],
  "adapted-pe-ieps-and-disability-supports": [
    "idea-iep-and-lre",
    "disability-categories-and-individual-supports",
    "autism-sensory-communication",
    "behavior-anxiety-and-participation"
  ],
  "differentiation-in-physical-education": [
    "teaching-styles-and-practice-organization"
  ],
  "standards-units-and-wscc": [
    "lesson-unit-planning-and-objectives",
    "curriculum-models-and-student-responsibility"
  ],
  "assessment-tools-and-evidence": [
    "assessment-types-and-feedback",
    "assessment-validity-reliability-data"
  ],
  "dance-rhythm-and-composition": [
    "dance-rhythm-composition",
    "educational-gymnastics-and-tumbling"
  ],
  "physical-literacy-in-practice": [
    "development-perception-and-motor-control"
  ],
  "nutrition-media-and-active-living": [
    "nutrition-hydration-media-labels"
  ],
  "advocacy-partnerships-and-media-literacy": [
    "advocacy-career-community-resources"
  ]
};

const nesCompanionLessons = {
  "physical-literacy": ["physical-literacy-in-practice", "movement-concepts-and-mechanics", "fundamental-skills-and-development"],
  "motor-learning": ["motor-practice-and-feedback", "movement-concepts-and-mechanics"],
  "game-families": ["territorial-games-and-tactics", "net-wall-striking-and-target", "sport-tactics-and-officiating-cases"],
  "sport-technique": ["sport-cues-and-progression", "net-wall-striking-and-target"],
  "dance-and-cooperation": ["dance-rhythm-and-composition", "cooperative-challenges-and-debrief"],
  "outdoor-and-aquatic": ["outdoor-aquatic-and-recreation"],
  "exercise-science": ["body-systems-and-energy", "fitness-monitoring-and-adaptation"],
  "training-principles": ["fitness-components-and-training", "fitness-monitoring-and-adaptation"],
  "fitness-planning": ["design-personal-fitness-plans", "interpret-fitness-and-body-composition"],
  "nutrition-and-habits": ["nutrition-media-and-active-living", "design-personal-fitness-plans"],
  "social-learning": ["motivation-and-self-management", "relationships-and-conflict-resolution", "reflection-and-critical-thinking"],
  "program-design": ["standards-units-and-wscc", "assessment-tools-and-evidence"],
  "inclusive-teaching": nesInstructionLessons.map(lesson => lesson.id),
  "differentiation-and-teaching-decisions": nesInstructionLessons.map(lesson => lesson.id),
  "assessment-decisions": ["assessment-tools-and-evidence", "instructional-feedback-in-pe", "observing-and-recording-learning"],
  "risk-and-responsibility": ["risk-management-and-emergency-action", "student-rights-and-professional-judgment"],
  "advocacy-and-sources": ["advocacy-partnerships-and-media-literacy", "student-rights-and-professional-judgment", "instructional-technology-and-interdisciplinary-pe"],
  "accommodations-and-access-in-pe": ["adapted-pe-ieps-and-disability-supports"],
  "assessment-tools-and-evidence": ["observing-and-recording-learning"],
  "movement-concepts-and-mechanics": ["fundamental-skills-and-development"],
  "net-wall-striking-and-target": ["sport-tactics-and-officiating-cases"],
  "advocacy-partnerships-and-media-literacy": ["instructional-technology-and-interdisciplinary-pe"],
};

function nesLessonQuestions(lesson) {
  return [...lesson.questions, ...nesSharedStudy.lessons[lesson.id].questions.map(key => {
    const question = nesSharedStudy.extraQuestions[key] ?? questionByKey.get(key);
    return [question.prompt, question.choices, question.explanation];
  })];
}

function nesLessonAnswered(lesson, questions = nesLessonQuestions(lesson)) {
  const answers = saved.nes.lessons[lesson.id] ?? {};
  return questions.flatMap((_, index) => Number.isInteger(answers[index]) ? [answers[index]] : []);
}

function updateNesLessonCount(lesson) {
  const element = main.querySelector("#nes-lesson-count");
  if (!element) return;
  const questions = nesLessonQuestions(lesson);
  const answered = nesLessonAnswered(lesson, questions);
  element.textContent = answered.length + ' of ' + questions.length + ' answered · ' +
    answered.filter(answer => answer === 0).length + ' correct';
}

function nesWorkedStudyCase(resource) {
  return '<section class="subsection reading-block applied-case"><h2>Work through a PE case</h2><p>' +
    html(resource.scenario) + '</p><aside><h3>Decide and justify</h3><p>' + html(resource.decision) +
    '</p><details><summary>Compare with a model response</summary><p>' + html(resource.model) +
    '</p></details></aside><aside><h3>Apply your reasoning to a new situation</h3><p>' + html(resource.transfer) +
    '</p><details><summary>Compare with a model response</summary><p>' + html(resource.transferModel) +
    '</p></details></aside></section>';
}

function nesSharedReading(topic, showOpen = false, includeCase = false) {
  const content = topic.sections ? nesReading(topic.sections) : topic.reading.map(lessonParagraph).join("");
  return '<details class="subsection extra-reading"' + (showOpen ? ' open' : '') + '><summary>' +
    html(topic.title) + '</summary>' + content +
    (includeCase && topic.workedReferences?.length ? topic.workedReferences.map(workedReference).join("") : '') +
    (includeCase && topic.appliedCase ? appliedCase(topic.appliedCase, "", false) :
      topic.scenario ? '<aside><h3>Apply it in PE</h3><p>' + html(topic.scenario) + '</p></aside>' : '') + '</details>';
}

function peExamHome() {
  return '<a class="breadcrumb" href="#licensure">Tennessee Endorsements</a>' +
    '<section class="hero"><div class="hero-copy"><h1>PE Teacher Licensure Study Guide</h1>' +
    '<p>Choose your exam to study its topics and practice applying them in K–12 physical education.</p></div>' +
    '<div class="hero-image" role="img" aria-label="Physical education class in a school gym"></div></section>' +
    '<section aria-labelledby="exam-choice"><div class="heading"><h2 id="exam-choice">Choose your exam</h2></div><div class="grid">' +
    '<a class="card category-card" href="#home"><h3>Praxis Physical Education</h3><p>Content Knowledge · 5091</p>' +
    '<span class="meta">Four content categories, diagnostic, and practice tests</span></a>' +
    '<a class="card category-card" href="#nes"><h3>NES Physical Education</h3><p>National Evaluation Series · 516</p>' +
    '<span class="meta">Three domains, eight study hubs, and competency review</span></a></div>' +
    '<p class="actions">' + button("Which Exam Should I Take?", "register") + '</p></section>';
}

const nesFramework = "https://www.nestest.com/prepare/516";
const nesSampleItems = "https://www.mtel.nesinc.com/TestView.aspx?f=HTML_FRAG/NT516_Profile.html";
const nesCorrelation = "https://www.mtel.nesinc.com/Content/Correlation/NT_Correlation_516.htm";
const nesStandards = "https://shapeamerica.org/standards/pe/new-pe-standards/";

function nesHome() {
  return '<section class="hero"><div class="hero-copy"><span class="kicker">National Evaluation Series · 516</span>' +
    '<h1>NES Physical Education</h1><p>Study by Pearson competency, work through K–12 examples, and check your understanding after each lesson.</p>' +
    '<div class="actions">' + button("Start studying", "nes/study", true) + button("NES Practice", "nes/practice") + button("My NES progress", "nes/progress") + button("About the exam", "nes/about") +
    '</div></div><div class="hero-image" role="img" aria-label="Physical education class in a school gym"></div></section>' +
    nesDomainCards();
}

function nesDomainCards(heading = "h2") {
  return '<section aria-labelledby="nes-domains"><div class="heading"><' + heading + ' id="nes-domains">Study by domain</' + heading + '>' +
    '<p>Use the approximate score weights to plan study time.</p></div><div class="grid nes-domain-grid">' +
    nesDomains.map(domain => '<a class="card category-card" href="#nes/domain/' + domain.id + '">' +
      '<span class="weight">' + domain.weight + '%</span><h3>' + html(domain.title) +
      '</h3><p>' + html(domain.description) + '</p></a>').join("") + '</div></section>';
}

function nesAbout() {
  return '<div class="narrow"><a class="breadcrumb" href="#nes">NES Physical Education</a>' +
    intro("About NES Physical Education (516)", "100 multiple-choice questions · 2 hours of testing time") +
    '<section class="panel"><h2>Prepare with the official materials</h2>' +
    '<p>Pearson publishes the test framework and explanations for sample questions. Registration includes an interactive practice test at no additional cost. Check the test code on third-party materials because older resources may follow the NES 506 framework.</p>' +
    '<ul class="refs"><li>' + link(nesFramework, "Pearson preparation materials and framework") + '</li><li>' +
    link(nesSampleItems, "Official sample questions by domain") + '</li><li>' +
    link(nesCorrelation, "Pearson framework correlation table") + '</li><li>' +
    link(nesStandards, "SHAPE America 2024 National Physical Education Standards") + '</li><li>' +
    link("https://www.nestest.com/test/516", "Pearson registration and test details") + '</li></ul></section>' +
    '<section class="panel"><h2>Check your state requirements</h2><p>Verify the test code, qualifying score, and score-reporting requirements with your state licensing agency and educator preparation program before registering.</p>' +
    '<div class="actions">' + button("Compare exam options", "register") + '</div></section></div>';
}

function nesDomainPage(domain) {
  return '<a class="breadcrumb" href="#nes/study">NES study domains</a>' +
    intro(domain.title, domain.weight + '% of the NES 516 test score, approximately. ' + domain.description) +
    '<div class="grid">' + nesCompetencies.filter(([, id]) => id === domain.id).map(([code, , title]) => {
      const count = allNesLessons.filter(lesson => lesson.code === code).length;
      const questions = nesCompetencyLessons.filter(lesson => lesson.code === code)
        .reduce((sum, lesson) => sum + lesson.questions.length, 0);
      return '<a class="card topic" href="#nes/competency/' + code + '"><span class="kicker">Competency ' +
        code + '</span><h2>' + html(title) + '</h2><p>' + count +
        ' lessons and a ' + questions + '-question review</p></a>';
    }).join("") + '</div>';
}

function nesCompetencyPage([code, domainId, title]) {
  const domain = nesDomains.find(item => item.id === domainId);
  const expanded = nesCompetencyLessons.filter(lesson => lesson.code === code);
  const related = nesLessons.filter(lesson => lesson.code === code);
  const focusLessons = code === "0007" ? nesInstructionLessons : [];
  const groupedIds = new Set(Object.values(nesFocusedGroups).flat());
  const generalLessons = expanded.filter(lesson => !focusLessons.includes(lesson) && !groupedIds.has(lesson.id));
  const focusedGroups = Object.entries(nesFocusedGroups).filter(([parent]) => nesLessonById.get(parent).code === code);
  const questions = expanded.reduce((sum, lesson) => sum + lesson.questions.length, 0);
  const cards = lessons => lessons.map(lesson => {
    const lessonQuestions = nesLessonQuestions(lesson);
    const answers = nesLessonAnswered(lesson, lessonQuestions).length;
    return '<a class="card topic" href="#nes/lesson/' + lesson.id + '"><h3>' + html(lesson.title) +
      '</h3><p>' + html(lesson.focus) + '</p><span class="meta">' + answers +
      ' of ' + lessonQuestions.length + ' questions answered</span></a>';
  }).join("");
  return '<a class="breadcrumb" href="#nes/domain/' + domain.id + '">' + html(domain.title) + '</a>' +
    intro(title, 'NES 516 · Competency ' + code) +
    (focusLessons.length ? '<section><div class="heading"><h2>Instruction in practice</h2></div><div class="grid">' +
      cards(focusLessons) + '</div></section>' : '') +
    '<section><div class="heading"><h2>' + (focusLessons.length ? 'Planning and assessment' : 'Study the competency') +
    '</h2></div><div class="grid">' + cards(generalLessons) +
    '</div></section>' + focusedGroups.map(([parent, ids]) => '<section><div class="heading"><h2>' + html(nesLessonById.get(parent).title) + '</h2></div><div class="grid">' + cards(ids.map(id => nesLessonById.get(id))) + '</div></section>').join("") + '<section class="subsection panel"><h2>Competency review</h2>' +
    '<p>Work through all ' + questions + ' core questions in one place. Answer the additional questions on each lesson page to complete its 15-question quiz.</p>' +
    '<div class="actions">' + button("Review competency " + code, "nes/competency-review/" + code, true) +
    '</div></section><section><div class="heading"><h2>Additional lessons and examples</h2></div><div class="grid">' +
    cards(related) + '</div></section>';
}

function nesCompetencyReview([code, , title]) {
  const lessons = nesCompetencyLessons.filter(lesson => lesson.code === code);
  const total = lessons.reduce((sum, lesson) => sum + lesson.questions.length, 0);
  const answered = lessons.flatMap(lesson => nesLessonAnswered(lesson, lesson.questions));
  return '<div class="narrow"><a class="breadcrumb" href="#nes/competency/' + code + '">Competency ' + code +
    '</a>' + intro("Competency " + code + " Review", title) +
    '<section class="lesson concept-check"><p id="nes-competency-count" role="status">' +
    answered.length + ' of ' + total + ' answered · ' + answered.filter(value => value === 0).length +
    ' correct</p>' + lessons.map(lesson => {
      const answers = saved.nes.lessons[lesson.id] ?? {};
      return '<section class="subsection"><h2><a href="#nes/lesson/' + lesson.id + '">' + html(lesson.title) +
        '</a></h2>' + lesson.questions.map((question, index) =>
          nesQuestion(question, index, answers[index], "", lesson.id)).join("") + '</section>';
    }).join("") +
    '<div class="actions"><button class="button" type="button" data-nes-competency-retry>Restart competency review</button></div>' +
    '</section></div>';
}

function updateNesCompetencyCount(code) {
  const count = main.querySelector("#nes-competency-count");
  if (!count) return;
  const lessons = nesCompetencyLessons.filter(lesson => lesson.code === code);
  const answered = lessons.flatMap(lesson => nesLessonAnswered(lesson, lesson.questions));
  const total = lessons.reduce((sum, lesson) => sum + lesson.questions.length, 0);
  count.textContent = answered.length + ' of ' + total + ' answered · ' +
    answered.filter(value => value === 0).length + ' correct';
}

function nesReading(sections) {
  return sections.map(([heading, body]) => '<section class="subsection reading-block"><h2>' + html(heading) +
    '</h2>' + body.split("\n\n").map(paragraph => '<p>' + html(paragraph) + '</p>').join("") + '</section>').join("");
}

function nesLessonPage(lesson) {
  const [, domainId, competencyTitle] = nesCompetencies.find(([code]) => lesson.code === code);
  const domain = nesDomains.find(item => item.id === domainId);
  const position = allNesLessons.indexOf(lesson);
  const previous = allNesLessons[position - 1];
  const next = allNesLessons[position + 1];
  const support = nesSharedStudy.lessons[lesson.id];
  const readings = [...new Set([...support.topics, ...(lesson.shared ?? []), ...(lesson.appliedReading ?? [])])].map(id => topicById.get(id));
  const questions = nesLessonQuestions(lesson);
  const answered = nesLessonAnswered(lesson, questions);
  const referenceLinks = new Map(lesson.references ?? []);
  readings.flatMap(topic => topic.sources).forEach(key => {
    if (sources[key]) referenceLinks.set(...sources[key]);
  });
  const videoIds = [...new Map([...support.videos, ...(lesson.videos ?? [])]
    .map(key => [videoCatalog[key][2], key])).values()];
  const answers = saved.nes.lessons[lesson.id] ?? {};
  const companions = [...new Set([...(nesCompanionLessons[lesson.id] ?? []), ...(nesFocusedGroups[lesson.id] ?? [])])].map(id => nesLessonById.get(id));
  return '<div class="narrow"><nav class="nes-crumbs" aria-label="NES study path"><a href="#nes">NES Physical Education</a>' +
    '<span aria-hidden="true">›</span><a href="#nes/domain/' + domain.id + '">' + html(domain.title) +
    '</a><span aria-hidden="true">›</span><a href="#nes/competency/' + lesson.code +
    '">Competency ' + lesson.code + '</a></nav><article class="lesson concept-page"><span class="kicker">Competency ' + lesson.code + ' · ' +
    html(competencyTitle) + '</span><h1>' + html(lesson.title) + '</h1>' +
    '<div class="concept-objective">Study focus<p>' + html(lesson.focus) + '</p></div>' +
    '<div class="actions" aria-label="Lesson shortcuts"><button class="button" type="button" data-nes-go="nes-watch">Videos</button>' +
    '<button class="button" type="button" data-nes-go="nes-check-heading">15-question quiz</button></div>' +
    (companions.length ?
      '<section class="subsection"><h2>Study each topic in depth</h2><ul class="refs">' +
      companions.map(item => '<li><a href="#nes/lesson/' + item.id + '">' + html(item.title) +
        '</a></li>').join("") + '</ul></section>' : '') +
    nesReading(lesson.sections) + (lesson.id === "reflection-and-critical-thinking" ? peThinkingLesson(true) : "") +
    auditDepthPractice(lesson.id) + peWorkbookDecisionCase(lesson.id) +
    (["accommodations-and-access-in-pe", "adapted-pe-ieps-and-disability-supports"].includes(lesson.id) ?
      '<section class="subsection"><h2>Adapted PE course resources</h2><p>Carson-Newman Canvas materials require course access.</p><ul class="refs"><li>' +
      link("https://cn.instructure.com/courses/19435/modules/items/1277770", "Canvas adapted PE resource 1") +
      '</li><li>' + link("https://cn.instructure.com/courses/19435/modules/items/1251774", "Canvas adapted PE resource 2") +
      '</li></ul></section>' : '') +
    (lesson.id === "adapted-pe-ieps-and-disability-supports" ?
      '<section class="subsection"><h2>Practice selecting assistive technology</h2><p>Rank each support using the specific learning goal and trial evidence.</p>' +
      rankingExercises() + '</section>' : '') +
    (nesSharedStudy.cases[lesson.id] ? nesWorkedStudyCase(nesSharedStudy.cases[lesson.id]) :
      lesson.application ? '<aside><h2>Apply it in PE</h2><p>' + html(lesson.application) + '</p></aside>' : '') +
    '<section class="subsection"><h2>Read and work through examples</h2>' +
    readings.map((topic, index) => nesSharedReading(topic, index === 0 && Boolean(lesson.application), true)).join("") + '</section>' +
    '<section class="subsection"><h2 id="nes-watch" tabindex="-1">Watch and apply</h2>' +
    '<p>Use the focus prompt to connect each video to the lesson, then try the quiz below.</p>' +
    videoIds.map(videoEntry).join("") + '</section>' +
    '<section class="subsection concept-check" aria-labelledby="nes-check-heading"><h2 id="nes-check-heading" tabindex="-1">Check your understanding</h2>' +
    '<p>Select an answer to see the explanation.</p><p id="nes-lesson-count" role="status">' +
    answered.length + ' of ' + questions.length + ' answered · ' + answered.filter(answer => answer === 0).length +
    ' correct</p>' + questions.map((question, index) => nesQuestion(question, index, answers[index])).join("") +
    (Object.keys(answers).length ?
      '<div class="actions"><button class="button" type="button" data-nes-retry="' + lesson.id +
      '">Retry lesson quiz</button></div>' : '') +
    '<div class="actions">' + button("Review Missed Questions", "nes/missed") + '</div></section>' +
    (referenceLinks.size ? '<details class="subsection extra-reading"><summary>References</summary><ul class="refs">' +
      [...referenceLinks].map(([label, url]) => '<li>' + link(url, label) + '</li>').join("") + '</ul></details>' : '') +
    '<p class="meta">Alignment: ' + link(nesFramework, "Pearson NES 516 framework") + '</p>' +
    studyTopicNavigation(previous && {title: previous.title, path: "nes/lesson/" + previous.id},
      next && {title: next.title, path: "nes/lesson/" + next.id}, {
        finish: {title: "Back to Competency " + lesson.code, path: "nes/competency/" + lesson.code}
      }) + '</article></div>';
}

function nesRoute(kind, id) {
  if (!kind) return nesHome();
  if (kind === "about" && !id) return nesAbout();
  if (kind === "study" && !id) return '<div class="actions">' +
    button("Open the Competency Crosswalk", "nes/workbook") + '</div>' + nesDomainCards("h1");
  if (kind === "workbook" && !id) return peWorkbookCrosswalk(true);
  if (kind === "practice" && !id) return nesAssessmentMenu();
  if (kind === "diagnostic" && !id) return nesPeDiagnosticPage();
  if (kind === "missed" && !id) return nesMissedPage();
  if (kind === "mixed" && !id) {
    return intro("NES 516 Mixed Practice", "Each set draws 19 questions across all three NES domains.") +
      nesSetCard("mixed", "Draw from 100 original questions with immediate explanations.");
  }
  if (kind === "mixed" && id === "previous") return nesMixedPage();
  if (kind === "session" && Object.hasOwn(nesModes, id)) return nesAssessmentPage(id);
  if (kind === "review" && Object.hasOwn(nesModes, id)) return nesAssessmentReview(id);
  if (kind === "checkpoint" && !id) return nesCheckpointPage();
  if (kind === "progress" && !id) return nesProgressPage();
  if (kind === "results" && !id) {
    return saved.nes.checkpointResult ? nesCheckpointResults(saved.nes.checkpointResult) : nesProgressPage();
  }
  if (kind === "domain") {
    const domain = nesDomains.find(item => item.id === id);
    if (domain) return nesDomainPage(domain);
  }
  if (kind === "competency" || kind === "competency-review") {
    const competency = nesCompetencies.find(([code]) => code === id);
    if (competency) return kind === "competency" ? nesCompetencyPage(competency) : nesCompetencyReview(competency);
  }
  if (kind === "lesson") {
    const lesson = nesLessonById.get(id);
    if (lesson) return nesLessonPage(lesson);
  }
  return intro("NES page unavailable", "Choose a study domain to continue.") + button("NES study guide", "nes", true);
}

function nesQuestion(question, index, answer, reference = "", lessonId = "") {
  const [prompt, choices] = question;
  const answered = Number.isInteger(answer);
  return '<fieldset><legend>' + html(prompt) + '</legend>' +
    shuffled([0, 1, 2, 3]).map(choice => {
      const resultClass = !answered ? '' : choice === 0 ? ' correct' : choice === answer ? ' missed' : '';
      return '<button class="choice concept-answer' + resultClass + '" type="button" data-nes-answer="' +
        choice + '" data-nes-question="' + index + '"' +
        (lessonId ? ' data-nes-review-lesson="' + lessonId + '"' : '') +
        (answered ? ' disabled' : '') + '>' +
        html(choices[choice]) + '</button>';
    }).join("") + '<div data-nes-feedback aria-live="polite">' +
    (answered ? nesAnswerFeedback(question, answer) : '') + '</div>' + reference + '</fieldset>';
}

function answerNesQuestion(trigger, question) {
  if (trigger.disabled) return;
  const field = trigger.closest("fieldset");
  const answer = Number(trigger.dataset.nesAnswer);
  field.querySelectorAll("[data-nes-answer]").forEach(option => {
    option.classList.toggle("correct", option.dataset.nesAnswer === "0");
    option.classList.toggle("missed", option === trigger && answer !== 0);
    if (option === trigger) option.setAttribute("aria-disabled", "true");
    else option.disabled = true;
  });
  field.querySelector("[data-nes-feedback]").innerHTML = nesAnswerFeedback(question, answer);
}

function nesAnswerFeedback([, choices, explanation], answer) {
  return '<p>' + (answer === 0 ? 'Correct.' : 'Correct answer: ' + sentence(choices[0])) +
    ' ' + html(explanation) + '</p>';
}

function nesCheckpointPage() {
  return '<div class="narrow"><a class="breadcrumb" href="#nes">NES Physical Education</a>' +
    intro("NES study checkpoint", "Answer all 16 questions. After submitting, review the explanations and see which lessons to study next.") +
    '<form class="lesson" id="nes-checkpoint">' + nesCheckpoint.map(([, prompt, choices], index) =>
      '<fieldset><legend>' + (index + 1) + '. ' + html(prompt) + '</legend>' +
      shuffled([0, 1, 2, 3]).map(choice => '<label class="choice"><input required type="radio" name="nes-' +
        index + '" value="' + choice + '"' + (saved.nes.checkpointDraft[index] === choice ? ' checked' : '') +
        '> ' + html(choices[choice]) + '</label>').join("") +
      '</fieldset>').join("") + '<button class="button primary" type="submit">Review my answers</button></form></div>';
}

function nesCheckpointResults(responses, bank = nesCheckpoint, heading = "Your NES checkpoint results", diagnostic = "", targets = []) {
  const outcomes = bank.map((item, index) => ({ item, choice: Number(responses[index]) }));
  const correct = outcomes.filter(answer => answer.choice === 0).length;
  const review = nesCompetencies.map(([code, , title]) => {
    const items = outcomes.filter(answer => answer.item[0] === code);
    const missed = items.filter(answer => answer.choice !== 0).length;
    return { code, title, missed, total: items.length };
  }).filter(item => item.total).sort((a, b) => b.missed / b.total - a.missed / a.total);
  return '<div class="narrow"><a class="breadcrumb" href="#nes">NES Physical Education</a>' +
    (diagnostic ? examResultsIntro : intro)(heading, correct + ' of ' + outcomes.length + ' correct. Use the results to plan your review.') +
    (diagnostic ? diagnosticReviewActions() : '') +
    '<section class="lesson"><h2>Results by domain</h2><ul class="refs">' +
    nesDomains.map(domain => {
      const codes = new Set(nesCompetencies.filter(([, id]) => id === domain.id).map(([code]) => code));
      const items = outcomes.filter(({ item }) => codes.has(item[0]));
      return items.length ? '<li>' + html(domain.title) + ' · ' +
        items.filter(answer => answer.choice === 0).length + ' of ' + items.length + ' correct</li>' : '';
    }).join("") + '</ul></section>' +
    (diagnostic || '<section class="lesson subsection"><h2>What to study next</h2><ul class="refs">' +
    review.map(({ code, title, missed, total }) => '<li>' + html(title) + ' · ' +
      (total - missed) + ' of ' + total + ' correct' +
      (missed ? ' · <a href="#nes/competency/' + code + '">Study competency ' + code + '</a>' : '') +
      '</li>').join("") + '</ul></section>') + '<section class="lesson subsection"><h2 id="diagnostic-answer-review">Review your answers</h2><ol class="refs">' +
    outcomes.map(({ item: [, prompt, choices, explanation], choice }, index) =>
      '<li class="subsection">' + html(prompt) + '<p>Your answer: ' + (choice < 0 ? 'Skipped.' : sentence(choices[choice])) +
      '</p><p>' + (choice === 0 ? 'Correct.' : (choice < 0 ? '' : 'Incorrect. ') + 'Correct answer: ' + sentence(choices[0])) +
      ' ' + html(explanation) + '</p>' + diagnosticQuestionActions('nes-516', targets[index], choice !== 0) + '</li>').join("") + '</ol><div class="actions">' + nesMissedLink() + '</div></section></div>';
}

function nesProgressPage() {
  const completed = allNesLessons.filter(lesson =>
    nesLessonAnswered(lesson).length === nesLessonQuestions(lesson).length).length;
  const draftCount = Object.keys(saved.nes.checkpointDraft).length;
  const state = account?.state();
  const status = state?.user ? state.status :
    storageEnabled ? "Guest progress is saved in this browser." : "Browser storage is unavailable for this session.";
  return '<div class="narrow"><a class="breadcrumb" href="#nes">NES Physical Education</a>' +
    intro("My NES progress", completed + ' of ' + allNesLessons.length + ' lesson quizzes complete.') +
    individualDiagnosticPlan("nes-516") + '<section class="panel"><h2>Study checkpoint</h2><p>' +
    (draftCount ? draftCount + ' of ' + nesCheckpoint.length + ' questions answered in your current attempt.' :
      'Use the checkpoint to identify which competencies to review.') + '</p><div class="actions">' +
    button(draftCount ? "Resume checkpoint" : "Take checkpoint", "nes/checkpoint", true) +
    (saved.nes.checkpointResult ? button("View latest results", "nes/results") : '') + '</div></section>' +
    '<section class="panel subsection"><h2>Practice and assessment results</h2><div class="actions">' +
    button("Open NES Practice", "nes/practice") + nesMissedLink() + Object.entries(nesModes).filter(([mode]) =>
      saved.nes.assessments?.results[mode]).map(([mode, config]) => button(config.title + " Results", "nes/review/" + mode)).join("") +
    (Object.keys(saved.nes.mixedAnswers ?? {}).length ? button("Earlier mixed practice", "nes/mixed/previous") : '') +
    '</div></section>' +
    '<section class="panel subsection"><h2>Lesson quizzes</h2><ul class="refs">' + allNesLessons.map(lesson => {
      const questions = nesLessonQuestions(lesson);
      const answered = nesLessonAnswered(lesson, questions);
      return '<li><a href="#nes/lesson/' + lesson.id + '">' + html(lesson.title) + '</a>' +
        (answered.length === questions.length ?
          ' · ' + answered.filter(answer => answer === 0).length + ' of ' + answered.length + ' correct' :
          ' · ' + answered.length + ' of ' + questions.length + ' answered') + '</li>';
    }).join("") + '</ul><p class="meta">' + html(status) + '</p><div class="actions">' +
    button("Account", "account/nes-516") + '</div></section></div>';
}

function nesMixedCount() {
  const answers = Object.values(saved.nes.mixedAnswers ?? {});
  return answers.length + ' of ' + nesMixedPractice.length + ' answered · ' +
    answers.filter(answer => answer === 0).length + ' correct';
}

function updateNesMixedCount() {
  const count = main.querySelector("#nes-mixed-count");
  if (count) count.textContent = nesMixedCount();
}

function nesMixedPage() {
  const answers = saved.nes.mixedAnswers ?? {};
  return '<div class="narrow"><a class="breadcrumb" href="#nes/practice">NES Practice</a>' +
    intro("NES 516 Mixed Practice", "Apply what you know across all three test domains. Select an answer to see the explanation.") +
    '<article class="lesson concept-check"><p id="nes-mixed-count" role="status">' + html(nesMixedCount()) + '</p>' +
    nesMixedPractice.map(([code, ...question], index) => {
      const [, domainId, title] = nesCompetencies.find(([id]) => id === code);
      const reference = '<p class="meta"><a href="#nes/domain/' + domainId + '">' + html(code + ' · ' + title) + '</a></p>';
      return nesQuestion(question, index, answers[index], reference);
    }).join("") +
    '<div class="actions"><button class="button" type="button" data-nes-mixed-retry>Restart mixed practice</button></div></article></div>';
}

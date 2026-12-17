"use strict";

function licensureHome() {
  return '<section class="hero"><div class="hero-copy"><h1>PE Teacher Licensure Study Guide</h1>' +
    '<p>Choose your exam to study its topics and practice applying them in K–12 physical education.</p></div>' +
    '<div class="hero-image" role="img" aria-label="Physical education class in a school gym"></div></section>' +
    '<section aria-labelledby="exam-choice"><div class="heading"><h2 id="exam-choice">Choose your exam</h2></div><div class="grid">' +
    '<a class="card category-card" href="#home"><h3>Praxis Physical Education</h3><p>Content Knowledge · 5091</p>' +
    '<span class="meta">Four content categories, diagnostic, and practice tests</span></a>' +
    '<a class="card category-card" href="#nes"><h3>NES Physical Education</h3><p>National Evaluation Series · 516</p>' +
    '<span class="meta">Three domains, eight competencies, and lesson quizzes</span></a></div>' +
    '<p class="actions">' + button("Which exam should I take?", "register") + '</p></section>';
}

const nesFramework = "https://www.nestest.com/prepare/516";
const nesSampleItems = "https://www.mtel.nesinc.com/TestView.aspx?f=HTML_FRAG/NT516_Profile.html";
const nesCorrelation = "https://www.mtel.nesinc.com/Content/Correlation/NT_Correlation_516.htm";
const nesStandards = "https://shapeamerica.org/standards/pe/new-pe-standards/";

function nesHome() {
  return '<section class="hero"><div class="hero-copy"><span class="kicker">National Evaluation Series · 516</span>' +
    '<h1>NES Physical Education</h1><p>Study by Pearson competency, work through K–12 examples, and check your understanding after each lesson.</p>' +
    '<div class="actions">' + button("Start studying", "nes/domain/movement", true) + button("Take the checkpoint", "nes/checkpoint") + button("My NES progress", "nes/progress") + button("About the exam", "nes/about") +
    '</div></div><div class="hero-image" role="img" aria-label="Physical education class in a school gym"></div></section>' +
    '<section aria-labelledby="nes-domains"><div class="heading"><h2 id="nes-domains">Study by domain</h2>' +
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
  const competencies = nesCompetencies.filter(([, domainId]) => domainId === domain.id);
  return '<a class="breadcrumb" href="#nes">NES Physical Education</a>' +
    intro(domain.title, domain.weight + '% of the NES 516 test score, approximately. ' + domain.description) +
    competencies.map(([code, , title]) => '<section aria-labelledby="nes-competency-' + code + '"><div class="heading">' +
      '<h2 id="nes-competency-' + code + '">' + code + ' · ' + html(title) + '</h2></div><div class="grid">' +
      nesLessons.filter(lesson => lesson.code === code).map(lesson =>
        '<a class="card topic" href="#nes/lesson/' + lesson.id + '"><h3>' + html(lesson.title) + '</h3><p>' +
        html(lesson.focus) + '</p></a>').join("") + '</div></section>').join("");
}

function nesReading(sections) {
  return sections.map(([heading, body]) => '<section class="subsection reading-block"><h2>' + html(heading) +
    '</h2><p>' + html(body) + '</p></section>').join("");
}

function nesLessonPage(lesson) {
  const [, domainId, competencyTitle] = nesCompetencies.find(([code]) => lesson.code === code);
  const domain = nesDomains.find(item => item.id === domainId);
  const position = nesLessons.indexOf(lesson);
  const previous = nesLessons[position - 1];
  const next = nesLessons[position + 1];
  const sharedTopics = lesson.shared?.map(id => topicById.get(id)) ?? [];
  const appliedTopics = lesson.appliedReading?.map(id => topicById.get(id)) ?? [];
  const answers = saved.nes.lessons[lesson.id] ?? {};
  return '<div class="narrow"><nav class="nes-crumbs" aria-label="NES study path"><a href="#nes">NES Physical Education</a>' +
    '<span aria-hidden="true">›</span><a href="#nes/domain/' + domain.id + '">' + html(domain.title) +
    '</a></nav><article class="lesson concept-page"><span class="kicker">Competency ' + lesson.code + ' · ' +
    html(competencyTitle) + '</span><h1>' + html(lesson.title) + '</h1>' +
    '<div class="concept-objective"><strong>Study focus</strong><p>' + html(lesson.focus) + '</p></div>' +
    nesReading(lesson.sections) +
    '<aside><h2>Apply it in PE</h2><p>' + html(lesson.application) + '</p></aside>' +
    sharedTopics.map(topic => '<details class="subsection extra-reading"><summary>Read more · ' +
      html(topic.title) + '</summary>' + nesReading(topic.sections) + '</details>').join("") +
    appliedTopics.map(topic => '<details class="subsection extra-reading"><summary>Applied reading · ' +
      html(topic.title) + '</summary>' + topic.reading.map(paragraph => paragraph.startsWith("### ") ?
        '<h2>' + html(paragraph.slice(4)) + '</h2>' : '<p>' + html(paragraph) + '</p>').join("") +
      '</details>').join("") +
    (lesson.videos?.length ? '<section class="subsection"><h2>Watch and apply</h2>' +
      lesson.videos.map(videoEntry).join("") + '</section>' : '') +
    '<section class="subsection concept-check" aria-labelledby="nes-check-heading"><h2 id="nes-check-heading">Check your understanding</h2>' +
    '<p>Select an answer to see the explanation.</p>' +
    lesson.questions.map((question, index) => {
      const [prompt, choices] = question;
      const answer = answers[index];
      const answered = Number.isInteger(answer);
      return '<fieldset><legend>' + html(prompt) + '</legend>' +
        shuffled([0, 1, 2, 3]).map(choice => {
          const resultClass = !answered ? '' : choice === 0 ? ' correct' : choice === answer ? ' missed' : '';
          return '<button class="choice concept-answer' + resultClass + '" type="button" data-nes-answer="' +
            choice + '" data-nes-question="' + index + '"' + (answered ? ' disabled' : '') + '>' +
            html(choices[choice]) + '</button>';
        }).join("") + '<div data-nes-feedback aria-live="polite">' +
        (answered ? nesAnswerFeedback(question, answer) : '') + '</div></fieldset>';
    }).join("") + (Object.keys(answers).length ?
      '<div class="actions"><button class="button" type="button" data-nes-retry="' + lesson.id +
      '">Retry lesson quiz</button></div>' : '') + '</section>' +
    '<p class="meta">Alignment: ' + link(nesFramework, "Pearson NES 516 framework") + '</p>' +
    '<div class="actions">' + (previous ? button("Previous lesson", "nes/lesson/" + previous.id) : '') +
    (next ? button("Next lesson", "nes/lesson/" + next.id, true) : button("All NES domains", "nes", true)) +
    '</div></article></div>';
}

function nesRoute(kind, id) {
  if (!kind) return nesHome();
  if (kind === "about" && !id) return nesAbout();
  if (kind === "checkpoint" && !id) return nesCheckpointPage();
  if (kind === "progress" && !id) return nesProgressPage();
  if (kind === "results" && !id) {
    return saved.nes.checkpointResult ? nesCheckpointResults(saved.nes.checkpointResult) : nesProgressPage();
  }
  if (kind === "domain") {
    const domain = nesDomains.find(item => item.id === id);
    if (domain) return nesDomainPage(domain);
  }
  if (kind === "lesson") {
    const lesson = nesLessons.find(item => item.id === id);
    if (lesson) return nesLessonPage(lesson);
  }
  return intro("NES page unavailable", "Choose a study domain to continue.") + button("NES study guide", "nes", true);
}

function answerNesQuestion(trigger, lesson) {
  if (!lesson || trigger.disabled) return;
  const field = trigger.closest("fieldset");
  const question = lesson.questions[Number(trigger.dataset.nesQuestion)];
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
  return '<p><strong>' + (answer === 0 ? 'Correct.' : 'Correct answer: ' + sentence(choices[0])) +
    '</strong> ' + html(explanation) + '</p>';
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

function nesCheckpointResults(responses) {
  const outcomes = nesCheckpoint.map((item, index) => ({ item, choice: Number(responses[index]) }));
  const correct = outcomes.filter(answer => answer.choice === 0).length;
  const review = nesCompetencies.map(([code, , title]) => {
    const items = outcomes.filter(answer => answer.item[0] === code);
    const missed = items.filter(answer => answer.choice !== 0).length;
    return { code, title, missed, total: items.length };
  }).sort((a, b) => b.missed - a.missed);
  return '<div class="narrow"><a class="breadcrumb" href="#nes">NES Physical Education</a>' +
    intro("Your NES checkpoint results", correct + ' of ' + outcomes.length + ' correct. Use the results to plan your review.') +
    '<section class="lesson"><h2>What to study next</h2><ul class="refs">' +
    review.map(({ code, title, missed, total }) => '<li><strong>' + html(title) + '</strong> · ' +
      (total - missed) + ' of ' + total + ' correct' +
      (missed ? '<ul>' + nesLessons.filter(lesson => lesson.code === code).map(lesson =>
        '<li><a href="#nes/lesson/' + lesson.id + '">' + html(lesson.title) + '</a></li>').join("") + '</ul>' : '') +
      '</li>').join("") + '</ul></section><section class="lesson subsection"><h2>Review your answers</h2><ol class="refs">' +
    outcomes.map(({ item: [, prompt, choices, explanation], choice }) =>
      '<li class="subsection"><strong>' + html(prompt) + '</strong><p>Your answer: ' + sentence(choices[choice]) +
      '</p><p><strong>' + (choice === 0 ? 'Correct.' : 'Correct answer: ' + sentence(choices[0])) +
      '</strong> ' + html(explanation) + '</p></li>').join("") + '</ol></section></div>';
}

function nesProgressPage() {
  const completed = nesLessons.filter(lesson =>
    lesson.questions.every((_, index) => Number.isInteger(saved.nes.lessons[lesson.id]?.[index]))).length;
  const draftCount = Object.keys(saved.nes.checkpointDraft).length;
  const state = account?.state();
  const status = state?.user ? state.status :
    storageEnabled ? "Guest progress is saved in this browser." : "Browser storage is unavailable for this session.";
  return '<div class="narrow"><a class="breadcrumb" href="#nes">NES Physical Education</a>' +
    intro("My NES progress", completed + ' of ' + nesLessons.length + ' lesson quizzes complete.') +
    '<section class="panel"><h2>Study checkpoint</h2><p>' +
    (draftCount ? draftCount + ' of ' + nesCheckpoint.length + ' questions answered in your current attempt.' :
      'Use the checkpoint to identify which competencies to review.') + '</p><div class="actions">' +
    button(draftCount ? "Resume checkpoint" : "Take checkpoint", "nes/checkpoint", true) +
    (saved.nes.checkpointResult ? button("View latest results", "nes/results") : '') + '</div></section>' +
    '<section class="panel subsection"><h2>Lesson quizzes</h2><ul class="refs">' + nesLessons.map(lesson => {
      const answers = saved.nes.lessons[lesson.id] ?? {};
      const answered = Object.values(answers);
      return '<li><a href="#nes/lesson/' + lesson.id + '">' + html(lesson.title) + '</a>' +
        (answered.length === lesson.questions.length ?
          ' · ' + answered.filter(answer => answer === 0).length + ' of ' + answered.length + ' correct' :
          ' · ' + answered.length + ' of ' + lesson.questions.length + ' answered') + '</li>';
    }).join("") + '</ul><p class="meta">' + html(status) + '</p><div class="actions">' +
    button("Account", "account") + '</div></section></div>';
}

const licensureStates = [
  {
    slug: "tennessee",
    title: "Tennessee",
    launchProgram: "Carson-Newman University",
    endorsements: [
      {
        slug: "physical-education",
        title: "Physical Education",
        grades: "K–12",
        study: peExamHome,
        summary: "Praxis 5091 and NES 516 lessons and practice"
      },
      {
        slug: "elementary-education",
        title: "Elementary Education",
        grades: "K–5",
        framework: elementaryEducationFramework,
        summary: "Exam paths and study guides for Praxis 5205 and NES 890"
      },
      {
        slug: "integrated-early-childhood",
        title: "Integrated Early Childhood",
        grades: "PK–3",
        summary: "Early childhood, special education, and literacy"
      },
      {
        slug: "special-education-comprehensive",
        title: "Special Education Comprehensive",
        grades: "K–12",
        summary: "Special education content and literacy"
      },
      {
        slug: "special-education-interventionist-k-8",
        title: "Special Education Interventionist",
        grades: "K–8",
        summary: "Special education content and literacy"
      },
      {
        slug: "special-education-interventionist-6-12",
        title: "Special Education Interventionist",
        grades: "6–12",
        summary: "Special education content and literacy"
      }
    ]
  }
];

function endorsementStatus(endorsement) {
  if (endorsement.study) return '<span class="licensure-status available">Study guide available</span>';
  if (endorsement.framework) return '<span class="licensure-status available">Literacy guides available</span>';
  return '<span class="licensure-status">Planned</span>';
}

function endorsementCard(state, endorsement) {
  return '<li><a class="licensure-card' + (endorsement.study ? ' available' : '') +
    '" href="#' + state.slug + '/' + endorsement.slug + '">' +
    '<div class="licensure-card-meta"><span class="licensure-grades">Grades ' + html(endorsement.grades) +
    '</span>' + endorsementStatus(endorsement) + '</div>' +
    '<h3>' + html(endorsement.title) + '</h3>' +
    '<p>' + html(endorsement.summary) + '</p></a></li>';
}

function licensureHome(state = licensureStates[0]) {
  const stateLinks = licensureStates.length > 1 ?
    '<nav class="licensure-states" aria-label="Choose a state">' +
    licensureStates.map(item => '<a href="#' + item.slug + '"' + (item === state ? ' aria-current="page"' : '') +
      '>' + html(item.title) + '</a>').join("") + '</nav>' : "";
  return '<section class="licensure-hero" aria-labelledby="licensure-title"><div>' +
    '<h1 id="licensure-title">Teacher Licensure Exams</h1>' +
    '<p>Find your teaching endorsement and prepare for your licensure exams.</p></div>' +
    '<div class="licensure-launch"><span>Now serving</span><strong>' + html(state.title) + '</strong>' +
    '<p>Starting with teacher candidates at ' + html(state.launchProgram) + '.</p></div></section>' +
    stateLinks +
    '<section class="licensure-directory" aria-labelledby="licensure-endorsements">' +
    '<h2 id="licensure-endorsements">' + html(state.title) + ' Endorsements</h2>' +
    '<p>Choose the subject and grade span for your licensure program.</p>' +
    '<ul class="licensure-grid">' +
    state.endorsements.map(endorsement => endorsementCard(state, endorsement)).join("") +
    '</ul></section>';
}

function endorsementPage(state, endorsement) {
  if (!endorsement) return notFound();
  if (endorsement.study) return endorsement.study();
  if (endorsement.framework) return endorsement.framework(state);
  return '<a class="breadcrumb" href="#' + state.slug + '">' + html(state.title) + ' endorsements</a>' +
    '<section class="licensure-placeholder" aria-labelledby="endorsement-title">' +
    '<span class="kicker">' + html(state.title) + ' · Grades ' + html(endorsement.grades) + '</span>' +
    '<h1 id="endorsement-title">' + html(endorsement.title) + '</h1>' +
    endorsementStatus(endorsement) +
    '<p>This guide will cover ' + html(endorsement.summary.toLowerCase()) +
    ' for this endorsement.</p></section>';
}

function elementaryEducationFramework(state) {
  return `
    <a class="breadcrumb" href="#${state.slug}">Tennessee endorsements</a>
    <header class="licensure-placeholder" aria-labelledby="elementary-title">
      <span class="kicker">Tennessee · Endorsement 120</span>
      <h1 id="elementary-title">Elementary Education K–5</h1>
      <p>For the exam pathway, choose one literacy assessment and one complete content knowledge route. Each requirement has a Praxis and an NES option.</p>
    </header>
    <section class="elementary-requirement" aria-labelledby="elementary-literacy">
      <div class="heading">
        <h2 id="elementary-literacy">1. Choose a literacy assessment</h2>
        <p>Both options assess how to teach and assess reading. Choose either one for this requirement.</p>
      </div>
      <div class="grid">
        <article class="card elementary-option">
          <h3>Praxis 5205</h3>
          <p>Teaching Reading: Elementary</p>
          <p class="elementary-score">Tennessee qualifying score <strong>159</strong></p>
          ${button("Open Praxis 5205 study guide", praxisReadingRoute, true)}
          <a href="https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5205.pdf">ETS study companion</a>
        </article>
        <article class="card elementary-option">
          <h3>NES 890</h3>
          <p>Foundations of Reading</p>
          <p class="elementary-score">Tennessee qualifying score <strong>240</strong></p>
          ${button("Open NES 890 study guide", nesReadingRoute, true)}
          <a href="https://www.ut.nesinc.com/Content/StudyGuide/SA_SG_obj_890.htm">Pearson test framework</a>
        </article>
      </div>
      <div class="actions">
        <a class="button primary" href="#${state.slug}/elementary-education/literacy">Study phonemic awareness and phonics</a>
      </div>
    </section>
    <section class="elementary-requirement" aria-labelledby="elementary-content">
      <div class="heading">
        <h2 id="elementary-content">2. Choose a content knowledge route</h2>
        <p>Pass all subtests in the route you choose. The NES subtest with Literacy is part of the content route, and you still need a separate literacy assessment from Step 1.</p>
      </div>
      <div class="grid">
        <article class="card elementary-option">
          <h3>Praxis Multiple Subjects</h3>
          <p>Register for all four together with <strong>5001</strong>, or schedule the subtests individually.</p>
          <table>
            <caption>Tennessee qualifying scores</caption>
            <thead><tr><th scope="col">Subtest</th><th scope="col">Score</th></tr></thead>
            <tbody>
              <tr><th scope="row">5002 · Reading and Language Arts</th><td>157</td></tr>
              <tr><th scope="row">5003 · Mathematics</th><td>157</td></tr>
              <tr><th scope="row">5004 · Social Studies</th><td>155</td></tr>
              <tr><th scope="row">5005 · Science</th><td>159</td></tr>
            </tbody>
          </table>
          <a href="https://praxis.ets.org/test/elementary-education-multiple-subjects-subtests-5001.html">ETS test details and study companion</a>
        </article>
        <article class="card elementary-option">
          <h3>NES Elementary Education</h3>
          <p>Complete both subtests.</p>
          <table>
            <caption>Tennessee qualifying scores</caption>
            <thead><tr><th scope="col">Subtest</th><th scope="col">Score</th></tr></thead>
            <tbody>
              <tr><th scope="row">113 · Subtest I with Literacy</th><td>220</td></tr>
              <tr><th scope="row">114 · Subtest II with Numeracy</th><td>220</td></tr>
            </tbody>
          </table>
          <a href="https://www.nestest.com/tests">Find subtests 113 and 114 in the Pearson NES test list</a>
        </article>
      </div>
    </section>
    <section class="elementary-requirement panel" aria-labelledby="elementary-prep">
      <h2 id="elementary-prep">Study Guides in Development</h2>
      <ul class="refs">
        <li><strong>Literacy practice</strong> · NES 890 diagnostic and full-length practice assessments are in development.</li>
        <li><strong>Content knowledge</strong> · Lessons in reading and language arts, mathematics, social studies, and science, with a topic map for each provider’s subtests.</li>
        <li><strong>Practice and review</strong> · Topic checks, subtest practice, and study recommendations based on missed questions.</li>
      </ul>
    </section>
    <p class="elementary-source muted">Requirements reflect the Carson-Newman advising sheet for October 6, 2026 through August 31, 2027. Confirm your selections with your advisor before registering.
      <a href="https://comptroller.extglb.tn.gov/content/dam/tn/stateboardofeducation/documents/2026-sbe-meetings/may-19%2C-2026-sbe-meeting/05-19-26%20VI%20A%20Professional%20Assessments%20for%20TN%20Educators%20Policy%205.105%20Clean.pdf#page=8">Tennessee assessment policy, Table 3</a>
    </p>`;
}

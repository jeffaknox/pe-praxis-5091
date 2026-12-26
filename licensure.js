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
        summary: "Praxis 5205, NES 890, and Praxis 5002–5005 study guides and practice exams"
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
    '<div class="licensure-launch"><h2>' + html(state.title) + '</h2>' +
    '<p>Includes licensure pathways used by ' + html(state.launchProgram) + '.</p></div></section>' +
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
    '<p>Planned topics include ' + html(endorsement.summary[0].toLowerCase() + endorsement.summary.slice(1)) + '.</p></section>';
}

function elementaryEducationFramework(state) {
  const elementaryRoute = state.slug + "/elementary-education";
  return `
    <a class="breadcrumb" href="#${state.slug}">Tennessee endorsements</a>
    <header class="hero elementary-hero" aria-labelledby="elementary-title">
      <div class="hero-copy">
        <span class="kicker">Tennessee · Endorsement 120</span>
        <h1 id="elementary-title">Elementary Education K–5</h1>
        <p>Choose your Tennessee licensure exams, study with classroom examples, and practice with timed literacy tests.</p>
        <div class="actions">${button("Which Exam Should I Take?", elementaryRoute + "/exam-choice", true)}</div>
      </div>
      <div class="elementary-hero-image">
        <img src="./elementary-classroom.jpg" width="1200" height="900" alt="An elementary teacher reading a picture book with three students" fetchpriority="high">
      </div>
    </header>
    <section class="elementary-requirement panel" aria-labelledby="elementary-account-title">
      <h2 id="elementary-account-title">Teacher Licensure Exams Account</h2>
      ${elementaryAccountAccess("elementary")}
    </section>
    <section class="elementary-requirement" aria-labelledby="elementary-literacy">
      <div class="heading">
        <h2 id="elementary-literacy">1. Choose a Literacy Assessment</h2>
        <p>Both options assess how to teach and assess reading. Choose either one for this requirement.</p>
      </div>
      <div class="grid">
        <article class="card elementary-option">
          <h3>Praxis 5205</h3>
          <p>Teaching Reading: Elementary</p>
          <p class="elementary-score">Tennessee qualifying score 159</p>
          ${button("Open Praxis 5205 study guide", praxisReadingRoute, true)}
          ${literacyProviderLink("praxis-5205", "preparation")}
          ${literacyProviderLink("praxis-5205", "details")}
        </article>
        <article class="card elementary-option">
          <h3>NES 890</h3>
          <p>Foundations of Reading</p>
          <p class="elementary-score">Tennessee qualifying score 240</p>
          ${button("Open NES 890 study guide", nesReadingRoute, true)}
          ${literacyProviderLink("nes-890", "preparation")}
          ${literacyProviderLink("nes-890", "details")}
        </article>
      </div>
      <div class="actions">
        <a class="button primary" href="#${state.slug}/elementary-education/literacy">Study phonemic awareness and phonics</a>
      </div>
    </section>
    <section class="elementary-requirement" aria-labelledby="elementary-practice">
      <div class="heading">
        <h2 id="elementary-practice">Literacy Practice Tests</h2>
        <p>Start with a diagnostic to get a study plan. Use the timed exam to practice pacing after you study.</p>
      </div>
      <div class="grid">
        <article class="card practice-card">
          <h3>Praxis 5205</h3>
          <p>The full practice exam includes 90 selected-response questions and three written responses in 150 minutes.</p>
          <div class="actions">
            ${button("Praxis 5205 diagnostic", praxisReadingRoute + "/diagnostic")}
            ${button("Praxis 5205 timed exam", praxisReadingRoute + "/full-exam", true)}
          </div>
        </article>
        <article class="card practice-card">
          <h3>NES 890</h3>
          <p>The full practice exam includes 100 multiple-choice questions and two written responses in four hours.</p>
          <div class="actions">
            ${button("NES 890 diagnostic", nesReadingRoute + "/diagnostic")}
            ${button("NES 890 timed exam", nesReadingRoute + "/full-exam", true)}
          </div>
        </article>
      </div>
    </section>
    <section class="elementary-requirement" aria-labelledby="elementary-content">
      <div class="heading">
        <h2 id="elementary-content">2. Choose a Content Knowledge Route</h2>
        <p>Pass all subtests in the route you choose. The NES subtest with Literacy is part of the content route, and you still need a separate literacy assessment from Step 1.</p>
      </div>
      <div class="grid">
        <article class="card elementary-option">
          <h3>Praxis Multiple Subjects</h3>
          <p>Register for all four together with 5001, or schedule the subtests individually.</p>
          <table>
            <caption>Tennessee qualifying scores</caption>
            <thead><tr><th scope="col">Subtest</th><th scope="col">Score</th></tr></thead>
            <tbody>
              <tr><th scope="row"><a href="#${praxis5002Route}">5002 · Reading and Language Arts</a></th><td>157</td></tr>
              <tr><th scope="row"><a href="#${praxis5003Route}">5003 · Mathematics</a></th><td>157</td></tr>
              <tr><th scope="row"><a href="#${praxis5004Route}">5004 · Social Studies</a></th><td>155</td></tr>
              <tr><th scope="row"><a href="#${praxis5005Route}">5005 · Science</a></th><td>159</td></tr>
            </tbody>
          </table>
          ${button("Open Praxis 5002 Study Guide", praxis5002Route, true)}
          ${button("Open Praxis 5003 Study Guide", praxis5003Route, true)}
          ${button("Open Praxis 5004 Study Guide", praxis5004Route, true)}
          ${button("Open Praxis 5005 Study Guide", praxis5005Route, true)}
          ${link(praxis5002Companion, "ETS Preparation Materials (5002–5005)")}
          ${link("https://praxis.ets.org/test/elementary-education-multiple-subjects-subtests-5001.html", "ETS Test Details and Registration (5001–5005)")}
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
          <div class="actions">
            ${link("https://www.nestest.com/prepare/113", "Pearson Preparation Materials (113)")}
            ${link("https://www.nestest.com/prepare/114", "Pearson Preparation Materials (114)")}
          </div>
          <div class="actions">
            ${link("https://www.nestest.com/test/113", "Pearson Test Details and Registration (113)")}
            ${link("https://www.nestest.com/test/114", "Pearson Test Details and Registration (114)")}
          </div>
        </article>
      </div>
    </section>
    <section class="elementary-requirement panel" aria-labelledby="elementary-prep">
      <h2 id="elementary-prep">Study Guides in Development</h2>
      <ul class="refs">
        <li>Content knowledge · Study guides for the NES elementary content subtests.</li>
        <li>Practice and review · Practice and study plans for the remaining content subtests.</li>
      </ul>
    </section>
    <p class="elementary-source muted">Requirements reflect the Carson-Newman advising sheet for October 6, 2026 through August 31, 2027. Confirm your selections with your advisor before registering.
      ${link("https://comptroller.extglb.tn.gov/content/dam/tn/stateboardofeducation/documents/2026-sbe-meetings/may-19%2C-2026-sbe-meeting/05-19-26%20VI%20A%20Professional%20Assessments%20for%20TN%20Educators%20Policy%205.105%20Clean.pdf#page=8", "Tennessee assessment policy, Table 3")}
    </p>`;
}

function elementaryExamChoice(state) {
  const elementaryRoute = state.slug + "/elementary-education";
  return `
    <div class="narrow">
      <a class="breadcrumb" href="#${elementaryRoute}">Elementary Education K–5</a>
      <header class="page-intro">
        <span class="kicker">Tennessee Elementary Education K–5</span>
        <h1>Which Exam Should I Take?</h1>
        <p>The exam pathway has two parts. Choose one literacy assessment and one complete content knowledge route.</p>
      </header>
      <section class="panel" aria-labelledby="elementary-compare-literacy">
        <h2 id="elementary-compare-literacy">Compare the Literacy Exams</h2>
        <div class="grid">
          <article class="card elementary-option">
            <h3>Praxis 5205</h3>
            <p>Teaching Reading: Elementary</p>
            <p>150 minutes<br>90 selected-response questions and 3 constructed responses</p>
            <p>Tennessee qualifying score 159</p>
            ${button("Study for Praxis 5205", praxisReadingRoute, true)}
            ${literacyProviderLink("praxis-5205", "preparation")}
            ${literacyProviderLink("praxis-5205", "details")}
          </article>
          <article class="card elementary-option">
            <h3>NES 890</h3>
            <p>Foundations of Reading</p>
            <p>4 hours of testing<br>100 multiple-choice questions and 2 open-response assignments</p>
            <p>Tennessee qualifying score 240</p>
            ${button("Study for NES 890", nesReadingRoute, true)}
            ${literacyProviderLink("nes-890", "preparation")}
            ${literacyProviderLink("nes-890", "details")}
          </article>
        </div>
        <p class="subsection">If your program accepts either option, try the diagnostics and compare the writing prompts. Praxis asks you to explain instructional decisions across three responses. NES asks you to analyze evidence on foundational reading skills and reading comprehension in two responses. Check appointment availability and allow time for score reporting before you register.</p>
      </section>
      <section class="panel subsection" aria-labelledby="elementary-compare-content">
        <h2 id="elementary-compare-content">Choose a Content Knowledge Route</h2>
        <p>Praxis. Complete all four Elementary Education Multiple Subjects subtests, 5002–5005. Use 5001 to book them together, or schedule them individually.</p>
        <p>NES. Complete both Elementary Education subtests, 113 and 114. The literacy component of 113 is part of the content route. You still need a separate literacy assessment.</p>
        <p>Confirm your test codes and any program-specific requirements with your advisor before registering.</p>
        <div class="actions">${button("View the Elementary Education exam codes and qualifying scores", elementaryRoute)}</div>
      </section>
    </div>`;
}

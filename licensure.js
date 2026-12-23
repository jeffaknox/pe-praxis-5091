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
        next: true,
        summary: "Literacy and elementary content knowledge"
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
  if (endorsement.next) return '<span class="licensure-status next">Next in development</span>';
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
  return '<a class="breadcrumb" href="#' + state.slug + '">' + html(state.title) + ' endorsements</a>' +
    '<section class="licensure-placeholder" aria-labelledby="endorsement-title">' +
    '<span class="kicker">' + html(state.title) + ' · Grades ' + html(endorsement.grades) + '</span>' +
    '<h1 id="endorsement-title">' + html(endorsement.title) + '</h1>' +
    endorsementStatus(endorsement) +
    '<p>This guide will cover ' + html(endorsement.summary.toLowerCase()) +
    ' for this endorsement.</p></section>';
}

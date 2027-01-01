"use strict";

const literacyStudyRoutes = {
  [nes109Exam]: {
    route: nes109Route, name: "NES 109", diagnostic: nes109DiagnosticKey, full: nes109FullKey,
    provider: "Pearson", testDetails: earlyChildhoodExams[nes109Exam].details, preparation: earlyChildhoodExams[nes109Exam].prep
  },
  [praxis5025Exam]: {
    route: praxis5025Route, name: "Praxis 5025", diagnostic: praxis5025DiagnosticKey, full: praxis5025FullKey,
    provider: "ETS", testDetails: earlyChildhoodExams[praxis5025Exam].details, preparation: earlyChildhoodExams[praxis5025Exam].prep
  },
  [nes114Exam]: {
    route: nes114Route, name: "NES 114", diagnostic: nes114DiagnosticKey, full: nes114FullKey,
    provider: "Pearson", testDetails: nes114Details, preparation: nes114Preparation
  },
  [nes113Exam]: {
    route: nes113Route, name: "NES 113", diagnostic: nes113DiagnosticKey, full: nes113FullKey,
    provider: "Pearson", testDetails: "https://www.nestest.com/test/113", preparation: "https://www.nestest.com/prepare/113"
  },
  [praxis5005Exam]: {
    route:praxis5005Route, name:"Praxis 5005", diagnostic:"praxis-5005-diagnostic", full:"praxis-5005-full-exam",
    provider:"ETS", testDetails:praxis5005Details, preparation:praxis5005Companion
  },
  [praxis5004Exam]: {
    route: praxis5004Route, name: "Praxis 5004", diagnostic: "praxis-5004-diagnostic", full: "praxis-5004-full-exam",
    provider: "ETS", testDetails: praxis5004Details, preparation: praxis5004Companion
  },
  [praxis5003Exam]: {
    route: praxis5003Route, name: "Praxis 5003", diagnostic: "praxis-5003-diagnostic", full: "praxis-5003-full-exam",
    provider: "ETS", testDetails: praxis5003Details, preparation: praxis5003Companion
  },
  [praxis5002Exam]: {
    route: praxis5002Route, name: "Praxis 5002", diagnostic: "praxis-5002-diagnostic", full: "praxis-5002-full-exam",
    provider: "ETS", testDetails: praxis5002Details, preparation: praxis5002Companion
  },
  "praxis-5205": {
    route: praxisReadingRoute, name: "Praxis 5205", diagnostic: "diagnostic", full: "full-exam",
    provider: "ETS", testDetails: "https://praxis.ets.org/test/teaching-reading-elementary-5205.html",
    preparation: praxisReadingCompanion
  },
  "nes-890": {
    route: nesReadingRoute, name: "NES 890", diagnostic: "nes-890-diagnostic", full: "nes-890-full-exam",
    provider: "Pearson", testDetails: "https://www.nestest.com/test/890",
    preparation: "https://www.nestest.com/prepare/890"
  }
};

function literacyExamForAssessment(kind) {
  return Object.values(literacyStudyRoutes).find(exam => exam.diagnostic === kind || exam.full === kind);
}

function literacyProviderLink(exam, resource) {
  const { provider, testDetails, preparation } = literacyStudyRoutes[exam];
  return resource === "preparation" ? link(preparation, provider + " Preparation Materials") :
    link(testDetails, provider + " Test Details and Registration");
}

function literacyStudyCatalog(exam) {
  if (exam === nes109Exam) return nes109DiagnosticCatalog;
  if (exam === praxis5025Exam) return praxis5025Catalog;
  if (exam === nes114Exam) return nes114Catalog;
  if (exam === nes113Exam) return nes113Catalog.map(entry => ({ ...entry, section: entry.competency.section, terms: entry.target }));
  if (exam === praxis5002Exam) return praxis5002Catalog();
  if (exam === praxis5003Exam) return praxis5003Catalog();
  if (exam === praxis5005Exam) return [...praxis5005TopicCatalog,...praxis5005LessonCatalog];
  if (exam === praxis5004Exam) return [...praxis5004TopicCatalog,...praxis5004LessonCatalog];
  if (exam === "praxis-5205") {
    const sections = [...praxisReadingSections, praxisAcrossCategories];
    return sections.flatMap(section => praxis5205CategoryTopics(section).map(([id, title, outcomes]) => ({
      id, title, section, path: praxis5205TopicPath(section, id), terms: outcomes.flatMap(outcome => outcome.slice(0, 3)).join(" ")
    })));
  }
  return nes890Objectives.flatMap(({id, section, topics}) => topics.map(([topic, title, , , , target, prompt]) => ({
    id: topic, title, section, path: nes890ObjectivePath(id) + "/" + topic, terms: target + " " + prompt
  })));
}

const literacyTopicByExam = Object.fromEntries(Object.keys(literacyStudyRoutes).map(exam => [
  exam, new Map(literacyStudyCatalog(exam).map(topic => [topic.id, topic]))
]));

function literacyStudyEntries(exam) {
  if (exam === praxis5005Exam) return praxis5005LessonCatalog;
  if (exam === praxis5004Exam) return praxis5004LessonCatalog;
  return exam === praxis5003Exam ? praxis5003SkillCatalog() : [...literacyTopicByExam[exam].values()];
}

function literacyTopicRecord(exam, id) {
  return elementaryDashboardProgress(exam).topics?.[id] || {};
}

function saveLiteracyTopic(exam, id, fields) {
  const records = elementaryDashboardProgress(exam).topics || {};
  updateElementaryDashboardProgress(exam, { topics: { ...records, [id]: { ...records[id], ...fields } } });
}

function rememberLiteracyTopic(exam, id, section) {
  const current = elementaryDashboardProgress(exam);
  if (current.lastTopic !== id || current.lastSection !== section) {
    updateElementaryDashboardProgress(exam, { lastTopic: id, ...(section ? { lastSection: section } : {}) });
  }
}

function literacyTopicControls(exam, id) {
  const record = literacyTopicRecord(exam, id);
  return `
    <fieldset class="panel subsection" data-literacy-topic-controls="${exam}" data-literacy-topic-id="${html(id)}">
      <legend>My topic progress</legend>
      <div class="filters">
        <label class="reading-lesson-completion"><input type="checkbox" data-literacy-topic-field="done" ${record.done ? "checked" : ""}> Mark topic complete</label>
        <label>Confidence
          <select data-literacy-topic-field="confidence">
            ${[["", "Unrated"], ["1", "Needs review"], ["2", "Developing"], ["3", "Confident"]].map(([value, label]) => `
              <option value="${value}" ${record.confidence === value ? "selected" : ""}>${label}</option>`).join("")}
          </select>
        </label>
        <label>Study date <input type="date" data-literacy-topic-field="date" value="${html(record.date || "")}"></label>
      </div>
      ${record.quiz ? `<p class="meta">Last completed quiz · ${record.quiz.right} of ${record.quiz.total} correct</p>` : ""}
    </fieldset>`;
}

function literacySearchControls(exam) {
  const groups = [...new Map([...literacyTopicByExam[exam].values()].map(topic => [topic.section.id, topic.section])).values()];
  return `
    <section class="panel subsection" data-literacy-search="${exam}" aria-labelledby="literacy-find-heading">
      <h2 id="literacy-find-heading">Find a study topic</h2>
      <div class="filters">
        <label>Search by topic, skill, or code <input type="search" data-literacy-query placeholder="${exam === praxis5003Exam ? "Try fractions, slope, or III.F" : exam === praxis5005Exam ? "Try tides, Punnett squares, or III.B" : exam === praxis5004Exam ? "Try federalism, migration, or I.F" : "Try fluency, vowel teams, or an objective code"}"></label>
        <label>${exam === "nes-890" ? "Subarea" : "Content category"}
          <select data-literacy-filter><option value="">All areas</option>
            ${groups.map(group => `<option value="${group.id}">${html(group.title)}</option>`).join("")}
          </select>
        </label>
      </div>
      <p data-literacy-match-count role="status"></p>
      <ul class="refs" data-literacy-search-results></ul>
    </section>`;
}

function literacySearchMatches(exam, query, group) {
  const parts = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const entries = exam === praxis5004Exam || exam === praxis5005Exam ? [...literacyTopicByExam[exam].values()] : exam === praxis5003Exam ? [...literacyStudyEntries(exam), ...literacyTopicByExam[exam].values()] : literacyStudyEntries(exam);
  return entries.filter(topic => {
    const match = (topic.id + " " + topic.title + " " + topic.terms).toLowerCase();
    return (!group || topic.section.id === group) && parts.every(part => match.includes(part));
  });
}

function updateLiteracySearch(control) {
  const root = control.closest("[data-literacy-search]");
  if (!root) return;
  const query = root.querySelector("[data-literacy-query]").value;
  const group = root.querySelector("[data-literacy-filter]").value;
  const active = Boolean(query.trim() || group);
  const matches = active ? literacySearchMatches(root.dataset.literacySearch, query, group) : [];
  root.querySelector("[data-literacy-match-count]").textContent = active ? matches.length + (matches.length === 1 ? " matching topic." : " matching topics.") : "";
  root.querySelector("[data-literacy-search-results]").innerHTML = matches.map(topic =>
    `<li><a href="#${topic.path}">${html(topic.id + " · " + topic.title)}</a><span class="meta"> · ${html(topic.section.title)}</span></li>`
  ).join("");
  root.parentElement.querySelector("[data-literacy-topic-outline]").hidden = active;
}

document.addEventListener("input", event => {
  if (event.target.dataset.literacyQuery !== undefined) updateLiteracySearch(event.target);
});

document.addEventListener("change", event => {
  const control = event.target;
  if (control.dataset.literacyFilter !== undefined) updateLiteracySearch(control);
  const field = control.dataset.literacyTopicField;
  if (!field) return;
  const form = control.closest("[data-literacy-topic-controls]");
  const exam = form.dataset.literacyTopicControls;
  const id = form.dataset.literacyTopicId;
  const validTopic = literacyTopicByExam[exam]?.has(id) ||
    (exam === praxis5003Exam && praxis5003SkillLessons.has(id)) ||
    earlyChildhoodLessons.some(lesson => lesson.exam === exam && lesson.id === id);
  if (!validTopic) return;
  saveLiteracyTopic(exam, id, { [field]: field === "done" ? control.checked : control.value });
});

function literacyProgressPage(exam) {
  const { route, name, diagnostic, full } = literacyStudyRoutes[exam];
  const catalog = literacyStudyEntries(exam);
  const { topics = {}, lastTopic } = elementaryDashboardProgress(exam);
  const completed = catalog.filter(topic => topics[topic.id]?.done).length;
  const resume = catalog.find(entry => entry.id === lastTopic) || literacyTopicByExam[exam].get(lastTopic);
  const sections = [...new Map(catalog.map(topic => [topic.section.id, topic.section])).values()];
  const diagnosticReport = readReadingAssessmentState(diagnostic).report;
  const fullReport = full ? readReadingAssessmentState(full).report : null;
  const compare = full ? literacyAssessmentComparison(diagnosticReport, full, fullReport) : "";
  return `
    <article class="narrow">
      <a class="breadcrumb" href="#${route}">${name} study guide</a>
      ${intro("My " + name + " Study Plan", completed + " of " + catalog.length + (exam === praxis5003Exam || exam === praxis5004Exam || exam === praxis5005Exam ? " skills marked complete." : " topics marked complete."))}
      <div class="actions">
        ${resume ? button("Resume " + resume.title, resume.path, true) : button("Find a study topic", route + "/topics", true)}
        ${button("Open practice", route + "/practice")}
        ${!full && diagnosticReport ? button("Review Diagnostic Results", readingAssessmentPath(diagnostic) + "/results") : ""}
      </div>
      ${compare}
      ${individualDiagnosticPlan(exam)}
      ${exam === praxis5025Exam ? praxis5025SavedFullPlan() : ""}
      ${exam === praxis5003Exam ? praxis5003FullPlan() : exam === praxis5004Exam ? praxis5004FullPlan() : exam === praxis5005Exam ? praxis5005FullPlan() : ""}
      ${exam === praxis5002Exam && fullReport && diagnosticSignedIn() ? praxis5002StudyPriorities(full, fullReport) : ""}
      <section class="panel subsection">
        <h2>${exam === praxis5003Exam || exam === praxis5004Exam || exam === praxis5005Exam ? "Skill Progress" : "Topic Progress"}</h2>
        <p>Open a lesson to mark completion, set confidence, or choose a study date.</p>
        ${sections.map(section => {
          const members = catalog.filter(topic => topic.section === section);
          const done = members.filter(topic => topics[topic.id]?.done).length;
          return `<details class="literacy-reveal">
            <summary>${html(section.title)} · ${done} of ${members.length} complete</summary>
            <ul class="refs">${members.map(topic => {
              const record = topics[topic.id] || {};
              const details = [record.done ? "Complete" : "", ["", "Needs review", "Developing", "Confident"][record.confidence] || "",
                record.date ? "Study date " + record.date : "", record.quiz ? "Quiz " + record.quiz.right + "/" + record.quiz.total : ""].filter(Boolean);
              return `<li><a href="#${topic.path}">${html(topic.id + " · " + topic.title)}</a>
                ${details.length ? `<span class="meta"> · ${html(details.join(" · "))}</span>` : ""}</li>`;
            }).join("")}</ul>
          </details>`;
        }).join("")}
      </section>
      <section class="panel subsection"><h2>Teacher Licensure Exams Account</h2>${elementaryAccountAccess(exam)}</section>
    </article>`;
}

function literacyAssessmentComparison(diagnosticReport, fullKey, fullReport) {
  const full = readingAssessments[fullKey];
  const route = full.guide.route;
  const diagnosticKey = literacyExamForAssessment(fullKey).diagnostic;
  if (!diagnosticReport && !fullReport) return "";
  const baseline = diagnosticReport ? readingAssessmentItemResults(diagnosticKey, diagnosticReport) : [];
  const final = fullReport ? readingAssessmentItemResults(fullKey, fullReport) : [];
  const score = (items, section) => {
    const sample = items.filter(item => item.section === section);
    return sample.length ? sample.filter(item => item.right).length + " / " + sample.length : "No Attempt";
  };
  const rows = full.guide.sections.map(section => {
    const sample = final.filter(item => item.section === section.id);
    const missed = sample.filter(item => !item.right).length;
    return { section, missed, fraction: sample.length ? missed / sample.length : 0 };
  }).sort((left, right) => right.fraction - left.fraction);
  return `
    <section class="panel subsection">
      <h2>${fullReport ? "Study Priorities After the Full-Length Exam" : "Diagnostic Results"}</h2>
      <div class="literacy-table-wrap" tabindex="0" role="region" aria-label="Comparison of assessment results">
        <table class="literacy-table">
          <thead><tr><th scope="col">Study area</th><th scope="col">Diagnostic</th><th scope="col">Full-length</th>${fullReport ? '<th scope="col">Next step</th>' : ""}</tr></thead>
          <tbody>${rows.map(({section, missed}) => `<tr>
            <th scope="row"><a href="#${route}/${section.id}">${html(section.title)}</a></th>
            <td>${score(baseline, section.id)}</td><td>${score(final, section.id)}</td>
            ${fullReport ? `<td>${missed ? `<a href="#${route}/practice/${section.id}">Practice this area</a>` : "Maintain"}` + "</td>" : ""}
          </tr>`).join("")}</tbody>
        </table>
      </div>
      <p class="meta">${full.guide === praxis5003Guide || full.guide === praxis5004Guide || full.guide === praxis5005Guide ? "Raw correct counts" : "Selected-response counts"} from different question sets. ${full.written.length ? "Review writing separately on each results page." : ""}</p>
      <div class="actions">
        ${diagnosticReport ? button("Diagnostic results", route + "/diagnostic/results") : button("Open diagnostic", route + "/diagnostic")}
        ${fullReport ? button("Full-length results", route + "/full-exam/results") : button("Open full-length exam", route + "/full-exam")}
      </div>
    </section>`;
}

function literacyRegistrationPage(exam) {
  const { route, name, diagnostic, full, provider } = literacyStudyRoutes[exam];
  return `
    <article class="narrow">
      <a class="breadcrumb" href="#${route}">${name} study guide</a>
      ${intro("Registration and Study Strategies", "Plan your " + name + " appointment and set a study sequence.")}
      <section class="lesson">
        <h2>Before You Register</h2>
        <ol class="refs">
          <li>Confirm the exam code, your content subtests, and the date your educator preparation program needs scores.</li>
          <li>Use ${provider}’s official page to review the current fee, appointment formats, accepted identification, and accommodation process before paying.</li>
          <li>Check the official score-report schedule and confirm required recipients with your program. Save the appointment confirmation and test-day instructions.</li>
        </ol>
        <div class="actions">${literacyProviderLink(exam, "details")} ${literacyProviderLink(exam, "preparation")}</div>
      </section>
      ${exam === praxis5003Exam ? `<section class="panel subsection"><h2>Prepare for the Mathematics Subtest</h2>
        <p>Confirm with your program whether to book only 5003 or use the combined 5001 appointment. Practice entering equivalent decimals or fractions and using a scientific calculator. In 65 minutes for 50 items, aim for roughly 75 seconds per item on the first pass.</p>
        <div class="actions">${button("Which Exam Should I Take?", "tennessee/elementary-education/exam-choice")}</div>
      </section>` : ""}
      <section class="panel subsection">
        <h2>Build Your Study Sequence</h2>
        <ol class="refs">
          <li>Take the diagnostic without notes. Review priority areas and open a topic that addresses each missed skill.</li>
          <li>Study the example, answer the topic quiz, and use short practice sets to see whether you can transfer the skill to a new case.</li>
          ${readingAssessments[full]?.written.length ? "<li>Draft a written response, self-score against the provider’s criteria, and revise the part that needs stronger evidence or rationale.</li>" : "<li>Retry missed questions without notes. Explain why each answer fits the evidence before moving on.</li>"}
          ${full ? "<li>Use the full-length attempt to rehearse pacing. Compare section results and choose the next area to practice.</li>" : ""}
        </ol>
        <div class="actions">${button("Open diagnostic", readingAssessmentPath(diagnostic))} ${button("Open my study plan", route + "/progress")} ${full ? button("Open full-length exam", readingAssessmentPath(full)) : ""}</div>
      </section>
    </article>`;
}

const literacyDiagnosticTopics = {
  diagnostic: [
    "I.A", "I.B", "I.C", "I.D", "I.E", "I.F",
    "II.A", "II.B", "II.E", "II.D", "II.F", "II.G",
    "III.B", "III.D", "III.E", "III.I", "III.F", "III.G",
    "IV.A", "IV.E", "IV.K", "IV.L", "IV.L", "IV.M",
    "V.A", "V.E", "V.C", "V.F", "V.H", "V.I"
  ],
  "nes-890-diagnostic": [
    "0001.2", "0001.3", "0001.4", "0001.10", "0001.6", "0002.2", "0002.5",
    "0002.3", "0003.1", "0003.4", "0004.2", "0004.1", "0004.7",
    "0005.5", "0005.7", "0005.4", "0006.2", "0006.4", "0006.5", "0006.7",
    "0007.5", "0007.6", "0007.3",
    "0008.3", "0008.2", "0008.9", "0008.7", "0009.6", "0009.7", "0009.5"
  ]
};

function readingDiagnosticItemLink(exam, kind, item) {
  if (exam === praxis5003Exam || exam === praxis5004Exam || exam === praxis5005Exam) return "<p>" + diagnosticStudyLink(item.path, "Study " + item.skill) + "</p>";
  const topic = literacyTopicByExam[exam].get(item.topic || literacyDiagnosticTopics[kind]?.[item.number - 1]);
  return topic ? '<p>' + diagnosticStudyLink(topic.path, "Study " + topic.title) + '</p>' : "";
}

const literacyVideoResources = {
  readaloud: [
    "Interactive Readalouds: Learning from books together",
    "https://ies.ed.gov/use-work/resource-library/resource/video/interactive-readalouds-learning-books-together",
    "Identify one prompt that develops oral language and one that requires students to explain their thinking from the text."
  ],
  decoding: [
    "Foundational skills to support reading for understanding",
    "https://www.youtube.com/watch?v=-_LgkT9lyZU",
    "Identify an example of explicit decoding instruction. What would an independent check ask a student to do with a fresh word?"
  ],
  comprehension: [
    "Reading for Meaning",
    "https://youtu.be/4kdEdxg6ETY",
    "What student response would show understanding beyond reading a passage aloud accurately?"
  ]
};

function literacyVideoStudy(exam, id) {
  const topics = exam === "praxis-5205"
    ? { "I.C": "readaloud", "II.B": "decoding", "IV.B": "readaloud", "IV.D": "comprehension" }
    : { "0001.10": "readaloud", "0002.2": "decoding", "0006.9": "readaloud", "0007.7": "comprehension" };
  const video = literacyVideoResources[topics[id]];
  if (!video) return "";
  const [title, url, prompt] = video;
  return `
    <section class="panel subsection">
      <h2>Watch and Apply</h2>
      <p>${link(url, title)}</p>
      <p>Focus question. ${html(prompt)}</p>
    </section>`;
}

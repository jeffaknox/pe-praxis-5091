"use strict";

function elementaryDashboardProgress(exam) {
  return saved.elementaryReading?.[exam] || {};
}

function updateElementaryDashboardProgress(exam, changes) {
  const current = elementaryDashboardProgress(exam);
  saved.elementaryReading = { ...saved.elementaryReading, [exam]: { ...current, ...changes } };
  persist();
}

function rememberElementaryLesson(exam, section) {
  if (elementaryDashboardProgress(exam).lastSection !== section) {
    updateElementaryDashboardProgress(exam, { lastSection: section });
  }
}

function elementaryStudyStatus(key) {
  let state = readReadingAssessmentState(key);
  if (readingAssessmentTimeExpired(state.run)) {
    finishReadingAssessment(key, state);
    state = readReadingAssessmentState(key);
  }
  return state;
}

function elementaryStudyDashboard(exam, sections, route) {
  const praxis = exam === "praxis-5205";
  const diagnosticKey = praxis ? "diagnostic" : "nes-890-diagnostic";
  const timedKey = praxis ? "full-exam" : "nes-890-full-exam";
  const diagnostic = elementaryStudyStatus(diagnosticKey);
  const timed = elementaryStudyStatus(timedKey);
  const { lastSection, completed = {} } = elementaryDashboardProgress(exam);
  const completedCount = sections.filter(section => completed[section.id]).length;
  const previous = sections.find(section => section.id === lastSection);
  const browse = route + "/" + (previous || sections[0]).id;
  const diagnosticPath = readingAssessmentPath(diagnosticKey);
  const timedPath = readingAssessmentPath(timedKey);
  let nextLabel = "Start diagnostic";
  let nextPath = diagnosticPath;
  let nextMessage = "Get a personal study plan based on your diagnostic results.";
  if (timed.run) {
    nextLabel = "Resume timed exam";
    nextPath = timedPath + "/session";
    nextMessage = "Your timed exam is in progress. The countdown continues while you’re away.";
  } else if (diagnostic.run) {
    nextLabel = "Resume diagnostic";
    nextPath = diagnosticPath + "/session";
    nextMessage = "Continue where you left off in the untimed diagnostic.";
  } else if (timed.report?.timedOut) {
    nextLabel = "Review timed exam results";
    nextPath = timedPath + "/results";
    nextMessage = "Your time expired. Review your score, answer explanations, and written responses.";
  } else if (diagnostic.report) {
    nextLabel = "Open my study plan";
    nextPath = diagnosticPath + "/results";
    nextMessage = "Review the skills your diagnostic identified before taking the timed exam.";
  } else if (previous) {
    nextLabel = "Resume studying";
    nextPath = browse;
    nextMessage = "Return to " + previous.title + ", or start the diagnostic to identify priorities.";
  }
  return `
    <section class="subsection panel" aria-labelledby="elementary-next-step">
      <h2 id="elementary-next-step">Your Next Step</h2>
      <p>${html(nextMessage)}</p>
      <div class="actions">
        ${button(nextLabel, nextPath, true)}
        ${button(praxis ? "Browse study topics" : "Browse all 11 objectives", route + "/topics")}
      </div>
      <label class="subsection reading-progress-label" for="elementary-lesson-progress">Lessons marked complete · ${completedCount} of ${sections.length}</label>
      <progress id="elementary-lesson-progress" value="${completedCount}" max="${sections.length}"></progress>
      ${elementaryAccountAccess(exam)}
    </section>
    <section class="subsection" aria-labelledby="elementary-dashboard-practice">
      <h2 class="heading" id="elementary-dashboard-practice">Practice Exams</h2>
      <div class="grid">
        <article class="card practice-card">
          <h3>Diagnostic and Study Plan</h3>
          <p>Use the untimed diagnostic to decide what to review.</p>
          <div class="actions">
            ${button(diagnostic.run ? "Resume diagnostic" : "Open diagnostic", diagnosticPath + (diagnostic.run ? "/session" : ""))}
            ${diagnostic.report ? button("My study plan", diagnosticPath + "/results") : ""}
          </div>
        </article>
        <article class="card practice-card">
          <h3>Full-Length Practice Exam</h3>
          <p>${praxis ? "90 selected-response questions and three written responses in 150 minutes." : "100 multiple-choice questions and two written assignments in four hours."}</p>
          <div class="actions">
            ${button(timed.run ? "Resume timed exam" : "Open full-length exam", timedPath + (timed.run ? "/session" : ""))}
            ${timed.report ? button("Latest exam results", timedPath + "/results") : ""}
          </div>
        </article>
        ${praxis ? `
          <article class="card practice-card">
            <h3>Constructed-Response Workshop</h3>
            <p>Practice all three written-response areas with six classroom cases, model answers, and scoring guidance.</p>
            <div class="actions">${button("Practice constructed responses", route + "/assessment-instruction/workshop")}</div>
          </article>` : `
          <article class="card practice-card">
            <h3>Open Response Preparation</h3>
            <p>Prepare for both written assignments with 12 classroom cases, model responses, and a scoring guide.</p>
            <div class="actions">${button("Practice written assignments", route + "/open-response")}</div>
          </article>`}
      </div>
    </section>`;
}

function elementaryAccountAccess(context) {
  const state = account?.state() || {};
  const message = state.user
    ? `Signed in as <strong>${html(state.username)}</strong>. Lesson completion syncs through your account.`
    : "Sign in with the same account you use for the PE study guides to sync Elementary Education lesson completion.";
  return `<p class="muted">${message}</p>
    <div class="actions">${button(state.user ? "Manage account" : "Sign in or create an account", "account/" + context)}</div>`;
}

function elementaryStudyTopics(exam, sections, route) {
  const { completed = {} } = elementaryDashboardProgress(exam);
  return `
    <div class="narrow">
      <a class="breadcrumb" href="#${route}">Back to study guide</a>
      ${intro("Browse Study Topics", "Open a lesson or jump to the part you want to review.")}
      ${sections.map(section => {
        const path = route + "/" + section.id;
        const headings = section.topics?.map(([title]) => title) || section.lessons.map(([, title]) => title);
        const extended = elementaryReadingDepthLessons[exam][section.id].topics.map(([title]) => title);
        return `<section class="panel subsection">
          <h2><a href="#${path}">${html(section.title)}</a></h2>
          ${completed[section.id] ? '<p class="muted">Marked complete</p>' : ""}
          <ul class="refs">
            ${headings.concat(extended).map((title, index) =>
              `<li><a href="#${path}/topic-${index + 1}">${html(title)}</a></li>`).join("")}
          </ul>
        </section>`;
      }).join("")}
    </div>`;
}

function elementaryLessonCompletion(exam, section) {
  const checked = elementaryDashboardProgress(exam).completed?.[section] ? "checked" : "";
  return `<label class="reading-lesson-completion"><input type="checkbox" data-elementary-complete="${exam}" data-elementary-section="${section}" ${checked}> Mark lesson complete</label>`;
}

function focusElementaryTopic() {
  const topic = location.hash.match(/^#tennessee\/elementary-education\/(praxis-5205|nes-890)\/[^/]+\/topic-([1-9]\d*)$/);
  const writingCase = location.hash.match(/^#tennessee\/elementary-education\/nes-890\/open-response\/case-([a-z0-9-]+)$/);
  const workshop = location.hash === "#" + praxisReadingRoute + "/assessment-instruction/workshop";
  const headingId = writingCase ? "writing-case-" + writingCase[1] : workshop ? "praxis-reading-written-practice" :
    topic ? "elementary-topic-" + topic[2] : null;
  const heading = headingId && document.getElementById(headingId);
  if (!heading) return;
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: "start" });
}

document.addEventListener("change", ({target}) => {
  const exam = target.dataset.elementaryComplete;
  if (!exam) return;
  const completed = { ...elementaryDashboardProgress(exam).completed, [target.dataset.elementarySection]: target.checked };
  updateElementaryDashboardProgress(exam, { completed });
});

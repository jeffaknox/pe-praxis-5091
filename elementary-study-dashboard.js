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
  const math = exam === praxis5003Exam;
  const social = exam === praxis5004Exam;
  const science = exam === praxis5005Exam;
  const early = exam === praxis5025Exam;
  const foundations = exam === praxis5002Exam || math || social || science || early;
  const { diagnostic: diagnosticKey, full: timedKey } = literacyStudyRoutes[exam];
  const diagnostic = elementaryStudyStatus(diagnosticKey);
  const savedDiagnosticPlan = diagnosticSignedIn() && activeDiagnosticSummary(exam);
  const timed = elementaryStudyStatus(timedKey);
  const { lastSection, lastTopic, completed = {}, topics = {} } = elementaryDashboardProgress(exam);
  const curriculum = foundations ? literacyStudyEntries(exam).map(entry => entry.id) : sections.map(section => section.id);
  const completedCount = curriculum.filter(id => foundations ? topics[id]?.done : completed[id]).length;
  const previous = sections.find(section => section.id === lastSection);
  const recent = literacyStudyEntries(exam).find(entry => entry.id === lastTopic) || literacyTopicByExam[exam].get(lastTopic);
  const browse = recent?.path || route + "/" + (previous || sections[0]).id;
  const diagnosticPath = readingAssessmentPath(diagnosticKey);
  const timedPath = readingAssessmentPath(timedKey);
  let nextLabel = "Start diagnostic";
  let nextPath = diagnosticPath;
  let nextMessage = "Take the diagnostic as a guest or sign in to create an individual study plan.";
  if (timed.run) {
    nextLabel = "Resume timed exam";
    nextPath = timedPath + "/session";
    nextMessage = "Your timed exam is in progress. The countdown continues while you’re away.";
  } else if (diagnostic.run) {
    nextLabel = "Resume diagnostic";
    nextPath = diagnosticPath + "/session";
    nextMessage = "Continue where you left off in the untimed diagnostic.";
  } else if (timed.report) {
    nextLabel = "Open my updated study plan";
    nextPath = route + "/progress";
    nextMessage = "Compare your results by study area and choose what to practice next.";
  } else if (savedDiagnosticPlan || diagnostic.report) {
    nextLabel = savedDiagnosticPlan ? "Open My Study Plan" : "Review Diagnostic Results";
    nextPath = savedDiagnosticPlan ? route + "/progress" : diagnosticPath + "/results";
    nextMessage = savedDiagnosticPlan ? "Review your priority skills before taking the timed exam." :
      "Review your answers and sign in to create a study plan.";
  } else if (previous || recent) {
    nextLabel = "Resume studying";
    nextPath = browse;
    nextMessage = "Return to " + (recent?.title || previous.title) + ", or start the diagnostic to identify priorities.";
  }
  return `
    <section class="subsection panel" aria-labelledby="elementary-next-step">
      <h2 id="elementary-next-step">Your Next Step</h2>
      <p>${html(nextMessage)}</p>
      <div class="actions">
        ${button(nextLabel, nextPath, true)}
        ${button(exam === "nes-890" ? "Browse all 11 objectives" : "Browse content categories and topics", route + "/topics")}
      </div>
      <label class="subsection reading-progress-label" for="elementary-lesson-progress">${math || social || science ? "Skills" : foundations ? "Topics" : "Lessons"} marked complete · ${completedCount} of ${curriculum.length}</label>
      <progress id="elementary-lesson-progress" value="${completedCount}" max="${curriculum.length}"></progress>
      ${elementaryAccountAccess(exam)}
      <div class="actions">
        ${button("Open practice sets", route + "/practice")}
        ${button("Open my study plan", route + "/progress")}
        ${button("Registration and study", route + "/registration")}
      </div>
    </section>
    <section class="subsection" aria-labelledby="elementary-dashboard-practice">
      <h2 class="heading" id="elementary-dashboard-practice">Practice Exams</h2>
      <div class="grid">
        <article class="card practice-card">
          <h3>Diagnostic and Study Plan</h3>
          <p>Anyone can take the untimed diagnostic. Sign in to create an individual study plan.</p>
          <div class="actions">
            ${button(diagnostic.run ? "Resume diagnostic" : "Open diagnostic", diagnosticPath + (diagnostic.run ? "/session" : ""))}
            ${savedDiagnosticPlan ? button("My Study Plan", route + "/progress") :
              diagnostic.report ? button("Diagnostic Results", diagnosticPath + "/results") : ""}
          </div>
        </article>
        <article class="card practice-card">
          <h3>Full-Length Practice Exam</h3>
          <p>${early ? "120 selected-response questions in 120 minutes." : math ? "50 questions in 65 minutes, including numeric entry." : science ? "55 selected-response questions in 60 minutes." : social ? "60 selected-response questions in 60 minutes." : foundations ? "80 selected-response questions in 90 minutes." : praxis ? "90 selected-response questions and three written responses in 150 minutes." : "100 multiple-choice questions and two written assignments in four hours."}</p>
          <div class="actions">
            ${button(timed.run ? "Resume timed exam" : "Open full-length exam", timedPath + (timed.run ? "/session" : ""))}
            ${timed.report ? button("Latest exam results", timedPath + "/results") : ""}
          </div>
        </article>
        ${foundations ? "" : praxis ? `
          <article class="card practice-card">
            <h3>Open Response Preparation</h3>
            <p>Practice all three written-response areas with 12 classroom cases, model answers, and scoring guidance.</p>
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
    ? `Signed in as ${html(state.username)}. Your account works across all TeacherLicensureExams.com study guides.`
    : "One TeacherLicensureExams.com account works across all study guides. Sign in to sync topic progress and missed-question review across devices.";
  return `<p class="muted">${message}</p>
    <div class="actions">${button(state.user ? "Manage account" : "Sign in or create an account", "account/" + context)}</div>`;
}

function elementaryLessonCompletion(exam, section) {
  const checked = elementaryDashboardProgress(exam).completed?.[section] ? "checked" : "";
  return `<label class="reading-lesson-completion"><input type="checkbox" data-elementary-complete="${exam}" data-elementary-section="${section}" ${checked}> Mark lesson complete</label>`;
}

function focusElementaryTopic() {
  const praxisSection = location.hash.match(/^#tennessee\/elementary-education\/praxis-5002\/[^/]+\/[^/]+\/section\/([a-z0-9-]+)$/);
  const topic = location.hash.match(/^#tennessee\/elementary-education\/(praxis-5205|nes-890)\/[^/]+\/topic-([1-9]\d*)$/);
  const writingCase = location.hash.match(/^#tennessee\/elementary-education\/nes-890\/open-response\/case-([a-z0-9-]+)$/);
  const workshop = location.hash === "#" + praxisReadingRoute + "/assessment-instruction/workshop";
  const headingId = praxisSection ? "praxis-5002-heading-" + praxisSection[1] : writingCase ? "writing-case-" + writingCase[1] : workshop ? "praxis-reading-written-practice" :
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

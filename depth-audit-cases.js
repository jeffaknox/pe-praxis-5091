"use strict";

function auditCaseIndex(source) {
  return new Map(source.trim().split(/\n+/).map(line => {
    const [key, ...fields] = line.split("|").map(part => part.trim());
    return [key, fields];
  }));
}

const auditApplicationById = auditCaseIndex(peAuditCases + readingAuditCases);
const auditWritingById = auditCaseIndex(writingAuditCases);

const auditMedia = {
  motion: ["New South Wales Department of Education: Fundamental Movement Skill Videos", "https://education.nsw.gov.au/teaching-and-learning/curriculum/pdhpe/planning-programming-and-assessing-pdhpe-k-12/pedagogy/get-skilled-get-active-videos", "Select a demonstration closest to this lesson. Separate an observable movement criterion from the teacher cue that helps the learner meet it."],
  writing: ["Institute of Education Sciences: Teaching Writing to Elementary Students", "https://ies.ed.gov/use-work/resource-library/resource/video/instructional-strategies-teaching-writing-elementary-students", "Identify which part of instruction leaves the writing decision with the learner. Draft a comparable task that would reveal independent use."],
  water: ["CDC: Preventing Drowning", "https://www.cdc.gov/drowning/prevention/index.html", "Distinguish a swim skill to teach under qualified supervision from the readiness, access, and surveillance conditions that must be in place first."],
  cspap: ["CDC: Comprehensive School Physical Activity Plan", "https://www.cdc.gov/physical-activity-education/physical-activity-plan/index.html", "Identify a schoolwide opportunity and a different PE learning outcome. Explain what evidence would establish success for each."],
  standards: ["SHAPE America: National Physical Education Standards", "https://shapeamerica.org/standards/pe/new-pe-standards/", "Use the grade-span indicators to choose a behavior. Then design evidence that shows that behavior independently under an appropriate condition."],
  privacy: ["U.S. Department of Education: Photos, Videos, and FERPA", "https://studentprivacy.ed.gov/faq/faqs-photos-and-videos-under-ferpa", "Before selecting a recording tool, identify who maintains the record, whom it directly relates to, and which district procedure controls authorized access."],
  health: ["CDC: The Buzz on Energy Drinks", "https://www.cdc.gov/school-nutrition/energy-drinks/", "Identify a marketing claim a learner might hear and the type of evidence needed before relying on it."],
  foundation: ["What Works Clearinghouse: Foundational Reading Skills", "https://ies.ed.gov/ncee/wwc/PracticeGuide/21", "Identify which part of the guidance addresses the skill in the case. Compare the supported practice with the independent check."],
  idea: ["U.S. Department of Education: Physical Education Under IDEA", "https://sites.ed.gov/idea/regs/b/b/300.108", "Connect the physical education requirement to observable student participation and evidence the team can use."],
  lre: ["U.S. Department of Education: Least Restrictive Environment Requirements", "https://sites.ed.gov/idea/regs/b/b/300.114", "Distinguish evidence about needed supports from an automatic conclusion about setting."],
  "section-504": ["U.S. Department of Education: Section 504 and Disability Discrimination", "https://www.ed.gov/laws-and-policy/civil-rights-laws/disability-discrimination/frequently-asked-questions-disability-discrimination", "Name the access barrier, the intended measure, and which question should be resolved through the school’s team process."]
};

const auditMediaByLesson = new Map([
  ["concept-3-b-9", ["idea", "section-504"]],
  ["inclusive-assessment-idea-and-section-504", ["idea", "section-504"]],
  ["idea-iep-and-lre", ["idea", "lre"]],
  ["adapted-pe-ieps-and-disability-supports", ["idea"]],
  ["special-education-abbreviations", ["idea", "lre"]]
]);

const auditPhotos = {
  "landing-photo": ["audit-landing.jpg", "A student lands from a small floor-level jump while a physical education teacher observes from the side.", "Study the landing position and teacher sight line. A still image cannot establish the movement sequence or prove control across repeated attempts."],
  "book-illustration": ["audit-literary.jpg", "A child with a closed umbrella crouches near a dog beneath a bakery bench. A second child stands back with an open red umbrella.", "Compare the visible setting, actions, and objects with the bakery passage. Which detail is available only in the illustration?"]
};

function auditLearningMedia(id, keys) {
  const assets = [...new Set([...keys.split(","), ...(auditMediaByLesson.get(id) || [])])];
  const photos = assets.filter(key => Object.hasOwn(auditPhotos, key));
  const resources = assets.filter(key => Object.hasOwn(auditMedia, key) || Object.hasOwn(depthMedia, key));
  return photos.map(key => {
    const [src, alt, caption] = auditPhotos[key];
    return `<figure class="study-figure depth-photo"><img src="./${src}" alt="${html(alt)}" width="1200" height="675" loading="lazy">
      <figcaption>${html(caption)} AI-generated illustration.</figcaption></figure>`;
  }).join("") + (resources.length ? `<div class="depth-block"><h3>Study Resources</h3><ul class="depth-watch">
    ${resources.map(key => {
      const [label, url, focus] = auditMedia[key] || depthMedia[key];
      return `<li>${link(url, label)}<p>${html(focus)}</p></li>`;
    }).join("")}</ul></div>` : "");
}

const auditComparisonViews = new Map([
  ["motor-learning-practice-and-perception", ["Compare Acquisition, Retention, and Transfer", [
    ["Acquisition", "9 of 10 with a stationary partner during practice", "This tells you how the learner is performing during rehearsal. It does not show whether the improvement lasts or travels to a new situation."],
    ["Retention", "7 of 10 on the same layout after a day", "The task is the same and the delay changed. Use it to estimate whether previous performance was retained."],
    ["Transfer", "4 of 10 with a moving receiver", "The receiving situation is new. This sample identifies the remaining transfer need even while the learner shows some retention."]
  ]]],
  ["assessment-design-and-instructional-decisions", ["Group by Error Pattern", [
    ["Students A and B", "Flexion 4/5, stable finish 1/5", "Keep the demonstrated flexion. Rehearse and score a stable finish before adding another challenge."],
    ["Students C and D", "Flexion 1/5, stable finish 4/5", "Maintain the finish requirement and use an appropriate low-demand task to teach controlled flexion."]
  ]]],
  ["fitness-assessment-and-responsible-interpretation", ["Compare Fitness Evidence", [
    ["Different Protocols", "18 completions and 22 completions on unequal courses", "Report both conditions. The increase in counts does not establish a fitness gain."],
    ["Comparable Follow-Up", "Two administrations with the same course, cadence, and approved procedure", "The conditions support a fairer comparison. Consider effort, familiarity, and interpretation guidelines when explaining the result."]
  ]]],
  ["All.C", ["Compare Progress-Monitoring Samples", [
    ["Comparable Probes", "3/8, 4/8, 4/8, 5/8", "These samples indicate modest improvement on equivalent forms. Look for changes to the recurring error before revising instruction."],
    ["Rehearsed Sample", "7/8 with several practiced items", "This demonstrates performance on practiced examples. Label it separately and test a fresh equivalent form before changing the instructional decision."]
  ]]],
  ["0008.4", ["Switch Score Interpretations", [
    ["Percentile Rank", "40th percentile in the published comparison group", "This is relative standing. It does not say the student got 40% correct."],
    ["Percent Correct", "16 correct out of 20 items", "This is 80% of these items. It provides no percentile rank without appropriate comparison data."],
    ["Scaled Score", "Score on the instrument’s published scale", "Interpret with that test’s manual and any reported uncertainty. Do not compare these points directly with a different publisher’s scale."]
  ]]]
]);

function auditEvidenceExplorer(id) {
  const comparison = auditComparisonViews.get(id);
  if (!comparison) return "";
  const [title, views] = comparison;
  return `<div class="depth-block" data-audit-explorer><h3>${html(title)}</h3>
    <label class="reading-progress-label">Evidence to Interpret
      <select data-audit-view>${views.map(([name], index) => `<option value="${index}">${html(name)}</option>`).join("")}</select>
    </label>
    ${views.map(([name, data, note], index) => `<div class="feedback" data-audit-result="${index}" ${index ? "hidden" : ""}><p><strong>${html(data)}</strong></p><p>${html(note)}</p></div>`).join("")}
    <p data-audit-status role="status"></p>
  </div>`;
}

function auditTorqueExplorer() {
  return `<div class="depth-block" data-audit-torque><h3>Torque Explorer</h3>
    <p>Hold the force constant and predict what will happen as the perpendicular distance from the shoulder axis changes. This model uses a static 20-newton external force.</p>
    <label class="reading-progress-label">Perpendicular Distance
      <select data-audit-distance>
        <option value="10">10 cm</option><option value="20">20 cm</option><option value="30">30 cm</option><option value="40">40 cm</option>
      </select>
    </label>
    <output class="feedback audit-output" data-audit-torque-result role="status">20 N × 0.10 m = 2 N·m</output>
  </div>`;
}

function auditDepthPractice(id) {
  const row = auditApplicationById.get(id);
  if (!row) return amberLessonStudy(id);
  const [title, exhibit, rationale, comparison, transfer, model, assets] = row;
  return `<section class="depth-lesson subsection audit-depth-practice" aria-labelledby="audit-application">
    <h2 id="audit-application">Worked Example and Independent Practice</h2>
    <div class="depth-block"><h3>${html(title)}</h3><p class="meta">Original practice case</p><p>${html(exhibit)}</p>
      ${assets.includes("book-illustration") ? auditLearningMedia(id, "book-illustration") : ""}
      <ol class="depth-flow audit-reasoning" aria-label="Worked reasoning comparison">
        <li><strong>Reason From the Evidence</strong><span>${html(rationale)}</span></li>
        <li><strong>Compare Another Explanation or Approach</strong><span>${html(comparison)}</span></li>
      </ol>
    </div>
    ${id === "biomechanics-and-kinesiology" ? auditTorqueExplorer() : auditEvidenceExplorer(id)}
    <section class="depth-block"><h3>Independent Transfer Case</h3><p>${html(transfer)}</p>
      <details class="literacy-reveal"><summary>Compare Your Response With the Model</summary><p>${html(model)}</p>
      <p><strong>Self-check.</strong> Identify the evidence, explain the decision it supports, and state what a fresh observation should show.</p></details>
    </section>
    ${auditLearningMedia(id, assets.replace("book-illustration,", ""))}
  </section>` + amberLessonStudy(id);
}

function auditWritingDepth(id) {
  const row = auditWritingById.get(id);
  if (!row) return "";
  const [title, partial, developed, comparison, transfer, model] = row;
  return `<section class="subsection audit-writing-practice"><h4>${html(title)}</h4>
    <details class="literacy-reveal"><summary>Compare Two Draft Excerpts</summary>
      <p><strong>Partial response.</strong> ${html(partial)}</p>
      <p><strong>Better supported response.</strong> ${html(developed)}</p>
      <p><strong>What changes the score.</strong> ${html(comparison)}</p>
    </details>
    <h4 class="subsection">Independent Writing Case</h4><p>${html(transfer)}</p>
    <p class="meta">Use the same task structure: cite one strength and one need, describe instruction, and explain how it addresses the need.</p>
    <details class="literacy-reveal"><summary>Review the Independent Case Criteria</summary>
      <p>${html(model)}</p><p>Check that your response uses this exhibit’s actual evidence, connects the routine to the need, and gives an independent measure.</p>
    </details>
  </section>`;
}

document.addEventListener("change", event => {
  const select = event.target;
  if (select.dataset?.auditView != null) {
    const explorer = select.closest("[data-audit-explorer]");
    for (const observation of explorer.querySelectorAll("[data-audit-result]")) {
      observation.hidden = observation.dataset.auditResult !== select.value;
    }
    explorer.querySelector("[data-audit-status]").textContent = "Showing " + select.selectedOptions[0].textContent + ".";
  } else if (select.dataset?.auditDistance != null) {
    const explorer = select.closest("[data-audit-torque]");
    const distance = Number(select.value) / 100;
    explorer.querySelector("[data-audit-torque-result]").textContent = "20 N × " + distance.toFixed(2) + " m = " + 20 * distance + " N·m";
  }
});

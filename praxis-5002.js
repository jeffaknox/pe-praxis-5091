"use strict";

const praxis5002Videos = {
  "I.A.1": ["https://www.youtube.com/watch?v=-_LgkT9lyZU", "IES Foundational Skills to Support Reading for Understanding", "Identify a spoken-only task. Explain what changes when the teacher introduces a printed letter.", "Institute of Education Sciences"],
  "I.A.2": ["https://www.youtube.com/watch?v=-_LgkT9lyZU", "IES Foundational Skills to Support Reading for Understanding", "Find an explicit decoding example and describe an independent check with a fresh word.", "Institute of Education Sciences"],
  "I.B.1": ["https://oregoninstructionalframeworks.org/resource/video-6-narrative-language-main-idea-rel-southeast/", "REL Southeast Main Idea Video", "Which details did the teacher keep or leave out when building the main idea? How would you check for transfer?", "Oregon Instructional Frameworks (REL Southeast video)"],
  "II.A.2": ["https://ies.ed.gov/use-work/resource-library/resource/video/instructional-strategies-teaching-writing-elementary-students", "IES Instructional Strategies for Teaching Writing", "Identify a move that develops draft content. Explain how feedback about punctuation would target a different need.", "Institute of Education Sciences"]
};

const praxis5002Lab = {
  "I.A.1": ["Sound Unit Lab", "Say ‘crash’ aloud. Switch the analysis to inspect each unit.", [
    ["One Syllable", "crash", "There is one vowel nucleus, so this is one syllable."],
    ["Onset and Rime", "/kr/ + /ăsh/", "The onset ends before the vowel. The rime combines the vowel and the following sound."],
    ["Individual Phonemes", "/k/ + /r/ + /ă/ + /sh/", "The consonants of the blend cr remain separate. The digraph sh represents one sound."]
  ]],
  "I.A.3": ["Fluency Data Lab", "Compare two readers who read the same passage for a minute. Both read 94 words correctly.", [
    ["Reader A", "103 attempted − 9 errors = 94 correct", "Accuracy is about 91%. Inspect the nine miscues before asking for faster reading."],
    ["Reader B", "95 attempted − 1 error = 94 correct", "Accuracy is about 99%. Gather phrasing and comprehension evidence before choosing the next target."],
    ["Transfer Check", "Fresh comparable passage", "Collect rate, accuracy, phrasing, and a retell. A practiced passage alone can overstate general fluency."]
  ]],
  "I.B.3": ["Perspective Lab", "A warning led a caretaker to close a gate. Compare what each account makes visible.", [
    ["Shared Events", "Warning → gate closes → visitors reroute", "The accounts agree on the events while giving different consequences priority."],
    ["Elena’s Account", "‘We had to double back, and I missed my bus.’", "This account centers Elena’s personal experience. She has no direct access to the caretaker’s motives."],
    ["Caretaker’s Account", "‘I moved visitors away before the water reached the path.’", "This account explains the safety rationale. Omitting the missed bus does not show it did not occur."]
  ]],
  "I.B.4": ["Evidence Synthesis Lab", "A neighborhood group compares shade at three locations. Open each source before deciding what it can claim.", [
    ["Report", "Volunteers took readings at noon on one clear day.", "The report gives the timing and conditions but omits the readings."],
    ["Data", "Covered bench 74°F · tree shade 76°F · open path 89°F", "The covered bench is 15°F cooler than the open path at the measured time."],
    ["Supported Conclusion", "The covered bench was coolest under the recorded conditions.", "The result applies to these locations and conditions. It cannot establish year-round temperatures or explain why the sites differed."]
  ]],
  "II.B.1": ["Sentence Structure Lab", "Compare the clauses in ‘When the rain stopped, Cam opened the gate, and the runners lined up.’", [
    ["Dependent Clause", "When the rain stopped", "The subject and verb are rain and stopped. When makes the clause dependent."],
    ["Independent Clauses", "Cam opened the gate + the runners lined up", "Each contains a subject and predicate and expresses a complete thought."],
    ["Sentence Type", "One dependent clause + two independent clauses", "The sentence is compound-complex. A comma follows the introductory clause. Another precedes the conjunction joining the two independent clauses."]
  ]]
};

function praxis5002Catalog() {
  return Object.entries(praxis5002Lessons).map(([id, [title, explanation]]) => {
    const section = praxis5002Sections[id.startsWith("I.") ? 0 : 1];
    const terms = Object.entries(praxis5002Map).filter(([code]) => code.startsWith(id + ".")).flat().join(" ");
    return { id, title, section, path: praxis5002Route + "/" + section.id + "/" + id, terms: explanation + " " + terms };
  });
}

function praxis5002SectionMarkup(section, catalog) {
  return section.groups.map(([code, label]) => `
    <section class="panel subsection">
      <h3>${html(code + " · " + label)}</h3>
      <ul class="refs">${catalog.filter(topic => topic.id.startsWith(code + ".")).map(topic =>
        `<li><a href="#${topic.path}">${html(topic.id + " · " + topic.title)}</a></li>`).join("")}</ul>
    </section>`).join("");
}

function praxis5002Home(showTopics) {
  const catalog = praxis5002Catalog();
  return `
    <article>
      <a class="breadcrumb" href="#tennessee/elementary-education">Elementary Education K–5</a>
      ${intro(showTopics ? "Praxis 5002 Study Topics" : "Praxis 5002 · Reading and Language Arts",
        "Prepare for the Reading and Language Arts subtest of Elementary Education: Multiple Subjects. Study both ETS content categories, then use your diagnostic and full-length results to target practice.")}
      ${showTopics ? literacySearchControls(praxis5002Exam) : elementaryStudyDashboard(praxis5002Exam, praxis5002Sections, praxis5002Route)}
      ${showTopics ? "" : `<div class="actions subsection">
        ${literacyProviderLink(praxis5002Exam, "preparation")}
        ${literacyProviderLink(praxis5002Exam, "details")}
        ${link("https://www.etsu.edu/coe/educator-preparation/residency/documents/study-resources-5002.pdf", "ETS Guide to Additional Study Resources")}
      </div>`}
      <div class="grid subsection">${praxis5002Sections.map(section => `
        <section>
          <h2><a href="#${praxis5002Route}/${section.id}">${html(section.title)}</a></h2>
          <p>${html(section.weightText)}</p>
          ${praxis5002SectionMarkup(section, catalog)}
        </section>`).join("")}</div>
      <section class="panel subsection">
        <h2>Exam Format</h2>
        <p>The ETS subtest allows 90 minutes for 80 selected-response questions across two content categories. Use the ETS study companion to review the publisher’s directions and sample item formats.</p>
        <p>The study guide includes original examples and questions. A timed practice result is a raw practice score.</p>
        ${literacyProviderLink(praxis5002Exam, "preparation")}
      </section>
    </article>`;
}

function praxis5002TopicPage(topic, activity, subpage) {
  if (!topic) return praxis5002Home(false);
  if (topic === "topics" && !activity) return praxis5002Home(true);
  if (["diagnostic", "full-exam"].includes(topic)) return readingAssessmentPage(praxis5002Exam + "-" + topic, activity);
  const section = praxis5002Sections.find(candidate => candidate.id === topic);
  if (!section) return notFound();
  const catalog = praxis5002Catalog();
  if (!activity) return `<article class="narrow">
    <a class="breadcrumb" href="#${praxis5002Route}/topics">Praxis 5002 Study Topics</a>
    ${intro(section.title, section.weightText)}
    ${praxis5002SectionMarkup(section, catalog)}
    <div class="actions">${button("Practice This Category", praxis5002Route + "/practice/" + section.id)}</div>
  </article>`;
  const current = catalog.find(item => item.id === activity && item.section === section);
  if (!current) return notFound();
  if (subpage) return subpage === "study-lab" ? praxis5002FoundationLab(current) : notFound();
  const { id, title } = current;
  const [ , explanation, worked, transfer ] = praxis5002Lessons[id];
  const [target, task, model] = praxis5002TransferCases[id];
  const video = praxis5002Videos[id];
  const lab = praxis5002Lab[id];
  const index = catalog.indexOf(current);
  const previous = catalog[index - 1];
  const next = catalog[index + 1];
  rememberLiteracyTopic(praxis5002Exam, id, section.id);
  return `<article class="narrow">
    <a class="breadcrumb" href="#${praxis5002Route}/${section.id}">${html(section.title)}</a>
    ${intro(title, "Praxis 5002 · " + id)}
    <section class="lesson">
      <h2>Learning Target</h2><p>${html(target)}</p>
      <h2>Core Concepts</h2><p>${html(explanation)}</p>
    </section>
    ${praxis5002FoundationMarkup(current)}
    <section class="lesson subsection">
      <h2>Worked Example</h2><p>${html(worked)}</p>
      <h2>Apply the Skill</h2><p>${html(transfer)}</p>
      <h2>Skills to Practice</h2>
      <ol class="refs">${praxis5002SkillNotes[id].map((note, index) =>
        `<li>${id}.${index + 1} ${html(note)}</li>`).join("")}</ol>
    </section>
    ${id === "I.B.4" ? `<figure class="panel subsection">
      <img src="./audit-literary.jpg" alt="Two children outside a bakery, one holding an umbrella near a dog" width="850" height="480" style="max-width:100%;height:auto">
      <figcaption>Compare Words and Image. Original AI-generated illustration. “A dog waited while the children stood outside the bakery.” Identify what expressions, weather, and umbrellas add. Which motive would still require evidence from the story?</figcaption>
    </figure>` : ""}
    ${lab ? praxis5002LabMarkup(lab) : ""}
    ${video ? `<section class="panel subsection">
      <h2>Watch and Apply</h2><p>${resourceLink(video[0], html(resourceLinkLabel(video[1], video[3])), video[3])}</p><p>${html(video[2])}</p>
    </section>` : ""}
    <section class="panel subsection">
      <h2>Independent Transfer</h2><p>${html(task)}</p>
      <details class="literacy-reveal"><summary>Compare Your Reasoning with the Model</summary>
        <p>${html(model)}</p>
      </details>
    </section>
    ${amberLessonStudy(id)}
    ${praxis5002SkillPractice(id)}
    ${literacyTopicControls(praxis5002Exam, id)}
    ${readingTopicQuiz(praxis5002Exam, id)}
    <nav class="actions subsection" aria-label="Study topic navigation">
      ${next ? button("Next Topic · " + next.title, next.path, true) : button("Open My Study Plan", praxis5002Route + "/progress", true)}
      ${previous ? button("Previous Topic · " + previous.title, previous.path) : ""}
      ${button("All Study Topics", praxis5002Route + "/topics")}
    </nav>
  </article>`;
}

function praxis5002StudyPriorities(kind, report) {
  if (!report) return "";
  const results = readingAssessmentItemResults(kind, report);
  const topics = praxis5002Catalog().map(topic => {
    const sampled = results.filter(item => item.topic === topic.id);
    const missed = sampled.filter(item => !item.right);
    return { ...topic, sampled, missed };
  }).filter(topic => topic.sampled.length);
  const priorities = topics.filter(topic => topic.missed.length).sort((left, right) =>
    right.missed.length / right.sampled.length - left.missed.length / left.sampled.length ||
    right.missed.length - left.missed.length ||
    right.section.weight - left.section.weight);
  const strengths = topics.filter(topic => !topic.missed.length);
  return `
    <section class="panel subsection">
      <h2>${kind.endsWith("diagnostic") ? "Your Diagnostic Study Plan" : "Your Updated Study Plan"}</h2>
      ${priorities.length ? `<p>Start with the highest proportion of missed questions. Skipped questions count here because they supplied no evidence of mastery. Where proportions tie, the plan uses the number missed, then the test category weight.</p>
        <ol class="refs">${priorities.map(topic => {
          const skipped = topic.missed.filter(item => item.selected == null).length;
          return `<li><a href="#${topic.path}">${html(topic.title)}</a>
             · ${topic.sampled.length - topic.missed.length} of ${topic.sampled.length} correct
            ${skipped ? ` · ${skipped} skipped` : ""}</li>`;
        }).join("")}</ol>
        <p>For each priority, work through the example, try Independent Transfer before opening the model, and take the topic quiz. Retry the assessment questions after a break and explain each answer in your own words.</p>` :
        "<p>You answered all sampled questions correctly. Review flagged or guessed items and check whether you can reproduce the reasoning on a new example.</p>"}
      ${strengths.length ? `<h3>Strengths to Maintain</h3>
        <p>${html(strengths.map(topic => topic.title).join(", "))}. Use mixed review to revisit these skills. The result reflects the items sampled.</p>` : ""}
      <div class="actions">
        ${button("Open Missed-Question Review", praxis5002Route + "/practice")}
        ${kind.endsWith("diagnostic") ? button("Open Full-Length Practice Exam", praxis5002Route + "/full-exam", true) : ""}
      </div>
    </section>`;
}

function praxis5002LabMarkup([title, direction, views]) {
  return `<section class="panel subsection" data-5002-lab>
    <h2>${html(title)}</h2><p>${html(direction)}</p>
    <div class="actions">${views.map(([label], index) =>
      `<button class="button" type="button" data-5002-view="${index}" aria-controls="praxis-5002-lab-${index}" aria-pressed="${index === 0}">${html(label)}</button>`).join("")}</div>
    <div aria-live="polite">${views.map(([, display, rationale], index) =>
      `<div id="praxis-5002-lab-${index}" data-5002-panel ${index ? "hidden" : ""}>
        <p>${html(display)}</p><p>${html(rationale)}</p>
      </div>`).join("")}</div>
  </section>`;
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-5002-view]");
  if (!button) return;
  const lab = button.closest("[data-5002-lab]");
  lab.querySelectorAll("[data-5002-view]").forEach(control =>
    control.setAttribute("aria-pressed", String(button === control)));
  lab.querySelectorAll("[data-5002-panel]").forEach((panel, index) =>
    panel.hidden = index !== Number(button.getAttribute("data-5002-view")));
});

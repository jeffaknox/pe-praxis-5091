"use strict";

const depthMedia = {
  supervision: ["IRIS Center: Active Supervision", "https://iris.peabody.vanderbilt.edu/module/bi2-elem/cresource/q1/p04/", "Identify when the teacher moves, scans, and interacts. Sketch how you would preserve those three actions when several groups move at once in a gym."],
  adapted: ["Sarah Fuller: How to Adapt PE Activities for Students With Disabilities", "https://www.youtube.com/watch?v=K-q9nDt6na4", "Identify the movement goal and the barrier each change addresses. Explain what you would observe during a trial before keeping or changing the adaptation."],
  emergency: ["American Heart Association: A School Cardiac Emergency Response Plan in Action", "https://www.youtube.com/watch?v=Dk-5KWFBczs", "Listen for what was planned before the incident. Reconstruct the roles involved in recognizing the emergency, obtaining help, and bringing equipment."],
  concussion: ["CDC HEADS UP: Recognizing Concussion Signs", "https://archive.cdc.gov/www_cdc_gov/digital-social-media-tools/cdctv/concussion-heads-up/concussion-heads-up.html", "Separate what an adult can observe from symptoms the student can report. Explain why a teacher’s observations should initiate the response protocol."],
  models: ["Risto Marttinen: The Tactical Games Approach", "https://www.youtube.com/watch?v=Zv_yfzLo8Ew", "Write down one game problem, the question that makes students think about it, and the skill rehearsal you would use before replaying the game."],
  decoding: ["Regional Educational Laboratory Southeast: Letter–Sound Practice and Building Words", "https://www.youtube.com/watch?v=YqCmnbbVBjg", "Notice what the adult asks the child to do with the letters. Identify which step would test the skill independently and which step still supplies a model."],
  silentE: ["Regional Educational Laboratory Southeast: Spelling and Reading Words With Silent E", "https://www.youtube.com/watch?v=yKGL63QQUo4", "Watch how spelling and reading reveal different aspects of the same pattern. Plan one fresh item that changes the base word while preserving the target spelling pattern."],
  questioning: ["Regional Educational Laboratory West: Questioning for Reading Comprehension", "https://www.youtube.com/watch?v=5C2bdmpOdnE", "Compare a question that retrieves a stated fact with one that requires linking details. Draft a question for each level and identify what evidence an accurate answer would use."],
  mainIdea: ["Regional Educational Laboratory Southeast: Narrative Language and Main Idea", "https://oregoninstructionalframeworks.org/resource/video-6-narrative-language-main-idea-rel-southeast/", "Notice how the teacher helps students move from details to a broader statement. Design a way to check the same thinking in a new passage after the prompts are removed."]
};

const depthSources = {
  ideaPE: ["U.S. Department of Education: IDEA Physical Education", "https://sites.ed.gov/idea/regs/b/b/300.108"],
  ideaEvaluation: ["U.S. Department of Education: IDEA Evaluation Procedures", "https://sites.ed.gov/idea/regs/b/d/300.304"],
  ideaGoals: ["U.S. Department of Education: IDEA IEP Requirements", "https://sites.ed.gov/idea/regs/b/d/300.320"],
  concussion: ["CDC HEADS UP: Responding to a Sports-Related Concussion", "https://www.cdc.gov/heads-up/response/index.html"],
  emergency: ["American Heart Association: School Cardiac Emergency Response Plan Checklist", "https://cpr.heart.org/-/media/CPR-Files/Training-Programs/CERP_2023/2023_0224F_AHACommunity_CERP_Checklist_Schools.pdf"],
  foundation: ["What Works Clearinghouse: Foundational Skills to Support Reading for Understanding in K–3", "https://ies.ed.gov/ncee/wwc/PracticeGuide/21"],
  understanding: ["What Works Clearinghouse: Improving Reading Comprehension in K–3", "https://ies.ed.gov/ncee/wwc/PracticeGuide/14"],
  framework: ["Pearson: NES 890 Preparation Materials", "https://www.nestest.com/prepare/890"]
};

function depthTable([caption, headers, rows]) {
  return `<div class="literacy-table-wrap depth-table-wrap" tabindex="0" role="region" aria-label="${html(caption)}">
    <table class="literacy-table"><caption>${html(caption)}</caption>
    <thead><tr>${headers.map(header => `<th scope="col">${html(header)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(([first,...rest]) => `<tr><th scope="row">${html(first)}</th>${rest.map(cell => `<td>${html(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
}

function depthDecisionLab(decisions) {
  return `<section class="depth-block"><h3>Decision Lab</h3>
    <p>Choose an action at each step and read the feedback. Then use the independent case to explain your own decision.</p>
    ${decisions.map(([prompt, options, correct], index) => `
      <fieldset class="depth-decision" data-depth-decision data-correct="${correct}">
        <legend>${index + 1}. ${html(prompt)}</legend>
        ${options.map(([label, reason], position) =>
          `<button type="button" class="choice" data-depth-option="${position}" aria-pressed="false">${html(label)}</button>
          <template data-depth-reason="${position}">${html(reason)}</template>`).join("")}
        <p data-depth-feedback role="status"></p>
      </fieldset>`).join("")}
  </section>`;
}

const depthEvidenceViews = {
  "active-supervision-and-equitable-practice-time": {
    heading: "Compare Practice Opportunities",
    prompt: "Switch between the two 90-second samples. Look for the student who gains the most opportunities and decide whose next lesson still needs a skill cue.",
    views: [
      ["One Queue", [["A",7,5],["B",5,3],["C",2,2],["D",1,0]], "Attempt totals vary from one to seven. C and D need more opportunities before you can interpret their skill reliably."],
      ["Partner Lanes", [["A",6,5],["B",6,4],["C",6,5],["D",5,1]], "C and D gain four attempts each. D now has enough attempts to show an accuracy need that the original layout largely hid."]
    ]
  },
  "adapted-pe-evaluation-ieps-and-progress-monitoring": {
    heading: "Compare Goal Monitoring Conditions",
    prompt: "Switch between independent and supported observations. Decide which results belong in a report on progress toward the goal of four accurate rolls in five tries.",
    views: [
      ["Independent Probes", [["Baseline",5,2],["Week 1",5,2],["Week 2",5,3],["Week 3",5,3]], "Independent scores reach three of five. The goal specifies four of five over three comparable probes."],
      ["Supported and Changed Conditions", [["Individual release prompts",5,4],["Standard ball at 3 m",5,1]], "The 4 of 5 shows what Morgan can accomplish with additional prompts. The 1 of 5 shows performance in a different task condition. Neither counts as an independent goal probe."]
    ]
  }
};

function depthEvidenceExplorer(id) {
  const evidence = depthEvidenceViews[id];
  if (!evidence) return "";
  const maximum = Math.max(...evidence.views.flatMap(([, rows]) => rows.map(([, attempts]) => attempts)));
  return `<section class="depth-block" data-depth-explorer><h3>${html(evidence.heading)}</h3>
    <p>${html(evidence.prompt)}</p>
    <label class="reading-progress-label">Observation condition
      <select data-depth-view>${evidence.views.map(([name], index) => `<option value="${index}">${html(name)}</option>`).join("")}</select>
    </label>
    ${evidence.views.map(([, rows, note], index) => `<div data-depth-chart="${index}" ${index ? "hidden" : ""}>
      <dl class="depth-chart">${rows.map(([name, attempts, accurate]) => `
        <div><dt>${html(name)}</dt><dd><meter min="0" max="${maximum}" value="${attempts}" aria-label="Attempts"></meter>
        <span>${attempts} attempts, ${accurate} accurate</span></dd></div>`).join("")}</dl>
      <p>${html(note)}</p></div>`).join("")}
    <span data-depth-chart-status role="status"></span>
  </section>`;
}

function deepStudyLesson(id) {
  const lesson = physicalEducationDepthLessons[id] || literacyDepthLessons[id];
  if (!lesson) return "";
  const photo = id === "routines-active-supervision-and-equitable-practice" ? "pe" : id === "0009.2" ? "reading" : "";
  return `<section class="lesson subsection depth-lesson" aria-labelledby="depth-lesson-title">
    <h2 id="depth-lesson-title">Worked Cases and Independent Practice</h2>
    <p>${html(lesson.goal)}</p>
    ${photo ? depthPhoto(photo) : ""}
    <ol class="depth-flow" aria-label="Reasoning sequence">${lesson.flow.map(([label, description]) =>
      `<li><strong>${html(label)}</strong><span>${html(description)}</span></li>`).join("")}</ol>
    ${lesson.teach.map(([heading, ...paragraphs]) =>
      `<section class="depth-block"><h3>${html(heading)}</h3>${paragraphs.map(p => `<p>${html(p)}</p>`).join("")}</section>`).join("")}
    ${lesson.cases.map(({ title, context, table, reasoning }) => `
      <section class="depth-block"><h3>${html(title)}</h3>
        <p class="meta">Fictional classroom case</p><p>${html(context)}</p>
        ${table ? depthTable(table) : ""}
        <details class="literacy-reveal">
          <summary>Review the worked reasoning</summary>
          ${reasoning.map(([label, p]) => `<p><strong>${html(label)}.</strong> ${html(p)}</p>`).join("")}
        </details>
      </section>`).join("")}
    ${depthEvidenceExplorer(id)}
    ${depthDecisionLab(lesson.decisions)}
    <section class="depth-block"><h3>Independent Transfer Case</h3>
      <p>${html(lesson.transfer.prompt)}</p>
      ${lesson.transfer.table ? depthTable(lesson.transfer.table) : ""}
      <details class="literacy-reveal"><summary>Compare your response with the model</summary>
        <p>${html(lesson.transfer.answer)}</p>
        <h4>Self-Check Criteria</h4><ul class="refs">${lesson.transfer.criteria.map(p => `<li>${html(p)}</li>`).join("")}</ul>
      </details>
    </section>
    ${lesson.media.length ? `<section class="depth-block"><h3>Watch and Apply</h3><ul class="depth-watch">
      ${lesson.media.map(key => {const [name, url, prompt] = depthMedia[key];return `<li>${link(url, name)}<p>${html(prompt)}</p></li>`;}).join("")}
    </ul></section>` : ""}
    ${lesson.sources.length ? `<section class="depth-block"><h3>Teaching and Practice References</h3>
      <ul class="refs">${lesson.sources.map(key => {const [name, url] = depthSources[key];return `<li>${link(url, name)}</li>`;}).join("")}</ul>
    </section>` : ""}
  </section>`;
}

function depthPhoto(key) {
  const photos = {
    pe: ["A PE teacher observes children practicing foam-ball rolls at activity stations in a school gym.", "Use the photo to identify how equipment placement and teacher position influence which students the teacher can see."],
    reading: ["A teacher listens as two elementary learners examine a reading and writing sample at a classroom table.", "Use the exhibits below to distinguish what a student can explain orally from what the student writes independently."]
  };
  const [alt, caption] = photos[key];
  return `<figure class="study-figure depth-photo"><img src="./depth-${key}.jpg" alt="${alt}" loading="lazy" width="1200" height="675">
    <figcaption>${caption} AI-generated illustration.</figcaption></figure>`;
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-depth-option]");
  if (button?.dataset.depthOption == null) return;
  const fieldset = button.closest("[data-depth-decision]");
  const position = button.dataset.depthOption;
  const correct = position === fieldset.dataset.correct;
  for (const option of fieldset.querySelectorAll("[data-depth-option]")) {
    option.setAttribute("aria-pressed", String(option === button));
    option.classList.toggle("correct", option === button && correct);
    option.classList.toggle("missed", option === button && !correct);
  }
  const reason = fieldset.querySelector(`[data-depth-reason="${position}"]`).content.textContent;
  fieldset.querySelector("[data-depth-feedback]").textContent = (correct ? "Well supported. " : "Reconsider. ") + reason;
});

document.addEventListener("change", event => {
  const select = event.target;
  if (select.dataset?.depthView == null) return;
  const explorer = select.closest("[data-depth-explorer]");
  for (const chart of explorer.querySelectorAll("[data-depth-chart]")) {
    chart.hidden = chart.dataset.depthChart !== select.value;
  }
  explorer.querySelector("[data-depth-chart-status]").textContent = "Showing " + select.selectedOptions[0].textContent + ".";
});

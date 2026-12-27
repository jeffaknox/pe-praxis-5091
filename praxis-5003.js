"use strict";

function praxis5003NumericValue(value) {
  const input = String(value ?? "").trim().replaceAll("−", "-");
  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:\s*\/\s*[+-]?(?:\d+(?:\.\d+)?|\.\d+))?$/.test(input)) return NaN;
  const [numerator, divisor = 1] = input.split("/").map(Number);
  return divisor === 0 ? NaN : numerator / divisor;
}

function praxis5003NumericCorrect(value, expected) {
  const number = praxis5003NumericValue(value);
  return Number.isFinite(number) && Math.abs(number - expected) <= 1e-12 * Math.max(1, Math.abs(expected));
}

function praxis5003Calculator() {
  return `<details class="panel subsection"><summary>Practice Calculator</summary>
    <label for="math-entry">Expression</label>
    <input id="math-entry" type="text" maxlength="100" autocomplete="off" spellcheck="false" placeholder="(18.5 − 6) ÷ 2">
    <p class="meta">Use +, −, ×, ÷, ^, parentheses, or sqrt( ). This calculator uses degrees for sin( ), cos( ), and tan( ).</p>
    <button class="button" type="button" data-praxis-5003-calculate>Calculate</button>
    <p><output data-praxis-5003-output aria-live="polite"></output></p>
  </details>`;
}

function praxis5003Calculate(expression, answer = NaN) {
  const input = expression.toLowerCase().replaceAll("−", "-").replaceAll("×", "*").replaceAll("÷", "/").replaceAll("π", "pi").replace(/\s/g, "");
  const tokens = input.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[a-z]+|[-+*/^()]/g) || [];
  if (tokens.join("") !== input || !tokens.length || tokens.length > 100) return NaN;
  const toRadians = value => (value % 360) * Math.PI / 180;
  const functions = {
    sqrt: Math.sqrt, log: Math.log10, ln: Math.log, abs: Math.abs, exp: Math.exp,
    sin: value => Math.sin(toRadians(value)), cos: value => Math.cos(toRadians(value)),
    tan: value => Math.abs(Math.cos(toRadians(value))) < 1e-15 ? NaN : Math.tan(toRadians(value))
  };
  const constants = { pi: Math.PI, e: Math.E, ans: answer };
  const priorities = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };
  let position = 0;
  function evaluate(minimum) {
    const token = tokens[position++];
    let value;
    if (token === "-" || token === "+") value = (token === "-" ? -1 : 1) * evaluate(3);
    else if (Object.hasOwn(constants, token)) value = constants[token];
    else if (token === "(" || Object.hasOwn(functions, token)) {
      if (token !== "(" && tokens[position++] !== "(") return NaN;
      value = evaluate(1);
      if (tokens[position++] !== ")") return NaN;
      if (token !== "(") value = functions[token](value);
    } else value = Number(token);
    if (!Number.isFinite(value)) return NaN;
    while (priorities[tokens[position]] >= minimum) {
      const operator = tokens[position++];
      const next = evaluate(priorities[operator] + (operator === "^" ? 0 : 1));
      if (operator === "+") value += next;
      else if (operator === "-") value -= next;
      else if (operator === "*") value *= next;
      else if (operator === "/") value /= next;
      else value **= next;
      if (!Number.isFinite(value)) return NaN;
    }
    return value;
  }
  const result = evaluate(1);
  return position === tokens.length && Number.isFinite(result) ? result : NaN;
}

document.addEventListener("click", event => {
  if (!event.target.closest("[data-praxis-5003-calculate]")) return;
  const panel = event.target.closest("details");
  const result = praxis5003Calculate(panel.querySelector("input").value);
  panel.querySelector("output").textContent = Number.isFinite(result) ? String(Number(result.toPrecision(12))) : "Enter a valid expression with a finite result.";
});

const praxis5003Exhibits = {
  "I.A": ["Place-Value Chart", ["Thousands", "Hundreds", "Tens", "Ones", "Tenths", "Hundredths"], [["6", "0", "4", "2", "0", "8"]], "The number is 6,042.08. Explain what changes if the 8 moves left one column."],
  "I.B": ["Partial-Products Area Model", ["Side Length", "20", "7"], [["30", "600", "210"], ["4", "80", "28"]], "Each interior cell represents a rectangle. Add the four cells to get 918 for 34×27."],
  "I.C": ["Ratio Table", ["Copies", "0", "2", "4", "6"], [["Print Cost", "$0", "$6", "$12", "$18"], ["With Setup Fee", "$2", "$8", "$14", "$20"]], "Check which row has a constant ratio of cost to copies. The other has the same constant differences but a starting charge."],
  "II.B": ["Table to Equation", ["Hours", "0", "2", "5"], [["Cost", "$10", "$18", "$30"]], "Compare the rise in cost to the elapsed hours. A rate of $4 per hour and an initial cost of $10 give C=4h+10."],
  "III.B": ["Cube Net", ["Column 1", "Column 2", "Column 3", "Column 4"], [["", "Top", "", ""], ["Side A", "Side B", "Side C", "Side D"], ["", "Bottom", "", ""]], "The four sides form a strip. The two caps fold over opposite ends. Each labeled cell is one face."],
  "III.C": ["Coordinate Grid", ["y / x", "−2", "−1", "0", "1", "2"], [["2", "A", "", "↑", "", "B"], ["1", "", "", "│", "", ""], ["0", "←", "─", "O", "─", "→"], ["−1", "D", "", "│", "", "C"]], "The origin O is (0,0). A and B share y=2. Connecting the four vertices gives a 4-by-3 rectangle."],
  "III.F": ["Compare an Observed Distribution", ["Score Interval", "Group A", "Group B"], [["0–9", "3", "0"], ["10–19", "8", "13"], ["20–29", "3", "1"]], "Draw histograms using these intervals on a common scale. Both groups have 14 observations, with Group B more concentrated in the middle interval."]
};

function praxis5003Exhibit(topic) {
  const exhibit = praxis5003Exhibits[topic];
  if (!exhibit) return "";
  return depthTable(exhibit.slice(0, 3)) + `<p class="meta">${html(exhibit[3])}</p>`;
}

function praxis5003Outline(sections, expandSkills = false) {
  const catalog = praxis5003Catalog();
  return sections.map(section => `<section class="panel subsection">
    <h2><a href="#${praxis5003Route}/${section.id}">${html(section.number + " · " + section.title)}</a></h2>
    <p>${section.weight}% of the subtest · about ${section.count} questions</p>
    <p>${html(section.summary)}</p>
    <ul class="refs">${catalog.filter(topic => topic.section === section).map(topic =>
      `<li><a href="#${topic.path}">${html(topic.id + " · " + topic.title)}</a>
        ${expandSkills ? `<details class="math-index-skills"><summary>Show ${praxis5003Skills(topic.id).length} Skill Lessons</summary>
          <ol class="math-skill-list">${praxis5003Skills(topic.id).map(skill => `<li><a href="#${praxis5003Path(skill.id)}">${html(skill.id + " · " + skill.title)}</a></li>`).join("")}</ol>
        </details>` : ""}</li>`).join("")}</ul>
  </section>`).join("");
}

function praxis5003PageContent(topic, activity, skillId, child) {
  if (["diagnostic", "full-exam"].includes(topic)) return readingAssessmentPage(praxis5003Exam + "-" + topic, activity);
  const base = praxis5003Route;
  if (topic === "teaching" && !activity) return praxis5003TeachingIndex();
  if (!topic || topic === "topics") return `<article>
    <a class="breadcrumb" href="#${topic ? base : "tennessee/elementary-education"}">${topic ? "Praxis 5003 Study Guide" : "Elementary Education K–5"}</a>
    ${intro(topic ? "Praxis 5003 Study Topics" : "Praxis 5003 · Mathematics",
      "Prepare for the mathematics subtest of Elementary Education: Multiple Subjects. Browse 96 skill lessons across the 15 topics in the three ETS content categories.")}
    ${topic ? literacySearchControls(praxis5003Exam) : elementaryStudyDashboard(praxis5003Exam, praxis5003Sections, base)}
    <div class="actions">${button("Math Misconceptions and Manipulatives", base + "/teaching")}</div>
    <div data-literacy-topic-outline>${praxis5003Outline(praxis5003Sections, topic === "topics")}</div>
    <section class="panel subsection"><h2>Exam Format</h2>
      <p>ETS lists 50 questions in 65 minutes. The computer-delivered subtest uses single-selection, multiple-selection, and numeric-entry questions and provides an on-screen scientific calculator. It may include unscored items.</p>
      <p>This guide uses original lessons, questions, and exhibits. All 50 practice questions count toward your raw practice score.</p>
      <div class="actions">${literacyProviderLink(praxis5003Exam, "details")} ${literacyProviderLink(praxis5003Exam, "preparation")}
      ${link("https://www.etsu.edu/coe/educator-preparation/residency/documents/study-resources-5003.pdf", "ETS Additional Study Resources")}
      ${button("Which Exam Should I Take?", "tennessee/elementary-education/exam-choice")}</div>
    </section>
  </article>`;
  const section = praxis5003Sections.find(category => category.id === topic);
  if (!section) return notFound();
  if (!activity) return `<article class="narrow">
    <a class="breadcrumb" href="#${base}/topics">Praxis 5003 Study Topics</a>
    ${intro(section.title, section.summary)}
    <ul class="refs">${praxis5003Catalog().filter(item => item.section === section).map(item =>
      `<li><a href="#${item.path}">${html(item.id + " · " + item.title)}</a> · ${praxis5003Skills(item.id).length} skills</li>`).join("")}</ul>
    <div class="actions">${button("Practice This Category", base + "/practice/" + topic, true)}</div>
  </article>`;
  const catalog = praxis5003Catalog();
  const index = catalog.findIndex(item => item.id === activity && item.section === section);
  if (index < 0) return notFound();
  const current = catalog[index];
  if (skillId) return praxis5003SkillPage(current, skillId, child);
  const previous = catalog[index - 1];
  const next = catalog[index + 1];
  const skills = praxis5003Skills(activity);
  return `<article class="narrow">
    <a class="breadcrumb" href="#${base}/${section.id}">${html(section.title)}</a>
    ${intro(current.title, "Praxis 5003 · " + current.id)}
    <div class="panel"><h2>Skills in This Topic</h2>
      <ol class="math-skill-list">${skills.map(skill => `<li><a href="#${praxis5003Path(skill.id)}">${html(skill.id + " · " + skill.title)}</a></li>`).join("")}</ol>
    </div>
    <section class="panel subsection"><h2>Recognize and Reteach</h2>
      <ul class="refs">${praxis5003TeachingLinks(activity)}</ul>
    </section>
    ${praxis5003Exhibit(activity)}
    ${readingTopicQuiz(praxis5003Exam, current.id)}
    ${studyTopicNavigation(previous, next, {
      back: !previous && {title: "All Study Topics", path: base + "/topics"},
      finish: {title: "Open My Study Plan", path: base + "/progress"}
    })}
  </article>`;
}

function praxis5003SkillCatalog() {
  return praxis5003Catalog().flatMap(topic => praxis5003Skills(topic.id).map(skill => ({
    id: skill.id, title: skill.title, section: topic.section, path: praxis5003Path(skill.id),
    terms: [topic.title, praxis5003WorkbookTargets[skill.id], skill.concept].join(" ")
  })));
}

function praxis5003SkillPage(topic, skillId, child) {
  const skill = praxis5003SkillLessons.get(skillId);
  if (!skill || praxis5003TopicId(skillId) !== topic.id) return notFound();
  if (child) return child === "model-lab" ? praxis5003FoundationLab(skillId) : notFound();
  const list = praxis5003SkillCatalog();
  const position = list.findIndex(entry => entry.id === skillId);
  const previous = list[position - 1], next = list[position + 1];
  const extra = praxis5003SkillExtensions.get(skillId);
  const visual = praxis5003Visuals[skillId];
  rememberLiteracyTopic(praxis5003Exam, skillId, topic.section.id);
  const transfer = (prompt, model) => `<div class="subsection"><p>${html(prompt)}</p>
    <details class="literacy-reveal"><summary>Check Your Reasoning</summary><p>${html(model)}</p></details></div>`;
  return `<article class="narrow">
    <a class="breadcrumb" href="#${topic.path}">${html(topic.title)}</a>
    ${intro(skill.title, "Praxis 5003 · " + skill.id)}
    ${praxis5003TeachingCases.has(skillId) ? '<div class="actions"><button class="button" type="button" data-math-teaching-jump>Jump to Recognize and Reteach</button></div>' : ""}
    <section class="lesson subsection">
      <h2>What You Need to Learn</h2><p>${html(praxis5003WorkbookTargets[skillId])}</p>
    </section>
    ${praxis5003FoundationSection(skillId)}
    <section class="lesson subsection">
      <h2>How It Works</h2><p>${html(skill.concept)}</p>
      <h2>Worked Example</h2><p>${html(skill.worked)}</p>
      ${praxis5003Contrasts.has(skillId) ? `<h2>Compare Cases</h2><p>${html(praxis5003Contrasts.get(skillId))}</p>` : ""}
      ${extra ? `<h2>${html(extra[0])}</h2><p>${html(extra[1])}</p>` : ""}
    </section>
    ${visual ? visual() : ""}
    ${skillId === "II.A.7" ? praxis5003FormulaMedia() : ""}
    <section class="lesson subsection"><h2>Try It</h2>
      ${transfer(skill.prompt, skill.model)}
      ${praxis5003GraphTasks[skillId]?.() ?? (extra ? transfer(extra[2], extra[3]) : "")}
    </section>
    ${praxis5003TeachingSection(skillId)}
    ${literacyTopicControls(praxis5003Exam, skillId)}
    <div class="math-skill-quiz">${readingTopicQuiz(praxis5003Exam, skillId)}</div>
    ${studyTopicNavigation(previous, next, {
      back: {title: "Back to Topic", path: topic.path},
      finish: {title: "Open My Study Plan", path: praxis5003Route + "/progress"}
    })}
  </article>`;
}

function praxis5003FullSummary(report) {
  const items = readingAssessmentItemResults("praxis-5003-full-exam", report);
  const priorities = new Map();
  for (const item of items.filter(item => !item.right)) {
    if (!priorities.has(item.topic)) priorities.set(item.topic, []);
    priorities.get(item.topic).push(item);
  }
  const ordered = [...priorities].sort(([, a], [, b]) => {
    const rank = group => group.reduce((score, item) => score + (item.selected == null ? 0.5 : 1), 0) * praxis5003Sections.find(section => section.id === group[0].section).weight;
    return rank(b) - rank(a);
  });
  return {
    completedAt: report.completedAt,
    priorities: ordered.map(([topic, misses]) => ({
      topic, wrong: misses.filter(item => item.selected != null).length, skipped: misses.filter(item => item.selected == null).length,
      skills: [...new Set(misses.map(item => item.skillId))]
    }))
  };
}

function praxis5003FullPlan(summary = saved.praxis5003FullPlan) {
  if (!summary || !diagnosticSignedIn()) return "";
  const priorities = summary.priorities;
  return `<section class="panel subsection">
    <h2>Priorities From the Full-Length Exam</h2>
    <p>${priorities.length ? "Work through recurring misses first. Where the sample is limited, confirm the skill on its lesson’s independent check." : "All practice items were correct. Use a mixed set to confirm your recall."}</p>
    ${priorities.length ? `<ol class="refs">${priorities.map(({ topic, wrong, skipped, skills }) => `<li class="subsection">
      ${html(praxis5003Topics[topic])} · ${wrong} incorrect · ${skipped} skipped
      <ul class="refs">${skills.map(id => `<li>${diagnosticStudyLink(praxis5003Path(id), praxis5003SkillLessons.get(id).title)}</li>`).join("")}</ul>
      ${diagnosticStudyLink(praxis5003Route + "/practice/" + topic, "Practice This Topic")}
    </li>`).join("")}</ol>` : ""}
  </section>`;
}

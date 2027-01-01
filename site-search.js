"use strict";

function siteSearchWords(value) {
  return String(value ?? "").normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .match(/[a-z0-9]+/g) ?? [];
}

function buildSiteSearchIndex() {
  const entries = new Map();
  const scopes = new Map([["site", "Website"]]);
  function add(path, title, scope = "site", code = "", terms = "") {
    if (!path || !title || entries.has(path)) return;
    const titleKey = siteSearchWords(title).join(" ");
    const codeKey = siteSearchWords(code).join(" ");
    entries.set(path, {
      path, title, scope, context: scopes.get(scope), code,
      titleKey, codeKey,
      words: [...new Set(siteSearchWords([title, code, scopes.get(scope), terms].filter(Boolean).join(" ")))]
    });
  }

  add("licensure", "Teacher Licensure Exams");
  add("account", "Account", "site", "", "sign in login create account sync study progress");
  add("credits", "Content and Media Credits", "site", "", "publishers sources images copyright");
  for (const state of licensureStates) {
    add(state.slug, state.title + " Teacher Licensure");
    for (const endorsement of state.endorsements) {
      const path = state.slug + "/" + endorsement.slug;
      const terms = endorsement.slug === "elementary-education" ? "Praxis 5001 NES 113 NES 114 tests" : "";
      add(path, endorsement.title + " " + endorsement.grades, "site", "", endorsement.summary + " " + terms);
    }
  }
  const elementary = "tennessee/elementary-education";
  add(elementary + "/exam-choice", "Which Exam Should I Take?", "site", "", "Tennessee elementary education test options");
  add(elementary + "/literacy", "Elementary Literacy", "site", "", "phonics literacy exam preparation");

  for (const area of studyAccountAreas) {
    for (const exam of area.exams) scopes.set(exam.id, exam.name);
  }
  add(earlyChildhoodRoute + "/exam-choice", "Compare Integrated Early Childhood Exams", "site", "2001", "Tennessee PK-3 endorsement");
  for (const [id,exam] of Object.entries(earlyChildhoodExams)) {
    scopes.set(id,exam.name);
    add(earlyChildhoodRoute + "/" + id, exam.name + " " + exam.title + " Study Guide",id,exam.code);
  }
  add(nes109Route + "/diagnostic", "NES 109 Diagnostic", "nes-109", "109", "baseline assessment");
  add(nes109Route + "/progress", "NES 109 Study Plan", "nes-109", "109", "individual study plan diagnostic");
  add(nes109Route + "/coverage", "NES 109 Framework Coverage", "nes-109", "109", "coverage study skills");
  add(examCoverageRoute(nes109FullKey), "NES 109 Practice Exam Coverage and Targeted Sets", "nes-109", "109", "blueprint full-length practice thin topics");
  for (const [code,title] of nes109Competencies) {
    if (nes109Lessons(code).length) add(nes109Route + "/competency-" + code,title,"nes-109",code);
  }
  for (const lesson of earlyChildhoodLessons) {
    add(earlyChildhoodLessonRoute(lesson),lesson.title,lesson.exam,lesson.code,lesson.target + " " + (lesson.also || ""));
  }
  const pe = "praxis-5091";
  add("home", "Praxis 5091 Physical Education Study Guide", pe);
  add("study", "Study by Category", pe);
  add("pe-workbook", "Workbook Crosswalk", pe);
  add("register", "Registration and Study", pe);
  add("practice", "Practice Questions", pe);
  add("diagnostic", "Praxis 5091 Diagnostic", pe);
  add("exam-practice", "Praxis 5091 Full-Length Practice Exam", pe, "", "mock test");
  add("plan", "My Praxis 5091 Study Plan", pe);
  add("sources", "Praxis 5091 Sources and Exam Information", pe);
  add("sa", "SA Study Guide", pe);
  add("assistive-technology", "Assistive Technology Ranking", pe);
  for (const category of categories) add("study/" + category.id, category.title, pe, category.roman);
  for (const topic of topics) {
    const terms = (topic.sections ?? []).flat().join(" ") + " " + (topic.topic ?? topic.scenario ?? "");
    add(topicRoute(topic), topic.title, pe, topic.codes, terms);
  }

  const nesPe = "nes-516";
  add("nes", "NES 516 Physical Education Study Guide", nesPe);
  add("nes/study", "Study by Domain", nesPe);
  add("nes/workbook", "NES 516 Competency Crosswalk", nesPe);
  add("nes/diagnostic", "NES 516 Diagnostic", nesPe);
  add("nes/practice", "NES 516 Practice and Full-Length Exam", nesPe, "", "mock test");
  add("nes/missed", "Missed-Question Review", nesPe);
  add("nes/progress", "My NES 516 Progress", nesPe, "", "study plan");
  add("nes/about", "NES 516 Registration and Exam Information", nesPe);
  for (const domain of nesDomains) add("nes/domain/" + domain.id, domain.title, nesPe, "", domain.description);
  for (const [code, , title] of nesCompetencies) add("nes/competency/" + code, title, nesPe, code);
  for (const lesson of allNesLessons) add("nes/lesson/" + lesson.id, lesson.title, nesPe, lesson.code, lesson.application);

  const labCollections = {
    [nes113Exam]: [nes113Labs, "study-lab"],
    "nes-890": [nes890FoundationLabs, "study-lab"],
    [praxis5002Exam]: [praxis5002FoundationsLabs, "study-lab"],
    [praxis5003Exam]: [praxis5003FoundationLabs, "model-lab"],
    [praxis5004Exam]: [praxis5004StudyLabs, "study-lab"],
    [praxis5005Exam]: [praxis5005MediaLabs, "visual-lab"]
  };
  for (const [exam, { name, route, diagnostic, full }] of Object.entries(literacyStudyRoutes)) {
    const guide = readingAssessments[diagnostic].guide;
    add(route, guide.title, exam);
    if (exam !== nes109Exam) add(route + "/topics", name + " Study Topics", exam);
    add(route + "/practice", name + " Practice and Missed-Question Review", exam);
    add(route + "/progress", "My " + name + " Study Plan", exam);
    if (exam !== nes109Exam) add(route + "/registration", name + " Registration and Study", exam, "", "test details preparation materials");
    add(route + "/diagnostic", readingAssessments[diagnostic].title, exam, "", "baseline pretest");
    if (full) add(route + "/full-exam", readingAssessments[full].title, exam, "", "mock test timed");
    for (const section of guide.sections) {
      add(exam === nes109Exam ? section.path : route + "/" + section.id, section.title, exam, section.number, section.summary);
    }
    const [labs, labRoute] = labCollections[exam] ?? [];
    const catalog = [...literacyTopicByExam[exam].values()];
    if (exam === praxis5003Exam) catalog.push(...praxis5003SkillCatalog());
    for (const topic of catalog) {
      const lab = labs?.[topic.id];
      const depth = exam === nes113Exam ? nes113LessonDepth.get(topic.id) : null;
      const terms = [topic.terms, topic.section?.title, depth?.title, depth?.overview,
        depth?.examples.map(([label]) => label).join(" "), topic.id === "0007.2" && exam === nes113Exam ? "riverfront riverbank bridge interactive map" : ""].filter(Boolean).join(" ");
      add(topic.path, topic.title, exam, topic.id, terms);
      if (lab) add(topic.path + "/" + labRoute, lab.title ?? lab[0], exam, "", topic.title);
    }
  }
  add(praxisReadingRoute + "/assessment-instruction/workshop", "Open Response Preparation", "praxis-5205", "", "constructed response written workshop");
  add(praxis5004Route + "/maps-timelines", "Social Studies Maps and Timelines", praxis5004Exam);
  add(praxis5004Route + "/study-resources", "Social Studies Study Resources", praxis5004Exam);
  add(praxis5005Route + "/study-resources", "Science Study Resources", praxis5005Exam);
  for (const objective of nes890Objectives) add(nes890ObjectivePath(objective.id), objective.title, "nes-890", objective.id);
  for (const competency of nes113Competencies) add(competency.path, competency.title, nes113Exam, competency.id);
  for (const competency of nes114Competencies) add(competency.path, competency.title, nes114Exam, competency.id);
  return { entries: [...entries.values()], scopes };
}

function siteSearchResults(index, query, scope) {
  const tokens = siteSearchWords(query);
  if (!tokens.length) return [];
  const words = [...new Set(tokens)];
  const phrase = tokens.join(" ");
  return index.entries.flatMap(entry => {
    if (scope && entry.scope !== scope) return [];
    if (!words.every(word => entry.words.includes(word) ||
      (word.length > 2 && entry.words.some(term => term.startsWith(word))))) return [];
    const score = (entry.titleKey === phrase ? 100 : entry.titleKey.startsWith(phrase) ? 40 : entry.titleKey.includes(phrase) ? 24 : 0) +
      (entry.codeKey === phrase ? 65 : 0) +
      words.reduce((sum, word) => sum + (entry.titleKey.split(" ").includes(word) ? 10 : 0), 0);
    return [{entry, score}];
  }).sort((left, right) => right.score - left.score || left.entry.title.length - right.entry.title.length ||
    left.entry.title.localeCompare(right.entry.title)).map(result => result.entry);
}

function initSiteSearch() {
  const dialog = document.getElementById("site-search");
  if (!dialog) return;
  const trigger = document.getElementById("site-search-trigger");
  const form = dialog.querySelector("form");
  const input = dialog.querySelector("input");
  const filter = dialog.querySelector("select");
  const status = dialog.querySelector("[data-site-search-status]");
  const results = dialog.querySelector("ol");
  const more = dialog.querySelector("[data-site-search-more]");
  const batchSize = 20;
  let index;
  let limit = batchSize;
  let matches = [];

  function showMatches() {
    const visible = matches.slice(0, limit);
    results.innerHTML = visible.map(({path, title, context, code}) =>
      `<li><a href="#${html(path)}"><strong>${html(title)}</strong><span>${html(code ? context + " · " + code : context)}</span></a></li>`).join("");
    more.hidden = visible.length >= matches.length;
    status.textContent = !siteSearchWords(input.value).length ? "Enter a topic, exam name, or code." :
      !matches.length ? "No matching pages. Try a different keyword or exam." :
      `Showing ${visible.length} of ${matches.length} matching ${matches.length === 1 ? "page" : "pages"}.`;
  }

  function search() {
    limit = batchSize;
    matches = siteSearchResults(index, input.value, filter.value);
    showMatches();
  }

  trigger.addEventListener("click", () => {
    if (!index) {
      index = buildSiteSearchIndex();
      for (const [id, label] of index.scopes) filter.add(new Option(label, id));
    }
    search();
    dialog.showModal();
    input.focus();
  });
  dialog.querySelector("[data-site-search-close]").addEventListener("click", () => dialog.close());
  form.addEventListener("submit", event => {
    event.preventDefault();
    search();
    results.querySelector("a")?.focus();
  });
  input.addEventListener("input", search);
  input.addEventListener("keydown", event => {
    if (event.key !== "Escape" || event.isComposing) return;
    event.preventDefault();
    dialog.close();
  });
  filter.addEventListener("change", search);
  more.addEventListener("click", () => {
    const firstNew = limit;
    limit += batchSize;
    showMatches();
    results.children[firstNew]?.querySelector("a").focus();
  });
  results.addEventListener("click", event => {
    const result = event.target.closest("a");
    if (result && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) dialog.close();
  });
  window.addEventListener("hashchange", () => { if (dialog.open) dialog.close(); });
}

initSiteSearch();

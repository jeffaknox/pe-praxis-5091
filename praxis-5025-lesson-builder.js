"use strict";

const praxis5025AssessmentCases = new Map();

function add5025Lesson(id, content) {
  const category = Object.keys(praxis5025StudyTopics).find(key =>
    praxis5025StudyTopics[key].some(entry => entry[2] === id));
  const [code, title] = praxis5025StudyTopics[category].find(entry => entry[2] === id);
  const {questions, cases, ...lesson} = content;
  earlyChildhoodLessons.push({id, category, code, title, exam: "praxis-5025", ...lesson});
  earlyChildhoodQuizBank[id] = questions;
  if (cases) praxis5025AssessmentCases.set(id, cases);
}

function praxis5025Classify(choices, rows) {
  return rows.trim().split("\n").map(line => {
    const [prompt, correctKey, why, wrongKeys] = line.split("|");
    const available = wrongKeys ? wrongKeys.split(",") : Object.keys(choices).filter(key => key !== correctKey);
    const keys = [correctKey, ...available];
    return [prompt, keys.map(key => choices[key][0]), why, ...available.map(key => choices[key][1])];
  });
}

function praxis5025Questions(rows) {
  return rows.trim().split("\n").map(line => {
    const [prompt, why, ...responses] = line.split("|");
    const choices = responses.map(response => response.split("~"));
    return [prompt, choices.map(([label]) => label), why, ...choices.slice(1).map(([, feedback]) => feedback)];
  });
}

function study5025(id, {goal, teaching, example, model, error, apply, answer, activity, source, image, chart, table}, questions, cases) {
  const [activityTitle, ...states] = activity;
  const sections = teaching.trim().split("\n").map(line => line.split("|"));
  add5025Lesson(id, {
    target: goal, sections, worked: model, contrast: error, task: apply, solution: answer,
    workedText: example, workedVisual: chart, workedTable: table, image, resources: source,
    lab: {
      title: activityTitle, label: "Example to Explore", type: "cards",
      choices: states.map(([label, evidence, decision, explanation]) =>
        [label, explanation, [["Evidence", evidence], ["What It Shows", decision]]])
    },
    questions, cases
  });
}

function praxis5025Choice(prompt, correct, why, wrong) {
  return [prompt, [correct, ...wrong.map(([choice]) => choice)].map(String),
    why, ...wrong.map(([, note]) => note)];
}

function study5025Classification(id, lesson, choices, rows, cases) {
  const items = praxis5025Classify(choices, rows);
  study5025(id, lesson, items.slice(0,15), cases ? praxis5025Questions(cases) : items.slice(15));
}

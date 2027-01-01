"use strict";

function praxis5005StudyItems(report) {
  return readingAssessmentItemResults(praxis5005FullKind, report)
    .filter(item => !item.right)
    .map(({number, selected}) => ({ number, selected, optionRevision: report.optionRevision }));
}

function praxis5005PersonalStudyGuide(missed) {
  const items = readingAssessmentItems(praxis5005FullKind, { optionRevision: missed[0]?.optionRevision });
  const byLesson = new Map();
  for (const result of missed) {
    const item = items[result.number - 1];
    if (!item) continue;
    if (!byLesson.has(item.path)) byLesson.set(item.path, []);
    byLesson.get(item.path).push({ ...result, item });
  }
  const priorities = [...byLesson].sort(([, first], [, second]) =>
    second.filter(result => result.selected != null).length - first.filter(result => result.selected != null).length ||
    second.length - first.length);
  return `<section class="panel subsection" aria-labelledby="science-study-guide-heading">
    <h2 id="science-study-guide-heading">Your Updated Science Study Guide</h2>
    ${priorities.length ? `<p>Start with the lessons tied to the most incorrect answers. Then complete the practice for topics you skipped.</p>
    <ol class="refs science-study-priorities">${priorities.map(([path, results]) => {
      const lesson = praxis5005Lessons.get(path.split("/").at(-1));
      const wrong = results.filter(result => result.selected != null).length;
      return `<li><h3>${html(lesson.title)}</h3>
        <p class="meta">${wrong} incorrect · ${results.length - wrong} unanswered</p>
        <p>${html(lesson.concept)}</p>
        <ul>${results.map(({number, selected, item}) => `<li>Question ${number}. ${html(
          selected == null ? item.explanation : [item.explanations?.[selected], item.explanation].filter(Boolean).join(" ")
        )}</li>`).join("")}</ul>
        <p><a href="#${path}">Study ${html(lesson.title)} and take the lesson quiz</a></p>
      </li>`;
    }).join("")}</ol>` : "<p>You answered every question correctly on this attempt.</p>"}
    ${missed.length ? `<div class="actions">${button("Retry Missed Questions",praxis5005Route+"/practice",true)}</div>` : ""}
  </section>`;
}

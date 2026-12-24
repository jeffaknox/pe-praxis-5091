"use strict";

function amberRows(source, columns) {
  return new Map(source.trim().split(/\n\s*\n/).map(block => {
    const [id, ...values] = block.split("\n").map(line => line.trim());
    if (values.length !== columns || values.some(value => !value)) throw new Error("Incomplete amber study case: " + id);
    return [id, values];
  }));
}

const amberLessonCases = amberRows(amberPeCases + "\n\n" + amberReadingCases, 9);
const amberScoreCases = amberRows(amberWritingCases, 4);

function amberCaseKey(id) {
  return "case-study-" + id.toLowerCase().replace(/[^a-z0-9-]/g, "-");
}

function amberLessonStudy(id) {
  const caseStudy = amberLessonCases.get(id);
  if (!caseStudy) return "";
  const [heading, concept, exhibit, conclusion, alternative, sequence, transfer, solution, resource] = caseStudy;
  const label = amberCaseKey(id);
  const [rowHeadings, ...evidence] = exhibit.split(" ~ ").map(row => row.split(" | "));
  const steps = sequence.split(" → ");
  return `<section class="depth-lesson subsection amber-study" id="${label}" aria-labelledby="${label}-heading">
    <h2 id="${label}-heading">${html(heading)}</h2>
    <p>${html(concept)}</p>
    <div class="literacy-table-wrap">
      <table class="literacy-table">
        <caption>Worked Case Evidence</caption>
        <thead><tr>${rowHeadings.map(column => `<th scope="col">${html(column)}</th>`).join("")}</tr></thead>
        <tbody>${evidence.map(([key, ...columns]) => `<tr><th scope="row">${html(key)}</th>${columns.map(column => `<td>${html(column)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>
    <h3>Compare the Decisions</h3>
    <div class="depth-block" data-audit-explorer>
      <label class="reading-progress-label">View a proposed decision
        <select data-audit-view><option value="0">Best-supported decision</option><option value="1">Plausible alternative</option></select>
      </label>
      <div class="feedback" data-audit-result="0"><p>${html(conclusion)}</p></div>
      <div class="feedback" data-audit-result="1" hidden><p>${html(alternative)}</p></div>
      <p data-audit-status role="status"></p>
    </div>
    <h3>Decision Sequence</h3>
    <ol class="depth-flow" aria-label="Decision sequence">${steps.map(step => `<li>${html(step)}</li>`).join("")}</ol>
    ${amber5002Extensions(id)}
    <h3>Try a New Case</h3><p>${html(transfer)}</p>
    <details class="literacy-reveal">
      <summary>Check Your Reasoning</summary>
      ${solution.split(" ~ ").map(part => `<p>${html(part)}</p>`).join("")}
    </details>
    ${resource === "none" ? "" : auditLearningMedia(id, resource)}
  </section>`;
}

function amberScoredWriting(id, item) {
  const scoreCase = amberScoreCases.get(id);
  if (!scoreCase) return "";
  const [draft, scoreReason, improvedReason, revise] = scoreCase;
  return `<section class="subsection depth-block amber-writing" aria-labelledby="${amberCaseKey(id)}-score">
    <h4 id="${amberCaseKey(id)}-score">Compare Practice Scores 3 and 4</h4>
    <p>Use this comparison to assess your own draft. These are site-authored practice judgments on Pearson’s four-point scale.</p>
    <details class="literacy-reveal">
      <summary>Read the Score 3 Practice Response</summary>
      ${draft.split(" ~ ").map(part => `<p>${html(part)}</p>`).join("")}
      <p><strong>Why this earns a practice 3.</strong> ${html(scoreReason)}</p>
    </details>
    <details class="literacy-reveal">
      <summary>Read the Score 4 Practice Response</summary>
      ${item.model.map(paragraph => `<p>${html(paragraph)}</p>`).join("")}
      <p><strong>What raises this to a practice 4.</strong> ${html(improvedReason)}</p>
      <p><strong>Scoring check.</strong> ${html(item.check)}</p>
    </details>
    <p><strong>Revise before checking the model.</strong> ${html(revise)}</p>
    <p>${link("https://www.nestest.com/static/docs/NES_ScoringScale_890.pdf", "Pearson Performance Characteristics and Scoring Scale")}</p>
  </section>`;
}

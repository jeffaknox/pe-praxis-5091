"use strict";

// Append to the existing banks so stored question positions and missed-item keys remain valid.
function addDiagnosticQuestions(exam, assignments) {
  const { diagnostic, full } = literacyStudyRoutes[exam];
  const items = readingAssessments[diagnostic].items;
  const seen = new Set([...items, ...readingAssessments[full].items].map(item => item.prompt));
  for (const [topic, count] of assignments) {
    const { section, title } = literacyTopicByExam[exam].get(topic);
    const source = exam === "praxis-5205" ? praxis5205LegacyTopicQuizItems(topic) : literacyQuizItems(exam, topic);
    const pool = source.filter(item => !seen.has(item.prompt));
    // Use separate scenarios when a topic offers several questions about the same case.
    const families = new Set();
    const sample = pool.filter(item => {
      const family = item.family ?? item.prompt;
      if (families.has(family)) return false;
      families.add(family);
      return true;
    }).slice(0, count);
    if (sample.length !== count) throw new Error("Incomplete diagnostic coverage for " + topic);
    for (const item of sample) {
      items.push({ topic, section: section.id, skill: title, prompt: item.prompt,
        options: item.options, explanation: item.explanation || item.explanations[0] });
      seen.add(item.prompt);
    }
  }
}

addDiagnosticQuestions("praxis-5002", [...literacyTopicByExam["praxis-5002"].keys()].map(topic =>
  [topic, 4 - praxis5002AssessmentBank.diagnostic.filter(item => item.topic === topic).length]));

addDiagnosticQuestions("praxis-5205", [
  ["I.A", 1], ["I.C", 1], ["I.E", 1], ["I.F", 1],
  ["II.A", 1], ["II.C", 1], ["II.D", 1], ["II.G", 1],
  ["III.A", 1], ["III.D", 1], ["III.H", 1], ["III.I", 1],
  ["IV.B", 1], ["IV.D", 1], ["IV.G", 1], ["IV.J", 1],
  ["V.B", 1], ["V.D", 1], ["V.G", 1], ["V.I", 1]
]);

// Refine coaching targets while leaving the questions, order, and reporting categories intact.
for (const [position, code] of [[34, "II.G"], [41, "III.F"], [42, "III.A"], [43, "IV.H"]]) {
  const item = readingAssessments.diagnostic.items[position - 1];
  item.topic = code;
  item.skill = literacyTopicByExam["praxis-5205"].get(code).title;
}

addDiagnosticQuestions("nes-890", [
  ["0001.7", 1],
  ["0002.1", 1], ["0002.6", 1], ["0002.8", 1],
  ["0003.2", 1], ["0003.3", 1], ["0003.5", 1], ["0003.7", 1],
  ["0004.3", 1], ["0004.5", 1], ["0004.6", 1],
  ["0005.1", 1], ["0005.3", 1], ["0005.6", 1],
  ["0006.1", 1], ["0006.9", 1],
  ["0007.1", 1], ["0007.2", 1], ["0007.7", 1],
  ["0008.5", 1], ["0008.8", 1],
  ["0009.1", 1], ["0009.2", 1], ["0009.4", 1]
]);

readingAssessments.diagnostic.written.push(
  {
    title: "Supporting Independent Literacy Learners",
    scenario: "A fifth-grade class reads a short report about changes to the school garden. Finn reads the passage accurately and identifies the report’s two recommendations, but his comparison does not explain which recommendation each detail supports.",
    exhibits: [
      ["Source A", "Add mulch. Soil under the mulched beds remained damp three days after watering."],
      ["Source B", "Move the watering cans near the entrance. Volunteers reported taking fewer trips across the garden after the move."],
      ["Student Comparison", "The plans will save water because the soil stayed damp and because people took fewer trips."]
    ],
    tasks: ["Identify the reasoning problem using evidence from Finn’s comparison.", "Describe a teaching routine and an independent check on a different pair of sources."],
    model: ["Finn finds relevant details but treats them as evidence for the same claim. Source A’s evidence addresses soil moisture. Source B’s observation addresses convenience and does not establish water savings.",
      "Model a claim-and-evidence chart for each source, then practice a linking sentence explaining what each detail establishes. On a fresh pair of sources, ask Finn to state each claim, select one relevant detail per claim, and explain the connection without the organizer. Score attribution and reasoning separately."],
    scoring: "Use one detail about each source, describe an explicit procedure, and give an independent transfer task that measures attribution and reasoning."
  },
  {
    title: "Responding to Diverse Learners",
    scenario: "A fourth-grade class must infer a character’s motive and cite two actions as evidence. Two learners can discuss the story but show different patterns in independent work.",
    exhibits: [
      ["Reading Evidence", "Daria misreads four of five multisyllabic words in the printed excerpt. After listening, she names the motive and cites two actions."],
      ["Language Evidence", "Tomas reads the passage accurately. He can describe the character’s actions but interprets reluctant as excited and bases his inference on that meaning."]
    ],
    tasks: ["Choose one support for each learner and explain how it addresses that learner’s observed barrier.", "Describe a common inference check that preserves the learning target."],
    model: ["For Daria, provide audio with the printed passage if the task measures inference and the support is permitted. Address her decoding needs separately with instruction guided by an unfamiliar word probe. For Tomas, model reluctant through a brief contrast with eager, rehearse it in a neutral example, and have him revisit how the word fits the character’s actions.",
      "Use a new comparable passage with access supports appropriate to the learner. Ask both learners to state a plausible motive and explain how two distinct actions support it. Score both with those same criteria. Record the support and evaluate word reading or vocabulary separately."],
    scoring: "Connect each support to a different piece of evidence. Preserve the same reasoning target and criteria, and keep independent word reading separate."
  }
);

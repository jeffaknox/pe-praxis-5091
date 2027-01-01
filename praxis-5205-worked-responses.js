"use strict";

const praxis5205ScoredCases = [
  {
    id: "phoneme-to-print",
    title: "Emergent Literacy · Hearing Sounds and Mapping Print",
    exhibit: ["Student Evidence", ["Evidence Source", "Response"], [
      ["Oral segmentation", "Mina segments ‘ship’ and ‘chat’ into three sounds each, including /sh/ and /ch/ at the beginning."],
      ["Unfamiliar printed words", "Mina reads ‘shed’ as ‘sed’ and ‘chin’ as ‘sin’. She reads ‘mat’ and ‘fit’ accurately."],
      ["Independent dictation", "Mina writes ‘sop’ for ‘shop’ and ‘cop’ for ‘chop’."]
    ]],
    tasks: ["Identify a strength and a priority need. Cite at least two records.", "Describe one teaching routine and one independent check that measures reading and spelling."],
    examples: [
      ["1 · Limited", "Mina needs more phonemic awareness. I would give her easier words and practice more often.", "It suggests practice but mistakes an established oral strength for the need. No exhibit, teaching steps, or independent check is given."],
      ["2 · General", "Mina can separate all three sounds in ‘ship’, but she writes ‘sop’ for ‘shop’. I would teach ch and sh with sound boxes and check whether she can read and spell them.", "The response gets the oral-to-print distinction right and names a matching routine. It leaves out how the boxes represent digraphs and what would count as independent success."],
      ["3 · Thorough", "Mina segments three phonemes in ‘ship’ and ‘chat’. She substitutes /s/ for /sh/ when reading ‘shed’ and omits h when spelling ‘shop’. Her next target is mapping /sh/ and /ch/ to sh and ch. Model one counter per sound, then replace the first counter with both letters of the digraph. Blend from print and have Mina segment and spell a different word during guided practice. For the independent check, have her read ‘shut’ and ‘chum’ and spell ‘shin’ and ‘chip’ without boxes or a model. Record whether she represents the complete first sound in both tasks.", "Specific evidence distinguishes oral segmentation from print mapping. The routine teaches the exact contrast and the new items separately demonstrate decoding and encoding."]
    ]
  },
  {
    id: "graph-and-claim",
    title: "Independent Literacy · Making a Claim From Two Sources",
    exhibit: ["Student Evidence", ["Evidence Source", "Response"], [
      ["Brief from School A", "After bins were placed next to each exit, lunchroom litter declined from 30 to 14 pieces for the same observation period."],
      ["Brief from School B", "After signs were added, litter declined from 25 to 20 pieces. The brief gives no bin location."],
      ["Student response", "Jules reads both briefs accurately. In writing: ‘The signs were better because School A had 14 pieces.’"]
    ]],
    tasks: ["Use evidence to name a strength and the most immediate reasoning need.", "Describe instruction and an independent assessment that can distinguish source attribution from explaining what the evidence supports."],
    examples: [
      ["1 · Limited", "Jules should read more carefully and use data in the paragraph.", "The response does not identify the reversed source attribution. More reading by itself has no clear instructional target."],
      ["2 · General", "Jules accurately reads both sources but confuses the actions in A and B. Have Jules make a chart with each school, its solution, and its results. Give another pair of briefs to compare.", "The response names the issue and an appropriate tool. It gives limited detail on evidence interpretation and no criteria for judging the next comparison."],
      ["3 · Thorough", "Jules reads the sources accurately and finds a relevant number. The problem is connecting that number to the right source and claim. Fourteen pieces is School A’s result after moving bins. It is not evidence for School B’s signs. Model a row for each source with action, starting count, and ending count. Think aloud about why different settings prevent claiming the bins caused a larger effect across schools. Then have Jules draft one supported comparison. With fresh paired briefs, have Jules independently identify each action and result and explain one comparison in a sentence. Score accurate attribution and defensible explanation separately.", "The response identifies the exact misattribution, models a transferable procedure, and specifies two independent criteria. It also avoids drawing a causal conclusion that the comparison cannot establish."]
    ]
  },
  {
    id: "common-inference-goal",
    title: "Diverse Learners · One Inference Goal, Different Supports",
    exhibit: ["Student Evidence", ["Evidence Source", "Response"], [
      ["Asha", "Decodes accurately and explains the character’s worry after rehearsing in her home language. Her English response is ‘she scared’ with no detail."],
      ["Devin", "After listening, cites the character’s trembling hands. In independent reading, repeatedly misreads taught vowel teams."],
      ["Sam", "Independently explains one plausible motive with a relevant detail within the first few minutes."]
    ]],
    tasks: ["Choose a support or extension for each student and justify each decision using the evidence.", "Explain how you will check the same inference goal for all three and what should be assessed separately."],
    examples: [
      ["1 · Limited", "Asha and Devin can do an easier worksheet, and Sam can write more.", "It addresses grouping only broadly and replaces the reasoning goal for two learners. More writing does not necessarily extend the reasoning."],
      ["2 · General", "Asha can rehearse using a sentence frame, Devin can hear the text, and Sam can evaluate another motive. I would grade all three on an inference and a supporting clue.", "These supports fit, and the common goal is recognizable. The response does not fully justify the supports or explain how to assess Devin’s word reading separately."],
      ["3 · Thorough", "Asha already identifies the character’s feeling when she can rehearse with familiar language. Provide a short frame for linking an English detail to her claim, then fade it. Give Devin permitted audio access to this inference task because he cites evidence after listening. Teach the vowel patterns separately and check his decoding on fresh printed words without supplied pronunciations. Ask Sam to weigh two plausible motives and defend the stronger interpretation using evidence for both. On a new story, score each learner’s plausible inference, relevant clue, and explanation of its connection, using allowed supports that preserve that goal.", "The response uses each exhibit, matches supports to demonstrated needs, and distinguishes the shared reasoning criterion from a separate decoding measure."]
    ]
  }
];

function praxis5205ScoredResponseWorkshop() {
  return `<section class="lesson subsection" aria-labelledby="praxis-5205-scored-cases">
    <h2 id="praxis-5205-scored-cases">Practice With Student Exhibits</h2>
    <p>Draft your response before opening the scored examples. Use the same exhibit to compare a limited, generally sound, and thorough response. These are original practice examples.</p>
    ${writingCalibrationScale("ets")}
    ${praxis5205ScoredCases.map(item => `<section class="subsection" data-praxis-scored-case="${html(item.id)}">
      <h3>${html(item.title)}</h3>
      ${depthTable(item.exhibit)}
      <ol class="refs">${item.tasks.map(task => `<li>${html(task)}</li>`).join("")}</ol>
      ${readingPracticeDraft("praxis-5205", "scored-case-" + item.id)}
      <details class="literacy-reveal">
        <summary>Compare Practice Scores 1, 2, and 3</summary>
        ${item.examples.map(([score, response, rationale]) => `<h4>${html(score)}</h4><p>${html(response)}</p>
          <p><strong>Scoring rationale.</strong> ${html(rationale)}</p>`).join("")}
      </details>
      ${writtenCalibrationDetails("ets",praxisWorkshopCalibration[item.id])}
    </section>`).join("")}
  </section>`;
}

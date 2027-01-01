"use strict";

const writtenCalibrationSources = {
  ets: "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5205.pdf#page=23",
  pearson: "https://docs.nesinc.com/SA/NT890_FOR_PT.pdf#page=78"
};

const praxisWorkshopCalibration = {
  "phoneme-to-print": [
    "Separates the accurate oral segmentation from the print errors and provides an independent reading and spelling check.",
    "Represents /sh/ or /ch/ as one phoneme and maps it to two letters.",
    "Connects the oral responses to specific misreadings and misspellings, explaining why the mapping routine addresses the print need.",
    "The 2 names a suitable routine. To justify a 3, describe how the digraph occupies one sound position and specify what would count as independent reading and spelling."
  ],
  "graph-and-claim": [
    "Identifies Jules’s strength and immediate need and gives separate criteria for attribution and comparison.",
    "Distinguishes source attribution from warranted inference and uses the chart to reason about both.",
    "Connects the count of 14 to School A’s bins and explains why different settings limit the causal conclusion.",
    "The 2 identifies the mix-up. The 3 explains how the proposed chart would help Jules make a defensible claim about a new pair of sources."
  ],
  "common-inference-goal": [
    "Addresses all three learners and specifies a common inference check plus separate decoding evidence.",
    "Matches access, explicit decoding, and extension to the evidence while preserving the goal.",
    "Uses evidence from each profile and explains what each support changes about the task.",
    "The 2 proposes sensible supports. The 3 justifies each one and explains how a separate decoding probe differs from the shared inference measure."
  ]
};

const praxisExamCalibration = [
  [
    "Distinguishes Omar’s and Bea’s needs, describes starting groups and teaching for each learner, and plans evidence for regrouping.",
    "Separates oral vowel discrimination from mapping the vowel to print. Gives Cal an extension with taught vowel patterns.",
    "Connects Omar’s oral segmentation and print errors, Bea’s oral confusion, and Cal’s accurate transfer to the teaching decisions.",
    "A 2 can recommend plausible instruction with adequate evidence. A 3 explains how separate oral and print probes would change placement."
  ],
  [
    "Diagnoses each group, gives an explicit routine for each, and plans an independent comparison of unfamiliar sources.",
    "Separates organizing an attributed comparison from citing and explaining textual evidence.",
    "Links the merged proposals to Group A’s chart and the discussion opinions to Group B’s evidence-selection routine.",
    "A 2 can name both routines and an independent task. A 3 explains what counts as success on attribution, comparison, evidence, and explanation."
  ],
  [
    "Gives Jordan access and separate word-reading instruction, extends Riley’s reasoning, and describes a common inference measure.",
    "Distinguishes access to a story from decoding practice and extends the same reasoning goal through competing interpretations.",
    "Links each adjustment to the student’s demonstrated response and specifies the same evidence-to-inference criteria.",
    "A 2 can offer a reasonable support and extension. A 3 explains why both preserve the common target and how decoding is measured separately."
  ]
];

const nesExamCalibration = [
  [
    "Identifies a demonstrated strength and the igh need, then gives a usable activity with a clear explanation.",
    "Treats igh as one long-i spelling and contrasts it with Amari’s established final-e correspondence.",
    "Uses the oral sound identification, repeated reading substitutions, and brite/lite spellings to isolate a print pattern.",
    "Explains how explicit mapping and reading and spelling new words move Amari beyond the already-known spelling.",
    "A 3 can identify the pattern and propose relevant teaching. A 4 uses the contrasting reading, spelling, and oral evidence to explain why this particular routine fits."
  ],
  [
    "Identifies Mara’s retrieval strength and the comparison need, then gives a concrete classroom activity and explains it.",
    "Distinguishes a shared topic from a comparison of the authors’ reasons, and distinguishes an inference from a claim a source states.",
    "Uses Mara’s accurate recall, the shared-shade claim, and the omitted immediacy and maintenance details from Source B.",
    "Explains how shared comparison criteria help Mara use details from both sources to evaluate how each proposal is justified.",
    "A 3 can give a suitable chart and generally relevant evidence. A 4 shows how a specific detail under the same criterion changes the comparison."
  ]
];

const nesWorkshopCalibration = {
  "worked-0010": [
    "Names a strength and a need, teaches the need directly, and explains the instructional choice.",
    "Recognizes -ed as an inflection with several spoken forms and a stable written spelling.",
    "Uses jumped and helped errors, wanted as a contrast, and the reference to yesterday to distinguish print from meaning.",
    "Explains why comparing spoken endings with the consistent spelling addresses Sofia’s errors.",
    "A 3 can connect a base-word routine to the reading and spelling errors. A 4 accounts for the contrast among helped, called, and wanted and explains why past meaning is already available."
  ],
  "worked-0011": [
    "Describes Dev’s literal comprehension and evidence-evaluation need and proposes a concrete activity with reasoning.",
    "Distinguishes a firsthand account from aggregate attendance and distinguishes sequence from a causal claim.",
    "Uses the parent’s statement, the 18% rise, and the simultaneous robotics club to qualify the conclusion.",
    "Explains why considering what each source supports and leaves open improves the credibility of Dev’s conclusion.",
    "A 3 can recognize overclaiming and propose a chart. A 4 clarifies the distinct limits of the quotation, the count, and the concurrent change."
  ]
};

function writtenCalibrationDetails(system, notes) {
  const labels = system === "ets" ?
    ["Response to the Task","Reading Instruction Knowledge","Evidence and Rationale","What Separates 2 From 3"] :
    ["Purpose","Subject Matter Knowledge","Support","Rationale","What Separates 3 From 4"];
  return `<details class="literacy-reveal subsection">
    <summary>Compare This Model With the Scoring Rubric</summary>
    <dl>${labels.map((label,index)=>`<dt><strong>${label}</strong></dt><dd>${html(notes[index])}</dd>`).join("")}</dl>
    <p>Use these comments to judge one overall practice score. The score is a local practice judgment.</p>
    <p>${link(writtenCalibrationSources[system],system==="ets"?"ETS General Scoring Guide":"Pearson Scoring Rubric")}</p>
  </details>`;
}

function readingExamCalibration(kind,index) {
  if (kind==="full-exam" && praxisExamCalibration[index]) return writtenCalibrationDetails("ets",praxisExamCalibration[index]);
  if (kind==="nes-890-full-exam" && nesExamCalibration[index]) return writtenCalibrationDetails("pearson",nesExamCalibration[index]);
  return "";
}

function writingCalibrationScale(system) {
  const rows = system === "ets" ? [
    ["3", "Addresses every requested part with specific, appropriate instruction and strong evidence and reasoning."],
    ["2", "Addresses most or all parts adequately. The teaching and rationale generally fit, with less detail or support."],
    ["1", "Responds to some parts at a basic level, with important omissions, weak support, or misconceptions."],
    ["0", "No relevant understanding is demonstrated, including blank or off-topic work."]
  ] : [
    ["4", "Meets the complete task with accurate reading knowledge, well-chosen evidence, and a clear explanation of why the activity fits."],
    ["3", "Meets most of the task with generally accurate knowledge and adequate evidence and reasoning."],
    ["2", "Addresses part of the task. Evidence is thin or the reading analysis and instructional rationale are incomplete."],
    ["1", "Provides little relevant support or reasoned application of reading knowledge."],
    ["U", "A response is present but cannot be scored. Examples include unrelated, illegible, or insufficient material."],
    ["B", "No response was submitted. The site displays this as unanswered."]
  ];
  return `<details class="literacy-reveal subsection"><summary>Read the Practice Score Anchors</summary>
    ${depthTable(["Holistic Score Anchors",["Score","What to Look For"],rows])}
    <p>${link(writtenCalibrationSources[system],system==="ets"?"ETS General Scoring Guide":"Pearson Scoring Rubric")}</p>
  </details>`;
}

const nesLowerPracticeExcerpts = {
  "worked-0010": [
    ["1", "Sofia should pay more attention to words. I would have her reread a book and check that she is reading every word clearly.", "Names no supported strength or suffix need. The recommendation remains general and lacks a reason tied to the samples."],
    ["2", "Sofia reads jump accurately but leaves an ending off jumped. I would ask her to underline the ends of words in a passage and practice saying them again.", "Identifies an actual print error and a relevant attention cue. It leaves out spelling or oral language evidence and does not explain how the routine teaches the -ed pattern."]
  ],
  "worked-0011": [
    ["1", "Dev needs more comprehension practice. I would have him read more articles and remember their important facts.", "Offers general practice despite accurate factual recall. It does not identify or teach the causal reasoning the exhibits show."],
    ["2", "Dev remembers the 18% increase. I would have him put the parent quote and the percent into an evidence chart so he can explain his answer.", "Uses one concrete strength and proposes a possible tool. It omits the simultaneous club and never describes what either piece of evidence can establish."]
  ]
};

function nesLowerExcerptComparison(id) {
  const examples=nesLowerPracticeExcerpts[id];
  if (!examples) return "";
  return `<details class="literacy-reveal subsection"><summary>Compare Limited and Weak Reasoning</summary>
    <p>These excerpts illustrate features associated with levels 1 and 2. Use the full assignment and rubric to score a complete response.</p>
    ${examples.map(([score,excerpt,why])=>`<h4>Level ${score} Example</h4><p>${html(excerpt)}</p><p>${html(why)}</p>`).join("")}
  </details>`;
}

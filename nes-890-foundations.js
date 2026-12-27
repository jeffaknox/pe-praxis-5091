"use strict";

const nes890FoundationVideos = {
  "0001.3": ["Elkonin Boxes Demonstration", "https://www.readingrockets.org/videos/classroom/elkonin-boxes-demonstration", "Reading Rockets", "Count the sounds the learner moves during segmentation. Identify when a box represents a sound and what would change if letters were added."],
  "0001.6": ["Letters vs. Phonemes", "https://www.readingrockets.org/videos/meet-experts/letters-vs-phonemes", "Reading Rockets", "Before the example is explained, write the letters and count the individual sounds separately."],
  "0002.4": ["Investigating Graphemes in Grade 1", "https://www.readingrockets.org/videos/classroom/investigating-graphemes-grade-1", "Reading Rockets", "Write down one sound students investigate and the graphemes they find. Explain why the spellings are grouped together."],
  "0003.2": ["Prefixes and Suffixes in Dictation", "https://www.readingrockets.org/videos/classroom/prefixes-suffixes-using-dictation-time-build-word-meaning", "Reading Rockets", "Locate a moment when adding or removing an affix changes both spelling and meaning. Write a fresh example for transfer."],
  "0004.7": ["Repeated and Performance Reading", "https://www.readingrockets.org/videos/classroom/improving-fluency-technology-repeated-and-performance-reading", "Reading Rockets", "Listen for a change in grouping, emphasis, or expression. Identify what a fresh passage would reveal about transfer."],
  "0004.8": ["Repeated Reading", "https://www.readingrockets.org/videos/classroom/video-34-repeated-reading", "Reading Rockets", "Identify the purpose of rereading. Choose one observation beyond speed to record before and after practice."],
  "0005.5": ["Vocabulary Instruction", "https://www.readingrockets.org/videos/meet-experts/vocabulary-instruction", "Reading Rockets", "Identify a way to teach meaning beyond giving a definition. Plan an example and a nonexample of a word your students need."],
  "0006.7": ["Think Alouds: Modeling Ways to Think About Text", "https://www.readingrockets.org/videos/classroom/think-alouds-modeling-ways-think-about-text-virtual-tour", "Reading Rockets", "Listen for a moment when the teacher makes an otherwise hidden reading decision visible. Name both the problem and the repair."],
  "0007.2": ["Teach Comprehension Strategies", "https://ies.ed.gov/ncee/rel/reading-comprehension-k-3/teacher-pd-module1", "Institute of Education Sciences", "Use the questioning segment. Write one question that retrieves a detail and one that requires combining details."],
  "0007.9": ["Analyzing a Primary Source", "https://www.loc.gov/item/2021689436/", "Library of Congress", "Write one direct observation, one inference, and one question that would require a second source."],
  "0008.2": ["Progress Monitoring", "https://www.readingrockets.org/videos/webcasts/progress-monitoring", "Reading Rockets", "Choose a segment about using repeated data. Identify one signal that would prompt a teacher to review or adjust instruction."],
  "0009.5": ["Differentiating Reading Instruction in Grades K–3", "https://ies.ed.gov/ncee/rel/differentiate-reading-k-3/intro", "Institute of Education Sciences", "Choose a classroom video from a grade-level playlist. Identify the evidence the teacher uses to select a group or instructional routine."],
};

function nes890FoundationVideo(id) {
  const video = nes890FoundationVideos[id];
  if (!video) return "";
  const [title, url, publisher, prompt] = video;
  return `<aside class="panel subsection science-foundation-media" aria-label="Watch and Apply">
    <p>${resourceLink(url, html(title + " · " + publisher), publisher)}</p><p>${html(prompt)}</p>
  </aside>`;
}

function nes890FoundationCheck(prompt, answer) {
  return `<div class="subsection"><p>${html(prompt)}</p>
    <details class="literacy-reveal"><summary>Reveal the Answer and Explanation</summary><p>${html(answer)}</p></details>
  </div>`;
}

function nes890ReadingFigure(title, tiles, caption) {
  return `<figure class="panel subsection reading-model"><figcaption>${html(title)}</figcaption>
    <div class="reading-model-grid">${tiles.map(([label, display, detail]) =>
      `<div class="reading-model-tile"><span>${html(label)}</span><strong>${html(display)}</strong>${detail ? `<p>${html(detail)}</p>` : ""}</div>`).join("")}</div>
    <p>${html(caption)}</p>
  </figure>`;
}

function nes890SoundFigure() {
  return nes890ReadingFigure("Sound Boxes for the Word Thin",
    [["First Sound", "/th/ → th"], ["Middle Sound", "/ĭ/ → i"], ["Last Sound", "/n/ → n"]],
    "Hear and count the three sounds first. Map a spelling into each box after adding print. The first box has two letters because th represents a single sound here.");
}

function nes890AriFigure() {
  return `<figure class="panel subsection science-foundation-figure">
    <figcaption>Compare the Sentence With the Illustration</figcaption>
    <p><strong>Original practice sentence.</strong> Ari waited at the station.</p>
    <img src="./nes-890-station-evidence.jpg" alt="Ari sits alone at a covered station bench, with a closed umbrella and reflective, wet pavement nearby."
      width="1200" height="800" loading="lazy" decoding="async">
    <p>Original AI-generated illustration. The picture adds details the sentence leaves out. Name one visible detail, one reasonable inference, and one question about Ari that the image leaves open.</p>
    ${nes890FoundationCheck("What can the wet pavement and the umbrella tell you?",
      "They make earlier rain plausible. The image shows wet pavement and a closed umbrella. It does not tell us why Ari is waiting or when a train will arrive.")}
  </figure>`;
}

const nes890FoundationFigures = {
  "0001.4": () => `<figure class="panel subsection reading-model">
    <figcaption>Track Two Lines of Print</figcaption>
    <blockquote>The dog stopped.<br>Then it sat.</blockquote>
    <p>Move left to right from The to stopped. At the end of that line, sweep back to the left and start the second line at Then.</p>
  </figure>`,
  "0002.4": () => nes890ReadingFigure("A Blend Keeps Two Sounds. A Digraph Spells One.",
    [["Blend in Brim", "b + r → /b/ /r/"], ["Digraph in Ship", "sh → /sh/"]],
    "Separate b and r into two sound positions. Keep s and h together for the one /sh/ sound. The sound count determines the boxes."),
  "0005.7": () => nes890ReadingFigure("Unpack a Long Sentence",
    [["Main Noun", "The seeds"], ["Description", "collected after the storm"], ["Main Action", "were planted in trays"]],
    "The seeds were planted in trays. The middle phrase describes when the seeds were collected. The sentence leaves the planter unnamed."),
  "0006.4": () => nes890ReadingFigure("Trace the Change Before Naming the Theme",
    [["Conflict", "Takes credit"], ["Turning Point", "A friend gets blamed"], ["Resolution", "Admits what happened"]],
    "These are plot events. A possible theme is that taking responsibility can begin to restore trust. Use the character’s choice and its outcome to test that theme."),
  "0006.6": nes890AriFigure,
  "0009.6": () => nes890ReadingFigure("Reading Support Builds on the Core",
    [["Tier 1", "Core instruction", "All learners receive strong core teaching."],
     ["Tier 2", "Targeted support", "Add focused practice for a shared need."],
     ["Tier 3", "Intensified support", "Individualize and increase support based on evidence."]],
    "The tiers identify the intensity of support. Use screening, additional assessment, and progress evidence to decide when support should change."),
};

const nes890FoundationLabs = {
  "0001.6": {
    title: "Sound-to-Print Mapping Lab",
    summary: "Compare sound-only work, decoding, and spelling in the same teaching routine.",
    figure: nes890SoundFigure,
    sections: [
      ["Keep the First Task Oral", "Say thin. Model stretching the word while pushing three blank counters. Then say fin and ask the learner to place counters. Compare only the first sound. If the learner needs to hear the distinction, give another spoken contrast before adding letters."],
      ["Map the Sounds and Reverse the Direction", "Replace each counter with its grapheme. The two letters th go together in the first box. Ask the learner to read the completed word. Cover the spellings and dictate the word later. Reading starts with print, while spelling requires retrieving a written form from speech."],
      ["Choose the Check From the Pattern", "If the learner hears and says /th/ but reads thin as “tin,” compare t and th in print. If the learner cannot hear the difference even without print, start with an oral contrast and check again before attributing the problem to decoding."],
    ],
    checks: [
      ["How do you map the four letters in bath?", "Use three boxes: b, a, and th. The final two letters spell one sound."],
      ["Which is fresh evidence that the learner can decode th at the end of a word?", "Ask the learner to read an untaught word such as moth if m and o are already known. Reading a word the teacher just supplied would offer weaker evidence."],
    ],
  },
  "0003.4": {
    title: "Syllables and Meaningful Word Parts Lab",
    summary: "Use sound patterns to pronounce a word and meaningful parts to explain it.",
    figure: () => nes890ReadingFigure("Two Ways to Break Apart Unhelpful",
      [["Syllables", "un / help / ful", "Listen for three spoken vowel units."], ["Morphemes", "un- + help + -ful", "Explain what each meaningful part contributes."]],
      "The boundaries align in this example. In other words, sound units and meaningful units can cut the word differently."),
    sections: [
      ["Identify the Six Common Syllable Types", "Cat is closed, go is open, note uses vowel–consonant–e, rain has a vowel team, car has an r-controlled vowel, and the final syllable of table uses consonant-le. Read the examples aloud while pointing to the printed clue."],
      ["Try a Division and Check It", "In sunset, the boundary between n and s gives sun/set, two closed syllables. For zebra, ze/bra gives an open first syllable. Use a familiar spoken word or a sentence to check a candidate pronunciation. Avoid treating a common division pattern as a rule with no exceptions."],
      ["Explain the Meaningful Parts", "In teacher, teach is the base and -er means a person who does the action. In packed, pack is the base and -ed marks past time even though the word has one spoken syllable. Count syllables for pronunciation and use morphemes to explain meaning or spelling."],
    ],
    checks: [
      ["How many spoken syllables and meaningful parts are in packed?", "One spoken syllable and two morphemes, pack and -ed. The ending is pronounced /t/ here."],
      ["How would you read the first syllable of magnet?", "Try mag/net. The first vowel is followed by g, so the closed first syllable supports the short vowel."],
    ],
  },
  "0004.1": {
    title: "Fluency Data and Phrasing Lab",
    summary: "Compare oral reading measures and decide which behavior a teacher should address next.",
    figure: () => nes890ReadingFigure("Same Rate, Different Reading Evidence",
      [["Reader A", "100 attempted − 10 errors", "90 WCPM · 90% accuracy · repeated vowel-team miscues"],
       ["Reader B", "91 attempted − 1 error", "90 WCPM · about 99% accuracy · choppy phrasing"]],
      "Both readers produced 90 correct words in one minute. The accuracy and error patterns point to different follow-up checks."),
    sections: [
      ["Compute the Two Measures", "Subtract errors to find correct words. On a one-minute sample that number is WCPM. Divide correct words by attempted words and multiply by 100 for accuracy. Reader B has 90 ÷ 91 × 100, about 99%."],
      ["Match the Routine to the Evidence", "Probe Reader A’s recurring vowel spellings in a few fresh words before choosing a decoding lesson. Model meaning groups for Reader B, using “After the library opened / the visitors lined up.” Have the learner echo, then remove the slash and try a new sentence."],
      ["Check Meaning and Transfer", "Ask who lined up and when. Then collect a comparable new oral passage. Look for stronger phrasing or fewer target errors as well as changes in rate."],
    ],
    checks: [
      ["A reader attempts 120 words and makes 12 errors in a minute. What are WCPM and accuracy?", "108 WCPM and 90% accuracy, since 108 ÷ 120 is 0.90."],
      ["Where would you start if Reader A improved on rehearsed words but still missed vowel teams in a new passage?", "Add guided practice applying the vowel patterns in accessible connected text and collect another fresh sample with those spellings."],
    ],
  },
  "0007.6": {
    title: "Text, Chart, and Claim Lab",
    summary: "Read each source for what it measures and combine the evidence into a qualified conclusion.",
    figure: () => nes890ReadingFigure("One Fictional Afternoon Observation",
      [["Under the Tree", "76°F at 2 p.m."], ["Open Walkway", "88°F at 2 p.m."]],
      "The temperatures compare two places at the same time. They do not measure all times, sites, or weather conditions."),
    sections: [
      ["Identify What Each Source Contributes", "A field note says students used the same thermometer on one clear afternoon. The two readings provide a comparison, while the note supplies the time and method. Together they support a statement about the conditions observed."],
      ["Distinguish an Inference From an Overclaim", "A warranted claim is that the spot under the tree was 12°F cooler than the open walkway at 2 p.m. Shade is a plausible explanation. The two locations may differ in other ways, so the evidence alone cannot isolate the cause."],
      ["Teach a Transfer Routine", "Ask a student to copy the units and conditions, report one accurate comparison, and write a limitation. Give a fresh exhibit about wind or moisture and let the student repeat the routine independently."],
    ],
    checks: [
      ["Does the observation show that planting trees will cool every walkway by 12°F?", "No. It measures two locations on one afternoon. More measurements and better control of other conditions would be needed to support a broad causal claim."],
      ["Which evidence answers how much cooler the site was? Which answers how the readings were taken?", "The temperatures give the size of the difference. The field note identifies the timing and instrument."],
    ],
  },
  "0008.4": {
    title: "Reading Assessment Decisions Lab",
    summary: "Work from a screening result to a diagnostic check, a teaching decision, and a progress review.",
    figure: () => nes890ReadingFigure("Four Different Jobs for Assessment Data",
      [["Screen", "Who needs a closer look?"], ["Diagnose", "Which skill needs instruction?"], ["Monitor", "Is the skill improving?"], ["Review", "What can the learner do next?"]],
      "Use each measure for the decision it was designed to support. A risk signal and a teaching diagnosis answer different questions."),
    sections: [
      ["Interpret the Comparison", "An early-reading screener places Reed at the 20th percentile. This compares Reed with the reference group. A later criterion check shows 2 of 8 long-vowel items correct against a classroom target of 7 of 8. These are different descriptions of the evidence."],
      ["Look for a Consistent Skill Pattern", "Confirm what patterns were taught and use a fresh short diagnostic set. If the long-a team ai and final-e a–e are frequently confused, plan contrasts of those patterns. If results vary because one probe used much more complex text, select a comparable probe before interpreting the trend."],
      ["Check Access and Interpretation", "Giving directions in an authorized accessible format can reduce an unrelated barrier. Saying each printed target word aloud supplies the response on a decoding measure. Record the support and use multiple sources before making a decision about need."],
    ],
    checks: [
      ["What does the 20th percentile indicate in this case?", "Relative standing in the reference group. It is not the percentage of items Reed answered correctly or a diagnosis."],
      ["If 2/8, 4/8, and 6/8 were collected on comparable forms after instruction, what is a reasonable decision?", "The trend supports continued practice while checking which items still cause errors and whether the learner reaches the target on a fresh probe."],
    ],
  },
  "0010.2": {
    title: "Foundational Skills Response Lab",
    summary: "Turn an oral-reading exhibit into a specific strength, need, teaching routine, and rationale.",
    figure: () => nes890ReadingFigure("Fictional Word-Reading Record",
      [["Read Accurately", "map · pet"], ["Read With Omissions", "spin → sin · slip → sip"], ["Check Next", "New blend words and oral segmentation"]],
      "The two target errors drop the second sound of an initial blend. The record is a starting point for a focused check."),
    sections: [
      ["Name the Strength and Need With Exhibit Evidence", "Use the accurate readings of map and pet as evidence of some closed-syllable word reading. Cite spin and slip to show the learner retains the first consonant and loses the next sound. Avoid a diagnosis or a claim that every blend is difficult."],
      ["Describe a Teachable Routine", "Say sip and slip aloud and have the learner move one counter per phoneme. Then place the spellings in the boxes, model blending left to right, and have the learner try a new pair. If /l/ is dropped, point to its box, have the learner say the sound, and reread the full word."],
      ["Connect the Routine to the Reading Process", "Mapping both consonants makes their order visible and gives the learner a way to keep both sounds when blending. Ask the learner to read a new word such as sled and spell a different blend word. State what success would look like independently."],
    ],
    checks: [
      ["Which evidence belongs in the sentence about the need?", "Cite spin read as sin and slip read as sip. Name the shared omission of the second consonant sound."],
      ["What rationale completes the teaching description?", "Separate sound boxes and letters make both initial consonants visible so the learner can retain both when reading and spelling unfamiliar words."],
    ],
  },
  "0011.2": {
    title: "Comprehension Response Lab",
    summary: "Compare a student answer with an exhibit and design instruction for the precise gap.",
    figure: () => nes890ReadingFigure("From a Correct Observation to a Claim That Goes Too Far",
      [["Exhibit", "One shaded area was 12°F cooler", "One clear afternoon, two places."],
       ["Student Strength", "Reports the measured difference", "Uses the chart’s labels and temperature values."],
       ["Student Need", "Says shade always cools every walkway", "Extends a limited observation beyond its conditions."]],
      "The response shows accurate retrieval and comparison alongside a weaker judgment about what the evidence can establish."),
    sections: [
      ["Describe Both Skills With Evidence", "Say what the student actually answered. Reporting the 12°F difference shows accurate comparison. Saying “always” signals an unsupported claim about other times or places. Tie both interpretations to the question and exhibit."],
      ["Teach One Reasoning Routine", "Set up two columns, “What the exhibit shows” and “What it leaves open.” Model placing time, location, and measured difference in the first column, and year-round results in the second. Have the student use the first column to write a claim and add a qualifier from the second."],
      ["Explain Why the Routine Works", "The learner already finds data accurately. Sorting it by scope makes the boundary visible so the learner can revise a claim without discarding that strength. Check on a new visual and ask the learner to defend the comparison and one limitation."],
    ],
    checks: [
      ["Would you choose basic fact recall as the primary target?", "The student already demonstrates accurate retrieval. Target the reasoning that links a conclusion to the scope of the evidence."],
      ["What independent answer would indicate improvement?", "A new comparison that accurately uses the data and states a relevant limitation, without the teacher supplying the qualification."],
    ],
  },
};

function nes890FoundationLabPath(id) {
  return nes890ObjectivePath(id.split(".")[0]) + "/" + id + "/study-lab";
}

const nes890LabTopics = {
  "0001.3": "0001.6", "0002.4": "0001.6", "0003.1": "0003.4", "0003.2": "0003.4",
  "0004.7": "0004.1", "0004.8": "0004.1", "0007.3": "0007.6",
  "0008.1": "0008.4", "0008.2": "0008.4", "0008.3": "0008.4",
  "0010.1": "0010.2", "0010.3": "0010.2", "0010.4": "0010.2",
  "0011.1": "0011.2", "0011.3": "0011.2", "0011.4": "0011.2",
};

function nes890BeginnerSection(id) {
  const lesson = nes890Foundations.get(id);
  if (!lesson) return "";
  const labId = nes890LabTopics[id] ?? id;
  const lab = nes890FoundationLabs[labId];
  return `<section class="lesson subsection science-foundations">
    <h2>Start With the Basics</h2><h3>${html(lesson.title)}</h3>
    <p>${html(lesson.explanation)}</p><p>${html(lesson.distinction)}</p>
    ${nes890FoundationFigures[id]?.() ?? ""}
    <h3>Quick Check</h3>${nes890FoundationCheck(lesson.prompt, lesson.answer)}
    ${nes890FoundationVideo(id)}
    ${lab ? `<div class="actions">${button(lab.title, nes890FoundationLabPath(labId))}</div>` : ""}
  </section>`;
}

function nes890FoundationLabPage(topic) {
  const [id, title] = topic;
  const lab = nes890FoundationLabs[id];
  if (!lab) return notFound();
  const parent = nes890ObjectivePath(id.split(".")[0]) + "/" + id;
  return `<article class="narrow">
    <a class="breadcrumb" href="#${parent}">${html(title)}</a>
    ${intro(lab.title, lab.summary)}
    ${lab.figure()}
    ${lab.sections.map(([heading, paragraph]) => `<section class="lesson subsection"><h2>${html(heading)}</h2><p>${html(paragraph)}</p></section>`).join("")}
    <section class="panel subsection"><h2>Check Your Understanding</h2>
      ${lab.checks.map(([prompt, answer]) => nes890FoundationCheck(prompt, answer)).join("")}
    </section>
    <div class="actions">${button("Return to the Lesson", parent, true)}</div>
  </article>`;
}

const nes890ObjectiveBridges = {
  "0001": ["0001.1", "Begin by sorting tasks by their unit and medium. Clapping a syllable, deleting one sound, and matching a sound to a letter provide different kinds of evidence. Work through those distinctions before interpreting an early-literacy profile."],
  "0002": ["0002.1", "Use the same word three ways: hear and explain it, read it, and spell it from dictation. The comparison helps you decide whether to teach word meaning, sound–spelling relationships, or spelling retrieval."],
  "0003": ["0003.1", "Approach an unfamiliar word by testing its syllables for pronunciation and its meaningful parts for vocabulary. The two kinds of boundaries sometimes match and sometimes differ, as in the one-syllable word packed."],
  "0004": ["0004.1", "Begin with a one-minute sample. Compute rate and accuracy, listen for phrasing, and ask a meaning question. Use the combination to decide whether to teach an error pattern, a phrase boundary, or language comprehension."],
  "0005": ["0005.1", "Compare a learner who cannot pronounce a term with a learner who reads it accurately and cannot explain its meaning. Then practice teaching one useful term through a clear definition, contrasting examples, and independent use in a new context."],
  "0006": ["0006.2", "Start with a short story and ask one question about a stated detail, one about an implied motive, and one that calls for a supported judgment. Select the organizer or discussion move that fits the thinking you want to make visible."],
  "0007": ["0007.5", "Read a short informative article with a visual. Identify the relationship the author uses to organize the ideas, then check what the labels and units of the visual contribute. State a conclusion that stays within the scope of the evidence."],
  "0008": ["0008.3", "Before selecting an assessment, ask what decision you need to make. A risk flag, a precise instructional target, and evidence of growth require different tasks. Practice naming which skill the measure actually captures."],
  "0009": ["0009.5", "Plan from a small set of student responses. Group learners by shared errors, keep the learning goal visible, and use a fresh independent task to decide whether the support can be faded."],
  "0010": ["0010.2", "Read the exhibit for a specific success and a repeated error. Cite examples, describe one targeted routine, and explain the reading process it will change. Rehearse the sequence with the foundational skills response lab."],
  "0011": ["0011.2", "Read the passage, task, and learner’s answer together. Separate accurate understanding from the specific gap, then describe a routine that teaches the missing reasoning and a way to check it in new text."],
};

function nes890ObjectiveBridge(objective) {
  const bridge = nes890ObjectiveBridges[objective.id];
  if (!bridge) return "";
  const [id, paragraph] = bridge;
  const title = objective.topics.find(row => row[0] === id)?.[1];
  return `<section class="lesson subsection science-foundations">
    <h2>Start With the Basics</h2><p>${html(paragraph)}</p>
    <div class="actions">${button(title, nes890ObjectivePath(objective.id) + "/" + id)}</div>
  </section>`;
}

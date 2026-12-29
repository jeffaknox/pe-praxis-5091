"use strict";

const praxis5205ReadingRockets = (path, title, publisher = "Reading Rockets (WETA)") =>
  ["https://www.readingrockets.org/" + path, title, publisher];

const praxis5205Media = {
  syllables: praxis5205ReadingRockets("videos/classroom/segmenting-words-syllables-liz-quezada", "Segmenting Words Into Syllables With Liz Quezada"),
  soundBoxes: praxis5205ReadingRockets("videos/classroom/elkonin-boxes-demonstration", "Elkonin Boxes Demonstration"),
  readAloud: ["https://ies.ed.gov/use-work/resource-library/resource/video/interactive-readalouds-learning-books-together", "Interactive Readalouds: Learning From Books Together", "Institute of Education Sciences"],
  print: praxis5205ReadingRockets("reading-101/pre-k-years/print-awareness", "Print Awareness"),
  alphabet: praxis5205ReadingRockets("videos/letter-names", "Letter Names"),
  assessment: praxis5205ReadingRockets("topics/assessment-and-evaluation/articles/informal-classroom-based-assessment-watch-learn", "Informal Classroom-Based Assessment: Watch & Learn"),
  phonics: praxis5205ReadingRockets("videos/classroom/teaching-ck-pattern", "Teaching the -ck Pattern"),
  morphology: praxis5205ReadingRockets("videos/classroom/prefixes-suffixes-using-dictation-time-build-word-meaning", "Prefixes and Suffixes: Using Dictation Time to Build Word Meaning"),
  longWords: praxis5205ReadingRockets("videos/classroom/chopping-multisyllablic-words", "Chopping Multisyllabic Words"),
  irregular: praxis5205ReadingRockets("videos/classroom/practicing-irregularly-spelled-high-frequency-words", "Practicing Irregularly Spelled High-Frequency Words"),
  vocabulary: praxis5205ReadingRockets("videos/meet-experts/vocabulary-instruction", "Vocabulary Instruction"),
  differentiate: praxis5205ReadingRockets("videos/pbs-shows/differentiating-vocabulary-instruction", "Differentiating Vocabulary Instruction"),
  conceptSort: praxis5205ReadingRockets("videos/classroom/using-concept-sort-classroom", "Using Concept Sort in the Classroom"),
  repeatedReading: praxis5205ReadingRockets("videos/classroom/video-34-repeated-reading", "Video 34: Repeated Reading", "REL Southeast, hosted by Reading Rockets (WETA)"),
  theater: praxis5205ReadingRockets("videos/classroom/readers-theater-building-fluency-and-expression", "Reader’s Theater: Building Fluency and Expression"),
  welcoming: praxis5205ReadingRockets("helping-all-readers/english-language-learners/creating-welcoming-classroom-environment-ells", "Creating a Welcoming Classroom for English Language Learners"),
  thinkAloud: praxis5205ReadingRockets("classroom/classroom-strategies/think-alouds", "Think-Alouds: Classroom Examples"),
  choice: praxis5205ReadingRockets("videos/meet-authors/its-readers-choice", "It’s the Reader’s Choice"),
  storyMaps: praxis5205ReadingRockets("classroom/classroom-strategies/story-maps", "Story Maps: Retelling Demonstration"),
  figurative: praxis5205ReadingRockets("videos/classroom/metaphor-simile-personification-hyperbole-figurative-language-lesson", "Metaphor, Simile, Personification, and Hyperbole"),
  inference: praxis5205ReadingRockets("videos/classroom/grade-k-2-inferencing-strategies", "Grade K–2: Inferencing Strategies"),
  structure: praxis5205ReadingRockets("videos/classroom/teaching-text-structures-non-fiction-reading", "Teaching Text Structures for Nonfiction Reading"),
  online: ["https://www.commonsense.org/education/digital-literacy/evaluating-information-online", "Evaluating Information Online", "Common Sense Education"],
  process: praxis5205ReadingRockets("videos/writing-process", "The Writing Process"),
  revise: praxis5205ReadingRockets("videos/classroom/starring-details-helping-writers-revise-adding-details", "Starring Details: Helping Writers Revise by Adding Details"),
  mentor: praxis5205ReadingRockets("videos/meet-experts/mentor-texts", "Mentor Texts"),
  speech: praxis5205ReadingRockets("videos/meet-experts/speech-text-struggling-writers", "Speech-to-Text for Struggling Writers"),
  graphemes: praxis5205ReadingRockets("videos/classroom/investigating-graphemes-grade-1", "Investigating Graphemes in Grade 1"),
  spelling: praxis5205ReadingRockets("videos/pbs-shows/introduction-writing-spelling", "Introduction: Writing and Spelling"),
  sentences: praxis5205ReadingRockets("classroom/classroom-strategies/sentence-combining", "Sentence Combining"),
  writingAssessment: praxis5205ReadingRockets("videos/meet-experts/assessing-student-writing", "Assessing Student Writing"),
  monitoring: ["https://iris.peabody.vanderbilt.edu/module/pmr/challenge/", "Progress Monitoring in Reading: Classroom Challenge", "IRIS Center, Vanderbilt University"],
  access: ["https://iris.peabody.vanderbilt.edu/module/acc/cr_assess/", "Instructional and Testing Accommodations: Assessment", "IRIS Center, Vanderbilt University"],
  exit: ["https://www.edutopia.org/video/exit-tickets-checking-understanding", "Exit Tickets: Checking for Understanding", "Edutopia, George Lucas Educational Foundation"]
};

const praxis5205MediaActivities = {
  "I.A": [["syllables"], "Compare the teacher’s syllable task with an onset–rime or phoneme task. Use the same word and say exactly what students would count in each case."],
  "I.B": [["soundBoxes"], "Choose a four-phoneme word. Model moving one counter for each sound, then show what you would do if a learner treated a consonant blend as one sound."],
  "I.C": [["readAloud"], "Choose a point where you could pause to expand a child’s idea into a fuller sentence and invite the child to say more."],
  "I.D": [["print","readAloud"], "Use an example page to model where to start, how to track one spoken word per printed word, and where to go when you reach the end of a line."],
  "I.E": [["alphabet"], "Choose two letters a child confuses. Plan separate checks for naming the letters and giving their sounds."],
  "I.F": [["assessment","soundBoxes"], "Write one observable response that distinguishes knowing a letter from being able to segment sounds orally. Choose a separate prompt for each skill."],
  "II.A": [["soundBoxes","phonics"], "Use one box for each phoneme. Try the same routine with a word ending in -ck and explain why two letters can occupy one box."],
  "II.B": [["phonics"], "Find a point for teacher modeling, guided practice, and an independent check. Build the next review around both the new pattern and a previously taught one."],
  "II.C": [["phonics","longWords"], "Compare the demonstration for -ck with the vowel pattern in one fresh word. Sort examples and explain what feature belongs in each column."],
  "II.D": [["morphology"], "Choose a word from a lesson. Mark the base and affix, say how each contributes to meaning, and check the interpretation in a sentence."],
  "II.E": [["longWords"], "Analyze the syllables in a fresh two-syllable word. Mark the vowel in each syllable, blend the whole word, and verify that it fits the sentence."],
  "II.F": [["irregular"], "Identify the predictable and unexpected spellings in one high-frequency word. Plan a check in a new sentence rather than a visual memorization drill."],
  "II.G": [["assessment","longWords"], "Use a brief reading sample to distinguish an error in syllable division from an error in a particular sound–spelling pattern. Select a follow-up task."],
  "III.A": [["vocabulary","conceptSort"], "Design two checks for the same word. Ask the student to recognize an example first, then use the word to describe a new example."],
  "III.B": [["vocabulary"], "Prepare a student-friendly explanation, an example, a nonexample, and a new context where the student must use the word."],
  "III.C": [["differentiate"], "Choose a word needed for a single text and another that transfers across subjects. Explain which you would teach first for the lesson goal."],
  "III.D": [["morphology"], "For a word with more than one plausible interpretation, use its meaningful parts and then test your interpretation against the surrounding sentence."],
  "III.E": [["conceptSort","vocabulary"], "Select a word to explain directly and another students could infer with available clues. Name how they would confirm the inferred meaning."],
  "III.F": [["repeatedReading"], "Record different evidence for accuracy, rate, and prosody. Name one timing result that would still leave a phrasing question unanswered."],
  "III.G": [["repeatedReading","theater"], "Compare the purposes of a supported reread and performing dialogue. Choose the routine that addresses the learner’s most pressing fluency need."],
  "III.H": [["theater"], "Select one line with a meaningful pause or change of emphasis. Explain how the wording guides the performance, then check whether the listener understood it."],
  "III.I": [["assessment","repeatedReading"], "Plan separate checks for accurate oral reading and productive use of a target word. Explain what you would reteach for each possible pattern of results."],
  "IV.A": [["readAloud"], "Use the same type of retell prompt after listening and after independent reading. Explain what a large difference would lead you to investigate."],
  "IV.B": [["readAloud"], "Find a pause for inviting a prediction, then a later pause for asking what detail supports a reader’s idea."],
  "IV.C": [["welcoming","readAloud"], "Choose one way to learn what readers already know about a text’s setting and one brief experience that would fill a specific knowledge gap."],
  "IV.D": [["thinkAloud"], "Find one point where the teacher models a thinking strategy. Draft a similar pause and a fresh place where students will try the same strategy independently."],
  "IV.E": [["thinkAloud"], "Name the cue that understanding has broken down. Decide whether rereading, reading ahead, or clarifying a reference would repair the problem."],
  "IV.F": [["choice"], "Build a short list of texts students can choose from. Explain how each option meets the lesson goal and what evidence you would use to judge its reading demands."],
  "IV.G": [["welcoming","differentiate"], "Choose a language or background-knowledge support while keeping the same comprehension goal. Describe the evidence that would show the support worked."],
  "IV.H": [["storyMaps","structure"], "Compare a story map with a cause-and-effect organizer. Choose the organizer that preserves the structure of the passage you’re teaching."],
  "IV.I": [["storyMaps","theater"], "Compare how a story map preserves events with how stage action and dialogue communicate the same events in a play."],
  "IV.J": [["figurative"], "Choose a comparison or an example of personification. Explain its meaning within the passage and what changes if it is rewritten literally."],
  "IV.K": [["inference","assessment"], "Collect a claim and its supporting detail separately. Plan different next steps for a missing detail and a detail that the reader misinterprets."],
  "IV.L": [["structure"], "Find the relationship that organizes a passage. Name which heading, comparison, sequence, or cause supports it, then choose a matching organizer."],
  "IV.M": [["online","exit"], "Compare two sources on the same claim. Check who stands behind each claim and identify what evidence your students would submit to show how they verified it."],
  "V.A": [["process","revise"], "Distinguish a change to meaning or organization from an edit to conventions. Explain why a writer might move back to planning."],
  "V.B": [["revise","mentor"], "Write one revision move to demonstrate aloud and one prompt that will help students make a different revision independently."],
  "V.C": [["mentor"], "Select an author’s choice a reader can notice and then try. Have students explain how they adapted the choice for their own purpose."],
  "V.D": [["speech"], "Compare how speech-to-text affects a composition lesson and a spelling check. Identify which original skill still needs independent evidence."],
  "V.E": [["mentor"], "Compare how an opinion piece, an explanation, and a story support different purposes. Name one feature to model for the genre you assign."],
  "V.F": [["soundBoxes","graphemes"], "Start with a printed word to read and a spoken word to spell. Explain how both tasks depend on the same correspondence in opposite directions."],
  "V.G": [["spelling","phonics"], "Use a child’s spelling sample to identify what the writer already represents and what pattern needs explicit instruction next."],
  "V.H": [["sentences","revise"], "Combine two related sentences to clarify a connection while preserving the facts. Discuss how punctuation or a conjunction changes the relationship."],
  "V.I": [["writingAssessment"], "Choose one criterion tied to the writing goal. Show what it looks like in a sample and explain what evidence a revision should add."],
  "VI.A": [["assessment","soundBoxes"], "Prepare a constructed response that cites a specific error, names the underlying skill, recommends instruction, and defines a fresh check."],
  "VI.B": [["repeatedReading","inference"], "Plan a response that distinguishes accurate reading from strong comprehension. Anchor the recommendation in two pieces of evidence and state how you would measure the outcome."],
  "VI.C": [["welcoming","access"], "Identify a support that preserves the learning target. Explain how you would collect comparable evidence and check whether the support removed a barrier."],
  "All.A": [["assessment","differentiate"], "Use an error pattern to form a short-term group. State the evidence you would use to regroup, rather than assigning a permanent reading level."],
  "All.B": [["assessment"], "Match two assessment tools to different decisions and explain their limitations. Identify one result that requires corroborating evidence."],
  "All.C": [["monitoring"], "Identify comparable measures and a review date. Explain how the current level and the direction of earlier points can lead to different decisions."],
  "All.D": [["access","speech"], "State the construct first. Compare a support that changes only access with a support that supplies part of the skill being assessed."],
  "All.E": [["exit"], "Design a short digital check that captures one observable response. Identify an accessible response option and describe what you would reteach based on the result."]
};

function praxis5205WatchAndApply(code) {
  const [keys, prompt] = praxis5205MediaActivities[code];
  return `<section class="panel subsection">
    <h2>Watch and Apply</h2>
    <ul class="refs">${keys.map(key => {
      const [url, title, publisher] = praxis5205Media[key];
      return "<li>" + resourceLink(url, html(title + " · " + publisher), publisher) + "</li>";
    }).join("")}</ul>
    <h3>Apply What You Learn</h3><p>${html(prompt)}</p>
    <p class="meta"><a href="#credits">Content and Media Credits</a></p>
  </section>`;
}

const praxis5205VisualCases = {
  "I.A": ["Three Ways to Listen to ‘Plant’",["Level","Parts You Hear","Count"],[
    ["Syllables","plant","1"],["Onset and Rime","/pl/ + /ant/","2"],["Phonemes","/p/ + /l/ + /ă/ + /n/ + /t/","5"]
  ],"A learner taps once and says the word has only one sound. What did the learner count?","The learner counted the syllables. Ask for a counter for each separate phoneme. Both /p/ and /l/ are heard in the onset."],
  "I.B": ["An Oral Sound Manipulation",["Step","Teacher Prompt","Expected Response"],[
    ["Segment","Say each sound in ‘sled.’","/s/ /l/ /ĕ/ /d/"],["Delete","Say ‘sled’ without /s/.","led"],["Substitute","Say ‘led.’ Change /l/ to /r/.","red"]
  ],"Which tasks require changing an existing sound sequence?","Deletion removes /s/ and substitution replaces /l/. Segmentation separates the original sequence without changing it. The examples can be given without printed words."],
  "I.D": ["Track Print Across Two Lines",["Line","Text","Movement"],[
    ["1","We feed the hens.","Point under each word from left to right."],["2","Then we shut the gate.","Return to the left edge of the new line."]
  ],"A child moves from the end of line 1 to the last word on line 2. Which print concept needs a model?","The return sweep. Model moving from the end of the first line to the beginning of the next line before resuming left-to-right tracking."],
  "II.A": ["Sound–Spelling Map for ‘Track’",["Speech Sound","Letters","Box"],[
    ["/t/","t","1"],["/r/","r","2"],["/ă/","a","3"],["/k/","ck","4"]
  ],"Why are t and r separated even though ck shares a box?","The letters t and r represent two distinct sounds. The two letters in ck work together as one grapheme for /k/."],
  "II.D": ["How Affixes Shift Meaning",["Word","Parts","Meaning"],[
    ["repack","re- + pack","Pack again"],["unpack","un- + pack","Reverse the act of packing"],["unpacked","un- + pack + -ed","Reversed the act of packing in the past"]
  ],"Which part marks tense rather than reversing the action?","The suffix -ed marks past tense in this sentence: We unpacked the boxes yesterday."],
  "II.F": ["Map the Regular and Unexpected Parts",["Word","Regular Match","Unexpected Part"],[
    ["said","s for /s/ and d for /d/","ai spells /ĕ/"],["have","h for /h/ and v for /v/ in ve","The final e does not make a long."]
  ],"Why teach the predictable parts of an irregular word?","The learner can use the sound–spelling matches they already know and concentrate on the part that needs special attention."],
  "III.A": ["Recognize a Word and Use It",["Check","Student Response","Evidence"],[
    ["Point to the fragile object.","Points to the thin glass ornament.","Receptive knowledge in this comparison"],["Explain why this twig is fragile.","Says it breaks easily when bent.","Understanding expressed with other words"],["Use fragile to describe a new object.","Says ‘The thin shell is fragile because it cracks easily.’","Expressive use of the target word"]
  ],"Which response specifically shows expressive use of the target word?","The last one. The second response expresses the idea accurately, but the child did not use the target word."],
  "III.F": ["Compare Three Measures of Fluency",["Evidence","Observation","Interpretation"],[
    ["Rate","83 words attempted in 1 minute","Count uncorrected errors before calculating correct words per minute."],["Accuracy","5 uncorrected errors","78 correct words, about 94% accuracy"],["Prosody","Pauses in the middle of meaningful phrases","Model phrase grouping and listen again."]
  ],"Which feature would a faster reread fail to show by itself?","Improved phrasing. Listen for groups of words that preserve meaning rather than inferring prosody from speed."],
  "IV.A": ["Compare Listening With Independent Reading",["Condition","Result","Next Check"],[
    ["Teacher reads aloud","Student explains the character’s motive.","Ask what detail supports the explanation."],["Student reads a comparable passage","Student misreads several key words and gives an incomplete retell.","Check the sound–spelling patterns in the misread words."]
  ],"Does this contrast establish a comprehension deficit?","It suggests the printed words may restrict access to meaning. Verify with decoding evidence and comparable listening and reading samples before deciding where to intervene."],
  "IV.H": ["Match the Organizer to the Relationship",["Passage","Relationship","Organizer"],[
    ["A lever lifted the lid, which released the water.","Cause and effect","Arrow from action to consequence"],["Both insects have wings, but only one group is active at night.","Comparison","Two columns for shared and differing features"],["A traveler loses a map and follows clues to get home.","Narrative","Setting, problem, attempts, and outcome"]
  ],"Why would a list of events be insufficient for the first passage?","A list preserves order but can hide which event caused another. The arrow should make that relationship explicit."],
  "IV.J": ["Interpret Language in Context",["Text","What It Does","Contextual Meaning"],[
    ["‘The school was a beehive before the concert.’","Metaphor","People were busy preparing."],["‘The wind knocked on every window.’","Personification","Repeated gusts made the windows rattle."]
  ],"What might a literal rewrite omit from the beehive comparison?","It might preserve the fact that people were working but lose the impression of many people moving busily at once."],
  "IV.L": ["Visualize the Structure of Informational Text",["Relationship","Signal in the Passage","What to Capture"],[
    ["Sequence","Before planting, loosen the soil. Then water it.","Steps in workable order"],["Cause and Effect","Because the soil dried, the leaves began to wilt.","The condition and its result"],["Comparison","Both trays drained, but the gravel tray drained faster.","The same feature compared across both trays"]
  ],"Which structure would tell a reader why leaves wilted rather than what happened first?","Cause and effect. The writer uses because to connect the condition of the soil with the change in the leaves."],
  "V.A": ["A Draft That Returns to Planning",["Stage","Sample","Decision"],[
    ["Draft","‘Put the seed in the cup.’","A first attempt gives only one step."],["Plan Again","Picture the reader trying to begin.","Add the material and order the steps."],["Revise","‘Fill the cup with soil. Press the seed into the soil.’","Both actions are now visible."],["Edit","‘fill’ becomes ‘Fill.’","Correct the capital after developing the meaning."]
  ],"Which change makes the directions usable to a new reader?","The revision supplies the missing initial action. Capitalization helps a reader see the sentence boundary but cannot supply the step."],
  "V.F": ["Decode and Encode the Same Pattern",["Direction","Starting Point","Action"],[
    ["Read","Written ship","Connect sh, i, and p to sounds and blend."],["Spell","Spoken ‘ship’","Segment /sh/ /ĭ/ /p/ and select the spellings."]
  ],"A child reads ship and spells it sip. What would you investigate?","Find out whether the child can hear the first phoneme as /sh/ during dictation and whether they can independently select the grapheme sh."],
  "VI.A": ["Connect Evidence to a Teaching Decision",["Part","Example"],[
    ["Evidence","The learner represents both consonants in ‘map’ but leaves out the vowel."],["Instruction","Work on hearing and mapping the middle vowel using three counters."],["Independent Check","Score vowel representation on four previously unpracticed words using taught patterns."]
  ],"What would you add to make the constructed response show how the teacher will judge progress?","State the number or pattern of successful responses you want to see. Keep the assessment format and support level consistent across sessions."],
  "VI.B": ["Separate Accuracy and Inference",["Sample","Result","Response"],[
    ["Oral reading","Read 97 of 100 words accurately.","Review the three errors before deciding if decoding is a main need."],["Inference prompt","Answered but gave no textual detail.","Teach how to connect a claim to a relevant detail."],["New passage","Same kind of prompt with different content.","Score the claim and evidence separately."]
  ],"Which sample justifies teaching the use of textual evidence?","The inference response. Reading accuracy alone does not show whether a learner can support an interpretation."],
  "VI.C": ["Remove the Barrier Without Supplying the Skill",["Target","Potential Support","Interpretation"],[
    ["Explain a character’s decision","Respond orally using the text.","Can preserve the comprehension goal if writing is incidental."],["Independently spell a dictated word","Software types the correctly spelled word.","Supplies the spelling and changes the evidence."],["Read a printed word accurately","Make the print easier to see.","May preserve decoding if the protocol allows it."]
  ],"What should a candidate name before selecting the support?","Name the skill the assessment is meant to measure and identify which demand is incidental to that skill."],
  "All.C": ["Separate Progress and Goal Attainment",["Comparable Check","Words Read Correctly in One Minute","Goal"],[
    ["Week 1","38","55"],["Week 2","42","55"],["Week 3","44","55"],["Week 4","49","55"]
  ],"Is the learner improving, meeting the goal, or both?","The comparable scores show improvement, but the latest score remains below 55. Use the preplanned decision rule and check whether instruction was delivered consistently before changing the plan."]
};

function praxis5205VisualStudy(code) {
  const visual = praxis5205VisualCases[code];
  if (!visual) return "";
  const [title, headers, rows, question, reasoning] = visual;
  return `<section class="panel subsection">
      <h2>Work Through an Example</h2>
      ${earlyChildhoodTableExhibit([title, headers, rows])}
      <p>${html(question)}</p>
      <details class="literacy-reveal"><summary>Check Your Reasoning</summary><p>${html(reasoning)}</p></details>
    </section>`;
}

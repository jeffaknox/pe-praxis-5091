"use strict";

// Writing, language variation, and Praxis-specific assessment cases.
const praxis5205QuizCases = {
  "V.A": [
    ["A writer drafts a paragraph and realizes none of the examples answer the question.", "Returning to planning after drafting", "Revise the purpose statement and select more relevant evidence", "Later details address the revised purpose throughout", "Writing decisions can recur when work exposes a plan that does not fit."],
    ["A student marks spelling mistakes before noticing the draft lacks a central point.", "Prioritizing substantial revision over convention editing", "Clarify the main idea and reorder details before copyediting", "A fresh revision improves meaning before fixing mechanics", "Editing small errors early does not solve the document’s content problem."],
    ["Partners give only punctuation feedback on an early draft.", "Feedback targeted to drafting and revision", "Ask partners to identify one idea that needs elaboration", "Each writer adds a relevant explanation and checks its purpose", "The feedback should match the current goal of improving meaning."],
    ["A student wants to post a polished class article for families.", "Publication for a defined audience", "Check whether unfamiliar terminology needs a short explanation", "A reader outside the class can follow the article", "Publishing includes communicating with the intended audience."],
    ["A writer compares a draft with criteria and identifies a weak conclusion.", "Self-evaluation to guide revision", "Have the writer plan a concluding sentence that follows from the evidence", "The student explains which criterion the new ending satisfies", "Writers can monitor their own choices and decide where to reenter the process."]
  ],
  "V.B": [
    ["A class needs to learn how a supporting detail is connected to a paragraph’s topic.", "Explicit modeling of paragraph construction", "Think aloud while selecting and explaining one detail", "Students connect a new detail to a topic independently", "A model reveals the reasoning behind a completed example."],
    ["A pupil orally explains an idea in sequence but writes very little with laborious spelling.", "Possible transcription barrier to text generation", "Compare oral organization, spelling and a brief transcription task", "The pupil sustains richer written ideas after targeted transcription support", "Text generation can be stronger than the ability to produce written words efficiently."],
    ["A learner transcribes fluently but forgets the plan midway through a draft.", "Executive support for planning and monitoring", "Teach the writer to pause and update a short outline", "The writer keeps subsequent paragraphs aligned with the plan", "Executive demands can affect organization even when transcription is efficient."],
    ["A structured literacy lesson contrasts jumped, called and wanted.", "Cumulative teaching of sound, spelling and morphology", "Map the different spoken endings to the same written suffix", "The student identifies and writes -ed in fresh examples", "The routine connects the phonology of the ending to a stable spelling and meaning."],
    ["After joint composition some students can repeat the model but struggle on a new topic.", "Gradual release of writing support", "Fade the provided outline and guide one planning decision at a time", "The student composes a coherent paragraph on unfamiliar material", "Reproducing a shared model provides limited evidence of independent composition."]
  ],
  "V.C": [
    ["A student highlights most of a passage before writing a summary.", "Selective annotation for a writing purpose", "Mark the facts that directly explain the main relationship", "The written summary cites relevant details and leaves out isolated facts", "Purposeful marking supports selection rather than copying."],
    ["A reader changes may contribute to into always causes in a summary.", "Preserving the author’s level of certainty", "Compare the draft with the original qualifier and revise", "A fresh paraphrase keeps the qualification intact", "Written responses can reveal a comprehension error about strength of evidence."],
    ["A pupil lists article facts in the order read but cannot explain how they fit.", "Using notes to synthesize rather than list", "Group related notes around a central idea before drafting", "The summary connects details across paragraphs", "Organizing evidence for writing can develop coherent comprehension."],
    ["A student offers a strong opinion about a character without citing a passage.", "Text-supported written interpretation", "Annotate a revealing action and explain how it supports a claim", "An independent response contains a relevant detail and reasoning", "Reading evidence becomes useful when explicitly connected to the interpretation."],
    ["A reader copies a source paragraph into a report.", "Independent paraphrase with attribution", "Close the source after oral rehearsal, write the gist, then verify it", "The new wording preserves meaning and identifies the source", "Rewriting a claim in one’s own words requires attention to its actual meaning and origin."]
  ],
  "V.D": [
    ["A class uses shared documents and the teacher needs to know who revised what.", "Individual accountability in collaborative writing", "Pair version history with a short explanation from each writer", "Each writer identifies an edit and why it improves the draft", "Visible contributions and individual rationale are stronger than group completion alone."],
    ["A student receives many peer comments, almost all saying good job.", "Improving the quality of digital feedback", "Model one rubric-linked comment that points to a revision action", "A new comment names a criterion and a next move", "Comment quantity is a weak proxy for useful revision guidance."],
    ["A pupil uses speech-to-text for a composition task focused on ideas.", "Access support aligned to the composition goal", "Allow spoken drafting and separately sample independent spelling", "The student’s draft shows the intended organization and reasoning", "A tool can remove transcription barriers while preserving composition demands."],
    ["Students plan to publish writing with photographs of classmates.", "Audience and privacy in digital publication", "Apply approved permissions and remove identifying information where needed", "The published draft communicates to its audience without unnecessary personal details", "Publication choices include responsibility for what is shared."],
    ["A word processor fixes every spelling during a spelling check.", "A digital feature that changes the measured skill", "Disable automatic spelling corrections during the independent check", "The result reveals the student’s own spelling choices", "Supplying the spelling changes an encoding assessment."]
  ],
  "V.E": [
    ["A report on rain gardens lists facts without explaining their relevance.", "Expository development through explanation", "Model linking each fact to the topic with a because statement", "A fresh factual paragraph explains how each detail serves the topic", "Informational writing requires organized, developed meaning."],
    ["A student argues for shade but offers only I like it as support.", "Evidence for an opinion or argument", "Model distinguishing a stated reason from relevant observations or data", "The revised claim has a reason and evidence connected to it", "A preference can be a claim, but it does not by itself substantiate the claim."],
    ["A story has events and dialogue but the ending is unrelated to the opening conflict.", "Narrative resolution connected to plot", "Use a map linking the problem, attempts and outcome", "The revised ending resolves a problem established earlier", "Narrative coherence depends on relationships among events."],
    ["A writer has two solutions to compare in an informational article.", "Organization around common comparison criteria", "Draft a sequence of common criteria and develop both sides under each", "The comparison explains how the options differ by the same features", "A comparative structure helps readers connect details across the options."],
    ["A narrative contains long dialogue that does not reveal a decision or condition.", "Purposeful dialogue and description", "Revise the exchange to reveal a character choice", "Readers can explain what the dialogue adds to the story", "Dialogue should serve a narrative purpose beyond filling space."]
  ],
  "V.F": [
    ["A learner reads bike correctly but writes bik.", "Encoding shows weaker retrieval than decoding", "Contrast short and long forms during dictation", "Spells a fresh final-e item without viewing the model", "Decoding and encoding require access to a correspondence in opposite directions."],
    ["A pupil reads jumped as jump and writes jump for dictated jumped.", "An ending is omitted in reading and spelling", "Mark the base and inflection, then read and dictate new examples", "Uses the ending in fresh reading and spelling items", "The same word-structure target appears in both directions."],
    ["A child segments fish orally but writes fis.", "Spelling of the final digraph", "Replace the final sound token with the grapheme sh", "Represents /sh/ in a fresh dictated word", "The sound skill provides a starting point for mapping the written form."],
    ["A learner writes an unfamiliar longer word as one incomplete string.", "Using syllables to organize encoding", "Say and segment the syllables before mapping each part", "Spells the target syllables in a fresh unfamiliar word", "Larger units can structure spelling and later word reading."],
    ["A reader spells several memorized words correctly but misreads unfamiliar forms of the same pattern.", "Independent decoding application needs verification", "Compare complete word blending with spelling retrieval", "Decodes an untaught example using the known correspondences", "Remembered spelling on individual words does not establish flexible reading."]
  ],
  "V.G": [
    ["Children can orally segment ship but often write sip.", "Sound–spelling mapping in a systematic sequence", "Use one counter and one sh tile for the first phoneme", "Writes the target spelling in fresh words with a taught pattern", "The activity applies the oral strength to the missing grapheme."],
    ["A student learns final e and then stops using a previously taught vowel team.", "Cumulative spelling review", "Dictate a mixed set of new and previously taught contrasts", "Retrieves both spellings in unfamiliar sentences", "Old and new patterns need repeated selection in mixed contexts."],
    ["A learner consistently writes makeing.", "Orthographic convention for attaching a suffix", "Compare base spellings with the corresponding -ing forms", "Writes using and hoping with the expected change", "The error concerns a spelling convention rather than sound isolation."],
    ["A pupil spells helped as helpt.", "Morphological spelling of past tense", "Compare the spoken endings and record their common spelling -ed", "Retrieves -ed in a new past-tense context", "Morphology can preserve a written ending across pronunciations."],
    ["A child writes a target form correctly only by copying while tracing it.", "Independent use after multisensory practice", "Fade the visible spelling and dictate a new matched form", "Writes the form independently after mapping its sounds", "Multisensory practice should lead to retrieval without the source model."]
  ],
  "V.H": [
    ["A student writes The drain blocked the yard flooded.", "Sentence boundaries and causal syntax", "Identify the two complete thoughts and connect them with because or therefore", "Revises a new run-on while preserving the intended cause", "Conventions become meaningful when they clarify the relationship between ideas."],
    ["A writer uses it to refer both to a plant and a pot in one paragraph.", "Pronoun reference and cohesion", "Compare possible referents and replace the ambiguous pronoun", "Identifies each pronoun’s referent in a fresh paragraph", "Clear syntax and reference help build coherent meaning."],
    ["A child writes a series of related short clauses.", "Sentence combining for syntax and fluency", "Join two clauses with a meaningful connective and compare versions", "Combines new clauses without changing their relationship", "Combining expands sentence choices while preserving meaning."],
    ["A narrative uses inconsistent capitals in the names of its characters.", "Capitalization in authentic writing", "Identify proper names and model editing one sentence", "Edits a new paragraph for capitals without prompts", "Writing samples provide a meaningful context for applying mechanics."],
    ["A student writes The dogs runs during revision.", "Subject–verb agreement", "Locate the actual subject and compare matched singular and plural forms", "Chooses agreement accurately in new sentences", "The convention depends on the relationship between verb and subject."]
  ],
  "V.I": [
    ["A persuasive draft has a strong claim and evidence but frequent spelling errors.", "Separating composition from conventions", "Use analytic criteria for reasoning and a separate spelling criterion", "Scores show strong support and a distinct transcription need", "A convention weakness should not erase evidence of composition quality."],
    ["A student retells a logical sequence orally but writes one sentence slowly.", "Investigating transcription versus composition", "Compare an oral plan, an independent draft, and a focused spelling sample", "Identifies whether written production constrains demonstrated ideas", "Different tasks help locate the barrier."],
    ["A learner has good ideas but repeatedly fails to mark sentence boundaries.", "A specific written-convention priority", "Model punctuation at complete-thought boundaries during revision", "Uses appropriate boundaries on a new independent prompt", "Repeated evidence supports an actionable target without broadly labeling the writing weak."],
    ["A teacher sees one weak draft after consistently organized writing.", "Need to confirm a pattern across samples", "Collect a comparable independent draft and review conditions", "Identifies whether the weakness persists without unusual conditions", "A single sample can misrepresent a stable skill."],
    ["A writer improves on a draft with intensive adult prompting.", "Transfer of revision beyond supported work", "Use a new prompt and a focused rubric without adult cues", "Applies the same revision criterion independently", "Corrected work with adult support does not establish independent use."]
  ],
  "VI.A": [
    ["A pupil finds rhymes and names most letters but cannot orally blend /m/ /ă/ /p/.", "Phoneme blending as a specific emergent need", "Probe oral blending and separately check correspondence retrieval", "Distinguishes oral blending performance from letter knowledge", "Earlier sound awareness and naming do not establish oral blending."],
    ["A child segments orally but writes only s for /sh/ in a word.", "Grapheme mapping need with oral awareness intact", "Map one spoken phoneme to the two-letter grapheme", "Writes sh from dictation in a new word", "The oral result supports using that ability as the starting point for print."],
    ["A learner reads cap accurately and cape as cap, then spells hope as hop.", "A final-e pattern gap in decoding and encoding", "Contrast cap and cape before mixed reading and dictation", "Reads and spells new CVC and CVCe contrasts independently", "The repeated omission across tasks narrows the teaching target."],
    ["A short-response prompt asks for two assessments and two activities.", "Each recommendation must serve a distinct role", "Plan separate probes and instructional actions matching the observed skills", "States a purpose for two assessments and for two activities", "Addressing one general technique does not satisfy the requested number and roles."],
    ["A novice splits speech into syllables and drops the second sound of initial clusters.", "Need for attention to individual consonants", "Guide segmentation using one counter per phoneme and fade the cue", "Segments fresh onset clusters independently", "The evidence supports a specific phoneme skill rather than more syllable practice."]
  ],
  "VI.B": [
    ["A fourth grader reads an article at 98% accuracy but cannot explain condensation.", "Vocabulary priority with accurate word reading", "Teach the term through examples, a model and contextual use", "Explains condensation appropriately in an unfamiliar scenario", "The reader can recognize the print but lacks a key concept for meaning."],
    ["A student recalls the facts but states rocks as the article’s main idea.", "Synthesis need with a retrieval strength", "Combine paragraph gists and test the proposed central idea", "Summarizes a fresh article with related supporting details", "The need involves connecting facts rather than recalling more of them."],
    ["A fifth grader gives a supported oral interpretation and writes disconnected claims.", "Written coherence and evidence use", "Model selecting a source detail and combining the claim and reason", "Writes a connected explanation using evidence from new text", "Oral interpretation suggests writing demands deserve separate attention."],
    ["A reader decodes accurately but pauses midway through academic clauses.", "A possible syntax and phrasing difficulty", "Mark the clauses and paraphrase their relationship before rereading", "Reads and explains a comparable unfamiliar sentence", "Understanding the clauses can help the learner group words meaningfully."],
    ["A candidate names a chart but does not explain why it helps the reader.", "Missing instructional rationale", "Describe the missing comprehension operation and how the chart practices it", "Connects the learner’s error to a specific action in the chart", "A tool name alone gives limited evidence of sound teaching reasoning."]
  ],
  "VI.C": [
    ["A multilingual learner accurately decodes and knows the topic but misses unfamiliar English terms.", "Academic vocabulary access with strong content knowledge", "Use contextual examples, visuals and helpful cognates", "Uses a new term accurately while reasoning at the common goal", "Language scaffolding can preserve an intellectually demanding task."],
    ["A reader masters the assigned inference task quickly with relevant clues.", "Extension through complexity", "Compare competing interpretations supported by different clues", "Justifies a preference with evidence and acknowledges an alternative", "An extension adds deeper reasoning rather than more of the same item type."],
    ["Several students miss multisyllabic words while others need interpretation practice.", "Temporary groups based on skill evidence", "Teach word analysis in a temporary skill group", "Regroups after a new independent word-reading check", "Similar contexts can call for different targets, and groups can change."],
    ["A class compares two social studies sources with varied reading profiles.", "Heterogeneous group discussion with accountability", "Assign evidence roles and require an independent final comparison", "Every learner contributes a relevant detail and writes their own comparison", "Mixed groups can widen participation without using the group response as individual evidence."],
    ["A plan provides read-aloud access to a decoding probe.", "The support changes the construct", "Preserve independent print decoding and use approved access supports", "The student produces their own word-reading responses", "Providing the pronunciation bypasses the target reading process."]
  ],
  "I.C": [
    ["A pupil follows spoken directions but struggles to explain what a character did.", "Expressive language is weaker in this sample", "Use oral rehearsal and model a complete explanation", "Produces a connected explanation of a new event", "Following directions and generating language have different demands."],
    ["A pupil talks fluently about a story but repeatedly misinterprets spoken questions.", "Possible receptive language difficulty", "Ask paraphrased questions with equivalent meaning and check the answers", "Demonstrates understanding across revised oral prompts", "Fluent production does not establish understanding of the language heard."],
    ["A student uses a familiar regional form during private peer discussion.", "Dialect variation rather than evidence of a deficit", "Discuss how language changes across audiences without judging the home variety", "Chooses a register deliberately for a formal classroom task", "Linguistic variation and communication purpose are compatible with language competence."],
    ["A student understands the science relationship but uses vague connecting words in a formal explanation.", "Developing academic register", "Model a causal connective and let the learner rehearse an explanation", "Uses the connection precisely in a new academic response", "Targeting the register can preserve the student’s underlying reasoning."],
    ["A read-aloud ends with most pupils giving single-word responses.", "Creating meaningful opportunities for extended talk", "Use a retell prompt and follow up with a question about reasons", "Retells key events and explains one relationship in a new text", "Oral production develops through purposeful talk rather than only brief responses."]
  ],
  "I.E": [
    ["A student matches lowercase g to a sample but cannot say its name alone.", "Retrieval of a letter name", "Model the name and retrieve it in mixed order", "Names g in an unfamiliar typeface without cues", "Visual recognition is present before independent naming."],
    ["A pupil recites the alphabet but cannot identify several isolated printed letters.", "Independent letter identification needs practice", "Present letters out of sequence with clear modeling and review", "Names taught letters in varied positions", "Reciting a memorized series does not show recognition of individual forms."],
    ["A child names m correctly but does not retrieve /m/.", "A letter–sound gap with naming intact", "Connect the printed letter to the speech sound in familiar words", "Supplies the sound in a fresh decoding item", "Letter naming and sound retrieval produce different responses."],
    ["A learner confuses b and d when the letters appear in different positions.", "Discrimination of similar letter forms", "Contrast orientation with consistent visual and formation cues", "Selects both forms independently in a mixed set", "The difficulty involves the distinguishing features of familiar shapes."],
    ["A pupil identifies lower- and uppercase letters accurately but laboriously.", "Building automatic letter-name recognition", "Use spaced retrieval of familiar cases with accuracy feedback", "Names mixed forms accurately with less hesitation", "Automaticity builds on accuracy across varied instances."]
  ],
  "IV.D": [
    ["A teacher makes an inference but does not explain how the clue supports it.", "A missing think-aloud about reasoning", "Model connecting a clue to a plausible interpretation", "Students explain a new inference with a relevant clue", "Explicit modeling makes otherwise invisible thinking observable."],
    ["Students succeed with an inference stem but cannot respond after it is removed.", "Need for gradual release", "Fade one prompt at a time and give guided feedback", "A fresh answer includes an independent evidence link", "Supported performance does not show mastery without the scaffold."],
    ["A learner decodes accurately but cannot explain an although relationship.", "Language structures strand of the Reading Rope", "Unpack the clauses and model preserving the contrast", "Accurately paraphrases a new contrast sentence", "The sample shows a language-comprehension need despite good decoding."],
    ["A child uses the outer letters and guesses words before reading the middle.", "Partial alphabetic recognition", "Map every grapheme to the phoneme sequence", "Blends an unfamiliar taught-pattern word using every sound", "The reader makes some letter connections without using the complete spelling."],
    ["A reader recognizes familiar morphemes and vowel patterns as larger units.", "Consolidated alphabetic word reading", "Apply known chunks to new longer words", "Explains and decodes a novel word using meaningful parts", "The reader processes grouped units beyond individually assembled phonemes."]
  ],
  "IV.I": [
    ["A play presents a conflict through dialogue and stage directions.", "Dramatic structure and evidence", "Read a brief scene aloud and mark what the stage direction adds", "Interprets a new action using dialogue and directions", "Drama often shows events through what characters do and say."],
    ["A poem repeats one line and varies the final word each time.", "Poetic line structure and repetition", "Compare the effect of the repeated and changed words", "Explains how a repeated line contributes to meaning", "Poetic structure can direct attention through line and sound patterns."],
    ["A class lists every plot event when asked for a theme.", "Distinguishing plot from theme", "Connect several events to what the author suggests about a topic", "States a broader message with two supporting events", "A thematic statement interprets events rather than summarizing them."],
    ["A character’s decision changes after the setting shifts from home to school.", "Analyzing how setting shapes plot", "Compare the character’s options in the two places", "Explains how a different setting affects a plot decision", "The place can change conditions that drive actions."],
    ["A prose scene is adapted into a script without the original narrator.", "Comparing genre conventions", "Mark which information is transferred into dialogue or action", "Explains how the adaptation changes access to perspective", "The form shapes how the reader receives information."]
  ],
  "IV.J": [
    ["A reader interprets The hallway was a tunnel as a factual description.", "Figurative meaning from surrounding evidence", "Compare literal and implied qualities of a tunnel", "Explains how a fresh metaphor affects the impression", "The expression transfers a quality to the setting."],
    ["A student treats crept and walked as equal in tone.", "Nuance of word choice", "Replace each verb in a suspenseful line and compare the effect", "Justifies the effect of a more precise verb in a fresh sentence", "Close synonyms may carry different implications."],
    ["A poem repeats /s/ in soft slow steps.", "Alliteration and its possible effect", "Read the phrase aloud and connect the sound to its context", "Identifies another shared initial sound and supports an effect", "Alliteration is about repeated sounds, and its effect depends on the text."],
    ["A reader interprets spilled the beans as an actual accident in a mystery.", "Idiomatic meaning in context", "Contrast literal and conventional figurative meanings", "Paraphrases a fresh occurrence according to the clues", "Idioms may carry meanings different from their literal elements."],
    ["A pupil can name a simile but cannot explain why it matters.", "Moving from device recognition to analysis", "Ask which shared quality shapes the reader’s understanding", "Explains the effect of a new comparison with a text detail", "Naming the device does not identify its contribution to meaning."]
  ],
  "IV.M": [
    ["A student trusts the top search result despite no named author.", "Credibility needs evidence beyond ranking", "Find the author, purpose and support before using the claim", "Justifies a new source choice with relevant provenance", "Search placement does not establish authority."],
    ["A sponsored page cites one testimonial as proof of a broad claim.", "Purpose and evidence quality", "Compare the stated purpose with independent evidence", "Qualifies what the testimonial actually supports", "A single anecdote and commercial purpose affect the strength of the inference."],
    ["A group pastes research sentences into a shared slide without attribution.", "Responsible source use", "Teach paraphrase, quotation and clear source acknowledgment", "Explains where a fresh claim came from and cites it", "Digital access does not remove a reader’s responsibility for attribution."],
    ["A teacher turns on audio for a science reading that assesses causal reasoning.", "Purposeful access with the reasoning goal preserved", "Require learners to explain relationships using evidence after listening", "Responds independently about a causal connection", "Audio can reduce decoding demands while preserving comprehension work."],
    ["A reading platform reports minutes but no assessment of student thinking.", "Evaluating technology against a learning objective", "Pair tool use with an independent task and relevant criteria", "Shows the targeted skill outside platform click metrics", "Usage measures are not direct evidence of learning."]
  ],
  "All.B": [
    ["A teacher uses an exit ticket to regroup the class for tomorrow.", "Formative use of evidence", "Identify shared errors and plan temporary groups", "Changes the following lesson based on the responses", "The assessment is formative because it informs ongoing instruction."],
    ["A pupil takes a common end-of-unit writing task against defined criteria.", "Summative evidence of attainment", "Apply the established rubric at the end of instruction", "Reports performance across the intended writing criteria", "The decision concerns achievement after instruction."],
    ["A standard reading measure must be administered with its specified instructions.", "Formal administration for comparison", "Follow timing, scoring, and permitted supports", "Interprets the score under the stated conditions", "Comparability depends on consistent administration and scoring."],
    ["A teacher takes a brief informal note while listening to a child read.", "Informal probing of a specific error pattern", "Record substitutions and check a related word or pattern", "Identifies a repeated error that changes the teaching decision", "Informal assessment can uncover why an aggregate result was weak."],
    ["A student can define a word but cannot identify its meaning in text.", "Need to assess vocabulary application", "Ask for a contextual paraphrase and relevant clue", "Applies the meaning accurately in a new passage", "Definition knowledge supplies different evidence from contextual use."]
  ]
};

// Shared literacy items are mapped by the skill assessed rather than by exam category.
const praxis5205SharedSets = {
  "I.A": ["0001.1", "0001.2", "0001.3"],
  "I.B": ["0001.2", "0001.3", "0001.6"],
  "I.D": ["0001.4", "0001.10"],
  "I.F": ["0008.1", "0008.5", "0008.7", "0001.9"],
  "II.A": ["0001.6", "0001.7", "0002.8"],
  "II.B": ["0002.2", "0002.6", "0002.9", "0002.11"],
  "II.C": ["0002.3", "0002.4", "0003.6"],
  "II.D": ["0003.1", "0003.2", "0003.7"],
  "II.E": ["0003.4", "0003.5"],
  "II.F": ["0002.5"],
  "II.G": ["0008.6", "0008.7", "0004.5"],
  "III.A": ["0005.1", "0005.2", "0005.9"],
  "III.B": ["0005.5", "0005.8"],
  "III.C": ["0005.5", "0005.7"],
  "III.D": ["0005.4", "0003.7"],
  "III.E": ["0005.4", "0005.6", "0005.8"],
  "III.F": ["0004.1", "0004.5", "0004.7", "0004.8"],
  "III.G": ["0004.2", "0004.3", "0004.6", "0004.8"],
  "III.H": ["0004.4", "0004.9", "0005.1"],
  "III.I": ["0005.9", "0004.1", "0004.8"],
  "IV.A": ["0004.4", "0008.1", "0008.6"],
  "IV.B": ["0006.1", "0006.9", "0007.1"],
  "IV.C": ["0001.9", "0005.9", "0006.6", "0007.11"],
  "IV.E": ["0006.7", "0007.7"],
  "IV.F": ["0006.8", "0009.7", "0009.10"],
  "IV.G": ["0006.10", "0007.11", "0009.8"],
  "IV.H": ["0006.1", "0007.1", "0007.5", "0007.10"],
  "IV.K": ["0006.2", "0006.10", "0011.1", "0011.2"],
  "IV.L": ["0007.4", "0007.5", "0007.6"],
  "All.A": ["0008.7", "0009.5", "0009.6"],
  "All.C": ["0008.2", "0004.8"],
  "All.D": ["0008.9", "0009.4"],
  "All.E": ["0009.11", "0008.2"]
};

function praxis5205LegacyTopicQuizItems(id) {
  const cases = praxis5205QuizCases[id];
  if (cases) {
    return nes890TopicQuizPrompts.flatMap((_, type) => cases.map((studyCase, index) => ({
      ...literacyCaseQuizItem(cases, index, type),
      family: id + ":" + index
    })));
  }
  const sources = (praxis5205SharedSets[id] || []).map(code => literacyQuizItems("nes-890", code));
  const questions = [];
  for (let index = 0; index < 15 && questions.length < 15; index++) {
    const applicationIndex = index % 3 * 5 + Math.floor(index / 3);
    for (const source of sources) {
      if (source[applicationIndex] && questions.length < 15) questions.push(source[applicationIndex]);
    }
  }
  return questions;
}

// Legacy question order is fixed so old missed-item records keep the same meanings.
const praxis5205LegacyOutcomes = {
  "I.A": "140201201134134",
  "I.B": "213010010013013",
  "I.C": "112211122111221",
  "I.D": "102020121212101",
  "I.E": "112121121211212",
  "I.F": "001112211221002",
  "II.A": "111111111111111",
  "II.B": "122111211221122",
  "II.C": "113113113120120",
  "II.D": "110110110110110",
  "II.E": "112211121211111",
  "II.F": "111000000000000",
  "II.G": "122122122020022",
  "III.A": "111111111111111",
  "III.B": "011111011111111",
  "III.C": "102020102010202",
  "III.D": "202020101010202",
  "III.E": "120220220121121",
  "III.F": "123212321232132",
  "III.G": "121212121212121",
  "III.H": "100100100101101",
  "III.I": "122020121122122",
  "IV.A": "011101101011011",
  "IV.B": "110110110110110",
  "IV.C": "110111111111010",
  "IV.D": "112331123311233",
  "IV.E": "111111111111101",
  "IV.F": "011011011011011",
  "IV.G": "112111111112112",
  "IV.H": "101110111011101",
  "IV.I": "111111111111111",
  "IV.J": "111111111111111",
  "IV.K": "122112111211122",
  "IV.L": "112112112112112",
  "IV.M": "111221112211122",
  "V.A": "111111111111111",
  "V.B": "122311223112231",
  "V.C": "111111111111111",
  "V.D": "111111111111111",
  "V.E": "123131231312313",
  "V.F": "111111111111111",
  "V.G": "111111111111111",
  "V.H": "111111111111111",
  "V.I": "112221122211222",
  "VI.A": "111211112111121",
  "VI.B": "111121111211112",
  "VI.C": "112221122211222",
  "All.A": "111111111101101",
  "All.B": "111111111111111",
  "All.C": "111011111111101",
  "All.D": "111111111111101",
  "All.E": "101010101010101"
};

function praxis5205TopicQuizItems(id) {
  const application = praxis5205ApplicationItems(id);
  const legacy = praxis5205LegacyTopicQuizItems(id).flatMap((item, index) => {
    const outcome = praxis5205LegacyOutcomes[id]?.[index];
    if (!outcome || outcome === "0") return [];
    return [{ ...item, outcome: id + "." + outcome, reviewKey: "topic:" + id + ":" + index }];
  });
  return [...application, ...legacy];
}

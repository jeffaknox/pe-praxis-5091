"use strict";

const readingInstructionSources = {
  foundations: ["What Works Clearinghouse guide to foundational reading skills in K–3", "https://ies.ed.gov/ncee/wwc/PracticeGuide/21"],
  comprehension: ["What Works Clearinghouse guide to reading comprehension in K–3", "https://ies.ed.gov/ncee/wwc/PracticeGuide/14"],
  interventions: ["What Works Clearinghouse guide to reading interventions in Grades 4–9", "https://ies.ed.gov/ncee/WWC/PracticeGuide/29"],
  writing: ["What Works Clearinghouse guide to effective elementary writing instruction", "https://ies.ed.gov/ncee/wwc/PracticeGuide/17"],
  multilingual: ["What Works Clearinghouse guide to academic content and literacy for English learners", "https://ies.ed.gov/ncee/wwc/PracticeGuide/19"]
};

function elementaryReadingDepth(exam, id, topicOffset = null) {
  const depth = elementaryReadingDepthLessons[exam][id];
  return `
    <section class="lesson subsection reading-depth" aria-labelledby="reading-depth-title">
      <h2 id="reading-depth-title">${html(depth.title)}</h2>
      ${depth.topics.map(([title, ...paragraphs], index) => `
        <section>
          <h3${topicOffset === null ? "" : ` id="elementary-topic-${topicOffset + index + 1}" tabindex="-1"`}>${html(title)}</h3>
          ${paragraphs.map(paragraph => `<p>${html(paragraph)}</p>`).join("")}
        </section>`).join("")}
      <section aria-labelledby="reading-evidence-title">
        <h3 id="reading-evidence-title">Use the Evidence to Choose a Next Step</h3>
        <div class="literacy-table-wrap" role="region" aria-label="Student evidence and instructional responses" tabindex="0">
          <table class="literacy-table">
            <thead><tr><th scope="col">Student evidence</th><th scope="col">What it suggests</th><th scope="col">What to do next</th></tr></thead>
            <tbody>
              ${depth.rows.map(([evidence, meaning, action]) => `<tr><th scope="row">${html(evidence)}</th><td>${html(meaning)}</td><td>${html(action)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="reading-depth-cases">
        <h3 id="reading-depth-cases">Classroom Cases</h3>
        ${depth.cases.map(([title, prompt, ...response]) => `
          <h4 class="reading-case-title">${html(title)}</h4>
          <p>${html(prompt)}</p>
          <details class="literacy-reveal">
            <summary>Review the reasoning</summary>
            ${response.map(paragraph => `<p>${html(paragraph)}</p>`).join("")}
          </details>`).join("")}
      </section>
      <ul class="refs subsection">
        ${depth.sources.map(key => {
          const [label, url] = readingInstructionSources[key];
          return `<li><a href="${url}">${html(label)}</a></li>`;
        }).join("")}
      </ul>
    </section>`;
}

const elementaryReadingDepthLessons = {
  "praxis-5205": {
    "emergent-literacy": {
      title: "Teach and Assess Emergent Literacy",
      topics: [
        ["Distinguish the Sound Unit and the Operation",
          "On an exam item, identify both what the child is working with and what the child does to it. Clapping the two parts of “rabbit” is syllable segmentation. Blending /m/ with /ăp/ is onset–rime blending. Blending /m/ /ă/ /p/ is phoneme blending. Changing “map” to “mop” by replacing the middle sound is medial phoneme substitution. Showing the written word adds the demand to interpret print.",
          "Choose a task that matches the missing step. A student who can tell that “cake” and “rake” rhyme may still need modeling to isolate the /k/ in “cake.” A student who can blend three phonemes may have more difficulty saying the sounds separately or deleting one. Sample each operation before assuming that success on one represents mastery of all of them."],
        ["Model a Short Sound Routine",
          "Start with familiar words and an easily heard sound. For blending, model /mmm/ /ă/ /p/ with little space between the sounds and no extra vowel after the consonants, then say “map.” Have learners blend with you, then try an unfamiliar example at the same level independently. Keep the pace conversational and wait for a response before giving the word.",
          "For segmentation, use counters only when they clarify the target. Push three counters for “shop,” one for /sh/, one for the vowel, and one for /p/. If the learner pushes two counters for “slip,” say it slowly and contrast “lip” with “slip.” When connecting the routine to print, replace each counter with a taught spelling. Record oral segmentation separately from letter selection."],
        ["Build Oral Language and Print Concepts Together",
          "In shared reading, model where the title and first printed word are, point across one line, and physically show the return to the next line. During discussion, ask students to point to a picture that shows a character’s action and then explain why it happened. The first response samples receptive understanding. The explanation adds expressive vocabulary and sentence production.",
          "If a multilingual learner explains the event in a home language or gestures correctly but has limited English vocabulary to describe it, maintain the reasoning goal. Provide visuals, an English model, and a chance to rehearse with a partner. Select familiar words for an oral sound probe so unfamiliar vocabulary does not interfere with the sound task."],
        ["Plan an Observation You Can Use Tomorrow",
          "Record the actual response, task, and prompt level. “Removed /s/ from ‘slip’ after a model” gives different evidence from “removed /s/ from ‘slip’ independently.” Use another brief set with the same sound structure to confirm what the student can do without support. If a screener flags a learner, collect focused evidence on the component before choosing the lesson."]
      ],
      rows: [
        ["Claps “picnic” correctly but cannot combine /p/ /ĭ/ /n/.", "Syllable segmentation is present. Phoneme blending needs a separate check.", "Model smooth blending with two or three sounds, then test fresh items orally."],
        ["Can name letters in order but cannot identify lowercase m in a mixed set.", "Alphabet sequence recall gives limited evidence about independent recognition.", "Contrast target letter forms and retrieve their names in varied positions and fonts."],
        ["Tracks print across a line, then starts the next line on the right.", "The difficulty is the return sweep rather than initial directionality.", "Model moving back to the left, then observe the same action on a new page."],
        ["Segmentation errors change depending on pronunciation.", "Vocabulary, dialect, or sound perception may affect the probe.", "Use familiar words with clear contrasts in the learner’s speech and collect multiple examples."]
      ],
      cases: [
        ["Nora’s Letter-Name Test",
          "Nora sings the alphabet and names A through F on a wall chart. When those same letters are shuffled, she names only A and B. Which result should guide instruction?",
          "Use the mixed recognition sample. Nora can participate in a familiar sequence, but that sample does not establish whether she recognizes forms independently. Teach a few contrasts at a time, have her identify both cases in varied positions, and use an out-of-order check without a model."],
        ["A Kindergarten Sound Probe",
          "When Leah hears “fish,” she says its first sound correctly. She can also hear the final sound in “bus.” When asked to say “slip” without /s/, she says “sip.” What should you model?",
          "She has evidence of isolation, but the deletion item shows she did not retain the /l/. Model removing the counter for /s/ while preserving /l/ /ĭ/ /p/, blend “lip,” then check comparable fresh words such as “sled” or “smile.” A later independent item explains more than immediately echoing the model."]
      ],
      sources: ["foundations", "multilingual"]
    },
    "phonics-decoding": {
      title: "Teach Word Reading and Diagnose Decoding Errors",
      topics: [
        ["Build a Sequence with Cumulative Review",
          "Start from correspondences learners already know and introduce one useful pattern at a time. For a group that reads simple CVC words, introduce final ck using back, pick, and neck. Mix those examples with previously taught words such as map and ship. The new feature is the spelling of /k/ after a short vowel, so avoid adding an untaught vowel pattern in the same first lesson.",
          "Plan four opportunities to apply the pattern: read fresh isolated words, build or spell them from dictation, read them in a short passage containing taught patterns, and revisit them on a later independent check. Read richer texts aloud to build knowledge and vocabulary alongside independent decodable reading."],
        ["Compare Graphemes, Blends, and Syllable Patterns",
          "In chin, ch represents one phoneme. In grin, g and r retain two sounds. A sound box holds one phoneme, so move one counter for /ch/ and two for /g/ and /r/. Contrast short-vowel closed words with matching final-e forms such as pin and pine. Compare vowel teams such as ai in rain and ay in day, and teach that a spelling like ea can represent different vowels in bead and bread.",
          "For multisyllabic reading, locate vowel spellings and look for pronounceable parts. In sunset, the two closed syllables retain short vowels. In robot, ro is open. In table, ble forms the final consonant-le syllable. In market, ar has an r-controlled sound. Syllable patterns help generate a first attempt; stress, schwa, and known vocabulary help readers adjust it."],
        ["Use Word Meaning and Spelling Structure",
          "Teach readers to look for bases and affixes that give them useful chunks. In unhelpful, reading un-, help, and -ful supports both pronunciation and meaning. In stopped, the past-tense suffix is pronounced /t/. Compare stop–stopped and hope–hoped to show that the spelling of a base can change when an ending is added. Use encoding as a second check because producing a spelling can be harder than recognizing it.",
          "For irregular spellings, identify what is expected and teach the unexpected part explicitly. Segment said orally, map /s/ and /d/ to the consonant letters, and explain that ai represents the vowel heard in this word. Ask the student to read said in a fresh sentence and spell it from memory. Revisit the word along with regular patterns."],
        ["Give Feedback That Improves the Next Read",
          "If a student reads “flat” as “fat,” direct attention to the whole starting blend. Say, “Point to f and l. Say both sounds and blend all the way through.” Give the student an immediate chance to reread the word and sentence. If several students read flat correctly in isolation but omit l in a passage, practice the pattern in connected text and collect a fresh sample there."]
      ],
      rows: [
        ["Reads “tap” for tape and “hop” for hope.", "The student appears to apply a closed-syllable vowel to final-e words.", "Contrast matched CVC and CVCe pairs and check both reading and dictation with fresh words."],
        ["Reads stand as “sand” and spells “stop” as sop.", "Both print tasks omit a consonant in a blend. The oral pattern is still unknown.", "First ask for oral segmentation. If all sounds are heard, map and blend the written consonants."],
        ["Reads rain but struggles with play and stay.", "One spelling of long a may be secure while another is unfamiliar.", "Teach ay and contrast its common word-final position with ai in examples."],
        ["Reads played as “play” in a passage.", "The learner may overlook the suffix while reading in context.", "Compare base and inflected forms, read sentences that require the ending, and check new examples."]
      ],
      cases: [
        ["A Word List and a Spelling List Tell Different Stories",
          "Drew reads bite, time, and ride correctly. In dictation he writes tim for “time” and rid for “ride.” His other consonants are accurate. What would you do next?",
          "Target retrieval of the final-e spelling. Use a word chain such as rip–ripe and dim–dime, then have him spell fresh long-i words with the taught pattern. Check the full spelling when models are removed and compare performance with decoding to see whether his encoding catches up."],
        ["Choosing Between Syllable and Morpheme Instruction",
          "A fourth grader reads help, helpful, and unkind correctly, but hesitates on unhelpful and uses only the first two letters to guess. What is a useful first routine?",
          "Point out the three familiar meaningful chunks, read each one, blend them, and connect their meaning. Then try a fresh word with a familiar base and affixes. This routine leverages the accurate component reading already documented instead of restarting single-letter instruction."]
      ],
      sources: ["foundations", "interventions"]
    },
    "vocabulary-fluency": {
      title: "Move from Word Knowledge to Fluent Reading",
      topics: [
        ["Choose Words for a Reason",
          "Choose a small set of words based on their importance to a text and usefulness elsewhere. For a text about erosion, sediment is essential to the science concept, while accumulate can transfer across subjects. A place name that occurs once may need a short explanation instead of extended study. Check whether students know a word receptively, can explain it, and can use it in a new context.",
          "For accumulate, say “to gather or build up little by little,” show sediment collecting after successive rains, contrast it with a single object dropped all at once, then ask students to explain how leaves might accumulate on a sidewalk. Revisit the word in speaking and writing rather than scoring only recall of the wording of a definition."],
        ["Combine Word Parts, Context, and Verification",
          "When students encounter reconstruct, identify re- and construct, propose “build again,” and test the meaning against the sentence. Sometimes the sentence provides a definition or example; sometimes it adds little. Teach readers to check a glossary, dictionary, or reliable reference when clues are insufficient. Compare meanings of current in electricity and geography to show that accurate pronunciation alone cannot resolve every word’s meaning.",
          "Help students develop precision with a semantic gradient. Place displeased, annoyed, and furious on a continuum and ask which fits when a character quietly says that a plan should change. Require a reason from the text. To support multilingual learners, pair words with images or examples, invite accurate cognate connections where useful, and provide oral rehearsal before independent explanation."],
        ["Read the Fluency Record Carefully",
          "Record accuracy, rate, and prosody using comparable passages and scoring procedures. If a student attempts 120 words in one minute and makes six errors, the sample contains 114 words correct per minute and 95% accuracy. A second student can have the same words-correct rate with a different error pattern or phrasing. Listen for skipped endings, guessed words, pauses within phrases, and whether expression matches punctuation and meaning.",
          "Separate an automaticity need from a word-analysis need. Accurate but effortful recognition of familiar words can call for short cumulative word practice and purposeful rereading. Repeated vowel-team errors call for instruction in those spellings first. For accurate but choppy reading, model phrasing and pause points, practice a sentence with phrase marks, and remove the marks on a fresh passage."],
        ["Use Rereading for a Specific Purpose",
          "Give one goal for each reread, such as preserving the ending of words or grouping the words in a meaningful clause. Model, have students echo or partner-read, give specific feedback, and ask a meaning question. To check independent growth, sample a new passage at comparable difficulty rather than reporting speed on a memorized text as general fluency."]
      ],
      rows: [
        ["Reads accurately but pauses between most words.", "Phrasing or automatic access may be limiting fluent reading.", "Model phrase boundaries and listen to a comparable new passage after guided rereading."],
        ["Reads quickly and substitutes several words with similar first letters.", "Rate obscures inaccuracies in whole-word reading.", "Identify the missed patterns, prompt full word analysis, and reread for sense."],
        ["Defines abundant but uses it for a single remaining object.", "Definition recall has not transferred to choosing an example.", "Sort examples and nonexamples and have the learner explain a new example aloud."],
        ["Reads a new word correctly but cannot explain its role in a sentence.", "Word recognition is present in this sample, but meaning is uncertain.", "Teach the concept with an example, then ask the learner to use the word in a new relevant context."]
      ],
      cases: [
        ["Equal Rate, Different Teaching",
          "Lin attempts 112 words and reads 108 correctly, hesitating near phrase boundaries. Max attempts 124 and reads 108 correctly, substituting words with common prefixes. Both take one minute. Which instruction should each receive?",
          "Both have 108 words correct per minute, but Lin’s accuracy is about 96% and Max’s about 87%. Confirm the errors with another sample. Practice phrasing with Lin and teach the word-analysis patterns behind Max’s errors. Report the common rate separately from the reasons for instruction."],
        ["Checking Vocabulary in a New Situation",
          "After a book about a storm, students repeat that fragile means easily broken. One child says a metal bench is fragile because it is outdoors. How would you respond?",
          "Contrast the bench with a thin glass ornament and ask what is likely to happen if each is dropped or bumped. Then ask the student to describe something fragile from another setting and justify the word. The new explanation checks application rather than verbatim recall."]
      ],
      sources: ["foundations", "interventions", "multilingual"]
    },
    comprehension: {
      title: "Teach Readers to Build and Defend Meaning",
      topics: [
        ["Locate the Comprehension Barrier",
          "Compare word reading and language comprehension demands. A student who explains a science passage after listening but struggles to read a comparable one independently may have a word-reading barrier. If the student reads accurately and struggles under both conditions, check knowledge, vocabulary, syntax, and reasoning individually. Use comparable passages and questions so the comparison is interpretable.",
          "Read aloud, “Although the pond looked still, water moved through a narrow channel below its surface.” Ask what looked still, what actually moved, and what although signals. A student may know every word and yet reverse the relationship between the clauses. Teach the contrast explicitly and try another sentence with the same structure."],
        ["Model a Thought Process, Then Fade the Support",
          "State the reading purpose, demonstrate a specific strategy in a brief think-aloud, guide students through another part, then check whether they use the strategy on their own. Think aloud when a pronoun is unclear: reread the two sentences, test plausible referents, and verify which produces sensible meaning. A graphic organizer or annotation is useful when it helps readers track that thinking.",
          "Before a text about drought, briefly establish how rainfall affects water storage and preteach words essential to the explanation. During reading, record causes and effects from the text. After reading, have students explain the chain and point to support for an arrow. An accessible introduction prepares students to reason, while the independent check should preserve the need to reason from text."],
        ["Read for Genre, Structure, and Evidence",
          "For literature, use goals, choices, and consequences to infer motive or theme. When a narrator calls a character careless, ask which actions support or complicate that claim. In drama, stage directions may qualify confident dialogue. In poetry, discuss how the image of a river carrying “silver threads” helps shape the mood. Point readers toward what the feature contributes to meaning.",
          "For informational text, choose an organizer that preserves the relationship the author presents. A cause chain differs from a sequence of events; a comparison chart needs shared criteria. Check headings, captions, and diagrams for information missing from the prose. For two sources making competing claims, compare dating, definitions, evidence, and purpose before asking which conclusion each source supports."],
        ["Assess the Type of Thinking You Taught",
          "An explicit question asks for information stated directly. An inferential question asks students to connect evidence and a plausible interpretation. An evaluative question asks them to judge relevance, accuracy, or sufficiency and explain the basis. Set criteria accordingly. A fluent oral retell can show recall, but a claim about inference needs an explanation supported by a detail."]
      ],
      rows: [
        ["Strong listening retell, frequent decoding errors, and weak independent retell.", "Word reading may be restricting access to meaning.", "Probe the missed patterns separately while continuing rich listening comprehension work."],
        ["Lists facts about a drought but cannot connect the causes and effects.", "The student retrieves details without organizing the causal relationship.", "Model and label a causal chain, then try one with a new text."],
        ["Offers a reasonable motive but cites a statement unrelated to the action.", "The inference needs more relevant support.", "Ask which detail best supports the motive and why competing evidence is weaker."],
        ["Cites a website’s headline as proof of its claim.", "The student may treat a claim as its own evidence.", "Have the reader locate the underlying evidence and corroborate it with a relevant independent source."]
      ],
      cases: [
        ["Two Answers to the Same Story",
          "Original excerpt. “Eden tucked the invitation beneath her notebook. When Jo asked about Friday, Eden changed the subject. That afternoon Eden checked twice to see if the invitation was still there.” A student says Eden lost the invitation. Another says she might be nervous about discussing it. How would you teach this moment?",
          "Return students to the words tucked, changed the subject, and checked twice. The passage shows Eden intentionally putting the invitation somewhere and checking on it, so losing it is weakly supported. Nervousness is plausible but not certain. Ask students to explain the link between one action and their inference, and keep alternative motives open if they can cite evidence."],
        ["A Graph Qualifies the Prose",
          "An article claims that after-school attendance increased because a garden opened. Its graph shows the first increase occurred a month before opening, after a new bus route started. What should an independent response contain?",
          "It should integrate the timing in the graph with the claim in the prose. The earlier increase limits an explanation attributing the entire change to the garden. The bus route is a plausible alternative, but the evidence does not by itself establish its effect. Look for a qualified judgment and support from both sources."]
      ],
      sources: ["comprehension", "interventions", "multilingual"]
    },
    writing: {
      title: "Teach and Assess the Decisions Writers Make",
      topics: [
        ["Model the Work of Composing",
          "Make planning, drafting, revising, and editing visible. In a short model, generate ideas, choose a purpose, and arrange them for a reader. Draft one section aloud and show what to do when a reason contradicts the plan. Writers return to earlier decisions as the piece changes. Give students a chance to plan and draft independently rather than supplying a template with every idea filled in.",
          "Separate revision of meaning from editing of conventions. A paragraph may use perfect punctuation while leaving the reader unsure why its support is relevant. Model adding a bridge between evidence and a claim. Edit sentence boundaries and spelling after the passage conveys the intended meaning. Students can alternate between these processes when clarity requires it."],
        ["Choose Models by Genre and Audience",
          "A narrative develops events and perspective; teach students to show how a character responds to a problem. An informational explanation organizes facts and clarifies relationships; use a mentor text that shows how a diagram, cause chain, or sequence contributes to the explanation. For an opinion or argument, model a claim, reasons, relevant support, and an explanation connecting each reason to the intended audience.",
          "For a school garden proposal, a writer might state the claim and cite a count of pollinators at a site with native flowers. The next sentence explains why attracting pollinators matters to the garden. Copying the observation gives evidence, but supplying its relevance makes it part of an argument."],
        ["Connect Transcription and Composition",
          "An organized oral explanation coupled with a short handwritten answer may indicate a transcription demand. Compare oral rehearsal, a brief independent draft, and separate evidence about handwriting, keyboarding, and spelling. Keep teaching meaning while giving brief, explicit practice to improve transcription. Use a support such as speech-to-text only when it preserves the target being assessed.",
          "Teach spelling and conventions inside meaningful work. Have students read and spell hop–hopped and hope–hoped to compare how suffixing affects the written form. Teach clause boundaries using examples from drafts. For “The soil was wet, the roots grew,” model dividing the clauses or joining them with an appropriate conjunction, then have students apply the choice in a different sentence."],
        ["Turn Rubric Scores into One Useful Priority",
          "Use separate criteria for development, organization, evidence, and conventions when those distinctions matter. Compare drafts written under similar conditions. For a student with strong organization but weak elaboration, give feedback such as, “After your second reason, explain what this example shows.” Have students act on a peer comment and explain their decision using a version history or a brief revision note."]
      ],
      rows: [
        ["Draft has a claim and two facts but no explanation of their relevance.", "The gap is reasoning and elaboration.", "Model a link from one fact to the claim, then have the student explain the second."],
        ["Detailed oral story; two handwritten sentences with laborious letter formation.", "Transcription demands may limit written production.", "Probe handwriting and spelling separately and support drafting without losing the composition goal."],
        ["A clear narrative repeatedly joins independent clauses with commas.", "Sentence boundaries are a specific editing need.", "Teach ways to join or separate clauses, then check a fresh draft."],
        ["The student paraphrases each source separately in a cross-text task.", "Summaries are present, but synthesis is missing.", "Organize notes by a shared question and require a comparison or combined conclusion."]
      ],
      cases: [
        ["Which Feedback Matches the Goal?",
          "Fifth-grade target. Explain how evidence supports a claim. A student writes, “We should add recess equipment. A survey showed 27 students liked soccer. The basketballs are locked in a closet.” Spelling is accurate. What does your feedback address?",
          "Ask which detail supports a specific equipment decision and what the second detail contributes. Model connecting one fact to feasible access, then have the student refine the claim or add a sentence that explains the evidence. Score the revised reasoning against the criterion instead of counting sentences."],
        ["Narrative Revision or Editing?",
          "A story begins with Hana refusing to join the group and ends with her organizing the game. The draft gives no reason for the change, and three quotations lack commas. Which revision comes first?",
          "Develop the event or observation that changed Hana’s choice. Model adding a short scene or a line of dialogue that explains the shift, then ask a peer whether the ending makes sense. After that revision, teach and check quotation punctuation in the current draft."]
      ],
      sources: ["writing", "multilingual"]
    },
    "assessment-instruction": {
      title: "Write Evidence-Based Instructional Decisions",
      topics: [
        ["Start with the Decision the Evidence Must Support",
          "Use screening to estimate risk, a diagnostic probe to locate the skill barrier, and comparable tasks across time to monitor growth. An exit response is formative when it causes a teaching adjustment. A unit assessment is summative when it documents attainment. An observation can serve more than one purpose depending on how it is collected and used.",
          "If a screener shows low reading accuracy, look at the exact substitutions and compare word reading with spelling and oral tasks. If students can recite a vocabulary meaning but misuse it in a new context, a new application is a better check than asking for the definition again. Name the construct before selecting an assessment that adds information."],
        ["Describe the Instruction, Not Just the Program Name",
          "A complete response states what the teacher models, what students do, and why that action fits the evidence. “Use phonics” is too broad for a student who repeatedly omits the final consonant in a blend. Model mapping each speech sound to a separate letter, practice reading and spelling with supported examples, then check transfer with different words containing taught patterns.",
          "Use groups when evidence identifies a shared need and revise them when the need changes. For an advanced learner who already supports one inference, ask for comparison of two plausible interpretations and the evidence for each. For an English learner, provide oral rehearsal or visual context for a supported discussion while preserving the required inference and evidence."],
        ["Plan Comparable Follow-Up and Appropriate Access",
          "Define observable evidence of improvement before the intervention. For example, record whether the learner independently reads both consonants on new words with final blends and again in a short passage. Compare tasks under similar conditions. If a classroom assessment measures word decoding, reading the target words aloud changes the assessed demand. If it measures comparing authors’ arguments, accessible audio may preserve the target when permitted.",
          "Use a response mode that preserves the goal. Clarifying directions with an unscored example removes confusion about the procedure. Replacing an inference question with a literal one changes the target. Approved recording, digital notes, or a private rubric can help track patterns; the tool should capture evidence of the skill rather than merely the time spent on a task."],
        ["Draft to the Prompt and Check Every Part",
          "Underline each requested action and count required examples. Write evidence, decision, and rationale as linked sentences. If the prompt asks for two differentiated strategies, explain who receives each, what they do, and why it matches their need. Check that assertions point to actual evidence in the scenario and that proposed adjustments preserve the intended skill."]
      ],
      rows: [
        ["Same low passage score, one reader misses decoding patterns and another reads accurately but misunderstands clauses.", "Similar totals conceal different skill needs.", "Probe each demand, group by targeted instruction, and reassess with measures of the specific skill."],
        ["Learner separates phonemes orally but leaves out the vowel in spelling.", "The difficulty may be selecting a written vowel rather than hearing it.", "Compare a few oral items and spelling samples, then map the vowel explicitly and check new words."],
        ["An intervention group improves only on the list used for practice.", "Rehearsal success is visible, but transfer is unverified.", "Use a comparable fresh list and a short text before deciding whether to move on."],
        ["A student reasons accurately in discussion but has difficulty writing the explanation.", "The response mode may be obscuring reasoning.", "Keep the reasoning target and consider a supported mode; check writing separately if writing is also an objective."]
      ],
      cases: [
        ["A Partial Answer and a Stronger Answer",
          "Prompt. A student reads target words accurately in isolation but guesses in a connected passage. Identify one need and explain a teaching routine and follow-up. A candidate writes, “The child needs fluency. I would practice reading and check again.” What would add the missing substance?",
          "Name the print behavior in connected text and verify it before treating rate as the primary need. Model looking at the full spelling and blending, then rereading the sentence for meaning. Practice in an accessible passage and independently check accurate reading of comparable target words in a different passage. Each sentence connects the evidence to an actionable choice."],
        ["Two Learners, One Inference Goal",
          "A child cites strong evidence after hearing a story but struggles to decode it. Another child decodes readily but cannot explain why one detail supports an inference. How would you respond in the same lesson?",
          "Provide permitted audio or read-aloud support for access to the first student while assessing independent inference and prescribing separate decoding instruction. For the second student, model connecting a detail to an inference and guide a new example. Both should demonstrate a plausible inference and explain the relevance of evidence."]
      ],
      sources: ["foundations", "interventions", "multilingual"]
    }
  },
  "nes-890": {
    foundations: {
      title: "Trace the Path from Spoken Language to Word Recognition",
      topics: [
        ["0001 · Track Three Related Kinds of Evidence",
          "Oral language gives readers vocabulary and sentence structures for making meaning. Phonological awareness lets students attend to sound units such as rhymes, syllables, onsets, and rimes. Phonemic awareness concerns the individual sounds within those units. The alphabetic principle links speech sounds to print. A child who says the sounds in “chat” is doing an oral task; selecting ch, a, and t shows application of sound–spelling knowledge.",
          "Use an interactive read-aloud to build the meaning of an unfamiliar word and model a complete explanation. Use a separate oral prompt for a sound skill and a shared-reading observation for print tracking. If a student points to words one at a time but fails to return to the left after the line ends, teach the return sweep while recognizing what the student already shows."],
        ["0002 · Teach the Pattern in Reading and Spelling",
          "Choose a progression based on the group’s current correspondences. For learners who read short-vowel words, contrast shed and sled: sh is one phoneme, whereas s and l are two. Say the word, segment it into counters, map each sound with letters, and blend. Dictate a new example and let the student read it back. Add a brief text containing the pattern and mostly familiar spellings so the student can apply it while following meaning.",
          "For an irregular high-frequency word such as were, say it in context, teach the unexpected part, and map what can be related to known sound–spelling information. For a regular high-frequency word such as went, apply the complete taught pattern. High frequency tells you how often a word occurs. The spelling determines whether an explicit irregular part needs extra attention."],
        ["0003 · Combine Syllable, Morpheme, and Orthographic Knowledge",
          "Teach learners to inspect vowel patterns, consider meaningful word parts, pronounce syllable-sized units, and blend the complete word. In refreshing, the learner can recognize re-, fresh, and -ing. In basket, familiar closed syllables support the first attempt. In about, an unstressed syllable often contains schwa. Confirm the resulting pronunciation and meaning; use a reference when an unfamiliar word cannot be verified through known vocabulary.",
          "Students may use visual clues such as a logo before they consistently attend to written correspondences. With instruction, they may use a first sound, then represent and blend all the sounds, and later recognize recurring chunks rapidly. These are patterns of word-reading behavior, not fixed age labels. Look at how the student reads unfamiliar items to see whether recognition comes from applying the code or remembering the exact example."],
        ["0004 · Separate Accuracy, Rate, Phrasing, and Self-Correction",
          "Record what happened rather than judging fluency by speed alone. If a student attempts 94 words in one minute with eight errors, note 86 words correct per minute and inspect the errors. Record repetitions, hesitations, or self-corrections separately as useful observations. Follow the scoring directions for the specific assessment when deciding which behaviors count as errors.",
          "A student who guesses at unfamiliar multisyllabic words benefits from accurate word analysis. A student who reads accurately but stops after every word may need phrased modeling and supported rereading. Use a comparable new passage and a meaning check to judge whether the change extends beyond the practiced sample."]
      ],
      rows: [
        ["Blends /m/ and /ăp/ but cannot separately say /m/, /ă/, /p/.", "Onset–rime blending is stronger than individual phoneme segmentation.", "Model one counter per sound with short familiar words and check orally."],
        ["Writes “sk” for sick while naming all three phonemes aloud.", "The learner may need help spelling or retrieving the medial vowel and selecting -ck.", "Probe vowel spelling and final /k/ patterns separately, then teach the confirmed correspondence."],
        ["Decodes readable but reads unreadable as “unreal.”", "The learner may be stopping after an initial recognition cue instead of processing all parts.", "Mark and read un-, read, and -able, then apply that routine to a fresh word."],
        ["Reads a practiced passage expressively but reads a comparable passage word by word.", "Success during rehearsal may not have generalized.", "Teach phrasing with a new text and assess another unfamiliar sample."]
      ],
      cases: [
        ["An Oral Task and a Printed Task",
          "Anika can say each sound in “stack” and distinguish “stack” from “sack” orally. In a word list she reads stack as “sack” and spells “step” as sep. Where do you begin?",
          "Use the accurate oral contrast as a strength and check a few more print items to confirm the blend pattern. Map s and t in separate boxes, build “step” and a counterpart without the t, and have her read and spell fresh comparable examples. Recheck both initial consonants in connected text."],
        ["An Accurate Word List, a Choppy Passage",
          "Luis reads the target words on a fresh list accurately. In a short passage he reads almost every word correctly but pauses within meaningful phrases and loses track of which character spoke. What should the teacher do?",
          "Model phrase boundaries around dialogue and tag words. Have Luis echo the phrasing, then use temporary phrase marks and reread with attention to who is speaking. Remove the marks on a comparable passage and ask for a quick explanation. The target is coordination of phrasing and meaning rather than a faster isolated word list."]
      ],
      sources: ["foundations", "interventions", "multilingual"]
    },
    comprehension: {
      title: "Teach Language, Text Structure, and Evidence-Based Comprehension",
      topics: [
        ["0005 · Teach Meaning and Academic Language in Context",
          "Select words that unlock the text or recur across subjects. For a lesson on wetlands, habitat may be essential and maintain may be useful well beyond the unit. Teach each through a student-friendly explanation, examples, and meaningful use. To check whether students own the meaning, have them explain how two species can occupy different habitats in a setting they have not already discussed.",
          "Academic language includes more than vocabulary. Teach the relationships signals such as although, therefore, and unless communicate. Unpack “Unless the road dries, trucks cannot cross” by comparing the wet-road and dry-road conditions. Teach how to resolve a pronoun by substituting plausible referents and checking the surrounding sentences."],
        ["0005 · Support Independent Word Learning",
          "Show how word parts help a reader form a provisional meaning, then check that meaning against context. In predictable, the base predict and the suffix -able point to something that can be anticipated. Related words may differ in grammatical role, so ask students to use both predict and predictable in complete sentences. If a context gives only a broad clue, consult a glossary or dictionary rather than acting as though every clue is sufficient.",
          "Provide opportunities for a multilingual learner to rehearse an explanation in a partner conversation, use a meaningful cognate when available, and apply a sentence frame if it helps make a relationship explicit. Keep the reasoning criterion. A student who uses the frame must still choose relevant evidence and explain its connection."],
        ["0006 · Read Literary Texts at More Than One Level",
          "Teach readers to retrieve important details and then use them to infer character traits, motives, themes, and the effects of figurative language. In a narrative, who tells the story determines what readers can know. In drama, stage directions convey actions and tone. In poetry, word choice, sound, and comparison can contribute to feeling or meaning. Ask students what the feature changes about their interpretation.",
          "Practice comprehension monitoring with a think-aloud. If a character first seems angry but later leaves a thoughtful note, revisit both details and consider whether the original interpretation needs adjusting. Require readers to cite what changed their minds so the monitoring strategy becomes observable."],
        ["0007 · Organize and Evaluate Informational Text",
          "Teach text structure through the relationships an author develops. Use sequencing for an experiment’s steps, comparison for two results, and a causal chain for how one variable affects another. Read captions, tables, maps, and headings together with the prose. Sketch how the components add or qualify information before summarizing.",
          "To evaluate a claim, ask what kind of evidence the author provides, how relevant it is, and how far it supports a conclusion. A quote can establish one person’s experience. A summary of results from multiple comparable observations can support a wider claim, within its limits. If two sources disagree, compare dates, meanings, and evidence before choosing or qualifying an interpretation."]
      ],
      rows: [
        ["Understands “evaporate” during a definition exercise but misuses it in a weather explanation.", "Meaning is not yet flexible across contexts.", "Compare relevant examples and ask for a new explanation that uses the word accurately."],
        ["Reads both clauses correctly but reverses the conditions in an unless sentence.", "Academic syntax is interfering with interpretation.", "Contrast the conditions orally, paraphrase, and independently interpret a new sentence."],
        ["Describes what a character did but cannot explain the motive.", "Literal recall is stronger than inference.", "Model a claim about motive, attach a relevant action, and ask the student to justify a fresh inference."],
        ["Summarizes two texts separately without comparing their evidence.", "Cross-text synthesis and evaluation need practice.", "Organize both texts around a common claim and write a qualified comparison."]
      ],
      cases: [
        ["A Literary Inference with Competing Evidence",
          "Original excerpt. “I didn’t care about the concert,” Ava said, folding the program into her pocket. Later she asked her brother to describe his favorite song and listened without interrupting. A learner says Ava disliked music because she skipped the concert. What is an evidence-based response?",
          "Invite the learner to compare the spoken claim with the actions of keeping the program and asking about the music. Those details support curiosity or a desire to be included. They are insufficient to establish a single motive. A sound inference acknowledges the contradiction and cites an action that supports the interpretation."],
        ["An Informational Claim with a Text Feature",
          "The text says a protected beach supported more nests this year. A table shows total nests rose from 16 to 21, but nests also rose from 14 to 19 at a nearby beach without the new protection. What can a reader conclude?",
          "The protected beach had more nests than it did last year. The similar increase nearby makes a stronger claim that protection alone caused the increase uncertain. Have the student state the supported finding, cite both comparisons, and identify a kind of additional evidence that would strengthen a causal explanation."]
      ],
      sources: ["comprehension", "interventions", "multilingual"]
    },
    assessment: {
      title: "Turn Reading Assessment into Instruction",
      topics: [
        ["0008 · Choose a Measure That Answers the Question",
          "Use a screener to estimate risk for a broad group, a diagnostic task to isolate a need, and comparable brief measures to monitor progress. A formative assessment adjusts ongoing teaching; a summative assessment reports attainment after instruction. Formal measures use specified procedures and scoring rules. Informal evidence can include running observations, oral responses, or writing samples. Either can inform a decision if it actually measures the target.",
          "Before collecting evidence, ask what you would do with contrasting results. If a student reads short-vowel words accurately but struggles with vowel teams, teach the pattern that errors show. If the student reads unfamiliar words accurately and cannot explain who or what a pronoun refers to, a decoding drill would not sample the most likely need. Probe the sentence and its relevant referents instead."],
        ["0008 · Read Raw Scores and Patterns Together",
          "Separate a standard comparison from a skill criterion. A percentile compares the performance with a reference group. A criterion such as correctly reading eight of ten new words with taught vowel teams states what a student can do under the given conditions. Neither comparison replaces reviewing the errors. Two equal totals can reflect different combinations of accuracy, speed, and understanding.",
          "Use parallel progress probes, consistent directions, and a record of prompts. Compare the same task demand over time. If early checks were independent and later checks included reminders, qualify any claim about growth. Triangulate a passage, a targeted word list, and spelling when results do not line up. Preserve standards for administration when you interpret a standardized score."],
        ["0009 · Match Instructional Setting to the Need",
          "Teach essential grade-level knowledge and skills during core instruction. Use targeted small-group work when several students share a skill need. Add intensity through frequency, time, response opportunities, group size, or more explicit feedback based on data. A tiered system uses evidence to adjust the level of support. Before intensifying an intervention, verify that it occurred as planned and that the learner had meaningful access to it.",
          "Choose texts for different purposes. A decodable passage can help a learner transfer newly taught spellings. A rich interactive read-aloud can build academic language beyond independent word-reading ability. Text complexity includes qualitative features such as syntax and structure, quantitative indicators, and the demands placed on a particular reader for a particular task."],
        ["0009 · Plan Differentiation Without Losing the Target",
          "A multilingual learner who understands the idea may benefit from a picture, preview of technical vocabulary, or a chance to rehearse a response. A learner with strong knowledge may need harder evidence to compare, not a larger pile of the same task. In a lesson on identifying causes, keep the requirement to identify and support a cause. Change how students access language or represent their answer as appropriate.",
          "Set a short decision rule for your classroom example. If students can read taught words in isolation but miss them in text, add connected reading practice. If independent accuracy improves but phrasing still interferes with meaning, change the next goal to fluency and check from a fresh passage. Use new evidence to regroup rather than treating a screening label as a permanent placement."]
      ],
      rows: [
        ["Three high scores were obtained on the lesson’s practiced word list.", "The sample measures success on rehearsed items.", "Check transfer on a parallel set with unfamiliar words containing the same patterns."],
        ["Oral assessment with a different accent produces one unexpected response.", "The response could reflect pronunciation rather than a reading error.", "Use several familiar, comparable items and distinguish dialect-consistent pronunciation from misreading."],
        ["A student moved from six to eight correct items out of ten after a new teacher began giving verbal reminders.", "Task conditions changed, so the growth inference is uncertain.", "Collect comparable independent scores and describe prompted performance separately."],
        ["A growing reader identifies facts but struggles with evidence-based inference in harder texts.", "The next need is reasoning with less familiar content.", "Model a claim-and-evidence link, scaffold vocabulary, then collect a fresh independent response."]
      ],
      cases: [
        ["One Screen, Two Follow-Up Plans",
          "Marta and Dean receive the same low screening score. Marta uses good phrasing on easy text but substitutes words with unfamiliar vowel spellings. Dean reads the words correctly but cannot link cause and effect even when a passage is read aloud. What short check follows for each?",
          "Probe Marta’s vowel patterns using unfamiliar examples in reading and spelling, then decide where to reteach. Use a brief oral and printed cause-and-effect task for Dean, with questions about vocabulary and the link between events. The same screening total calls for two different follow-ups."],
        ["Has the Intervention Failed?",
          "A group shows little progress after four weeks. Records show the intervention occurred only six times and three sessions were spent on unrelated activities. What should the team do with these results?",
          "Treat the current trend as evidence of what happened under limited implementation. Restore the planned routine, verify student access, and collect comparable progress samples while continuing needed support. Revisit intensity or design once the team knows which features students received and how they responded."]
      ],
      sources: ["foundations", "interventions", "multilingual"]
    },
    "open-response": {
      title: "Build a Pearson Open Response from the Exhibit",
      topics: [
        ["Read the Exhibit in Two Passes",
          "First mark what the learner did accurately. Then mark repeated errors or reasoning gaps. Avoid using the total score to label a need until you have reviewed the actual items. In an oral reading record, group the substitutions and omissions by feature. In a comprehension exhibit, distinguish recall of facts from evaluation of the author’s claim, and notice whether a detail is accurate but irrelevant.",
          "The response should support one defensible strength and one significant need with the evidence the prompt supplies. State an observation before interpreting it. For example, “She read stopped as ‘stop’ and jumped as ‘jump’” identifies a pattern. “She ignored all endings” is broader than the evidence when she read other endings accurately."],
        ["0010 · Connect the Foundational Error to a Mechanism",
          "If a learner reads endings accurately in isolation but omits them in connected text, confirm that the need is applying the pattern under passage demands. Design practice that moves from a base-and-suffix contrast, to spelling, to accurate use in a short sentence. Explain why each step draws attention to the relevant printed unit and gives the learner another chance to apply it.",
          "If the need is prosody, point to specific pauses or misplaced emphasis. Describe a model that makes a phrase meaningful, guided rereading with temporary marks, and a new sample. A phonics intervention would make sense if the exhibit instead showed repeated decoding substitutions. A strong response connects the choice of routine to the evidence rather than proposing the same solution for every oral reading record."],
        ["0011 · Tie the Strategy to the Comprehension Need",
          "A learner may retell events but infer a motive from weak evidence, or identify facts but accept an unsupported causal claim. State that precise gap. Describe how a teacher will model the missing move, such as connecting one character action to an inference or comparing alternative causes against a data table. Explain how the learner will practice with new evidence.",
          "If the exhibit points to vocabulary or syntax, use an example from the learner’s answer. A student who accurately describes both events but reverses an although relationship may need a contrastive sentence routine. Requiring a longer retell without modeling that relationship would give little support for the actual gap."],
        ["Draft 150–300 Words and Self-Score the Reasoning",
          "Plan a first paragraph that identifies the strength and need with specific evidence. Use a second paragraph to describe the instructional action and explain why it fits. If the prompt calls for more than one detail, address each one explicitly. A closing sentence can name how you would check progress when that helps explain the proposed routine.",
          "Review the four criteria together. Purpose asks whether the response does all the work requested. Subject knowledge asks whether the interpretation and teaching move are accurate. Support asks whether the examples are relevant and specific. Rationale asks whether the response explains why the instruction addresses this learner’s evidence. A fully supported response makes the connection clear without relying on terminology alone."]
      ],
      rows: [
        ["Draft says the student is weak at fluency but gives no specific reading behavior.", "The claim is too broad to evaluate.", "Cite an error, rate observation, or phrasing pattern and name which component it supports."],
        ["Draft cites two correct details but only one addresses the stated need.", "Evidence is present but partly irrelevant.", "Replace the unrelated detail with a second example of the observed pattern."],
        ["Draft recommends graphic organizers without showing what goes in them.", "The instructional description lacks an observable procedure.", "Name the columns or relationships, model filling one with evidence, and show what students complete independently."],
        ["Draft names an appropriate routine but stops before saying why it works.", "The rationale is missing.", "Explain which action in the routine directly addresses the need and what change would show progress."]
      ],
      cases: [
        ["Audit a Foundational-Skills Draft",
          "A sample says, “Andre needs phonics because he reads slow. I would use repeated reading.” The exhibit shows he reads unfamiliar CVC words accurately, reads coin as “con” and join as “jon,” and pauses before other words containing oi. How should the response change?",
          "Begin with accurate CVC decoding as a specific strength. Cite coin and join to identify the oi correspondence as a target. Model the diphthong, map it to oi, then practice reading and spelling fresh examples. Use meaningful rereading after accuracy is addressed and check a new passage. The rationale is that accurate recognition of the spelling removes a documented source of hesitation."],
        ["Strengthen a Comprehension Rationale",
          "A draft says, “Maya should use a Venn diagram because she needs to compare.” Her answers accurately describe each plant but omit the different environments in which they thrive. What would make the recommendation stronger?",
          "Explain that she already retrieves details from each source. Set common criteria such as water, light, and soil, model placing one source detail against the same feature in the other source, and have her write a comparative sentence supported by both. The organizer helps because using common criteria makes the contrast visible and gives her a procedure she can repeat on a fresh pair."]
      ],
      sources: ["foundations", "comprehension", "interventions"]
    }
  },
  shared: {
    phonics: {
      title: "Practice Moving From Oral Sounds to Independent Reading",
      topics: [
        ["Listen, Map, Blend, and Spell",
          "Begin without print by saying a familiar word. For “brush,” move a counter for each sound: /b/, /r/, the vowel, and /sh/. Map b, r, u, and sh to those four positions, then point and blend. Have students read a new word with the same digraph and spell another from dictation. Ask them to say each sound and read the result back rather than guessing from the first letter.",
          "Choose examples that vary only the feature you are teaching. Compare rip and ship when teaching the difference between a single consonant spelling and sh in otherwise simple words. Compare sip and slip when the target is hearing and printing two adjacent consonants. Use known vowel spellings so a separate pattern does not interfere with the observation."],
        ["Diagnose Before You Correct",
          "An incorrect response can reflect different demands. If a child omits /l/ while orally segmenting “slip,” start with hearing and retaining both initial sounds. If the child says all four phonemes but reads slip as “sip,” address the written blend and prompt attention to both letters. If the child reads it accurately and spells it as sip, practice mapping and retrieving both letters in dictation.",
          "Separate guided performance from independent transfer. A student blending along with your voice is practicing successfully, but this is different from reading the next word unprompted. Record the result under each condition and make the next task accessible enough that its evidence reflects the target rather than unfamiliar patterns."],
        ["Keep Decoding and Meaning Connected",
          "Teach students to look at the entire spelling to decide what word is on the page. After decoding, have them reread the sentence and explain whether the word fits the meaning. For a group that has learned sh and a few short vowels, an example could be “I wish Sam had a red hat,” if the other words and patterns are familiar to the group.",
          "Keep rich read-alouds alongside decodable practice. Decodable text gives learners an opportunity to apply a taught spelling independently. A more complex shared text helps students build language, vocabulary, and knowledge even while they are learning the word-reading code."]
      ],
      rows: [
        ["Says all phonemes in “shop” but uses four boxes when print appears.", "Counting letters is interfering with mapping one grapheme to one sound.", "Map sh together in one box and compare with a blend that needs two boxes."],
        ["Reads pin correctly but writes pen for dictated “pin.”", "Recognizing a short vowel in print may be stronger than hearing or retrieving its spelling.", "Compare oral vowel discrimination and spelling on fresh pairs before choosing the cue."],
        ["Reads the modeled words but guesses at a fresh example.", "Independent application is not yet established.", "Interleave new words with reviewed patterns and check without a teacher prompt."],
        ["Reads words in isolation but omits a sound in a passage.", "Transfer to connected reading is the specific goal.", "Use brief passage practice, prompt full decoding, and observe the same pattern in a new sentence."]
      ],
      cases: [
        ["The Three-Box Question",
          "A candidate uses four boxes for ship because there are four letters. What would you change, and what follow-up checks that learners understand the reason?",
          "Use three boxes for /sh/, /ĭ/, and /p/. Place sh together in the first box. Then contrast ship with slip. Have the learner explain why the written words have the same number of letters but require a different number of sound boxes."],
        ["When a Correct Guess Hides the Skill",
          "During an illustrated story, a child says “fish” before looking at the printed word. The sentence and illustration make the guess correct. What evidence would show decoding?",
          "Show a fresh word with the taught digraph and ask the child to map or blend the sounds from print, then find the same pattern in an accessible sentence. A successful prediction shows attention to meaning; the new print task verifies whether the learner can recognize and use the spelling."]
      ],
      sources: ["foundations"]
    }
  }
};

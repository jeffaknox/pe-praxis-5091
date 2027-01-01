"use strict";

// Each original case pairs an instructional decision with a check for independent transfer.
const praxis5205FreshCases = {
  "I.A": [
    "A kindergarten group hears ‘raincoat’ and can say ‘coat’ after ‘rain’ is removed. When asked to put /k/ and /ōt/ together, several students repeat only /k/.",
    ["Which task should the teacher model next?", "Join the onset and rime in spoken words, using a hand sweep to join the parts.", "Show the written endings and ask students to underline all the matching letters.", "Have the group repeat removal of the first syllable in familiar compounds.", "The students can already manipulate a syllable. Joining the start of one syllable to its remaining sounds targets the observed onset–rime need."],
    ["Which result shows the target on a new item?", "A student hears /m/ and /ōp/ and combines them to say ‘mope’.", "A student says ‘fish’ after removing ‘star’ from ‘starfish’.", "A student identifies m at the start of a printed word.", "The learner joins the two parts of a single spoken syllable without print or a model."]
  ],
  "I.B": [
    "With no letters visible, a child moves three counters for ‘flame’ and says /f/ /ā/ /m/. The child separates all three sounds in ‘fame’.",
    ["What should the teacher model?", "Contrast ‘fame’ and ‘flame’, moving separate counters for /f/ and /l/.", "Put fl on one letter tile and ask the child to name both printed letters.", "Practice how the final e in ‘flame’ changes the vowel’s pronunciation.", "The teacher can make the extra phoneme in the initial blend audible and visible. Letter patterns address a different demand."],
    ["Which new response shows independent transfer?", "The child hears ‘float’ and places four counters for /f/ /l/ /ō/ /t/.", "The child hears ‘fame’ and places three counters for /f/ /ā/ /m/.", "The child repeats all four sounds in ‘flame’ immediately after the teacher.", "The fresh word preserves the initial blend. A successful response accounts independently for both consonants."]
  ],
  "I.C": [
    "After listening to a story about a lost mitten, Mateo points to the right character and places three scenes in order. His oral retell is ‘Lost. Found.’",
    ["Which teaching move fits?", "Expand his answer into a connected sentence, then ask him to add who found it and where.", "Ask more pointing questions and use those answers as a measure of retelling.", "Show a printed sentence and score whether he can decode the words independently.", "The pointing and sequencing show understanding. An expanded oral model gives support for producing a connected message."],
    ["What is the strongest follow-up?", "Have Mateo retell a different short story in his own words and listen for linked events.", "Ask him to repeat the teacher’s exact mitten sentence several times.", "Have him point to another picture of the mitten.", "A fresh retell checks expressive use. Repetition or pointing alone measures a different response."]
  ],
  "I.D": [
    "A child begins a two-line sentence at the left margin and points under each word. At the end of line one, the child moves directly down to the right side of line two.",
    ["What should the teacher demonstrate?", "Move back to the left and down to the first word on the next line.", "Move from the front cover to the first illustrated page.", "Point once per word instead of pointing at individual letters.", "The child already starts correctly and tracks the words in a line. The error is in the return sweep between lines."],
    ["Which check verifies transfer?", "Have the child track two new lines and watch the move at the first line break.", "Ask the child to find the title on another book cover.", "Ask the child to count the spaces in the first line.", "An unmarked new passage reveals where the child moves without remembering the modeled page."]
  ],
  "I.E": [
    "A learner knows lowercase g in one typeface. In a different book the learner calls the double-story g a different letter, and cannot name either form when cards are shuffled.",
    ["Which instruction fits?", "Compare two common printed forms of g, name both, and retrieve the name in a mixed set.", "Practice the /g/ sound in a spoken word list without showing either g.", "Keep the cards in alphabet order so the learner can predict the next name.", "Compare visual forms explicitly and then check recognition away from memorized order."],
    ["Which result shows progress?", "The learner names g across both familiar and new printed examples in mixed order.", "The learner recites the alphabet to g without seeing any cards.", "The learner matches two identical g cards at the same position on a desk.", "Recognizing varied forms in mixed order demonstrates retrieval rather than recitation or shape matching alone."]
  ],
  "I.F": [
    "A screening total suggests early literacy risk. A learner names mixed letters and tracks words in a book, but repeats the separate sounds the teacher gives rather than naming the spoken word.",
    ["Which follow-up should take priority?", "Give a brief oral blending probe with familiar three-sound words and no print.", "Give a longer alphabetical letter-name list using the same font.", "Use an unfamiliar printed word list and count spelling errors.", "Repeating separate sounds without making a word suggests a blending need. A sound-only probe tests it directly."],
    ["Which follow-up measure supports an instructional decision?", "After instruction, compare independent blending on new words of similar difficulty.", "Compare modeled performance today with unsupported performance last week.", "Use novel four-syllable words to make the result more sensitive.", "Comparable unmodeled items isolate the likely change in blending under consistent conditions."]
  ],
  "II.A": [
    "A learner reads ‘bench’ correctly after a model but places c and h in separate sound boxes and spells the word ‘benc’.",
    ["Which response best targets the error?", "Map /ch/ to ch together in one position, then blend through the full word again.", "Give c and h separate positions and ask the learner to say both sounds.", "Practice recognizing ‘bench’ from its initial letter and an illustration.", "The digraph ch represents one phoneme in this word. Keeping both letters together helps link the sound to the spelling."],
    ["Which new example checks both directions?", "Ask the child to read ‘lunch’ and spell ‘pinch’ from dictation.", "Ask the child to copy ‘bench’ and circle both final letters.", "Ask the child to hear ‘bench’ and name the last sound orally.", "Reading and independent spelling use the correspondence in opposite directions."]
  ],
  "II.B": [
    "Students have learned short vowels, sh, and ch. A planned passage is full of untaught vowel teams. Several students guess from the illustrations.",
    ["What should the teacher change?", "Use a short passage matched to taught patterns and model decoding a target word before practice.", "Keep the passage and ask students to predict the longest words from pictures.", "Teach all its vowel teams together just before independent reading.", "A systematic sequence builds on prerequisites. Controlled application lets students practice the patterns they have actually been taught."],
    ["Which task verifies cumulative transfer?", "Read a new controlled sentence and spell one word from each previously taught pattern.", "Reread the original passage until students recall the pictured words.", "Match each character to a picture after hearing the text read aloud.", "Fresh reading and dictation require retrieval of both older patterns as well as the current one."]
  ],
  "II.C": [
    "A learner says that ‘grin’ and ‘chin’ each begin with one sound because both begin with two letters.",
    ["Which model addresses the misconception?", "Map /g/ and /r/ in two spaces, and place ch together for /ch/ in one space.", "Count two initial sound positions in both words based on letter count.", "Group both initial spellings into one sound position because both are common.", "A blend preserves the constituent sounds, while a digraph represents one sound in this example."],
    ["Which fresh contrast verifies the distinction?", "Have the learner map /s/ and /l/ in ‘slip’ and /sh/ in ‘shim’.", "Have the learner compare the vowel sounds in ‘lip’ and ‘lap’.", "Have the learner sort ‘chin’ and ‘grin’ by the final spelling.", "The new words hold the initial blend–digraph distinction constant and require identifying the separate speech sounds."]
  ],
  "II.D": [
    "June reads ‘disagreement’ slowly and explains it as ‘when people agree’. The class has already worked with agree and agreement.",
    ["What would best develop reading and meaning?", "Build dis–agree–ment with cards, read the complete word, and explain what dis- changes.", "Read the word repeatedly as one string and postpone a meaning discussion.", "Teach -ment as the part that means people agree with one another.", "Dis- changes the meaning of the base and -ment helps form a noun. Reading all parts lets the learner notice the difference."],
    ["Which response demonstrates transfer?", "June reads ‘disapproval’ and explains how dis- changes the meaning of approval.", "June copies ‘disagreement’ accurately while looking at the word.", "June tells how many letters are in the base ‘agree’.", "A fresh word with the shared prefix checks whether the learner recognizes its contribution to meaning."]
  ],
  "II.E": [
    "A child reads ‘sunrise’ as ‘sun-riss’. The child reads ‘sun’ correctly but loses the long vowel in the second syllable.",
    ["What cue best targets the difficulty?", "Separate sun and rise, mark the final-e pattern in rise, then blend both parts.", "Treat the final e as a third syllable and read each syllable separately.", "Ask the child to mark an open syllable at ri before trying the ending.", "The second part is the recognizable word rise. Its vowel-consonant-e spelling supports its long vowel."],
    ["Which item offers the clearest parallel check?", "Ask the child to read ‘cupcake’ and explain how cake’s spelling affects its vowel.", "Ask the child to read ‘rabbit’ and count its two closed syllables.", "Ask the child to read ‘carpet’ and mark the r-controlled vowel.", "Cupcake uses a different closed first part and a final-e second part, so the same analysis transfers."]
  ],
  "II.F": [
    "A pupil consistently reads ‘two’ with a /w/ sound and writes it ‘too’ when referring to the number.",
    ["Which routine best addresses reading and spelling?", "Segment the number word, map /t/, and explicitly show how the rest is spelled wo.", "Have the pupil pronounce w distinctly until the printed spelling becomes familiar.", "Use ‘too’ as the written form for the number because it matches the pronunciation.", "Two is a specific irregular spelling. Map the expected t and directly teach the unexpected spelling rather than asking the child to pronounce an extra sound."],
    ["Which task verifies independent spelling retrieval?", "Dictate ‘two’ in a new sentence about a quantity without displaying it.", "Show ‘two’ and ‘too’ and ask which has the letter w.", "Ask the pupil to trace ‘two’ while the teacher points to wo.", "Dictation makes the learner retrieve the spelling. The sentence clarifies which homophone is intended."]
  ],
  "II.G": [
    "Five readers know long-e words from yesterday’s list. Two misread unfamiliar ee words, while three read ee accurately but often spell fresh words with one e.",
    ["How should the teacher group them?", "Use short-term groups targeting ee decoding or ee encoding based on the respective errors.", "Use one group for the same timed list because everyone passed yesterday’s familiar words.", "Use one spelling group because both kinds of error contain a vowel.", "The combined evidence points to two needs. Grouping by the operation that missed keeps the practice targeted."],
    ["Which check helps decide whether to regroup?", "Give different ee words in print and dictation and record the results separately.", "Ask both groups to read yesterday’s list at a faster rate.", "Average a phonics quiz and a vocabulary quiz into one score.", "A fresh two-way check shows which part of the pattern works independently now."]
  ],
  "III.A": [
    "During a lesson on animal shelters, Rina correctly points to a ‘burrow’. When asked to describe how an animal stays safe, she says only ‘the hole’.",
    ["What should the teacher do next?", "Model a meaningful sentence with ‘burrow’ and have her explain another animal example.", "Repeat picture pointing and assume correct selection proves she can use the word.", "Ask her to spell ‘burrow’ before any more discussion.", "Recognition is already evident. Oral production in a meaningful explanation targets expressive vocabulary."],
    ["What best shows expressive transfer?", "She independently explains how a new animal uses a burrow.", "She matches ‘burrow’ to the same picture after the teacher names it.", "She repeats the original model exactly after hearing it.", "The new example requires choosing and using the word without having it supplied."]
  ],
  "III.B": [
    "Students recite ‘scarce means not much available’ but call a room with plenty of chairs scarce because the chairs are small.",
    ["Which follow-up targets the misunderstanding?", "Compare a group with too few chairs and one with enough, then discuss a different example.", "Ask the class to copy the definition again with neat handwriting.", "Have students pronounce ‘scarce’ in each example without discussing quantity.", "A carefully chosen example and nonexample highlight availability rather than size."],
    ["Which response verifies durable use?", "A few days later the student explains why water is scarce in a new scenario.", "Immediately after instruction the student reads the posted definition aloud.", "The student identifies the first sound of scarce in isolation.", "Delayed application to another setting gives stronger evidence than immediate repetition."]
  ],
  "III.C": [
    "A passage explains why a wetland can ‘retain’ floodwater. The class knows ‘water’, has heard ‘retain’ in another subject, and needs to understand ‘wetland’ to explain the process.",
    ["Which plan best allocates teaching time?", "Teach retain as broadly useful and wetland as essential to the text, then check water briefly.", "Teach the shortest words first and leave every longer term for independent inference.", "Teach only wetland, because words used in other subjects do not need instruction.", "Word selection depends on familiarity, importance to this passage, and usefulness across contexts."],
    ["Which activity checks the cross-subject value of retain?", "Ask the learner to explain how a material retains heat and connect it to the wetland example.", "Ask the learner to select a labeled wetland photograph again.", "Ask the learner to sort water words alphabetically.", "A second context tests the shared idea of holding or keeping something."]
  ],
  "III.D": [
    "In ‘The plant was dormant through winter, but it began growing again in spring,’ a reader thinks dormant means dead.",
    ["Which think-aloud best models word solving?", "Use the contrast and later growth to propose temporarily inactive, then verify a fitting definition.", "Use only the fact that winter is cold to infer the plant stopped living permanently.", "Choose the first dictionary entry without checking what happened in spring.", "The later growth contradicts death. Context gives a candidate meaning and a reference can confirm the intended sense."],
    ["Which prompt checks the process on a new word?", "Ask the learner to propose a meaning for ‘barren’ from a contrast sentence and verify it.", "Ask the learner to repeat the meaning of dormant from the modeled sentence.", "Ask the learner to count the letters in barren.", "The new task requires identifying a clue, proposing a meaning, and verifying it independently."]
  ],
  "III.E": [
    "A student uses ‘disappointed’, ‘discouraged’, and ‘devastated’ interchangeably in a story response.",
    ["Which routine best develops precision?", "Compare the strength and shade of meaning using brief situations, then discuss where each word fits.", "Place the words in alphabetical order and copy the same definition for each.", "Practice decoding the words but avoid discussing the character’s situation.", "Related words rarely fit every context equally. Comparing the event and emotion develops more precise use."],
    ["Which response shows independent word choice?", "The student chooses a word for a new character’s reaction and explains why another would overstate it.", "The student repeats the teacher’s preferred word in the original example.", "The student selects a word because it is the longest adjective.", "Justifying a nuanced choice in a fresh context shows more than recalling a label."]
  ],
  "III.F": [
    "On the same one-minute passage, one reader attempts 100 words and makes five errors. Another attempts 95 words without error but pauses in the middle of meaningful phrases.",
    ["Which interpretation is supported?", "Both read 95 correct words per minute; their accuracy differs and the second reader needs phrasing evidence considered.", "The second reader is slower on WCPM because fewer words were attempted.", "Both readers have the same accuracy because their WCPM matches.", "WCPM, proportion correct, and prosody are separate. The second reading is more accurate but has a specific phrasing issue."],
    ["Which follow-up targets that phrasing issue?", "Model a meaning group and check the reader’s phrasing on a new sentence without phrase marks.", "Retime several repetitions of the same passage and record only the final WCPM.", "Teach the first reader’s word errors to both students.", "The fresh unmarked sentence checks independent grouping and avoids equating increased rate with improved prosody."]
  ],
  "III.G": [
    "Partners take turns reading, but the listener loses their place and says only ‘good job’. Both readers repeat the same phrase breaks on the second read.",
    ["How should the routine change?", "Have the listener track the words and offer one specific phrasing cue before a reread, then switch.", "Have the listener mark the end time and rank which partner finished sooner.", "Have both partners take turns choosing an illustration for the passage.", "Supported reading gives each partner a clear role and uses feedback to improve the next performance."],
    ["Which check shows whether the cue transferred?", "Listen to each student phrase a different dialogue line without a partner’s prompt.", "Count how often the partner says ‘good job’ during another reread.", "Ask the class to echo the already practiced line in unison.", "A new independent line shows how the learner applies the skill away from the rehearsed text."]
  ],
  "III.H": [
    "Mae reads an article about hibernation smoothly and accurately, yet says all sleeping animals are hibernating. On a comparable article with familiar content she explains the process well.",
    ["Which priority fits the evidence?", "Build the specific concept and vocabulary with examples and nonexamples.", "Reteach decoding because the topic includes a multisyllabic word.", "Increase oral reading rate until the learner reports better comprehension.", "Fluent pronunciation and adequate understanding of familiar content point toward missing word meaning or knowledge in the new topic."],
    ["What new evidence would verify growth?", "Mae explains which animal behavior illustrates hibernation and why, using a fresh text.", "Mae reads the same paragraph in less time without discussing its content.", "Mae repeats the printed definition after the teacher reads it.", "An independent explanation checks whether the concept now supports comprehension."]
  ],
  "III.I": [
    "A fourth grader attempts 115 words in one minute and makes five errors. The reader overlooks sentence breaks. The teacher also wants to assess vocabulary in the passage.",
    ["What belongs in the fluency record?", "110 WCPM, about 96% accuracy, and a separate prosody note.", "115 WCPM, about 96% accuracy, and an automatic score for prosody.", "110 WCPM and a conclusion that all vocabulary is understood.", "Subtract errors for WCPM. Divide correct by attempted words for accuracy. Sentence phrasing and word knowledge need separate evidence."],
    ["Which task checks depth of vocabulary rather than fluency?", "Have the learner explain one key word, give an example, and decide if a new case fits.", "Ask for a second one-minute reading and compare correct-word totals.", "Count how many punctuation marks the learner pauses at.", "Explanation and application reveal how well a learner understands a word, beyond how accurately or quickly it is read."]
  ],
  "IV.A": [
    "Dara explains an unfamiliar fable after hearing it. When reading a comparable fable alone, she misreads several unfamiliar printed words and gives a disconnected retell.",
    ["What should the teacher investigate first?", "Check independent word recognition with fresh words and observe how the errors affect meaning.", "Begin vocabulary intervention based solely on the written retell.", "Replace independent reading with read-alouds and count listening as word-reading evidence.", "Stronger listening than independent reading suggests examining word recognition. It does not establish every cause of the reading difficulty."],
    ["What check could establish whether the intervention helps?", "Compare word recognition and comprehension on a new passage after targeted practice.", "Have Dara retell the same fable after listening a second time.", "Check speed alone on a memorized word list.", "New print plus a meaning task shows whether strengthening word recognition improves actual reading comprehension."]
  ],
  "IV.B": [
    "In a discussion about why a character locked a gate, three students share guesses. One student points to a line about a loose dog, but the others move on without responding to it.",
    ["How can the teacher deepen the talk?", "Ask the next speaker to respond to the loose-dog detail and explain whether it supports a motive.", "Invite another round of guesses without returning to the line.", "Provide the answer and have each speaker repeat it before moving on.", "Accountable talk requires responding to a peer’s idea and interpreting evidence, not just taking turns."],
    ["Which observation is the best evidence of transfer?", "On another story, a student cites a line and explains how it supports or changes a peer’s idea.", "Every student gives one turn, regardless of what the prior student said.", "Students list three sentences without connecting any to a claim.", "The new discussion shows both listening and a reasoned connection to the text."]
  ],
  "IV.C": [
    "Some children have seen frozen pipes and others have never encountered them. An upcoming article assumes readers know that water expands as it freezes.",
    ["What should the teacher do before reading?", "Invite familiar experiences and build common knowledge with a safe, simple demonstration and labeled sketch.", "Ask students who lack that experience to infer expansion only from the article title.", "Skip the key process so the class can begin the article with the same directions.", "Instruction can build background knowledge for everyone while making room for experiences students already bring."],
    ["Which task checks whether the knowledge supported text meaning?", "Explain a different example of freezing using a detail from a new paragraph.", "Repeat the title of the article and name the demonstration materials.", "Read all the technical words aloud without explaining the process.", "Using the knowledge to interpret a new example establishes more than recalling the demonstration."]
  ],
  "IV.D": [
    "Students infer that a character was anxious when the teacher supplies the line ‘Her hands shook’. With a new story, students supply a plausible feeling and cannot find evidence.",
    ["What should the next lesson make visible?", "Think aloud about rejecting a weak clue and selecting a stronger action, then guide students through a new case.", "Provide the best clue next to every independent question.", "Have students name as many possible feelings as they can without consulting the text.", "The missing step is finding and evaluating evidence. Modeling that thinking before fading support targets the need."],
    ["Which check shows the strategy transfers?", "Students choose a clue from a fresh scene and explain how it supports an inference with no supplied clue.", "Students restate the answer to the shaking-hands example.", "Students identify the title and describe what the cover shows.", "A new independent case requires the decision the teacher modeled, not recall of the answer."]
  ],
  "IV.E": [
    "A reader says both brothers went indoors after reading ‘Jon stayed outside while his brother went in.’ She continues without noticing that her retell contradicts the sentence.",
    ["Which fix-up routine should the teacher model?", "Pause, locate each named person and action, and reread to resolve the contradiction.", "Keep reading and wait for an illustration to supply the answer.", "Summarize the entire story immediately without going back to the sentence.", "Comprehension monitoring starts by noticing the mismatch; rereading with a targeted question fixes it."],
    ["What shows independent use?", "On a new passage the student marks a confusion, rereads a specific line, and explains her correction.", "The student rereads the whole page at a faster rate.", "The student repeats the teacher’s explanation of Jon’s actions.", "Effective monitoring includes choosing a repair and verifying that it changed understanding."]
  ],
  "IV.F": [
    "Ava chooses a book about coral reefs for independent reading. She is motivated by the topic but cannot explain a sample paragraph and struggles to decode several words on every line.",
    ["What selection conversation fits?", "Offer accessible reef books for independent work and keep the chosen book for supported reading.", "Require the difficult book because high interest should overcome the decoding demands.", "Choose an easier book yourself on a different topic without asking what interested Ava.", "Text choice balances interest, purpose, and access. Support lets her keep exploring a challenging text without changing the independent goal."],
    ["Which observation verifies the new independent choice fits?", "She accurately reads a new page and explains its main point without assistance.", "She identifies a visually interesting photograph on the first page.", "She repeats the teacher’s explanation after hearing the whole chapter.", "Independent reading and explanation provide evidence that the text fits the stated purpose."]
  ],
  "IV.G": [
    "The class must explain a character’s change of mind with two details. One group needs support accessing dense dialogue; another is ready to compare two plausible interpretations.",
    ["Which differentiation plan fits?", "Offer an audio reading and evidence rehearsal to one group and a comparison challenge to the other, with the same evidence criterion.", "Ask one group only to name the character and ask the other to provide both details.", "Give one group the two details and the entire explanation to submit.", "Change scaffolds and complexity while preserving what students must demonstrate independently."],
    ["What would show both groups met the common goal?", "Each learner selects two details and explains how those details support an interpretation.", "Both groups spend exactly the same amount of time reading.", "Every learner produces a response of the same length.", "Comparable reasoning and evidence are the common criterion, regardless of supports used."]
  ],
  "IV.H": [
    "An article gives advantages and limits of two playground surfaces under the same three conditions. Students put all six facts on one timeline.",
    ["Which organizer better fits?", "Use a comparison matrix with one row per condition and a column for each surface.", "Replace the timeline with a longer timeline showing where facts appeared in the article.", "Use a story map with character, goal, obstacle, and resolution.", "The article groups evidence by shared features. A matrix keeps the comparison parallel."],
    ["Which transfer check fits?", "Have students choose and justify an organizer for a fresh sequence text instead of handing them the same matrix.", "Ask students to copy the completed surface matrix onto a new sheet.", "Have students memorize the designer’s three conditions.", "The new task checks selection based on structure, rather than requiring every text to fit one organizer."]
  ],
  "IV.I": [
    "In a short play, ‘I can cross it’ is followed by the stage direction ‘steps back from the bridge’. A student says the speaker must feel confident because that is what the dialogue says.",
    ["What should the teacher model?", "Compare what dialogue says with what stage directions reveal about the character’s actions.", "Read the dialogue alone and treat it as the only evidence a script offers.", "Convert the line into a poem before discussing what the character feels.", "Drama conveys meaning through speech and stage action. A mismatch can reveal an implied feeling."],
    ["Which new response shows transfer?", "The learner cites a stage direction and a speech line to explain a different character’s mixed feelings.", "The learner names the actor who reads the original line.", "The learner lists the places where the scene changes.", "A fresh script asks the learner to interpret the genre’s features rather than simply locate them."]
  ],
  "IV.J": [
    "A passage says ‘The news crept through the room’. A reader labels ‘crept’ a vivid verb, then says it communicates exactly the same idea as ‘spread quickly’.",
    ["Which discussion move best builds understanding?", "Contrast the two expressions and ask what crept suggests about pace or secrecy.", "Have the student find a word with the same first letter.", "Agree that vivid verbs always imply rapid action.", "A word’s connotations and the figurative action can change the effect on meaning."],
    ["Which response verifies transfer?", "The student compares ‘rumors raced’ with ‘rumors drifted’ and explains a difference in tone.", "The student finds every verb in the original passage.", "The student repeats that crept is a vivid verb.", "The new comparison requires explaining what the language contributes, beyond labeling a feature."]
  ],
  "IV.K": [
    "Hugo recalls where a narrative took place and who was present. When asked why the character hid a letter, he repeats where it happened and cannot name a clue.",
    ["Which assessment interpretation fits?", "Literal recall appears stronger; probe inferential reasoning with a comparable passage.", "All comprehension is secure because he recalled the setting.", "Word reading must be the cause because he missed a why question.", "Recall and inference are distinct demands. The repeated answer suggests verifying how he connects clues to motives."],
    ["Which response on a fresh task demonstrates improvement?", "Hugo infers a motive and explains why a relevant action supports it.", "Hugo names the setting more quickly.", "Hugo gives a motive the teacher said aloud before the question.", "Independent explanation tied to evidence measures the gap the assessment identified."]
  ],
  "IV.L": [
    "A text describes a flood problem and a proposed rain garden. Its diagram uses arrows to show where water moves. A student summarizes only the shapes in the diagram.",
    ["What should the teacher demonstrate?", "Use the prose to identify the problem and proposed response, then use the arrows to explain the proposed mechanism.", "Ignore the prose and retell only what can be seen in the picture.", "Treat every arrow as chronological regardless of the caption.", "Features work with the prose. Integrating their information explains both the proposal and how it might address the problem."],
    ["Which task checks transfer?", "Use a new captioned diagram and a paragraph to explain how another proposed solution might work.", "Name all colors in the rain-garden diagram.", "Identify the title of a different article without opening it.", "The new task checks whether the student combines information across features to answer a meaningful question."]
  ],
  "IV.M": [
    "One webpage claims a tutoring app doubles reading growth based on a testimonial. A second summarizes a dated study with a comparison group and explains what its measure counted.",
    ["Which response teaches evaluation?", "Compare publisher purpose, evidence quality, and what each source can actually support.", "Prefer the first page because it gives a more definite number.", "Prefer whichever page loads faster and includes clearer photographs.", "Evidence and method determine what a source can establish. A testimonial alone does not verify a broad comparison."],
    ["What follow-up shows digital literacy?", "Evaluate a new claim using a verifiable source and explain why its evidence is relevant.", "Copy two claims from the first screen and choose the shorter one.", "Count how many links each source contains as the sole credibility test.", "Independent verification and reasoning show students can judge information beyond layout or convenience."]
  ],
  "V.A": [
    "A student proofreads a science explanation and then realizes a reader could not reproduce the procedure because the amount of water is missing.",
    ["What should the teacher encourage?", "Return to the plan and revise the explanation to specify the amount, then reread and edit.", "Publish because the proofreading stage has already been completed.", "Add a heading without changing the instructions.", "Writers revisit planning and drafting when rereading reveals a meaning problem. Editing conventions can happen afterward."],
    ["What demonstrates independent use of the process?", "On a different draft the learner finds a missing step, revises, and explains how the change helps the reader.", "The learner copies the teacher’s suggested revision word for word.", "The learner removes all punctuation errors while leaving a missing step.", "A fresh self-identified revision shows the learner can use the process flexibly."]
  ],
  "V.B": [
    "Cal orally explains how a simple machine works. When writing the explanation, slow letter formation takes so much attention that he loses the sequence.",
    ["Which comparison helps the teacher respond?", "Compare dictated and handwritten explanations and try a visible plan during writing.", "Infer from the short draft that Cal lacks the science knowledge he explained orally.", "Increase the paragraph length requirement before giving any support.", "Comparing modes helps distinguish text generation from transcription. A planning aid may also reduce working-memory demands."],
    ["What check shows useful growth?", "Use a fresh process with the same rubric and compare sequence and transcription separately.", "Grade penmanship alone on a copied definition.", "Have the student repeat the first explanation with each step supplied.", "Separate criteria show whether writing became more coherent and where transcription still constrains it."]
  ],
  "V.C": [
    "After reading about compost, a student highlights nearly the entire article and writes a summary listing five true but unrelated facts.",
    ["What routine addresses the problem?", "Model choosing details that support one central statement and paraphrase how they connect.", "Have the learner highlight more facts before drafting.", "Require the learner to preserve every detail in source order.", "Annotation should serve the writing goal. Selecting and connecting facts creates a meaningful summary."],
    ["What verifies transfer?", "The learner writes a concise summary of a fresh article using details tied to its main idea.", "The learner includes every highlighted sentence from the same article.", "The learner lists a new set of unrelated facts with no central statement.", "A fresh summary shows whether selection and synthesis travel beyond the modeled text."]
  ],
  "V.D": [
    "During collaborative writing, one child rewrites a peer’s introduction. The peer accepts all changes but cannot explain what the new version does better.",
    ["How should the teacher use the digital tool?", "Model targeted comments, preserve both versions, and ask each writer to explain a revision choice.", "Require accepting changes from the most fluent partner without discussion.", "Use the contribution count as the only measure of revision.", "Version history and criterion-linked comments make revision visible. Accountability comes from the writer’s reasoning."],
    ["What evidence would show productive revision?", "The student compares versions of a new paragraph and explains one change that improves clarity for the audience.", "The new draft has the highest number of accepted edits.", "The student selects a more decorative font and leaves the explanation unchanged.", "The learner identifies a meaningful change and explains its effect instead of merely accumulating edits."]
  ],
  "V.E": [
    "A fifth grader argues that the library should open earlier. The draft includes a claim, a tally of students waiting outside, and a detailed description of the library mural.",
    ["Which feedback best serves the genre?", "Explain how the tally supports the claim and remove or justify details that do not advance the argument.", "Keep the mural paragraph as the strongest evidence because it is most descriptive.", "Replace the tally with a fictional scene and omit the stated position.", "Argument writing depends on relevant evidence connected to a reason. Vivid description can be irrelevant to the claim."],
    ["Which new sample shows transfer?", "A recommendation about a different issue includes a claim, relevant evidence, and an explanation of the connection.", "A second draft contains more words and a description of another room.", "The learner adds capitalization and punctuation without developing the reason.", "A fresh topic requires applying the relationship among claim, evidence, and reasoning."]
  ],
  "V.F": [
    "Lena reads ‘filled’ and ‘jumped’ correctly but writes ‘filld’ and ‘jumpt’ when describing events already finished.",
    ["What instruction connects decoding and encoding?", "Identify the base and teach ed as the stable past-tense spelling while comparing how the ending sounds.", "Teach a different written past-tense suffix for each pronunciation.", "Use only timed reading because spelling will follow automatically.", "The spelling preserves the same morpheme even though its spoken ending varies."],
    ["Which check verifies transfer?", "Have Lena read ‘washed’ and independently spell ‘called’ in new sentences.", "Have Lena copy the original words with their endings highlighted.", "Ask Lena to read ‘filled’ correctly after a teacher model.", "The check samples the past-tense relationship in both directions and on fresh words."]
  ],
  "V.G": [
    "A learner writes ‘hopeing’ even though the learner accurately writes ‘hoping’ after seeing it on a word wall.",
    ["Which spelling lesson targets the error?", "Compare hope/hoping with tape/taping and have the learner explain dropping final e before ing.", "Teach doubling the final consonant in every word before adding ing.", "Ask the learner to copy the complete word without discussing the base.", "The error concerns a spelling convention when a vowel-initial suffix follows a final-e base."],
    ["Which follow-up tests generalization?", "Dictate ‘riding’ in a new sentence and ask the learner to explain the base and suffix.", "Show ‘hoping’ on the word wall and have the learner copy it again.", "Have the learner read ‘hopeing’ aloud without correcting it.", "A new final-e base tests independent use of the rule in a fresh spelling context."]
  ],
  "V.H": [
    "A student writes ‘The fence fell it blocked the path.’ The student reads the sentence aloud with a pause but does not show the boundary in writing.",
    ["What feedback would preserve and clarify the meaning?", "Model a period or a conjunction that connects the complete thoughts, then reread both versions.", "Add a comma by itself and call the result a complete revision.", "Remove the second idea to avoid joining two thoughts.", "The boundary needs punctuation or a grammatical link. Comparing valid choices shows how the connection affects meaning."],
    ["Which check demonstrates transfer?", "In a fresh paragraph, the learner identifies a run-on and explains the boundary or conjunction chosen.", "The learner can name the punctuation on the teacher’s original model.", "The learner corrects the original sentence after being told every change.", "Independent revision on a new sentence shows the learner can recognize and respond to the structure."]
  ],
  "V.I": [
    "A fourth grader explains evidence well in an oral conference. Two independent drafts include relevant details but leave the relationship between the detail and the claim unstated.",
    ["What is the best use of the assessment evidence?", "Keep the evidence-selection strength and teach a sentence that explains why a detail supports the claim.", "Retest spelling and use that score as the primary measure of written reasoning.", "Reteach all writing criteria equally because the draft omitted one connection.", "Separate strengths and needs. The repeated gap concerns explicitly communicating reasoning in writing."],
    ["Which measure supports a change in instruction?", "Score comparable new drafts for evidence selection and explanation separately.", "Compare a prompted draft with an unprompted narrative under a different rubric.", "Ask the learner whether the first conference was enjoyable.", "Stable conditions and separate scores show whether the targeted reasoning appears independently."]
  ],
  "VI.A": [
    "An exhibit shows Ty can say every sound in ‘grin’ and ‘plot’ when heard. In print he reads ‘slap’ as ‘sap’ and writes ‘pin’ for dictated ‘plin’, a made-up word.",
    ["Which claim belongs in the response?", "Ty segments oral blends but sometimes omits a consonant when mapping those sounds to print.", "Ty cannot hear the second consonant in any spoken blend.", "Ty needs to memorize vocabulary meanings before any print instruction.", "The oral and printed samples distinguish the demonstrated strength from a need to apply the blend in reading and spelling."],
    ["Which follow-up completes a strong response?", "Model mapping both beginning consonants, then independently read and spell fresh blend items.", "Check whether Ty can rhyme the original words with familiar words.", "Teach one whole word and report success when Ty repeats the model.", "A scoreable follow-up connects the explicitly taught skill to new independent reading and encoding evidence."]
  ],
  "VI.B": [
    "A fifth grader reads two playground proposals fluently. Her comparison assigns the shade measurements to the proposal that did not collect them.",
    ["Which recommendation fits the evidence?", "Model tagging each detail with its source and explaining which proposal it supports.", "Group the student for oral reading rate because the comparison is wrong.", "Teach a general editing checklist without checking attribution.", "The case suggests a source attribution and evidence issue. Fluency is a documented strength."],
    ["Which check makes the recommendation measurable?", "After instruction, use two new sources and score attribution and evidence-to-claim connections separately.", "Ask the student to recite both original proposals word for word.", "Use the number of sentences written as the only success criterion.", "A new task with separate criteria reveals whether the underlying reading and writing decisions transfer."]
  ],
  "VI.C": [
    "During a shared article, Ben cites evidence after listening but misreads vowel teams in print. Imani reads and explains quickly and is ready to test a competing interpretation.",
    ["Which plan preserves a common goal?", "Let Ben access the text by audio for evidence work and address decoding separately. Ask Imani to weigh two interpretations.", "Give Ben a simpler evidence goal and assign Imani more identical questions.", "Group both students for the same timed decoding practice based on the article grade.", "Match support and extension to the documented needs while preserving the comprehension target."],
    ["Which check is appropriate for both students?", "Use evidence and reasoning criteria on a new shared text, plus a separate word-reading probe for Ben.", "Count typed words and use one cut score for both decoding and explanation.", "Read Ben’s target words aloud during the independent decoding probe.", "Measure the shared goal with common criteria and keep the separate word-reading construct intact."]
  ],
  "All.A": [
    "Four readers miss four items. Two omit final blends, one confuses short vowels, and one answers accurately when spoken directions are restated.",
    ["Which grouping decision fits?", "Group briefly by the demonstrated error and check whether directions affected the last student’s result.", "Group all four by their same score and provide identical short-vowel instruction.", "Give every reader the same timed passage before examining any responses.", "A shared total conceals different needs. The direction issue should be verified before assigning instruction."],
    ["Which evidence supports regrouping?", "On new independent probes, some readers apply the target and others still show the original error.", "The class mean improves after the original items are rehearsed.", "The groups complete the same number of practice pages.", "Flexible groups change in response to current skill evidence rather than an aggregate or participation measure."]
  ],
  "All.B": [
    "A teacher uses a brief rubric-scored response during a unit to decide tomorrow’s groups. The same rubric later scores a final response for an achievement report.",
    ["What distinguishes the uses?", "The first is formative because it guides teaching; the final response is summative because it reports attainment.", "Both are summative because both receive a score.", "The first is informal because the teacher uses it to make a decision.", "Formative and summative describe how the evidence is used, not whether the work was scored."],
    ["What turns a new exit slip into formative evidence?", "The teacher reviews the pattern and adapts the next lesson to the students’ responses.", "The teacher stores slips without examining them.", "The teacher calculates a grade for the report without changing current instruction.", "Evidence becomes formative when it informs an action in ongoing learning."]
  ],
  "All.C": [
    "A student scores 4, 4, and 8 out of 10 on weekly probes. In the third week the teacher used a previously rehearsed list with no unfamiliar examples.",
    ["How should the result be interpreted?", "The jump could reflect rehearsal; administer a comparable fresh probe and inspect the errors.", "End intervention immediately because the most recent score doubled.", "Replace the other scores with the best result so the trend looks consistent.", "A change in item familiarity can explain the increase. Growth decisions need comparable measures and error evidence."],
    ["What supports an instructional adjustment?", "Several comparable checks show the same error decreasing after a targeted change.", "A single coached attempt produces a higher score.", "The student finishes a different, easier activity faster than before.", "Consistent independent checks across time give stronger evidence of learning than a one-time advantage."]
  ],
  "All.D": [
    "The goal is independent spelling of words with vowel teams. A learner uses speech-to-text successfully for idea generation in a composition task.",
    ["Which option preserves the spelling construct?", "Use an accessible response mode where the learner selects or types each letter without automatic spelling.", "Use speech-to-text to supply every target spelling and score the output.", "Replace the spelling probe with oral explanations of word meanings.", "Access may change how the learner records a response. Supplying the target spelling changes what is measured."],
    ["Which follow-up confirms the support worked?", "The learner independently chooses the spellings for fresh words under the same accessible conditions.", "The software generates the right spelling whenever the learner says the word.", "The learner states the word meaning without making any spelling choices.", "The score can represent the intended skill only when the learner supplies the graphemes."]
  ],
  "All.E": [
    "A digital record shows one reader abruptly doubles correct words per minute after a microphone change. The teacher has not checked the recording against the text.",
    ["What is the best first move?", "Review the recording and timing, then collect a comparable direct sample before making a placement decision.", "Accept the dashboard number as proof the student should leave intervention.", "Treat the change as long-term growth because the device is newer.", "Changes in technology or scoring may alter the result. Verify the actual performance and conditions."],
    ["Which record supports future interpretation?", "Record the form and conditions, actual errors, timing, and a brief observation in the approved system.", "Save only the newest summary number and discard the conditions.", "Use minutes logged into the app as a substitute for reading evidence.", "Comparable conditions and transparent scoring let an educator interpret changes over time."]
  ]
};

const praxis5205AlternateFreshCases = {
  "I.A": [
    "Nora can clap the two syllables in rabbit but cannot name the two rhyming words in lake, cake, and leaf.",
    [
      "Which instructional move best fits this evidence?",
      "Compare spoken lake and cake by stretching their shared ending.",
      "Clap the syllables in rabbit and basket again.",
      "Name the matching initial letters in lake and leaf.",
      "Identifying a shared spoken ending isolates rhyme from syllable counting and print."
    ],
    [
      "Which response best checks independent transfer?",
      "Pick rhyme partners for spoken boat from goat and bowl.",
      "Count syllables in spoken boat and goat.",
      "Copy the endings of boat and goat.",
      "Identifying a shared spoken ending isolates rhyme from syllable counting and print."
    ]
  ],
  "I.B": [
    "Eli says /b/ /ĭ/ /k/ for blink when moving one chip per sound, but segments lick accurately.",
    [
      "Which instructional move best fits this evidence?",
      "Model one chip each for /b/ and /l/ and retain /ŋ/ before /k/.",
      "Show that the letters bl occupy one sound box together.",
      "Practice sorting blink and lick by number of syllables.",
      "Blink has five phonemes. A new orally presented cluster word tests whether the child preserves each sound."
    ],
    [
      "Which response best checks independent transfer?",
      "Independently segment spoken crust with five chips.",
      "Count the five printed letters in blink.",
      "Repeat the teacher’s segmentation of blink.",
      "Blink has five phonemes. A new orally presented cluster word tests whether the child preserves each sound."
    ]
  ],
  "I.C": [
    "Pia describes a seed’s growth by saying “water, plant” but accurately orders three pictures showing what happened.",
    [
      "Which instructional move best fits this evidence?",
      "Expand her words into a cause-and-effect sentence and invite an oral retell.",
      "Give a longer sequence of pictures without a speaking task.",
      "Ask for copied labels under each picture.",
      "The difficulty is expressing relationships orally. Accurate sequencing is a resource to build on."
    ],
    [
      "Which response best checks independent transfer?",
      "Explain a new picture sequence using an explicit cause-and-effect link.",
      "Put the same pictures in order again.",
      "Repeat the teacher’s exact sentence about the seed.",
      "The difficulty is expressing relationships orally. Accurate sequencing is a resource to build on."
    ]
  ],
  "I.D": [
    "A child tracks the first word correctly, then points once under every letter when reading a familiar sentence from memory.",
    [
      "Which instructional move best fits this evidence?",
      "Model one point for each spoken word while tracking the whole printed word.",
      "Reteach where to start on the front cover.",
      "Practice naming the first letter of each word.",
      "One-to-one matching concerns a word as a printed unit. Initial position and letter naming test different skills."
    ],
    [
      "Which response best checks independent transfer?",
      "Match each spoken word to its printed word in a different short sentence.",
      "Name the letters of the familiar sentence in order.",
      "Point to the left edge of another book page.",
      "One-to-one matching concerns a word as a printed unit. Initial position and letter naming test different skills."
    ]
  ],
  "I.E": [
    "When cards are shuffled, Leo names lowercase b as d, but he correctly produces /b/ when told the letter name.",
    [
      "Which instructional move best fits this evidence?",
      "Contrast and name b and d in a small shuffled set with distinct formation cues.",
      "Spend the time on an oral /b/ versus /d/ listening task.",
      "Keep cards in alphabetical order for naming practice.",
      "The evidence concerns recognition of printed forms. Mixed and varied print reduces dependence on memorized order."
    ],
    [
      "Which response best checks independent transfer?",
      "Name both letters from a mixed set in two different typefaces.",
      "Generate words beginning with /b/ orally.",
      "Recite letters from a to d in order.",
      "The evidence concerns recognition of printed forms. Mixed and varied print reduces dependence on memorized order."
    ]
  ],
  "I.F": [
    "Sara scores low on a screening composite. She names most letters and blends spoken words, but hears words in a sentence as one continuous string.",
    [
      "Which instructional move best fits this evidence?",
      "Probe word boundaries with a short spoken sentence and one counter per word.",
      "Repeat longer letter-name lists.",
      "Probe blending individual phonemes again first.",
      "A focused probe tests the suspected language unit. Equivalent new items support an instructional judgment."
    ],
    [
      "Which response best checks independent transfer?",
      "Count words in new comparable spoken sentences without a model.",
      "Count syllables in the original sentence after coaching.",
      "Compare this result with the original composite total.",
      "A focused probe tests the suspected language unit. Equivalent new items support an instructional judgment."
    ]
  ],
  "II.A": [
    "A student reads bump as bunk and writes lump as lunk, even while saying the target words accurately.",
    [
      "Which instructional move best fits this evidence?",
      "Map the /m/ and /p/ in the final cluster to separate graphemes and blend the whole word.",
      "Add a final-e lesson for each word.",
      "Treat mp as a single phoneme and use one box.",
      "Correct pronunciation during conversation does not establish the sound-to-print mapping in reading and spelling."
    ],
    [
      "Which response best checks independent transfer?",
      "Read damp and spell camp without a model.",
      "Copy bump under a picture of a bump.",
      "Name the last letter on a printed card.",
      "Correct pronunciation during conversation does not establish the sound-to-print mapping in reading and spelling."
    ]
  ],
  "II.B": [
    "A class can decode short a and short i with taught blends. Unfamiliar long-vowel spellings interrupt the planned reading application.",
    [
      "Which instructional move best fits this evidence?",
      "Introduce one new spelling explicitly and apply it in a cumulative controlled passage.",
      "Ask students to infer the new spellings solely from context.",
      "Teach every upcoming vowel pattern just before the reading.",
      "Explicit sequence and cumulative practice build on known patterns and allow an independent transfer check."
    ],
    [
      "Which response best checks independent transfer?",
      "Decode a fresh sentence containing the new pattern and earlier short-vowel patterns.",
      "Recite the first passage after repeated reading.",
      "Recognize a story character from an illustration.",
      "Explicit sequence and cumulative practice build on known patterns and allow an independent transfer check."
    ]
  ],
  "II.C": [
    "A learner writes th in two sound boxes while putting both letters of st in one box.",
    [
      "Which instructional move best fits this evidence?",
      "Map th as one sound and /s/ and /t/ as two in contrasting words.",
      "Map both spellings as one sound because each is a frequent pattern.",
      "Give two boxes to both patterns based on letter count.",
      "A digraph can represent one phoneme, while a consonant blend preserves two."
    ],
    [
      "Which response best checks independent transfer?",
      "Represent the starts of thin and stop with one and two sound boxes respectively.",
      "Name all four printed letters in th and st.",
      "Count each word as one syllable.",
      "A digraph can represent one phoneme, while a consonant blend preserves two."
    ]
  ],
  "II.D": [
    "A student reads replay correctly but interprets repaint as painting a different color, even when the text says the same color is used.",
    [
      "Which instructional move best fits this evidence?",
      "Compare re- in replay and repaint and test the meaning again against the sentence.",
      "Define the entire target word without comparing its parts.",
      "Analyze the vowel patterns while leaving meaning unaddressed.",
      "Morpheme analysis combines meaningful parts and confirms a plausible meaning in context."
    ],
    [
      "Which response best checks independent transfer?",
      "Explain rewrap in a new sentence by combining prefix and base meanings.",
      "Copy repaint and underline its first two letters.",
      "Read repaint faster on a timed word list.",
      "Morpheme analysis combines meaningful parts and confirms a plausible meaning in context."
    ]
  ],
  "II.E": [
    "Kai tries a long first vowel in lemon after dividing it le-mon and cannot recognize the resulting word.",
    [
      "Which instructional move best fits this evidence?",
      "Model trying lem-on and checking the resulting short vowel against the word and context.",
      "Apply the open-first division without reconsidering the pronunciation.",
      "Skip the unfamiliar word and use the next noun in the sentence.",
      "Flexible syllable division combines spelling evidence with checks of pronunciation and meaning."
    ],
    [
      "Which response best checks independent transfer?",
      "Try two divisions in a new familiar VCV-pattern word and verify the result.",
      "Recite the long vowels in alphabetical order.",
      "Repeat the teacher’s pronunciation of lemon alone.",
      "Flexible syllable division combines spelling evidence with checks of pronunciation and meaning."
    ]
  ],
  "II.F": [
    "A student reads the as a guessed rhyme with be while accurately decoding later words in the sentence.",
    [
      "Which instructional move best fits this evidence?",
      "Map the known consonant digraph and explicitly connect the unexpected vowel to the spoken word.",
      "Require the learner to guess it from the following noun.",
      "Practice it as a regular silent-e word.",
      "Orthographic learning maps the regular and unexpected parts to sounds, then verifies recognition away from practice."
    ],
    [
      "Which response best checks independent transfer?",
      "Read the independently in a new sentence and spell it from dictation.",
      "Recognize the word from the teacher’s illustration.",
      "Echo the original sentence with a model.",
      "Orthographic learning maps the regular and unexpected parts to sounds, then verifies recognition away from practice."
    ]
  ],
  "II.G": [
    "A decoding inventory shows repeated errors on both printed silent-e words and spellings, but good oral phoneme blending.",
    [
      "Which instructional move best fits this evidence?",
      "Teach the silent-e contrast in read-and-spell pairs and use alternate probes for each direction.",
      "Return first to syllable clapping because both scores are low.",
      "Increase oral reading speed before teaching the observed pattern.",
      "The profile isolates a print pattern. Comparable fresh probes distinguish reading from encoding progress."
    ],
    [
      "Which response best checks independent transfer?",
      "Use previously untaught silent-e examples in separate reading and dictation tasks.",
      "Rescore the original coached dictation.",
      "Compare informal total quiz points from different tasks.",
      "The profile isolates a print pattern. Comparable fresh probes distinguish reading from encoding progress."
    ]
  ],
  "III.A": [
    "A reader knows predict and prediction but interprets predictable as impossible to predict.",
    [
      "Which instructional move best fits this evidence?",
      "Use predict plus -able, compare the meaning with readable, and confirm it in context.",
      "Explain that every suffix reverses the meaning of its base.",
      "Have the reader sound out the word again without discussing meaning.",
      "Word parts support meaning when their contribution is combined with contextual evidence."
    ],
    [
      "Which response best checks independent transfer?",
      "Explain washable using the suffix and a new sentence.",
      "Highlight the first vowel of predictable.",
      "Recite a provided definition of prediction.",
      "Word parts support meaning when their contribution is combined with contextual evidence."
    ]
  ],
  "III.B": [
    "Two learners can define fragile but use it only for glass in classroom examples.",
    [
      "Which instructional move best fits this evidence?",
      "Contrast fragile glass, a delicate shell, and a sturdy object and justify the classification.",
      "Repeat the dictionary definition without additional examples.",
      "Have students copy fragile three times.",
      "Varied examples and nonexamples deepen the boundaries of the concept."
    ],
    [
      "Which response best checks independent transfer?",
      "Justify whether a new object could be described as fragile.",
      "Match the original glass picture to its label.",
      "List words with the same first letter.",
      "Varied examples and nonexamples deepen the boundaries of the concept."
    ]
  ],
  "III.C": [
    "Students know cold weather words but misunderstand the core of a planet as its outer coating.",
    [
      "Which instructional move best fits this evidence?",
      "Contrast the center meaning of core across fruit and planet examples using a labeled cross-section.",
      "Assign alphabetizing of science words.",
      "Introduce several unrelated terms before revisiting core.",
      "An example and a nonexample support a transferable concept across contexts."
    ],
    [
      "Which response best checks independent transfer?",
      "Explain core in a fresh context and distinguish it from surface.",
      "Label the original drawing after the teacher points to the center.",
      "Recite the letters of core.",
      "An example and a nonexample support a transferable concept across contexts."
    ]
  ],
  "III.D": [
    "In a passage about a bike ride, braking shortened the distance, but a student interprets shortened as “took more time.”",
    [
      "Which instructional move best fits this evidence?",
      "Identify that distance is the quantity described, then verify the meaning with the next sentence.",
      "Choose the first dictionary meaning without checking the noun.",
      "Count syllables as the primary way to infer the meaning.",
      "A contextual meaning fits the relationship between words in the sentence and surrounding ideas."
    ],
    [
      "Which response best checks independent transfer?",
      "Use nearby language in a new passage to distinguish a time meaning from a distance meaning.",
      "Underline shortened in the original passage.",
      "Read the word accurately in isolation.",
      "A contextual meaning fits the relationship between words in the sentence and surrounding ideas."
    ]
  ],
  "III.E": [
    "A student recognizes shore in a picture but struggles with the sentence “We approached the shore as the fog lifted.”",
    [
      "Which instructional move best fits this evidence?",
      "Rehearse the spoken words and use a picture to model the relationship expressed in the sentence.",
      "Replace all of the passage’s unfamiliar terms with context-free spelling drills.",
      "Check vocabulary only by copying dictionary definitions.",
      "Spoken context and visual support build flexible use of the word in connected language."
    ],
    [
      "Which response best checks independent transfer?",
      "Explain a new sentence that uses shore and a different action.",
      "Choose the same picture again.",
      "Read a known word list faster.",
      "Spoken context and visual support build flexible use of the word in connected language."
    ]
  ],
  "III.F": [
    "A learner reads an unfamiliar passage accurately at a steady pace but pauses after every word and misses a cause-and-effect link.",
    [
      "Which instructional move best fits this evidence?",
      "Model phrase boundaries using the causal clause and let the learner reread with expression.",
      "Increase the reading speed target without attending to boundaries.",
      "Focus only on more practice identifying single letter sounds.",
      "Prosody should support meaningful grouping. A fresh passage distinguishes transfer from imitation."
    ],
    [
      "Which response best checks independent transfer?",
      "Group meaningful words and explain a causal link in a new passage.",
      "Beat the time on the practiced passage.",
      "Recite the teacher’s phrase markings.",
      "Prosody should support meaningful grouping. A fresh passage distinguishes transfer from imitation."
    ]
  ],
  "III.G": [
    "Group members are still unsure where to pause in a complex sentence after several speed-focused rereadings.",
    [
      "Which instructional move best fits this evidence?",
      "Model meaningful phrasing, echo read, and fade the marked boundaries.",
      "Add more timed repetitions without a phrasing cue.",
      "Assign isolated flashcards for punctuation names.",
      "A modeled-and-faded routine targets phrasing directly and checks independence."
    ],
    [
      "Which response best checks independent transfer?",
      "Phrase an unmarked sentence and explain how its ideas fit together.",
      "Read the marked sentence again with the class.",
      "Name the punctuation in the original sentence.",
      "A modeled-and-faded routine targets phrasing directly and checks independence."
    ]
  ],
  "III.H": [
    "Lee reads nearly all words accurately but treats indirect speech as one continuous string of words.",
    [
      "Which instructional move best fits this evidence?",
      "Use a short dialogue for guided rereading with character voice and sentence boundaries.",
      "Increase the rate goal before checking phrasing.",
      "Ask Lee to recall the glossary definitions without rereading.",
      "Expressive phrasing supports tracking speaker and meaning when accuracy is already strong."
    ],
    [
      "Which response best checks independent transfer?",
      "Read new dialogue with clear sentence breaks and distinguish who spoke.",
      "Recite the rehearsed dialogue from memory.",
      "Count the lines of speech on the original page.",
      "Expressive phrasing supports tracking speaker and meaning when accuracy is already strong."
    ]
  ],
  "III.I": [
    "Two readers have the same correct-words-per-minute score. One makes decoding substitutions; the other reads accurately but breaks clauses awkwardly.",
    [
      "Which instructional move best fits this evidence?",
      "Record error patterns and phrasing separately before choosing instruction.",
      "Place both readers in the same rate intervention based on the tied score.",
      "Compare punctuation knowledge without examining oral reading.",
      "A single rate score masks different needs. Comparable measures document targeted change."
    ],
    [
      "Which response best checks independent transfer?",
      "Check decoding accuracy and phrase grouping in comparable fresh texts.",
      "Repeat the same passage until both read it more quickly.",
      "Rank readers only by total spelling scores.",
      "A single rate score masks different needs. Comparable measures document targeted change."
    ]
  ],
  "IV.A": [
    "A student predicts an ending from the title and keeps that prediction after a contradictory event.",
    [
      "Which instructional move best fits this evidence?",
      "Model updating a prediction and citing the new event that changes it.",
      "Accept the early prediction without revisiting the text.",
      "Focus on listing character names only.",
      "Comprehension monitoring means revising an interpretation when new evidence conflicts with it."
    ],
    [
      "Which response best checks independent transfer?",
      "Revise a prediction after contradictory evidence in a new story.",
      "Repeat the original prediction more fluently.",
      "Recall the names in the original story.",
      "Comprehension monitoring means revising an interpretation when new evidence conflicts with it."
    ]
  ],
  "IV.B": [
    "During discussion, several learners offer unsupported opinions after a read-aloud.",
    [
      "Which instructional move best fits this evidence?",
      "Rehearse a claim and one clue with a partner before sharing and comparing claims.",
      "Call on faster speakers and record every opinion as equally supported.",
      "Require students to copy the teacher’s interpretation before talking.",
      "Accountable oral discussion surfaces the evidence-to-claim connection and supports participation."
    ],
    [
      "Which response best checks independent transfer?",
      "Explain how a specific detail supports a claim in a new read-aloud discussion.",
      "Repeat the teacher’s claim word for word.",
      "Count how many learners spoke during the old discussion.",
      "Accountable oral discussion surfaces the evidence-to-claim connection and supports participation."
    ]
  ],
  "IV.C": [
    "Students recount explicit text events but miss why a character repeatedly hides a letter.",
    [
      "Which instructional move best fits this evidence?",
      "Think aloud from observable actions to a plausible motive and test it against another clue.",
      "Provide the correct motive before students read.",
      "Ask students to recite the events again without inferring.",
      "Modeling the reasoning bridge turns literal recall into a defensible inference."
    ],
    [
      "Which response best checks independent transfer?",
      "Use two clues to support a possible motive in a different story.",
      "List events from the original text in order.",
      "Write a synonym for the character’s name.",
      "Modeling the reasoning bridge turns literal recall into a defensible inference."
    ]
  ],
  "IV.D": [
    "After modeling how to identify a topic sentence, a group can point to the first line but misses the central idea when it appears at the end.",
    [
      "Which instructional move best fits this evidence?",
      "Model comparing the details with a possible central idea regardless of its position.",
      "Reteach that the first sentence is always the central idea.",
      "Have students copy all first sentences in the text.",
      "Explicit instruction should name the reasoning and show it works beyond the original layout."
    ],
    [
      "Which response best checks independent transfer?",
      "State a central idea and connect it to details in a passage organized differently.",
      "Identify the first sentence of the practiced paragraph.",
      "Echo the class’s original central-idea sentence.",
      "Explicit instruction should name the reasoning and show it works beyond the original layout."
    ]
  ],
  "IV.E": [
    "A learner says “this makes no sense” and rereads the same confusing line without changing strategies.",
    [
      "Which instructional move best fits this evidence?",
      "Model identifying the unclear reference and rereading surrounding sentences to resolve it.",
      "Require repeated reading at the same speed without a purpose.",
      "Skip the entire section and answer with background knowledge alone.",
      "Monitoring includes identifying the source of confusion and checking whether a repair worked."
    ],
    [
      "Which response best checks independent transfer?",
      "Locate a new confusion, select a repair, and explain what changed.",
      "Reread the original sentence faster.",
      "Name the page of the confusing passage.",
      "Monitoring includes identifying the source of confusion and checking whether a repair worked."
    ]
  ],
  "IV.F": [
    "A learner names the setting but calls the setting the theme because it appears in many scenes.",
    [
      "Which instructional move best fits this evidence?",
      "Model how setting shapes events, then infer a broader message from repeated choices and consequences.",
      "Ask the learner to identify more places in the same story.",
      "Give a thematic statement to memorize before reading another story.",
      "A theme is a general meaning supported by patterns, while setting is a story element."
    ],
    [
      "Which response best checks independent transfer?",
      "Support a broader message with related events from a new story.",
      "List locations from the original story.",
      "Copy the given theme without citing events.",
      "A theme is a general meaning supported by patterns, while setting is a story element."
    ]
  ],
  "IV.G": [
    "Students can list steps from a process article but misread a second article that compares two processes.",
    [
      "Which instructional move best fits this evidence?",
      "Teach how comparison signal words and paired categories organize a text.",
      "Use the same event timeline for both articles without revision.",
      "Treat all headings as chronological clues.",
      "Recognizing informational structure directs the reader to different relationships."
    ],
    [
      "Which response best checks independent transfer?",
      "Create a paired comparison for a fresh article and cite its clues.",
      "Recite the steps from the first article.",
      "Copy the second article’s title.",
      "Recognizing informational structure directs the reader to different relationships."
    ]
  ],
  "IV.H": [
    "Students put cause, evidence, and outcome into the same organizer cell.",
    [
      "Which instructional move best fits this evidence?",
      "Model a flow with labeled cause and effect boxes and attach evidence to the matching link.",
      "Use a vocabulary web with all terms around the title.",
      "Have students duplicate the same sentence into every box.",
      "An organizer works when its structure represents the reasoning in the text."
    ],
    [
      "Which response best checks independent transfer?",
      "Place a new case’s cause and outcome separately and cite the linking evidence.",
      "Copy the original organizer from the board.",
      "List important terms without showing relationships.",
      "An organizer works when its structure represents the reasoning in the text."
    ]
  ],
  "IV.I": [
    "A class accepts an unsigned site’s prediction because it has a polished interactive graph.",
    [
      "Which instructional move best fits this evidence?",
      "Trace the source, examine the graph’s scale and evidence, and compare an independent account.",
      "Judge reliability by image quality and length.",
      "Accept the first result and average its claims with other sites.",
      "Digital evaluation examines evidence and provenance, not production quality or repetition."
    ],
    [
      "Which response best checks independent transfer?",
      "Evaluate a different claim using a source check and a second independent record.",
      "Find another copy of the same graph.",
      "Describe the original website’s colors.",
      "Digital evaluation examines evidence and provenance, not production quality or repetition."
    ]
  ],
  "IV.J": [
    "Learners understand events in a read-aloud but cannot write a summary of a similar text independently.",
    [
      "Which instructional move best fits this evidence?",
      "Model writing a brief gist from the spoken retell, then guide and fade the written structure.",
      "Have learners copy a full summary before every reading.",
      "Insist on silent independent writing before any modeling.",
      "Reading-to-writing support makes the selection and organization of ideas visible before independence."
    ],
    [
      "Which response best checks independent transfer?",
      "Write a new concise summary with major events and no frame.",
      "Repeat the original retell with the teacher.",
      "Copy an accurate summary of the practiced text.",
      "Reading-to-writing support makes the selection and organization of ideas visible before independence."
    ]
  ],
  "IV.K": [
    "A class answers explicit questions accurately but attributes a character’s conclusion to the narrator.",
    [
      "Which instructional move best fits this evidence?",
      "Assess perspective with brief text-based prompts and teach how to track whose words express a view.",
      "Use only a count of reading errors to explain the problem.",
      "Assign more literal comprehension questions before assessing perspective.",
      "Separate what readers retrieve from how they attribute information to a speaker."
    ],
    [
      "Which response best checks independent transfer?",
      "Identify perspective and cite a telltale line in an unfamiliar text.",
      "Locate the original character’s name.",
      "Sort words from the passage by syllable count.",
      "Separate what readers retrieve from how they attribute information to a speaker."
    ]
  ],
  "IV.L": [
    "A small group benefits from previewing vocabulary, while other students need no preview to reason from the same evidence.",
    [
      "Which instructional move best fits this evidence?",
      "Provide focused vocabulary access while keeping the common evidence-based reasoning goal.",
      "Give students with vocabulary needs only isolated word-matching tasks.",
      "Require one identical support routine for every learner.",
      "Differentiation changes supports to reach a shared learning target and checks the target itself."
    ],
    [
      "Which response best checks independent transfer?",
      "Compare claims and supporting details on a new task with appropriate access.",
      "Compare how many previewed words were copied.",
      "Count how often each learner used the glossary.",
      "Differentiation changes supports to reach a shared learning target and checks the target itself."
    ]
  ],
  "IV.M": [
    "Readers remember one author’s claim but include conflicting facts from a second source without labeling their origin.",
    [
      "Which instructional move best fits this evidence?",
      "Build a source-by-claim chart and teach students to explain disagreements using attributed evidence.",
      "Combine notes from both texts into one unlabeled list.",
      "Choose the clearer text and discard the conflicting data.",
      "Source comparison and synthesis depend on tracking where evidence comes from and how sources relate."
    ],
    [
      "Which response best checks independent transfer?",
      "Synthesize a new pair of texts while attributing each key piece of evidence.",
      "List the titles of the original texts.",
      "Copy one quote from each source without connecting them.",
      "Source comparison and synthesis depend on tracking where evidence comes from and how sources relate."
    ]
  ],
  "V.A": [
    "A writer has rich ideas in oral rehearsal, but slow handwriting leaves several details off the page.",
    [
      "Which instructional move best fits this evidence?",
      "Support transcription separately and compare the message produced with and without that barrier.",
      "Conclude the student cannot develop ideas because the draft is short.",
      "Score handwriting and idea development together as one trait.",
      "Separating transcription and composition measures identifies the appropriate next support."
    ],
    [
      "Which response best checks independent transfer?",
      "Compare independent writing growth in idea detail and transcription on fresh prompts.",
      "Count the student’s oral details only.",
      "Rank the visual appearance of the original page.",
      "Separating transcription and composition measures identifies the appropriate next support."
    ]
  ],
  "V.B": [
    "A learner corrects spelling in a draft but leaves the order of reasons confusing.",
    [
      "Which instructional move best fits this evidence?",
      "Model revising the sequence of reasons before editing sentence-level errors.",
      "Have the learner correct punctuation again first.",
      "Rewrite the order for the learner without demonstrating the thinking.",
      "Revision changes meaning and structure. Editing addresses surface conventions."
    ],
    [
      "Which response best checks independent transfer?",
      "Reorder reasons and explain the new sequence in an independent draft.",
      "Recopy the revised original paragraph neatly.",
      "Spell the topic words from the draft.",
      "Revision changes meaning and structure. Editing addresses surface conventions."
    ]
  ],
  "V.C": [
    "A science explanation uses an opinion-writing frame that asks for personal preferences.",
    [
      "Which instructional move best fits this evidence?",
      "Teach how an informative explanation states a process and connects causes and outcomes.",
      "Use the opinion frame and grade enthusiasm.",
      "Replace the frame with a narrative plot diagram.",
      "Purpose and genre shape the structure and evidence a writer needs."
    ],
    [
      "Which response best checks independent transfer?",
      "Use relevant process details to explain a fresh science example.",
      "List personal preferences about the original topic.",
      "Copy the features of an opinion paragraph.",
      "Purpose and genre shape the structure and evidence a writer needs."
    ]
  ],
  "V.D": [
    "Students add personal praise in shared comments but do not identify changes a partner could make.",
    [
      "Which instructional move best fits this evidence?",
      "Model private criterion-based feedback and ask authors to log the revision they chose.",
      "Increase the required number of public comments.",
      "Allow partners to edit the draft without documenting changes.",
      "Digital feedback should support actionable, responsible revision while keeping the author in control."
    ],
    [
      "Which response best checks independent transfer?",
      "Use a criterion to propose a change and revise a fresh shared draft.",
      "Count the total comments in the original document.",
      "Apply every partner suggestion automatically.",
      "Digital feedback should support actionable, responsible revision while keeping the author in control."
    ]
  ],
  "V.E": [
    "A student writes “The plant grew fast it got more light” in several explanations.",
    [
      "Which instructional move best fits this evidence?",
      "Model combining clauses with a conjunction that states the relationship.",
      "Have the student underline spelling words in the sentence.",
      "Replace all complex ideas with single noun labels.",
      "Sentence work links grammar and meaning and checks application in unfamiliar writing."
    ],
    [
      "Which response best checks independent transfer?",
      "Combine two new ideas with a connector that preserves their meaning.",
      "Copy the teacher’s repaired plant sentence.",
      "Name the first noun in the original sentence.",
      "Sentence work links grammar and meaning and checks application in unfamiliar writing."
    ]
  ],
  "V.F": [
    "A writer gives three reasons for a claim, but two reasons repeat the claim using synonyms.",
    [
      "Which instructional move best fits this evidence?",
      "Model adding concrete evidence and explaining how it supports each reason.",
      "Ask for a higher word count using the same reasons.",
      "Count transition words as evidence of elaboration.",
      "Elaboration requires adding distinct supporting details and showing their relevance."
    ],
    [
      "Which response best checks independent transfer?",
      "Add a specific example and explanation to a new argument.",
      "Rephrase the original claim with different words.",
      "List transition words apart from a draft.",
      "Elaboration requires adding distinct supporting details and showing their relevance."
    ]
  ],
  "V.G": [
    "Students quote exact lines without indicating who made each claim.",
    [
      "Which instructional move best fits this evidence?",
      "Model paraphrasing and introducing each source before using its ideas.",
      "Ask for more quotations without attribution.",
      "Combine several claims into a single line without source names.",
      "Clear attribution and genuine paraphrase distinguish the writer’s voice from the source."
    ],
    [
      "Which response best checks independent transfer?",
      "Paraphrase and attribute evidence from an unfamiliar source.",
      "Highlight quotations in the original draft.",
      "Copy a source’s title at the bottom only.",
      "Clear attribution and genuine paraphrase distinguish the writer’s voice from the source."
    ]
  ],
  "V.H": [
    "A learner spells last week’s list correctly but still omits endings in independent writing.",
    [
      "Which instructional move best fits this evidence?",
      "Find the pattern in current writing and teach the ending in new meaningful sentences.",
      "Repeat the memorized list without checking writing.",
      "Average the list and writing scores before deciding which pattern to teach.",
      "Transfer checks for the spelling pattern in unfamiliar words and authentic use."
    ],
    [
      "Which response best checks independent transfer?",
      "Use new words with the same ending in dictation and independent writing.",
      "Repeat the list with the same cue.",
      "Count every correct vowel in the original sentences.",
      "Transfer checks for the spelling pattern in unfamiliar words and authentic use."
    ]
  ],
  "V.I": [
    "Two drafts show accurate conventions. One gives strong evidence; the other lists unrelated details.",
    [
      "Which instructional move best fits this evidence?",
      "Score conventions and evidence use separately and give the second writer feedback on relevance.",
      "Use spelling alone to rank the drafts.",
      "Increase draft length requirements for both writers.",
      "An analytic assessment makes the instructional need visible and tracks that feature over time."
    ],
    [
      "Which response best checks independent transfer?",
      "Apply the same evidence criterion to comparable new drafts.",
      "Count all details in the original writing without judging fit.",
      "Use word count as the sole follow-up measure.",
      "An analytic assessment makes the instructional need visible and tracks that feature over time."
    ]
  ],
  "VI.A": [
    "A child segments words orally, but spells mist as mit and fast as fat while producing both blends in conversation.",
    [
      "Which instructional move best fits this evidence?",
      "Teach how to map each consonant in final clusters, comparing words the learner can already segment.",
      "Give broad oral segmentation practice before examining spelling.",
      "Teach final-e patterns because the error occurs near the end.",
      "Cite oral strengths and spelling errors separately, then match instruction and follow-up to the print need."
    ],
    [
      "Which response best checks independent transfer?",
      "Read and spell unfamiliar final-cluster words independently.",
      "Repeat an original oral segmentation item.",
      "Copy mist and fast from a model.",
      "Cite oral strengths and spelling errors separately, then match instruction and follow-up to the print need."
    ]
  ],
  "VI.B": [
    "An accurate reader repeats two important facts but gives a main idea that covers only one paragraph.",
    [
      "Which instructional move best fits this evidence?",
      "Model testing a candidate central idea against details from separate paragraphs.",
      "Assign word recognition alone because the text contains unfamiliar vocabulary.",
      "Give the central idea and ask for copying before every task.",
      "The strongest instructional case ties specific evidence to a routine that addresses synthesis."
    ],
    [
      "Which response best checks independent transfer?",
      "Propose and justify a central idea using multiple paragraphs of fresh text.",
      "Repeat the first fact from the original passage.",
      "Read the same passage faster.",
      "The strongest instructional case ties specific evidence to a routine that addresses synthesis."
    ]
  ],
  "VI.C": [
    "A reader explains an inference after hearing the text, but misses it when independently reading untaught vowel patterns.",
    [
      "Which instructional move best fits this evidence?",
      "Provide access for the inference task and separately teach and measure decoding of the patterns.",
      "Replace the inference goal with spelling only.",
      "Judge comprehension exclusively from the unsupported decoding task.",
      "A differentiated plan preserves the reasoning goal and collects separate evidence about word reading."
    ],
    [
      "Which response best checks independent transfer?",
      "Check evidence-based inference with permitted access and decoding on new printed words.",
      "Use a single combined score to decide whether both skills improved.",
      "Ask the student to memorize the original inference.",
      "A differentiated plan preserves the reasoning goal and collects separate evidence about word reading."
    ]
  ],
  "All.A": [
    "An initial screening result flags risk, and a second brief probe reveals a specific gap in blending.",
    [
      "Which instructional move best fits this evidence?",
      "Use the screening to flag risk and the focused probe to decide what to teach.",
      "Treat both scores as final evidence of yearly proficiency.",
      "Ignore the probe and group solely by the composite.",
      "The use of the evidence defines the assessment decision, and progress requires comparable measures."
    ],
    [
      "Which response best checks independent transfer?",
      "Compare repeated blending probes of similar difficulty after instruction.",
      "Compare a blending probe with a writing fluency score.",
      "Repeat the exact modeled word and count it as independent.",
      "The use of the evidence defines the assessment decision, and progress requires comparable measures."
    ]
  ],
  "All.B": [
    "A dictation sample and reading probe suggest different needs for the same group of learners.",
    [
      "Which instructional move best fits this evidence?",
      "Check patterns in both tasks and plan instruction around the most clearly supported need.",
      "Average both totals and select one strategy solely by that number.",
      "Ignore the lower score as measurement error without reviewing the items.",
      "Multiple measures can clarify what students know and where performance diverges."
    ],
    [
      "Which response best checks independent transfer?",
      "Use comparable fresh reading and dictation evidence to adjust the next lesson.",
      "Repeat both originals after teaching their exact answers.",
      "Check only how many students completed the worksheet.",
      "Multiple measures can clarify what students know and where performance diverges."
    ]
  ],
  "All.C": [
    "Readers improved on a practiced passage but did not improve on a comparable unfamiliar passage.",
    [
      "Which instructional move best fits this evidence?",
      "Keep the positive practice result and check transfer before reducing support.",
      "End support because the practiced passage score improved.",
      "Trade both readings for a spelling quiz to make the assessment harder.",
      "A teaching response should depend on growth that carries to comparable independent work."
    ],
    [
      "Which response best checks independent transfer?",
      "Use new comparable text and score the same target over several checks.",
      "Repeat the practiced passage until its score rises again.",
      "Use much harder passages and compare the raw totals directly.",
      "A teaching response should depend on growth that carries to comparable independent work."
    ]
  ],
  "All.D": [
    "A family sees that a student’s phonics score rose but does not know what the student can now do.",
    [
      "Which instructional move best fits this evidence?",
      "Describe the skill, give a concrete student example, and explain the next check in plain language.",
      "Provide only the percentile rank and a technical label.",
      "Share another student’s score as a comparison.",
      "Clear private communication connects data to observable learning and the next action."
    ],
    [
      "Which response best checks independent transfer?",
      "Explain what a successful fresh response would look like and report it privately.",
      "Send the original item sequence to the entire class.",
      "Change the goal without describing prior progress.",
      "Clear private communication connects data to observable learning and the next action."
    ]
  ],
  "All.E": [
    "A digital reading measure uses automatic captions that reveal the words a student is supposed to decode.",
    [
      "Which instructional move best fits this evidence?",
      "Disable the answer-revealing feature for decoding while preserving allowed access for other tasks.",
      "Keep captions on and treat word recognition as independent.",
      "Remove all assistive supports from every form of literacy assessment.",
      "Choose digital supports according to the measured construct, and record conditions before interpreting scores."
    ],
    [
      "Which response best checks independent transfer?",
      "Compare fresh items under conditions that preserve the decoding target.",
      "Compare supported copying with unsupported decoding as the same measure.",
      "Use dashboard totals across every activity without checking conditions.",
      "Choose digital supports according to the measured construct, and record conditions before interpreting scores."
    ]
  ]
};

function praxis5205FreshScore(record) {
  if (!record) return "Fresh check not yet completed.";
  return "Latest fresh check" + (record.variant ? " (" + record.variant + ")" : "") + ": " + record.right + " of " + record.total + " correct. " +
    (record.right === record.total
      ? "Compare your reasoning on the other case."
      : "Revisit the lesson before trying the other case.");
}

function praxisFreshComparison(record) {
  return ["A","B"].flatMap(variant => {
    const score = record?.cases?.[variant];
    return score ? ["Case " + variant + " · " + score.right + " of " + score.total + " correct."] : [];
  }).join(" ");
}

function praxis5205FreshPlanLink(topic) {
  const entry = [...literacyTopicByExam["praxis-5205"].values()].find(item => item.path === topic.route);
  if (!entry) return "";
  const record = literacyTopicRecord("praxis-5205", entry.id).freshCheck;
  return `<div>${diagnosticStudyLink(entry.path + "/fresh-check", "Fresh Check for " + entry.title)}
    <p class="meta">${html(praxis5205FreshScore(record))}</p></div>`;
}

function praxis5205FreshCheckPage(section, topic, alternate = false) {
  const [id, title] = topic;
  const [scenario, ...questions] = (alternate ? praxis5205AlternateFreshCases : praxis5205FreshCases)[id];
  const lesson = praxis5205TopicPath(section, id);
  const last = literacyTopicRecord("praxis-5205", id).freshCheck;
  return `<article class="narrow">
    <a class="breadcrumb" href="#${html(lesson)}">Back to ${html(title)}</a>
    ${intro("Fresh Check for " + title, "Apply the lesson to a new classroom case. Answer both questions before checking your reasoning.")}
    <section class="lesson">
      <h2>Classroom Case ${alternate ? "B" : "A"}</h2>
      <p>${html(scenario)}</p>
      <form data-praxis-fresh-check="${html(id)}" data-fresh-variant="${alternate ? "B" : "A"}" class="concept-check">
        ${questions.map(([prompt], index) => `<fieldset>
          <legend>${index + 1}. ${html(prompt)}</legend>
          ${shuffled([1, 2, 3]).map(choice => `<p><label>
            <input type="radio" name="fresh-${index}" value="${choice}" required> ${html(questions[index][choice])}
          </label></p>`).join("")}
        </fieldset>`).join("")}
        <div class="actions"><button type="submit" class="button primary">Check My Reasoning</button></div>
      </form>
      <section class="subsection" aria-labelledby="praxis-fresh-result-heading">
        <h2 id="praxis-fresh-result-heading" tabindex="-1">Fresh Check Result</h2>
        <p data-praxis-fresh-score role="status">${html(praxis5205FreshScore(last))}</p>
        <ol data-praxis-fresh-feedback class="refs" hidden></ol>
        <p data-fresh-comparison>${html(praxisFreshComparison(last))}</p>
        <p class="meta">Use the other case to check the same skill with a different learner and evidence.</p>
      </section>
    </section>
    <nav class="actions subsection" aria-label="Fresh Check navigation">
      ${button(alternate ? "Try Case A" : "Try Alternate Case B", lesson + "/fresh-check" + (alternate ? "" : "/alternate"), true)}
      ${button("Review the Lesson", lesson)}
      ${button("Open My Study Plan", praxisReadingRoute + "/progress")}
    </nav>
  </article>`;
}

document.addEventListener("submit", event => {
  const form = event.target.closest("[data-praxis-fresh-check]");
  if (!form) return;
  event.preventDefault();
  const id = form.dataset.praxisFreshCheck;
  const variant = form.dataset.freshVariant;
  const [, ...questions] = (variant === "B" ? praxis5205AlternateFreshCases : praxis5205FreshCases)[id];
  const answers = new FormData(form);
  const choices = questions.map((_, index) => Number(answers.get("fresh-" + index)));
  if (choices.some(choice => ![1, 2, 3].includes(choice))) return;
  const result = { right: choices.filter(choice => choice === 1).length, total: questions.length };
  const last = literacyTopicRecord("praxis-5205", id).freshCheck;
  const record = {...result, variant, cases: {...last?.cases, [variant]: result}};
  if (last && !last.variant && variant === "B") record.cases.A = {right:last.right,total:last.total};
  saveLiteracyTopic("praxis-5205", id, { freshCheck: record });
  const section = form.parentElement;
  const feedback = section.querySelector("[data-praxis-fresh-feedback]");
  feedback.innerHTML = questions.map(([prompt, correct, , , why], index) => `<li>
    <h3>${html(prompt)}</h3>
    <p>${choices[index] === 1 ? "Correct." : "Incorrect."} Your answer was ${html(questions[index][choices[index]])}</p>
    ${choices[index] === 1 ? "" : `<p><strong>Correct answer.</strong> ${html(correct)}</p>`}
    <p>${html(why)}</p>
  </li>`).join("");
  feedback.hidden = false;
  section.querySelector("[data-praxis-fresh-score]").textContent = praxis5205FreshScore(record);
  section.querySelector("[data-fresh-comparison]").textContent = praxisFreshComparison(record);
  section.querySelector("#praxis-fresh-result-heading").focus();
});

"use strict";

// Each case supplies the scenario, interpretation, instruction, transfer evidence, and rationale.
const nes890TopicQuizCases = {
  "0001.1": [
    ["A pupil pairs hat with cat by ear.", "Spoken rhyme awareness", "Say and emphasize the shared ending sound, then offer a fresh rhyme pair", "Chooses the word rhyming with pen from three spoken options", "The match is based on the shared ending sound in spoken words."],
    ["A child taps fish into /f/ /ĭ/ /sh/ without print.", "Phoneme segmentation", "Use one token for each spoken sound, including /sh/", "Segments the three phonemes in dish without letters", "The units are individual sounds, independent of the number of printed letters."],
    ["A pupil looks at m and says /m/.", "A grapheme–phoneme correspondence", "Sort known letter tiles by their spoken sounds", "Chooses the grapheme t for /t/ from taught tiles", "The response links a printed symbol to a speech sound."],
    ["The class claps the parts of banana.", "Syllable awareness", "Model one clap for each spoken beat", "Claps three beats for another familiar three-syllable word", "The units are syllables and may contain several phonemes."],
    ["A pupil hears /s/ /ă/ /t/ and says sat.", "Oral phoneme blending", "Sweep counters together while combining individual spoken sounds", "Combines /m/ /ă/ /p/ without seeing letters", "Separate phonemes are combined into one spoken word."]
  ],
  "0001.2": [
    ["A child counts three parts in We saw birds.", "Spoken word segmentation", "Use a token for each word in a sentence", "Counts the words in I like cold milk", "Whole words are the units being separated."],
    ["A child cannot combine /s/ with /un/ to say sun.", "Onset–rime blending", "Combine the first sound with the remaining spoken chunk", "Blends /m/ plus /ap/ to say map", "The second chunk includes the vowel and final sound."],
    ["A child recognizes that moon and mouse start alike.", "Alliteration with attention to the onset", "Sort spoken words by their initial sound", "Groups sun and sock by the same opening sound", "The match is at the beginning, while rhyme concerns the ending."],
    ["A child can isolate /p/ in pan but cannot say pan without /p/.", "Phoneme deletion", "Model removing the first token and saying the remainder", "Says at when asked to say sat without /s/", "The task demands removing a sound rather than identifying it."],
    ["A child can add /s/ to top but cannot change /m/ in map to /t/.", "Phoneme substitution", "Replace one sound token and blend the revised sequence", "Changes /s/ in sip to /t/ and says tip", "One existing phoneme is replaced, preserving the other sounds."]
  ],
  "0001.3": [
    ["During modeling the teacher pronounces /t/ as tuh and students blend in an extra vowel.", "Clean consonant production", "Model the stop consonant briefly without adding a vowel", "Joins /t/ /ă/ /p/ without inserting a vowel", "The inserted sound can interfere with blending the intended sequence."],
    ["A child segments shop accurately immediately after a teacher model.", "Independent segmentation is unverified", "Give an unfamiliar oral example without a model", "Segments fresh ship with one counter per sound", "Copying a model does not isolate the child’s independent skill."],
    ["A novice loses the first sound before saying the whole word.", "Continuous oral blending", "Stretch a sustainable onset and slide into the vowel", "Blends /m/ /ĕ/ /t/ without losing the first phoneme", "Connecting sounds reduces the demand of holding separated sounds in memory."],
    ["A child uses four counters for wish.", "Representing one counter per phoneme", "Model the single sound /sh/ and recount all three", "Uses three counters for fish without a prompt", "The two-letter spelling of /sh/ is irrelevant to the oral sound count."],
    ["A student consistently drops /l/ from initial clusters in oral segmentation.", "Attention to both consonant sounds", "Stretch and contrast lip and slip, then guide segmentation", "Segments all four sounds in an untaught word like sled", "The recurring omissions locate a specific sound-position need."]
  ],
  "0001.4": [
    ["A child points to an illustration while pretending to read the words.", "Distinguishing the printed message from the picture", "Point to the line while rereading the same message", "Shows where to look for the words in a new book", "Illustrations communicate information, but the sequence of spoken words is represented by print."],
    ["A child points to the last English word on a line to start reading.", "Print directionality", "Model left-to-right tracking and where to start", "Points to the first word of a new line", "The problem concerns where English print begins."],
    ["A child reaches the right margin and stays there.", "Return sweep", "Demonstrate moving to the left of the next line", "Moves from the end of line one to the start of line two", "The student needs to track the transition between lines."],
    ["A child taps twice under picnic in one written sentence.", "One spoken word corresponding to one printed word", "Point once to each bounded printed word during shared reading", "Tracks a sentence containing another multisyllabic word", "Two spoken syllables can belong to a single printed word."],
    ["A pupil says tip and pit are the same because the letters match.", "Order of letters in printed words", "Rearrange the same tiles and compare the resulting sequences", "Distinguishes on and no by their letter order", "The identity of a printed word depends on sequence as well as its letters."]
  ],
  "0001.5": [
    ["A pupil points to m on request but cannot name it when shown.", "Letter-name retrieval", "Present the grapheme, model its name, and fade the cue", "Names m in a shuffled set without prompting", "Recognition from a spoken cue does not establish independent naming."],
    ["A student names uppercase B but does not recognize b.", "Uppercase and lowercase matching", "Compare and match upper- and lowercase examples across fonts", "Matches B with b among visually similar letters", "The two cases have different shapes but represent the same letter."],
    ["A pupil names n but begins writing it at inconsistent places.", "Letter formation", "Model the starting point and stroke order, then fade tracing", "Writes a legible n from dictation without a model", "Naming is secure in this sample, while production of the form is the concern."],
    ["A pupil confuses b and d in a letter sort.", "Visual discrimination", "Compare each letter’s orientation using consistent cues", "Sorts fresh b and d examples without an adult cue", "The marked errors involve visually similar graphemes."],
    ["A student writes t accurately and calls it t but supplies /m/ for its sound.", "Letter–sound retrieval", "Connect t to /t/ using a key word and spaced review", "Supplies /t/ when shown t in a mixed set", "Name and formation evidence do not establish the sound correspondence."]
  ],
  "0001.6": [
    ["A learner chooses a letter only by its shape and cannot provide its sound.", "Linking the grapheme to speech", "Teach m with /m/ in a known spoken word", "Chooses m when hearing /m/", "The alphabetic link requires representing a speech sound."],
    ["A pupil uses two sound boxes for sh in shop.", "Multiple letters representing one sound", "Place the single grapheme sh in the first sound box", "Maps sh into one box in a new known example", "The digraph represents one phoneme."],
    ["A child reverses the sounds when spelling sat.", "Representing sounds in sequence", "Map /s/ /ă/ /t/ in order, then place the letter tiles", "Writes the ordered graphemes for mat from dictation", "The spelling represents the order of the spoken phonemes."],
    ["A pupil knows /ā/ but assumes it can only be written with a_e.", "Multiple spellings for a phoneme", "Compare a_e with ai in selected words", "Sorts familiar long-a words by their spelling", "One phoneme can be represented by different graphemes."],
    ["A learner reads mat aloud but omits a when writing it.", "Retrieving a grapheme during encoding", "Segment the spoken word and fill the vowel box explicitly", "Represents the medial short-a sound in a new word", "Writing requires retrieving the spelling, even when reading is successful."]
  ],
  "0001.7": [
    ["A learner names em, ay, tee when attempting mat.", "Using sounds to decode a word", "Model /m/ /ă/ /t/ and blend through the sequence", "Reads a fresh CVC word from its sounds", "Letter names alone do not produce the target pronunciation."],
    ["A student pauses so long between sounds that they forget the first one.", "Continuous blending", "Stretch /m/ into the following vowel before adding the last sound", "Blends a new word without losing its first sound", "A continuous sweep reduces avoidable memory demands."],
    ["A child reads mat as ma.", "Blending through the final consonant", "Sweep the finger through t and blend all three sounds", "Retains final consonants in fresh CVC words", "The first two sounds alone leave part of the spelling unused."],
    ["A learner starts to blend pit but cannot recall short i.", "Retrieval of a prerequisite correspondence", "Briefly reteach the i–/ĭ/ link before blending again", "Supplies short i and blends a different i word", "The blending attempt is blocked by an unavailable sound."],
    ["A reader says each sound in sat, then guesses sit.", "Preserving the vowel during whole-word blending", "Contrast sat and sit and slide through the complete word", "Produces the correct vowel when reading both patterns in mixed order", "The student must keep the pronunciation tied to the spelling throughout blending."]
  ],
  "0001.8": [
    ["A child labels a tent drawing TT.", "Early sound representation with missing internal sounds", "Affirm the message, stretch tent, and map the medial sounds together", "Attempts a vowel and medial consonant in another label", "The letters give evidence about which parts of the word were represented."],
    ["A student describes a drawing fluently but provides no written label.", "Linking oral expression to writing", "Rehearse the message aloud and co-write one meaningful label", "Produces a label that represents part of an independently spoken word", "The oral account is a resource for connecting speech with print."],
    ["A child writes B for bus.", "Attention to the beginning phoneme", "Model stretching bus and identifying the remaining sounds", "Represents more than the first sound in another familiar label", "The spelling shows some mapping, while the final and medial sounds remain absent."],
    ["A pretend restaurant has pictures but no printed signs or menus.", "Writing for a developmentally meaningful purpose", "Co-create a menu with student-generated labels", "Uses print or developmental spelling to communicate a menu item", "Authentic purposes give children a reason to link spoken labels and print."],
    ["A teacher erases all developmental spellings before discussing the child’s idea.", "Using invented spelling as assessment evidence", "Preserve the message and teach one next spelling connection", "Applies the new connection to a fresh meaningful word", "An original attempt reveals what the learner currently hears and represents."]
  ],
  "0001.9": [
    ["A newcomer misses rhyme items containing unfamiliar English words.", "Possible vocabulary and learning-opportunity effect", "Check word familiarity and gather home-language information", "Repeats the task successfully with familiar spoken items after support", "Unknown vocabulary can confound a sound-awareness interpretation."],
    ["A child misses letter sounds that were taught during an extended absence.", "Interrupted opportunity to learn", "Provide the missed instruction and assess response", "Improves on fresh examples after accessible teaching", "Performance on previously untaught correspondences cannot isolate a skill deficit."],
    ["A learner misses oral directions consistently when seating moves far from the teacher.", "Possible sensory or environmental access factor", "Check auditory access and consult relevant supports before retesting", "Responds to comparable directions when access is restored", "The setting changes the child’s access to the task."],
    ["A pupil completes every blending task immediately and explains the method.", "Need for appropriately challenging extension", "Sample sound manipulation with clusters or a less practiced position", "Applies the more complex task independently", "Quick accurate performance supports testing what the learner can do next."],
    ["A student continues making the same errors after accessible instruction on comparable tasks.", "Need for multiple sources of follow-up evidence", "Gather targeted probes and consult specialists and caregivers", "Shows a consistent pattern across appropriate measures", "Repeated difficulty merits closer assessment while leaving diagnosis open."]
  ],
  "0001.10": [
    ["A shared reading lesson explores which animals live near a pond.", "Integrating background knowledge with oral language", "Preview habitat words, read aloud, discuss and jointly label a diagram", "Uses a target word accurately to explain a new animal’s habitat", "The activity connects disciplinary knowledge, talk, print, and writing."],
    ["A teacher reads a predictable sentence aloud as children watch the print.", "Connecting oral and written language in shared reading", "Track the printed words and invite children to join the repeated line", "Matches speech to printed words in a comparable sentence", "The focus is on how the spoken message aligns with visible text."],
    ["Children hear a story about a lost pet and provide one-word answers.", "Expanding oral expression during interactive reading", "Ask how the character solved the problem and prompt a full explanation", "Explains a new event in a connected oral sentence", "Open discussion develops the language students can later use in reading and writing."],
    ["A class observes seeds sprouting and wants to record the change.", "Integrating speaking, listening, and writing", "Rehearse an observation orally, co-write it, then add independent labels", "Writes or labels a second relevant observation", "Writing preserves and organizes ideas developed through concrete observation and talk."],
    ["A class knows many weather words orally but rarely encounters them in print.", "Connecting oral knowledge to independent reading", "Revisit the words in shared text and provide accessible independent reading", "Explains a known weather word encountered in new print", "Purposeful text exposure connects familiar spoken words to printed forms."]
  ],
  "0001.11": [
    ["A bilingual learner knows how to segment familiar home-language words but hesitates with unfamiliar English vocabulary.", "Preserving the sound target while reducing vocabulary load", "Teach the names first and use familiar oral items", "Segments unfamiliar combinations of known spoken words or sounds independently", "Familiar words help separate sound awareness from vocabulary access."],
    ["A reader omits the last phoneme consistently in oral tasks.", "Intensive practice on a precise phonemic need", "Model final-sound isolation and provide guided, immediate feedback", "Isolates final sounds in fresh oral examples", "The repeated position pattern supports focused rather than general practice."],
    ["A learner tracks words but loses the next line during shared reading.", "Differentiated instruction on the return sweep", "Model and cue the transition to the next line, then remove the cue", "Tracks the next line independently in a new text", "The learner already shows some print tracking, allowing a narrow target."],
    ["A student retrieves most sounds but confuses /f/ and /v/ links to print.", "Targeted alphabetic practice", "Contrast the sounds and map them to the two taught graphemes", "Selects f or v accurately in fresh taught-pattern words", "The error pattern points to a specific sound–spelling distinction."],
    ["A student segments basic words readily and asks for harder examples.", "Extension without changing the broader learning goal", "Introduce a four-phoneme cluster word or a substitution challenge", "Manipulates a sound in a previously unseen oral example", "Increasing complexity extends mastery while retaining the sound-awareness focus."]
  ],
  "0002.1": [
    ["A child reads damp correctly but uses it to mean dripping wet.", "Meaning of a correctly decoded word", "Contrast a damp cloth and a soaked one", "Explains damp in a fresh weather sentence", "Accurate pronunciation does not establish precise meaning."],
    ["A child says the meaning of clap but reads printed clap as cap.", "Decoding a known spoken word", "Map each phoneme and blend through cl", "Reads a fresh initial-cluster word without a cue", "The oral word is known, while the print reading omits a consonant."],
    ["A learner reads bike but writes bik.", "Retrieval of the spelling during encoding", "Contrast bik with bike and dictate a new final-e word", "Spells a fresh long-i final-e item independently", "Recognizing a grapheme pattern and retrieving it for spelling are different demands."],
    ["A student decodes unfamiliar basins and has never encountered its spoken meaning.", "Connecting a decoded form to oral vocabulary", "Show and discuss several kinds of basin", "Uses basin appropriately after reading it in another passage", "Accurate decoding needs meaning knowledge to support comprehension."],
    ["A pupil reads bank correctly but interprets the river bank as a building.", "Selecting the appropriate word sense", "Compare examples of both meanings and reread the sentence", "Uses surrounding details to choose the sense in a new passage", "The pronunciation is secure, while the interpretation of a multiple-meaning word is not."]
  ],
  "0002.2": [
    ["Novice readers know six useful consonants and short a.", "Building many words with dependable patterns", "Use the known correspondences to build and read CVC words", "Reads a new CVC combination of the taught sounds", "A small productive sound set supports substantial immediate decoding practice."],
    ["Students read taught CVC words and are ready for a common one-sound pair.", "Introducing a common digraph", "Teach sh explicitly while continuing short-vowel review", "Reads shop and fresh sh words alongside CVC words", "The group has the vowel and consonant prerequisites for the new pattern."],
    ["A needed high-frequency word said contains one unexpected spelling.", "Mapping a useful partially irregular word", "Connect s and d to their sounds and explicitly teach ai here", "Retrieves said in an unfamiliar sentence", "Useful high-frequency words can be taught alongside the current sequence."],
    ["Students learned CVCe last week but confuse it with CVC in mixed text.", "Cumulative discrimination and review", "Mix short- and long-vowel pairs before adding another pattern", "Reads both patterns correctly in varied new examples", "Mixed practice reveals whether students select the right pattern independently."],
    ["A learner can read familiar single-syllable patterns in connected text.", "Increasing complexity after secure prerequisites", "Introduce a teachable pattern in a two-syllable word", "Uses the familiar correspondences to read a fresh two-syllable item", "Sequence complexity increases when underlying patterns are stable."]
  ],
  "0002.3": [
    ["A learner sorts cap and cape together because both begin with c.", "Distinguishing CVC and CVCe", "Mark the vowel and final e and contrast the pronunciations", "Sorts and reads tap and tape in a fresh set", "The vowel spelling pattern distinguishes the two classes."],
    ["A reader omits /m/ when reading camp.", "Preserving the additional consonant in CVCC", "Map and blend all four sounds in order", "Reads a fresh CVCC word such as lamp", "The error concerns the additional final consonant."],
    ["A student reads rain with the short-a sound.", "Applying a CVVC vowel team", "Mark ai together and blend the complete word", "Reads trail with the taught vowel team", "The adjacent vowel letters share a spelling unit in these examples."],
    ["A group uses mat to read sat and pat.", "Applying a shared rime with a changed onset", "Keep -at visible and substitute initial graphemes", "Reads a fresh -at word and explains its shared rime", "The rime includes the vowel and what follows it."],
    ["A learner claims any extra letter after the vowel makes it long.", "Comparing a final consonant pattern with silent e", "Contrast cap, camp, and cape side by side", "Classifies fresh CVC, CVCC, and CVCe examples by vowel spelling", "A final consonant cluster and a final-e pattern influence decoding differently."]
  ],
  "0002.4": [
    ["A teacher compares st in stop with sh in shop.", "Blend versus digraph", "Count the initial sounds in each word", "Explains why st represents two sounds and sh one", "Both spellings contain two letters, but their sound counts differ."],
    ["A student compares ee in seed with oi in coin.", "Vowel team versus vowel glide", "Say each vowel slowly and compare the pronunciations", "Identifies the glide in a fresh oi example", "The spelling group represents a vowel in each word, while the sound in coin glides."],
    ["A reader gives short a in car.", "An r-controlled vowel pattern", "Contrast cat and car and attend to the following r", "Reads another familiar ar word such as park", "The r changes the expected vowel pronunciation."],
    ["Students notice the a sounds different in cat and ball.", "An l-influenced vowel spelling environment", "Compare examples such as all and tall with short-a words", "Reads a new word such as wall using the taught pattern", "The following spelling environment affects the vowel in these examples."],
    ["A learner reads walks then tells how it differs from walk.", "A grammatical inflection", "Compare the base and ending in complete sentences", "Explains what -s signals in a new verb sentence", "The ending contributes grammatical information while retaining the verb."]
  ],
  "0002.5": [
    ["A pupil misreads said as rhyming with paid.", "Unexpected correspondence in a frequent word", "Map s and d and teach the ai sound in said explicitly", "Reads and writes said independently in a fresh context", "The consonants are predictable, while the vowel spelling requires special attention."],
    ["A child omits final -ed in jumped and played.", "Stable spelling with different spoken endings", "Sort jumped, played and rested by the ending’s pronunciation", "Reads and spells fresh past-tense examples", "Different spoken forms can share the same written past-tense ending."],
    ["A reader spells boxes as boxs.", "An inflected plural after a sibilant", "Compare box/boxes with book/books aloud and in print", "Spells a fresh plural such as dishes", "The additional spoken syllable helps signal the plural spelling here."],
    ["A child says taller means the tallest.", "Comparative versus superlative endings", "Compare tall, taller and tallest using three referents", "Applies -er and -est in a new comparison", "The two endings express different degrees of comparison."],
    ["A reader says jumping is the same form as jumped.", "Meaning of contrasting verb endings", "Use sentences contrasting actions in progress with completed actions", "Chooses the correct inflection for a fresh sentence", "The ending changes the grammatical form and interpretation of the base."]
  ],
  "0002.6": [
    ["A reader practices rain in a list but misses trail in a story.", "Connected text transfer of a taught pattern", "Guide attention to ai and reread the sentence after blending", "Reads a fresh ai item correctly in a new passage", "The instructional target can be secure in a list while fragile in context."],
    ["An early reader applies sh in words but guesses when a passage has many untaught patterns.", "Text matched to the learner's decoding knowledge", "Select a brief passage rich in taught patterns", "Applies sh independently while reading and explaining a new sentence", "Excess unfamiliar spellings can obscure application of the target."],
    ["A child correctly reads a practiced word list but has not used it in sentences.", "Linking word reading to sentence meaning", "Use a decodable sentence and ask what happened after reading", "Reads the target pattern and answers a brief meaning question", "Reading connected text integrates accurate decoding with a message."],
    ["A pupil substitutes a short vowel once in a connected-text reread.", "Immediate corrective feedback on the pattern", "Point to the complete vowel spelling, blend, and reread the line", "Self-corrects a similar spelling error in a new line", "A short corrective sequence reconnects print to the sentence."],
    ["A teacher wants to distinguish memorized practice from generalization.", "Independent transfer to unfamiliar text", "Choose new target words in an accessible passage", "Reads previously untaught examples without cues", "Rehearsed examples mostly show performance on those specific items."]
  ],
  "0002.7": [
    ["A child reads horse for house beside a farm picture.", "Printed letter sequence takes priority", "Direct attention to the complete vowel spelling and blend", "Reads house correctly in a fresh context without the illustration", "The picture made a meaning-based guess plausible despite mismatching print."],
    ["A reader sees bow in She tied a bow.", "Context resolves a homograph", "Compare the pronunciations and use the verb and object meaning", "Chooses the right pronunciation in a different bow sentence", "The same spelling allows distinct pronunciations depending on usage."],
    ["A pupil decodes tear then finds the sentence says A tear ran down her cheek.", "Sentence meaning confirms a pronunciation", "Reread and choose the pronunciation associated with crying", "Reads tear appropriately in varied contexts", "Meaning helps choose among legitimate pronunciations after attending to the spelling."],
    ["A child says kitten after seeing only the initial c in cat.", "Guessing from partial print", "Have the child inspect and blend every grapheme", "Reads differently spelled c-words accurately without pictures", "The first letter is insufficient evidence for identifying the target word."],
    ["A reader says past where the printed word is passed.", "Checking syntax and the complete spelling", "Compare the grammatical uses and notice the ending in passed", "Identifies the correct printed form in a fresh sentence", "Context and spelling both constrain which form fits."]
  ],
  "0002.8": [
    ["A learner reads hope accurately but writes hop for hope.", "Encoding requires retrieving final e", "Dictate a mixed short-vowel and final-e contrast", "Writes the final-e pattern in a new dictated word", "Recognition of a printed pattern does not guarantee spelling retrieval."],
    ["A child spells shop as sop and also reads shop as sop.", "Digraph gap in both reading and spelling", "Map /sh/ to sh, then read and dictate new examples", "Uses sh in word reading and spelling without a cue", "Converging errors support a correspondence-level target."],
    ["A student copies seed accurately from the board but cannot spell it aloud.", "Copying leaves independent encoding untested", "Hide the model and guide sound-to-spelling retrieval", "Writes an independently dictated long-e team example", "A live model removes the need to recall the grapheme."],
    ["A reader orally segments lamp but writes lap.", "Mapping every phoneme to print", "Use one sound box per phoneme and replace tokens with letters", "Represents both ending consonants in a new dictated word", "The oral sequence is present, but the written representation is incomplete."],
    ["A teacher obtains accurate spelling and inaccurate connected-text reading of an ending.", "Print application needs a separate check", "Guide attention to the ending while decoding in context", "Reads a fresh inflected form without omitting its ending", "Encoding success is useful evidence, while contextual reading can still be fragile."]
  ],
  "0002.9": [
    ["A first grader needs independent practice with recently taught sh.", "Decodable text for target-pattern application", "Choose a short passage containing known patterns and several sh words", "Reads an unfamiliar sh word in accessible text", "The passage can isolate application of a recently taught spelling."],
    ["A science picture book has rich content and many untaught spellings.", "Read-aloud access to authentic text", "Read the passage aloud and discuss the new concepts", "Explains a scientific idea from an illustration and sentence", "Teacher reading provides access to language beyond independent decoding."],
    ["Students will write a caption after reading a short CVCe passage.", "Writing as reciprocal phonics practice", "Ask learners to retrieve taught final-e spellings in their captions", "Spells a taught-pattern word independently in a new caption", "Writing adds retrieval demands beyond recognizing print."],
    ["A shared reading text includes repeated refrains and a challenging narrative.", "Shared participation with modeled support", "Model the complex lines and invite students into the recurring phrase", "Tracks or joins an accessible line and explains its role in the story", "Shared reading supports participation while retaining rich language."],
    ["A learner can read a broader selection independently after mastering basic patterns.", "Expanding authentic independent reading", "Offer varied texts of manageable decoding and language demand", "Reads a self-selected text accurately and explains its main point", "Secure foundational skills expand the texts students can use independently."]
  ],
  "0002.10": [
    ["An adult wants to know which sound spellings a child uses in a passage.", "Monitored individual oral reading", "Listen briefly and record substitutions by pattern", "Reads fresh target spellings accurately or self-corrects", "Individual listening reveals the process behind the performance."],
    ["A class word wall lists dozens of words with no visible pattern.", "Organize a display around useful spelling features", "Group a selected set by the taught grapheme", "Applies the displayed analogy to an unfamiliar word without a cue", "A display supports transfer when it makes a relevant correspondence visible."],
    ["Students help compose We said the ship is here.", "Interactive writing with targeted participation", "Share the pen to map sh and recall the unusual ai in said", "Retrieves sh or said while independently writing a new line", "The shared composition focuses responsibility on teachable parts."],
    ["A pupil reads every word during choral reading but the teacher hears no individual responses.", "Group reading leaves individual accuracy uncertain", "Listen to the child read a comparable sentence independently", "Uses the pattern outside the group response", "Group participation can conceal omissions or copying."],
    ["A learner uses a posted word accurately but cannot recognize it away from the wall.", "Retrieval after display support", "Cover the display during brief independent practice", "Recognizes the word in a new sentence without the chart", "Accurate use with a cue does not establish independent retrieval."]
  ],
  "0002.11": [
    ["A group confuses short and long vowels in CVC and CVCe pairs.", "Explicit contrasting instruction", "Compare the patterns with tiles and short cumulative sets", "Reads fresh cap/cape-like contrasts independently", "The group shares a narrow decoding need."],
    ["A learner reads both patterns accurately but omits final e in dictation.", "Prioritizing encoding practice", "Increase guided spelling and fade sound-box support", "Writes a new final-e word without a model", "Reading evidence supports less repetition of recognition and more retrieval."],
    ["A group recognizes the target after prompts but rarely alone.", "Greater intensity with faded cues", "Increase opportunities and give brief precise feedback", "Applies the pattern on an independent exit check", "Accurate prompted practice does not establish transfer."],
    ["A student reads and spells single-syllable patterns automatically.", "Extension to more complex application", "Add inflected or longer words with known bases", "Reads and spells a fresh word with the taught base and ending", "Increasing complexity builds on a demonstrated strength."],
    ["Two pupils have the same composite score but different error patterns.", "Flexible grouping by demonstrated target", "Use brief pattern probes to form temporary groups", "Improves on the assigned pattern and changes groups when warranted", "A total score does not reveal which correspondence each learner needs."]
  ],
  "0003.1": [
    ["A pupil compares play and played.", "Inflection marking tense", "Identify the shared verb and the past-tense ending", "Recognizes past time in walked", "The ending changes grammatical information."],
    ["A pupil compares help and helpful.", "Derivation producing an adjective", "Compare how each word functions in sentences", "Explains why joyful describes something", "The suffix creates a related word with a different role."],
    ["A teacher groups act, reaction, and activate.", "A shared meaning-bearing root", "Highlight act and discuss its contribution", "Finds act in a new related word", "Roots link the meanings of a word family."],
    ["A student analyzes kindness.", "A base plus a noun-forming suffix", "Build kind plus -ness and use both in sentences", "Forms a noun from dark with -ness", "The suffix changes the grammatical class."],
    ["A student compares tree and trees.", "An inflection marking number", "Sort singular and plural base-word pairs", "Explains the -s in clocks", "The ending marks plurality without creating a new lexical concept."]
  ],
  "0003.2": [
    ["A reader struggles with unhelpful.", "Prefix, base, and derivational suffix", "Build un- plus help plus -ful and blend", "Explains and reads a fresh un- word", "Meaningful word parts guide pronunciation and meaning."],
    ["A child omits re- in replaying.", "A retained prefix attached to a known base", "Underline re- before blending the whole verb", "Reads and explains rereading", "The prefix carries meaning and remains visible."],
    ["A learner decodes sandbox incorrectly at its midpoint.", "A compound made of two familiar bases", "Separate sand and box then blend", "Reads and explains raincoat", "Known words can serve as larger units in compounds."],
    ["A child spells hopeful as hopefull.", "Conventional spelling of a suffix", "Contrast the standalone word full with suffix -ful", "Spells playful without a doubled l", "The meaningful ending has its own conventional spelling."],
    ["A learner reads disagreement but cannot use its parts to infer meaning.", "Meaning contributed by multiple affixes", "Build agree, disagree, and disagreement in a chart", "Explains a related dis- noun in context", "Morphological analysis helps construct meaning as well as pronunciation."]
  ],
  "0003.3": [
    ["A child spells making as makeing.", "Silent e before a vowel-initial suffix", "Contrast make and making while marking -ing", "Writes using after seeing use alone", "Final silent e commonly drops before this vowel-initial suffix."],
    ["A child spells hopeful as hopful.", "Retention before a consonant-initial suffix", "Mark the consonant at the start of -ful", "Writes useful from use and -ful", "The base e normally stays before consonant-initial -ful."],
    ["A fluent reader hesitates spelling a newly taught word family.", "Orthographic retrieval in spelling", "Practice spaced dictation and reading of the family", "Spells a related word in new writing", "Successful recognition and spelling retrieval are complementary."],
    ["A learner drops e in noticeable, writing noticable.", "A spelling convention with an exception", "Compare noticeable and noticing and discuss soft c", "Preserves e when spelling traceable", "In this family retaining e preserves the expected consonant sound before a."],
    ["A student knows play and spelled but fails to read played automatically.", "Consolidating a stable base and ending", "Build, read, and spell base-plus-ending forms in mixed practice", "Reads jumped and played in fresh sentences", "Known chunks can support efficient word recognition."]
  ],
  "0003.4": [
    ["A pupil reads rabbit with a long first vowel.", "Closed first syllable", "Mark rab/bit and connect the closed syllable to short a", "Reads a fresh closed-first-syllable word", "A final consonant closes the first syllable in this analysis."],
    ["A learner reads robot with short o in the first syllable.", "Open first syllable", "Compare ro in robot with the closed syllable in rob", "Reads a fresh open initial syllable such as in pilot", "The first syllable ends in a vowel spelling."],
    ["A student misreads the first syllable in homemade.", "Vowel–consonant–e pattern in a compound", "Identify home, mark final e, then join made", "Reads a new compound containing a known CVCe base", "The final e belongs to an intact base and helps signal its vowel."],
    ["A reader omits the final syllable of table.", "Final consonant-le syllable", "Mark ble as the final syllable and read the whole word", "Reads candle without omitting dle", "The final consonant-le pattern forms a syllable."],
    ["A learner separates the vowel letters in sailboat.", "Preserving a vowel team within a syllable", "Mark ai in sail before joining the compound", "Retains the vowel team in raincoat", "Dividing a vowel team would change the spelling unit."]
  ],
  "0003.5": [
    ["A pupil divides two-syllable words correctly in a practiced list.", "Transfer of syllable analysis to text", "Give a new passage with comparable words", "Reads untaught examples without markings", "Connected text checks independent application beyond the list."],
    ["A reader uses prefixes in print but omits them in writing.", "Transfer of morphology to encoding", "Dictate fresh prefixed words in sentences", "Writes the intended prefix in new material", "Spelling requires retrieving morpheme forms."],
    ["A group has just learned consonant-le patterns.", "Cumulative practice across reading and writing", "Read varied new examples and dictate one afterward", "Applies the pattern during both reading and spelling", "Multiple contexts strengthen and test the same target."],
    ["A student marks every word in a long article but reads without understanding.", "Selective use of a word-analysis strategy", "Model applying analysis only where recognition breaks down", "Uses the strategy at an unfamiliar word and explains the sentence", "Word analysis serves the purpose of meaningful reading."],
    ["A pupil reads inflected words in isolation but drops endings in authentic text.", "Attention to endings during connected reading", "Pause at an omission, identify the ending, and reread", "Retains endings in a fresh authentic paragraph", "The recurring text error signals a transfer need."]
  ],
  "0003.6": [
    ["A child can read night and is learning bright.", "Analogy using the shared spelling rime", "Mark ight and replace the onset", "Reads flight using the same analogy", "The useful resemblance concerns the shared rime."],
    ["A group combines re-, play and -ing in different forms.", "Morpheme chart for word building", "Show legal combinations and explain each meaning", "Builds and explains replaying", "The chart makes the roles of the base and affixes visible."],
    ["A pupil uses give as an analogy to pronounce five with short i.", "An analogy that needs testing", "Compare pronunciations and discuss exceptions", "Checks a proposed analogy against the actual vowel pronunciation", "Similar strings do not always share the same pattern."],
    ["A learner recognizes act but does not recognize it in action and active.", "Morphological family with pronunciation differences", "Compare the shared base and changes in pronunciation", "Finds and explains a fresh act word", "A shared morpheme can remain visible when its pronunciation changes."],
    ["A reader guesses flight because it starts like flower.", "Analogy must use the relevant spelling unit", "Compare flight with light and blend the cluster", "Reads bright and identifies the shared unit", "Matching only the initial letters leaves the vowel pattern unexplained."]
  ],
  "0003.7": [
    ["A Spanish speaker sees English information and recognizes información.", "Using genuine cognate knowledge", "Compare shared meaning and differences in written and spoken forms", "Uses a genuine cognate to explain an unfamiliar text word", "Related languages can provide evidence about meaning and form."],
    ["A learner assumes English actually means the same as Spanish actualmente.", "Checking a false cognate", "Compare both meanings in context and verify with a reference", "Explains the difference in new example sentences", "Surface resemblance does not establish shared meaning."],
    ["A pupil decodes underlined affixes but misreads unstressed syllables.", "Support for syllabication and stress", "Mark likely syllables and model the natural pronunciation", "Adjusts an unfamiliar word after blending its parts", "The difficulty appears in the syllable pronunciation, not the affix boundary."],
    ["A learner reads hopeful but spells the suffix as full.", "Differentiating for a suffix spelling need", "Contrast the suffix -ful with standalone full", "Spells joyful independently", "The decoding strength does not remove the need to retrieve a spelling."],
    ["A pupil knows transport and wants to analyze export and portable.", "Etymological and morphological extension", "Trace the shared root port and compare its contributions", "Uses the shared root to infer a new word’s meaning in context", "Word origins and structure can support independent analysis."]
  ],
  "0004.1": [
    ["A child attempts 100 words in one minute with 8 errors.", "92 words correct per minute", "Subtract the errors from words attempted", "Calculates WCPM from another one-minute record", "The rate measure counts only correctly read words."],
    ["A reader breezes past commas and paragraphs but recognizes nearly every word.", "Weak prosody with high word accuracy", "Model pausing and meaning-based grouping", "Uses appropriate phrasing in a new paragraph", "Accuracy scores do not describe phrasing and expression."],
    ["A reader slows down to unpack a dense science sentence.", "Purposeful adjustment of rate", "Model when and why a fluent reader slows down", "Varies pace appropriately across text demands", "An effective rate fits the text and purpose."],
    ["A student reads quickly but makes frequent vowel substitutions.", "Word-reading accuracy is the priority", "Probe the recurring sound–spelling pattern", "Reads the target patterns accurately in an unfamiliar passage", "Speed does not compensate for incorrect word identification."],
    ["A learner reads expressively but gives an incoherent retell.", "Need for a separate comprehension check", "Ask about a relationship explicitly developed in the passage", "Explains that relationship with relevant text evidence", "Prosody is informative but is not a complete measure of meaning."]
  ],
  "0004.2": [
    ["A beginning reader hesitates to retrieve letter sounds.", "Early efficiency in letter–sound retrieval", "Use brief spaced retrieval on taught correspondences", "Supplies the sounds quickly and accurately in mixed order", "This skill supports development before fluent passage reading."],
    ["A novice decodes short words accurately but laboriously.", "Building automatic word recognition", "Provide repeated accurate reading of patterns in varied words", "Recognizes a fresh taught-pattern word with less effort", "Efficient recognition develops from repeated successful mapping."],
    ["A second grader has progressed to connected phrases.", "Coordinating word recognition and passage reading", "Practice short accessible passages with modeling", "Reads connected text with accuracy and grouping", "Passage fluency demands coordination beyond isolated naming."],
    ["A fourth grader reads dialogue monotonously despite accurate words.", "Expressive reading of connected text", "Model how speaker changes affect intonation", "Reads a new dialogue with meaningful expression", "Prosody becomes an instructional focus as decoding grows secure."],
    ["An older reader rushes academic syntax and reverses relationships.", "Adapting fluency to complex text", "Model slowing down and grouping challenging clauses", "Reads a new complex sentence and explains the relationship", "Proficient fluency includes flexible pace and phrasing."]
  ],
  "0004.3": [
    ["A novice has learned short vowels but few other patterns.", "Accessible text for a beginning decoder", "Choose a brief decodable passage using the taught correspondences", "Reads a fresh passage with few errors on taught patterns", "A suitable text creates opportunities to practice accessible spellings."],
    ["A fluent reader is practicing expression across speakers.", "Dialogue for expressive phrasing", "Choose a short scene with clear speaker changes", "Signals the speaker change in a new dialogue", "The text should contain the feature the learner needs to practice."],
    ["A pupil pauses mainly at unknown scientific terms.", "Managing vocabulary demand for fluency practice", "Preview critical terms, then reread a suitable paragraph", "Reads target terms and surrounding phrases in a fresh section", "Unknown vocabulary may interrupt fluency despite adequate decoding."],
    ["A beginning learner must choose among long, complex passages.", "Manageable length and language load", "Provide a short text with familiar syntax", "Sustains accurate connected reading to the end", "Text length and sentence complexity affect the practice demand."],
    ["A class will rehearse a complex poem with teacher support.", "Challenging modeled text for supported practice", "Model phrasing before guided echo reading", "Applies appropriate phrasing when support is gradually withdrawn", "A text can be valuable for supported reading without being an independent fit."]
  ],
  "0004.4": [
    ["A pupil spends so long decoding that the sentence ending is forgotten.", "Word-reading effort competes with meaning", "Strengthen the fragile decoding pattern before supported rereading", "Reads the pattern and states the sentence meaning afterward", "Reduced word-recognition effort frees attention for relationships."],
    ["A student pauses after hikers in After sunset, the hikers returned.", "Phrasing that obscures syntactic relationships", "Model grouping the introductory phrase before the main clause", "Places the pause meaningfully and explains the event order", "Prosody can make sentence structure audible."],
    ["A reader races through an unfamiliar comparison and misstates it.", "Rate should respond to comprehension demand", "Model slowing down and comparing each side of the sentence", "Adjusts pace and gives an accurate comparison in fresh text", "Efficiency depends on retaining meaning."],
    ["A pupil reads fluently aloud but cannot explain a key inference.", "Comprehension needs direct evidence", "Ask for an inference and supporting clue", "Supports a new inference with an appropriate detail", "Smooth reading cannot verify all kinds of comprehension."],
    ["A learner repeats individual words correctly yet separates a preposition from its object.", "Fluent grouping helps preserve meaning", "Show which words function together in a phrase", "Reads an unfamiliar phrase as a unit and explains it", "Syntactic grouping connects an accurate word string to a coherent message."]
  ],
  "0004.5": [
    ["A reader says wet for wheat and fled for fleet.", "Recurring long-e vowel-team errors", "Probe ee and ea and explicitly contrast them with short e", "Reads fresh ee and ea examples in connected text", "The repeated vowel substitutions point to a decoding pattern."],
    ["A child omits suffixes repeatedly in oral reading.", "Weak attention to inflected word endings", "Mark base and ending and blend the whole form", "Preserves the ending on new words in a passage", "Word analysis direct instruction can improve accuracy."],
    ["A reader changes bright to bit in several passages.", "Grapheme and blend analysis before rate work", "Check the initial cluster and vowel spelling in separate words", "Reads unfamiliar items with the fragile feature accurately", "Several spelling features could explain the passage error."],
    ["A learner misreads mainly unfamiliar multisyllable words.", "Multisyllable decoding practice", "Mark likely vowel units and meaningful parts", "Reads a fresh multisyllable word and self-corrects if needed", "The pattern concerns longer printed forms."],
    ["A student recognizes a target in isolation but guesses it in text.", "Accuracy transfer under connected-text demands", "Cue attention to the whole spelling and reread the sentence", "Uses the target in a comparable new passage without cues", "The intervention needs to reach the setting in which the error recurs."]
  ],
  "0004.6": [
    ["A teacher needs to identify a pupil’s substitutions and self-corrections.", "Monitored oral reading", "Listen individually and mark actual words read", "Records the error types during an unfamiliar passage", "The spoken output makes word-level decisions observable."],
    ["A small group needs many practice turns within one period.", "Whisper reading with individual sampling", "Have students whisper read while listening to them in turn", "Each child applies the target during a brief individual sample", "Whisper practice adds engagement while allowing targeted monitoring."],
    ["A proficient learner reads independently and needs to report the main idea.", "Accountable silent reading", "Assign accessible text and ask for a supported summary", "Explains the central point and cites a relevant detail", "Meaning evidence makes the silent practice accountable."],
    ["A novice consistently guesses while reading silently.", "A need to hear the decoding process", "Switch to brief monitored oral reading and corrective feedback", "Reads fresh target words accurately while the teacher listens", "Silent reading does not expose the substitutions."],
    ["A learner rushes during timed readings and stops self-correcting.", "Rate monitoring with accuracy preserved", "Give feedback on both pace and correct words", "Maintains accuracy while improving appropriate pace on fresh text", "Raw speed alone can mask a decline in reading quality."]
  ],
  "0004.7": [
    ["A reader pauses between under and the bridge.", "Grouping a meaningful phrase", "Model the phrase as a unit and echo read it", "Reads a fresh prepositional phrase without splitting it", "Prosody should preserve syntactic groupings."],
    ["A pupil runs through sentence boundaries.", "Punctuation and sentence-level phrasing", "Phrase cue sentence boundaries, rehearse and fade the marks", "Pauses suitably in an unmarked new passage", "Boundary pauses make sentence relationships clearer."],
    ["A group hears an expressive line and repeats it.", "Echo reading", "Model the intended emphasis and invite immediate imitation", "Uses a similar emphasis independently in fresh dialogue", "The technique provides an audible model before release."],
    ["A student pauses at clause boundaries because an although construction is unfamiliar.", "Academic syntax support for prosody", "Unpack and reread the clauses before restoring the whole sentence", "Reads an unfamiliar contrast sentence with meaningful grouping", "Understanding the clause relationship supports phrasing."],
    ["A passage about volcanoes disrupts a fluent reader’s expression.", "Building background before phrasing practice", "Preview essential concepts and reread the passage", "Groups the scientific explanation meaningfully on a new example", "Knowledge can support anticipation of text relationships."]
  ],
  "0004.8": [
    ["A student races through every reread and repeats the same errors.", "Purposeful repeated reading with feedback", "Set an accuracy goal and correct the target errors between reads", "Improves accuracy on an equivalent unpracticed passage", "Repetition works best when it includes targeted feedback."],
    ["A learner scores much higher on the same passage after five rehearsals.", "Need to verify generalized automaticity", "Sample a fresh passage of similar demand", "Recognizes the target words efficiently in unfamiliar text", "Rehearsal gains can be specific to a practiced passage."],
    ["A reader needs variation after mastering one easy passage.", "Varied independent-level reading", "Rotate short accessible texts containing related patterns", "Maintains efficient word recognition across several texts", "Variation checks whether recognition transfers."],
    ["A pupil rereads a line accurately but still reads word by word.", "A prosody target for the next reread", "Model phrasing and set an expressive communication goal", "Groups words in meaningful units in a new line", "The next reread should target the fluency component still weak."],
    ["A teacher tracks improvement using only total attempted words.", "Quality indicators alongside rate", "Record correct words, phrasing and a brief meaning response", "Improves appropriate pace without losing accuracy or sense", "Attempts can increase even when reading quality deteriorates."]
  ],
  "0004.9": [
    ["A reader slows on a topic they have never encountered, but handles the same patterns elsewhere.", "Limited topic knowledge as a hypothesis", "Preview the key concepts and compare similar text", "Reads a comparable passage more smoothly after knowledge support", "The decoding pattern is secure in other contexts."],
    ["A learner misreads ai across familiar and unfamiliar topics.", "Persistent decoding gap", "Probe the ai spelling in words and text", "Applies ai correctly in new words across topics", "The error persists independently of topic familiarity."],
    ["A pupil reads everyday text well but stalls on long embedded clauses.", "Academic language demand", "Unpack clauses and practice phrased reading", "Reads a comparable unfamiliar sentence and paraphrases it", "Syntax can interfere with phrasing despite secure word reading."],
    ["A student reads irregular common words slowly but reads new regular patterns accurately.", "Automatic retrieval of particular words", "Map expected and unexpected spellings and revisit them", "Recognizes those frequent words in new sentences", "The contrast narrows the problem to particular word forms."],
    ["A reader is slow only on passages above their independent decoding level.", "Text demand as a contributor", "Compare oral reading on appropriately matched passages", "Reads matched text with stable accuracy and suitable pace", "Different text difficulty changes how the score should be interpreted."]
  ],
  "0004.10": [
    ["A pupil reads accurately but with weak phrasing.", "Prosody-focused intervention", "Model and echo meaningful groups, then remove markings", "Phrases an unmarked fresh passage independently", "The learner’s observed need is not basic word recognition."],
    ["A reader has many repeated vowel-team substitutions.", "Accuracy-focused differentiation", "Reteach the target spellings with guided word and passage practice", "Reads novel target words accurately in text", "Improving pace alone would not address these errors."],
    ["A capable learner reads narrative dialogue with expression and wants a challenge.", "Fluency enrichment through interpretation", "Compare performance choices for two readings of a poem", "Explains how alternative intonation changes emphasis", "Extension can deepen expression and interpretation."],
    ["A student reads accessible text accurately but slowly without losing meaning.", "Developing automaticity with accuracy maintained", "Use brief purposeful rereading and varied matched texts", "Improves correct words per minute on fresh comparable text", "The accuracy strength allows attention to efficient recognition."],
    ["A learner needs fewer language barriers before performing a complex passage.", "Support for background and sentence structures", "Preview critical vocabulary and model difficult syntax", "Phrases and explains an unfamiliar comparable sentence", "Access to language and meaning can support fluent oral performance."]
  ],
  "0005.1": [
    ["A reader pronounces reluctant but interprets it as eager.", "Word sense affects inference", "Contrast reluctant and eager in otherwise identical scenes", "Explains a new character’s hesitation from the word", "Pronunciation alone does not supply the attitude carried by the word."],
    ["A child knows fragile in conversation but hesitates at its printed form.", "Accessing known oral meaning from print", "Connect the visible form to the known pronunciation", "Recognizes fragile in an unfamiliar label and explains it", "Existing oral knowledge supports comprehension after recognition."],
    ["A learner describes both scarce and absent as exactly the same.", "Nuance affects reasoning", "Compare limited supply with no supply at all", "Explains how a claim changes when scarce becomes absent", "Precision of meaning changes the conclusion readers can draw."],
    ["A student uses the word erosion to explain why a bank collapsed.", "Applying vocabulary to explain a relationship", "Ask the student to justify the term using passage details", "Applies erosion to a new supported scenario", "Word knowledge becomes useful when it organizes causal reasoning."],
    ["A pupil repeats a definition of consequence but cannot connect it to a plot.", "Vocabulary use in comprehension beyond recall", "Pair consequences with their preceding actions in the story", "Identifies and explains a consequence in a new scene", "Reciting the definition does not establish application to the text."]
  ],
  "0005.2": [
    ["A teacher introduces conserve before students see the printed word.", "Oral introduction followed by a print link", "Explain and rehearse the meaning, then show it in the passage", "Recognizes and explains conserve in a fresh sentence", "An existing spoken meaning can attach to the written form."],
    ["A read-aloud uses the phrase migrated south several times.", "Listening comprehension through purposeful discussion", "Pause to discuss who moved and why, then revisit the words", "Explains the movement using evidence from the next paragraph read aloud", "Discussion uses the oral text to construct meaning."],
    ["A class recognizes the spoken word habitat but does not recognize it on a chart.", "Mapping a known spoken word to print", "Point to habitat, say it, and notice the spelling", "Reads it in a new diagram label", "The concept is known, while the written form is not yet familiar."],
    ["Students listen to a new word but respond only by copying a definition.", "Expressive use after listening", "Ask partners to explain an example in their own words", "Uses the target term accurately in a different oral explanation", "Production shows more than visual copying."],
    ["A read-aloud repeats the key word predict in a science story.", "Reinforcing oral meaning with accessible writing", "Record a class prediction using the word", "Writes a short prediction for a fresh read-aloud", "The written response gives another context for the learned oral term."]
  ],
  "0005.3": [
    ["A class compares glance, stare, and peer.", "Noticing shades of meaning", "Collect examples and select the best word for each scene", "Justifies a precise verb choice in an unfamiliar scene", "Word consciousness includes meaningful distinctions among related words."],
    ["A learner brings in a striking community expression.", "Building curiosity from student language", "Investigate when it is used and compare with classroom examples", "Explains an authentic use and a contrasting use", "Students’ own words provide a reason to inquire about language."],
    ["A child repeatedly notices re- in independent books.", "Investigating recurring word forms", "Collect examples and test the meaning of the prefix", "Explains the prefix in a word independently located later", "Active noticing supports further word learning."],
    ["A teacher rewards dictionary copying and students rarely use the entries.", "Moving from collecting to purposeful use", "Have students choose an entry and apply it in a meaningful sentence", "Uses an investigated word appropriately in discussion", "Interest grows when the discovered word has communicative value."],
    ["A class finds two senses of current in science and news.", "Being alert to multiple meanings", "Track both senses in a word notebook with sourced contexts", "Chooses the intended sense in a fresh context", "Context-dependent senses invite investigation rather than rote recall."]
  ],
  "0005.4": [
    ["A reader sees transparent contrasted with opaque.", "Using a contrast clue", "Explain how let light through narrows the meaning", "Uses a contrast indicator to infer meaning in fresh text", "The sentence supplies an explicit semantic contrast."],
    ["A pupil identifies port in portable.", "Using a root to propose meaning", "Connect port to carrying and check the sentence", "Infers and verifies a related port word", "Morphology provides a defensible hypothesis."],
    ["A word is unfamiliar and surrounding text gives too little evidence.", "Using a glossary or dictionary strategically", "Check a reference and select the sense that fits", "Verifies the relevant definition and rereads the sentence", "Context does not always resolve an unfamiliar meaning."],
    ["A learner chooses the first dictionary sense of scale in a map passage.", "Choosing a contextualized reference meaning", "Compare available senses against the map’s use", "Selects the map sense and paraphrases the line", "Dictionary entries require interpretation in context."],
    ["A student guesses that a related historical root proves the current meaning.", "Etymology as evidence to confirm", "Trace the root and check current usage in a reference", "Tests the root-based prediction against contemporary examples", "Word histories inform meaning without determining every present use."]
  ],
  "0005.5": [
    ["A wetlands unit hinges on the meaning of estuary.", "A domain-specific concept worth teaching", "Define it accessibly and compare an example and nonexample", "Recognizes an estuary in a fresh diagram", "Some technical terms are essential to understanding the unit."],
    ["A teacher selects justify for use in several subjects.", "A broadly useful academic word", "Use accessible examples from science and literature", "Justifies a claim using the term in another class", "The term transfers across disciplinary tasks."],
    ["A learner treats stroll as equivalent to sprint.", "Semantic teaching through nuance", "Place related movement verbs on a continuum", "Chooses a precise verb and explains the difference", "Words in a shared category can differ in intensity or manner."],
    ["A child memorizes the definition of habitat but confuses it with any animal.", "Definition with examples and boundaries", "Compare habitats, inhabitants and nonexamples using a map", "Classifies an unfamiliar example and justifies the category", "Examples and nonexamples sharpen a concept’s boundaries."],
    ["Students know the everyday meaning of table before reading a data report.", "Prioritize the unfamiliar academic sense", "Compare the furniture sense with a data table in the report", "Uses table correctly to locate a fresh data value", "Selection should account for the meaning needed by this text."]
  ],
  "0005.6": [
    ["A reader thinks spill the beans refers to a meal in a mystery.", "Interpreting an idiom", "Compare literal and figurative uses in context", "Paraphrases the idiom in a fresh mystery sentence", "A familiar phrase can convey a conventional figurative meaning."],
    ["A story includes A stitch in time saves nine.", "Explaining a proverb", "Connect the general saying to the character’s early action", "Applies the proverb to a new example", "The saying communicates advice broader than its literal image."],
    ["An article uses déjà vu without explanation.", "Borrowed expression in context", "Give a clear paraphrase and revisit the surrounding situation", "Explains why the expression fits a different scene", "Borrowed expressions can carry meanings students need to learn explicitly."],
    ["A learner reads cm as isolated letter names in a measurement report.", "Interpreting an abbreviation", "Read it aloud as centimeters and relate it to the quantity", "Explains a new length value labeled cm", "The abbreviation represents a unit in the text."],
    ["A science diagram uses an arrow to show energy transfer.", "Interpreting a disciplinary symbol", "Use the legend and narrate the arrow’s direction", "Explains another arrow in a fresh food-chain diagram", "A symbol’s meaning depends on its disciplinary use."]
  ],
  "0005.7": [
    ["A student treats both halves of an although sentence as if they agreed.", "Interpreting subordinate-clause contrast", "Mark clause boundaries and paraphrase each before combining", "Explains both facts and their contrast in an unfamiliar sentence", "The connector signals a particular relationship."],
    ["A reader loses track of what it refers to in a report.", "Resolving reference in academic syntax", "Draw a link from the pronoun to its referent", "Correctly identifies a referent in a fresh paragraph", "Cohesion depends on connecting the pronoun to the correct noun."],
    ["A pupil finds the main actor ambiguous in was collected by the team.", "Unpacking passive voice", "Compare active and passive versions with the same facts", "Identifies the actor in a new passive example", "The grammatical subject and the performer can differ."],
    ["A student says an informal spoken explanation accurately but misreads a dense noun phrase.", "Unpacking compressed written language", "Separate the head noun and its modifiers", "Accurately paraphrases a fresh expanded noun group", "Academic writing can package multiple ideas in one phrase."],
    ["A child understands evidence orally but cannot use it within a written justification.", "Using academic vocabulary with written conventions", "Rehearse a sentence connecting claim and evidence before writing", "Produces an independent evidence-based sentence", "Knowledge of a word’s meaning supports but does not guarantee written use."]
  ],
  "0005.8": [
    ["A class encounters evidence once in a weekly vocabulary list.", "Multiple meaningful and spaced encounters", "Revisit evidence in discussion, reading, and writing", "Uses the word in a different subject later", "Varied retrieval supports usable vocabulary."],
    ["A learner recognizes evaporate but cannot explain it.", "Move from recognition to productive use", "Ask for an oral example then a written explanation", "Explains evaporation in a new scenario", "Vocabulary learning includes expressing the meaning."],
    ["A class has listened to many examples but never reads the target word.", "Link repeated oral encounters to print", "Revisit it in selected independent and shared reading", "Recognizes the printed word and explains its role", "Reading adds practice connecting the visible form to meaning."],
    ["A student repeats a definition only in the practiced sentence.", "Generalization to new language contexts", "Compare several examples and invite new sentences", "Uses the term accurately in an unfamiliar context", "Repeated use in one sentence may reflect memorization."],
    ["A group has learned terms from one genre only.", "Vocabulary development through wide reading", "Use the same term in an article and a narrative where appropriate", "Compares how the word functions across both", "Wide reading supplies varied meaningful contexts."]
  ],
  "0005.9": [
    ["A multilingual student knows the concept but lacks the English term.", "Support for learning the English label", "Use an object or genuine cognate and oral rehearsal", "Identifies and says the English word in a new example", "Concept knowledge can be present before the English label."],
    ["A learner defines contrast but cannot express a comparison sentence.", "Academic sentence production", "Model and fade a useful comparison stem", "Produces an independent comparison with accurate content", "The need concerns expressing a relationship in syntax."],
    ["A group confuses weak and faint despite knowing both broadly.", "Extension through shades of meaning", "Compare contexts where one adjective fits better", "Justifies the more precise word in a new sentence", "Basic word knowledge permits deeper semantic work."],
    ["A student can select a picture matching conserve but cannot explain why.", "Expressive vocabulary practice", "Provide oral rehearsal before asking for a generated example", "Explains why a different act counts as conserving", "Receptive recognition and productive explanation have different demands."],
    ["A pupil is proficient in one sense of current.", "Enrichment through multiple senses and register", "Compare the term in weather, electricity, and everyday language", "Selects the relevant sense in fresh disciplinary text", "Work on multiple meanings builds beyond a secure basic sense."]
  ],
  "0006.1": [
    ["A retell lists events without showing how they resolve the problem.", "Story-map organization", "Map problem, attempts, and resolution", "Explains a fresh story’s resolution using connected events", "A plot map highlights how events work together."],
    ["A class wants to explain why a character changes their mind.", "Character evidence analysis", "Pair a before-and-after action with a relevant quotation", "Explains a new change using evidence from two scenes", "Character analysis needs details that substantiate change."],
    ["A discussion offers competing readings of an ending.", "Text-based discussion of interpretations", "Ask partners to point to and explain a relevant clue", "Compares two readings with textual support", "Discussion makes the reasoning and its evidence visible."],
    ["A pupil’s summary preserves every minor incident.", "Summarizing central literary events", "Model selecting the events necessary to understand the problem and resolution", "Summarizes a new story without incidental details", "A summary compresses while preserving the causal plot."],
    ["Students use a completed organizer correctly but cannot retell without it.", "Fading a literary scaffold", "Remove prompts one at a time during retelling", "Retells a new story with well-linked events independently", "Supported performance does not prove independent organization."]
  ],
  "0006.2": [
    ["A question asks where Ana was standing.", "Literal comprehension", "Locate the sentence that states the setting", "Cites the stated location accurately", "The answer is directly stated."],
    ["A reader must explain why Ana lent her jacket despite the cold.", "Inferential comprehension", "Connect actions and relevant knowledge about motives", "Justifies a plausible motive with details", "The motive must be constructed from clues."],
    ["A question asks whether the author made the ending convincing.", "Evaluative comprehension", "Establish a criterion and judge the author’s evidence", "Supports a judgment with a specific earlier scene", "The reader must evaluate the text against a reasoned criterion."],
    ["A pupil quotes the sentence where Ana acted but never explains her motive.", "Evidence needs an inferential link", "Have the pupil explain what the action suggests", "Connects a fresh clue to an unstated motivation", "Quoting alone may answer retrieval but not inference."],
    ["A class asks whether a narrator’s judgment is fair.", "Evaluation of a perspective", "Compare the narrator’s assertion with other evidence", "Judges fairness while accounting for another viewpoint", "Evaluation requires weighing the assertion, not merely repeating it."]
  ],
  "0006.3": [
    ["An adult narrator says all the players were relieved, but tells only their own experience.", "Possible missing perspectives", "Ask whose experience is available and whose is absent", "Identifies a claim the narrator cannot establish", "One perspective does not represent every person."],
    ["A character assumes a quiet friend is angry.", "Questioning a character’s assumption", "Compare the character’s inference with actions that support or undermine it", "Offers a second interpretation grounded in evidence", "Silence can support more than one interpretation."],
    ["A first-person narrator describes events that another witness remembers differently.", "Comparing perspectives on the same event", "Chart what each witness observed and interpreted", "Explains a difference using both accounts", "Different narrative positions shape available evidence."],
    ["Students claim an absent character must agree with the main character.", "Separating textual evidence from speculation", "Ask what the text establishes and what is still unknown", "Marks a plausible idea as uncertain unless supported", "An imagined voice can prompt analysis without becoming evidence."],
    ["A narrator admires the winner and omits descriptions of earlier rule disputes.", "Recognizing a perspective shaped by values", "Contrast what receives emphasis with what is passed over", "Explains how emphasis can influence the reader’s impression", "Selection of events signals the narrator’s priorities."]
  ],
  "0006.4": [
    ["A reader repeats each event as the story’s theme.", "Distinguishing theme from plot", "Connect two events to a broader message", "States a defensible theme supported by both scenes", "A theme interprets the events rather than listing them."],
    ["A student names a park but forgets the season that drives the conflict.", "Setting includes time and place", "Mark details that show when and where events occur", "Explains how the setting affects a different plot", "Setting conditions can shape what characters do."],
    ["A child gives an accurate long retell when asked for a brief summary.", "Condensing major events", "Select only conflict, key response, and resolution", "Summarizes a fresh story without minor incidents", "A summary is briefer and more selective than retelling."],
    ["A character hides a torn kite before apologizing.", "Drawing a character inference from action", "Connect the action and dialogue to a plausible feeling", "Supports a fresh motive inference with text details", "An implied feeling needs an explanation tied to clues."],
    ["A learner names friendship as the story’s theme.", "Turning a topic into a thematic statement", "Ask what the story suggests about friendship", "Articulates a message backed by character choices", "A single subject label does not express the story’s claim about it."]
  ],
  "0006.5": [
    ["A story begins with I opened the door but describes only the narrator’s thoughts.", "First-person narrative point of view", "Identify what the narrator directly knows or observes", "Explains why a different character’s thoughts remain uncertain", "The point of view constrains access to experience."],
    ["A passage says the playground was an oven.", "Figurative comparison", "Compare literal meaning with the heat suggested in context", "Explains a fresh metaphor using nearby details", "The comparison conveys a quality beyond literal identity."],
    ["A poem repeats short lines through a suspenseful scene.", "Rhythm and pacing as craft", "Read aloud and discuss how line length shapes tension", "Explains how a changed line length changes the effect", "Sound and rhythm can influence tone and pace."],
    ["A traditional tale uses a repeated quest and a lesson at the end.", "Genre conventions that shape expectations", "Compare recognizable features across two tales", "Identifies a meaningful genre feature in a fresh example", "Genre conventions support interpretation of form."],
    ["A revised story reveals thoughts of several characters.", "Expanded access through third-person narration", "Compare both narrations and mark newly available thoughts", "Explains how the added perspective changes interpretation", "Narrative scope affects which information readers receive."]
  ],
  "0006.6": [
    ["Two stories from different cultures both depict hospitality but value different gestures.", "Comparing themes without erasing context", "Use common questions about how each culture depicts welcome", "Names one shared theme and a grounded contrast", "Similar topics can be expressed through distinct traditions and perspectives."],
    ["A cheerful line appears beside an illustration of an isolated child.", "Integrating words with visual evidence", "Compare what the image adds to the spoken line", "Explains how a fresh illustration complicates the text", "Visual information can qualify rather than repeat words."],
    ["Two narrators describe winning from opposite sides.", "Comparing perspectives across literary texts", "Chart what each narrator notices and values", "Supports a perspective comparison with evidence from both", "Shared subject matter does not establish shared viewpoint."],
    ["A poem about leaving home and a story about moving use different symbols.", "Integrating thematic ideas across genres", "Compare the central message and how each form conveys it", "Uses one relevant detail from each text", "Theme can travel across genres even when craft differs."],
    ["A student lists similarities but omits differences in character decisions.", "Evidence-based literary comparison", "Compare decisions on the same criteria", "Explains a meaningful similarity and difference with details", "A common frame improves comparison beyond separate descriptions."]
  ],
  "0006.7": [
    ["A reader cannot tell which character she refers to.", "Clarifying a comprehension breakdown", "Reread the preceding lines and identify the referent", "Repairs a new pronoun misunderstanding independently", "Returning to earlier clues resolves ambiguity."],
    ["A child predicts a storm but later evidence signals a false alarm.", "Revising a prediction", "Mark the conflicting evidence and update the prediction aloud", "Explains a new prediction change using text", "Prediction remains useful when readers revise it after new evidence."],
    ["A pupil makes annotations but cannot explain their purpose.", "Using annotation selectively to support thinking", "Model marking only clues that resolve a specific question", "Uses a purposeful mark to explain a new passage", "Annotation is a tool, not evidence of meaning by itself."],
    ["A group rotates predictor, questioner, clarifier, and summarizer roles.", "Reciprocal teaching", "Model each role and release responsibility gradually", "Uses a role independently to support the group’s understanding", "Students practice flexible strategies through structured dialogue."],
    ["A child cannot picture the order of actions in a crowded scene.", "Visualization to clarify events", "Sketch or describe events in order using text clues", "Explains the sequence from a fresh vivid paragraph", "A mental image can help organize described events."]
  ],
  "0006.8": [
    ["A reader wants to see how many scenes a play contains.", "Skimming for orientation", "Look quickly across headings and stage divisions", "Identifies the broad structure of another play", "The purpose is to orient rather than interpret particular lines."],
    ["A student wants to find one quoted statement in a familiar chapter.", "Scanning for a specific detail", "Track a distinctive word or speaker name", "Locates another specific line efficiently", "Scanning serves a known retrieval target."],
    ["A reader needs to infer what a character avoids saying.", "Close rereading for subtle clues", "Slow down over the exchange and compare dialogue with action", "Supports an inference from a new dense scene", "Subtle meaning calls for sustained attention to details."],
    ["A student reads a straightforward bridge paragraph very slowly without need.", "Adjusting pace to text demand", "Model increasing pace when the text is clear", "Moves efficiently while retaining the gist of accessible text", "Fluent readers vary pace according to difficulty."],
    ["A reader can locate a turning point but cannot explain its importance.", "Rereading to interpret a key passage", "Return to the turning point and its immediate consequences", "Explains its effect using evidence before and after", "Locating a passage and interpreting it require different approaches."]
  ],
  "0006.9": [
    ["A teacher wants students to access literature beyond their decoding level.", "Purposeful literary read-aloud", "Read the selected scene aloud and pause for evidence-based questions", "Explains a character choice from the listening text", "Oral access preserves interpretive demand."],
    ["A literature circle gives reactions without examples.", "Accountable text-based discussion", "Require each member to bring a quotation and explain it", "Supports a group interpretation with a specific line", "Discussion is stronger when it connects claims with evidence."],
    ["A response journal contains only opinions.", "Journal writing with evidence and reasoning", "Model a claim, quotation and explanation entry", "Writes a supported entry about a new scene", "The written link shows how the evidence supports the claim."],
    ["Students collect details about a character before a group talk.", "Organizing evidence before discussion", "Group the details by motive or trait", "Uses an organized detail to support a new interpretation", "An organizer helps learners retrieve relevant evidence at the point of use."],
    ["A pupil contributes well to a group retell but cannot yet respond alone.", "Checking independent literary comprehension", "Ask for a brief individual response after discussion", "Supports an interpretation without borrowing a peer’s response", "Group contribution and independent comprehension require separate evidence."]
  ],
  "0006.10": [
    ["A student struggles with decoding but can interpret a story heard aloud.", "Preserve literary reasoning while improving access", "Read the scene aloud and require the same evidence-based inference", "Explains a motive from an accessible unfamiliar scene", "The support removes a print barrier while retaining inference."],
    ["A learner recalls events but cannot locate clues for motivation.", "Scaffold evidence selection", "Model one clue and give a prompt to find another", "Selects and explains clues without the prompt in a fresh scene", "The teaching targets the gap without supplying the inference."],
    ["A multilingual pupil understands events but needs rehearsal to explain a viewpoint.", "Oral language scaffold for literary analysis", "Use partner rehearsal and a temporary contrast stem", "Explains a comparison independently with relevant details", "A language scaffold can preserve the common analytical goal."],
    ["A student independently offers a well-supported interpretation.", "Extension through comparison of defensible readings", "Ask the student to compare two interpretations and weigh the evidence", "Explains why one interpretation has stronger textual support", "Extension increases reasoning demand rather than repetition."],
    ["A teacher uses a plot chart on every task even after a pupil masters it.", "Fading a scaffold after evidence of mastery", "Remove the chart and observe independent organization", "Maintains coherent retelling in a new text with no chart", "Supports should change as independent performance improves."]
  ],
  "0007.1": [
    ["Students open an article on rain gardens without a reason to read.", "Purposeful questioning before reading", "Set a question about how a garden affects runoff", "Uses a relevant detail to answer the opening question", "A purpose directs attention to pertinent information."],
    ["A digital report contains an article, captions, and suggested links.", "Navigating relevant digital information", "Teach students to identify which feature answers their question", "Selects a useful feature and explains its relevance", "Digital navigation supports comprehension when it serves a purpose."],
    ["A class records disconnected science facts from one paragraph.", "Organizing relationships with notes", "Use columns for design choices and effects", "Explains one effect by linking details in the notes", "Organized notes connect information rather than merely accumulate it."],
    ["A reader overlooks the report’s sections when preparing a summary.", "Outlining a text’s organization", "Map each heading to its major point", "Writes a summary reflecting the main sections", "An outline makes the text hierarchy visible."],
    ["A partner discussion repeats the title but does not explain findings.", "Academic conversation grounded in text", "Ask students to pose a question and cite an answer", "Explains a new finding with a relevant source detail", "Conversation develops understanding when it is accountable to evidence."]
  ],
  "0007.2": [
    ["A garden report gives the exact number of classes participating.", "Literal retrieval", "Locate the stated number in the report", "Reports the exact number and where it appears", "The information is explicit."],
    ["A student must explain why planting dates might affect growth.", "Inferential reasoning", "Combine cues about temperature and growing time", "Explains a plausible effect with textual support", "The causal connection must be constructed from details."],
    ["A writer claims the garden improved attendance without comparison data.", "Evaluating a claim’s support", "Identify the evidence needed to test the claim", "Justifies why the report’s evidence is limited", "The reasoning concerns whether data warrant the conclusion."],
    ["An answer lists rainfall totals when asked what a dry month might imply.", "Moving from facts to an inference", "Link the totals to a plausible impact described by the text", "Explains a consequence rather than merely reporting a fact", "Retrieval alone does not supply the implied relationship."],
    ["A pupil is asked which of two charts is more useful for testing a claim.", "Evaluation using a relevant criterion", "Compare each chart’s variables with the question", "Judges the charts using the same evidence criterion", "This requires assessing usefulness rather than locating a value."]
  ],
  "0007.3": [
    ["A local survey sampled only adult commuters, but the article generalizes to children.", "Evaluating who the evidence represents", "Compare the sample with the population in the claim", "Explains which conclusion the sample can support", "Sampling limits matter when generalizing."],
    ["A bike company ad praises its product using unnamed reviewers.", "Considering source purpose", "Compare advertising intent with an independent report", "Cites a reason the claim needs corroboration", "Purpose and evidence affect credibility."],
    ["A post shares water-quality figures from ten years earlier.", "Checking date and relevance", "Compare publication date with the current research question", "Identifies whether the old data answer a present-day claim", "A credible old result may not support a current claim."],
    ["An explanation of park use omits responses from nearby residents.", "Checking for absent perspectives", "List whose views appear and whose are missing", "Explains how adding a missing perspective might change the conclusion", "Evidence can reflect only a subset of relevant voices."],
    ["An attractive infographic has no source for its percentages.", "Verifying the origin and method", "Trace the figures to their source or mark them as unverified", "Distinguishes corroborated data from unattributed claims", "Visual polish is not evidence of accuracy."]
  ],
  "0007.4": [
    ["A learner says shade is the main idea of an article on courtyard design.", "Central idea beyond topic", "Combine paragraph gists into a statement about the author’s point", "Supports a central statement with details from different sections", "The topic labels the subject without saying what the author explains."],
    ["A student cites paint color to summarize how a roof reduces heat.", "Distinguishing relevant support from a minor detail", "Test whether each detail explains the central point", "Selects a detail that supports the important relationship", "An accurate fact can still be irrelevant to the main idea."],
    ["A student replaces increased runoff caused erosion with erosion increased runoff.", "Accurate paraphrase preserves causal direction", "Mark cause and effect before restating", "Paraphrases a fresh causal sentence without reversal", "New wording should preserve the original relationships."],
    ["An article describes two projects sharing a cost limit but never states why.", "Drawing a supported informational inference", "Connect the shared details to a plausible explanation", "Distinguishes the inference from what is stated", "An inference is constrained by source evidence."],
    ["A child accurately recounts each paragraph but cannot combine them.", "Synthesis of paragraph ideas", "Group gists and test a central statement against the whole text", "Explains how each major section supports a brief summary", "Independent paragraph recall does not automatically create a coherent whole."]
  ],
  "0007.5": [
    ["A report uses years and describes successive stages of construction.", "Chronological organization", "Build a timeline of major steps", "Orders new events and explains the sequence", "Chronology organizes by time."],
    ["An article discusses two roofs by cost, lifespan, and shade.", "Compare-and-contrast organization", "Create a chart using shared criteria", "Describes a similarity and a difference by the same criterion", "Comparison organizes evidence across common dimensions."],
    ["A text explains how exposed soil gets washed into a stream.", "Cause-and-effect structure", "Draw arrows and label the evidence for each link", "Explains how a new cause leads to an outcome", "This structure explains relationships rather than merely ordering events."],
    ["An article presents flooding and then evaluates a rain garden proposal.", "Problem–solution structure", "Separate the problem, proposal, and evidence of likely effects", "Explains how the proposed solution addresses the new problem", "The proposal is best understood in relation to the identified need."],
    ["An editorial argues that a rooftop garden is worth its cost.", "Author’s purpose and argument development", "Distinguish the claim, the reasons, and the supporting evidence", "Evaluates whether one detail supports the stated claim", "Persuasive structure organizes evidence to advance a position."]
  ],
  "0007.6": [
    ["A graph shows shade at different times and a text claims trees cool the area.", "Integrating a visual with a textual claim", "Read graph labels and connect relevant values to the claim", "Explains which graph evidence supports the claim and how", "The visual adds measurements that need interpretation."],
    ["Two studies of park attendance reach different conclusions in different seasons.", "Comparing scope and context across sources", "Record the dates and sampling periods for both", "Explains which differences in scope might affect the conclusions", "Different methods and contexts can produce different results."],
    ["A poster reports correlation, and an article claims it proves a cause.", "Distinguishing association from causal evidence", "Ask what other causes the studies considered", "States a qualified conclusion supported by both sources", "Association alone does not isolate a cause."],
    ["A student reads a graph pattern backwards after ignoring the axes.", "Interpreting visual features accurately", "Check scale, variables and units before drawing a trend", "Describes another chart using its correctly labeled units", "The axis labels determine which variable changed."],
    ["Two authors agree about an event but cite different forms of evidence.", "Synthesizing accounts with source attribution", "Compare direct observations with retrospective accounts", "Uses each source for the claim it can best support", "Synthesis can retain the distinct contribution of each source."]
  ],
  "0007.7": [
    ["A pupil predicts pooling even after reading that water passes through the soil.", "Updating a prediction with new information", "Mark the contradictory clue and think aloud through revision", "Revises a new prediction when the evidence changes", "A prediction is provisional."],
    ["A reader misunderstands which section is being compared in a dense article.", "Rereading and annotating a relationship", "Underline each compared item and identify the shared criterion", "Paraphrases a fresh comparison accurately", "Strategic annotation helps recover the relationship."],
    ["A class reads about evaporation after observing a wet cloth dry.", "Activating relevant background knowledge", "Connect the observation with the text’s new explanation", "Explains a fresh example in light of the text", "Prior knowledge supports comprehension when connected and checked."],
    ["Students can repeat a paragraph without explaining its point.", "Paraphrasing to test understanding", "Model restating the important relationship in different words", "Gives an accurate independent paraphrase of a fresh paragraph", "Exact repetition can mask a gap in meaning."],
    ["A group needs to practice questioning and clarification in nonfiction.", "Reciprocal teaching for informational text", "Have students rotate roles using a section of the article", "Generates and resolves a useful question with text evidence", "The roles make comprehension decisions visible."]
  ],
  "0007.8": [
    ["A reader wants Wednesday’s rainfall total from a table.", "Scanning for a specific fact", "Locate the row and corresponding column", "Finds a different named value accurately", "The reading goal is targeted retrieval."],
    ["A student previews a report to see whether it covers long-term weather trends.", "Skimming to establish scope", "Read headings, introduction, and conclusion quickly", "Identifies a relevant section for further reading", "An overview serves selection before detailed analysis."],
    ["A pupil evaluates whether the rainfall trend applies to an entire state.", "Close rereading of methods and limits", "Examine where the samples were taken", "Qualifies the conclusion using evidence on coverage", "Evaluation requires attention to methodological details."],
    ["A reader encounters many unfamiliar technical terms in one section.", "Adjusting pace for complexity", "Slow down, clarify the key terms, and reread the explanation", "Explains a complex new paragraph with its terms intact", "Reading pace should respond to technical demand."],
    ["A student rereads every line to locate one explicit date.", "Choosing a more efficient strategy for purpose", "Scan for date formats and chronology cues", "Locates a known type of detail without unnecessary rereading", "The task calls for retrieval rather than interpretation of the full argument."]
  ],
  "0007.9": [
    ["Students compare a worker’s letter with a historian’s account of the event.", "Distinguishing primary and secondary sources", "Classify each by its relationship to the inquiry", "Explains what each contributes to a historical question", "A participant’s record and later interpretation serve different functions."],
    ["A reader interprets power in an exponent lesson as political authority.", "Disciplinary word meaning", "Compare mathematical and social studies uses", "Chooses the appropriate meaning in a fresh example", "Subject context constrains meaning."],
    ["A pupil gives a personal approval statement in an objective summary.", "Separating summary from evaluation", "Restate the source’s main points without personal judgment", "Summarizes a fresh passage and labels any evaluation separately", "A summary reports what the source says."],
    ["A science student treats a graph legend like a book’s table of contents.", "Reading a field-specific representation", "Use the legend to match symbols to variables", "Explains a new graph using its legend", "Disciplinary reading relies on conventions specific to representations."],
    ["A class calls a firsthand letter trustworthy for every aspect of the event.", "Evaluating limitations of a primary source", "Ask what the writer personally observed and what is outside their view", "States one useful contribution and one limit", "Direct evidence still has a perspective and scope."]
  ],
  "0007.10": [
    ["A student lists facts about erosion without showing the causal sequence.", "Using a causal chart for summary", "Connect each cause to its effect and cite the supporting passage", "Writes a new summary with causal direction intact", "An organizer should capture the relationships the summary needs."],
    ["A discussion circles personal opinions about a science text.", "Grounding discussion in reading", "Require each explanation to include a relevant detail", "Responds to a partner’s claim using text evidence", "Text-based conversation advances understanding of the source."],
    ["A learner copies full paragraphs into notes.", "Selective outlining and note taking", "Use headings and phrases for key ideas and details", "Produces notes that preserve structure without copying", "Good notes organize rather than replicate text."],
    ["A child changes can contribute to into always causes when paraphrasing.", "Preserving strength of claims", "Compare the original wording with possible paraphrases", "Restates a fresh qualified claim accurately", "Accurate paraphrase preserves certainty as well as topic."],
    ["A group collects notes but never explains which detail supports the claim.", "Synthesizing notes in writing", "Use the notes to compose and justify a one-sentence central idea", "Connects a fresh key detail to the new central statement", "The goal is to turn selection of facts into a coherent explanation."]
  ],
  "0007.11": [
    ["A difficult science text contains two essential unfamiliar terms.", "Vocabulary access with a common content goal", "Preview those terms and retain the same causal reasoning prompt", "Explains the relationship on unfamiliar text", "The scaffold changes access without removing the target."],
    ["A pupil retrieves facts but misses comparison because sentences are dense.", "Syntax scaffold for nonfiction comparison", "Unpack one clause structure, then let the student compare independently", "Compares two claims in a similar new paragraph", "Sentence support should make the same analytical task accessible."],
    ["A group answers after a read-aloud but struggles independently due to decoding.", "Maintaining content access while targeting decoding separately", "Provide oral access for the reasoning lesson", "Explains the argument with evidence after hearing the text", "The oral route retains the reasoning demand while reducing print access barriers."],
    ["A learner already synthesizes details within a single article.", "Extension across sources", "Add a conflicting second explanation and ask for a qualified conclusion", "Integrates relevant details from both texts", "Additional sources increase intellectual complexity."],
    ["A pupil fills in a teacher-completed chart but cannot summarize from scratch.", "Fading support toward independent comprehension", "Remove part of the organizer in a new reading", "Summarizes its main relationship without supplied entries", "Reduced support tests whether the strategy has become usable independently."]
  ],
  "0008.1": [
    ["A teacher wants to assess whether children can orally delete a phoneme.", "Sound-only measure of phonemic awareness", "Present words orally without letters", "Deletes the target sound in fresh oral examples", "Print would introduce a separate decoding demand."],
    ["A child reads memorized words and the teacher wants to test decoding transfer.", "Measure of unfamiliar sound–spelling application", "Include pronounceable pseudowords with taught patterns", "Blends new forms using the taught correspondences", "Unfamiliar forms reduce reliance on a memorized word list."],
    ["A learner reads known words correctly but seems choppy in a passage.", "Passage task for prosody", "Record phrasing, pausing, and expression in an unfamiliar passage", "Shows meaningful grouping on a new connected-text sample", "Isolated words do not reveal passage phrasing."],
    ["A teacher wants to know whether a child knows the meaning of portable.", "Direct vocabulary measure", "Ask the child to explain or apply the term orally", "Gives an appropriate example and explains why it fits", "The task samples meaning without an unnecessary print demand."],
    ["A reader answers well after listening but poorly after independent reading.", "Parallel measures to locate a print barrier", "Compare reading and listening with targeted word-reading evidence", "Shows a stable performance contrast across comparable tasks", "Using more than one measure narrows the interpretation."]
  ],
  "0008.2": [
    ["A small group scores 4, 4, and 5 on comparable vowel-team probes.", "Limited growth on a repeated measure", "Review the error pattern and revise explicit practice", "Shows a higher stable level on equivalent new probes", "A trend across comparable tasks supports adjusting instruction."],
    ["A learner has one unusually low probe score after several higher scores.", "A single result needs confirmation", "Repeat on an equivalent form and check conditions", "Returns to the prior level or shows a replicated decline", "One point provides limited evidence of a change."],
    ["A posttest has easier words than a pretest.", "Form difficulty confounds the comparison", "Choose parallel probes with similar pattern demands", "Shows improvement on forms matched for difficulty", "Score gains could otherwise reflect easier tasks."],
    ["A group misses different phonics patterns after the first intervention cycle.", "Use error analysis to retarget instruction", "Examine each pattern before deciding how to regroup", "Shows change on the specific patterns assigned next", "A total score can hide different needs."],
    ["A team discovers that an intervention was delivered only twice instead of six times.", "Check instructional dosage and fidelity", "Restore the intended schedule before judging response", "Shows a trend after consistent implementation", "The data reflect the instruction students actually received."]
  ],
  "0008.3": [
    ["All first graders complete a brief early literacy measure at the start of term.", "Screening for potential risk", "Use the results to identify who needs follow-up", "Flags a student for a targeted probe rather than assigning a diagnosis", "A screener is designed for early identification."],
    ["A teacher wants to identify which vowel spelling underlies a flagged reading score.", "Diagnostic assessment", "Administer a focused pattern inventory", "Distinguishes the fragile pattern from strengths", "A diagnostic measure narrows the underlying instructional target."],
    ["An exit ticket changes tomorrow’s lesson.", "Formative use of assessment", "Use the response to decide what to reteach", "Revisits the skill with instruction adjusted to the error", "The use of evidence during instruction makes it formative."],
    ["A team gives a short equivalent measure every week during intervention.", "Progress monitoring", "Compare repeated results against the goal line", "Shows a sustained trend on comparable probes", "The repeated schedule samples growth over time."],
    ["A teacher reports what students achieved when the unit ends.", "Summative use of assessment", "Evaluate a final task against the unit criteria", "Documents level of attainment at the end", "The timing and decision concern accumulated achievement."]
  ],
  "0008.4": [
    ["A score report places a pupil at the 70th percentile.", "Norm-referenced interpretation", "Interpret standing relative to the specified group", "Explains a percentile without calling it percent correct", "A percentile compares a learner with a reference distribution."],
    ["A report shows mastery of seven out of ten target patterns.", "Criterion-referenced interpretation", "Compare performance with the defined skills or cutoff", "Identifies which patterns meet the agreed expectation", "The comparison is with a criterion rather than other students."],
    ["A measure yields very different scores on comparable occasions.", "A reliability concern", "Check consistency across tasks and administration", "Finds stable scores with comparable conditions and forms", "Reliability concerns consistency."],
    ["A printed vocabulary test is proposed as a pure measure of oral phonemic awareness.", "A validity concern", "Choose a pronunciation or manipulation task without print", "Collects evidence matching the interpretation being made", "Validity depends on the specific interpretation and intended use."],
    ["A word-reading score is depressed by unfamiliar instructions for one group.", "Possible bias from an irrelevant demand", "Verify access and seek alternative evidence before comparing groups", "Shows comparable performance when irrelevant barriers are addressed", "A difference attributable to task access can mislead interpretation."]
  ],
  "0008.5": [
    ["A class completes a quick paper word sort before grouping.", "Efficient group assessment", "Use it to flag patterns, then follow up individually as needed", "Identifies a classwide pattern and students needing clarification", "Group tasks quickly reveal broad trends."],
    ["A teacher needs to hear partial blends and self-corrections.", "Individual oral reading record", "Listen to one learner and record actual responses", "Distinguishes a substitution from a successful self-correction", "The teacher needs evidence of the individual reading process."],
    ["A child’s worksheet does not reveal why they misread a vowel.", "Individual diagnostic inventory", "Probe contrasts and ask the learner to read aloud", "Identifies which correspondence the learner applies", "Individual sampling exposes errors hidden on a group sheet."],
    ["A teacher needs a common initial picture of how well students summarize.", "Group written text response", "Ask everyone to summarize the same accessible passage", "Shows which students name the main idea and relevant support", "A common prompt can provide efficient classroom evidence."],
    ["The group word sort and oral sample give contradictory evidence.", "Triangulating before changing instruction", "Compare task demands and collect a brief matched follow-up", "Explains what aspect each measure captured", "Different response modes can reveal different strengths."]
  ],
  "0008.6": [
    ["A learner reads practiced real words and misses matched pseudowords.", "Weak transfer of code knowledge", "Probe taught correspondences in unfamiliar forms", "Decodes a new matched item rather than relying on memorization", "Known real words can be recognized without flexible decoding."],
    ["A pupil reads an article smoothly but provides a disorganized retell.", "Meaning-based evidence is needed", "Ask for a retell or explanation of a key relationship", "Explains the relationship with a text clue", "Fluency alone does not show coherent comprehension."],
    ["A student spells hope as hop but recognizes hope on a word list.", "Spelling adds code-based evidence", "Compare decoding and independent dictated spellings", "Retrieves final e in a fresh dictated word", "The spelling task measures a complementary direction of mapping."],
    ["A fast reader identifies high-frequency words but cannot explain their role in a sentence.", "Check construction of meaning separately", "Ask a relevant text-dependent question", "Uses the frequent word within an accurate paraphrase", "Word recognition and sentence comprehension are different targets."],
    ["A child answers well after listening and poorly after reading the same kind of text.", "Combine meaning and code measures", "Add word-reading and parallel listening checks", "Shows consistently stronger listening than independent reading", "The performance contrast suggests examining access through print."]
  ],
  "0008.7": [
    ["Three learners recognize CVC and final-e but miss ai in lists and passages.", "Shared instructional group around ai", "Create a short group routine targeting ai with cumulative material", "Applies ai on fresh text and word examples", "Converging evidence supports a specific temporary group."],
    ["Two children have equal composite scores but one misses consonants and one misses vowels.", "Group by error pattern rather than total", "Choose separate probes and materials for the fragile features", "Improves on the particular target assigned to each learner", "Equal scores can conceal distinct needs."],
    ["A learner hears /sh/ but writes only s.", "A sound–spelling application need with oral strength", "Use sound boxes and map sh to one phoneme", "Writes and reads novel sh words independently", "Oral awareness can support the specific print intervention."],
    ["A student succeeds during guided reading but not alone.", "Plan to fade scaffolding", "Gradually remove the word cue during comparable tasks", "Reads a new target without the prompt", "Independent performance determines when to change support."],
    ["A learner has mastered the target in the intervention group.", "Regroup after demonstrated improvement", "Move to the next demonstrated instructional need", "Maintains the earlier skill while applying the new one", "Flexible grouping follows current evidence."]
  ],
  "0008.8": [
    ["A pupil falls below the district screening threshold once.", "Follow-up for potential risk", "Review classroom evidence and give a targeted probe", "Confirms or clarifies the concern across appropriate tasks", "A screening threshold flags risk rather than defining the need."],
    ["A child shows repeated segmentation difficulty after accessible core instruction.", "Timely targeted intervention", "Begin explicit support while monitoring progress", "Shows change on comparable oral segmentation probes", "Persistent skill evidence can justify early targeted instruction."],
    ["A below-benchmark result occurred during an inaccessible administration.", "Recheck access and testing conditions", "Correct the access problem and collect comparable evidence", "Repeats the skill check under appropriate conditions", "The first result may confound ability with access."],
    ["A teacher wants to wait until the child fails a full unit.", "Act promptly on converging risk evidence", "Coordinate timely support with the reading team", "Receives targeted practice and frequent relevant checks", "Earlier intervention can address a confirmed need before it broadens."],
    ["A learner improves steadily on a targeted intervention.", "Use progress to adjust intensity", "Check transfer and consider fading support", "Maintains the skill on new tasks with less assistance", "Monitoring should change intervention decisions as evidence changes."]
  ],
  "0008.9": [
    ["A student with low vision needs to see independent reading items.", "Visual access with decoding preserved", "Use permitted enlarged print", "Reads the target words independently", "Enlarging the print can remove a visual barrier without supplying the words."],
    ["A teacher proposes reading target words aloud in a decoding test.", "Accommodation changes the construct", "Preserve independent print recognition and follow the tool’s rules", "Produces an interpretable independent decoding sample", "Supplying pronunciation removes the demand the test intends to measure."],
    ["A multilingual learner misinterprets complex spoken directions.", "Direction access distinct from the skill", "Use permitted directions or a neutral practice item", "Demonstrates the target after understanding the directions", "The directions should not introduce an irrelevant barrier."],
    ["A student requests extra time on a standardized timed fluency probe.", "Rate interpretation depends on administration", "Follow approved rules and document any change", "Reports rate with the timing conditions clearly specified", "Changing the time can change what the score means."],
    ["A teacher has test scores from two languages plus classroom work.", "Multiple accessible sources for assessment", "Use preferred-language evidence alongside appropriate English measures", "Identifies which skill patterns are consistent across tasks", "Language proficiency and reading skill can affect performance differently."]
  ],
  "0009.1": [
    ["A pupil cannot orally separate sounds in map.", "Phonemic awareness as a foundational component", "Model oral segmentation with counters", "Separates the phonemes of a new spoken word", "The target is manipulating individual speech sounds."],
    ["A child segments orally but substitutes a vowel in printed words.", "Phonics as a print-link component", "Map the applicable grapheme and practice decoding and encoding", "Uses the taught vowel pattern in fresh print", "The issue concerns applying the sound–spelling relationship."],
    ["A pupil reads the words correctly but loses the passage meaning.", "Direct comprehension instruction", "Model relating the key details and ask for a supported explanation", "Explains the relationship in a new paragraph", "Word recognition contributes to meaning but does not guarantee it."],
    ["A reader encounters an unfamiliar concept and disengages.", "Oral language and purposeful engagement", "Build content knowledge through discussion and accessible text choices", "Uses the target concept to explain an idea from new text", "Knowledge and motivation can support meaningful reading."],
    ["A class writes and rereads sentences with newly learned spellings.", "Integration of encoding and fluent reading", "Connect dictation with natural rereading and feedback", "Spells and reads the target in a new sentence", "Writing and reading reinforce complementary representations."]
  ],
  "0009.2": [
    ["A class reads a water-use article and must write an explanation.", "Align reading and written evidence", "Annotate a cause and use it in an evidence-based paragraph", "Supports a written explanation with a relevant passage detail", "Both modes work toward the same content and reasoning goal."],
    ["Partners discuss a claim before students compose a response.", "Oral rehearsal linked to writing", "Model restating a peer’s reason before writing independently", "Uses accurate oral evidence in a coherent written explanation", "Speaking and listening can strengthen the planned writing task."],
    ["A teacher wants language instruction within a causal text unit.", "Teach a useful language feature explicitly", "Practice because and therefore orally and in writing", "Uses a connective showing the correct causal direction", "Language instruction can clarify the relationship students must express."],
    ["Students will debate two texts with different explanations.", "Integrating discussion with text analysis", "Require source evidence and attentive response to peers", "Compares both accounts and responds accurately to another speaker", "Reading, speaking, and listening have observable criteria."],
    ["A rubric gives one participation score for discussion and writing.", "Assess distinct integrated strands", "Score evidence selection, oral response, and written explanation separately", "Shows which strand needs additional instruction", "A shared task can contain separate learning targets."]
  ],
  "0009.3": [
    ["A child recognizes a cereal logo despite changed letters.", "Visual-cue recognition before alphabetic mapping", "Teach explicit sound–spelling connections in simple words", "Reads a new word without relying on logos or pictures", "Visual familiarity alone does not demonstrate use of phonemes."],
    ["A learner says ran for rain using mainly initial and final letters.", "Partial alphabetic use", "Model mapping every sound and corresponding grapheme", "Uses the medial spelling in a fresh example", "Attention to some letters leaves part of the printed sequence unused."],
    ["A pupil decodes unfamiliar CVC patterns by mapping all sounds.", "Full alphabetic use on the sampled patterns", "Extend cumulative practice to additional taught patterns", "Reads a new regular form using the complete grapheme sequence", "The child demonstrates more complete sound–spelling mapping."],
    ["A reader uses ight and common suffixes as intact chunks.", "Consolidation of larger units", "Compare bases, rimes, and endings across multisyllable words", "Applies a familiar chunk to read an untaught word", "Larger known units can support efficient recognition."],
    ["A fast decoder misunderstands a text that assumes specialized knowledge.", "Comprehension as active meaning construction", "Build relevant knowledge and monitor the interpretation against text", "Explains a new related passage with supporting evidence", "Efficient word recognition is only one contributor to comprehension."]
  ],
  "0009.4": [
    ["A standard requires an inference justified with two details.", "Align the task to the reasoning standard", "Ask students to generate an inference and explain both details", "Produces an independent inference backed by two relevant clues", "An aligned task requires the full stated demand."],
    ["One reader needs an accessible passage for the same inference goal.", "Differentiate resources while keeping criteria", "Provide a text the learner can access and maintain the evidence requirement", "Meets the same inference criterion using accessible text", "Changing access need not lower cognitive demand."],
    ["A group needs several extra modeling opportunities.", "Differentiate intensity", "Add guided practice before independent assessment", "Applies the same target independently after extra practice", "Instructional support can vary while the outcome stays common."],
    ["A pupil has mastered literal questions and is ready to evaluate evidence.", "Increase complexity based on demonstrated mastery", "Introduce a claim and compare the strength of the supporting details", "Justifies an evaluation against appropriate evidence", "Complexity can grow with demonstrated readiness."],
    ["An exit ticket measures matching although instruction targeted supported analysis.", "Repair assessment alignment", "Replace matching with an explanation that requires evidence", "Demonstrates the analytical process in the response", "A recognizable answer format may hide the intended reasoning."]
  ],
  "0009.5": [
    ["Exit tickets show one group lists details and another misses the central idea.", "Plan flexible groups from patterns", "Teach locating details to one group and synthesizing them to the other", "Improves on the specific gap in a fresh short text", "A shared activity score does not explain an individual learning need."],
    ["A teacher needs time to confer while others read independently.", "Organize meaningful concurrent tasks", "Assign accessible partner or independent practice with a clear purpose", "Each group produces evidence of its assigned learning goal", "Management should protect meaningful learning time."],
    ["A student who struggled yesterday meets the goal independently today.", "Use new evidence to regroup", "Move the learner to practice matching current performance", "Maintains the earlier skill and succeeds at the new target", "Flexible groups should respond to changing evidence."],
    ["A teacher plans tomorrow’s groups using only a broad benchmark category.", "Use a task-specific follow-up", "Compare exit-ticket explanations and classify error types", "Assigns each group a target supported by current work", "Benchmarks flag general performance and can miss task-specific needs."],
    ["A group races through independent work without feedback.", "Plan how to monitor during differentiated practice", "Set a brief check with criteria and confer on errors", "Explains the taught strategy correctly on a new item", "Practice format matters when it gives usable feedback and evidence."]
  ],
  "0009.6": [
    ["All learners receive research-aligned standards-based core instruction.", "Tier 1 instruction", "Plan explicit core teaching with routine classwide checks", "Shows progress on the core objective across the class", "Tier 1 serves all students."],
    ["Several readers need additional targeted vowel-pattern practice.", "Tier 2 supplemental intervention", "Provide extra small-group instruction alongside core lessons", "Shows progress on comparable target probes", "Tier 2 supplements core instruction for a shared need."],
    ["Persistent individual difficulty continues after appropriate small-group support.", "Tier 3 individualized intensity", "Increase tailoring, practice and monitoring in coordination with the team", "Shows a trend on the individual target with documented dosage", "Intensive intervention changes level and specificity of support."],
    ["A team has weekly scores but no record of attendance or implementation.", "Check fidelity before changing tiers", "Review delivery and coordinate a consistent intervention plan", "Interprets progress in light of implemented instruction", "Inconsistent implementation can cloud interpretation."],
    ["Learners are advancing steadily but still placed by an initial cutoff.", "Use ongoing evidence in tiered decisions", "Review the data trend with the reading team", "Maintains progress as the team adjusts support", "MTSS roles and supports can change with current evidence."]
  ],
  "0009.7": [
    ["Two passages have identical readability levels but one uses dense explanations and diagrams.", "Qualitative complexity differences", "Examine structure, language, representations, and knowledge demands", "Explains why one text needs added support for the given reader", "Numerical measures do not capture every relevant demand."],
    ["A first grader can read only recently taught correspondences.", "Decodability for independent practice", "Select a passage rich in known spellings", "Applies the target accurately without pictures or prompts", "The reader’s taught patterns determine the match."],
    ["A story has vivid pictures that explain action beyond the words.", "Illustrations as meaning supports", "Ask how the image contributes information", "Integrates a fresh visual and text detail", "Pictures can advance comprehension without serving as word-identification cues."],
    ["A predictable text lets students complete sentences without attending to print.", "Predictability can confound a decoding check", "Use fresh decodable sentences without a recurring language pattern", "Recognizes target words accurately in changed contexts", "Sentence predictability can allow guessing."],
    ["An advanced reader needs to analyze the author’s evidence in a short dense text.", "Reader and task factors affect complexity", "Choose a brief passage with suitable reasoning demand and evidence", "Evaluates the claim with relevant evidence", "The same passage can have different demands under different tasks."]
  ],
  "0009.8": [
    ["A migration unit uses a narrative, a map and a historical account.", "Coherent varied text set", "Give each source a role in a shared inquiry", "Combines evidence from the three resources accurately", "Complementary genres support different aspects of knowledge building."],
    ["A collection includes only recent accounts from one viewpoint.", "Balance perspectives and periods", "Add sources from different communities or time periods", "Explains how a position or experience changes across accounts", "Diversity of perspective broadens the inquiry."],
    ["A teacher pairs complex authentic literature with accessible independent texts.", "Match support and independent practice", "Read the complex source aloud and assign manageable related reading", "Develops knowledge from both routes", "Different texts can serve different instructional purposes."],
    ["A set includes stories from multiple cultures with no connection to the unit.", "Organize diversity around a substantive question", "Make a shared theme or issue guide text selection", "Compares culturally grounded responses to the inquiry", "Coherence helps readers integrate a varied set without flattening differences."],
    ["A teacher wants short and long sources in one content unit.", "Vary text length to fit purpose", "Pair a brief primary excerpt with substantial background reading", "Cites what each source contributes to an explanation", "Length should serve what the text must do for the learner."]
  ],
  "0009.9": [
    ["A teacher rereads a rich passage first for its central claim.", "First reading for overall meaning", "Summarize the claim before moving into detail", "States the main claim in a different excerpt", "A first pass gives later analysis an organizing frame."],
    ["A second reading investigates how one sentence structures the argument.", "Close attention to craft and syntax", "Mark a meaningful clause or transition and explain its effect", "Explains the role of a similar transition in new text", "Close reading requires explaining how specific language works."],
    ["A third reading compares the evidence across two paragraphs.", "Connecting evidence across the passage", "Use text-dependent questions to compare contributions", "Explains which paragraph more directly supports the claim", "The return to the text serves a deeper purpose."],
    ["A class highlights nearly every line during a reread.", "Purposeful annotation", "Mark only details relevant to the current question", "Uses a selected annotation to explain a relationship", "Annotation is valuable when guided by an interpretive goal."],
    ["A group discussion about an excerpt relies on general opinions.", "Collaborative textual analysis", "Have each participant cite a line before responding", "Builds on or challenges a peer’s interpretation using evidence", "Collaborative discussion is accountable to the shared text."]
  ],
  "0009.10": [
    ["A child avoids reading because choices are consistently too difficult.", "Accessible choice and confidence", "Offer manageable selections across personally meaningful topics", "Chooses a text willingly and reads with sustained understanding", "Appropriate challenge supports efficacy."],
    ["A teacher controls every title despite wide differences in student interests.", "Motivation through meaningful choice", "Provide curated options compatible with the instructional goal", "Explains a reading choice and engages with its content", "Choice can coexist with instructional expectations."],
    ["A family wants ways to support reading in the home language.", "Home engagement through feasible options", "Offer take-home texts and invite discussion in that language", "Shares a meaningful explanation from an at-home reading experience", "Home-language participation can build knowledge and engagement."],
    ["A pupil reports pages read but cannot say what happened.", "Measure engagement and meaning together", "Confer about a recent reading choice and ask for a supported summary", "Gives a coherent response as well as evidence of participation", "Volume is not a complete indicator of comprehension."],
    ["A student improves with effort but dismisses that success.", "Feedback for reading self-efficacy", "Name the specific strategy and progress observed", "Identifies the strategy used to succeed on a new task", "Specific success evidence can strengthen confidence in controllable actions."]
  ],
  "0009.11": [
    ["A teacher wants technology to help students hear their own phrasing.", "Digital recording aligned with a fluency goal", "Record a brief oral read and provide focused playback feedback", "Improves phrasing in a fresh recording", "The tool exposes the target performance for reflection."],
    ["A reading app reports only click counts and time on screen.", "Engagement data do not establish learning", "Collect evidence of the actual reading skill outside click metrics", "Applies the target independently on a new item", "Activity totals do not reveal quality of thinking."],
    ["A student needs access to science knowledge beyond current decoding.", "Assistive audio for a content goal", "Offer text-to-speech when independent decoding is outside the goal", "Explains science concepts using source details", "Audio can give access without providing the reasoning."],
    ["A program supplies pronunciation during a word-reading assessment.", "Technology changes the measured decoding demand", "Collect a separate independent sample without pronunciation cues", "Reads the words without device support", "Providing the answer conflicts with testing independent decoding."],
    ["A quiz app rewards fast guesses on vocabulary.", "Evaluate feedback and transfer quality", "Require explanations or authentic use after digital practice", "Uses the target word accurately in a fresh context", "Speed and badges are weak evidence of vocabulary depth."]
  ],
  "0009.12": [
    ["A learner hears /sh/ but omits h in dictated words.", "Targeted grapheme practice built on oral strength", "Move one token for /sh/ and replace it with sh", "Spells a fresh sh example without the model", "The routine connects a known sound with its spelling."],
    ["A pupil needs help interpreting an although construction.", "Concrete scaffold for academic syntax", "Mark the two clauses and paraphrase each", "Explains a fresh contrast sentence independently", "A visible structure supports the missing language relationship."],
    ["A reader with a useful home-language cognate hesitates at its English form.", "Transfer of related linguistic knowledge", "Compare meanings and explicitly teach the changed spelling or pronunciation", "Uses a genuine cognate to interpret a fresh passage", "Existing language knowledge can support targeted English learning."],
    ["A learner performs correctly only with teacher hand cues.", "Fade a multisensory support toward independence", "Use the movement briefly, then remove it on fresh examples", "Applies the skill without the movement cue", "A support should strengthen the intended skill rather than remain necessary."],
    ["A student masters the practiced words and is ready for more.", "Skill extension after independent mastery", "Add more complex forms or a transfer text", "Applies the same principle to an unfamiliar challenge", "Extension builds on demonstrated learning."]
  ],
  "0010.1": [
    ["A pupil reads 96 of 100 attempted words correctly.", "Sampled word-reading accuracy", "Convert the result to accuracy and examine the four errors", "Distinguishes an accuracy percentage from a type of error", "The total describes proportion correct without locating the source of mistakes."],
    ["A pupil attempts 83 words in one minute and misreads 5.", "78 words correct per minute", "Subtract the errors and document the timing", "Calculates WCPM on a comparable new record", "The score is correct words per minute, not total attempts."],
    ["A student reads 98% correctly but isolates nearly every word.", "Prosody need with relatively accurate word reading", "Listen for meaningful boundaries and model phrases", "Phrases an unmarked fresh passage appropriately", "High accuracy can coexist with monotone or choppy delivery."],
    ["A student reads hope as hop, cute as cut, and leaves final e out of rope in dictation.", "Converging evidence of a final-e need", "Compare matching reading and spelling errors before choosing the target", "Applies the spelling pattern in fresh reading and dictation", "The same weakness appears across tasks."],
    ["A student gives 83 WCPM with no benchmark or comparable sample.", "Rate score with limited interpretability", "Describe the rate and seek a relevant comparison before judging it", "Uses a comparable benchmark or trend to qualify the interpretation", "A number alone cannot establish whether the rate is below expectation."]
  ],
  "0010.2": [
    ["A learner reads shop and map accurately but reads hope as hop.", "Demonstrated closed-syllable strength plus final-e need", "Cite accurate examples and contrasting long-vowel errors", "Supports both claims with actual responses", "Success evidence and need evidence serve different claims."],
    ["A pupil maps sh in spoken ship but writes sip.", "Phoneme awareness strength with print-mapping need", "Use an oral example and the written omission in the analysis", "Distinguishes the speech-sound skill from the spelling gap", "Oral segmentation can be successful when encoding is weak."],
    ["A reader identifies common words accurately but pauses inside phrases.", "Accuracy strength and phrasing need", "Quote a recorded pause and cite accurate word responses", "Names a prosody need grounded in the recorded phrasing", "A pacing observation does not erase accuracy evidence."],
    ["A child reads walk but consistently omits -ed while reading.", "Base-word recognition and inflection need", "Cite accurate bases and repeated ending omissions", "States a narrow claim about suffix application", "Morphology explains the repeated difference between the base and form."],
    ["A learner makes one error on rain and reads the other vowel teams correctly.", "Need for cautious interpretation of an isolated error", "State the single observed error and seek corroboration", "Finds a repeated pattern before naming a general target", "One substitution is weaker evidence than a recurring pattern."]
  ],
  "0010.3": [
    ["A pupil omits final e across decoding and spelling.", "Targeted sound–spelling instruction", "Model hop and hope, sort, dictate, and read fresh words", "Applies final e in reading and spelling new words", "The routine directly contrasts the patterns involved in both tasks."],
    ["A pupil hears three sounds in ship but writes sip.", "Targeted digraph mapping", "Replace the first sound counter with sh and guide dictation", "Maps sh to /sh/ in an untaught example", "Instruction preserves the student’s oral strength and teaches the missing correspondence."],
    ["A reader is accurate but reads word by word.", "Targeted phrasing and prosody instruction", "Model, echo read, and fade phrase marks", "Groups meaningfully in a fresh unmarked passage", "The routine targets prosody rather than increasing speed alone."],
    ["A student omits past-tense endings in a passage.", "Targeted analysis of a morpheme", "Mark the base and suffix, read the complete form, then dictate it", "Retains -ed in independently read fresh words", "The student needs to attend to the meaningful written ending."],
    ["A reader guesses portions of longer words despite knowing their vowels.", "Targeted syllable and word-part analysis", "Mark vowel units and a likely syllable split, then blend the full word", "Applies the strategy to a novel multisyllable form", "Larger print units help organize the whole written word."]
  ],
  "0010.4": [
    ["A writer says contrasting hop and hope will help because it is fun.", "Explain the sound–spelling mechanism", "Explain how final e changes the expected vowel sound in the target pattern", "Links the observed short-vowel errors to use of the final-e pattern", "Engagement alone does not supply the causal instructional rationale."],
    ["A student drops one consonant in oral clusters.", "Explain the value of one counter per sound", "Explain how separate tokens preserve each phoneme in the cluster", "Segments a fresh cluster without losing either consonant", "The routine directs attention to the missing sound."],
    ["A pupil omits -ed on accurate base words.", "Explain how a stable spelling represents past tense", "Connect the written ending to its spoken forms and grammatical function", "Reads a new past-tense form while retaining the ending", "The mechanism needs to address attention to the affix."],
    ["A reader is accurate but runs through meaningful phrase boundaries.", "Explain how phrasing supports syntax and meaning", "Tie modeled pauses to clause or phrase boundaries", "Reads and explains the relationship in fresh text", "Pausing with meaning is a more specific rationale than reading faster."],
    ["A learner improves during heavily prompted word reading.", "Explain why transfer evidence matters", "Describe how a fresh independent item removes the prompt", "Uses the target on a new word without assistance", "Prompted accuracy alone cannot establish independent use."]
  ],
  "0011.1": [
    ["A child retells the events in order and repeats an event when asked about a motive.", "Literal strength with an inference gap", "Compare the retrieval task and the motivation question", "Explains a motive using action and dialogue from a new story", "The second task requires reasoning beyond what was stated."],
    ["A learner names the article facts but gives a topic-only main idea.", "Detail retrieval with a synthesis gap", "Compare the recalled facts with the central idea demanded", "States a central idea drawing on multiple relevant details", "Accurate retrieval can coexist with weak integration."],
    ["A pupil accurately decodes a term but paraphrases it with the opposite meaning.", "A meaning problem despite successful pronunciation", "Check the vocabulary and surrounding context", "Paraphrases the correct sense in a fresh sentence", "Word recognition does not establish word meaning."],
    ["A reader paraphrases two accounts accurately but treats them as equally credible.", "A need in evaluative comparison", "Identify evidence types and ask what each establishes", "Compares the strength and limits of both accounts", "Accurate recall does not verify evaluation of evidence."],
    ["A pupil reverses the meaning of only sentences beginning with although.", "A possible academic syntax need", "Compare interpretation of clause relationships on a fresh sample", "Paraphrases the contrasting facts without reversal", "Repeated errors in the same construction narrow the hypothesis."]
  ],
  "0011.2": [
    ["A pupil names the setting correctly but explains a character’s apology as because she did.", "Evidence for literal strength and motive-inference need", "Cite the setting answer and quote the unsupported motive answer", "Identifies both claims using distinct exhibit details", "The two responses show different levels of comprehension."],
    ["A student defines erosion and states several facts, then answers rocks for the main idea.", "Evidence for vocabulary and recall versus central idea", "Cite the definition, facts, and topic-only response", "Explains why the word rocks fails to connect the details", "A topic label is narrower than an informative central statement."],
    ["A learner recalls a parent quote and claims it proves all families visited more.", "Using evidence without evaluating its scope", "Contrast the relevant quote with the unsupported generalization", "Explains what the quote can and cannot establish", "The statement about one family does not prove the group claim."],
    ["A pupil identifies words in both clauses but assigns the predicate to the wrong subject.", "Academic sentence interpretation need", "Quote both clauses and the mistaken pairing", "Explains the relevant subject–predicate links", "Knowing words separately does not establish their relationships."],
    ["A student lists two proposals correctly and says their reasons are identical because both address shade.", "Need to compare reasoning across texts", "Cite the accurate retrieval and the missing comparison of reasons", "Compares the reasons using details from each source", "A shared goal is not evidence that both authors justify it the same way."]
  ],
  "0011.3": [
    ["A reader can recall events but cannot infer motivation.", "Instruction linking clues to a motive", "Model evidence plus relevant knowledge, then guide a fresh inference", "Supports an independent motive with two clues", "The routine teaches the missing reasoning step."],
    ["A student recalls details yet cannot identify the central idea.", "Instruction in grouping gists and testing scope", "Model paragraph gists and link relevant details to a central claim", "Summarizes a new reading with an accurate central idea", "The target is integration rather than more fact recall."],
    ["A pupil confuses which subject belongs with which clause.", "Practice unpacking academic sentences", "Mark clause boundaries, connect each subject and predicate, then paraphrase", "Accurately restates a different sentence with the same structure", "Making syntax visible helps the reader preserve the relationships."],
    ["A learner evaluates a claim solely by when events happened.", "Instruction on limits of causal evidence", "Use a chart for possible causes and what each detail supports", "Writes a qualified conclusion for a new text", "The routine replaces a premature causal conclusion with evidence weighing."],
    ["A student compares two texts only by naming their shared topic.", "Instruction using common comparison criteria", "Model a side-by-side chart for reasons, evidence, and limitations", "Compares fresh texts with support from both", "Common criteria guide analysis beyond topic recognition."]
  ],
  "0011.4": [
    ["A response says a story map will help a child understand better.", "Skill-specific rationale for connecting events", "Explain how mapping a problem and resolution makes causal connections visible", "Explains a new story’s causal plot without the map", "Naming a tool alone does not identify what the child learns."],
    ["A reader remembers exact wording but cannot connect details to a central idea.", "Rationale that builds on accurate recall", "Explain how grouping relevant gists reveals a common point", "Uses the routine independently in a comparable article", "The learner can use an existing strength to perform new synthesis."],
    ["A pupil fails to explain why a character apologized.", "Mechanism linking observable clues to an implied motive", "Explain how comparing action and dialogue supports a plausible inference", "Justifies a fresh motive with evidence", "The activity explicitly teaches the missing inferential link."],
    ["A learner confuses who did what in a complex sentence.", "Rationale about mapping syntax to meaning", "Explain how pairing each subject with its verb preserves roles", "Assigns roles correctly in a new complex sentence", "The error concerns the relationships among known words."],
    ["A child overgeneralizes from one survey response.", "Rationale about the scope of evidence", "Explain how sorting what is established and what remains uncertain narrows the claim", "Writes a proportionate conclusion from a new sample", "Evaluative comprehension requires matching a conclusion to what the evidence supports."]
  ]
};

const nes890TopicQuizPrompts = [
  "What does this case most directly illustrate?",
  "Which teaching or assessment action best fits this case?",
  "Which evidence best matches the goal in this case?"
];

function nes890TopicQuiz(id) {
  const cases = nes890TopicQuizCases[id];
  const total = cases.length * nes890TopicQuizPrompts.length;
  return `
    <section class="subsection concept-check" aria-labelledby="nes-topic-quiz-title">
      <h2 id="nes-topic-quiz-title">Topic Practice Quiz</h2>
      <p>Answer ${total} questions. Choose one answer per question to see immediate feedback.</p>
      <form data-nes-topic-quiz="${id}">
        ${nes890TopicQuizPrompts.map((prompt, type) => cases.map((studyCase, caseIndex) => {
          const number = type * cases.length + caseIndex + 1;
          const choices = shuffled([caseIndex, (caseIndex + type + 1) % cases.length, (caseIndex + type + 2) % cases.length]);
          return `
            <fieldset data-nes-topic-item="${caseIndex}" data-nes-topic-type="${type}">
              <legend>${number}. ${html(studyCase[0])} ${html(prompt)}</legend>
              ${choices.map(choice => `<button type="button" class="choice concept-answer" data-nes-topic-answer="${choice}">${html(cases[choice][type + 1])}</button>`).join("")}
              <div id="nes-topic-feedback-${number}" data-nes-topic-feedback aria-live="polite" aria-atomic="true"></div>
            </fieldset>`;
        }).join("")).join("")}
        <p data-nes-topic-score role="status" aria-atomic="true">0 of ${total} answered.</p>
        <button class="button" type="reset">Reset topic quiz</button>
      </form>
    </section>`;
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-nes-topic-answer]");
  if (!button) return;
  const form = button.form;
  const fieldset = button.closest("[data-nes-topic-item]");
  if (fieldset.dataset.answered) return;

  const cases = nes890TopicQuizCases[form.dataset.nesTopicQuiz];
  const index = Number(fieldset.dataset.nesTopicItem);
  const type = Number(fieldset.dataset.nesTopicType);
  const choice = Number(button.dataset.nesTopicAnswer);
  const correct = choice === index;
  const studyCase = cases[index];
  const selected = cases[choice];
  const distinction = [
    "“" + selected[1] + "” fits this different example: " + selected[0],
    "That action addresses a different target: " + selected[1] + ".",
    "That result provides evidence about a different target: " + selected[1] + "."
  ][type];
  const feedback = fieldset.querySelector("[data-nes-topic-feedback]");
  fieldset.dataset.answered = correct ? "correct" : "incorrect";
  for (const option of fieldset.querySelectorAll("[data-nes-topic-answer]")) {
    option.disabled = option !== button;
    option.setAttribute("aria-disabled", "true");
    option.classList.toggle("correct", Number(option.dataset.nesTopicAnswer) === index);
    option.classList.toggle("missed", option === button && !correct);
  }
  button.setAttribute("aria-describedby", feedback.id);
  feedback.innerHTML = correct
    ? `<p class="feedback"><strong>Correct.</strong> ${html(studyCase[4])}</p>`
    : `<p class="feedback"><strong>Incorrect.</strong> ${html(distinction)} ${html(studyCase[4])}
        <br><strong>Correct answer</strong> · ${html(studyCase[type + 1])}</p>`;
  const answered = form.querySelectorAll("[data-answered]").length;
  const count = cases.length * nes890TopicQuizPrompts.length;
  const score = form.querySelector("[data-nes-topic-score]");
  if (answered === count) {
    const right = form.querySelectorAll('[data-answered="correct"]').length;
    score.textContent = right + " of " + count + " correct.";
  } else {
    score.textContent = answered + " of " + count + " answered.";
  }
});

document.addEventListener("reset", event => {
  const form = event.target;
  if (!form.hasAttribute("data-nes-topic-quiz")) return;
  for (const fieldset of form.querySelectorAll("[data-nes-topic-item]")) {
    delete fieldset.dataset.answered;
    fieldset.querySelector("[data-nes-topic-feedback]").replaceChildren();
  }
  for (const option of form.querySelectorAll("[data-nes-topic-answer]")) {
    option.disabled = false;
    option.removeAttribute("aria-disabled");
    option.removeAttribute("aria-describedby");
    option.classList.remove("correct", "missed");
  }
  const count = form.querySelectorAll("[data-nes-topic-item]").length;
  form.querySelector("[data-nes-topic-score]").textContent = "0 of " + count + " answered.";
});

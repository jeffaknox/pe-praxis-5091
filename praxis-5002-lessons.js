"use strict";

const praxis5002Route = "tennessee/elementary-education/praxis-5002";
const praxis5002Exam = "praxis-5002";
const praxis5002Details = "https://praxis.ets.org/test/elementary-education-multiple-subjects-subtests-5001.html";
const praxis5002Companion = "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5001.pdf";
const praxis5002Sections = [
  { id: "reading", title: "I. Reading", weight: 47, weightText: "47% · approximately 38 questions", groups: [
    ["I.A", "Foundational Skills"], ["I.B", "Literature and Informational Texts"]
  ] },
  { id: "writing-speaking-listening", title: "II. Writing, Speaking, and Listening", weight: 53, weightText: "53% · approximately 42 questions", groups: [
    ["II.A", "Writing"], ["II.B", "Language"], ["II.C", "Speaking and Listening"]
  ] }
];

const praxis5002Lessons = {
  "I.A.1": ["Phonological Awareness",
    "Listen for the unit in the task. A syllable has a vowel sound at its center. An onset is everything before the vowel in a syllable, and the rime is the vowel and whatever follows. A phoneme is a sound that can distinguish words. In splash, /spl/ is the onset and /ăsh/ is the rime. At the phoneme level the onset contains three sounds and sh spells one sound. Use tokens or counters before adding letters when the goal is to isolate oral sound processing.",
    "A learner taps once for each spoken part of picnic and blends /m/ /ă/ /p/ into map, but cannot say map without /m/. Credit syllable segmentation and phoneme blending. Deletion adds a manipulation demand. Model moving the first of three counters away, sweep the remaining counters while saying /ăp/, then try this with a different spoken word. Showing the word map introduces print and changes the skill being assessed.",
    "Distinguish the scope and medium of each task. Rhyme recognition is oral phonological awareness. Identifying a final individual sound is oral phonemic awareness. Choosing the printed grapheme that represents the final sound is phonics."],
  "I.A.2": ["Phonics and Word Analysis",
    "Decode by attending to the full spelling and applying taught sound–spelling patterns. In ship, sh is a digraph spelling one sound. In spin, s and p retain separate sounds. Compare hop with hope to isolate the effect of final e. Vowel teams such as ea in team can represent one vowel sound. Spellings such as oi in coin represent a gliding vowel sound. The spelling ar in cart represents an r-controlled pattern. Teach examples, plausible contrasts, then transfer to fresh words and connected text.",
    "A reader says plan-et for planet, starting with a long a. Model testing a split after the first consonant in the VCV pattern only when it yields a plausible pronunciation. Here plan/et works because the first syllable is closed. Then examine reusable meaningful parts separately. In rereading, re- means again and -ing signals an ongoing action. The same letters can help unlock pronunciation and meaning.",
    "Teach six common syllable types with contrasts. Closed kit, open me, vowel-consonant-e kite, vowel team boat, r-controlled bird, and consonant-le in the final syllable of table. Start with the vowel spelling and test your division against a known word. When teaching multilingual learners, model unfamiliar English contrasts and give oral meaning and pronunciation before independent reading. Compare language patterns using what the learner speaks and knows."],
  "I.A.3": ["Fluency",
    "Fluency combines accurate word reading, a suitable rate, and phrasing that reflects meaning. Automaticity is accurate recognition with little effort. Rate can reflect automaticity, but rate alone cannot establish fluency. Prosody includes grouping, pauses, emphasis, and intonation. Reading every word correctly in an unnatural monotone and reading expressively but omitting words reveal different needs.",
    "Reader A reads 105 words in a minute with 8 errors. Reader B reads 97 words with 1 error. Their correct rates are 97 and 96, respectively. Those close rates hide different accuracy patterns. Analyze A’s substitutions first. If B reads word by word, model phrase groups, echo-read, and have B reread with phrasing feedback. Check transfer with a comparable new passage and a short question about meaning.",
    "Effortful decoding competes for attention that could go to connecting ideas. Fluent delivery can coexist with weak understanding when language or knowledge is a barrier. Combine a reading sample with a brief retell and note the kind of error or hesitation before selecting practice."],
  "I.B.1": ["Key Ideas, Details, and Evidence",
    "Separate the topic, central idea, and theme. A topic names the subject. A central idea tells what an informational text communicates about it. A theme makes a transferable statement about human experience. A moral is an explicit or inferable lesson. Track how a literary conflict changes what characters do and how the resolution reflects the theme. In informational text, trace links among people, events, and ideas, such as who changed a rule and what followed.",
    "Mira wants the tallest seedling for the display. When a classmate’s plant wilts, Mira lends her lamp and labels the display ‘Our Experiments.’ The fact that she lent the lamp is direct evidence for valuing the group’s success. The name Mira wrote on her first pot is related to gardening but supports that inference weakly. A neutral summary would preserve the original goal, the choice to help, and the shift to a shared display.",
    "When a word is unfamiliar, test a meaning against the sentence and the paragraph. ‘The board tabled the decision until the next meeting’ uses tabled to mean postponed. The time clue matters; a familiar meaning involving furniture fails. Use similar checks for an inference: cite the most direct evidence, state the inference, and explain how that evidence warrants it."],
  "I.B.2": ["Text Features and Structures",
    "Features help readers navigate; structure is the pattern that connects ideas. Use an index to find pages on a topic and a glossary to check a term’s meaning. A sidebar adds related context, a caption identifies or interprets an image, and a heading previews a section. A hyperlink leads to another resource. Informational structures include description, sequence, comparison, cause and effect, and problem and solution. A time word can appear in any of them; identify the relationship organizing the whole passage.",
    "In a report on hallway noise, paragraph one gives baseline observations, paragraph two reviews two attempted solutions, and paragraph three recommends felt pads after comparing the results. Ask what each paragraph does. ‘However’ introduces a contrast with the prior result; ‘therefore’ marks an inference from it. The overall structure addresses a problem with tested solutions.",
    "In poetry, stanzas group lines, rhyme repeats end or internal sounds, and meter patterns stresses. In drama, a cast names roles and stage directions guide action or delivery. In prose, a flashback can delay an explanation or change a reader’s judgment. Name the feature and explain its effect. ‘The empty stanza break slows the reveal’ offers more analysis than simply counting the stanzas."],
  "I.B.3": ["Point of View and Perspective",
    "Point of view in narrative identifies who tells and what they can know. A first-person narrator can disclose personal thoughts and may misread others. Third-person limited typically follows one character’s interior experience, while omniscient narration can reveal several. In informational text, perspective shows in the author’s selection, organization, and framing of evidence. Separate narrative access from whether a viewpoint is credible.",
    "Two students describe one canceled field trip. A reporter leads with the road closure and cites the district notice. A student columnist starts with the hours their class spent preparing and calls the cancellation ‘a gut punch.’ The closure can be verified. ‘A gut punch’ signals disappointment. Both accounts describe the cancellation, but their leads, diction, and evidence point readers toward different concerns.",
    "Explain a rhetorical move in context. A quotation may give testimony, a contrast may reveal an exception, and a question may invite the reader to consider a tradeoff. A factual statement can be checked against evidence, even when it turns out false. A judgment can be reasoned and evidence-based while still expressing a value."],
  "I.B.4": ["Integrating Written, Visual, Oral, and Multimedia Sources",
    "Each medium can contribute distinct evidence. An illustration can show spatial relations or a character’s expression. An actor’s stress can make a line sound doubtful. A graph can show change across time while the article explains the conditions. When comparing a text and an adaptation, identify what both preserve, then point to a medium-specific change and explain its effect.",
    "A caption says the school tested three shaded play spaces. A chart lists surface temperatures at noon for each. The passage also says the school measured on one sunny day. The combined evidence supports a local comparison at that time. It does not show which surface is always coolest. Check title, labels, units, scale, dates, and what data the figure leaves out.",
    "To synthesize sources, note agreement, differences in evidence, and scope. Two stories can share a theme about whether to ask for help while solving different conflicts. An analogous informational example shares a relationship, such as a weak link limiting a whole system, even if the settings differ. Evaluate a claim by checking whether its reason is relevant and its specific evidence is strong enough for the intended conclusion."],
  "I.B.5": ["Text Complexity",
    "Quantitative measures capture visible features such as sentence length and word frequency. Qualitative analysis examines levels of meaning or purpose, structure, language clarity, and knowledge demands. Reader and task factors include language knowledge, decoding, familiarity, motivation, support, and the actual reading purpose. A short poem may have a low numerical rating but demanding irony or figurative language.",
    "For independent practice with recently taught vowel patterns, select connected text with abundant opportunities to decode those patterns and manageable untaught words. For a read-aloud about migration, choose a richer informational text whose diagrams and discussion prompts support unfamiliar content. The same class can use texts with different complexity because the tasks demand different skills.",
    "A text level can narrow a search, but inspect the actual text. Check for background knowledge the writer assumes, nonchronological shifts, syntax, and graphic load. Match supports to the obstacle. A timeline helps with sequence; it cannot teach a student to decode a difficult vowel spelling."],
  "II.A.1": ["Writing Types and Source-Based Writing",
    "Opinion or argument asks readers to accept a position or action. It connects a defensible claim to reasons and relevant evidence. Explanatory writing helps readers understand through a central idea, organized facts, definitions, or examples. Narrative develops events and people through sequence, details, dialogue, and pacing. A recipe and an explanation both inform, but a recipe organizes steps for action.",
    "Suppose the principal asks whether recess should start five minutes earlier. A strong argument could claim that an earlier start reduces overlap with buses, cite arrival logs, acknowledge a classroom scheduling cost, and propose a trial. A source-based explanation of that same schedule could compare a map with arrival logs to show where the overlap occurs, attribute each source, and leave the recommendation out.",
    "Evaluate against the intended genre. A vivid observation may enliven a narrative. An argument needs to explain how it supports a reason, and an explanation may need additional evidence to show a pattern. Separate what source A found, what source B found, and what the writer concludes from both."],
  "II.A.2": ["Effective Writing and Revision",
    "Start revision with task, purpose, and audience. Check the controlling idea, order, support, coherence, and style. Edit sentence correctness and conventions once the central content is sound. A transition can signal a relationship the writer already established. Inserting ‘therefore’ cannot turn unrelated sentences into a valid inference.",
    "Draft: ‘The water station is good. Lots of students use it. I think we should add one.’ For a proposal to administrators, specify the problem and add evidence: ‘After lunch, students wait up to five minutes at the only refill station. Add a second station near the cafeteria to shorten the line.’ Verify the time with observations. Once the claim and support fit, edit for a consistent school name and punctuation.",
    "Planning, drafting, revising, editing, and publishing often recur. Discovering a gap may send a writer back to collecting evidence. Condense ‘at a later point in time’ to ‘later,’ but retain qualifiers that limit a claim, such as ‘in three of the five classes.’ A shorter sentence helps only if it preserves the intended meaning."],
  "II.A.3": ["Developmental Stages of Writing",
    "Writing samples can show drawing and scribbling as meaningful marks, letter-like forms, recognizable letters, invented or developmental spelling, and increasingly conventional writing. Features can coexist. Determine what the writer understands about print, sound–symbol relationships, and composition from several samples. A single feature does not establish a fixed stage or ability level.",
    "A learner draws a dog and writes DG underneath while saying ‘dog.’ D and G represent heard consonants and the vowel is missing. Recognize the sound mapping already present. Stretch the word aloud and ask the learner to identify the middle sound, then connect it with its letter. Copying a full word list alone would hide whether the learner can independently hear and represent the vowel.",
    "Conventional spelling and extended composition develop at different rates. A learner may tell a coherent story while spelling words approximately. Apply separate observation criteria for meaning and transcription. Collect familiar and unfamiliar writing samples, provide feedback on a plausible next step, and check how the learner applies it independently."],
  "II.A.4": ["Digital Writing and Collaboration",
    "Match the tool to the function. A shared editor supports coauthoring and revision; comments support feedback without changing the draft; suggested edits preserve the author’s ability to accept or reject a change; version history lets a group compare changes or recover earlier work. A style feature affects formatting, whereas file publishing makes an approved finished draft available to an audience.",
    "Groups draft a guide for incoming students. Give each group member editing rights, let peers comment on one supporting detail, and have authors use version history to compare versions. For the final product, review accessibility, publication permission, links, and personal information, then publish a read-only copy for the audience.",
    "Choose synchronous discussion for quick coordination and asynchronous comments for feedback that authors need time to apply. Provide clear revision roles and accessible formats. A slide theme makes a document visually consistent; it cannot track who changed an explanation or record a student’s feedback."],
  "II.A.5": ["Research and Source Use",
    "Start with a question that can guide a search. Gather sources, evaluate them, record publication details and notes, group findings, synthesize evidence, and communicate a qualified answer. A primary source offers firsthand evidence for your question, while a secondary source interprets or synthesizes other material. A diary may be primary for personal experiences; a study about that diary is secondary for that question.",
    "To investigate why a library moved its entrance, start with ‘branch name entrance renovation board minutes.’ A meeting record gives a firsthand account of a vote. A later news article can add context. Check who made each source, its date, evidence, relevance, and purpose. When sources disagree about cause, check scope and corroborate before deciding what the evidence supports.",
    "Paraphrase by restating a particular idea in original language and syntax while citing its source. Summarize by condensing the essential points and citing. Use quotation marks for exact language and identify the source. Changing a few words while keeping the sentence’s structure can still appropriate the wording. Use headings, index entries, search terms, and hyperlinks to locate evidence, then retain the page or section for verification."],
  "II.B.1": ["Grammar, Usage, Mechanics, Spelling, and Language Varieties",
    "Classify words by job in context. Nouns can name people, objects, places, or ideas. Pronouns refer to participants or antecedents. Verbs express actions or states. Adjectives describe nouns or subjects after linking verbs. Adverbs modify actions, adjectives, other adverbs, or clauses. Prepositions introduce relationships, conjunctions connect units, and interjections express a reaction. In ‘The early bus arrived early,’ the first early modifies bus and the second modifies arrived.",
    "Find clause boundaries before editing. An independent clause can stand alone. A dependent clause contains a subject and verb but depends on another clause. A simple sentence has one independent clause, a compound sentence has two or more, a complex sentence has one independent clause and at least one dependent clause, and a compound-complex sentence has at least two independent clauses and at least one dependent clause. ‘After the room cleared, I closed the doors, and Cam stacked the chairs’ is compound-complex. A comma alone cannot join two independent clauses.",
    "Edit with a precise check for each error. Locate the real subject, align list structure, put introductory modifiers next to the actors they describe, and keep tense unless time changes. Identify the intended antecedent instead of guessing. Respect dialect features and discuss how language varies with audience, purpose, place, and character. For a formal publication, teach standard written conventions as a register writers can choose."],
  "II.B.2": ["Word and Phrase Meaning",
    "Combine context, syntax, and morphology. Identify the grammatical job, locate clues, propose a meaning, and substitute it to test sense. A dictionary helps when multiple senses fit; use the sense that works in the sentence. In ‘The shelter will house the animals,’ verb position and the suffix-free base help resolve house as provide a place to stay.",
    "In ‘The bell was a starting pistol for our lunch rush,’ metaphor compares the bell’s function to a race signal. A simile marks a comparison with like or as, personification gives human qualities to nonhuman things, hyperbole exaggerates, and an idiom has a conventional meaning that may differ from its literal parts. Always explain the effect in context. The pistol metaphor conveys sudden coordinated movement.",
    "Denotation is literal meaning and connotation is associated feeling. ‘Prudent’ and ‘timid’ can both describe someone cautious but imply different judgments. For commonly confused words, use grammar and meaning together. ‘The repairs affect traffic’ needs a verb, while ‘the effect’ names a result. For idiomatic combinations, check usage in a reputable learner’s dictionary when grammar alone permits several choices."],
  "II.B.3": ["Conversational, Academic, and Domain-Specific Language",
    "Tier 1 words are common in everyday communication, Tier 2 words recur in academic contexts across subjects, and Tier 3 words name specific disciplinary ideas. These categories depend on use. ‘Table’ is everyday as furniture, while a ‘frequency table’ names a disciplinary representation. Teach students to use context to identify the meaning or register of a word.",
    "A group tells a friend ‘The pond got lower.’ A report says ‘The water level declined after four dry days.’ A science explanation might use ‘evaporation’ if evidence supports the mechanism. The second sentence shifts toward academic precision, and the third introduces discipline-specific terminology. Use the language appropriate to the purpose and evidence available.",
    "Compare structures as well as words. An everyday exchange may use short units with understood referents. A formal explanation often makes the referents and relationships explicit. Punctuation can guide readers through lists, qualifications, or clauses. Teach vocabulary through examples, nonexamples, and oral and written application across contexts."],
  "II.C.1": ["Collaboration and Active Listening",
    "Collaboration requires shared work, access, and accountability. Agree on the task, invite perspectives, give thinking time, and use norms for turn-taking and respectful disagreement. Active listening is evidenced by an accurate paraphrase, a clarifying question, or a follow-up that incorporates what a partner said. Eye contact by itself is weak evidence and can vary by culture or accessibility need.",
    "A group debates which conclusion belongs on a poster. Jen says the sample was small. Ben replies, ‘You’re saying the result may describe only this class. Did we collect responses anywhere else?’ He both paraphrases and checks scope. A facilitator could ask a quiet group member to add an idea in writing or aloud before the group chooses a conclusion.",
    "Choose discussion moves to match the problem. Ask for clarification when the idea is ambiguous, evidence when the claim is unsupported, and synthesis when ideas compete. Invite participation without requiring a single communication style. Assess how participants advance the task by listening, responding, and building on ideas."],
  "II.C.2": ["Oral Presentations",
    "Organize for listeners who cannot easily reread. Preview the purpose, group a few main points, use signposts, and close by returning to the message. Match volume to the room, articulate key words clearly, and vary pace and emphasis for meaning. A strategic pause helps listeners process a number or transition. Accent is distinct from intelligibility.",
    "A student presents school garden results with a graph. Ask them to first name the axes and units, then point to the two bars they are comparing, state the difference, and pause. A large, labeled graph and verbal explanation work together. Turning away to read every data label aloud makes it harder to hear and interpret the comparison.",
    "Assess technique against purpose and audience. A readable visual can support data; a demonstration can show a process. Consider sight lines, captions, verbal descriptions, and access needs. Gestures and facial expressions may focus attention, but score their contribution to understanding and avoid treating one cultural presentation style as universal."]
};

const praxis5002SkillNotes = {
  "I.A.1": [
    "Phonological awareness covers sound structures at several sizes. Phonemic awareness is its individual-sound subset. Phonics uses the sound–print connection.",
    "In clamp, cl is a blend within the onset, amp is the rime, and /k/ /l/ /ă/ /m/ /p/ are five phonemes. Count spoken sounds, not letters.",
    "Blend /s/ /ĭ/ /t/ to get sit. Segment sit into three sounds. Replace /s/ with /f/ to get fit. Delete /s/ to get it.",
    "Learners often work with compounds, syllables, and onset–rime before individual sounds. Use separate oral probes to determine which unit and operation each learner has mastered."
  ],
  "I.A.2": [
    "Teach a planned sequence of correspondences. Practice decoding by reading print and encoding by spelling dictated words with the same pattern.",
    "In thin, th represents one sound; in trip, tr represents two. Compare cap/cape, beat, shout, and fern to distinguish vowel patterns.",
    "Frequency describes how often a word appears. In said, s and d are expected, while ai represents /ĕ/. Map the regular sounds and mark the unexpected correspondence.",
    "In disagreement, dis-, agree, and -ment supply meaningful chunks. Decoding with morphemes also helps infer meaning.",
    "For a learner who hears ship and sheep as alike, teach both meanings and model the vowel contrast in spoken words before mapping print.",
    "Rabbit usually splits rab/bit at VCCV. A VCV word can split before or after the consonant. Try both plausible pronunciations and check against context and known vocabulary."
  ],
  "I.A.3": [
    "Calculate accuracy as correct words divided by attempted words. Correct words per minute indexes pace with accuracy. Rate, accuracy, and phrasing give different evidence.",
    "High effort on words can reduce attention to meaning. Check retell or comprehension separately, and check decoding before assigning speed practice."
  ],
  "I.B.1": [
    "Use repeated patterns and a resolution to support a theme. State the idea as a claim about experience rather than a single topic word.",
    "Name the informational topic and say what the writer explains about it. Test whether several important details support the same idea.",
    "An inference combines what the text says with reasoning. State the reasoning link and test it against contradictory details.",
    "For fiction, preserve the major change and its causes. For information, preserve the controlling point and key relationships. Omit opinion and minor examples.",
    "Trace setting, goal, obstacle, response, and outcome. A change in the character’s goal or response often shows what the conflict reveals.",
    "Connect information across sentences using a specific relation. Explain, for instance, that a rule change followed a documented problem and reduced it.",
    "A contrast, definition, example, or sequence can constrain a word’s meaning. Substitute the proposed sense in the whole passage.",
    "A detail supports an inference when it changes how plausible the inference is. A related name or setting alone may leave the claim just as uncertain."
  ],
  "I.B.2": [
    "Poetry can use stanza grouping and rhythmic patterns, drama uses dialogue and directions for performance, and prose may use paragraphs, narration, and chapter structure.",
    "To locate a topic across the book, use an index. To define a term, use a glossary. To understand how an image relates to a paragraph, read its caption.",
    "Determine how the author organizes ideas globally. A paragraph listing effects may be embedded inside an overall problem-and-solution article.",
    "An abrupt scene change can withhold information, a stanza break can focus a line, and a repeated structural pattern can build expectation.",
    "Give each paragraph a function in a few words, then sketch how the functions build the passage. Match transitional wording to the relation it signals."
  ],
  "I.B.3": [
    "Ask who speaks, whose thoughts are accessible, and how you know. A third-person narrator may follow a single character closely.",
    "List shared facts before comparing what each voice emphasizes, leaves out, or interprets.",
    "Openings, order, and ending emphasis can reveal what matters to the teller. A resident and a planner can begin with different consequences of the same event.",
    "Identify both the component and its job. A quotation from a participant can supply firsthand perspective within an otherwise broad historical account.",
    "A checkable claim may be true or false. A preference depends on values, even when accurate data support it.",
    "Infer attitude from a cluster of word choices and framing choices. A single negative word spoken by a quoted source does not necessarily stand for the author’s view."
  ],
  "I.B.4": [
    "Examine what the image or sound adds that the words leave unstated. A panel can show a reaction while the dialogue records what was said.",
    "Explain what changes across versions. A staged pause before an answer can make hesitation explicit even if the printed words stay the same.",
    "Identify a shared thematic statement and prove each work develops it in its own way through choices, conflict, or resolution.",
    "Track where two informational sources agree, qualify each other, or conflict. Compare dates, populations, and methods before judging differences.",
    "Read legends, axis units, and captions before interpreting a graphic. In audio, listen for tone, emphasis, pace, and speaker changes.",
    "Distinguish a reason, which explains why, from evidence, which supports the reason. Check relevance, accuracy, and sufficiency.",
    "An analogy transfers a relationship. A bottleneck in a hallway and a site with one slow checkout both show one narrow point limiting flow.",
    "Combine findings only as far as the evidence allows. A chart can show a pattern; an accompanying note may limit it to one classroom or time."
  ],
  "I.B.5": [
    "Separate a numerical estimate of text difficulty, an expert judgment about text features, and the demands that a particular reader and task add.",
    "Use leveling information as one input. Inspect the actual selection for decoding practice, vocabulary, background knowledge, organization, and instructional purpose."
  ],
  "II.A.1": [
    "Ask whether the purpose is to persuade, explain, or tell an experience. Audience can change the tone and detail within any type.",
    "Find the claim-reason-evidence chain in argument, the idea-fact relationship in exposition, and the events, participants, and sequence in narrative.",
    "Evaluate with the genre’s purpose in mind. An argument’s factual support and a narrative’s pacing solve different writing problems.",
    "Build an argument with a qualified claim, distinct reasons, relevant evidence, a fair counterargument, and a conclusion drawn from the reasoning.",
    "Group source information by idea, attribute individual findings, and explain how sources agree, complement, or complicate each other."
  ],
  "II.A.2": [
    "Identify purpose, reader, and requested product before judging an introduction or detail. A technical overview and an invitation prioritize different information.",
    "Check if each paragraph advances the controlling idea, if ideas build logically, and if wording is specific enough for the reader.",
    "Revision changes meaning, evidence, organization, or clarity. Editing corrects conventions. Moving a paragraph and correcting its apostrophes accomplish different goals.",
    "State a clear controlling point, organize supporting material in a purposeful order, explain evidence, and use concrete language.",
    "Writers revisit planning after drafting or feedback. Publishing makes the reviewed text available, possibly followed by another revision for a new audience.",
    "Remove duplication and filler while preserving qualifications, attribution, and chronology. ‘All’ changes the claim if the original said ‘many.’"
  ],
  "II.A.3": [
    "Ask writers to read their own work aloud and examine several samples. Approximate spelling can reveal sounds they already hear and represent even when the spelling is unconventional."
  ],
  "II.A.4": [
    "A word processor supports drafting, layout, and revision. Version history differs from undo because it can preserve records over time and across collaborators.",
    "Choose comments to invite feedback, suggested changes for reviewable edits, and appropriate access permissions for collaborators and published readers."
  ],
  "II.A.5": [
    "A broad topic becomes a focused question. As new evidence emerges, refine the question, sort findings by idea, and present a supported answer.",
    "A firsthand interview and an article interpreting the interview have different roles. Use the research question to determine which counts as primary evidence.",
    "Check producer, purpose, credentials, evidence, date, relevance, and corroboration. Bias can shape selection without making every fact inaccurate.",
    "Quote exactly and mark the words, paraphrase a specific point in a new structure, and summarize at larger scale. Attribute in each case.",
    "Use exact names, key synonyms, dates, headings, and indexes. Record the author, title, date, page or link while making notes so each claim can be traced."
  ],
  "II.B.1": [
    "Use position and meaning in context. In ‘Oh, we walked slowly past the quiet store and waved,’ Oh reacts, we is a pronoun, past introduces a phrase, and and links actions.",
    "Separate usage checks. Correct an agreement mismatch by finding the subject, a mechanics problem by applying the punctuation rule, and a spelling problem by checking the word form.",
    "Mark each subject–verb unit and whether it can stand alone. Repair a fragment by attaching it to a complete clause, and repair a run-on by making the clause boundary visible.",
    "Dialect is a rule-governed language variety. Register is language adapted to purpose and setting. Dialogue can signal relationships or community without implying lower ability.",
    "River is common and concrete. Tennessee River is proper and concrete. Patience is common and abstract. In ‘Patience helps,’ patience is the subject.",
    "Most nouns add -s or -es. Some change -f or -fe to -ves, as in knife/knives. Some retain -f, as in roof/roofs. Ox/oxen and sheep/sheep follow other patterns.",
    "Foot/feet shows internal vowel change. Criterion/criteria is a borrowed pattern. Some borrowed plurals have multiple accepted forms, so consult a dictionary for the context.",
    "Use a comma after introductory dependent material or between list items. A semicolon can join closely related independent clauses. A list-introducing colon normally follows a complete clause.",
    "And and but can coordinate equal units. Because and although subordinate a clause and specify a reason or concession. Attach a dependent clause to an independent clause.",
    "Match comparable structures. ‘Collect samples, measure growth, and record results’ is parallel because each item begins with the same verb form.",
    "In ‘After tightening the lid, the jar stopped leaking,’ the jar cannot tighten its lid. Supply the actor first: ‘After tightening the lid, Asha tipped the jar.’",
    "Maintain a narrative time frame. ‘When Omar arrived, Jo had left’ marks earlier departure. An accidental jump from arrived to leaves confuses time.",
    "In ‘When Priya called Sam, she was worried,’ restate the intended name. Singular they takes familiar agreement forms such as ‘they are’ and is appropriate for a person who uses it or when identity is unknown.",
    "In ‘The basket of markers is full,’ basket controls the verb. ‘Lena and Ari are here’ has a compound subject. ‘Everyone is ready’ is singular, and ‘There are two folders’ uses folders for agreement.",
    "Use ‘this kind’ or ‘these kinds.’ Count nouns take many or fewer. Noncount nouns take much or less in ordinary usage, as in much advice or less water.",
    "After a linking verb, an adjective describes the subject: ‘The towel feels rough.’ An adverb can show how an action was done: ‘Mara folded it quickly.’",
    "Some dialects use multiple negatives for one negative meaning. For a formal standard-English version, choose ‘I didn’t hear anything’ or ‘I heard nothing.’",
    "Capitalize sentence starts, proper names, days, and months. ‘Monday’ and ‘Cedar School’ are names; ‘the school’ is generic. Follow the relevant title style.",
    "‘The player’s shoes’ has one owner, ‘the players’ shoes’ has multiple owners, and ‘players’ alone is an ordinary plural. ‘It’s’ contracts ‘it is’ or ‘it has’; possessive ‘its’ has no apostrophe."
  ],
  "II.B.2": [
    "Use a root and affix to make a hypothesis, then test in the sentence. Over- in overheat suggests too much, a fit when equipment grows dangerously warm.",
    "Compare ‘like velvet,’ ‘a velvet sky,’ ‘the sky sulked,’ ‘a million miles,’ and ‘under the weather’ for simile, metaphor, personification, hyperbole, and idiom.",
    "Interpret the comparison and its local effect. An ‘anchor’ can mean steady support in one passage and a restraint in another.",
    "Distinguish literal sense from emotional association. ‘Confident’ and ‘smug’ both suggest self-assurance but create different tones.",
    "‘Their’ shows possession, ‘there’ locates or introduces, and ‘they’re’ means ‘they are.’ Choose fewer for countable units and less for an amount in typical formal contexts.",
    "English conventional pairings include ‘responsible for,’ ‘depend on,’ and ‘interested in.’ Check meaning and accepted usage instead of translating a preposition mechanically."
  ],
  "II.B.3": [
    "‘Help’ is broadly conversational, ‘justify’ travels across disciplines, and ‘denominator’ is discipline-specific in its mathematical sense.",
    "Compare audience, grammar, and word order. ‘It went down’ can work in shared context. ‘The recorded temperature declined overnight’ makes the referent and time explicit."
  ],
  "II.C.1": [
    "Set turn-taking and evidence expectations, invite multiple ways to contribute, and assign roles that give each member meaningful work.",
    "Ask the listener to restate a claim or ask a relevant follow-up. Looking attentive or agreeing does not alone prove what the listener understood."
  ],
  "II.C.2": [
    "Name the purpose, use verbal signposts and a deliberate pace, check volume and intelligibility, and point out the part of each visual that supports the message. Describe crucial visual information aloud."
  ]
};

const praxis5002TransferCases = {
  "I.A.1": [
    "Distinguish oral skill units and choose a prompt that pinpoints a learner’s next need.",
    "Kai claps two syllables in sunset, says ‘/m/’ when asked to isolate the first sound in moon, and changes train to rain when asked to remove the onset. What can Kai do, what remains uncertain, and what single oral probe would clarify the result?",
    "The first response shows syllable segmentation, and the second shows initial-phoneme isolation with a single-consonant onset. In train, Kai deleted /t/, leaving /r/. That would be accurate if asked to delete the first phoneme. Ask Kai to split a fresh word such as drip into beginning and remaining chunks, then use separate directions for deleting the entire onset and only the first phoneme. Compare responses /ĭp/ and /rĭp/. Correct contrasts show the learner understands both units."
  ],
  "I.A.2": [
    "Analyze unfamiliar spellings, connect academic terms to word-reading behavior, and select instruction from a pattern of errors.",
    "Nico reads crab as cab, press as pess, and brush correctly. On a spelling probe, Nico writes fog correctly and spells flat as FAT. Which evidence points to a common need? Compare more vowel practice with explicit blending and encoding of consonant clusters.",
    "The missing sounds are /r/ in crab and press and /l/ in flat. These are second consonants in initial clusters across two tasks, while the intact vowel in each word weakens the case for a vowel lesson. Prompt Nico to map and blend each sound in a fresh initial blend and spell an analogous word from dictation. Check with new examples such as clip and grab before judging transfer. One correct reading of brush shows cluster performance can vary by spelling or word."
  ],
  "I.A.3": [
    "Use rate, accuracy, prosody, and meaning evidence to decide what kind of fluency practice fits.",
    "Riley attempts 105 words with 5 errors and answers a retell question with two central details. Morgan attempts 110 words with 10 errors, pauses at unexplained points, and can name only an isolated detail. Both read for one minute. Compare the results and describe the first step for Morgan.",
    "Both read 100 correct words per minute. Riley’s accuracy is about 95.2% and Morgan’s is about 90.9%. Morgan’s phrasing and retell raise separate questions. Inspect the ten errors for a recurring decoding pattern, then model and monitor phrasing where print is accessible. A retell after listening to a comparable passage helps check whether comprehension needs support apart from decoding. Successful transfer includes more accurate fresh reading and improved grouping or retell, not speed alone."
  ],
  "I.B.1": [
    "Build a defensible central idea, theme, inference, or summary from evidence in a fresh passage.",
    "Avery saved the smoothest stones for a tower. When Ben’s tower kept falling, Avery traded him one of the flat stones. Their towers stood at dismissal. Avery labeled the photo ‘Our City.’ State a theme and identify one direct detail and one weaker detail for that theme.",
    "Sharing a resource can contribute to a shared success. The decision to give Ben the flat stone despite saving the best stones for Avery’s own tower is direct support. The label ‘Our City’ reinforces the shared outcome. The time of dismissal helps locate the outcome but has little bearing on the theme. A sound response explains the link between the details and the idea."
  ],
  "I.B.2": [
    "Recognize genre features and explain how a text’s structure guides the way evidence is understood.",
    "Read this outline: Paragraph 1 says balcony plants often dried out in July. Paragraph 2 reports what happened with daily misting. Paragraph 3 reports what happened with deeper watering. A table gives plant height. What is the overall organizing pattern, what is compared locally, and what can readers learn from the table?",
    "The passage addresses a problem with attempted solutions. Comparing the water treatments operates within that larger structure. The table supplies a comparable result if plants were measured in the same units and conditions. A complete answer distinguishes the local comparison from the overall problem-and-solution pattern."
  ],
  "I.B.3": [
    "Separate narrator access, emphasis, and verifiable facts when comparing perspectives.",
    "A newsletter reports, ‘Board minutes record a 4–1 vote to move the stop.’ A student article opens, ‘Finally, the stop will be closer to home for the west apartments,’ and quotes a student from that neighborhood. How do the opening choices frame the same event? What would you need to verify?",
    "The newsletter prioritizes the decision and a checkable vote count. The student article prioritizes a benefit for one neighborhood, and ‘finally’ conveys relief or impatience. Verify the vote in the minutes and the location change on a map. The quotation conveys a perspective; it cannot establish outcomes for every neighborhood."
  ],
  "I.B.4": [
    "Synthesize evidence across media and qualify conclusions to match the evidence.",
    "A school report says the number of bikes increased after painted lanes were installed. A chart shows 12 bikes in April and 23 in May. A footnote says May included a school cycling event. Write one supportable conclusion and explain what evidence you would seek before crediting the lanes.",
    "The observed count was 11 higher in May than in April, but the event offers a plausible additional explanation. Seek comparable days before and after installation without special events, and examine counts on similar routes or across a longer period. Keep the observed difference separate from a causal judgment."
  ],
  "I.B.5": [
    "Analyze all three dimensions of complexity and choose text or support for a particular reading purpose.",
    "One selection is a short historical account in simple language that assumes readers understand rationing. Another uses longer sentences to explain rationing and includes a labeled diagram. Choose a selection for introducing the concept and explain how your choice changes if learners must practice independent reading.",
    "The more explanatory selection may work better for an introduction, especially with teacher modeling of how the diagram connects to the text. For independent reading, compare decoding and sentence demands more closely, and consider preteaching rationing before assigning the short selection. Identify quantitative features, qualitative features, and the task rather than relying on a single level."
  ],
  "II.A.1": [
    "Choose a writing type for a purpose and organize evidence or events to fit it.",
    "You have a school map showing long routes to the only refill station and records estimating a three-minute average wait. Create a controlling sentence for an argument that proposes change and one for an explanation of the wait. Name how you would use each source.",
    "An argument can propose adding a station by the gym and use the map and wait time to justify a trial. An explanation can state that concentration of trips at a single location helps explain lines, pairing the map with recorded waits while acknowledging other possible factors. The argument seeks action; the explanation clarifies a relationship."
  ],
  "II.A.2": [
    "Distinguish revision from editing and prioritize changes that advance purpose, clarity, and coherence.",
    "A draft says ‘The late bus is very helpful at this point in time. Everyone uses it. In four of our six interviews, students said they would miss practice without it.’ Revise for a board report that needs a defensible finding, then identify a remaining editing task if any.",
    "A defensible revision is ‘Four of six students interviewed said that without the late bus they would miss practice.’ It removes the unsupported universal claim and attributes the evidence. Check agreement and spelling after revising, while keeping the qualification in the data. A polished error-free draft would still be weak if it preserved ‘everyone.’"
  ],
  "II.A.3": [
    "Interpret what an original writing sample shows and identify an appropriate next instructional step.",
    "Amari draws a kite, labels it KT, and dictates ‘My kite got stuck so I asked Mar to help.’ In another task, Amari writes MP for map. What can you infer about spelling, what can you infer about composition, and what would you check next?",
    "Amari represents beginning and ending consonants in more than one word, while medial vowels are missing. The dictated idea includes a conflict and response. Probe a few fresh CVC words to see whether Amari hears the vowel orally before asking for graphemes. Teach vowel identification and encoding without taking away opportunities to compose connected ideas."
  ],
  "II.A.4": [
    "Select a digital tool and permissions for a particular drafting, feedback, or publishing task.",
    "A partner wants to suggest a different opening and flag one uncertain fact. The writer needs to see both proposed actions before deciding. A teacher then wants families to see only the approved final text. Choose an appropriate action for each stage.",
    "Use suggested edits for exact replacement text and a targeted comment for an evidence question. Keep revision access within the working group. Publish an appropriately shared view-only copy after checking permission, attribution, and accessibility. A successful workflow preserves the author’s choices and separates feedback from publication."
  ],
  "II.A.5": [
    "Assess whether a source answers a particular research question, then use and attribute its evidence appropriately.",
    "A park department’s 2022 meeting minutes record a vote to add a walking loop. A 2025 blog claims the loop doubled attendance. The only count cited is from a July festival. Draft one sentence each on the approval and attendance, and specify what else is needed.",
    "The minutes directly document the approval vote. The festival count documents attendance during one special event if the original source supports it. Doubling ordinary attendance requires comparable totals before and after construction, with time and counting methods stated. Trace the figure to its source and cite it separately from the meeting record."
  ],
  "II.B.1": [
    "Identify which rule governs a sentence and revise it while preserving its intended relationships and register.",
    "Edit this formal announcement: ‘After finishing the flyers, the chairs was arranged by Jae. The visitors will bring pencils, sketching pads, and to label their maps.’ Keep the meaning that Jae finished the flyers and arranged the chairs, and visitors will bring two items and do one action.",
    "One revision is ‘After finishing the flyers, Jae arranged the chairs. The visitors will bring pencils and sketching pads and label their maps.’ Putting Jae next to the modifier names the doer and replacing the passive avoids the mismatch between chairs and was. The second sentence separates the two objects of bring from the coordinated action label. Simply changing to label to labeling would not express the intended action clearly."
  ],
  "II.B.2": [
    "Use syntax and context to resolve unfamiliar senses and explain how word choice affects meaning.",
    "‘The debate had cooled, but one sharp comment rekindled it. Voices rose and two students began interrupting.’ What does rekindled mean? Explain the metaphor and find a detail that corroborates your interpretation.",
    "Rekindled means revived or started again. Re- marks repetition, and the language of cooled and rekindled maps the argument onto a fire. The rising voices and interruptions support renewed intensity. A literal interpretation about burning cannot account for the object it, which refers to the debate."
  ],
  "II.B.3": [
    "Compare how everyday, general academic, and disciplinary language accomplish a communication purpose.",
    "A partner says ‘The two things got closer.’ A social studies report says ‘The estimates converged after the agencies used similar definitions.’ A math class asks whether two sequences converge to the same limit. Explain what carries over and what changes.",
    "All three involve moving toward a common point or value. The report replaces vague references with named entities and a stated condition. In math, convergence and limit have technical criteria. Teach the shared idea through examples, then model the precise discipline use and test it with a new context."
  ],
  "II.C.1": [
    "Choose discussion moves that elicit evidence, verify listening, and make participation possible.",
    "Ilia says a class should use one chart because it fits on the board. Dara says some learners cannot read its labels. A third partner has ideas in a shared note but has not spoken. What should the facilitator say or do before a vote?",
    "Paraphrase both criteria: a chart needs to fit and be legible. Ask the group to examine text size from the back and invite the third partner to share the note or grant permission to have it read. Consider a projected or simplified chart. Successful collaboration uses all relevant concerns to improve the decision, rather than judging listening by how often someone spoke."
  ],
  "II.C.2": [
    "Organize and deliver a presentation so listeners can follow evidence and understand the conclusion.",
    "A speaker flashes a table of 12 categories for ten seconds, points to several cells, and says ‘You can see attendance changed.’ The audience needs to compare Monday and Friday data. Redesign this part of the presentation and state how you would check audience understanding.",
    "Display the two relevant values in a clearly labeled table or graph, name the measured unit, and state the size and direction of the change. Pause after reading the comparison and verbally describe the essential finding. Ask listeners to restate one result or explain what the visual establishes. Their responses check whether the communication succeeded."
  ]
};

"use strict";

const praxis5205TeachingImages = {
  "sound-boxes": ["Sound Boxes and Counters", "A paper strip with three sound boxes, each holding one teal counter.", "I.B"],
  "letter-tiles": ["Building Words With Letter Tiles", "The lowercase letter tiles m, a, and p sit in order on a phonics work mat.", "II.A"],
  "shared-reading": ["Tracking Print During Shared Reading", "A teacher points to print in an open book while two children follow along.", "I.D"],
  "vocabulary": ["Demonstrating the Meaning of Absorb", "Children use a wet sponge over a shallow tray during a teacher-led demonstration.", "III.B"],
  "partner-fluency": ["Partner Reading", "Two students follow a shared passage as one tracks the line with a finger.", "III.G"],
  "text-discussion": ["Discussing Evidence From a Shared Text", "A small group discusses a plant illustration in a shared informational text.", "IV.B"],
  "writing-conference": ["Revising During a Writing Conference", "A teacher points to a line in a student's draft during a one-on-one conference.", "V.B"],
  "reading-assessment": ["Observing Oral Reading", "A child reads from a passage while a teacher marks a separate copy.", "III.I"],
  "word-parts": ["Building Helpfulness From Meaningful Parts", "Three movable word cards read help, ful, and ness.", "II.D"],
  "plant-diagram": ["Reading a Plant Illustration", "A finger points to the roots of a young plant in a classroom illustration.", "IV.L"],
  "close-reading": ["Comparing Print and Digital Sources", "Two students compare plant illustrations on a printed page and a tablet.", "IV.M"],
  "draft-compare": ["Comparing Two Drafts", "A student compares two versions of a handwritten draft placed side by side.", "V.A"],
  "assessment-planning": ["Comparing Reading Observation Records", "Two teachers point to a set of reading observation sheets spread across a table.", "All.A"],
  "word-study": ["Reading and Spelling With Tiles", "A child checks the spelling of cat on three lowercase tiles.", "V.F"]
};

const praxis5205ImageLessons = {
  "I.A": ["sound-boxes", "Hear the Word, Then the Parts", "Use the counters as a model for different sizes of sound units. Say ‘sunset’ with two pushes for its syllables. Then say ‘sun’ with three pushes for its individual sounds."],
  "I.B": ["sound-boxes", "One Counter Per Sound", "Say ‘ship’ aloud and push three counters for /sh/, /i/, and /p/. There are four letters in the printed word, but only three phonemes."],
  "I.C": ["shared-reading", "Listen, Respond, and Retell", "Pause after the picture-book event. Ask one child to point to what happened, then invite them to describe it in their own words. The pointing response and the spoken retell give different evidence."],
  "I.D": ["shared-reading", "Track Print With a Finger", "The teacher points under the print. At the end of a line, model moving back to the left margin and down to the next line. Invite the child to show where to go at the next line break."],
  "I.E": ["letter-tiles", "Look Closely at Letter Features", "Use the same movable-letter setup with m and n. Ask learners to compare the arches, name each letter, and find it again after you shuffle the tiles."],
  "I.F": ["reading-assessment", "Record What the Child Can Do", "Use a separate teacher record as shown. For a print-concepts check, record whether the child starts at the correct place independently, after a prompt, or with a model."],
  "II.A": ["letter-tiles", "Move From Sounds to Print", "Say ‘map’. Segment /m/, /a/, /p/, then select one spelling for each sound. For the reverse direction, point to the tiles in order and blend the sounds to read the word."],
  "II.B": ["letter-tiles", "Model and Revisit a Pattern", "After modeling a short-a word, have students build and read ‘map’, then change the first or last tile to make ‘tap’ or ‘mat’. Revisit the pattern later in both reading and dictation."],
  "II.C": ["letter-tiles", "Compare a Blend and a Digraph", "Set up ‘stop’ and ‘shop’ with tiles. In ‘stop’, /s/ and /t/ each get their own sound position. In ‘shop’, s and h stay together as the spelling for /sh/."],
  "II.D": ["word-parts", "Build With Meaningful Parts", "Read the three cards from left to right. Build ‘help’, then ‘helpful’, then ‘helpfulness’. Ask what each added part does to the word’s meaning or grammatical role."],
  "II.E": ["letter-tiles", "Build and Compare Syllable Patterns", "Build ‘cap’ and then add the final e to make ‘cape’. Ask what changed in the spelling and the vowel sound, then have learners try ‘kit’ and ‘kite’."],
  "II.F": ["letter-tiles", "Map the Expected and Unexpected", "Build ‘said’ with tiles. Match the first and last sounds to s and d, then mark ai as the spelling to remember for the middle sound /ɛ/."],
  "II.G": ["reading-assessment", "Compare Reading Attempts", "On the teacher copy, mark the printed target and the exact response. Compare what happens when the student reads ‘map’ and the unfamiliar pseudoword ‘dap’. Look for use of the same short-a pattern."],
  "III.A": ["vocabulary", "Show Understanding and Explain It", "After the sponge demonstration, ask the child to point to the object that absorbed water. Then ask them to explain what absorb means using a new example."],
  "III.B": ["vocabulary", "Use an Example and a Nonexample", "Compare the sponge soaking up water with water sitting on a plastic lid. Have students explain which material absorbed water and then predict what a paper towel would do."],
  "III.C": ["vocabulary", "Choose Words That Unlock the Text", "In a passage about materials, preteach absorb if it explains the sponge test and transfers to other contexts. Use an object or action to clarify concrete terms that need less explanation."],
  "III.D": ["text-discussion", "Test a Meaning Against the Text", "In a plant article, a learner sees ‘underground’. Use under and ground to propose a meaning, then check it against the sentence and illustration."],
  "III.E": ["vocabulary", "Compare Meanings in Two Contexts", "Contrast ‘A sponge absorbs water’ with ‘She absorbed the instructions.’ Ask learners to explain what is taken in in each case and check the two meanings in a dictionary."],
  "III.F": ["partner-fluency", "Listen for Meaningful Phrasing", "Ask a partner to listen for a natural pause in ‘When the bell rang, the class lined up.’ Have the reader repeat the sentence with the opening phrase together."],
  "III.G": ["partner-fluency", "Give Each Partner a Job", "One student reads while the other follows the print and offers one specific cue. The reader tries the line again, then partners switch roles."],
  "III.H": ["partner-fluency", "Read Smoothly and Explain", "After a fluent reading, have the listener ask what changed in the passage and why. If the reader can pronounce the words but cannot explain the event, check vocabulary and background knowledge."],
  "III.I": ["reading-assessment", "Collect More Than a Rate", "Record word-reading accuracy and timing on the teacher copy. Also note whether pauses and emphasis fit the sentence, and keep a separate record of the student’s vocabulary understanding."],
  "IV.A": ["shared-reading", "Compare Listening With Independent Reading", "Read one short text aloud and ask learners to explain its meaning. Use a comparable independent passage to see whether difficulty increases when the student has to recognize the printed words."],
  "IV.B": ["text-discussion", "Point to Evidence During Discussion", "Ask ‘What on this page makes you think that?’ A student points to the plant illustration or rereads a line. A second student explains how that evidence supports the idea."],
  "IV.C": ["plant-diagram", "Build Knowledge Before Reading", "Invite students to share what they have seen growing at home or in their community. Then use a common plant photo or demonstration to teach the knowledge everyone will need for the text."],
  "IV.D": ["text-discussion", "Make the Inference Visible", "Point to the specific clue as you model an inference. Invite students to try the next clue in pairs, then ask each learner to explain a new inference independently."],
  "IV.E": ["partner-fluency", "Stop, Clarify, and Reread", "When a sentence stops making sense, point to the confusing word or pronoun, reread the line before it, and say what changed in your understanding."],
  "IV.F": ["shared-reading", "Offer Choice With a Clear Purpose", "Use a shared book to introduce a topic, then offer several texts students can choose from. Check that each independent option is readable for the student and supports the same learning goal."],
  "IV.G": ["text-discussion", "Vary Access to the Same Text Goal", "Before discussion, provide a diagram, a word preview, or partner rehearsal. During discussion, ask every learner to support an idea with evidence from the shared text."],
  "IV.H": ["text-discussion", "Turn Source Details Into an Organizer", "Use the plant text to fill two columns headed ‘Part’ and ‘Job’. Add ‘roots’ and ‘take in water’, then ask which source detail supports the entry."],
  "IV.I": ["shared-reading", "Retell With a Story Map", "After a narrative read-aloud, have learners name the character’s goal, explain what stood in the way, and connect the ending to the character’s action."],
  "IV.J": ["shared-reading", "Test a Figurative Meaning", "If a character is described as ‘a bundle of nerves’, pause and reread the surrounding action. Ask which details support ‘very worried’ and what the expression adds."],
  "IV.K": ["reading-assessment", "Check the Source of a Weak Retell", "Record whether the learner can locate facts, connect them, and retell after hearing a text. Compare that evidence with what happens after independent reading."],
  "IV.L": ["plant-diagram", "Read the Diagram and the Paragraph Together", "Use the plant diagram to locate the roots. Then find the sentence explaining their function and explain what each feature contributes."],
  "IV.M": ["close-reading", "Compare Evidence Across Formats", "Extend the paper-text discussion by comparing the diagram with a digital source. Identify who made each resource and check whether both support the same claim."],
  "V.A": ["draft-compare", "Return to the Draft to Improve Meaning", "Ask a student to mark a place where a reader may need more information. Have them add a specific detail, reread the changed passage, and decide whether the revision solved the problem."],
  "V.B": ["writing-conference", "Model One Writing Move", "Point to the place where a claim needs support. Think aloud as you choose and add one example. Then have the student try the same move in a different sentence."],
  "V.C": ["writing-conference", "Bring Text Evidence Into a Draft", "Keep the source open beside the draft. Have the learner connect a specific detail to the claim and explain that connection in their own words."],
  "V.D": ["writing-conference", "Carry a Revision Into a Digital Draft", "Transfer the conference routine to a digital document. Leave a comment at one place that needs clarification and have the writer revise and explain their change."],
  "V.E": ["writing-conference", "Revise for the Genre and Purpose", "Before giving feedback, identify the genre. Ask for evidence to support an opinion, an explanation in an informational piece, or an action that advances a narrative."],
  "V.F": ["word-study", "Read It, Then Spell It", "Have students read a word built with tiles. Clear the tiles, dictate the word, and have students listen for its sounds and rebuild it. Compare the spelling with the original."],
  "V.G": ["word-study", "Teach From a Spelling Sample", "Save the original spelling before correcting it. If a student writes ‘sip’ for ‘ship’, check whether they distinguish the first sounds orally and whether they know the sh spelling."],
  "V.H": ["writing-conference", "Combine Ideas and Reread", "Combine ‘The seed sprouted’ and ‘We watered it’ using because. Ask how because shows the relationship, then have the student try a new pair."],
  "V.I": ["draft-compare", "Find One Actionable Next Step", "Separate the strength of a draft’s ideas from its spelling and punctuation. Quote one part that shows a successful move and agree on a specific change for the next draft."],
  "VI.A": ["sound-boxes", "Describe a Teaching Response in Three Moves", "In a constructed response, cite the observed segmentation error, explain how to model one counter per phoneme, and give a different word to check independent transfer."],
  "VI.B": ["assessment-planning", "Connect Evidence to Instruction", "When a case exhibit shows accurate word reading and a weak explanation, cite both results. Use them to justify a meaning-focused lesson and name what you would check afterward."],
  "VI.C": ["text-discussion", "Describe Access and the Success Criterion", "Use evidence from the prompt to choose a discussion scaffold, such as visual vocabulary or oral rehearsal. State how you will check whether the student can support an interpretation with evidence."],
  "All.A": ["assessment-planning", "Group Using a Shared Error Pattern", "Compare teacher records for a repeated error such as omitting the final consonant in blends. Make a temporary group around that skill and regroup after a fresh check."],
  "All.B": ["reading-assessment", "Ask What Kind of Evidence You Collected", "A record may come from a scripted timed probe or a quick observation. Identify the administration conditions before deciding what comparisons the scores support."],
  "All.C": ["assessment-planning", "Look Across Several Comparable Checks", "Keep directions and scoring consistent over time. If several scores stay below the expected path, review error patterns and consider adjusting the instruction."],
  "All.D": ["reading-assessment", "Decide Whether the Support Changes the Skill", "For a knowledge question, enlarged print can preserve the skill being measured. During a decoding check, reading the target words for the child would change the evidence."],
  "All.E": ["close-reading", "Check a Digital Score Against Student Work", "Use a direct reading sample to investigate an unexpected digital result. Check whether the device, the directions, or the student's reading contributed to the score."]
};

function praxis5205TeachingFigure(code) {
  const lesson = praxis5205ImageLessons[code];
  if (!lesson) return "";
  const [key, title, caption] = lesson;
  const [, alt] = praxis5205TeachingImages[key];
  return `
    <figure class="praxis-reading-figure">
      <img src="./praxis-5205-${key}.jpg" width="960" height="640" alt="${html(alt)}" loading="lazy" decoding="async">
      <figcaption>
        <h3>${html(title)}</h3>
        <p>${html(caption)}</p>
      </figcaption>
    </figure>`;
}

"use strict";

const earlyChildhoodLessons = [
  {
    id: "counting-collections", exam: "praxis-5025", category: "mathematics", code: "II.A.1b, e, h", also: "NES 109 · Competency 0005",
    title: "Count Collections and Explain How Many",
    target: "Distinguish saying number words, matching words to objects, and knowing how many objects are in a set. Use what a child does to select a short reteaching task.",
    sections: [
      ["Start With the Basics", "A number word can tell a position, as in the third cup, or the number of things in a set, as in three cups. Counting a collection coordinates three ideas. Stable order means the number words come in the same order each time. One-to-one correspondence means one number word goes with each object. Cardinality means the final word names the total for the entire set."],
      ["Check What Changes the Count", "Start at a different object or move the same objects farther apart. A complete count still gives the same total. This is order irrelevance. Adding or taking away an object changes the total. Different kinds of objects can count together once you name the collection, such as all the supplies on a tray."],
      ["Connect Tools to the Idea", "Use large counters or linking cubes and a mat marked To Count and Counted. Slide one counter across for each number word. Sweep a hand over the counted side when naming the total. Then repeat with a loose arrangement so a child can transfer the strategy beyond the mat. A ten-frame provides a second representation. Each occupied space stands for one object, and a full row of five can support reasoning about six as five and one."]
    ],
    worked: "Mila says the words one through six correctly while touching four blocks. She touches the first two twice. Keep the numbers small and the words familiar. Model sliding one block per word from the left mat to the right mat. At the end, sweep across all four blocks and say, ‘There are four blocks.’ Ask Mila to count a fresh set of five so you can see whether her word-to-object match improved.",
    contrast: "If a child touches each object once, ends at five, then gives a different total or starts all over when asked how many, probe cardinality. Ask the child to count a smaller group, name the total, and hand you that many objects from a larger pile. If the child assigns two words to a single object, teach one-to-one matching first. A recount by itself is only a clue. Recheck with another small collection.",
    task: "A child counts five toy animals correctly in a row. You spread the same animals out and the child says there are now more. What would you keep fixed, what would you change, and what evidence would show improved understanding?",
    solution: "Keep the same five animals and show that none entered or left the set. Move them into a cluster and ask the child to predict the total before checking. Then ask the child to explain why a different arrangement of six toy vehicles still contains six. A successful prediction and explanation on the new set provide stronger evidence than repeating your words.",
    resource: ["https://ies.ed.gov/ncee/rel/math-young-children", "Teaching Math to Young Children Toolkit", "Institute of Education Sciences", "In Module 2, compare the one-to-one tagging and cardinality videos, then jot down something observable you could record for each skill."],
    lab: {
      title: "Rearrange the Counters",
      label: "Arrange six counters",
      choices: [
        ["Close row", "A close row has six counters. Count each exactly once, then name the total."],
        ["Spread-out row", "The same six counters are spread farther apart. The row is longer and the total is still six."],
        ["Two rows of three", "The same six counters now make two rows of three. Count from either row first and you still get six."]
      ]
    }
  },
  {
    id: "teaching-in-routines", exam: "praxis-5692", category: "curriculum-planning-instruction", code: "II.A.4 and II.B.1–2",
    title: "Teach Individual Skills During Everyday Routines",
    target: "Choose an accessible routine, arrange a meaningful opportunity to practice an individual skill, and track what the child does independently and with support.",
    sections: [
      ["Start With the Basics", "Embedded instruction puts a short, planned teaching opportunity inside something children already do. The routine gives the skill a purpose. Practice might happen during snack, play, or arrival. A target is observable when a second adult can tell whether it happened from what they see or hear. ‘Initiates a request for help using a picture, sign, device, or speech’ gives clearer evidence than ‘improves communication.’"],
      ["Keep Access and Learning Goals Separate", "An access support lets the child get to, understand, or respond to the same activity. A picture card at the child’s height, a switch, a reachable bin, or a visual sequence may be part of the setup. A prompt is extra help to make that particular response, such as pointing to the help symbol after waiting. Track prompts separately and keep the access support available as prompts fade."],
      ["Plan, Observe, and Adjust", "Name the natural cue and the response, choose an appropriate wait time, and agree with the team on what prompt to use if needed. Follow the response with its natural result, such as helping with the container after a request. Record each eligible opportunity as independent, prompted, or no response. If independence is low, first check access and whether the opportunities actually occurred. Check generalization by seeing whether the skill works with another familiar adult, material, or routine."]
    ],
    worked: "At the art table, Mateo can reach a help card, but the adult sometimes opens the paint tray before he can request help. The team decides to pause when Mateo encounters the closed tray. If he uses the card, a sign, a device, or speech before an added cue, record independent and then help. If he requests after the agreed cue, record prompted and then help. Across five eligible opportunities he made two independent requests, two prompted requests, and no request once. Independent performance was 2 of 5. The card stays available while the team reviews when to give an added cue.",
    contrast: "Recording four of five requests as independent would hide how much support Mateo used. Calling the fifth opportunity a refusal adds an interpretation you did not observe. Use separate codes for independent response, prompted response, and no response. If an adult opens the tray before there is a chance to ask, record that the teaching opportunity was missed and keep it out of the eligible-opportunity denominator.",
    task: "A child independently asks a familiar adult for a turn during block play. At the sensory table, they wait until a second adult points at the turn symbol. What would you record and how would you check transfer again?",
    solution: "Record one independent response and one prompted response. Keep the symbol available as an access support. Arrange another meaningful turn opportunity at the sensory table and have the adult wait before supplying the agreed cue. Collect several opportunities in both settings before deciding the skill generalized.",
    resource: ["https://www.challengingbehavior.org/document/visual-supports-for-routines-schedules-and-transitions/", "Visual Supports for Routines, Schedules, and Transitions", "National Center for Pyramid Model Innovations", "Compare a routine sequence and a first-then board. Decide which visual would help a child anticipate one transition, then identify the individual response you would observe."],
    lab: {
      title: "Score a Teaching Opportunity",
      label: "Choose a classroom observation",
      choices: [
        ["Requests before an added cue", "Independent. The help card was already within reach. The child initiated the request before any added prompt."],
        ["Requests after an adult points", "Prompted. The child used the card after the adult pointed to it. Keep the card accessible and record the added cue."],
        ["Tray opened before a chance to ask", "Missed opportunity. The adult opened the tray before the child had a reason to request help. Exclude it from eligible trials."],
        ["Waits without making a request", "No response. The tray remained closed during the planned opportunity and the child did not make a request. Check access, timing, and what the adults actually did before changing the goal."]
      ]
    }
  }
];

const earlyChildhoodQuizBank = {
  "counting-collections": [
    ["Iris points to five cubes and says ‘one, two, three, four, five.’ When asked how many cubes there are, she says ‘four.’ Which principle should the teacher investigate first?",
      ["Cardinality of the set", "Stable order of number words", "One-to-one matching", "Order irrelevance when counting"],
      "Her sequence and touch-to-word matches were accurate. Ask whether five also names the size of the whole group."],
    ["Theo recites one through ten accurately, but taps one car twice and skips another. Which change most directly supports his next attempt?",
      ["Move one car into a counted area per word", "Say the number sequence before touching cars", "Rehearse the written numerals in order", "Name the total without moving the cars"],
      "Moving each car once creates a visible boundary between items already counted and items still needing a word."],
    ["Nina touches one shell per word but says ‘one, two, four, five’ to count four shells. Which skill needs the most direct practice?",
      ["Using a stable number-word sequence", "Keeping the same total after spreading", "Matching an object to each spoken word", "Recognizing a full row of five"],
      "Nina assigned one word per shell. The skipped word three shows that the spoken sequence is the barrier in this observation."],
    ["A child correctly counts seven counters from the left. Which task gives the clearest evidence of order irrelevance?",
      ["Start at the right and account for each counter once", "Say the same words while the teacher points", "Count seven counters and then add an eighth", "Build a new seven-counter set of the same color"],
      "Changing where the count begins while holding the set fixed tests whether starting position affects the total."],
    ["A child says a spread-out row has more buttons than a compact row made from the same buttons. Which initial teacher move best targets the reasoning?",
      ["Track each button as the same set is moved", "Compare the length of both displayed rows", "Use a larger set with equal gaps in each row", "Model how to write the numeral for the total"],
      "Track the same objects before and after moving them. Space changes without any button entering or leaving the set."],
    ["During toy cleanup, the class counts two toy buses, three toy trucks, and one toy car as one collection. Which principle makes this count meaningful?",
      ["Abstraction, because different objects can be counted as toys", "Cardinality, because the final word can name the count", "Stable order, because the words follow a fixed sequence", "Order irrelevance, because any toy can be counted first"],
      "The important clue is the mix of object types. Define the counted set as toys, then count each member once."],
    ["A five-frame is full, and one counter sits in the first box of a second five-frame. Which explanation shows the intended quantity relationship?",
      ["The full frame gives five and the loose counter adds one", "The second frame determines the count because it is last", "Two frames represent ten even when some boxes are empty", "The full frame adds one unit and the other adds one unit"],
      "Each occupied space stands for one object. The five filled spaces and the extra counter represent six."],
    ["A learner fills seven frames on a ten-frame and calls the result ten. What is the best follow-up?",
      ["Match a number word to each filled spot and name the total", "Count the empty and filled boxes as one collection", "Trace the outside of the ten-frame and name the shape", "Tell the learner that every frame should first be filled"],
      "The frame has room for ten. Counting filled spots gives the number of counters, which is the target of the question."],
    ["A child calls the third marker in a row ‘three’ and says there are three markers in a row of six. What comparison would clarify the mistake?",
      ["Compare the third marker’s position with the whole set’s total", "Compare three markers with three blocks laid in a new row", "Compare the written numerals three and six by their shapes", "Compare the length of a three-marker row with a ruler"],
      "Third identifies a particular place in a sequence. Six answers how many markers are in the entire set."],
    ["Kian counts five spoons accurately. Which next task checks whether he can make a set of five?",
      ["Ask him to place exactly five cups on a tray from a larger pile", "Ask him to recite the next five number words aloud", "Ask him to match the printed numeral five to a card", "Ask him to point at the fifth cup in a row of cups"],
      "Making a set requires producing the requested quantity and stopping when the count reaches five."],
    ["Which fresh task best checks transfer after a child learns to count by moving buttons into a marked area?",
      ["Count a fresh cluster of blocks using a boundary the child creates", "Repeat the same count with the same buttons and labeled mat", "Repeat the teacher’s total as the teacher moves the buttons", "Trace the numbers printed on the mat in the correct order"],
      "A new material and arrangement show whether the child can apply the strategy independently."],
    ["Jules says ‘five’ each time a different set is shown because the teacher’s demonstration used five. Which check reveals whether the answer comes from counting?",
      ["Ask Jules to count and report two unfamiliar sets of different sizes", "Ask Jules to find one picture of five in a picture book", "Ask Jules to repeat the previous demonstration more quickly", "Ask Jules to match five counters to the numeral card five"],
      "Varying the size shows whether the total follows the objects or whether the child repeats a memorized label."],
    ["A teacher adds a counter to a group of six after the child finishes counting. Which response demonstrates that the child knows what changed the total?",
      ["Seven, because one more counter joined the six", "Seven, because the counters take up more space", "Six, because the set is still on the same mat", "Five, because we started at a different counter"],
      "The count changes when membership changes. Moving the same counters or changing the starting point does not add an object."],
    ["Luz accurately recites the sequence and counts small rows but skips pieces in a scattered group. Which observation best explains this pattern?",
      ["Keeping track of counted objects gets harder in a loose arrangement", "The order of number words changes when objects are scattered", "Only a row can be counted using one word per piece", "The final number word represents position in a loose arrangement"],
      "A scattered set makes visual tracking harder. Let the child move each item or mark it once while keeping the spoken sequence the same."],
    ["A student says the last number word names only the last object. Which demonstration best addresses the idea?",
      ["Tap each cube once, then sweep over the set and restate the total", "Tap the final cube twice and repeat its number louder", "Move the final cube aside and read its printed label", "Start counting with the final cube in the opposite direction"],
      "The final word comes during the last match, but the sweeping gesture connects it to the quantity of the whole set."]
  ],
  "teaching-in-routines": [
    ["Which plan embeds an individual request goal in a routine?",
      ["Pause at the closed paint tray and respond to the child’s request for help", "Drill picture naming at a table before the class begins the art activity", "Model how to request help while students watch a story about painting", "Ask a child to repeat a request after the adult opens the paint tray"],
      "The real obstacle creates a reason to ask during the activity, and receiving help is the natural result of the response."],
    ["Which goal can two adults score consistently from observation?",
      ["Requests a turn using speech, sign, a picture, or a device", "Understands why sharing matters during classroom play", "Participates better when other children have materials", "Seems more comfortable approaching familiar playmates"],
      "Specify an action you can observe and allow valid communication modes. Feelings or qualities require a defined observable indicator."],
    ["A child selects a picture independently when the picture board is already at the art table. How should a teacher record this?",
      ["Independent response with the usual access support", "Prompted response because a picture was available", "No response because the child did not use speech", "Missed opportunity because the board was in reach"],
      "The available board makes communication possible. An added cue to use a specific symbol would be a prompt."],
    ["An adult points to the help icon before the child selects it. How should the response be recorded?",
      ["Prompted request using the picture board", "Independent request using the picture board", "No response before the activity could begin", "Missed opportunity to use the picture board"],
      "The correct request occurred after a specific added gesture. Record its success and separate it from independent initiation."],
    ["At snack, the assistant opens the container before the learner can request help. How does this trial enter the independent-rate calculation?",
      ["Leave it out of eligible opportunities", "Include it as an independent response", "Include it as a prompted response", "Include it as a no-response opportunity"],
      "Opening the container removed the reason and chance to request help. Record implementation separately from learner performance."],
    ["The team records three independent requests, two prompted requests, and one no response. One other chance was missed because the adult acted early. What is the independent rate?",
      ["Three of six eligible opportunities", "Three of seven planned opportunities", "Five of six eligible opportunities", "Five of seven planned opportunities"],
      "Only independently produced responses enter the numerator. Include all six eligible chances, even the one without a response."],
    ["A child can request a turn during blocks but waits for a gesture at the water table. Which evidence is needed to judge generalization?",
      ["Independent requests at the water table across eligible chances", "Repeated prompted requests at the block center with the same adult", "An adult model of a turn request using a third sentence pattern", "Additional practice with the child’s favorite blocks before check-in"],
      "Generalization asks whether the same skill works in a changed setting or with different materials or people. Observe it directly."],
    ["A learner’s device was out of reach for most of the week. The data show fewer independent requests. Which action should come first?",
      ["Restore reliable device access and collect comparable data", "Increase the verbal prompts during each opportunity", "Switch the communication target to spoken requests", "Reduce the number of opportunities during routines"],
      "A device placed out of reach prevents an accessible response. Fix the conditions for participation before drawing a conclusion about the learner’s skill."],
    ["The team wants to fade a gesture to a turn card. Which implementation plan preserves access?",
      ["Leave the card within reach and wait before adding the gesture", "Remove the card once attempts with the gesture improve", "Require an oral request before restoring the turn card", "Replace the turn card with a reminder given across the room"],
      "Fade the added teaching cue, while keeping the communication card available whenever the child needs it."],
    ["A goal calls for independently choosing a play material. Which activity most clearly supplies a natural cue?",
      ["Offer two available materials as the child begins center time", "Ask the child to copy names of toys after center time ends", "Point to an assigned material before the child reaches the center", "Name both materials and tell the child which one to select"],
      "At the start of play the choice has an immediate purpose. The adult can observe an independent choice without supplying the selection."],
    ["A child requests help with a closed bin during play. What is the strongest natural consequence for this target?",
      ["Provide the requested help with the bin", "Give a sticker and schedule help for later", "Practice the same request at the teaching table", "Ask for two more requests before touching the bin"],
      "Help with the obstacle is the action the request is meant to produce. Respond to the communication so its purpose is clear."],
    ["One adult waits before prompting and another points immediately. Which change makes the progress data more interpretable?",
      ["Agree on the wait and cue sequence and record its use", "Use the same color card during all classroom activities", "Allow each adult to define prompted in their own notes", "Average the percentages from the two adults’ sessions"],
      "Inconsistent prompting changes what the data mean. A shared procedure and implementation notes make observations comparable."],
    ["On four eligible chances a child watches the unopened art tray and makes no request. Which record is most objective?",
      ["No request observed in four opportunities", "Refused help during four art activities", "Failed to understand all four art directions", "Lost interest in using the help card"],
      "The record names actions and eligible opportunities. Motivation or comprehension needs separate evidence."],
    ["A family says a child uses a sign for ‘open’ during meals at home. Which step best uses this information?",
      ["Ask how the sign is used, make it an accepted response, and observe it in class", "Ask the family to use the classroom picture instead of the familiar sign", "Count home requests as classroom mastery without observing opportunities", "Delay classroom requests until the family logs two weeks of meals"],
      "Use the family’s knowledge to honor an effective communication mode, then gather evidence in the target classroom context."],
    ["A child reaches toward preferred materials but cannot touch the choice pictures mounted above the table. Which adjustment keeps the same learning goal?",
      ["Place the choice pictures where the child can reach or indicate them", "Select a material for the child and record a preference from smiling", "Change the goal from making a choice to watching the adult choose", "Provide a physical prompt for every choice before checking access"],
      "Move the response options within an accessible range. The child still makes the choice, and the team can measure that goal directly."]
  ]
};

function earlyChildhoodQuizItems(exam,id) {
  if (!earlyChildhoodLessons.some(lesson=>lesson.exam===exam && lesson.id===id)) return [];
  return (earlyChildhoodQuizBank[id] || []).map(([prompt,options,why,...details],index) => ({
    prompt, options, explanations: details.length ? [why,...details.slice(0,options.length-1)] : Array(options.length).fill(why),
    exhibit: details[options.length-1], reviewKey: id + ":q" + (index + 1)
  }));
}

earlyChildhoodLessons.push({
  id:"phonological-awareness", exam:"praxis-5025", category:"language-literacy", code:"I.A.4a–c",
  title:"Hear, Count, and Change Sounds in Words",
  target:"Tell syllables, onset and rime, and individual phonemes apart. Blend, segment, substitute, and delete phonemes, then use a child’s response to choose the next teaching step.",
  sections:[
    ["Start With the Basics","Phonological awareness is the ability to notice and work with units of spoken language. A syllable is a spoken beat built around a vowel sound. In sunset, sun and set are two syllables. An onset is the consonant sound or sounds before the vowel within a syllable. The rime is the vowel sound and any sounds after it. In slip, /s/ and /l/ together form the onset, and /ɪ/ and /p/ form the rime. A syllable such as at begins with a vowel and has no onset."],
    ["Listen for Sounds Before Showing Print","A phoneme is the smallest sound unit that can change a word’s meaning. Changing the first sound in fan gives van. Phonemic awareness is the part of phonological awareness that focuses on individual sounds. In ship, listen for /ʃ/ (the sh sound), /ɪ/ (the vowel in sit), and /p/. There are three sounds. Once you add printed sh, i, and p to connect those sounds to spelling, you are also teaching phonics. The spoken task makes the sound sequence available for reading and spelling."],
    ["Tell the Four Sound Tasks Apart","For blending, say /s/ /ɪ/ /t/ separately and put them together to say sit. For segmentation, start with sit and take it apart into /s/ /ɪ/ /t/. For substitution, change /s/ to /f/ to get fit and keep the other sounds. For deletion, take /s/ out of slip to get lip. Say stop consonants like /t/ and /p/ briefly without adding an extra ‘uh’ sound."],
    ["Model With Counters and Letter Tiles","Use a row of empty sound boxes and one movable counter per sound. Say the whole word, slide one counter per sound as you say it, then sweep left to right to blend the word again. Start with the spoken task and plain counters. For a phonics extension, replace each counter with the letter or letter group that spells its sound. Put sh together in one box. Change only one sound in a substitution task so children can hear exactly what stays the same."],
    ["Check the Learner’s Speech and the Task","Use a familiar word and say it naturally first. If a learner’s pronunciation differs from yours, listen to the sounds in the pronunciation they actually use. A single mismatch is a reason to check with a fresh example and another response mode, such as moving counters, before drawing a conclusion about a child’s sound awareness."]
  ],
  worked:"A teacher says fish without showing the spelling. Slide three counters for /f/, /ɪ/, and /ʃ/. Say the sounds in sequence, then blend them into fish. For the print link, replace the third counter with the letters sh together. Then change /f/ to /d/ while keeping the last two sounds. The result is dish, still with three phonemes. Only the first box changed.",
  contrast:"A child uses four counters for ship while looking at its four letters. Cover the spelling, say a fresh word such as chat, and ask the child to move a counter for each sound heard. Model /tʃ/ as the single first sound before the vowel and test with a new word. Another child says /s/ followed by lip when asked for all the sounds in slip. A response in chunks shows the child may hear larger parts without separating each sound. Stretch the initial /s/ and /l/ just enough to hear them individually, then check with a new initial cluster such as flag.",
  task:"Say stick naturally. Segment it using counters. Then remove just /s/. How many sounds remain, and why does the ck spelling belong in one box if you later show the print?",
  solution:"Stick contains four sounds, /s/ /t/ /ɪ/ /k/. Deleting just /s/ leaves tick, with /t/ /ɪ/ /k/. The letters ck together spell the final /k/ sound, so they share a box when you connect the spoken sounds to print.",
  resources:[
    ["https://www.readingrockets.org/videos/classroom/elkonin-sound-boxes","Elkonin Sound Boxes","Reading Rockets (WETA), video by Rollins Center for Language and Literacy","Watch when the adult models a response and when the children move the counters themselves. Identify evidence that a child is matching the counter to a sound."],
    ["https://www.readingrockets.org/classroom/classroom-strategies/elkonin-boxes","Elkonin Boxes Classroom Strategy","Reading Rockets (WETA)","Compare the counter-only activity with the print extension. Explain when learners are working with sounds and when they are also learning spelling."]
  ],
  lab:{
    title:"Build a Word in Sound Boxes", label:"Example word",
    choices:[
      ["Ship","Ship has three phonemes: /ʃ/, /ɪ/, /p/. The letters sh together spell the first sound.",[["/ʃ/","sh"],["/ɪ/","i"],["/p/","p"]]],
      ["Slip","Slip has four phonemes: /s/, /l/, /ɪ/, /p/. The first two sounds form one onset but use two sound boxes.",[["/s/","s"],["/l/","l"],["/ɪ/","i"],["/p/","p"]]],
      ["Chat","Chat has three phonemes: /tʃ/, /æ/, /t/. The letters ch spell one consonant sound in this word.",[["/tʃ/","ch"],["/æ/","a"],["/t/","t"]]],
      ["Box","In this pronunciation, box has four phonemes: /b/, /ɑ/, /k/, /s/. The letter x represents the final two sounds, /k/ and /s/.",[["/b/","b"],["/ɑ/","o"],["/k/","x"],["/s/",""]]],
      ["Dish","Dish has three phonemes: /d/, /ɪ/, /ʃ/. Compare fish and dish to hear substitution of the first sound.",[["/d/","d"],["/ɪ/","i"],["/ʃ/","sh"]]]
    ]
  }
});

earlyChildhoodQuizBank["phonological-awareness"] = [
  ["A teacher asks learners to find two spoken words that rhyme. What does the task assess most directly?",
    ["Attention to shared sound patterns","Recall of common letter patterns","Segmentation of each phoneme","Recognition of printed whole words"],
    "Rhyming asks about a larger sound pattern within spoken words. It does not require isolating each phoneme or seeing print.",
    "Spelling patterns require visible letters.", "The task compares ends of words as units.", "There is no printed word to recognize."],
  ["In the spoken word frog, which sounds form the onset?",
    ["The /f/ and /r/ sounds together","The /f/ sound by itself","The vowel and final /g/","The first consonant and the vowel"],
    "The onset contains all consonant sounds before the syllable’s vowel. Here /f/ and /r/ both precede the vowel.",
    "Stopping after /f/ leaves out /r/.", "The vowel and final sound form the rime.", "The onset ends just before the vowel."],
  ["Which part of clap is its rime?",
    ["/æ/ followed by /p/","/k/ followed by /l/","/l/ followed by /æ/","/p/ alone at the end"],
    "The rime starts at the vowel and includes the rest of the syllable. In clap that is /æ/ plus /p/.",
    "Those sounds come before the vowel.", "This pair crosses from onset to rime.", "A final consonant alone leaves out the vowel."],
  ["What is the onset of the spoken word eat?",
    ["There is no onset","Its initial vowel sound","Its final /t/ sound","The letter pair ea"],
    "A syllable beginning with a vowel sound has no consonant before the vowel, so its onset is empty.",
    "The initial vowel begins the rime.", "The final consonant is part of the rime.", "The printed spelling represents a vowel and is not an onset."],
  ["For the spoken word sunset, which task tests syllable awareness?",
    ["Tap once for sun and once for set","Say /s/ at the start of the word","Replace the last /t/ with /p/","Match the first sound to a letter"],
    "Sunset has two beats organized around two vowel sounds. Tapping once per beat measures awareness of syllables.",
    "Naming one sound is phoneme isolation.", "Changing one sound is phoneme substitution.", "Matching to a letter adds a phonics demand."],
  ["The teacher says /m/ /æ/ /p/ and the learner says map. Which skill did the learner demonstrate?",
    ["Blending three phonemes","Segmenting three phonemes","Deleting a final phoneme","Substituting an initial phoneme"],
    "Blending combines separate sounds in order into one spoken word. Map combines the three sounds the teacher supplied.",
    "Segmenting starts with a whole word.", "Every sound was kept in the response.", "The learner did not replace a sound."],
  ["Which prompt asks for segmentation of a complete spoken word?",
    ["Say each sound you hear in hand","Say hand after hearing its separate sounds","Say hand again without the last sound","Say hand with /l/ instead of /h/"],
    "Segmenting takes one spoken whole and separates it into all of its phonemes, in this case /h/ /æ/ /n/ /d/.",
    "Putting separate sounds together is blending.", "Removing /d/ is deletion.", "Replacing /h/ is substitution."],
  ["Replace the final phoneme in wish with /t/. What spoken word results?",
    ["Wit","Wet","Win","Witch"],
    "Wish ends in /ʃ/. Replace it with /t/ and save /w/ and /ɪ/ to produce wit.",
    "Wet changes the vowel too.", "Win finishes with /n/.", "Witch ends with the single /tʃ/ sound."],
  ["When /l/ is removed from the spoken word plant, what remains?",
    ["Pant","Plan","Ant","Paint"],
    "Separate the initial sounds /p/ and /l/. Removing only /l/ leaves /p/ /æ/ /n/ /t/, or pant.",
    "Plan removes the last sound instead.", "Ant removes both initial consonants.", "Paint also changes the vowel."],
  ["A child moves only two counters for clap, one for /kl/ and one for /æp/. What should the teacher check next?",
    ["Whether the child can split each chunk into sounds","Whether the child can see the four printed letters","Whether the child can identify a second syllable","Whether the child can generate a word that rhymes"],
    "The two counters align with onset and rime. Ask for a counter per individual sound to see whether the child can move from chunks to phonemes.",
    "Printed letters could mask what the child hears.", "Clap is a one-syllable word.", "Rhyming does not test the ability to separate all sounds."],
  ["In a sound-box activity the word chat has already been segmented orally. Which placement accurately adds print?",
    ["Put ch in one box, then a and t in separate boxes","Put c and h in two boxes, followed by a and t","Put c in one box, ha in the next, then t in the last","Put cha in one box and t in a second box"],
    "Chat has three phonemes. The two letters ch work together for /tʃ/, so that spelling belongs in the first sound box.",
    "Two boxes would suggest the letters ch represent two sounds.", "The first sound uses both c and h.", "The vowel is a distinct sound and needs its own box."],
  ["A learner assigns three counters to box, one per letter. Which response best addresses the error?",
    ["Stretch the end and separate /k/ from /s/","Pair o and x as a single vowel spelling","Have the learner mark the first two letters","Count the spoken beats in the printed word"],
    "Box ends in two phonemes, /k/ and /s/, spelled with one letter. Model those two sounds separately with a counter for each.",
    "O represents a vowel and x represents the two final consonants.", "The error is at the end of the word.", "A syllable count does not expose the two final phonemes."],
  ["A teacher wants to check phonemic awareness before introducing a grapheme. Which task is the best match?",
    ["Say sun and ask for its first sound","Show the letter s and ask for its sound","Ask learners to copy sun from a card","Ask learners to match sun with its picture"],
    "The learner isolates /s/ from a spoken word. Letters can be introduced later when the aim is to connect the sound with print.",
    "Naming a sound from a printed letter tests a letter–sound link.", "Copying does not show how the child hears the word.", "Matching print to a picture adds word recognition and vocabulary demands."],
  ["A learner says two sounds correctly, then says /puh/ for the last sound in tip. Which model is most useful for blending?",
    ["Say /p/ briefly and blend with the existing vowel","Hold /p/ longer to emphasize its new vowel","Have the learner repeat the letter name P","Ask the learner to clap another spoken beat"],
    "Model the stop sound /p/ cleanly without adding a vowel. The word has one vowel sound and three phonemes.",
    "An extra ‘uh’ sound interferes with blending tip.", "A letter name does not isolate its phoneme.", "An extra beat would misrepresent the syllable."],
  ["A learner correctly segments fish immediately after copying the teacher. Which fresh task best shows independent transfer?",
    ["Say thin and have the child place counters before any model","Repeat the teacher’s model with fish and ask the child to copy","Give the learner the printed spelling of fish and the completed boxes","Tell the learner how many sounds are in thin before counting"],
    "A new, familiar spoken word with a two-letter spelling for one sound checks whether the child can locate each phoneme without copying the demonstration or counting letters.",
    "Copying the same model only shows immediate imitation.", "Completed boxes remove the segmentation decision.", "Giving the sound total reduces the evidence of independent analysis."]
];

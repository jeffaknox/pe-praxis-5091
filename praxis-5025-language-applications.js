"use strict";

const praxis5025DigitalTools = {
  draft:["Collaborative document","A shared document retains contributions and comments and lets writers revise a single draft."],
  slide:["Accessible slide deck","A slide deck can present ideas in a visual sequence. Use large text, image descriptions, and a spoken or written account of essential visuals."],
  record:["Captioned audio or video","A recording preserves spoken words or expression. A transcript or captions provide another way to access the content."],
  print:["Printable or offline handout","A handout keeps directions available at the point of use without needing an account, connection, or device."]
};
const praxis5025DigitalQuestions = rows => praxis5025Classify(praxis5025DigitalTools, rows);
add5025Lesson("digital-writing", {
  target:"Choose technology for planning, composing, collaborating, revising, and publishing. Use the audience’s needs to decide how the finished message should be shared.",
  sections:[
    ["Start With the Work","A tool should solve a problem for the writer or the reader. Writers may brainstorm with a graphic organizer, compose in a word processor, record an oral rehearsal, gather feedback in comments, or share a finished message. Many tools serve more than one purpose. Identify the specific task and then compare tools by which features help accomplish it."],
    ["Use Features Intentionally","For two writers revising one draft, a shared document keeps comments by the relevant sentence and preserves earlier versions. A comment can ask a question while a suggestion proposes a change that the author can accept or reject. A spelling checker catches many typographical errors, but it can miss a real word used incorrectly. Read the draft aloud and check the meaning as well as the spelling."],
    ["Choose a Format Readers Can Use","Give essential directions as real text that can be read aloud by assistive software. Describe an instructional image in words, caption spoken video, and provide a transcript when audio carries key information. Check the product at the size and with the device the audience will use. Printed or offline directions may be the better format for a station without reliable connectivity."],
    ["Control Who Can View or Edit","An editable working draft belongs with authors and reviewers. Give the intended audience access to the final version, usually with view-only permissions. Before sharing student work, follow school rules about permission and identifying details. Open the finished item as a viewer to check access, links, and visibility."]
  ],
  workedText:["Choosing a Tool for a Class Guide",["Working draft: Noah and Alia need to write the same directions, suggest changes, and check who changed a step.","Final version: Substitute teachers need to consult the finished directions at the science station where devices may be unavailable."]],
  worked:"The partners compose in one shared document and use comments to test whether each step makes sense. They make any corrections in the working copy. They then place a print copy at the station. The same writing can have different working and publication formats because collaboration and point-of-use reading are different tasks.",
  contrast:"A child puts five written steps inside a photograph and says the finished guide is accessible because the font looks big. Ask another reader to zoom in or listen using text-to-speech. Put the actual steps in selectable text and give the photo a description of the feature it demonstrates. Retest both ways.",
  taskText:["A Class Invitation",["The students have drafted an invitation. Several family members will hear it in a recorded announcement. Others read the school newsletter. Some families will receive a paper copy."]],
  task:"Choose a working tool and two formats for the final message. Identify one accessibility check and one privacy check.",
  solution:"Use one shared draft so changes in time or location are made once. Record an announcement and provide the same words in the newsletter and paper copy. Check that a reader can find the time, location, and access instructions in each version. Check that the message does not share children’s identities or images without the applicable school permission.",
  lab:{title:"Match a Format to the Job",label:"Reader or writer need",type:"cards",choices:[
    ["Two writers revising together","Keep one editable draft. Attach questions to the specific sentence each writer needs to revisit.",[["Working tool","Collaborative document"],["Check","Review comments and version history"]]],
    ["Families need spoken directions","Record the directions and publish a transcript. Compare both versions to confirm that they give the same location and time.",[["Final format","Recording with transcript"],["Check","Access without hearing the recording"]]],
    ["Directions beside the supply bin","Place a readable print copy beside the bin. Add an informative picture if it shows where an unfamiliar item goes.",[["Final format","Read-at-the-station handout"],["Check","Access without a device"]]]
  ]},
  resources:[["https://www.cast.org/what-we-do/universal-design-for-learning/","Universal Design for Learning","CAST","Compare two ways a reader could access the same essential information."]],
  questions:praxis5025DigitalQuestions(`
Two partners need to see the earlier version of a sentence before resolving conflicting edits. Which format fits?|draft|Version history can show what the sentence said before each edit, while comments document the decision.
A classroom recording models how expression changes a line of dialogue. Families also need a text version. Which format fits?|record|The recording demonstrates the actual expression, and captions or a transcript preserve the words.
A family workshop presents steps in order on a screen across the room. Which format fits?|slide|A readable deck can display each step on its own screen while the presenter describes the accompanying illustration.
A substitute needs to consult four steps in a classroom with the network off. Which format fits?|print|A posted or printed set is accessible whenever the teacher is at the station.
Children contribute separate sections of one class report and respond to one another’s questions beside paragraphs. Which format fits?|draft|Anchored comments and a shared draft connect contributions without forcing students to reconcile separate copies.
A child is comparing two recordings of their own fluency and needs the references in order with the words written out. Which format fits?|record|The actual recordings capture pace and phrasing, while a transcript lets the child verify what changed.
A science presenter needs to reveal five close-up photographs one at a time to a group. Which format fits?|slide|A sequence of accessible slides supports presentation timing and gives each photo sufficient space.
At an outdoor trail stop, children need to review instructions without carrying a device. Which format fits?|print|A printed page can be placed at the stop alongside the objects to observe.
Peers must propose word changes the author can accept or reject. Which tool best fits that activity?|draft|Trackable suggestions maintain the author’s control while showing exactly which change a peer proposes.
A weather segment relies on the sound of two different rainfall samples. Which format preserves those samples and provides equivalent written observations?|record|A media recording preserves the sounds. A descriptive transcript can name the differences that a listener is asked to compare.
A speaker wants to use a heading and one chart per point while talking an audience through a comparison. Which format fits?|slide|Slides organize visuals by speaking point and provide enough space for headings and labeled charts.
An activity guide must go into take-home folders for families without internet access. Which format fits?|print|Paper delivers the directions in the stated workflow and makes them accessible without connectivity.
The teacher wants to see which sentence each coauthor contributed before meeting with the group. Which tool gives the best evidence?|draft|The revision history of a single collaborative draft makes each contribution traceable.
The final performance includes conversation and sound effects. What can preserve its timing and let families follow the speech without turning on sound?|record|A captioned video preserves when dialogue and effects occur while providing visible language.
During a parent night, the presenter needs to project a labeled visual and advance to a new example only after questions. Which format fits?|slide|A slide deck gives the speaker control over when each visible example appears.
  `),
  cases:praxis5025Questions(`
A draft is complete and families should be able to read it without changing it. What setting fits?|View-only access preserves the final wording. Test the link as an intended viewer before sharing.|Allow the intended families to view the final copy|Allow anyone with the link to edit the copy~Editing access exposes the finished message to accidental changes.|Limit viewing to the two student authors~The intended audience could not open the final message.|Create an editable copy for each household~Separate editable copies add unnecessary version differences.
A spell-checker accepts ‘The nurse will now weight the backpack.’ How should a student verify the sentence?|Weight is a real word. In this sentence weigh is the intended verb, so rereading for meaning catches an error the spell-checker can miss.|Read for meaning and change weight to weigh|Accept the sentence because no word is underlined~A real-word substitution commonly passes a spelling check.|Add weight as a new dictionary entry~The word is already recognized. Changing the dictionary would not repair the sentence.|Replace backpack with a shorter noun~The object is clear. The verb is the source of the error.
A slide shows the only directions as text inside an image. Which update gives readers better access?|Real text can be enlarged, selected, or read by assistive technology. Keep the diagram to illustrate the directions.|Add the full directions as selectable text|Use a more colorful image for the same directions~Color changes presentation without making the words available as text.|Export a smaller screenshot of the slide~A smaller image can make the embedded words harder to read.|Provide a title that says Directions~A title identifies the purpose without giving readers the actual steps.
  `)
});

const praxis5025SourceUse = {
  question:["Narrow the research question","Define an answerable question with clear terms, time, and place before collecting evidence."],
  evaluate:["Evaluate relevance and credibility","Ask whether the source directly addresses the question and how it knows its claims. Check date, method, and potential interests."],
  paraphrase:["Paraphrase and cite the source","Restate the meaning independently in new words and structure. Credit the source of the idea."],
  quote:["Quote the exact language and cite it","Use quotation marks for the exact words you need and identify whose words they are."],
  combine:["Synthesize evidence across sources","Compare what the evidence shows, explain important differences, and draw a conclusion supported by the sources."]
};
const praxis5025ResearchQuestions = rows => praxis5025Classify(praxis5025SourceUse, rows);
add5025Lesson("research-and-source-use", {
  target:"Frame a focused question, locate and evaluate evidence, and use information from one or more sources through accurate quotation, paraphrase, and credit.",
  sections:[
    ["Begin With an Answerable Question","A topic tells what information is about. A research question names what you want to find out. ‘Playgrounds’ is a topic. ‘Which two pieces of equipment had the longest waits at our school this week?’ specifies what to observe, where, and when. Predict the kind of evidence the question needs and locate sources that could actually provide it."],
    ["Judge What a Source Can Support","A city schedule can verify planned hours. Your dated observations can document who used a space at recorded times. A seller’s advertisement can show what the seller claims, while an independent comparison provides a better test of whether the claim holds. Check the creator, date, method, and relevance. Authority depends on the question."],
    ["Keep Notes That Preserve Credit","Label notes with a title, creator or organization, date when available, and page or link. Mark copied words as quotations immediately. To paraphrase, read until you understand, set the source aside, explain the idea in your own structure, and compare the result for accuracy. Credit the idea even if the wording changes. Quote selectively when the exact language matters."],
    ["Connect Sources Without Overclaiming","Compare whether sources measured the same thing, over the same period, under similar conditions. If two observations disagree, describe the difference and choose the claim they can support together. A tally for one week cannot establish what happened throughout the year."]
  ],
  workedText:["Two Sources About a Park",["Town notice: The water fountain is scheduled for repair during the first week of April.","Class observation, April 3 at 10 a.m.: The fountain handle moved, but no water came out."]],
  worked:"The notice provides a planned schedule. The observation gives a result for a specific time. Together they support saying that the fountain was scheduled for repair and was out of use at the observation time, with credit for both sources. They leave the actual completion date unknown.",
  contrast:"A writer keeps the original word order and swaps three words for synonyms, then drops the credit. Cover the source and ask the writer to explain the idea aloud to a classmate. Have them write that independent explanation, check accuracy, and attach the source credit. Use quotation marks if keeping an exact phrase.",
  taskText:["Which Bin Had More Returns?",["Monday library tally: Blue bin 14, yellow bin 9, counted 8–9 a.m.","Tuesday interview: A volunteer says the yellow bin ‘felt busier after lunch,’ without counting."]],
  task:"Write a supported comparison, credit both sources, and state one limit.",
  solution:"The Monday library tally shows more books went into the blue bin from 8 to 9 a.m. The volunteer reported a different impression after lunch on Tuesday. Those time periods and methods differ. These sources cannot establish which bin consistently receives more returns.",
  lab:{title:"Follow the Evidence From Question to Claim",label:"Research decision",type:"cards",choices:[
    ["A topic is too broad","Specify the population or place, time, and evidence you can collect.",[["Topic","School library"],["Question","Which bins receive more returns before school this week?"]]],
    ["A statement keeps the source’s exact phrasing","Put the borrowed words in quotation marks and credit the person or publication.",[["Decision","Quote and attribute"],["Record","Exact words and their source"]]],
    ["The class has a count and an impression","Compare methods and time periods. Draw a conclusion limited to the count where it applies.",[["Decision","Synthesize with limits"],["Check","Measurement, time, and context"]]]
  ]},
  resources:[["https://owl.purdue.edu/owl/research_and_citation/using_research/quoting_paraphrasing_and_summarizing/index.html","Quoting, Paraphrasing, and Summarizing","Purdue Online Writing Lab","Try one method on a short excerpt and compare how much original wording it preserves."]],
  questions:praxis5025ResearchQuestions(`
A class wants to investigate bicycles but has ten minutes per day for a week. What is the first research move?|question|Choose a question the class can answer, such as how many bicycles use the school racks each morning this week.|evaluate,paraphrase,combine
An undated flyer lists park hours and the city site gives newer hours. What should the researcher do before telling families when to visit?|evaluate|Check the publication dates and confirm the city’s current schedule for the specific park.|question,quote,combine
A student wants to use the phrase ‘a river of bicycles’ exactly as a witness said it. Which method applies?|quote|The memorable phrase is the witness’s wording, so quotation marks and attribution are needed.|question,paraphrase,evaluate
A report says solar panels convert light into electrical energy. A student wants to include the idea in their own words. Which method applies?|paraphrase|Preserve the meaning in independent wording and credit the source of the explanation.|quote,evaluate,question
A rain gauge log shows three wet days. A newsletter confirms one game was moved indoors. What best answers whether rain affected activities that week?|combine|Connect the measured conditions with a documented response, while limiting the claim to the game named in the newsletter.|evaluate,question,quote
A playground ad claims its surface drains fastest. Which step is most useful before treating that as a finding?|evaluate|Check how drainage was measured and whether independent results support the comparison.|quote,question,combine
The prompt ‘Tell me about birds’ produced dozens of unrelated fact cards. Which move helps make the research usable?|question|A narrower question such as which birds are observed near the feeder before recess establishes what to include.|paraphrase,combine,quote
A child rearranges a source sentence but gives the same information in otherwise new wording. Which practice also ensures the idea is attributed?|paraphrase|Write an independent restatement rather than using a lightly altered sentence, and cite the origin of the idea.|quote,evaluate,combine
An old photo shows a school garden in May. A written plan says the garden was intended for September. What should the writer do?|combine|The photo establishes a garden in May. The plan establishes an intention for September. Explain what each shows and avoid assuming they refer to the same activity.|question,quote,paraphrase
Students need to examine the specific word a mayor used to describe a project. How should they present it?|quote|The actual word is the evidence being studied. Preserve it exactly and credit the source.|paraphrase,question,combine
The same survey appears in three blog posts. What is the most important check before calling this three forms of evidence?|evaluate|Trace the posts to their underlying data. Repetition of one survey does not create independent evidence.|paraphrase,question,quote
A child is studying recycling at school and can inspect five classrooms. Which step chooses what counts as evidence?|question|Ask a clear question, such as how many rooms have labeled paper bins, and use that scope to guide observations.|combine,quote,paraphrase
A student’s notes include the exact sentence from a ranger’s handout. The final report needs the idea, not the ranger’s phrasing. What is the best move?|paraphrase|Set aside the handout, explain the idea independently, check it, and credit the ranger’s handout.|quote,combine,question
A researcher compares library visits from two months, but one tally counts people and the other counts groups. What should the researcher do when reporting them?|combine|Describe the incompatible units and report each measure without treating them as a direct change in visitors.|quote,question,paraphrase
A worksheet calls a source credible because it is the top search result. What should students examine instead?|evaluate|Search rank does not establish accuracy. Identify the author, evidence, date, and whether the answer applies to the question.|combine,paraphrase,question
  `),
  cases:praxis5025Questions(`
Which is the best research question for students allowed to observe only the school courtyard for four days?|A bounded place, time, and observable behavior make the question answerable with the information the students can collect.|Which courtyard feeders receive the most bird visits during our four observation periods?|Why do all birds prefer some trees to other trees?~A brief local study cannot explain preferences across all birds.|How have bird populations changed across the county since 1990?~This would require historical county records beyond the observation task.|How do birds choose winter habitats in three nearby states?~A four-day courtyard observation cannot provide the geographic or seasonal scope.
A report states that a lot was open 40 days last year. A child writes ‘The lot was available for 40 days last year’ based on the report. What still needs attention?|The report supplies the underlying information. The new wording does not remove the need to identify the source.|Credit the report that supplies the tally|Remove the date so the fact becomes common knowledge~Omitting context does not change the origin of the tally.|Add quotation marks to the child’s independently written sentence~Quotation marks would incorrectly imply those exact words appeared in the report.|Replace 40 with about 40 and omit the source~Approximation does not remove the need for credit.
A school blog posts a student’s estimate of a line on Monday. A dated time log covers three later school days. How should a writer compare them?|Different methods and dates limit comparison. Preserve the distinction and describe the range of evidence.|Identify the dates and methods for both sources|Average the estimate with the measured times~An informal estimate and recorded times need not be directly comparable.|Use the estimate as a check on every time log entry~The estimate does not cover the same observations.|Report that the line length caused the average wait on each day~The sources do not establish a cause.
  `)
});

const praxis5025Discussion = {
  invite:["Invite another contribution","An open invitation distributes participation. Give time to think and allow a way to respond that the speaker can use."],
  paraphrase:["Paraphrase and check the meaning","Restate the person’s idea in your own words and ask whether you understood it correctly."],
  evidence:["Ask for evidence or a specific example","Ask which words, observations, or details support the speaker’s claim."],
  connect:["Build on a contribution with a new link","Name the earlier idea and explain how your new observation adds to or changes it."],
  norm:["Agree on a discussion procedure","Establish how the group will take turns, apply its roles, or reach and record a decision."]
};
add5025Lesson("discussion-and-listening",{
  target:"Support discussion with preparation, shared norms, active listening, evidence, and responses that extend other speakers’ ideas.",
  sections:[
    ["Prepare for the Conversation","Read or examine shared material before discussing it. Ask beginning speakers to bring one observation, one question, or a drawing they can point to. Agree on a question the group will answer so contributions have a common purpose."],
    ["Build Participation","Use shared discussion norms for turns, wait time, and respectful disagreement. A facilitator can invite contributions and a recorder can capture the group’s ideas. Partners can rehearse before speaking to a class. A pointing response, drawing, or communication device can participate in the same reasoning when the discussion goal permits it."],
    ["Listen Actively and Check Understanding","Active listening is visible in what the listener does with an idea. Paraphrase the meaning and ask whether you got it right. Clarify an unclear word or reference. Ask for evidence when you understand a claim but need a basis for it. Keep room for the speaker to correct your interpretation."],
    ["Build on Ideas and Explain Disagreement","Connect your contribution to something already said. ‘I agree’ signals a position. ‘I agree that the tray spilled because the end was low. The water mark on the same end is another clue’ advances the group’s thinking. When disagreeing, name the part you interpret differently and give a reason."]
  ],
  workedText:["A Discussion About Shade",["Devi: ‘The water stayed longer in Cup B because it was in shade.’","Omar: ‘So you’re saying shade helped Cup B keep its water. Did you check where each cup was placed?’","Rae: ‘I measured both cups at noon. Cup B had more then, too.’"]],
  worked:"Omar first checks Devi’s meaning and then asks for evidence. Rae connects a new observation to the claim. The observation is relevant, but the class should also compare starting water levels and other conditions to see whether shade explains the difference.",
  contrast:"A student responds to every speaker with ‘I agree’ and then starts an unrelated idea. Ask the student to use one idea from the previous turn and add one observation that illustrates, extends, or challenges it.",
  taskText:["Revisit the Evidence",["Three children disagree about which part of the story shows that Mina has changed. Two children speak repeatedly. Samuel points to an illustration and waits."]],
  task:"Give a facilitator response that increases participation and one follow-up that grounds the discussion in evidence.",
  solution:"Invite Samuel to show or describe the detail he noticed, with time for his response. Ask the group which detail would make the strongest case that Mina changed and how it connects to something she did earlier.",
  lab:{title:"Choose a Listening Move",label:"Discussion problem",type:"cards",choices:[
    ["A listener heard a claim but missed its meaning","Restate the likely meaning and check it with the speaker.",[["Move","Paraphrase"],["Example","Does ‘still’ mean the water hasn’t moved yet?"]]],
    ["A listener understands a claim but needs support","Ask for a detail the group can inspect together.",[["Move","Request evidence"],["Example","Which picture or observation supports that?"]]],
    ["The group has an idea and you have new data","Name the previous idea and explain what the new data adds.",[["Move","Build on the idea"],["Example","The noon measurement shows the same difference."]]]
  ]},
  resources:[["https://www.readingrockets.org/classroom/classroom-strategies/think-pair-share","Think-Pair-Share","Reading Rockets (WETA)","Identify when students rehearse a response and when they listen to a different view."]],
  questions:praxis5025Classify(praxis5025Discussion,`
A child says the bridge ‘held better,’ and a partner is unsure whether that means longer or more weight. What should the partner do first?|paraphrase|Check the meaning of better before asking the group to judge the claim.|evidence,connect,norm
Two children dominate a discussion and Ari has a prepared picture to share. Which move directly improves Ari’s access?|invite|Open the floor for Ari to show or explain the picture, with time to respond.|paraphrase,evidence,connect
A student claims the animal was hidden behind the log. The group understands the claim. What move helps them test it?|evidence|Ask which words or picture details point to the log.|invite,paraphrase,norm
Tari notices that a later page shows the tracks Omar mentioned leading out of the garden. What move advances the idea?|connect|Link the new observation about the tracks to Omar’s earlier contribution.|invite,norm,paraphrase
The group starts giving answers simultaneously and cannot retain a record of the options. What will help before trying again?|norm|Agree on turn-taking and give a recorder responsibility for capturing each option.|invite,paraphrase,evidence
A listener says, ‘You think both flowers need the same space. Is that what you meant?’ What move is this?|paraphrase|The listener restates the speaker’s meaning and checks it with them.|invite,evidence,connect
A facilitator asks, ‘Which action on this page shows the child became more confident?’ What is the facilitator asking students to do?|evidence|The question requires a detail connected to a claim about the character.|invite,connect,norm
A student says, ‘Mina’s drawing gives a reason the lid moved. It also shows why the liquid stayed in the cup.’ Which move does this show?|connect|The student uses Mina’s contribution and adds a new relationship to it.|invite,paraphrase,norm
A listener waits for an AAC response and gives a student space to select an answer. Which discussion responsibility does this support?|invite|Wait time and an accessible mode create an opportunity for a contribution.|evidence,connect,norm
A group needs to decide together whether voting or consensus will be used after discussing three choices. What move fits?|norm|Choosing a decision rule in advance gives everyone the same expectations.|paraphrase,evidence,invite
A speaker describes the change as ‘the tubes swapped.’ What response helps confirm which tubes they mean before testing the claim?|paraphrase|Repeat the interpretation with the specific tubes named and ask if that was intended.|invite,connect,norm
Two speakers offer opposing explanations of where the bird went. What move helps compare their claims using the excerpt?|evidence|Ask each to cite an exact detail and explain how it supports their interpretation.|invite,paraphrase,norm
A partner says, ‘Your count shows fewer seeds in shade. My tally shows they also sprouted later.’ Which move is the response using?|connect|The response links a second observation to the first and adds timing evidence.|invite,paraphrase,norm
A teacher asks the group to hear from a child who rehearsed with a partner and has yet to contribute. Which action is this?|invite|The teacher broadens participation after providing time for rehearsal.|paraphrase,evidence,connect
Students need a consistent way to remember questions they will investigate after the discussion. What helps?|norm|Agree that a recorder will capture unresolved questions before the group moves on.|invite,paraphrase,evidence
  `),
  cases:praxis5025Questions(`
A child says a story character is generous because she is wearing green. How should a discussion partner respond?|The color is present, but the claim needs a detail that shows generosity. Ask for a relevant action and its effect.|Which action shows her giving something or helping someone?|Can you say green a little more clearly for us?~The word was understandable. The relevance of the evidence is the issue.|Should we take a vote on her favorite color?~Voting about color does not test a claim about generosity.|Could we move to the next character in the story?~Moving on would leave the current claim unsupported.
Two speakers disagree about why a puddle disappeared. What response most clearly shows active listening before disagreeing?|A fair paraphrase confirms the other view before the listener offers a different explanation.|You think the soil absorbed it. Is that what you mean?|Everybody already knows water disappears in the sun.~This asserts a conclusion without checking the speaker’s idea.|Let me finish my answer before you explain yours.~This manages turns without showing understanding of the speaker.|We should ask someone to record a vote.~A vote would leave both explanations unchecked.
A group studies two build designs. One child says, ‘Nia’s bridge held six blocks. Mine held six longer because I widened the base.’ What did the child do?|The child connects Nia’s test to their own and adds an observation that can prompt a fair comparison.|Build on a peer’s observation with a comparison|Repeat Nia’s claim without introducing another detail~Duration and the wider base are new details.|Ask Nia to define a word she used~The response asks no clarification question.|Change the group’s procedure for deciding who speaks~The response contributes reasoning within the discussion.
  `)
});

const praxis5025Presenting = {
  sequence:["Organize the message around a clear sequence","Help listeners follow with an opening, a logical order, and a brief ending connected to the point."],
  define:["Define or demonstrate the unfamiliar term","Explain the term in words the audience knows and, when useful, pair it with a clear example or visual."],
  access:["Make essential information available in another mode","Describe what the audience needs to know from visuals and provide alternatives to essential spoken or visual information."],
  voice:["Adjust pace, projection, or phrasing","Rehearse the delivery to give listeners enough time to process the message and hear its meaningful parts."],
  register:["Match register and detail to the audience","Adapt formality, vocabulary choice, and the amount of detail to who will hear the message and why."]
};
add5025Lesson("oral-presentations",{
  target:"Plan and deliver oral presentations that listeners can follow. Adapt purpose, evidence, visual support, and register to the setting.",
  sections:[
    ["Start With One Message","A report explains observations, a demonstration teaches steps, a persuasive presentation seeks a decision, and a story recounts an experience. Identify what listeners should know or do afterward and select a few details that serve that goal."],
    ["Make the Order Audible","Listeners cannot scan backward as easily as readers. Signal the topic, mark steps or changes with brief transitions, and end by returning to the point. During rehearsal have a listener repeat the sequence. Repair the place where they get lost."],
    ["Use Voice and Accessible Supports","Pause after an important term or number. Group words into meaningful phrases and use a conversational pace listeners can follow. Name what a visual shows and explain its meaning rather than pointing at a color alone. Provide captions or transcripts when sharing recordings and make chart labels clear."],
    ["Adapt Register With Respect","Register is a way speakers adjust language to match the situation. A child may use casual language with friends and choose more precise or formal wording for a public request. Teach this as a useful choice while valuing the child’s language varieties. Replace unexplained jargon when the audience is unfamiliar with the topic."]
  ],
  workedText:["Report to Garden Helpers",["Original: ‘So it kind of goes super high. Look at this one over here. Then we need to water it.’","Revised: ‘This graph shows stem height in centimeters. The largest increase was from Monday to Tuesday, from four to seven centimeters. Check the soil before choosing whether to water.’"]],
  worked:"The new version names the variable and gives values listeners can use without seeing the graph. It gives a practical next step without claiming the graph explains why growth changed. The language suits a group learning what to observe.",
  contrast:"A child memorizes every sentence but has difficulty recovering after forgetting a word. Practice using a cue card with three purpose-driven prompts. Ask the child to restart from the point after a pause. This makes it possible to speak coherently without reproducing each sentence.",
  taskText:["Two Listeners for One Demonstration",["Audience A: kindergarten students trying a new art station.","Audience B: colleagues assessing how the activity teaches shape composition."]],
  task:"Plan how you would open the demonstration for each audience. Keep the same task and explain one change in wording or detail.",
  solution:"For children, show two triangles and say, ‘Put the long sides together. What larger shape can you make?’ For colleagues, name the intended observation, such as the child’s ability to join two congruent right triangles along a shared edge and identify the result. Both versions use the same materials and task, with detail suited to what the audience needs.",
  lab:{title:"Choose a Presentation Repair",label:"What a listener reports",type:"cards",choices:[
    ["I could not tell what you did first","Reorder the opening and mark each action before explaining why it matters.",[["Repair","Order and transitions"],["Check","Can a listener repeat the first two actions?"]]],
    ["I cannot see what that color refers to","Name the line or category, read the values, and state why they matter.",[["Repair","Accessible description"],["Check","Can a listener state the comparison without the image?"]]],
    ["I did not understand the new word","Define it, show an example, and ask the listener to use it in their own account.",[["Repair","Vocabulary support"],["Check","Can a listener explain the word?"]]]
  ]},
  resources:[["https://www.w3.org/WAI/media/av/","Making Audio and Video Media Accessible","World Wide Web Consortium","Compare captions with a description of information conveyed only visually."]],
  questions:praxis5025Classify(praxis5025Presenting,`
A demonstration explains where finished books go before explaining how to check them in. What is the first improvement?|sequence|Match presentation order to what a listener will have to do.|access,voice,register
A speaker introduces evaporation to children for the first time. What best makes the concept understandable?|define|Explain water changing from liquid to vapor and use a familiar example such as a drying puddle.|sequence,voice,access
The presenter says a graph proves a point by gesturing at the green line. What adjustment gives the audience access to the actual evidence?|access|Name the variable, identify the group, and tell listeners the relevant values aloud.|voice,sequence,register
Children miss every measurement because the speaker reads four values quickly with no pause. Which adjustment directly reduces that difficulty?|voice|Pause between groups of values and emphasize the unit so listeners can process each measurement.|define,access,register
A child is preparing to speak to the school board after rehearsing the message with close friends. What is the best language goal?|register|Keep the meaning and choose a level of formality and specificity that fits a public audience.|sequence,access,define
An oral biography starts in the middle of three unmarked time periods and the listener loses the thread. What change helps?|sequence|Signal the setting at the beginning and mark the time shifts as the account proceeds.|voice,access,register
A slide lists a number code as the only way to identify a bus route. Some audience members cannot read the screen. Which adjustment fits?|access|Read the route number and describe the destination so the essential information is available without seeing the slide.|voice,define,register
A speaker tells families to check the ‘proximal end’ of a model. What is the most specific repair?|define|Name what proximal means in this model and point out the end using a familiar reference.|sequence,voice,access
A recording uses the same stress on every word, so students cannot hear the distinction between two contrasting ideas. What should the presenter rehearse?|voice|Phrase the contrasts and stress the terms carrying the essential difference.|register,sequence,define
Students will describe the same drawing to a younger class and to their art teacher. What should change deliberately across the two talks?|register|Adjust vocabulary and the level of detail each audience needs without changing the underlying observation.|voice,access,sequence
A speaker answers a question by giving three most important findings, but never says which one applies to the problem. What repair helps?|sequence|Lead with the finding that answers the question and group supporting details beneath it.|access,voice,define
A recorded tour shows something on screen during a silent interval that the printed narration never mentions. What should be added?|access|Add a description of the visual feature if it carries information the listener needs.|define,voice,register
A speaker expects ‘scale’ to mean the same thing to children who know weighing scales and are seeing a map. What should the speaker do?|define|Explain map scale as the relationship of map distance to real distance and use a quick example.|access,sequence,voice
A speaker drops the volume on the last phrase so the requested action cannot be heard in the back. What is the direct repair?|voice|Practice directing the message to listeners at the back and sustaining volume through the final phrase.|sequence,register,define
The same presentation is given in a science meeting and a first-grade class, but both use specialist vocabulary throughout. Which broad revision addresses the mismatch?|register|Adapt the overall language and detail to the people who will hear each presentation.|sequence,voice,access
  `),
  cases:praxis5025Questions(`
The presenter says, ‘Look at the longer blue bar.’ Which sentence preserves the important evidence for listeners who cannot see it?|Identify both categories and report the values explicitly. A listener can then judge the comparison.|The morning group collected 12 cans and the afternoon group collected 8.|The blue bar is on the left and its end is near the top.~Position and color still require a mental image without giving the values.|The graph clearly shows a difference, so you can look later.~This leaves the actual comparison unavailable during the presentation.|The title of this graph is Our Collection.~The title does not communicate the measured difference.
A student is preparing a demonstration of paper folding. Which sequence should open the demonstration?|The listener needs the task and needed items before each action is performed in order.|Name the goal, show the materials, then model the first fold.|Show the last fold, explain the goal, then name the materials.~Listeners would see a later action before knowing what to use or do first.|Describe the materials, present the cleanup step, then explain the goal.~Cleanup is premature before the task is understood.|Begin folding repeatedly, then give the steps once it is done.~Learners may miss essential actions before knowing what to watch.
A child wants to request safer crosswalk access at a public meeting. Which opening fits the audience and goal?|Name the concern and the specific action in language a decision-maker can respond to.|We are asking the town to review the crossing beside our school entrance.|That corner is a mess, so somebody should get on it.~The concern is recognizable, but the requested change and place are unclear.|Crosswalk design relates to pedestrian infrastructure and municipal goals.~This sounds formal but fails to state the request.|First I crossed the road. Then I turned and got to the building.~This narrates an event without identifying the issue or desired decision.
  `)
});

const praxis5025SentenceTypes = {
  declarative:["Declarative statement","A statement tells or explains. Identify its job in the context, then check its word order and punctuation."],
  interrogative:["Interrogative question","A question asks for information or confirmation. In print it typically ends with a question mark."],
  imperative:["Imperative direction","A direction or request often begins with a verb and leaves its understood subject, you, unstated."],
  exclamatory:["Exclamatory reaction","An exclamation expresses strong feeling. An exclamation point alone can also emphasize a command, so look at the sentence’s job."],
  agreement:["Subject–verb agreement","Find the grammatical subject. Intervening words do not determine whether the verb is singular or plural."],
  punctuation:["Punctuation or capitalization","Look for sentence boundaries, capitals, apostrophes, or punctuation that clarifies how words or clauses work together."],
  register:["Register and language variety","A speaker can add a way to express the same idea for a particular audience. Home language varieties have patterns and serve valuable purposes."]
};
add5025Lesson("sentences-and-conventions",{
  target:"Distinguish sentence purposes, choose punctuation and grammar that support meaning, and adapt spoken or written language for an audience.",
  sections:[
    ["Find the Job of the Sentence","A declarative sentence makes a statement. An interrogative sentence asks a question. An imperative directs or requests an action and often has an understood subject, you. An exclamatory sentence expresses a strong reaction. Punctuation offers evidence, but a forceful command can end with an exclamation point while still directing an action."],
    ["Find the Subject and Verb","A complete independent clause normally expresses a complete thought with a subject and a verb. The sentence ‘Close the lid’ has an understood subject. In ‘The stack of cards is ready,’ stack is the subject and is the verb. The plural noun cards inside the phrase of cards does not control the verb."],
    ["Use Mechanics to Clarify Meaning","Capitalize the start of a complete sentence and proper names. Use end punctuation to help readers identify the sentence’s function. A contraction uses an apostrophe where letters are omitted. A possessive marks ownership. When two independent clauses are joined with a coordinating conjunction, a comma can show where the first clause ends and the next begins."],
    ["Teach Language Choices by Context","Written instructions, dialogue, and oral storytelling can use different grammar and vocabulary choices for legitimate purposes. Show a child how language expectations differ by setting. Practice an additional register for a particular audience while respecting the student’s home language and dialect."]
  ],
  workedText:["Three Lines at the Supply Table",["‘The box of markers is under the shelf.’","‘Put the marker caps back on!’","‘Will the class use the markers again?’"]],
  worked:"In the first line, box controls is, so plural markers does not change the verb. The second line directs action and has an understood subject you. The exclamation point gives it urgency. The third line asks a question and uses a question mark.",
  contrast:"A child sees an exclamation point and assumes every sentence ending with it is exclamatory. Compare ‘Check the gate!’ with ‘What a big gate!’ Point to what the first asks a reader to do and what the second expresses. Then sort a new pair by function before looking at its end marks.",
  taskText:["A Label for Family Visitors",["‘mr. Blake’s bins sits here. put your form in the blue one. Did you find your child’s folder?’"]],
  task:"Correct the conventions and identify the job of each sentence.",
  solution:"Write ‘Mr. Blake’s bins sit here. Put your form in the blue one. Did you find your child’s folder?’ The first line states, the second directs with an understood you, and the third asks. Bins is plural, so it takes sit. The apostrophes correctly mark possession in Blake’s and child’s.",
  lab:{title:"Find What Makes the Sentence Work",label:"Example to inspect",type:"cards",choices:[
    ["‘The shelf of boxes is full.’","Shelf is the subject. The phrase of boxes does not control agreement.",[["Subject","The shelf"],["Verb","is"]]],
    ["‘Set the box down!’","It tells you to do something. The exclamation point signals emphasis.",[["Function","Imperative"],["Understood subject","You"]]],
    ["‘How tall that shelf is!’","The sentence expresses a reaction to the height of the shelf.",[["Function","Exclamation"],["Signal","How tall…!"]]]
  ]},
  resources:[["https://owl.purdue.edu/owl/general_writing/grammar/subject_verb_agreement.html","Subject–Verb Agreement","Purdue Online Writing Lab","Underline the subject in a sample sentence before choosing a verb."]],
  questions:praxis5025Classify(praxis5025SentenceTypes,`
What is ‘Set the wet brush on the tray’ mainly doing?|imperative|It directs a listener to put the brush somewhere. The understood subject is you.|declarative,interrogative,exclamatory
What is ‘Where did the class put its brushes?’ mainly doing?|interrogative|It asks for information about where the materials were put.|declarative,imperative,exclamatory
What is ‘The paint dries quickly on this paper’ mainly doing?|declarative|It states information about a property of the paint on that paper.|interrogative,imperative,exclamatory
What is ‘How brightly those stars shine!’ mainly doing?|exclamatory|The sentence expresses wonder about the stars rather than requesting information or a task.|declarative,interrogative,imperative
A student writes ‘The row of seats are close to the door.’ What should they check first?|agreement|Row is the singular subject. Change are to is.|punctuation,register,interrogative
The phrase ‘the girls pencils’ is intended to show that several girls own the pencils. What should the writer edit?|punctuation|Use a plural possessive apostrophe after girls, giving the girls’ pencils.|agreement,register,imperative
A student’s dialogue uses a home expression unfamiliar to readers. The student wants a more formal letter to carry the same meaning. What is the instructional focus?|register|Offer another way to express the same meaning for the formal context without treating the child’s home expression as deficient.|agreement,punctuation,declarative
What is ‘Take a step back!’ mainly doing when a teacher says it to redirect the group?|imperative|A verb leads the direction, and you is understood. The exclamation mark adds urgency.|declarative,interrogative,exclamatory
Someone asks, ‘Can we open the container now?’ while waiting for a yes or no. What is its job?|interrogative|In this setting the sentence requests confirmation.|declarative,imperative,exclamatory
A lab report says, ‘The magnets beside the ruler attracts some clips.’ Which issue should be addressed?|agreement|Magnets is the subject. The plural verb is attract. Ruler is in an intervening phrase.|punctuation,register,exclamatory
The sentence ‘its time for lunch’ means ‘it is time for lunch.’ Which convention needs attention?|punctuation|Use It’s with a capital and an apostrophe for the missing letter in is.|agreement,register,declarative
A student says, ‘How quickly the tower fell!’ Which label best fits its primary purpose?|exclamatory|The sentence directly expresses surprise about how quickly the tower fell.|imperative,interrogative,declarative
What is ‘The train leaves at nine’ mainly doing?|declarative|It provides a fact about the departure time.|imperative,interrogative,exclamatory
A writer wants ‘Hello, members of the council’ in place of a casual group greeting. What is the focus of the change?|register|The greeting is tailored to a formal audience while keeping the opening function.|agreement,punctuation,interrogative
The first draft has ‘mary went to Cedar Park.’ What should the writer check in the first word?|punctuation|Mary is a proper name and begins a sentence. Capitalize it.|agreement,register,exclamatory
  `),
  cases:praxis5025Questions(`
Which sentence uses an apostrophe to mark letters omitted from a word?|Didn’t joins did and not with an apostrophe in place of the o.|Kai didn’t finish the picture.|Kai’s picture is on the wall.~Kai’s marks that the picture belongs to Kai.|The students’ designs sit on the table.~Students’ marks ownership by several students.|A dog’s collar hung on the hook.~Dog’s marks that the collar belongs to a dog.
What revision corrects the error in ‘The packet of forms are by the entrance’?|Packet is the singular head of the subject. The prepositional phrase of forms does not make the subject plural.|The packet of forms is by the entrance.|The packet of form are by the entrance.~Changing the nearby noun does not fix the subject–verb relationship.|The packet from the entrance are by the forms.~The subject still does not agree with the unchanged verb.|A packet of forms are by the entrance.~The changed article does not make packet plural.
‘Pass the blue folder!’ appears on a card during a sorting game. What kind of sentence is it by purpose?|The sentence directs a person to act. The subject you is understood.|Imperative because it gives a direction|Interrogative because it seeks new information~It does not ask the reader for any facts.|Declarative because it gives a fact about the folder~It tells someone what to do with the folder.|Exclamatory because it primarily expresses surprise~The exclamation point emphasizes a command here.
  `)
});

const praxis5025MeaningClues = {
  definition:["Definition or restatement in context","Nearby words directly explain the unfamiliar term. Look for a restatement or definition rather than relying on one unrelated word."],
  contrast:["Contrast or comparison in context","Words such as unlike, but, or whereas signal how the unknown concept relates to a familiar one."],
  syntax:["Grammar and position in the sentence","The position and grammatical role show whether the word names a thing, action, or description and narrow what meaning fits."],
  image:["A labeled visual or visible action","Use a feature you can point to in the image or demonstration. Check that it supports the meaning in the sentence."],
  parts:["Meaningful word parts","Identify prefixes, bases, and suffixes with stable meanings. Combine them and verify the result in context."]
};
add5025Lesson("word-meaning-clues",{
  target:"Use context, syntax, illustrations, and meaningful word parts to propose a meaning and test it against the sentence.",
  sections:[
    ["Start With What the Text Tells You","Context is the language and surrounding information that helps a reader interpret a word. A definition may appear after a dash or in a restatement. An example shows an instance of a general term. Contrast words tell how two cases differ. If surrounding clues are weak, use a glossary or dictionary and choose the sense that fits."],
    ["Use Syntax to Narrow the Possibilities","Syntax is the arrangement of words and phrases. ‘They plim the soil with a rake’ puts plim where a verb belongs. This narrows the guess to an action without establishing its exact meaning. A nearby detail can tell how the soil looked afterward and suggest the precise action."],
    ["Check the Picture or Word Parts","An illustration can clarify an unfamiliar object or action, particularly when its label links to the prose. A meaningful prefix or suffix may change the base word’s meaning. In refill, re- means again. In washable, -able signals that something can be washed. Check the resulting meaning against the sentence."],
    ["Distinguish Meaning From Decoding","Sound out the printed word with spelling patterns first when word reading is the goal. Then use meaning clues to check or interpret what was read. A picture of a pony alongside the printed word horse may support understanding of the story, but it cannot establish the identity of the printed word."]
  ],
  workedText:["A Bridge With a Barrier",["‘The workers rebuilt the gate after the storm. The barrier, a fence that keeps people away from the river, was broken.’","An illustration labels the old fence ‘barrier’ and shows the footpath stopping before the river."]],
  worked:"Rebuilt has a prefix and a base meaning built again. Barrier is explained by the phrase a fence that keeps people away. The illustration confirms the fence’s purpose. Each clue has a different job. Substitute the proposed meaning and reread to see whether the sentence still makes sense.",
  contrast:"A child replaces the word cart with wagon because a picture resembles a wagon. Ask what letters spell the word, read the word, and then use the picture to explain what the cart is used for.",
  taskText:["A Reading of a Weather Log",["‘The cloth was nearly dry, but the towel remained saturated. The towel dripped when Eli lifted it.’"]],
  task:"Propose the meaning of saturated. Identify two clues and one way to verify your meaning.",
  solution:"Saturated means soaked or filled with water here. The contrast after but distinguishes it from nearly dry. The dripping detail supplies another clue. Try soaked in the original sentence and verify the sense of the word in a glossary or dictionary.",
  lab:{title:"Choose the Clue and Check It",label:"Clue in the text",type:"cards",choices:[
    ["‘A burrow, a tunnel underground, was visible.’","The phrase between commas gives a restatement. Substitute tunnel underground and reread.",[["Clue","Definition"],["Meaning","A tunnel underground"]]],
    ["‘Unlike the rigid board, the strip was flexible.’","The contrast points to an opposite property. A strip that bends easily fits the sentence.",[["Clue","Contrast"],["Meaning","Able to bend"]]],
    ["‘After we unpacked, we repacked the bags.’","Re- and pack mean pack again. The sequence supports that reading.",[["Clue","Word parts"],["Meaning","Packed again"]]]
  ]},
  resources:[["https://www.readingrockets.org/classroom/classroom-strategies/semantic-feature-analysis","Semantic Feature Analysis","Reading Rockets (WETA)","Compare examples so a learner can explain which clues establish a word’s meaning."]],
  questions:praxis5025Classify(praxis5025MeaningClues,`
‘An alcove, a small space set into the wall, held the shelves.’ Which clue confirms the meaning of alcove?|definition|The phrase between commas directly names what an alcove is.|contrast,syntax,parts
‘Unlike the brittle twig, the flexible vine bent without breaking.’ Which clue shows that flexible differs from brittle?|contrast|Unlike sets up the difference and bent without breaking gives the useful property.|definition,image,parts
‘We dax the clay before we roll it.’ What clue shows dax is an action even if we cannot infer the exact action yet?|syntax|Dax stands after the subject we and takes the clay as an object, a position typical of a verb.|image,definition,parts
A picture labels part of an apple ‘stem’ with an arrow pointing above the fruit. What clue locates the stem?|image|The label and arrow show exactly which structure the text names.|contrast,parts,definition
A child reads recheck after hearing ‘We checked the list yesterday.’ Which clue helps the child explain recheck?|parts|Re- plus check means check again. The earlier check confirms the repeated action.|syntax,contrast,image
‘A reservoir is a place where water is collected and stored.’ Which clue teaches the meaning?|definition|The words after is identify the category and its function.|contrast,syntax,image
‘The first path was level, whereas the second path was steep.’ Which clue makes the comparison explicit?|contrast|Whereas signals a contrast, and level gives an anchor for steep.|definition,parts,image
‘The glarp opened when the bell rang.’ Which clue shows glarp most likely names something that can open?|syntax|The article the and the verb opened put glarp in a noun position.|definition,parts,contrast
A drawing shows arrows tracing windward air up a slope and labels the side facing the wind. Which clue helps locate the windward side here?|image|The direction of the arrows and label identify the side meeting the wind.|syntax,definition,contrast
‘The new tray is reusable, so return it after washing.’ Which evidence reveals why reusable means it can be used again?|parts|Re- means again, use is the base, and -able means capable of being.|contrast,syntax,image
‘An instrument’s tempo, or speed, may increase toward the end.’ What type of clue tells the word meaning directly?|definition|The phrase or speed restates the meaning of tempo here.|parts,syntax,contrast
‘The cordial reply was friendly, but the curt reply ended the discussion.’ What clue suggests what curt means relative to cordial?|contrast|But makes the difference significant. The ending helps show the curt reply was brief or abrupt.|definition,syntax,parts
‘Those very blick surfaces reflected the light.’ What clue suggests blick describes a feature of the surfaces?|syntax|Its placement between very and surfaces suggests an adjective.|definition,image,parts
A diagram uses arrows and labels to show that the bright section is the wick rather than the flame. Which clue distinguishes them?|image|The arrowheads identify the separate parts and prevent confusion about the nearby words.|contrast,syntax,parts
‘Maya miscounted the tiles and needed to count them again.’ Which evidence most directly suggests that the first count was wrong?|parts|Mis- means wrongly, which changes count to count incorrectly.|syntax,image,contrast
  `),
  cases:praxis5025Questions(`
‘The lid was translucent. Light passed through it, but we could not see a sharp picture through it.’ What does translucent mean here?|The explanation identifies partial transmission without a clear image. It differs from both opaque and clear.|Lets light through without a clear image|Blocks light from passing through at all~The first clue explicitly says light passes through.|Lets a sharp image show through clearly~The second clue explicitly says the image is not sharp.|Makes light by acting as its own source~The passage describes transmission rather than production.
Which use of the picture best supports meaning after a child reads the printed word ‘spout’?|A picture can help the reader connect the decoded word to a visible structure and its function.|Trace the labeled part through which the water pours.|Replace spout with handle because both are pictured.~The parts serve different functions. Decode the printed word before using the visual.|Ask the student to read the picture instead of the caption.~This gives no basis for identifying the printed word.|Use the color of the entire container to infer the verb.~Color does not identify the part named by the noun.
‘After the signs were removed, the path was unmarked.’ Which explanation combines meaning and sentence evidence?|Un- means not. The base marked concerns a sign or indication. Removal gives a context clue confirming the meaning.|Unmarked means without signs showing the route.|Unmarked means the signs are being counted again.~Re- can mark repetition. Un- signals absence or reversal here.|Unmarked means the path has very bright signs.~The sentence describes signs being removed.|Unmarked means the path is too narrow to walk.~Path width is neither part of the word nor explained by the sentence.
  `)
});

const praxis5025Figurative = {
  simile:["Simile","A simile directly compares unlike things using a word such as like or as. Say which property is shared."],
  metaphor:["Metaphor","A metaphor describes one thing as though it were another. Interpret the shared feature rather than taking the words literally."],
  person:["Personification","Personification gives a human action, emotion, or awareness to something nonhuman. Explain the impression it creates."],
  idiom:["Idiom","An idiom has a conventional meaning beyond its literal words. Confirm that meaning in the situation."],
  tone:["Tone through word choice","Tone is the writer’s or speaker’s attitude. Cite words that convey the attitude and compare them with alternatives."]
};
add5025Lesson("figurative-language-and-tone",{
  target:"Interpret comparisons, idioms, and shades of meaning. Explain how words suggest an attitude or affect the reader’s understanding.",
  sections:[
    ["Read for Meaning First","The literal meaning describes what the words ordinarily say. Figurative language asks a reader to make a comparison or recognize an expression. ‘The class is a beehive’ can suggest many people moving and working, without identifying any insects. Replace the phrase with its probable meaning and see whether the passage still makes sense."],
    ["Name the Comparison and Its Effect","A simile uses a comparison word such as like or as. A metaphor identifies something with another thing. Personification gives human behavior or feelings to a nonhuman subject. These categories can overlap conceptually. Give the most specific description the wording supports."],
    ["Interpret Idioms and Word Choice","‘Keep an eye on the tray’ means watch it. The meaning is conventional and does not follow literally from each word. Near synonyms can differ in intensity or associations. Pleased suggests a milder reaction than thrilled. Persistent can admire effort, while stubborn can criticize much the same behavior."],
    ["Distinguish Tone From Mood","Tone concerns the attitude conveyed by the writer or speaker. Mood is the emotional atmosphere a passage creates for readers. An author might describe a scene with an amused tone while the children in the story feel worried. Cite the exact word or comparison that justifies your interpretation."]
  ],
  workedText:["Two Descriptions of One Door",["‘The old door complained as Jo pushed it.’","‘The dependable old door gave its familiar squeak as Jo pushed it.’"]],
  worked:"Complained gives the door a human action. The sound is a creak, and the phrase makes the wood seem reluctant or comic. Dependable and familiar create a fond attitude in the second line. Both could describe the same sound, so the difference comes from how the narrator presents it.",
  contrast:"A child calls every sentence with like a simile. Compare ‘Nia likes rain’ with ‘The rain tapped like fingers.’ The first shows a preference. The second compares the sound of rain and tapping fingers. Ask the child to identify both things and the shared feature.",
  taskText:["A Classroom After Recess",["‘The benches were islands in a sea of backpacks.’","‘Before sitting, I had to pick my way through a ridiculous heap of bags.’"]],
  task:"Explain the comparison in the first line, then infer the attitude in the second and cite a word.",
  solution:"The metaphor compares benches surrounded by backpacks to islands surrounded by water, suggesting the bags cover much of the floor. Ridiculous conveys annoyance or criticism at the clutter. The lines describe a similar room through different choices.",
  lab:{title:"Interpret the Words in Context",label:"Line to explain",type:"cards",choices:[
    ["‘The paper shook like a leaf.’","Compare the quick motion of paper with a leaf moving in air.",[["Device","Simile"],["Shared feature","Fluttering movement"]]],
    ["‘The old hinge protested.’","The hinge made a resistant sound. The writer gives it a human reaction.",[["Device","Personification"],["Effect","The door seems unwilling to move"]]],
    ["‘The job was a piece of cake.’","The context is about an easy task, and piece of cake has that established figurative meaning.",[["Device","Idiom"],["Meaning","Easy"]]]
  ]},
  resources:[
    ["https://www.poetryfoundation.org/education/glossary/Simile","Simile","Poetry Foundation","Identify both things in a comparison and name the feature they share."],
    ["https://www.poetryfoundation.org/education/glossary/metaphor","Metaphor","Poetry Foundation","Write a comparison using a metaphor and explain what a reader should infer from it."],
    ["https://www.poetryfoundation.org/education/glossary/Personification","Personification","Poetry Foundation","Choose an example and identify the human behavior assigned to a nonhuman subject."]
  ],
  questions:praxis5025Classify(praxis5025Figurative,`
‘His footsteps were as light as falling snow.’ Which device compares one quality of the footsteps?|simile|As compares faint, gentle footsteps with the quiet arrival of snow.|metaphor,person,idiom
‘The hallway was a river of children.’ Which device represents the movement?|metaphor|It describes the crowd as a flowing river without like or as.|simile,person,idiom
‘The empty mailbox waited impatiently.’ Which device gives the mailbox a feeling?|person|Waiting impatiently gives a nonhuman object a human attitude.|simile,idiom,tone
A student says, ‘I got cold feet right before the speech,’ while indoors in warm shoes. What should a reader recognize?|idiom|Got cold feet conventionally means became nervous or reluctant in a moment like this.|simile,metaphor,person
An editor changes ‘asked’ to ‘pestered’ to show the reporter’s attitude toward the questions. What is changing?|tone|Pestered suggests annoyance. Both words can describe the act of questioning.|idiom,person,simile
‘The pages spread like wings.’ Which device compares the shapes?|simile|Like connects the open pages with the spread of wings.|metaphor,person,idiom
‘The center table was an ocean of paper scraps.’ Which device emphasizes abundance?|metaphor|The table is described as an ocean to show how thoroughly paper covers it.|simile,person,idiom
‘The chair groaned under the stack of books.’ What is the most specific figurative device?|person|Groaned gives the chair a humanlike response to the weight and suggests a creak.|simile,idiom,tone
A child says, ‘Hold your horses’ to a peer who is starting early. What kind of expression fits the context?|idiom|The phrase conventionally asks for patience. The scene supplies no literal horses.|simile,person,tone
A narrator describes a runner as ‘determined’ instead of ‘obstinate.’ What changes most directly?|tone|Determined generally admires steady effort, while obstinate carries criticism.|simile,metaphor,idiom
‘The water was smooth as glass.’ Which device develops the description?|simile|As compares water with the even appearance of glass.|metaphor,person,idiom
‘The library is a treasure chest of ideas.’ Which device suggests the value of what readers can find?|metaphor|The library is directly described as a chest whose discoveries are ideas.|simile,person,idiom
‘The sun peeked over the hill to look at us.’ What is the strongest clue to the device?|person|Looking with intention gives the sun human awareness and action.|simile,idiom,tone
After her team shared the plan, a student says, ‘Now we’re on the same page.’ How is the phrase functioning?|idiom|The phrase signals shared understanding without referring to a specific printed page.|person,simile,tone
‘The flimsy excuse fell apart under a single question.’ Which clue most directly conveys the writer’s skeptical attitude?|tone|Flimsy evaluates the excuse as weak. That judgment is evidence of a skeptical tone.|simile,idiom,person
  `),
  cases:praxis5025Questions(`
‘The wind tugged at their sleeves like a playful puppy.’ What does the comparison help the reader imagine?|The line explicitly compares repeated pulls to the motions of a playing puppy.|Quick pulls that seem playful rather than steady|A steady pressure that never changes direction~A puppy tugging suggests changes and repeated pulls.|A sound that frightens the people on the path~The comparison concerns movement, and playful suggests a different mood.|An actual animal holding each person’s sleeve~Like signals a comparison and does not establish that an animal is present.
A speaker says the classroom helpers are ‘resourceful’ instead of ‘sneaky.’ What difference matters?|Resourceful conveys approval of finding effective solutions. Sneaky can criticize concealment.|The change makes the speaker sound more approving.|The change describes exactly how quietly they moved.~Neither word directly measures sound.|The change makes the helpers’ actions literally invisible.~The words suggest attitudes or characteristics without such a claim.|The change tells which helper acted first.~The words do not establish chronology.
A child reads ‘Ana broke the ice with a joke’ and searches for a winter picture. What should the teacher explain?|In a social context, break the ice means help people feel more comfortable starting an interaction.|A familiar expression can have a meaning different from its words.|A simile always compares an object to a colder object.~The sentence supplies no explicit simile about temperature.|The scene relies on a picture to establish the literal tool.~The joke itself is the context clue. No breaking tool is indicated.|The word ice must name the sound the joke made.~The expression refers to easing social tension.
  `)
});

const praxis5025Vocabulary = {
  everyday:["Everyday vocabulary","Choose familiar language used widely in everyday situations."],
  academic:["General academic vocabulary","Use words such as compare, evidence, or explain across several school subjects."],
  domain:["Subject-specific vocabulary","Use a term with a specialized meaning within a particular field."],
  shift:["A specialized sense of a familiar word","Explain how a familiar word has a different meaning in this context or discipline."],
  usage:["Practice using the word meaningfully","Ask learners to apply the word in a new sentence, example, explanation, or comparison and listen for accurate use."]
};
add5025Lesson("vocabulary-and-register",{
  target:"Distinguish everyday, general academic, and subject-specific terms. Explain familiar words with specialized meanings and help learners use new vocabulary.",
  sections:[
    ["Separate Use From Difficulty","Everyday words are useful in common conversations. General academic words such as compare, infer, and evidence appear in many subjects. Subject-specific terms such as denominator or evaporation label specialized concepts. Which words need teaching depends on what students already know and what they need for a task."],
    ["Notice More Than One Meaning","In everyday talk, a table may be furniture. In mathematics, a table organizes data. Teaching the familiar meaning alone can confuse a learner. Show both meanings in short examples and ask which one makes sense with the other words, such as row and column."],
    ["Make Academic Language Actionable","If the direction says compare, show a simple way to name a similarity and a difference. If it says justify, model a claim and connect it to a relevant fact or example. A child who knows the concept may still need the language for explaining it."],
    ["Teach and Check Transfer","Offer a short explanation, an example and a nonexample, and a chance to use the word in more than one context. Receptive vocabulary means a learner understands the word. Expressive vocabulary means the learner can use it to communicate. Collect evidence of both when both matter."]
  ],
  workedText:["Compare in Two Subjects",["Mathematics: ‘Compare the two shapes and explain how their sides differ.’","Science: ‘Compare the two trays and explain how water moved in each.’"]],
  worked:"Compare names the same reasoning action in both subjects. To respond, choose a feature and describe both cases with it. The words sides and water fit different content, but the word compare transfers across the two tasks.",
  contrast:"A student can repeat that evidence means a clue but calls every detail in a story evidence. Ask what claim the detail is supposed to support. Contrast a detail that establishes how a character solved a problem with an unrelated detail about the character’s shoe color.",
  taskText:["Words in a Graph Lesson",["A teacher uses the words show, estimate, axis, and scale. Students know scale from using a balance but have not seen a graph scale."]],
  task:"Identify an everyday word, a general academic word, and a subject-specific term. Explain how to teach the new use of scale.",
  solution:"Show is familiar in everyday use. Estimate is used in mathematics and other subjects. Axis names a feature of a graph. Contrast a scale for weighing with the numbered intervals of the graph. Ask a student to use the graph scale to read a new value and explain how they found it.",
  lab:{title:"Choose Vocabulary Support",label:"Instructional need",type:"cards",choices:[
    ["Students hear ‘infer’ in reading and science","Model using observations and details to reach a conclusion. Practice explaining the link across both lessons.",[["Type","General academic"],["Check","What evidence led to that inference?"]]],
    ["Students encounter ‘denominator’ in a fraction model","Name it while pointing to the number that tells how many equal parts make one whole.",[["Type","Subject-specific"],["Check","How many equal parts make the whole in this model?"]]],
    ["Students picture furniture when the directions say ‘table’","Show a furniture example and a data example. Have students identify which one has labeled rows and columns.",[["Issue","Multiple meanings"],["Check","Use context to choose a meaning"]]]
  ]},
  resources:[["https://www.readingrockets.org/topics/vocabulary","Vocabulary","Reading Rockets (WETA)","Choose one explanation and one application task for a word used in two lessons."]],
  questions:praxis5025Classify(praxis5025Vocabulary,`
Which vocabulary type is represented by compare in mathematics, science, and reading?|academic|Compare is useful across subjects and asks learners to identify similarities and differences.|everyday,domain,shift
Which type best describes numerator when it names a position and meaning in a fraction?|domain|Numerator has a specialized mathematical meaning tied to the number of unit fractions being counted.|everyday,academic,shift
Which type best describes a familiar word such as shoes in a routine cleanup direction?|everyday|Shoes is ordinarily acquired through daily communication and needs no specialized school meaning in this example.|academic,domain,shift
A child sees ‘plot the points’ but thinks plot means the events in a story. What needs teaching?|shift|The same word can mean story events or placing data values on a graph, depending on context.|academic,everyday,usage
A learner can point to an example of a rigid object. How can a teacher find out whether the learner can use rigid expressively?|usage|Have the learner explain why a new example is rigid and listen for accurate use in the explanation.|everyday,academic,shift
The words describe and summarize appear in a science journal and a reading response. What type do they illustrate?|academic|They name activities writers carry out across several subject areas.|domain,everyday,shift
A book uses habitat to mean the place and conditions where an organism lives. Which kind of vocabulary is being taught?|domain|Habitat refers to a specialized science concept that connects organisms and surroundings.|everyday,academic,shift
Children understand the word open in ‘Open the book before sitting.’ What type does it represent here?|everyday|It has a familiar conversational meaning in that sentence.|academic,domain,shift
A student interprets ‘the face of the cube’ as something with eyes and a mouth. What is the issue?|shift|In geometry, face means a flat surface of a solid. The child applied another meaning of the same word.|academic,everyday,usage
A group can repeat a definition of flexible but calls a glass marble flexible. What teaching move provides evidence of understanding?|usage|Have children compare materials they can bend with ones they cannot and explain why each fits or fails.|shift,academic,everyday
Estimate is used to predict a population and to find an approximate cost. Which type fits these examples?|academic|The word names reasoning shared by measurement, history, planning, and other subjects.|domain,everyday,shift
A class learns crescendo as a gradual increase in loudness. Which type fits this lesson?|domain|Crescendo has a specialized meaning in music and performance.|academic,everyday,shift
A child hears ‘Meet me at the bank’ beside a river and thinks of money. What should be taught?|shift|Show that bank can refer to land along a river or an institution associated with money.|academic,domain,usage
A gardening teacher gives the familiar direction ‘Wash your hands before snack.’ Which kind of word is wash in this context?|everyday|It is commonly used in daily routines with its familiar meaning.|academic,domain,shift
A student explains inference by recalling the example from class but cannot use it on a new passage. Which support best checks transfer?|usage|Ask the student to draw and justify a new inference with an unfamiliar excerpt.|shift,everyday,domain
  `),
  cases:praxis5025Questions(`
Which prompt best teaches the general academic word justify in more than one setting?|Learners practice linking reasons or evidence to a claim in more than one subject, which develops transferable understanding.|Explain why a shape fits a class and why a story detail supports your inference.|Repeat justify three times, then copy its spelling into a notebook.~This practices recall and spelling without using the reasoning move.|Label the margins of a single reading passage with justify.~Labeling the passage does not show how to justify any idea.|Choose a term that appears only in one unit of science.~The requested word operates across disciplines.
A child recognizes evaporate in two teacher examples. Which response shows expressive knowledge?|Expressive knowledge is shown by independently using the word and connecting it accurately to a phenomenon.|Water can evaporate from this puddle and enter the air as vapor.|I can point to the right picture when the teacher says evaporate.~Pointing demonstrates recognition, which is receptive evidence.|I can repeat evaporate after the teacher says it.~Echoing the sound does not demonstrate independent meaningful use.|I saw two example pictures during the weather lesson.~Recalling exposure does not show productive use.
How can a teacher clarify ‘mass’ in ‘Measure the mass of the block’ for a child who knows mass as a large group?|Contrast the two uses and show how the scientific use operates in a measurement setting.|Compare an everyday example with measuring the amount of matter in the block.|Use the everyday meaning in both examples and skip the instrument.~This would preserve the ambiguity inside the science direction.|Replace mass with a longer technical synonym without an example.~Extra jargon does not establish the new meaning.|Ask the child to estimate how many objects fit in a room.~Counting groups does not teach the relevant measurement concept.
  `)
});

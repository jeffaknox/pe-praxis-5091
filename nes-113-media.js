"use strict";

const nes113CompetencyBridges = {
  "0001":"Start by separating spoken sound awareness from print. Tell whether a child hears the relevant sound, connects it with a spelling, or applies it when reading or spelling a new word. That distinction determines what to teach.",
  "0002":"Read a sample for accuracy, pace, phrasing, and meaning. Use additional evidence to separate the effect of word recognition, vocabulary, and sentence structure before selecting an instructional response.",
  "0003":"Ask what the text or graphic is designed to do. Read a story for character choices, a procedural text for actions, a persuasive text for claims and evidence, and a visual for details, design choices, and limitations.",
  "0004":"Start with the writer’s purpose and audience. Work from meaning and organization to conventions, then check that each use of evidence is accurate and attributed. Treat register as a choice that fits the task.",
  "0005":"Separate government branches from levels of government. Then trace what an economic decision gains, what it gives up, and how prices or rules can change the choices available.",
  "0006":"Build a sequence of eras, then look for mechanisms and perspectives. A timeline shows when events happened. Maps and documents help explain where they occurred, who experienced them, and why they mattered.",
  "0007":"Start with a geographic or historical question and choose a source that measures what you want to know. Verify units, location, audience, and scope before drawing a conclusion.",
};

const nes113Videos = {
  "0001.7":["Elkonin Boxes Demonstration","https://www.readingrockets.org/videos/classroom/elkonin-boxes-demonstration","Reading Rockets","Count the spoken sounds as each counter moves. Explain how the task changes if you add letters."],
  "0001.10":["Investigating Graphemes in Grade 1","https://www.readingrockets.org/videos/classroom/investigating-graphemes-grade-1","Reading Rockets","Find a sound with more than one possible spelling. Note how learners recognize which letters go together."],
  "0002.2":["Vocabulary Instruction","https://www.readingrockets.org/videos/meet-experts/vocabulary-instruction","Reading Rockets","Choose one word you could teach with a definition, an example, and a question requiring its use in a fresh situation."],
  "0002.8":["Repeated and Performance Reading","https://www.readingrockets.org/videos/classroom/improving-fluency-technology-repeated-and-performance-reading","Reading Rockets","Listen for grouping and expression. Decide what a fresh reading could show beyond the rehearsed performance."],
  "0002.12":["Think Alouds: Modeling Ways to Think About Text","https://www.readingrockets.org/videos/classroom/think-alouds-modeling-ways-think-about-text-virtual-tour","Reading Rockets","Name one place where the teacher shows confusion or a question, then identifies the strategy that addresses it."],
  "0004.4":["Instructional Strategies for Teaching Writing","https://ies.ed.gov/use-work/resource-library/resource/video/instructional-strategies-teaching-writing-elementary-students","Institute of Education Sciences","Find one action that develops the writer’s ideas. Describe how editing a convention would serve a different purpose."],
  "0004.11":["Run-ons and Comma Splices","https://www.khanacademy.org/v/run-ons-and-comma-splices-syntax-khan-academy","Khan Academy","Mark the independent clauses before watching the correction. Try one repair with a period and one that shows a relationship."],
  "0005.5":["Separation of Powers and Checks and Balances","https://www.khanacademy.org/humanities/us-government-and-civics/us-government-structure/separation-of-powers-and-checks-and-balances/a/separation-of-powers-and-checks-and-balances","Khan Academy","Choose a branch’s assigned function. Then identify one way another branch can limit an action by that branch."],
  "0005.9":["Scarcity and Opportunity Cost","https://www.youtube.com/watch?v=fSo777le8qo","Federal Reserve Bank of St. Louis","Name the scarce resource. Pause and identify the next-best alternative, then describe the benefit given up."],
  "0005.12":["Economic Lowdown: Demand","https://www.youtube.com/watch?v=LqOzRAVOV9o","Federal Reserve Bank of St. Louis","Separate a change caused by the price of the product from a change caused by an outside factor such as buyer preferences."],
  "0006.3":["Ancient Mesopotamia","https://www.khanacademy.org/humanities/ap-world-history/ap-world-history-beginnings/ap-world-history-beginnings/ap-ancient-mesopotamia/v/ancient-mesopotamia","Khan Academy","Locate the river systems and record one consequence for agriculture or settlement. Compare that link with another river civilization."],
  "0007.11":["Analyzing a Primary Source","https://www.loc.gov/item/2021689436/","Library of Congress","Record one thing you can see directly, one inference, and one question the exhibit alone cannot answer."],
};

function nes113Video(id) {
  const video = nes113Videos[id];
  if (!video) return "";
  const [title,url,publisher,prompt] = video;
  return `<aside class="panel subsection science-foundation-media" aria-label="Watch and Apply">
    <p>${resourceLink(url,html(title+" · "+publisher),publisher)}</p><p>${html(prompt)}</p>
  </aside>`;
}

function nes113AdFigure() {
  return `<figure class="panel subsection science-foundation-figure">
    <figcaption>How a Fictional Advertisement Directs Attention</figcaption>
    <img src="./nes-113-ad-evidence.jpg" width="1200" height="800" loading="lazy" decoding="async"
      alt="A bright yellow reusable bottle fills the foreground. Two gray bottles appear smaller behind it against a blue-gray studio backdrop.">
    <p>Original AI-generated practice image. The foreground placement, color contrast, and scale draw attention to the yellow bottle. An advertisement could use that emphasis without offering evidence about capacity, price, or performance.</p>
  </figure>`;
}

function nes113SoundFigure() {
  return nes890ReadingFigure("Three Sound Boxes for Fish",
    [["First","/f/ → f"],["Middle","/ĭ/ → i"],["Last","/sh/ → sh"]],
    "Count speech sounds before adding the spellings. The written word has four letters and three sound positions.");
}

function nes113FluencyFigure() {
  return nes890ReadingFigure("Equal Correct Rates, Different Needs",
    [["Reader A","110 attempted − 10 errors","100 WCPM · about 91% accuracy · repeated vowel errors"],
     ["Reader B","101 attempted − 1 error","100 WCPM · about 99% accuracy · stops after most words"]],
    "Both samples last one minute. Check the specific vowel errors for Reader A and model meaning-based phrasing for Reader B.");
}

function nes113BranchFigure() {
  return nes890ReadingFigure("Three Branches, Different Functions",
    [["Legislative","Congress passes the bill.","Congress can override a veto with the required two-thirds votes in each chamber."],
     ["Executive","The president signs or vetoes a bill.","Federal agencies administer enacted laws under their authority."],
     ["Judicial","Federal courts decide cases.","Courts may interpret a statute and consider a constitutional challenge in a case."]],
    "Branch describes the kind of work. Federal describes the level. A local council and Congress both perform legislative work at different levels.");
}

const nes113Visuals = {
  "0001.2":nes113SoundFigure,
  "0002.9":nes113FluencyFigure,
  "0003.12":nes113AdFigure,
  "0004.4":() => nes890ReadingFigure("Revision Changes the Message. Editing Polishes It.",
    [["Draft","Meet at the usual place tuesday."],["Revise","Meet at the library entrance at 4 p.m. tuesday."],["Edit","Meet at the library entrance at 4 p.m. Tuesday."]],
    "First supply missing information for the reader. Then fix the capitalization."),
  "0005.5":nes113BranchFigure,
  "0005.9":() => nes890ReadingFigure("A Budget Allows One Project",
    [["Scarce Resource","The town can fund one project."],["Choice","Improve the library."],["Opportunity Cost","Give up the benefits of the next-best project, the park."]],
    "The opportunity cost is the value of the best alternative forgone, not the sum of every rejected proposal."),
  "0006.1":() => praxis5004AtlasTimeline("us-eras"),
  "0006.3":() => praxis5004AtlasMap("ancient-mediterranean")+praxis5004AtlasMap("early-china"),
  "0006.5":() => praxis5004AtlasMap("atlantic-exchange"),
  "0006.6":() => praxis5004AtlasMap("colonial-regions"),
  "0006.7":() => praxis5004AtlasTimeline("founding"),
  "0006.8":() => praxis5004AtlasMap("expansion-locator"),
  "0006.9":() => praxis5004AtlasTimeline("reconstruction"),
  "0006.11":() => praxis5004AtlasTimeline("new-deal"),
  "0006.12":() => praxis5004AtlasTimeline("world-wars"),
  "0006.13":() => praxis5004AtlasTimeline("civil-rights"),
  "0006.15":() => praxis5004AtlasMap("great-migration"),
  "0007.3":() => praxis5004AtlasMap("world-regions"),
  "0007.5":() => nes890ReadingFigure("Equal Populations Can Have Different Densities",
    [["Town A","24,000 people ÷ 60 mi²","400 people per square mile."],
     ["Town B","24,000 people ÷ 120 mi²","200 people per square mile."]],
    "Town A has the same population in half the area, so its average density is twice Town B’s."),
  "0007.8":() => praxis5004AtlasMap("latitude-belts"),
};

function nes113TopicVisual(id) {
  return nes113Visuals[id]?.() ?? "";
}

const nes113Labs = {
  "0001.12": {
    title:"Decoding and Spelling Transfer Lab",
    summary:"Use a reading sample and a new dictation to see which parts of a spelling pattern transfer.",
    figure:() => nes890ReadingFigure("Build It, Read It, Spell Something New",
      [["Build","sip → ship","Replace s with sh. Keep the vowel and ending."],
       ["Read","The ship is at the dock.","Read the new sentence without previewing the picture."],
       ["Spell","shop","Hear the word first. Map each sound and read back what you wrote."]],
      "Check that a learner can use the pattern in both directions before introducing a harder pattern."),
    steps:[
      "Give a student cards for s, sh, i, and p. Ask the student to build sip, say its first sound, and then exchange the first card to read ship.",
      "Cover the cards. Ask the student to read the new sentence. If ship becomes sip, ask them to point to and say the first spelling and then blend the whole word.",
      "Remove the printed model. Say shop and ask the student to write it. If they read sh accurately but write sop, check whether they can orally isolate /sh/ before prompting the missing spelling.",
      "On a later day use a new sentence and a new dictated word. Record the exact response so that automatic reading and spelling retrieval can be considered separately."
    ],
    prompt:"A student reads a new sh word correctly, but spells a dictated sh word with s. What further check would distinguish hearing from spelling retrieval?",
    answer:"Ask for the first sound in the spoken word without showing any print. If the student says /sh/, the next teaching step is retrieving sh in an independent spelling task."
  },
  "0006.8": {
    title:"Territorial Maps and Competing Removal Accounts",
    summary:"Compare what a locator map, a federal message, and a Cherokee protest can establish.",
    figure:() => praxis5004AtlasMap("expansion-locator"),
    resources:true,
    steps:[
      "Find the Louisiana Purchase and a later territorial change. Identify the geographical claim conveyed by each label. Write down one question about actual control or consent that the labels cannot answer.",
      "Open the National Archives presentation of Andrew Jackson’s 1830 congressional message. Record one argument the president made for removal. Identify his office and audience before interpreting the argument.",
      "Open the Smithsonian presentation of Cherokee resistance and read the linked protest material. Record what the petitioners disputed and whose authority they challenged.",
      "Make three notes titled Map, Federal Message, and Cherokee Protest. Write one claim supported by each. Compare what the sources say about consent with what can actually be learned from the shaded map or locator dots."
    ],
    prompt:"Which evidence would best explain whether the agreement represented the Cherokee Nation's position?",
    answer:"Read the protest alongside the treaty and records of how it was negotiated. The petition records the objections of Cherokee leaders and signers, while the map cannot resolve questions about representation or consent."
  },
  "0007.11": {
    title:"Primary, Secondary, or Tertiary? A Source Analysis Lab",
    summary:"Classify each source twice by changing the research question.",
    figure:() => nes890ReadingFigure("Begin With the Question",
      [["Source A","Fictional 1908 editorial","The writer advocates expanded service and repeats a crash account from another publication."],
       ["Source B","Fictional 1975 history chapter","The author compares records of several towns and explains transit growth."],
       ["Source C","Fictional transit encyclopedia","An entry compiles names, starting dates, and brief definitions."]],
      "A source classification describes how information serves a particular inquiry."),
    resources:true,
    steps:[
      "Ask how the 1908 editor argued for expansion. Use Source A to identify attitude and audience. It is direct evidence of that editor's views.",
      "Ask what caused the crash. Source A now passes on a secondhand account. Identify a firsthand witness statement or contemporaneous investigation as a better source for the event itself.",
      "Ask why transit networks grew regionally. Source B provides a later, secondary analysis. Source C is a starting point for names and dates, and typically tertiary in this inquiry.",
      "Ask how historians in the 1970s understood urban growth. Source B now provides direct evidence of a historian's reasoning in that period. Classify it for the question you actually asked."
    ],
    prompt:"Would the 1975 history chapter be primary or secondary in a study of how historians in the 1970s explained transportation?",
    answer:"It is primary for that specific inquiry because the chapter is itself a 1970s interpretation. It remains a later secondary account when the question concerns what happened in 1908."
  },
  "0001.10": {
    title:"Sound-to-Print Mapping Lab", summary:"Separate spoken sounds from printed spellings, then check decoding and encoding independently.", figure:nes113SoundFigure,
    steps:[
      "Say fish without displaying it. Ask the learner to move one blank counter for each sound. If the learner pushes four counters, stretch /f/ /ĭ/ /sh/ and model one move for the entire final sound.",
      "Replace the three counters with f, i, and sh. Read by pointing to each written spelling and blending. Cover the model and dictate the word later to see whether the learner retrieves the spellings.",
      "Compare fish with fit. Changing one spelling changes the final sound and the word. Give dish as a fresh reading item and then dictate a different taught-pattern word to check spelling.",
    ],
    prompt:"How many boxes are needed for duck, and what fills the last box?",
    answer:"Three boxes. Put d in the first, u in the next, and ck together in the last because they spell one /k/ sound.",
  },
  "0002.9": {
    title:"Fluency Decisions Lab", summary:"Use correct words per minute, accuracy, phrasing, and a brief meaning check.", figure:nes113FluencyFigure,
    steps:[
      "For a one-minute sample, subtract errors from attempts to get WCPM. Divide correct words by attempts for accuracy. A reader with 110 attempts and 10 errors reads 100 WCPM with about 91% accuracy.",
      "Probe repeated spelling errors with a few fresh words. If the reader has accurate word reading and unnatural pauses, model groups such as “After the bell rang / the books went away.” Echo-read, fade the slash, and then try a fresh sentence.",
      "Ask what happened and when, then collect a comparable new passage. Rate alone cannot show whether the learner understood or whether a gain transfers beyond the rehearsed text.",
    ],
    prompt:"A learner attempts 90 words, makes 5 errors, and reads in meaningful phrases. What do the numbers tell you and what else do you check?",
    answer:"The learner has 85 WCPM with about 94% accuracy. Review the specific errors and meaning. The observation of phrasing contributes evidence distinct from both numbers.",
  },
  "0003.12": {
    title:"Visual Persuasion and Evidence Lab", summary:"Separate what you can see from what the presentation invites you to infer.", figure:nes113AdFigure,
    steps:[
      "Describe the picture without evaluating the product. A saturated yellow bottle dominates the foreground. Two gray bottles appear smaller and farther away. These are observations.",
      "Explain the design choice. Scale and color contrast direct attention to the yellow bottle. They can make it look distinctive or important. The picture gives no scale ruler, temperature test, or evidence that the yellow bottle is better.",
      "Try the fictional slogan “Keeps water cool twice as long.” A fair check would define the comparison product, start both bottles at the same temperature, and report time and testing conditions. Design and evidence play different roles.",
    ],
    prompt:"Does the foreground bottle’s visual size establish that it holds more water?",
    answer:"No. Perspective and composition can make it appear larger. Use measured capacity under comparable conditions to evaluate that claim.",
  },
  "0004.11": {
    title:"Sentence Revision and Editing Lab", summary:"Find the clause, then repair agreement, reference, or boundaries.",
    figure:() => nes890ReadingFigure("Find the Subject and the Actor",
      [["Agreement","The box of tablets is heavy.","Box controls the verb. Tablets belongs to a describing phrase."],
       ["Modifier","Walking to the bus, I dropped the map.","I is both the person walking and the person who dropped the map."]],
      "Read for the actual relationship before deciding which convention or sentence pattern to apply."),
    steps:[
      "Mark a subject and verb in each clause. “The doors opened” can stand alone. “When the bus stopped” cannot stand alone here, because when leaves a time relationship unfinished.",
      "If two complete clauses are joined only by a comma, use a period, an appropriate conjunction with a comma, or a semicolon when the clauses are closely related. Choose the repair that conveys the writer’s intended relationship.",
      "Check the intended referent and register. “When Ali told Daria, she smiled” can be rewritten to name the person who smiled. Expectations for an academic report and deliberate dialogue may differ.",
    ],
    prompt:"Repair “The tray of paints are ready, we can begin.”",
    answer:"Use “The tray of paints is ready, so we can begin.” Tray is singular, and the conjunction so shows a consequence. A period between the independent clauses is also grammatical.",
  },
  "0005.5": {
    title:"Government Levels and Branches Lab", summary:"Distinguish where authority sits from what kind of action a government is taking.", figure:nes113BranchFigure,
    steps:[
      "Identify the level first. A foreign treaty is typically a federal concern. A town ordinance about park hours is local. State and federal laws may also set requirements affecting a local decision.",
      "Identify the function. A legislature passes a bill, an executive implements an enacted law, and courts decide cases that can involve a law’s meaning or constitutionality.",
      "Label the interaction. A veto and potential override illustrate checks and balances. Allocating legislative and executive functions to different institutions illustrates separation of powers.",
    ],
    prompt:"A city council approves a park ordinance and the mayor carries it out. Which levels and functions are illustrated?",
    answer:"Both are local. The council is performing a legislative function and the mayor an executive one.",
  },
  "0006.1": {
    title:"Chronology, Overlap, and Causes Lab", summary:"Read historical sequence, then test claims about what caused a change.",
    figure:() => praxis5004AtlasTimeline("us-eras"),
    steps:[
      "Use dated events as anchors. The American Revolution preceded the 1787 Constitutional Convention. The Civil War ran from 1861 to 1865. The transition to Reconstruction began during the war and continued afterward.",
      "Compare durations using dates. Equal spacing between labels is for reading. It does not mean equal intervals. To compare overlapping developments, use labeled date ranges or draw two bands on a shared scale.",
      "Ask what evidence links one development with another. A labor protest occurring after a factory opening shows sequence. Records that connect disputes over wages to the protest support a causal explanation.",
    ],
    prompt:"A timeline shows a canal opening and a factory opening later. Can it establish that the canal caused the factory location?",
    answer:"The timeline gives the order. Look for additional evidence about shipping costs, business plans, or competing sites to test the causal claim.",
  },
  "0007.8": {
    title:"Map Scale and Spatial Evidence Lab", summary:"Translate a map into location, distance, and a conclusion with a reasonable limit.",
    figure:() => praxis5004AtlasMap("world-regions"),
    steps:[
      "Orient using the title, legend, and compass. Locate latitude by distance north or south of the equator and longitude east or west of the prime meridian. Use a globe to check broad spatial relationships.",
      "Use a distance scale on a practice map. If 1 cm represents 5 km, a separation of 4 cm equals 20 km in a straight line. A road or river route can have a greater travel distance.",
      "Check the projection and what the map encodes. A location map shows where a settlement appears. To explain settlement choices, compare it with a map of landforms or transport, then look for additional records.",
    ],
    prompt:"A route measures 6 cm and the straight line measures 4 cm on a map with 1 cm equal to 5 km. What is the difference?",
    answer:"The route is 30 km and the straight distance is 20 km. The route is 10 km longer.",
  },
};

const nes113LabLinks = {
  "0001.2":"0001.10","0001.7":"0001.10","0001.13":"0001.10",
  "0002.6":"0002.9","0002.8":"0002.9","0002.10":"0002.9",
  "0003.9":"0003.12","0003.13":"0003.12","0004.10":"0004.11",
  "0005.2":"0005.5","0005.4":"0005.5","0006.16":"0006.1","0007.1":"0007.8","0007.9":"0007.8",
};

function nes113LabLink(id) {
  const parent = nes113LabLinks[id] ?? id;
  const lab = nes113Labs[parent];
  if (!lab) return "";
  return `<div class="actions">${button(lab.title,nes113TopicById.get(parent).path+"/study-lab")}</div>`;
}

function nes113LabPage(entry) {
  const lab = nes113Labs[entry.id];
  return `<article class="narrow">
    <a class="breadcrumb" href="#${entry.path}">${html(entry.title)}</a>
    ${intro(lab.title,lab.summary)}
    ${lab.figure()}
    <section class="lesson subsection"><h2>Work Through the Example</h2>
      <ol>${lab.steps.map(step=>`<li><p>${html(step)}</p></li>`).join("")}</ol>
      ${lab.resources ? nes113DepthResources(entry.id) : ""}
      <h2>Check Your Understanding</h2><p>${html(lab.prompt)}</p>
      <details class="literacy-reveal"><summary>Reveal the Explanation</summary><p>${html(lab.answer)}</p></details>
    </section>
    <div class="actions">${button("Return to the Lesson",entry.path,true)}</div>
  </article>`;
}

"use strict";

const praxis5002FoundationResources = {
  "I.A.1": [
    ["https://www.readingrockets.org/videos/meet-experts/letters-vs-phonemes", "Watch Letters vs. Phonemes", "Reading Rockets", "Pause after the first example and explain why the count of letters and sounds can differ."],
  ],
  "I.A.2": [
    ["https://www.readingrockets.org/videos/classroom/investigating-graphemes-grade-1", "Watch Investigating Graphemes in Grade 1", "Reading Rockets", "List the spellings students investigate and describe how the sentence gives context for the word."],
    ["https://www.readingrockets.org/topics/spelling-and-word-study/articles/six-syllable-types", "Read Six Syllable Types", "Reading Rockets", "Choose one example per syllable type. Mark the vowel or ending that identifies it."],
  ],
  "I.A.3": [
    ["https://www.readingrockets.org/videos/classroom/video-34-repeated-reading", "Watch Repeated Reading", "Reading Rockets", "Describe what the student does on successive readings. Identify one way you would check for improvement on a new passage."],
  ],
  "II.A.4": [
    ["https://ies.ed.gov/use-work/resource-library/resource/video/interactive-writing-instruction-online-with-young-children", "Watch Interactive Writing Instruction Online With Young Children", "Institute of Education Sciences", "Identify how the teacher gives students a way to contribute to shared writing when working remotely."],
  ],
  "II.A.5": [
    ["https://www.loc.gov/item/2021689436/", "Watch Analyzing a Primary Source", "Library of Congress", "Record one direct observation, one inference, and a question you would investigate with another source."],
    ["https://owl.purdue.edu/owl/research_and_citation/using_research/quoting_paraphrasing_and_summarizing/index.html", "Read Quoting, Paraphrasing, and Summarizing", "Purdue OWL, Purdue University", "Take one sentence from a source and practice using a quote, a paraphrase, and a brief summary with attribution."],
  ],
  "II.B.1": [
    ["https://www.khanacademy.org/v/run-ons-and-comma-splices-syntax-khan-academy", "Watch Run-ons and Comma Splices", "Khan Academy", "Before watching a correction, mark where each complete thought ends and propose two repairs."],
    ["https://www.khanacademy.org/humanities/grammar/syntax-conventions-of-standard-english/fragments-and-run-ons/v/recognizing-fragments-syntax-khan-academy", "Watch Recognizing Fragments", "Khan Academy", "Decide whether each fragment needs a subject, a verb, or an independent clause to complete the thought."],
  ],
};

function praxis5002FoundationMedia(id) {
  const resources = praxis5002FoundationResources[id];
  if (!resources) return "";
  return `<aside class="panel subsection science-foundation-media">
    <h3>Watch or Read</h3>
    <ul class="refs">${resources.map(([url, title, publisher, prompt]) =>
      `<li>${resourceLink(url, html(title + " · " + publisher), publisher)}<p>${html(prompt)}</p></li>`).join("")}</ul>
  </aside>`;
}

function praxis5002FoundationCheck(prompt, answer) {
  return `<div class="subsection"><p>${html(prompt)}</p>
    <details class="literacy-reveal"><summary>Reveal the Answer and Explanation</summary><p>${html(answer)}</p></details>
  </div>`;
}

function praxis5002SoundMap() {
  const units = [["/ch/", "ch"], ["/ă/", "a"], ["/t/", "t"]];
  return `<figure class="panel subsection reading-model">
    <figcaption>Sound-to-Spelling Map for Chat</figcaption>
    <div class="reading-model-grid">${units.map(([sound, spelling]) => `<div class="reading-model-tile">
      <span>Hear ${html(sound)}</span><strong>Write ${html(spelling)}</strong>
    </div>`).join("")}</div>
    <p>Each box holds one sound. Start with three counters for the three sounds. Replace each counter with its spelling. The letters c and h share a box because ch spells one sound here.</p>
  </figure>`;
}

function praxis5002ClauseMap() {
  const clauses = [
    ["Depends on the Rest", "When the bus stopped", "Bus is the subject and stopped is the verb. When leaves the reader waiting to learn what happened."],
    ["Stands Alone", "the doors opened", "Doors is the subject and opened is the verb. The words give a complete thought."],
  ];
  return `<figure class="panel subsection reading-model">
    <figcaption>Find the Clauses in One Sentence</figcaption>
    <p class="reading-model-lead">When the bus stopped, the doors opened.</p>
    <div class="reading-model-grid">${clauses.map(([label, example, detail]) =>
      `<div class="reading-model-tile"><span>${html(label)}</span><strong>${html(example)}</strong><p>${html(detail)}</p></div>`).join("")}</div>
    <p>The full sentence is complex because an independent clause is joined to a dependent clause. The comma marks the end of the introductory clause.</p>
  </figure>`;
}

function praxis5002EvidenceMap() {
  const values = [["Before", 18], ["After", 30]];
  return `<figure class="panel subsection reading-model">
    <figcaption>Library Visits Before and After a Schedule Change</figcaption>
    <p>Fictional practice data · Mean visits per Saturday</p>
    <div class="reading-model-bars">${values.map(([label, count]) =>
      `<div><strong>${html(label)}</strong><span class="reading-model-bar" style="--share:${100 * count / 40}%"><span>${count}</span></span></div>`).join("")}
      <div class="reading-model-axis" aria-hidden="true"><span>0</span><span>10</span><span>20</span><span>30</span><span>40</span></div>
    </div>
    <p>Each bar starts at zero. Average visits rose by 12 per Saturday, from 18 to 30, across the dates observed.</p>
  </figure>`;
}

function praxis5002FluencyMap() {
  return `<figure class="panel subsection reading-model">
    <figcaption>Use Phrasing to Show How Ideas Fit Together</figcaption>
    <p><strong>Phrase boundaries</strong></p>
    <div class="reading-model-grid">
      <div class="reading-model-tile"><span>Set the Time</span><strong>As the lights dimmed,</strong></div>
      <div class="reading-model-tile"><span>Complete the Thought</span><strong>the crowd grew quiet.</strong></div>
    </div>
    <p>Read each group smoothly and pause briefly at the boundary. Then read the sentence word by word. Compare which reading makes the relationship between the two ideas clearer.</p>
  </figure>`;
}

function praxis5002RevisionMap() {
  return `<figure class="panel subsection reading-model">
    <figcaption>One Draft, Two Different Kinds of Changes</figcaption>
    <div class="reading-model-grid">
      <div class="reading-model-tile"><span>Draft</span><strong>It opens there monday.</strong><p>A reader cannot tell where to go or when to arrive.</p></div>
      <div class="reading-model-tile"><span>Revision</span><strong>The center opens in Room 12 at 9 a.m. monday.</strong><p>Add the place and time to give the message a clear purpose.</p></div>
      <div class="reading-model-tile"><span>Edit</span><strong>The center opens in Room 12 at 9 a.m. Monday.</strong><p>Capitalize the name of the day before publishing.</p></div>
    </div>
  </figure>`;
}

const praxis5002FoundationFigures = {
  "I.A.3": praxis5002FluencyMap,
  "II.A.2": praxis5002RevisionMap,
};

const praxis5002FoundationsLabs = {
  "I.A.2": {
    title: "Phonics and Syllable Lab",
    summary: "Map sounds to spelling, recognize syllable types, and use student errors to pick the next example.",
    figure: praxis5002SoundMap,
    sections: [
      ["Hear It, Map It, Read It", [
        "Dictate chat first. The learner says it, segments three phonemes, and places one counter per phoneme. Then the learner writes the grapheme for each sound and rereads the word. Try a related word, such as chop, before moving to a connected sentence.",
        "Contrast thin with tin and ship with slip. In thin, th is one sound. In slip, s and l each keep a sound. Ask the reader which sound was dropped or changed. If the student hears the contrast orally and misses it in print, teach the mapping. If the student is still learning to hear the English distinction, model it in meaningful words and let them practice hearing and saying it before a print check.",
      ]],
      ["Identify the Vowel or Ending", [
        "Closed: cat has a vowel followed by a consonant and a short vowel sound. Open: go ends in a single vowel that spells a long vowel sound. Vowel-consonant-e: made uses final e as part of a pattern spelling long a.",
        "Vowel team: rain uses ai for one vowel sound, and coin uses oi for a diphthong, a gliding vowel sound. R-controlled: the vowel plus r in fork is read as a unit. Consonant-le: in lit/tle, the final tle is a stable syllable ending.",
        "For sunset, split between the consonants to read sun/set, both closed syllables. For robot, try ro/bot and check the spoken word. A possible division is a hypothesis. Try another likely pattern when the first gives a pronunciation that fails to match a known word or the context.",
      ]],
      ["Distinguish Meaning Parts and Irregular Spellings", [
        "The syllable split un/help/ful helps with pronunciation. The same word can be analyzed for meaning: un- signals negation, help is the base, and -ful forms an adjective. In action, act is a recognizable base, while -ion contributes the sense of an act or process.",
        "In does, learners can connect d to /d/ and s to /z/ and pay extra attention to oe spelling /ŭ/. Knowing that a word occurs often tells you little about which spelling needs attention.",
      ]],
    ],
    checks: [
      ["Which word has four phonemes, chat or clap?", "Clap has /k/ /l/ /ă/ /p/. Chat has /ch/ /ă/ /t/ because ch spells one sound."],
      ["Divide napkin into syllables and name each type.", "Nap/kin. Both syllables are closed because each vowel is followed by a consonant and spells a short vowel."],
      ["A learner reads can for cane. How can you help the learner locate the source of the error?", "Compare can with cane. Have the learner mark the a–e pattern and then read a fresh pair such as tap and tape."],
    ],
  },
  "I.B.4": {
    title: "Evidence Across Media Lab",
    summary: "Compare what a graph, a written note, and an image can actually show.",
    figure: praxis5002EvidenceMap,
    sections: [
      ["Combine Two Sources With Different Jobs", [
        "Source A, the chart, gives the average number of visits before and after the schedule changed. Source B, a fictional staff note, says staff counted four Saturdays before and four Saturdays after the change. Two of the later Saturdays also had special events.",
        "Put the pieces together: average Saturday visits increased from 18 to 30 across the observed periods, and two of the later days had special events. The chart quantifies the change. The note adds the sampling period and a possible alternative explanation. You would need more comparable Saturdays to isolate the role of the schedule.",
      ]],
      ["Compare Written and Performed Scenes", [
        "Original practice excerpt: “Maya set the envelope down. ‘You can keep it,’ she said.” Imagine a film version in which Maya pauses before speaking and slides the envelope away without looking at the other character. The pause and motion can suggest hesitation or distance. The words alone leave delivery open, and the film choices still do not disclose Maya’s private thoughts.",
        "Describe the shared event, name one choice unique to a medium, and explain how that choice influences interpretation. A graphic novel might isolate the envelope in a silent panel, directing attention much as a film close-up would, while letting the reader control the time spent on that image.",
      ]],
    ],
    checks: [
      ["Which source tells you the observation window, and which tells you the size of the increase?", "The note gives the eight Saturdays. The chart gives the increase of 12 visits per Saturday across the periods."],
      ["A viewer says, “Maya hates the other character.” What makes that claim too strong?", "A pause and a gesture can support hesitation or distance. They leave several possible motives open. A later action or line of dialogue could help test the interpretation."],
    ],
  },
  "II.A.1": {
    title: "Source-Based Writing Lab",
    summary: "Build a defensible argument by assigning a job to each piece of evidence.",
    sections: [
      ["Gather Evidence Around a Question", [
        "Question: Should Willow School replace an underused strip of lawn with a small outdoor reading area? Source A, a fictional attendance log, records 22 students using temporary outdoor seating across three trial sessions. Source B, a fictional site review, notes the area gets afternoon shade and its current path has an uneven surface.",
        "Write a claim the evidence can support. “Willow School should pilot a small outdoor reading area after improving the path” gives the decision and a condition. The attendance log supports interest in trying it. The site review supplies an access consideration. Both sources inform the same recommendation in different ways.",
      ]],
      ["Write the Synthesis and Consider a Concern", [
        "Model: “Willow School should continue with a small outdoor reading pilot after improving the path. The trial log recorded 22 students using temporary seating during three sessions, which supports testing the idea further. The site review identifies uneven pavement, so the next round should begin only once the school can provide a usable route.”",
        "A concern about cost remains open. The two sources supply no estimate of materials or maintenance. Narrow the conclusion to a pilot, request cost estimates, and state what further evidence would inform a permanent decision. To turn the same sources into an informative report, explain the trial and site findings without recommending a decision.",
      ]],
    ],
    checks: [
      ["Does the attendance log establish that the site meets accessibility needs?", "The log addresses participation during the trial. The site review raises an access concern. Examine the proposed route and obtain appropriate accessibility information before making that judgment."],
      ["One writer begins a paragraph by repeating the sources in date order. What should change?", "Organize around the argument. Lead with why a pilot is worth testing, attribute and explain the attendance evidence, and then use the site review to establish the condition on the proposal."],
    ],
  },
  "II.B.1": {
    title: "Sentence Editing Lab",
    summary: "Work from the clause to the word to fix sentence-level problems systematically.",
    figure: praxis5002ClauseMap,
    sections: [
      ["Identify the Sentence and Its Boundaries", [
        "Simple: “Jules read the sign.” One independent clause. Compound: “Jules read the sign, and I opened the gate.” Two independent clauses. Complex: “When Jules read the sign, I opened the gate.” One independent and one dependent clause. Compound-complex: “When Jules read the sign, I opened the gate, and the team followed.” Two independent and one dependent clause.",
        "“Because Jules read the sign” is a fragment by itself. “Jules read the sign I opened the gate” is a fused sentence. “Jules read the sign, I opened the gate” is a comma splice. Fix the last two by separating the independent clauses with a period, joining them with a comma plus a coordinating conjunction, or using a semicolon when the relationship is close.",
        "Use commas after introductory dependent clauses and to separate items in a series. A colon can introduce a list after a complete clause, as in “We need three items: tape, chalk, and paper.” Keep a verb and its objects together when no complete introduction precedes the list.",
      ]],
      ["Trace Agreement, Modifiers, and Word Form", [
        "In “There are three reasons,” reasons follows the verb and controls it. In “Each of the players is ready,” each is the singular subject. In “Nia and Rae are ready,” and joins two people into a plural subject. Use many or fewer with count nouns such as markers, and much or less with a mass noun such as ink.",
        "Make list items parallel: “to sort the books, to label the bins, and to post the signs.” Put a modifier beside its target. “Sprinting to the bus, Lila dropped her map” clearly tells who sprinted. Use similar checks for a pronoun: “When Ava greeted Jo, Jo smiled” identifies who smiled. Singular they takes the usual they agreement: “A guest left their coat. They are coming back.”",
        "Keep verb time steady within one time frame. “Yesterday we planned the route. Today we are marking it” shifts tense for a reason. In “Lila seemed calm,” calm describes Lila after a linking verb. In “Lila spoke calmly,” calmly describes how she spoke. Standard edited English usually uses a single negation for “I did not see anything.” Some dialects express that same meaning through negative concord.",
      ]],
      ["Check Parts of Speech and Conventions", [
        "In “Wow, Lena quickly set the blue box on the shelf, and she smiled,” Wow is an interjection, Lena and box are nouns, she is a pronoun, set and smiled are verbs, quickly is an adverb, blue is an adjective, on is a preposition, and and is a conjunction. Lena is proper and box is common. Box is concrete, while patience names an abstract idea.",
        "Most plurals take -s or -es. Check common exceptions such as knife/knives, ox/oxen, sheep/sheep, mouse/mice, and criterion/criteria. Check a current dictionary for borrowed forms with accepted alternatives, such as cactuses and cacti. “Two pens” is ordinary plural, “the student's pen” belongs to one student, and “the students' pens” belong to more than one. It's means it is or it has. Its indicates possession.",
        "Capitalize sentence beginnings and specific names such as Tuesday, October, and Willow Elementary School. Lowercase a general reference such as the school. For a title, follow the style the assignment uses. In literary dialogue, consider what a register or dialect choice tells you about a speaker, audience, or setting before judging the effect.",
      ]],
    ],
    checks: [
      ["Fix “While reviewing the draft, the lights flickered.”", "Supply the person doing the reviewing: “While we reviewed the draft, the lights flickered.” The introductory phrase now has an explicit subject."],
      ["Choose has or have: “Each of the notebooks ___ a label.” Explain.", "Has. Each is the singular subject. Notebooks occurs in the phrase of the notebooks."],
      ["Correct “The schools mascot lost it's hat.”", "“The school's mascot lost its hat.” The mascot belongs to one school, and the possessive pronoun its takes no apostrophe."],
    ],
  },
};

function praxis5002FoundationMarkup(current) {
  const { id, path } = current;
  const foundation = praxis5002Foundations[id];
  const lab = praxis5002FoundationsLabs[id];
  if (!foundation) return "";
  return `<section class="lesson subsection science-foundations">
    <h2>Start With the Basics</h2><h3>${html(foundation.title)}</h3>
    ${foundation.paragraphs.map(paragraph => `<p>${html(paragraph)}</p>`).join("")}
    ${praxis5002FoundationFigures[id]?.() ?? ""}
    <h3>Quick Check</h3>${praxis5002FoundationCheck(foundation.prompt, foundation.answer)}
    ${lab ? `<div class="actions">${button(lab.title, path + "/study-lab")}</div>` : praxis5002FoundationMedia(id)}
  </section>`;
}

function praxis5002FoundationLab(current) {
  const lab = praxis5002FoundationsLabs[current.id];
  if (!lab) return notFound();
  return `<article class="narrow">
    <a class="breadcrumb" href="#${current.path}">${html(current.title)}</a>
    ${intro(lab.title, lab.summary)}
    ${lab.figure?.() ?? ""}
    ${lab.sections.map(([title, paragraphs]) => `<section class="lesson subsection">
      <h2>${html(title)}</h2>${paragraphs.map(paragraph => `<p>${html(paragraph)}</p>`).join("")}
    </section>`).join("")}
    <section class="panel subsection"><h2>Check Your Understanding</h2>
      ${lab.checks.map(([prompt, answer]) => praxis5002FoundationCheck(prompt, answer)).join("")}
    </section>
    ${praxis5002FoundationMedia(current.id)}
    <div class="actions">${button("Return to the Lesson", current.path, true)}</div>
  </article>`;
}

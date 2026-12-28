"use strict";

// ETS 5025 Study Companion, pp. 6–13 (test specifications). Lesson groupings
// and titles are original. Lowercase ranges identify distinct subskills.
const praxis5025StudyTopics = {
  "language-literacy": [
    ["I.A.1","Oral Language Development","oral-language-development"],
    ["I.A.1; I.D.1a–c","Early Writing and Invented Spelling","early-writing-and-spelling"],
    ["I.A.2","Differentiate Literacy Instruction","differentiate-literacy"],
    ["I.A.3","Environmental Print and Print Concepts","print-concepts"],
    ["I.A.4a–c","Hear, Count, and Change Sounds in Words","phonological-awareness"],
    ["I.B.1a","Letter–Sound Patterns and Syllable Types","letter-sound-patterns"],
    ["I.B.1b–c","Decodable Words, Irregular Spellings, and Homophones","word-recognition-and-spelling"],
    ["I.B.1d","Use Roots and Affixes to Read Words","word-parts"],
    ["I.B.2a–b","Accuracy, Rate, Prosody, and Meaning","fluency-and-meaning"],
    ["I.C.1a,e","Story Elements, Plot, and Theme","story-elements-and-theme"],
    ["I.C.1b,f","Central Ideas and Relationships in Informational Text","informational-text-ideas"],
    ["I.C.1c–d","Support Inferences and Write Summaries","inferences-and-summaries"],
    ["I.C.2a,d","Structure in Stories, Drama, and Poetry","literary-structure"],
    ["I.C.2b–d","Informational Text Features and Organization","informational-text-features"],
    ["I.C.3a–c","Compare Point of View Using Evidence","point-of-view"],
    ["I.C.4a–d","Compare Texts, Images, and Performances","compare-texts-and-media"],
    ["I.C.5a–c","Text Complexity and Reader–Task Fit","text-complexity"],
    ["I.D.2a–c","Purpose and Evidence in Three Types of Writing","types-of-writing"],
    ["I.D.3a–b; I.D.4a–d","Plan, Revise, and Edit for an Audience","writing-process-and-craft"],
    ["I.D.5a–b","Choose Tools to Write and Publish","digital-writing"],
    ["I.D.6a–d","Research, Paraphrase, and Credit Sources","research-and-source-use"],
    ["I.E.1a–c","Collaborative Discussion and Active Listening","discussion-and-listening"],
    ["I.E.2a–c","Oral Presentations, Register, and Audience","oral-presentations"],
    ["I.F.1a–d","Grammar, Mechanics, Sentence Types, and Language Variety","sentences-and-conventions"],
    ["I.F.2a,e","Use Context, Syntax, Images, and Word Parts","word-meaning-clues"],
    ["I.F.2b–d","Figurative Language and Tone","figurative-language-and-tone"],
    ["I.F.3a–b","Everyday, Academic, and Subject-Specific Language","vocabulary-and-register"]
  ],
  "mathematics": [
    ["II.A.1b,e,h","Count Collections and Explain How Many","counting-collections"],
    ["II.A.1a,c,d,e,f,g","Sort, Subitize, and Represent Early Quantities","early-quantity-and-position"],
    ["II.B.1a–f","Compare, Compose, and Round With Place Value","place-value"],
    ["II.B.2a–b","Choose Mental Math Strategies","mental-math"],
    ["II.B.3a,b,d,f,g","Addition and Subtraction With Models and Problem Structures","addition-subtraction"],
    ["II.B.3a–d,g","Arrays, Multiplication, Division, and Remainders","multiplication-division"],
    ["II.B.3e–g","Multistep Problems and Reasonableness","multistep-whole-number-problems"],
    ["II.C.1a–b","Fractions as Division and Ratios, Decimals, and Percents","fraction-meanings"],
    ["II.C.2a–c,f–g","Model and Build Fractions From Unit Fractions","fraction-models"],
    ["II.C.2d–e","Equivalent Fractions and the Same Whole","compare-fractions"],
    ["II.D.1a–b","Describe, Extend, and Generalize Patterns","pattern-rules"],
    ["II.D.2a–c","Operation Properties, Tables, and Order of Operations","operation-properties"],
    ["II.D.2d","Equations With an Unknown in Any Position","unknowns-in-equations"],
    ["II.E.1a–c","Classify, Compose, and Partition Shapes","shape-attributes"],
    ["II.E.2a,d","Measure Time, Money, Length, Volume, and Mass","measurement-and-units"],
    ["II.E.2b–c","Area and Perimeter of Polygons","area-and-perimeter"],
    ["II.E.3a–b","Build and Interpret Graphs and Line Plots","data-displays"]
  ],
  "social-studies": [
    ["III.A.1a–b,e","Identity, Self-Regulation, and Peer Relationships","identity-and-relationships"],
    ["III.A.1c–d","Families, Communities, and Institutions","communities-and-institutions"],
    ["III.B.1a–f","Culture, Perspective, and Interdependence","culture-and-perspective"],
    ["III.C.1a–b","Use Maps, Direction, Scale, and Landmarks","map-skills"],
    ["III.C.1c–d","Human–Environment Relationships","human-environment"],
    ["III.D.1a–b","Chronology, Timelines, and Historical Evidence","historical-evidence"],
    ["III.E.1a–b","Rules, Equity, and Civic Participation","civic-participation"]
  ],
  science: [
    ["IV.A.1a–c","Scientific Questions, Fair Comparisons, and Evidence","scientific-inquiry"],
    ["IV.B.1a","Properties and States of Matter","properties-of-matter"],
    ["IV.B.1b","Light, Heat, Electricity, and Magnetism","physical-energy"],
    ["IV.B.1b–c","Forces and Changes in Motion","force-and-motion"],
    ["IV.C.1a–b","Sun, Moon, Stars, and Daylight Patterns","sky-and-daylight"],
    ["IV.C.1b–c","Weather, Erosion, and Earth Materials","earth-materials-and-weather"],
    ["IV.D.1a","Structures, Needs, and Habitats of Living Things","organisms-and-habitats"],
    ["IV.D.1b","Life Cycles and Inherited Traits","life-cycles-and-traits"],
    ["IV.D.1c","Ecosystem Dependence and Food Relationships","ecosystem-relationships"],
    ["IV.E.1a–c; IV.E.2","Design, Test, and Improve a Solution","engineering-and-technology"]
  ],
  "health-physical-education-and-arts": [
    ["V.A.1a","Wellness, Nutrition, and Injury and Disease Prevention","wellness-and-prevention"],
    ["V.A.1a","Body Systems and How They Work Together","body-systems"],
    ["V.A.1a","Mental, Emotional, Community, and Consumer Health","personal-and-community-health"],
    ["V.A.2a","Motor Development and Movement Concepts","motor-development"],
    ["V.A.2a","Health-Related and Skill-Related Fitness","fitness-and-participation"],
    ["V.B.1a","Purposes of the Arts and How to Respond","purposes-of-the-arts"],
    ["V.B.2a","Visual Arts Elements, Design, and Materials","visual-art-models"],
    ["V.B.2a","Music Elements and Listening","music-elements"],
    ["V.B.2a","Dance, Movement, and Choreography","dance-elements"],
    ["V.B.2a","Theater, Performance, and Arts Integration","theater-and-arts-integration"]
  ]
};

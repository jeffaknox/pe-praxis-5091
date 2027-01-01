"use strict";

// The row order follows the skill statements within each Pearson competency.
// Lesson IDs remain stable as planned lessons are built.
const nes109CoverageRows = {
  "0001": [
    ["Select assessment tools","choose-assessment-evidence","Choose a screener, checklist, rubric, or portfolio for a stated decision and explain its limits."],
    ["Interpret work and observation data","use-data-to-adjust-instruction","Use a baseline and comparable samples to identify a next teaching move."],
    ["Combine evidence and safeguard records","partner-with-families-and-protect-access","Distinguish family and classroom evidence, and choose a secure sharing procedure."],
    ["Protect fairness and assessment access","partner-with-families-and-protect-access","Select an accommodation that preserves the skill being measured."],
    ["Guide child reflection and goal setting","choose-assessment-evidence","Use dated work and a child-selected example to establish an achievable goal."],
    ["Include families and team members","partner-with-families-and-protect-access","Invite concrete family examples and compare response conditions."],
    ["Use results to modify instruction","use-data-to-adjust-instruction","Interpret progress level and trend before deciding whether to continue or adjust support."],
    ["Coordinate screening and referrals","partner-with-families-and-protect-access","Plan documented, family-inclusive follow-up without inferring eligibility from one screen."],
    ["Communicate findings and limits","partner-with-families-and-protect-access","Explain specific observations, limitations, and next steps to an authorized audience."],
    ["Use tiered support and accessible design","use-data-to-adjust-instruction","Compare implementation and progress evidence before changing support. Connect with the assessment access lesson for UDL."],
  ],
  "0002": [
    ["Interpret oral-language development","nes109-oral-language","Compare language samples across settings to identify a strength or need."],
    ["Develop listening, vocabulary, and expression","nes109-oral-language","Use the child’s contribution to plan an adult expansion and a fresh vocabulary check."],
    ["Connect language, early literacy, and access","nes109-multilingual-communication","Keep comprehension or expressive targets stable when changing the response mode."],
    ["Build from home language and cultural knowledge","nes109-multilingual-communication","Plan a family-supported bridge from familiar meanings into classroom language."],
    ["Recognize early literacy strengths and concerns","nes109-print-and-alphabetic-principle","Compare sound awareness, print, decoding, spelling, and transcription evidence before recommending follow-up."],
    ["Teach and assess speech-sound awareness","nes109-speech-sounds","Interpret sound-box responses and choose a blending or segmentation scaffold."],
    ["Teach and assess how print works","nes109-print-and-alphabetic-principle","Demonstrate and recheck word boundaries and tracking across lines."],
    ["Teach and assess the alphabetic principle","nes109-print-and-alphabetic-principle","Use tiles to map changed sounds to changed spellings and check use in new words."],
  ],
  "0003": [
    ["Teach and assess phonics and decoding","nes109-decode-with-phonics","Interpret a misread word, teach the missing correspondence, and verify transfer in fresh words."],
    ["Use syllables, morphology, and context","nes109-word-parts-and-context","Explain the contribution of word parts and use sentence evidence to confirm meaning."],
    ["Teach and assess sight recognition","nes109-irregular-and-sight-words","Map the predictable and unexpected parts of a word, then check recognition in new print."],
    ["Teach and assess oral reading fluency","nes109-reading-fluency","Use an oral reading record to distinguish rate, accuracy, and phrasing needs."],
    ["Teach and assess reading vocabulary","nes109-vocabulary-for-reading","Use independent examples, word relationships, and passage evidence to test depth of word knowledge."],
    ["Teach and assess comprehension strategies","nes109-monitor-reading-comprehension","Find the source of a comprehension break and select a strategy to repair it."],
    ["Find, organize, and use source information","nes109-use-information-sources","Compare traceable evidence across a diagram, observation record, or written source."],
    ["Support literary response and independent reading","nes109-discuss-and-choose-books","Support interpretations with story evidence and match reading choices to learners."],
  ],
  "0004": [
    ["Interpret emerging writing","nes109-writing-development","Compare marks, dictation, spelling, and independent messages to identify what to teach next."],
    ["Teach writing purposes, processes, and conventions","nes109-writing-instruction","Choose a mode and model planning, writing, revising, or editing for its audience."],
    ["Integrate writing across the curriculum","nes109-writing-across-subjects","Design a purposeful written record for an investigation or classroom routine."],
    ["Assess spelling and connect it to reading","nes109-spelling-development","Analyze a spelling sample and check the same pattern in reading and writing."],
    ["Build from home languages in writing","nes109-multilingual-writing","Use a family story or familiar language resource to support written composition and access."],
  ],
  "0005": [
    ["Teach core early-math concepts",["nes109-early-numeracy","nes109-early-operations","nes109-early-patterns","nes109-early-geometry","nes109-early-measurement","nes109-early-data","nes109-early-probability"],"Build and explain models for number, operations, early algebra, geometry, measurement, data, and chance."],
    ["Recognize mathematical development and variation","nes109-assess-math-thinking","Use observations to identify developmental strategies, difficulties, and extensions."],
    ["Develop numeracy, math language, and confidence",["nes109-early-numeracy","nes109-early-patterns","nes109-early-geometry"],"Design counting, sorting, sequencing, pattern, and spatial tasks from play routines."],
    ["Choose materials and accessible technology",["nes109-early-operations","nes109-early-measurement","nes109-assess-math-thinking"],"Connect objects or virtual tools to pictures and symbols without supplying the answer."],
    ["Assess current thinking and sequence instruction","nes109-assess-math-thinking","Interpret a child’s work sample and select the next attainable mathematical challenge."],
    ["Build on children’s interests","nes109-assess-math-thinking","Extend a child-led routine into a purposeful mathematical investigation."],
    ["Use mathematical practices","nes109-assess-math-thinking","Choose prompts that elicit reasoning, modeling, strategy comparison, and precision."],
    ["Integrate math into everyday learning",["nes109-assess-math-thinking","nes109-early-data"],"Design an authentic cross-curricular routine with observable mathematical evidence."],
  ],
  "0006": [
    ["Connect the social studies disciplines","nes109-social-studies-concepts","Compare geographic, economic, historical, civic, and cultural questions about a community."],
    ["Interpret social studies sources and tools","nes109-social-studies-source-inquiry","Use a map, image, timeline, or interview to answer a source-dependent question."],
    ["Teach social studies through inquiry",["nes109-social-studies-source-inquiry","nes109-identity-and-community"],"Plan a developmentally appropriate investigation using observable evidence and relevant vocabulary."],
    ["Integrate social studies into everyday routines",["nes109-identity-and-community","nes109-integrated-social-stem"],"Plan a connected classroom investigation with a meaningful social studies question."],
    ["Foster identity, diversity, and respect","nes109-identity-and-community","Compare classroom approaches to belonging and recognize stereotypes and overgeneralizations."],
    ["Teach foundational science concepts",["nes109-life-science","nes109-physical-science","nes109-earth-space-science"],"Interpret evidence in life, physical, and Earth and space science."],
    ["Teach technology and engineering design","nes109-engineering-design","Define a problem, test a model, and select a revision based on evidence and constraints."],
    ["Use science practices and tools","nes109-science-investigation","Choose observations, measures, comparisons, and tools that fit an investigable question."],
    ["Teach through developmentally appropriate science",["nes109-science-investigation","nes109-integrated-social-stem"],"Use a child’s prediction and evidence record to plan a next investigation."],
    ["Integrate social studies and STEM","nes109-integrated-social-stem","Design a cross-curricular investigation with distinct social and scientific evidence."],
  ],
  "0007": [
    ["Teach personal and community health","nes109-health-and-safety","Select age-appropriate responses in everyday health, safety, and community scenarios."],
    ["Develop gross-motor, fine-motor, and sensory skills","nes109-motor-and-sensory-development","Analyze how a task’s movements and materials fit the child’s current abilities."],
    ["Apply safety in learning environments","nes109-safe-classroom-practices","Identify an environmental risk and teach a concrete safe routine."],
    ["Teach and observe developmentally appropriate movement","nes109-teach-motor-skills","Interpret motor performance and choose a safe progression and an observable cue."],
    ["Adapt movement to promote participation","nes109-inclusive-movement","Modify space, task, equipment, or support while preserving a meaningful movement goal."],
    ["Teach music through exploration","nes109-early-music","Use classroom examples to distinguish beat, rhythm, pitch, dynamics, and timbre."],
    ["Teach drama, creative movement, and dance","nes109-drama-and-dance","Plan a role-play or dance exploration around an observable expressive goal."],
    ["Teach visual arts with varied materials","nes109-early-visual-arts","Analyze how tools, elements, and process choices support expression and learning."],
    ["Integrate the arts across learning","nes109-arts-across-routines","Plan a cross-curricular experience that preserves a genuine arts learning goal."],
  ],
};

function nes109CoveragePage() {
  const lessons = new Map(nes109Lessons().map(lesson => [lesson.id, lesson]));
  return `<a class="breadcrumb" href="#${nes109Route}">NES 109 Study Guide</a>
    ${intro("NES 109 Framework Coverage", "Find the lesson and practice goal for each part of the Pearson test framework. Planned lessons are listed as they are scheduled for development.")}
    ${nes109Competencies.map(([code, title]) => `
      <section class="panel subsection">
        <h2>${html(code + " · " + title)}</h2>
        <div class="table-scroll" tabindex="0" role="region" aria-label="${html(title)}">
          <table>
            <caption>Competency ${code} Lesson and Practice Map</caption>
            <thead><tr><th scope="col">Skill</th><th scope="col">Lesson</th><th scope="col">What to Practice</th></tr></thead>
            <tbody>${nes109CoverageRows[code].map(([skill, lessonIds, evidence]) => {
              const available = [lessonIds].flat().map(id => lessons.get(id)).filter(Boolean);
              const links = available.map(lesson => `<a href="#${earlyChildhoodLessonRoute(lesson)}">${html(lesson.title)}</a>`);
              const cell = links.length > 1
                ? `<ul>${links.map(link => `<li>${link}</li>`).join("")}</ul>`
                : links[0] || "Planned";
              return `<tr><th scope="row">${html(skill)}</th><td>${cell}</td><td>${html(evidence)}</td></tr>`;
            }).join("")}</tbody>
          </table>
        </div>
      </section>`).join("")}
    <section class="panel subsection"><h2>Framework Source</h2>
      ${resourceLink(earlyChildhoodExams["nes-109"].framework, "Official Test Framework · Pearson", "Pearson")}
    </section>`;
}

"use strict";

const pePraxisWorkbookLinks = `
1.A.1|anatomy-and-body-systems,exercise-physiology-and-fitness,biomechanics-and-kinesiology,motor-learning-practice-and-perception|Sort a movement question by the science that answers it. For a jump, distinguish the forces that change motion, the body systems that supply it, and the practice that improves it.
1.A.2|biomechanics-and-kinesiology|Explain how changing force direction, base of support, or leverage changes a movement. Use the rotation and stability examples before the quiz.
1.A.3|movement-concepts-and-fundamental-skills,dance-fitness-and-tumbling-cues|Name the body action, pathway, effort, and relationship in a short movement sequence, then vary one while preserving the others.
1.A.4|exercise-physiology-and-fitness,high-school-lesson-case-personal-fitness-planning|Separate fitness components, FITT variables, training principles, acute responses, and adaptations. Use those distinctions to revise a personal plan.
1.A.5|anatomy-and-body-systems|Trace how skeletal, muscular, nervous, circulatory, and respiratory systems contribute to a movement. Use the identification activity and apply one structure to a movement.
1.A.6|legal-foundations-history-and-substance-effects,pe-curriculum-models-and-grade-band-priorities|Connect a historical or policy change to its effect on program goals, participation, or the instruction a learner receives.
1.A.7|sports-rules-and-skill-cues,softball-force-plays-tactics-and-skill-cues,soccer-spacing-restarts-and-decisions,swimming-stroke-identification-and-sequencing,tennis-serving-boundaries-and-opening-space,track-and-field-pacing-relays-and-safe-progressions,volleyball-controlled-contacts-rotation-and-team-play|Use a game situation to choose a legal tactic, then pick a cue or a progression suited to the learner and activity.
1.A.8|routines-active-supervision-and-equitable-practice,safety-injury-prevention-and-emergency-planning|Identify a foreseeable hazard before class, change the setup or supervision, and verify the correction with the proposed group and space.
1.A.9|legal-foundations-history-and-substance-effects|Distinguish an observed change in performance or behavior from an unsupported inference about its cause. Choose an education or reporting response appropriate to the school role.
1.B.1|development-readiness-and-the-three-domains,elementary-lesson-case-controlled-landing|Use an observed prerequisite to choose the next movement demand and decide when the student is ready to progress.
1.B.2|three-domains-choose-evidence-that-matches-learning,active-supervision-and-equitable-practice-time|Examine both individual and group evidence. Select separate measures for movement, understanding, and participation when those are different objectives.
1.B.3|development-readiness-and-the-three-domains|Compare students at the same age under different task conditions. Use observed readiness and experience to decide what to simplify or progress.
1.B.4|motor-learning-practice-and-perception|Identify the information a student sees, hears, or feels while moving. Adjust a relevant cue or contrast, then check the response under comparable conditions.
1.B.5|partner-with-families-and-school-specialists,adapted-recreation-and-community-participation|Design a choice or support after asking about family, culture, experience, or access. Preserve the same learning objective when the activity changes.
1.B.6|adapted-pe-evaluation-ieps-and-progress-monitoring,partner-with-families-and-school-specialists|Use classroom evidence to decide which school or community support to involve and what question the team needs to answer.
2.A.1|teach-and-reteach-gym-routines|Teach, practice, and observe a movement or equipment routine. Reteach the step that causes delay or risk and recheck it in the lesson.
2.A.2|motivation-belonging-and-individual-behavior-support|Compare how confidence, peer roles, and task demands affect participation. Choose a support based on a specific observation.
2.A.3|active-supervision-and-equitable-practice-time|Compare opportunities by learner before and after a change in equipment, grouping, space, or teacher attention.
2.A.4|motivation-cooperation-and-behavior-support,physical-education-and-physical-activity|Use meaningful choices, attainable challenges, and skill feedback to support activity in class and outside school.
2.A.5|affective-learning-in-physical-education,motivation-belonging-and-individual-behavior-support|Teach an observable behavior for cooperation and respectful conflict resolution. Collect evidence from each student across activities.
2.A.6|teach-and-reteach-gym-routines,motivation-belonging-and-individual-behavior-support|Plan a predictable routine, check what comes before a problem, and teach and monitor a specific replacement action.
2.B.1|communication-and-instructional-feedback,specific-feedback-and-accessible-communication|Pair spoken and visual cues and ask a learner to show the action so you can check whether the directions worked.
2.B.2|feedback-in-physical-education,specific-feedback-and-accessible-communication|Compare results feedback with movement feedback. Select one actionable cue, then use a later attempt to see whether the learner can use it.
2.B.3|specific-feedback-and-accessible-communication,technology-for-feedback-access-and-records|Match task cards, demonstrations, or technology to a communication barrier and check understanding in the real setting.
2.B.4|partner-with-families-and-school-specialists,communication-and-instructional-feedback|Explain observed progress or a concern using specific, respectful language and invite relevant family or colleague input.
3.A.1|teaching-strategies-cues-and-task-progressions,teaching-games-for-understanding-and-small-sided-games|Use a movement principle to design instruction, then collect evidence that students can apply the principle rather than recite it.
3.A.2|elementary-lesson-case-controlled-landing,teaching-strategies-cues-and-task-progressions|Sequence from stable practice to a more demanding application. Progress after a defined performance signal.
3.A.3|feedback-in-physical-education,video-feedback-and-reflective-improvement|Use an observed error to choose a skill cue. Check the next attempt and whether improvement persists when the cue is removed.
3.A.4|high-school-lesson-case-personal-fitness-planning,exercise-physiology-and-fitness|Choose exercises suited to the fitness component and learner, then justify a bounded progression using the plan and data.
3.A.5|pe-curriculum-models-and-grade-band-priorities,adapted-pe-instruction-safety-and-inclusion|Explain how the purpose, grade band, access needs, or policy affects the choice of activities in an instructional model.
3.A.6|standards-objectives-and-lesson-design|Convert a broad program aim into an observable lesson objective with a condition and criterion.
3.A.7|shape-america-national-and-state-pe-standards,standards-objectives-and-lesson-design|Start with the applicable grade-level outcome, sequence lesson objectives, and line up the work and assessment.
3.A.8|teaching-games-for-understanding-and-small-sided-games,pe-curriculum-models-and-grade-band-priorities,adapted-pe-instruction-safety-and-inclusion|Choose an instructional approach that fits the goal, learner, facility, and equipment. Use a safe alternative when the planned practice no longer fits.
3.A.9|standards-objectives-and-lesson-design,technology-for-feedback-access-and-records|Judge a resource by alignment, accuracy, accessibility, and opportunities it gives students to perform the target skill.
3.A.10|specific-feedback-and-accessible-communication,teaching-strategies-cues-and-task-progressions|Model a short cue with a clear viewing angle, then use a student demonstration to check comprehension and judge what to repeat.
3.A.11|safety-injury-prevention-and-emergency-planning,elementary-lesson-case-controlled-landing|Separate readiness and hazard prevention from the school's emergency response. Use the practice case to decide whether to modify, pause, or stop.
3.B.1|assessment-in-physical-education,assessment-design-and-instructional-decisions|Choose between a tally, rubric, chart, and other tools based on what must be observed. Interpret a recorded result in context.
3.B.2|three-domains-choose-evidence-that-matches-learning,cognitive-learning-in-physical-education,affective-learning-in-physical-education|Build distinct measures for reasoning and social behavior. A movement result can be recorded separately.
3.B.3|fitness-assessment-and-responsible-interpretation|Interpret practice fitness data using the proper protocol and reporting criteria. Distinguish performance evidence from a student’s character, effort, or grade.
3.B.4|assessment-in-physical-education,assessment-design-and-instructional-decisions|Determine the decision first. Compare formative and final evidence and criterion- and norm-referenced interpretations.
3.B.5|rubrics-rater-calibration-and-bias|Use common samples to test scorer agreement. Investigate whether the tool measures the intended skill and whether irrelevant demands bias the result.
3.B.6|assessment-design-and-instructional-decisions,fitness-assessment-and-responsible-interpretation|Use a pattern of evidence to select the next instruction, give specific feedback, or revise a personal goal. Check again with a comparable task.
3.B.7|feedback-in-physical-education,assessment-in-physical-education|Teach students to observe one stated criterion and use a peer or self-rating to revise a later attempt.
3.B.8|inclusive-assessment-idea-and-section-504,adapted-pe-evaluation-ieps-and-progress-monitoring|Identify the assessed skill before selecting access supports. Record conditions and check that the support preserves the target.
3.B.9|adapted-pe-evaluation-ieps-and-progress-monitoring,inclusive-assessment-idea-and-section-504|Document functional performance and supports. Take the evidence through the school team’s referral or review procedure.
4.A.1|collaboration-across-classrooms-and-communities,evaluate-a-schoolwide-activity-initiative|Analyze a schoolwide issue affecting PE and another part of the school. Decide what evidence partners need before choosing a response.
4.A.2|collaboration-across-classrooms-and-communities,cognitive-learning-in-physical-education|Use a movement task that serves distinct PE and classroom goals. Collect evidence of both goals without losing movement time.
4.A.3|partner-with-families-and-school-specialists,collaboration-across-classrooms-and-communities|Assign roles in a school, family, or community partnership and decide how partners will review participation or learning evidence.
4.A.4|evaluate-a-schoolwide-activity-initiative,adapted-recreation-and-community-participation|Compare the reach and accessibility of school and community activity options. Choose a follow-up measure beyond overall attendance.
4.B.1|video-feedback-and-reflective-improvement,reflection-and-professional-growth|Pose a measurable question, collect a baseline, try one teaching change, and use comparable evidence to decide whether to keep it.
4.B.2|professional-development-for-pe-teachers,reflection-and-professional-growth|Choose a colleague, professional resource, or training opportunity that addresses an observed teaching need. Plan how to test and evaluate its use.
4.C.1|technology-for-feedback-access-and-records,video-feedback-and-reflective-improvement|Use technology to make student analysis or feedback possible. Decide what students will do with the evidence and how access will be maintained.
4.C.2|technology-for-feedback-access-and-records,professional-development-for-pe-teachers|Compare ways to communicate, document, and grow professionally. Choose based on purpose, access, accuracy, and responsible handling of records.
`.trim().split("\n").map(line => {
  const [code, links, evidence] = line.split("|");
  return [code, links.split(","), evidence];
});

const peNesWorkbookLinks = [
  ["0001", ["physical-literacy-in-practice", "motor-practice-and-feedback", "movement-concepts-and-mechanics", "development-perception-and-motor-control"], "Use readiness evidence, movement concepts, and a practice schedule to plan a progression. Observe retention or transfer after removing the cue."],
  ["0002", ["territorial-games-and-tactics", "net-wall-striking-and-target", "sport-cues-and-progression", "sport-tactics-and-officiating-cases"], "Use rules, positioning, and skill cues to justify a game decision. Compare how a tactic changes across game families."],
  ["0003", ["dance-rhythm-and-composition", "cooperative-challenges-and-debrief", "outdoor-orienteering-and-adventure", "swimming-strokes-and-water-safety", "educational-gymnastics-and-tumbling"], "Plan a progression for rhythm, group challenge, or outdoor activity, including supervision and readiness. Use a debrief or transfer task to assess what learners gained."],
  ["0004", ["body-systems-and-energy", "fitness-components-and-training", "fitness-monitoring-and-adaptation", "biomechanics-force-motion"], "Distinguish fitness components, acute exercise responses, and adaptations. Choose a training change and explain the physiological or mechanical principle."],
  ["0005", ["design-personal-fitness-plans", "interpret-fitness-and-body-composition", "nutrition-hydration-media-labels"], "Interpret a fitness result, design an accessible personal plan, and evaluate the evidence behind a nutrition or activity claim."],
  ["0006", ["motivation-and-self-management", "relationships-and-conflict-resolution", "reflection-and-critical-thinking"], "Teach a social or self-management skill explicitly. Have learners explain a choice, try a revision, and report what changed."],
  ["0007", ["standards-units-and-wscc", "differentiation-in-physical-education", "accommodations-and-access-in-pe", "assessment-tools-and-evidence", "adapted-pe-ieps-and-disability-supports"], "Align planned instruction and assessment to the intended outcome. Distinguish supported access from a change in the skill and check the effect with evidence."],
  ["0008", ["risk-management-and-emergency-action", "student-rights-and-professional-judgment", "advocacy-partnerships-and-media-literacy", "instructional-technology-and-interdisciplinary-pe"], "Use facility, supervision, and student access evidence to make a defensible professional decision. Identify the follow-up and the partner responsible for it."]
];

function peWorkbookCrosswalk(isNes) {
  const rows = isNes ? peNesWorkbookLinks : pePraxisWorkbookLinks;
  const title = isNes ? "NES 516 Competency-to-Lesson Crosswalk" : "Praxis 5091 Workbook-to-Lesson Crosswalk";
  return `<article>
    <a class="breadcrumb" href="#${isNes ? "nes/study" : "study"}">Return to Study</a>
    ${intro(title, "Find a code, open its core lesson, and use the evidence check to test whether you can apply it.")}
    <div class="literacy-table-wrap" tabindex="0" role="region" aria-label="Workbook-to-lesson crosswalk"><table class="literacy-table">
      <caption>${html(title)}</caption>
      <thead><tr><th scope="col">Code and Core Lesson</th><th scope="col">Related Lessons</th><th scope="col">What to Demonstrate</th></tr></thead>
      <tbody>${rows.map(([code, ids, evidence]) => {
        const core = isNes ? `nes/competency/${code}` : "concept/concept-" + code.toLowerCase().replaceAll(".", "-");
        const name = isNes ? nesCompetencies.find(([id]) => id === code)[2] : topicById.get(core.split("/")[1]).title;
        return `<tr><th scope="row"><a href="#${core}">${html(code + " · " + name)}</a></th>
          <td><ul class="refs">${ids.map(id => {
            const topic = isNes ? nesLessonById.get(id) : topicById.get(id);
            const path = isNes ? "nes/lesson/" + id : topicRoute(topic);
            return `<li><a href="#${path}">${html(topic.title)}</a></li>`;
          }).join("")}</ul></td><td>${html(evidence)}</td></tr>`;
      }).join("")}</tbody>
    </table></div>
  </article>`;
}

const peFacilityCaseTopics = new Set([
  "concept-1-a-8", "concept-3-a-8", "concept-3-a-11", "safety-injury-prevention-and-emergency-planning",
  "risk-management-and-emergency-action", "risk-and-responsibility"
]);
const peAccessCaseTopics = new Set([
  "inclusive-assessment-idea-and-section-504", "adapted-pe-instruction-safety-and-inclusion",
  "differentiation-in-physical-education", "accommodations-and-access-in-pe", "idea-iep-and-lre",
  "disability-categories-and-individual-supports"
]);

function peWorkbookDecisionCase(id) {
  return peWorkedPractice(id) + peWorkbookComparison(id);
}

function peWorkbookComparison(id) {
  if (peFacilityCaseTopics.has(id)) return `<details class="lesson subsection extra-reading">
    <summary>Compare Two Facility Changes</summary>
    <p>The class will practice sending a foam ball to a partner. After the activity moves indoors, a column blocks the teacher’s view of one lane. In another part of the room, a taped boundary is hard to distinguish from the floor, but the route is clear and visible from the teacher’s position.</p>
    ${depthTable(["Facility Decisions", ["Condition", "Response Before Starting", "Evidence to Reopen or Begin"], [
      ["Hidden Lane", "Close or relocate it. A verbal reminder does not restore the sightline.", "The teacher can see both partners, the ball path, and the retrieval route from the working supervision position."],
      ["Low-Contrast Boundary", "Use the facility’s approved high-contrast markers and rehearse the start and return routine.", "Each learner can locate the boundary and demonstrate a clear return path without entering another lane."]
    ]])}
    <p>New case. A divider opens into a passing lane, and a learner can see the floor line but misses the class’s spoken stop cue. Identify the immediate setup change and a check that can show the cue reaches everyone.</p>
    <details class="literacy-reveal"><summary>Check Your Safety Decision</summary>
      <p>Stop use of the passing lane until the divider is secured according to school procedures or the lane is moved away. Pair the spoken command with an accessible visual signal. Observe learners stopping and securing the equipment during a walk-through before resuming full practice. Follow the school’s response plan if anyone was injured.</p>
    </details>
  </details>`;
  if (peAccessCaseTopics.has(id)) return `<details class="lesson subsection extra-reading">
    <summary>Compare an Access Support and a Prompt</summary>
    <p>The target is to choose an unguarded passing lane in four of five trials. The examiner records the choice separately from throw accuracy. Lea needs an accessible view of the court position. Drew uses the diagram but waits for a peer to point to the answer.</p>
    ${depthTable(["Preserve the Tactical Target", ["Learner", "Provide", "Record"], [
      ["Lea", "Orient her to high-contrast or tactile markers that show the same passer, receivers, and defender positions without highlighting an answer.", "Record her independent choice and the format used. Check a new layout before attributing success to transfer."],
      ["Drew", "Practice with a peer model that names one decision cue. Remove the answer-pointing prompt during the independent check while keeping required access supports.", "Record prompted and independent choices separately. If the gap persists, reteach how to find the blocked route."]
    ]])}
    <p>New case. A learner chooses four of five open routes when the teacher labels all positions neutrally, and chooses five of five when a partner calls out the open receiver. Which result can support the independent tactical objective?</p>
    <details class="literacy-reveal"><summary>Check Your Access Decision</summary>
      <p>The four-of-five result can be used if the labels only provide access to the same information available to other students. The second result shows performance with the answer supplied. Keep the approved access format, test a new layout, and document both conditions for the team.</p>
      <p>${link("https://sites.ed.gov/idea/regs/b/b/300.108", "U.S. Department of Education IDEA Physical Education Regulation")}</p>
    </details>
  </details>`;
  return "";
}

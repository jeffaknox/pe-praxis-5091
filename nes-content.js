"use strict";

const nesDomains = [
  { id: "movement", title: "Physical Literacy and Movement Skills", weight: 37,
    description: "Motor development, movement concepts, game tactics, dance, and outdoor pursuits." },
  { id: "fitness", title: "Lifelong Health-Related Fitness", weight: 26,
    description: "Exercise science, training principles, fitness assessment, and sustainable activity habits." },
  { id: "program", title: "The Physical Education Program", weight: 37,
    description: "Personal and social learning, inclusive instruction, assessment, and professional responsibilities." },
];

const nesCompetencies = [
  ["0001", "movement", "Physical literacy, motor development, and motor learning"],
  ["0002", "movement", "Games, sports, and tactics"],
  ["0003", "movement", "Cooperative activities, dance, and outdoor pursuits"],
  ["0004", "fitness", "Fitness components and exercise science"],
  ["0005", "fitness", "Personal fitness plans and healthy habits"],
  ["0006", "program", "Personal and social learning"],
  ["0007", "program", "Planning, differentiation, and assessment"],
  ["0008", "program", "Professional responsibilities and safety"],
];

// Questions store the correct answer first. The renderer shuffles the display order.
const nesLessons = [
  {
    id: "physical-literacy", code: "0001", title: "Physical literacy and the four learning domains",
    focus: "Use movement competence, confidence, understanding, and meaningful participation to plan for activity across the lifespan.",
    sections: [
      ["Physical literacy across the lifespan", "A physically literate person has the competence and confidence to participate in varied activities and understands how to choose and adapt activities over time. A student who can perform a skill in class still needs chances to make choices, solve movement problems, and identify settings where the activity is enjoyable and accessible."],
      ["Four kinds of evidence", "Psychomotor evidence shows what a student can do, such as a controlled landing. Cognitive evidence shows what the student can explain or decide, such as choosing a safe landing area. Affective evidence includes attitudes and perceived confidence, which a private reflection can help reveal. Social evidence includes observable behaviors such as sharing roles, inviting participation, and resolving disagreements. One observation can inform several domains when the criteria identify the behavior for each."],
      ["Development and readiness", "Use common developmental sequences to choose a starting point, then observe the individual learner. A student may show advanced control with a stationary ball and still need practice anticipating a moving one. Prior instruction, sensory demands, equipment, and experience can explain differences among students of the same age. Offer more than one entry point and use the same central learning goal."],
    ],
    shared: ["concept-1-b-2"],
    application: "During a Grade 3 partner balance task, observe three seconds of control, ask students to explain how a wide base helps, invite a private rating of willingness to retry, and record whether partners give each other a turn. Each measure answers a different question about learning.",
    questions: [
      ["Which change most directly helps students transfer physical literacy beyond the PE unit?", ["Have students choose a feasible activity, adapt it to a setting they can access, and explain why they would continue it", "Have students repeat the teacher's preferred routine until everyone follows it", "Have students memorize the rules of one competitive activity", "Have students compare class rankings for a single skill"], "Choice, adaptation, and a reason to participate connect competence and confidence to lifelong activity."],
      ["Which evidence directly addresses the social learning goal?", ["A student invites an overlooked partner into the decision and rotates roles as agreed", "A student describes why the team should spread out", "A student changes direction under control", "A student privately reports feeling more confident"], "Observable interaction with teammates measures the social goal. The other examples primarily address cognitive, psychomotor, or affective learning."],
    ],
  },
  {
    id: "motor-learning", code: "0001", title: "Motor learning, movement concepts, and biomechanics",
    focus: "Recognize what limits a movement and select a task, cue, or practice schedule that addresses it.",
    sections: [
      ["From skill to concept", "Locomotor actions move the body through space, nonlocomotor actions happen around a relatively stable base, and manipulative actions control an object. Teach the action, then vary a movement concept deliberately. A low pathway marker modifies spatial demands, while a change from steady to quick movement modifies effort. A change from working alone to mirroring a classmate modifies relationships."],
      ["Practice, feedback, and transfer", "Predictable practice can help a beginner establish a movement sequence. Later, varying the distance, speed, or decision improves practice for the conditions in which the skill will be used. Feedback on the movement pattern gives knowledge of performance. Feedback about the result gives knowledge of results. Check retention later and transfer in a changed task before concluding that a successful rehearsal reflects durable learning."],
      ["Explain visible changes with mechanics", "Stability often improves when the base widens and the center of mass stays low over it. A longer moment arm increases torque for the same applied perpendicular force. Giving with a moving object extends the time over which its momentum changes, reducing average stopping force. Choose the principle that explains the observed change in a specific task."],
    ],
    shared: ["concept-1-a-2", "concept-3-a-3"],
    application: "A student catches a large ball when the trajectory is predictable. During the next task, vary only the toss height. Ask the student to identify the trajectory before reaching. On another day, check whether the student can adjust in a cooperative game.",
    questions: [
      ["Which observation gives the strongest evidence of transfer?", ["A student adapts a practiced catch to a different ball and trajectory in a new game", "A student catches ten identical tosses after each receives a cue", "A student repeats the instructor's catching cues", "A student chooses the practice partner they used yesterday"], "Transfer requires applying the skill in a changed context."],
      ["A student keeps the same zigzag pathway and travels with lighter steps. Which concept changed?", ["Effort", "Relationship", "Pathway", "Level"], "Force is an effort variable. The pathway stayed fixed."],
    ],
  },
  {
    id: "game-families", code: "0002", title: "Game families, tactics, and small-sided instruction",
    appliedReading: ["tactical-understanding-in-physical-education", "teaching-games-for-understanding-and-small-sided-games"],
    focus: "Identify a tactical problem and use rules or equipment to give students repeated chances to solve it.",
    sections: [
      ["Territorial and invasion games", "In soccer, flag football, field hockey, basketball, and similar games, teams try to enter or use defended space. Off-ball players create support by becoming visible in a passing lane, maintaining width, or moving behind a defender. Defenders protect valuable space and decide when to pressure or cover. A small-sided task with an end zone can expose these choices without the complexity of a full game."],
      ["Net and wall games", "In volleyball, badminton, pickleball, table tennis, and tennis, players manage recovery position, depth, direction, and open space. The shot appropriate for a late, off-balance player can differ from a shot appropriate when the player is balanced and the opponent is displaced. Teach recovery and court awareness with a short-court rally, then add scoring for placing a ball into open space."],
      ["Striking, fielding, target, and individual pursuits", "Fielders in softball or cricket decide where a play is possible and who backs it up. Batters balance placement and risk. In target tasks such as putting or archery, accuracy and force control matter. In individual pursuits such as track, cycling, and swimming, teach pacing, technique, and setting-specific safety. Read the question for the stated goal when an activity can fit more than one teaching context."],
    ],
    shared: ["concept-1-a-7"],
    application: "In three-on-three soccer, the ball carrier repeatedly sees two teammates standing behind one defender. Set a temporary wide scoring gate and pause to ask each off-ball player how to create a second passing option. Restore normal scoring after students consistently create angles and transfer the tactic.",
    questions: [
      ["Which rule best creates practice in off-ball support during a territorial game?", ["Require a receiver to enter an open side channel before the team can score", "Give points for the hardest shot from a stationary position", "Allow only the strongest player to receive in the scoring area", "Increase the number of defenders while narrowing the field"], "The channel creates a reason to move and become an available receiver. The task can later be played without that constraint."],
      ["In a net game, an opponent moves wide to return a shot. What should a balanced player look for first?", ["Open space that the opponent will have difficulty covering on the next shot", "The precise location of the previous serve", "The opponent's preferred equipment brand", "The side with the most spectators"], "Placing the ball relative to the opponent's recovery position is a tactical decision."],
    ],
  },
  {
    id: "sport-technique", code: "0002", title: "Technique, equipment, rules, and sport etiquette",
    appliedReading: ["invasion-games-rules-and-cues", "net-and-wall-games-rules-and-cues", "striking-and-fielding-games-rules-and-cues", "golf-rules-scoring-and-technique", "target-games-and-outdoor-events-rules-and-cues"],
    videos: ["forearm"],
    focus: "Connect a skill cue to the next practice task, verify applicable rules, and teach safe participation.",
    sections: [
      ["Teach a critical element", "Start with one observable feature tied to the goal. For a forearm pass, establish a steady platform before increasing distance or adding movement. In striking, teach the relationship between contact, implement angle, and intended direction at a stationary target before adding a moving ball. Practice a decision as soon as the skill is stable enough to support it."],
      ["Rules in context", "Distinguish the rule that determines the outcome from a class modification used for instruction. In softball, determine whether a runner is forced to advance before deciding whether touching the base or tagging the runner is required. In tennis, first determine whether the activity is singles or doubles before interpreting a sideline. A modified game can simplify the rules while preserving the tactical problem."],
      ["Equipment, space, and responsibility", "Use implements, balls, and playing areas appropriate for the learner and activity. A softer or slower ball can increase response time. Teach how to retrieve equipment safely and how to self-officiate respectfully. Rotate playing and officiating roles and teach a short protocol for resolving a disputed point."],
    ],
    shared: ["concept-3-a-10", "concept-3-a-8"],
    application: "During an introductory pickleball lesson, use a shorter court and slower ball for cooperative rallies. Establish boundaries and safe spacing, teach students to make and acknowledge a line call, and then shift the task to directional placement.",
    questions: [
      ["A class can volley a slow toss in place but loses platform control when students have to move. Which progression best targets the difficulty?", ["Use a predictable short lateral toss and increase the distance after students stabilize their platform", "Switch directly to a regulation match with full serves", "Ask students to hit harder while standing still", "Score only the longest pass in a whole-class competition"], "The lateral toss adds one movement demand while keeping the ball flight predictable."],
      ["What is the best reason to specify singles or doubles before evaluating whether a tennis ball landed in?", ["The format determines which sideline applies during the rally", "The format changes whether players may use a forehand", "Only doubles courts have a baseline", "The format determines whether games use an implement"], "Singles and doubles use different rally widths. A clear format makes the rule application possible."],
    ],
  },
  {
    id: "dance-and-cooperation", code: "0003", title: "Rhythms, dance, cooperative tasks, and challenges",
    appliedReading: ["dance-fitness-and-tumbling-cues"],
    focus: "Design movement tasks that make rhythm, cooperation, and participation observable.",
    sections: [
      ["Rhythmic movement", "Beat is the steady pulse. Tempo is the rate of the pulse. Accent is an emphasized beat or action. A movement phrase organizes actions into a repeatable sequence. Begin with marking the beat, then combine a short pattern with a change in level, pathway, or partner relationship. Use a visible count or demonstration when a music-only cue creates a barrier."],
      ["Cooperative design", "A cooperative challenge gives partners or groups a shared goal and requires meaningful contributions. Assign roles such as planner, mover, equipment manager, or observer when they serve the objective, and rotate them so students practice multiple responsibilities. Let groups try a reasonable strategy, discuss evidence, and revise the plan."],
      ["Challenge and belonging", "Give students choices among genuinely useful levels of challenge. A floor-level route and a different movement option can address the same balance or sequencing objective. Assess communication, planning, or movement quality against stated criteria. Use a debrief to connect inclusion, leadership, and persistence to future participation."],
    ],
    shared: ["concept-2-a-5"],
    application: "Groups build an eight-count phrase with a level change. Each member proposes an action. The class performances are scored for keeping a steady pulse and completing the phrase together. After one rehearsal, groups identify a timing problem and revise one transition.",
    questions: [
      ["Which change increases tempo while preserving the movement phrase?", ["Repeat the same eight actions using a faster steady beat", "Add four new actions using the same beat rate", "Replace the final action with a low-level shape", "Emphasize the first beat more strongly"], "Tempo is the rate of the beat. The movement sequence can remain the same."],
      ["Which task structure most directly creates shared responsibility?", ["Rotate roles and ask each member to contribute an idea before the group revises its solution", "Let the most experienced student make every decision", "Award one point for the single fastest performer", "Ask groups to race and eliminate students whose first attempt fails"], "Rotating roles and requiring contributions creates opportunities for meaningful participation."],
    ],
  },
  {
    id: "outdoor-and-aquatic", code: "0003", title: "Outdoor recreation, aquatics, and managing challenge",
    appliedReading: ["swimming-stroke-identification-and-sequencing", "adapted-recreation-and-community-participation"],
    focus: "Match activity organization to hazards, participant readiness, and the learning goal.",
    sections: [
      ["Plan outdoor instruction", "An outdoor task combines movement with environmental decisions. For example, a campus navigation lesson can develop route choice and pacing when students compare a map with visible landmarks. Set a boundary and check-in procedure, confirm an accessible route, and teach what to do if a landmark or checkpoint is missed before students depart."],
      ["Aquatics and progression", "Water orientation, breathing, floating, propulsion, and stroke refinement are different stages of instruction. Use a supervised setting and match the task to assessed readiness and facility rules. Teach students to recognize where entry, exit, depth changes, and supervision apply. Separate the PE objective from any assumption that prior informal swimming establishes readiness."],
      ["Individual and team challenge", "Use an explicit objective such as selecting a safe route, communicating a sequence, or managing pace. Offer a lower-complexity route or an alternative way to demonstrate that objective. Identify hazards and equipment requirements before increasing complexity and use applicable facility procedures and qualified personnel for higher-risk activities."],
    ],
    shared: ["concept-3-a-8"],
    application: "Provide groups with two campus navigation routes of different physical demands. Ask them to identify the accessible route that still meets the landmark-reading objective, justify their choice, and use the same check-in procedure on both routes.",
    questions: [
      ["Which change preserves the main objective for a student who cannot use a stair route during map reading?", ["Set a step-free route with equivalent map decisions and the same evidence criteria", "Assign the student to observe every group from the gym", "Provide the route answers and waive all checkpoints", "Score the student only on travel speed"], "An equivalent route allows the student to practice and demonstrate navigation."],
      ["Which evidence should guide the assignment of an introductory aquatics task?", ["An assessment of the learner's demonstrated readiness within facility and supervision procedures", "The learner's grade level alone", "The confidence of the learner's friend", "The most difficult task available at that time"], "Instruction depends on demonstrated water competence and setting-specific safety."],
    ],
  },
  {
    id: "exercise-science", code: "0004", title: "Body systems, energy, and exercise adaptation",
    videos: ["muscles"],
    focus: "Explain what supports movement and distinguish an immediate response from a training adaptation.",
    sections: [
      ["Body systems work together", "The nervous system recruits and coordinates muscles. Muscles pull on bones through tendons, creating movement and controlling external loads. The respiratory system exchanges gases, and the circulatory system delivers oxygen and transports carbon dioxide. During controlled lowering from a step, the knee flexes while the knee extensors lengthen under tension to regulate the descent."],
      ["Energy systems overlap", "Immediate stored energy supports very short high-power efforts. Glycolytic contribution can rise during sustained high-intensity activity. Oxidative metabolism supplies much of the energy in prolonged efforts, with the mix influenced by duration and intensity. Explain which contribution is relatively greater in the scenario, since the pathways work together."],
      ["Acute response and long-term change", "At the start of a run, heart rate, ventilation, and blood flow to working muscle increase. Over time, aerobic training can allow the same submaximal workload to be handled at a lower heart rate. A useful comparison holds the task or workload steady. Physical activity can also support stress management and well-being when students find the activity manageable and meaningful."],
    ],
    shared: ["concept-1-a-5", "concept-1-a-4"],
    application: "A student checks pulse after the same walking circuit in September and November. Compare pace, duration, and testing conditions before interpreting a lower pulse. Use the result as one piece of evidence about changing workload and perceived effort.",
    questions: [
      ["Which observation most clearly illustrates a training adaptation?", ["After several weeks, a student completes an identical submaximal circuit at a lower heart rate under comparable conditions", "A student's heart rate rises during the first minute of one jog", "A student breathes faster immediately after a sprint", "A student becomes warmer during today's warm-up"], "The repeated, comparable assessment shows a change after weeks of training."],
      ["When a student slowly descends from a step, which action controls knee flexion?", ["Knee extensors lengthen while producing tension", "Knee extensors shorten while producing tension", "The knee joint stops moving while gravity changes", "The respiratory muscles extend the knee"], "The quadriceps can act eccentrically while controlling the descent."],
    ],
  },
  {
    id: "training-principles", code: "0004", title: "Fitness components, FITT, and activity design",
    focus: "Identify the main physical demand and change the training variable that matches the goal.",
    sections: [
      ["Health-related and skill-related fitness", "Health-related components include cardiorespiratory endurance, muscular strength, muscular endurance, flexibility, and body composition. Skill-related components include agility, balance, coordination, power, reaction time, and speed. A single activity can draw on several components. Identify the component most directly demanded or measured by the stated task."],
      ["Specify the training dose", "Frequency is how often. Intensity is how demanding. Time is how long. Type is what activity. Specificity matches the task to the desired adaptation. Overload provides a stimulus beyond the current accustomed demand, while progression manages how that demand changes over time. A warm-up can gradually prepare the movements used in the main task."],
      ["Choose the right evidence", "Perceived effort or the talk test can be used to monitor aerobic effort during an activity. A flexibility task should relate to the relevant joint or movement. A repeated submaximal movement typically emphasizes endurance, whereas a single high-force effort emphasizes strength. Use age-appropriate practices and compare the results with the objective and measurement protocol."],
    ],
    shared: ["concept-3-a-4"],
    application: "Two students want improved cardiorespiratory endurance but prefer different activities. They can choose brisk walking or cycling and monitor equivalent levels of effort. After they can sustain the initial duration consistently, each revises one FITT variable and explains the change.",
    questions: [
      ["Which change adjusts frequency only?", ["Add a fourth weekly walk at the same pace and duration", "Walk the same three days at a faster pace", "Extend the same three walks by five minutes", "Replace all three walks with cycling sessions"], "The number of sessions increases, while the other FITT variables stay fixed."],
      ["Which task most directly assesses agility?", ["Respond to a visual cue and change direction under control", "Hold a stationary stretch at the shoulder", "Sustain a low-intensity walk", "Maintain balance standing motionless on one foot"], "Agility involves changing movement or direction efficiently in response to a demand."],
    ],
  },
  {
    id: "fitness-planning", code: "0005", title: "Fitness assessment and individualized plans",
    appliedReading: ["high-school-lesson-case-personal-fitness-planning"],
    focus: "Use baseline evidence and practical constraints to select a goal, plan follow-up, and interpret progress.",
    sections: [
      ["Move from evidence to a goal", "Start with the assessment protocol and what the result actually measures. Establish a realistic goal tied to that evidence and the student's activity interests. Specify frequency, duration, and how the student will monitor effort. A useful goal is observable and has a date for checking progress."],
      ["Interpret repeated measures", "Compare the same protocol under similar conditions and consider practice, motivation, and daily variability. A criterion-referenced report compares performance with a defined benchmark. A norm-referenced report compares it with a reference group. Use private communication and connect feedback to a specific next action."],
      ["Plan for access and sustainability", "Ask about time, cost, transportation, equipment, and accessibility. Offer several activities that develop the same fitness component and have the learner choose a feasible option. When progress stalls, look first at whether the plan was practical, what was actually completed, and how consistently the measure was collected."],
    ],
    shared: ["concept-3-b-3", "concept-3-b-6"],
    application: "A student chooses three 15-minute brisk walks each week and records effort using the talk test. They review the log after two weeks. If transportation blocks the original route, identify a safe accessible route near school or home and preserve the goal.",
    questions: [
      ["A student's endurance score rises after a second test was conducted with a different protocol. What should the teacher do first?", ["Check protocol comparability before interpreting the difference or revising the plan", "Conclude that the student's endurance improved by the exact score difference", "Use the score to rank the class publicly", "Increase every FITT variable at the same time"], "A protocol change can change the meaning of the result. Comparable evidence supports interpretation."],
      ["A student has no access to the fitness facility used in a sample plan. What revision best supports the same aerobic goal?", ["Select a feasible local activity at the intended duration and effort", "Keep the facility-based activity and require missed sessions to be made up", "Replace aerobic activity with a flexibility-only routine", "Remove the monitoring method from the plan"], "Adapt the type and setting while preserving the training goal and a way to monitor it."],
    ],
  },
  {
    id: "nutrition-and-habits", code: "0005", title: "Nutrition, health information, and sustainable habits",
    focus: "Connect nutrition, activity, and well-being while evaluating claims and supporting realistic student choices.",
    sections: [
      ["Nutrients in a PE context", "Carbohydrates are a readily available source of energy for activity. Fats also contribute energy and serve other physiological roles. Protein supports tissue growth and repair. Vitamins, minerals, and water serve regulatory and structural functions. Connect these concepts to varied choices, access, and needs across the day, using current public health guidance when teaching specifics."],
      ["Evaluate the claim and the source", "Separate an advertised claim from the supporting evidence. Check who produced it, whether the author has relevant expertise, what was measured, and whether the evidence applies to the intended audience. An individual testimonial can be sincere while offering little evidence that a product caused a reliable outcome."],
      ["Habits and social influences", "Peers, families, cultural practices, schedules, and marketing affect options. Ask students to describe a barrier and choose one manageable strategy. When discussing body composition, use private, respectful language and connect instruction to functioning, participation, and health behaviors. Avoid inferring a student's habits or fitness from appearance."],
    ],
    application: "Compare a sponsored post promising one food will transform athletic performance with a public health resource. Have students identify the claim, sponsorship, supporting evidence, and an accessible question they can investigate about their usual activity or nutrition habits.",
    questions: [
      ["Which question best checks whether an advertisement's fitness claim is supported?", ["What outcome was measured, in whom, and how did the result compare with an appropriate comparison group?", "How many times was the advertisement shared?", "Does the presenter wear professional-looking equipment?", "Did the company put the claim in large print?"], "The measured outcome, population, and comparison help establish what the evidence can support."],
      ["Which assignment most directly supports a sustainable habit?", ["Identify one barrier, choose an accessible change, and review how it worked after two weeks", "Require everyone to follow the same expensive activity program", "Rank students' meals from best to worst in public", "Evaluate success by comparing changes in classmates' appearance"], "An accessible change with a review date gives students a meaningful opportunity to build and monitor a habit."],
    ],
  },
  {
    id: "social-learning", code: "0006", title: "Self-management, social responsibility, and motivation",
    focus: "Plan activity experiences that build persistence, decision-making, and responsible interaction.",
    sections: [
      ["Self-management and motivation", "Support students in choosing an appropriate challenge and monitoring progress toward a personal criterion. A learner who understands how to adjust a task can experience control and see improvement. Use feedback tied to a decision or movement and give time for a retry. Provide private ways to discuss confidence, stress, and perceived barriers."],
      ["Teach responsibility explicitly", "Examples of observable criteria include rotating roles on cue, requesting clarification respectfully, and using an agreed process to settle a disagreement. Model them, rehearse them in small groups, observe them during movement, then invite brief reflection. An activity that places students on a team gives an opportunity to practice social skills when those expectations are taught."],
      ["Connect reflection to decisions", "Use a debrief to ask what happened, what evidence supports an interpretation, and what the group can change. Include social and cultural awareness by making room for different experiences and by evaluating who has access to practice, who speaks, and whose ideas shape decisions. A classroom participation pattern can reflect peer norms, perceived competence, or previous opportunities."],
    ],
    shared: ["concept-2-a-2", "concept-2-a-5"],
    application: "After a small-sided game, ask each team to count how many teammates received a pass during two rounds. Students identify the participation pattern and test a change to spacing or communication. Compare the new distribution and ask who could contribute more easily.",
    questions: [
      ["Which debrief most explicitly develops critical thinking?", ["Compare the evidence from both trials, explain why a change helped or hurt, and propose one revision", "Name a favorite activity from the lesson", "Repeat the equipment storage directions", "List teammates by order of finishing"], "Students interpret evidence, form a judgment, and use it to justify a revision."],
      ["A student avoids a challenge because classmates make public comparisons. Which first instructional change best supports self-management?", ["Offer a choice of appropriate difficulty and use a private individual progress criterion", "Post rankings more frequently", "Require the student to attempt the hardest version before practicing", "Have the whole class vote on the student's readiness"], "Choice and private criteria support self-monitoring and reduce an identified participation barrier."],
    ],
  },
  {
    id: "program-design", code: "0007", title: "Standards, unit planning, and WSCC",
    focus: "Connect standards, measurable evidence, and instruction to a broader school approach to health and learning.",
    sections: [
      ["Plan backward from evidence", "Begin with the applicable standard and describe what a successful learner will demonstrate. Specify the behavior, conditions, and criterion. Then design practice that prepares students for that evidence by teaching prerequisites, adding complexity, and checking progress. Evaluate materials for alignment, developmental suitability, access, and safety."],
      ["Understand the standards references", "Pearson's public correlation table maps the framework to SHAPE America's 2013 K–12 standards and the 2017 initial teacher education standards. SHAPE America's 2024 K–12 standards use grade-span learning indicators. Read each set in its own terminology, and use the applicable state standards when planning for a particular school."],
      ["Whole School, Whole Community, Whole Child", "WSCC connects learning with student health through coordination across the school, families, and wider community. PE and physical activity are part of the model. Ask which partners can change an identified barrier and how the school will evaluate the effect. A classroom activity can contribute even more when families and school or community partners help make participation feasible."],
    ],
    shared: ["concept-3-a-7", "concept-4-a-4"],
    application: "For Grade 7 territorial games, set an objective of creating a visible passing lane on four of five opportunities in a three-on-two task. Provide an observation checklist and review results. If students also lack accessible opportunities to be active after school, work with families and community program staff to identify barriers and accessible options.",
    questions: [
      ["Which objective best aligns with observing off-ball support?", ["In a three-on-two game, the student moves to an available passing lane on four of five opportunities", "The student understands soccer by the end of the unit", "The student completes twenty isolated kicks", "The student names three rules about restarts"], "The objective specifies an observable behavior, condition, and criterion for the intended tactic."],
      ["Which response best reflects the WSCC approach to limited student activity outside class?", ["Involve families, school staff, and community partners in identifying barriers and coordinating options", "Increase the weight of the final written PE exam", "Assign a daily workout without checking home or neighborhood access", "Use an interschool competition to select the already active students"], "WSCC coordinates partners and environments to support student health and learning."],
    ],
  },
  {
    id: "inclusive-teaching", code: "0007", title: "Differentiation, accommodations, and accessible instruction",
    videos: ["adaptPE"],
    focus: "Identify the barrier, preserve the learning goal, and decide what evidence will show whether a support worked.",
    sections: [
      ["Differentiate by changing the task demand", "Scaffolding supplies temporary support that can be faded as a student becomes independent. Tiering provides different levels of complexity around the same objective. Vary a constraint such as distance, object speed, target size, defender pressure, or practice space. Decide which variable matters for the barrier and change one when possible so the result is interpretable."],
      ["Make directions and demonstrations accessible", "Use a brief cue, a clear demonstration, and a visual or tactile reference as appropriate for the learner. Use a check for understanding that asks the student to show the task or identify the next action. A student who understands a concept but has limited English proficiency may demonstrate it through pointing, modeling, or a diagram when speaking English is outside the objective."],
      ["Use accommodations and support plans", "Review the student's applicable plan and collaborate with designated staff. Select supports around meaningful participation and monitor their effect. For example, a different signal or slower object can remove an access barrier while preserving the movement decision. Choose technology that improves access or evidence collection and evaluate whether it works in the real instructional setting."],
    ],
    shared: ["concept-3-b-8", "concept-2-b-3"],
    application: "For a receiving lesson, offer a rolling ball, predictable low toss, or short dynamic feed. Use the same criterion where appropriate: align with the incoming object and secure it under control. Model each task and use quick observations to adjust the student's next practice condition.",
    questions: [
      ["A student follows a demonstration but misses a multistep verbal direction in a noisy gym. What should the teacher try first?", ["Pair short directions with a visible demonstration or sequence card and check by having the student show the task", "Repeat the entire direction faster so practice can begin", "Lower the assessed movement criterion", "Remove the student from the group task"], "The change addresses access to the directions and retains the performance goal."],
      ["Which example shows tiering around one learning goal?", ["Offer several levels of defender pressure while all students practice finding a passing lane", "Ask different groups to study unrelated subjects during the same unit", "Have all students perform exactly the same drill regardless of their readiness", "Assign a separate written grade to every student who chooses an easier ball"], "Each variant changes complexity while preserving the shared tactical goal."],
    ],
  },
  {
    id: "assessment-decisions", code: "0007", title: "Assessment, feedback, and instructional decisions",
    appliedReading: ["rubrics-rater-calibration-and-bias"],
    focus: "Choose evidence that matches the learning goal and use it to decide what should happen in the next lesson.",
    sections: [
      ["Match the tool to the goal", "Use observation or video for performance, a short explanation or diagram for tactical reasoning, and a specific interaction checklist for social behavior. Use a rubric when quality has meaningful levels. Teach students how to recognize a criterion before asking them to assess themselves or a partner."],
      ["Use results for a purpose", "A formative check guides an adjustment during learning. A summative judgment documents achievement after instruction. The same rubric can serve either purpose. Compare evidence across more than one opportunity when performance varies, and consider whether the task measures the target with minimal influence from unrelated skills."],
      ["Close the loop", "Name an observed feature, give one workable cue or task change, and watch the retry. Look for patterns across a group and respond at the right level. Some students may need a better demonstration, several may benefit from a simpler practice task, and others may need transfer practice instead of more isolated repetitions."],
    ],
    shared: ["concept-3-b-4", "concept-3-b-7"],
    application: "A basketball checklist shows most students can deliver a pass accurately in pairs but few move after passing in a game. Review one give-and-go example, practice a three-on-two task, and reobserve movement after passing. The next lesson addresses the tactical problem shown by the evidence.",
    questions: [
      ["A teacher records serve accuracy midway through a unit and uses results to assign different practice distances. What is the primary purpose?", ["Formative assessment", "Summative assessment", "Norm-referenced grading", "Schoolwide program evaluation"], "The teacher used evidence to adjust the next learning task."],
      ["Which assessment most directly measures cognitive understanding of a team tactic?", ["Ask students to mark a useful supporting position on a game diagram and justify it", "Count how many passes each student completes in a stationary drill", "Record how long each student can jog", "Ask students how confident they feel about the unit"], "The diagram and explanation show tactical reasoning with minimal dependence on motor execution."],
    ],
  },
  {
    id: "risk-and-responsibility", code: "0008", title: "Risk management, student rights, and emergency planning",
    appliedReading: ["safety-injury-prevention-and-emergency-planning"],
    focus: "Reason from foreseeable hazards and follow school procedures while protecting access and privacy.",
    sections: [
      ["Prevention starts before activity", "Inspect surfaces, equipment, traffic patterns, and access. Identify the actions students will take and where they will wait, move, or retrieve objects. Teach the safety procedure before play and supervise where the risk is greatest. Document and address conditions through the school's procedures."],
      ["Emergency planning and response", "Know the site's emergency action plan, where communication and emergency equipment are located, and how roles are assigned. Practice how staff will supervise the class and direct responders. Use trained personnel, current school protocols, and authoritative first-aid guidance to study condition-specific responses."],
      ["Professional decisions and student rights", "Share individual information through authorized channels and involve school personnel who have a role in services or safety. Follow applicable student plans and school procedures when adapting participation. In an exam scenario about professional care, compare the teacher's prevention, supervision, preparation, and response with the responsibilities described in the situation."],
    ],
    shared: ["concept-1-a-8", "concept-3-b-9"],
    application: "Before a striking activity, the teacher sees that students retrieving balls would cross an active swinging area. Move the waiting and retrieval routes, teach a clear retrieval signal, check the revised setup with students, and supervise the active striking stations.",
    questions: [
      ["What is the most direct preventive response to a foreseeable collision between two active stations?", ["Redesign the traffic and activity zones, teach the revised flow, and supervise it", "Wait to see how students manage the existing arrangement", "Add penalties for students who notice a conflict", "Collect a student survey after the lesson"], "The response changes the physical conflict and teaches a procedure before exposure."],
      ["Which communication method fits an individual student's accommodation information?", ["Use the school's authorized process with personnel who have a role in the student's instruction or support", "Post the name and plan beside the class activity board", "Send the plan to the entire class mailing list", "Ask classmates to explain the plan to a guest observer"], "Authorized communication supports implementation while protecting student information."],
    ],
  },
  {
    id: "advocacy-and-sources", code: "0008", title: "Family partnerships, advocacy, and evaluating claims",
    focus: "Connect students to credible information, community opportunities, and partners who can act on a real need.",
    sections: [
      ["Work with families and partners", "Use two-way communication to learn which barriers families and students experience. Identify school staff or local partners who can help improve access. Explain the learning goal, what students are doing, and how progress is assessed in clear language. Use accessible formats and channels appropriate to the information being shared."],
      ["Evaluate professional and media sources", "Check authorship, expertise, date, intended audience, evidence, and conflicts of interest. Distinguish a marketing claim, a professional recommendation, a school policy, and a research finding. Look for agreement with independent evidence when the claim could affect practice. A source useful for one purpose may have little relevance to another."],
      ["Make resources usable", "When recommending a community, career, or recreation opportunity, examine cost, transportation, prerequisites, scheduling, accessibility, and instructional support. Evaluate uptake and participant feedback before expanding the recommendation. Choose professional learning that addresses an observable teaching need and check the impact after trying it."],
    ],
    shared: ["concept-4-a-3", "concept-4-b-2"],
    application: "Survey families about barriers to after-school movement programs and check provider accessibility directly. Create a short list of feasible options with costs, transportation details, and ways to request support. Invite families to report practical problems so the list can be revised.",
    questions: [
      ["A student cites a sponsored influencer's claim that a training product guarantees better performance. What should students examine first?", ["The sponsoring relationship, relevant evidence for the specific outcome, and whether the evidence applies to them", "The follower count and attractiveness of the video", "The product's color range", "How often classmates have heard the slogan"], "Sponsorship, direct evidence, and applicability help evaluate the claim."],
      ["Which evidence best informs whether a recreation partnership improves access?", ["Participation and feedback from the students the partnership aims to reach, including why others still face barriers", "The number of announcements made about the program", "The number of posters printed", "Whether staff members liked the program's logo"], "Participation and barriers measure whether access changed for the intended students."],
    ],
  },
];

// Original checkpoint items. Keep these separate from the feedback shown in lessons.
const nesCheckpoint = [
  ["0001", "A learner can explain how to land but consistently loses balance after landing. Which next step assesses the skill she still needs to demonstrate?",
    ["Observe successive landings from a manageable height using control and balance criteria", "Ask the learner to define balance in writing", "Ask whether the learner enjoyed the activity", "Record how often the learner takes turns"], "Observation of landings provides psychomotor evidence that a verbal explanation cannot supply."],
  ["0001", "A teacher wants to see whether students retained a practiced sequence. Which check is most appropriate?",
    ["Ask students to perform the same sequence several days later with the practice cues removed", "Give students a cue before every action during the lesson", "Ask students to perform an unrelated sequence immediately", "Ask students to predict their performance before the first attempt"], "A delayed trial of the practiced task checks retention."],
  ["0002", "In a batting game, two fielders regularly chase the same ground ball and leave the base uncovered. What should the next practice emphasize?",
    ["Communicating who fields the ball and who moves to cover or back up the play", "Swinging the bat faster to increase contact speed", "Memorizing the dimensions of the field", "Running directly toward the ball regardless of starting position"], "The recurring problem concerns coordinated fielding roles and coverage."],
  ["0002", "A beginner tennis player meets the ball late during every exchange. Which task is the best immediate progression?",
    ["Use a controlled slow feed to practice earlier preparation and contact in front", "Start a regulation match with faster serves", "Practice serving harder from behind the baseline", "Add distance before practicing contact timing"], "A predictable feed isolates earlier preparation and gives time to practice the contact point."],
  ["0003", "A dance group loses synchronization during a pathway change. Which adjustment best preserves the lesson goal while isolating the problem?",
    ["Keep the movement phrase and rehearse the transition at a slower steady pulse", "Replace the phrase with a short fitness circuit", "Remove the pathway change and the movement phrase", "Speed up the music and have one student finish first"], "Slowing the tempo preserves the phrase and makes the transition easier to coordinate."],
  ["0003", "A team challenge requires every student to explain part of the solution. What organization best supports that requirement?",
    ["Assign complementary roles, rotate them, and have each member explain one decision", "Have one elected leader do all the explaining", "Give roles only to the most confident movers", "Award credit to the first group to finish without reviewing its plan"], "The structure creates a specific contribution for each participant and makes reasoning visible."],
  ["0004", "Which measure best fits a task designed to develop muscular endurance?",
    ["Number of controlled repetitions sustained at a submaximal load under the same protocol", "Fastest single change of direction after a cue", "Maximum range reached at one joint", "Distance covered by one jump"], "Repeated muscular effort at a submaximal load targets endurance."],
  ["0004", "A student increases walking speed but keeps the same route, duration, and weekly schedule. Which FITT variable is the primary change?",
    ["Intensity", "Frequency", "Time", "Type"], "Walking faster raises the demand while frequency, duration, and mode are held steady."],
  ["0005", "A student can participate in a chosen activity twice each week and wants a baseline for a personal plan. What should the teacher do first?",
    ["Help identify a feasible starting effort and duration and a consistent way to record them", "Assign a daily plan before discussing the student's schedule", "Compare the student with the highest-scoring classmate", "Wait until the end of the term to record any data"], "A consistent baseline tied to available opportunities supports a useful individualized plan."],
  ["0005", "A student wants to compare progress after replacing a ten-minute walk test with a shorter, faster run. What should the teacher explain?",
    ["Different tasks may measure different demands, so repeat a comparable protocol to evaluate change", "Any two timed activities provide identical evidence", "A faster speed automatically means all health-related fitness components improved", "Progress can be established from the student's preferred brand of shoes"], "Comparable conditions and protocols are needed to draw a specific progress inference."],
  ["0006", "A team repeatedly disagrees about whether a catch was controlled. Which teaching strategy best develops conflict-management skills?",
    ["Teach a short process for describing what each student observed, applying the rule, and agreeing how to resume", "Disqualify both teams whenever accounts differ", "Allow only the most skilled student to speak", "Eliminate all decision-making roles for students"], "The process gives learners a structured opportunity to resolve a disagreement themselves."],
  ["0006", "Which observation best shows responsibility during a cooperative PE task?",
    ["A student acknowledges a missed turn and restores the agreed rotation", "A student finishes with the fastest individual time", "A student recites a fitness definition", "A student improves the accuracy of an isolated throw"], "Following and repairing an agreed group process demonstrates responsible behavior."],
  ["0007", "During partner feedback, observers keep scoring based on whether a partner made the basket. The objective is a balanced shooting stance. What should the teacher do?",
    ["Model examples and nonexamples of a balanced stance and have partners score that observable criterion", "Keep the basket count as the only score", "Remove feedback and increase shooting distance", "Give more points to pairs whose scores agree regardless of what they measure"], "Peer assessors need training on the criterion that matches the intended skill."],
  ["0007", "A student can perform a task after a demonstration but cannot follow its written directions independently. Which change preserves the skill objective?",
    ["Provide a visual demonstration sequence and assess performance against the same relevant movement criterion", "Replace the performance task with a longer reading quiz", "Require the student to sit out while classmates practice", "Grade the student on the length of a written response"], "Accessible directions change the means of access while preserving movement evidence."],
  ["0008", "A community program is considering a PE partnership. Which information should the teacher confirm before recommending it to families?",
    ["Who can participate, how students gain access, and what supports, costs, and transportation apply", "How many promotional images are available", "Whether the organization has the shortest name", "Whether every student can attend without discussing their circumstances"], "Checking actual access and supports makes a referral actionable."],
  ["0008", "During a prelesson check, the teacher discovers that part of the planned activity area cannot be supervised from the assigned position. What is the best next step?",
    ["Reconfigure the activity and supervision so the area students use is visible before they begin", "Begin and change the setup if a student complains", "Rely on advanced students to manage the area alone", "Record the problem for next semester and carry on"], "Foreseeable supervision gaps should be addressed before students enter the area."],
];

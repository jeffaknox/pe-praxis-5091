"use strict";

const peThinkingTypes = [
  ["Analytical Thinking", "Compare two passing patterns and explain why one created more open receiving lanes."],
  ["Practical Thinking", "Use the same spacing principle when defenders or boundaries change."],
  ["Creative Thinking", "Design two floor-level movement phrases that meet the same balance and timing criteria."],
  ["Research-Based Thinking", "Review a court diagram, a demonstration, and trial tallies before adapting a strategy."]
];

const peProblemSolvingSkills = [
  ["Abstraction", "Carry the idea of moving out of a defender’s line to a game with different equipment."],
  ["Categorization", "Sort failed possessions into blocked lane, late release, or inaccurate pass."],
  ["Drawing Conclusions and Justifying Solutions", "Recommend a support angle and cite the trial data that favor it."],
  ["Predicting Outcomes", "Predict what will change if the receiver moves diagonally earlier."],
  ["Observing and Experimenting", "Record comparable possessions while changing a single feature of the support movement."],
  ["Improving Solutions", "Keep the support angle and adjust the timing when the defender begins to anticipate it."],
  ["Identifying Relevant Information", "Use the defender’s position and passing distance to judge the lane. Leave team color out of the decision."],
  ["Generating Ideas", "Sketch several legal routes for getting open before choosing two to compare."],
  ["Creating and Designing", "Build a short game in which each player can demonstrate and explain one off-ball decision."]
];

const peThinkingDecisions = [
  [
    "Which comparison would help the group test its prediction about diagonal support?",
    [
      ["Use diagonal support with two defenders, then repeat straight support with one defender.", "Changing defender pressure makes it hard to tell whether support movement affected the lane. Use comparable pressure in both trials."],
      ["Use six starts for each support pattern in the same area with the same defender role.", "Equal starts and similar conditions put the focus on the change in support movement."],
      ["Use the same area for each pattern and compare the number of passes after three minutes.", "Pass totals can reflect restart speed or the number of possessions. Use equal starts and record whether a lane opens for each start."]
    ],
    1
  ],
  [
    "What does the evidence support about the first two rounds?",
    [
      ["Diagonal support created more open lanes in this trial, and execution still needs attention.", "The lane opened five times instead of twice. Only three of those five chances produced a completed pass."],
      ["Diagonal support improved pass execution, so the next round should use a different tactic.", "There were more completions overall, but there were also more open lanes. Observe execution when a lane is already open before attributing the increase to better passing."],
      ["The receiver’s movement had little effect because both rounds still ended with some missed passes.", "Misses can follow a sound movement decision. The clearest difference was the number of lanes that opened."]
    ],
    0
  ],
  [
    "The defender starts closing the outside lane before the receiver cuts. Which next test responds to that change?",
    [
      ["Keep the usual cut timing and have the passer release earlier on every possession.", "An earlier release might help once a lane opens. First check whether the outside lane is still available."],
      ["Keep the diagonal pattern and add a second defender to test it under more pressure.", "Another defender changes the task before the group has examined why its original movement stopped working."],
      ["Compare a shorter inside cut with the outside cut and tally open lanes against the same defense.", "An inside cut tests the newly available space. Comparable starts show whether it gives the passer a usable option."]
    ],
    2
  ]
];

function peThinkingLesson(isNes) {
  const companion = isNes
    ? ["#lesson/teaching-games-for-understanding-and-small-sided-games", "Praxis 5091 Teaching Games for Understanding"]
    : ["#nes/lesson/reflection-and-critical-thinking", "NES 516 Reflection, Decision-Making, and Critical Thinking"];
  const introduction = isNes
    ? "Ask students to make a decision, show what they noticed, and use the result to decide what to try next. Brief reflection lets them change the next repetition while the problem is still fresh."
    : "In Teaching Games for Understanding, a modified game gives students a tactical problem. Pause to hear their reasoning, rehearse a skill when execution limits a sound tactic, and replay the game to check for transfer.";
  return `<section class="subsection reading-block" id="pe-thinking-and-problem-solving">
    <h2>Teach Critical Thinking and Problem Solving in PE</h2>
    <p>${introduction}</p>
    <h3>Recognize Reasoning During Movement</h3>
    <p>Charlotte Humphries uses <dfn>critical motor thinking</dfn> for the reasoning that goes into solving a movement problem. A receiver who changes direction when a defender closes a lane can show understanding in motion. Ask the receiver to point out the defender and trace the route they considered. A passer can spot an open lane and still mistime the pass. Record the decision separately from its execution.</p>
    <p><dfn>Critical thinking</dfn> is the reasoning students use to weigh evidence and choose an approach. <dfn>Problem solving</dfn> puts that reasoning to work by testing or improving a solution. When a student tries a new passing angle and uses the outcome to decide what to change next, the test feeds the next decision. Teach unfamiliar safety procedures directly, then let students make choices within those limits.</p>
    <p>Naming a cue draws on recall. Explaining why it works shows understanding. Choosing it under changing conditions shows application. Identifying where a play broke down calls for analysis. Defending a revision with trial evidence calls for evaluation. Designing a new play or movement phrase calls for creation. New learners can compare two concrete options, then point to a marker or demonstrate their choice. Expand the options as they gain experience.</p>
    ${depthTable(["Four Types of Thinking", ["Type", "What Students Do in PE"], peThinkingTypes])}
    <h3>Turn One Activity Into a Sequence</h3>
    <p>In a three-on-one keep-away game, students aim to create an open passing lane off the ball and explain how the defender’s position shaped the choice. Mark the area, set a no-contact rule, and rotate roles after paired trials. A fifth student briefly keeps the tally before rotating into play.</p>
    <ol>
      <li>Identify the problem. Ask the passer where the defender blocked the direct pass. Have a receiver mark two legal places to move.</li>
      <li>Predict and plan. Decide which route will open a lane. For each start, tally whether the defender is clear of the line from passer to intended receiver when the passer releases or signals the intended pass.</li>
      <li>Apply the plan. Run six starts per pattern with the same players, boundaries, and initial defender position. Record whether a lane opens and whether a pass through it reaches the receiver.</li>
      <li>Compare and evaluate. Invite the observer, receiver, and passer to explain the same attempt from their positions. Compare the results with the prediction and another group’s approach.</li>
      <li>Improve and retest. Change one feature, such as cut timing. When the defender begins closing the outside lane, ask students to adapt the idea to that new situation.</li>
    </ol>
    ${depthTable(["Results From Two Six-Start Trials", ["Support Pattern", "Open Lanes", "Passes Completed Through an Open Lane"], [
      ["Straight Toward the Passer", "2 of 6", "1 of 2"],
      ["Diagonal Away From the Defender", "5 of 6", "3 of 5"]
    ]])}
    <p>The diagonal route produced three more open lanes in this sample. Two passes still failed after the lane opened. Watch for late release, poor direction, or a receiving error before choosing a skill cue. Have some groups reverse the order so one pattern does not always benefit from going second.</p>
    ${depthDecisionLab(peThinkingDecisions)}
    <h3>Give Students Decisions to Make</h3>
    <ul>
      <li>During a strategy break, ask each team member for one observation. Choose a change together and test it as play resumes.</li>
      <li>Have partners compare two ways to send a ball to a target, write a short cue, and see if another student can use it.</li>
      <li>Have students design a floor-level gymnastics or dance phrase with a controlled transition and a clear finish. Ask them to revise it after peer observation.</li>
      <li>Rotate the peer coach role. The coach names one specific success, offers one cue, and describes what changed after the replay. The performer says which cue they tried and what they noticed.</li>
    </ul>
    <p>Model a think-aloud using a visible criterion, set clear limits on the movement task, and give students time to explore. Wait after asking a question. Follow up with “Where was the defender when you decided?” or “What would make you change your mind?” Invite a spoken answer, a diagram, or a demonstration. During closure, collect a response from each student so one spokesperson’s answer does not stand in for the group.</p>
    <details class="subsection extra-reading"><summary>Try Guided Discovery in a Balance Lesson</summary>
      <p>Set the goal of holding a stable shape for three seconds. Demonstrate the floor-level options and how to step out safely. On a clear, nonslip surface, have learners predict which of two comfortable foot positions will help them hold the same shape. Keep the hold time and arm position consistent. A partner records whether the learner holds the position without shifting a foot. Use an accessible base-of-support choice, such as hand placement in a stable seated position, when that allows a learner to investigate the same idea.</p>
      <p>After two trials in each position, ask what changed and what stayed the same. A wider base may help in the direction it extends, but learners may find that a stance becomes uncomfortable when widened too far. Have each student choose a stable start for a new floor-level movement and explain which observation informed the choice.</p>
      <p><dfn>Metacognition</dfn> means noticing and adjusting how you think or learn. Ask, “What did you watch for when you made your prediction? Which observation made you keep or revise it?” How students answer helps you tell whether they used a criterion they can apply again.</p>
    </details>
    <details class="subsection extra-reading"><summary>Problem-Solving Skills and PE Examples</summary>
      ${depthTable(["Problem-Solving Skills in Practice", ["Skill", "What to Look For"], peProblemSolvingSkills])}
    </details>
    <h3>Apply the Sequence to a Personal Fitness Plan</h3>
    <p>A student planned a 20-minute activity session after school, but the gym closes early and only 12 minutes are available. Propose two ways to keep working toward the aerobic activity goal. Choose one, explain the trade-off, and name a measure the student could track across two comparable sessions.</p>
    <details><summary>Compare With a Model Response</summary>
      <p>The student could walk briskly on an available route or try a short indoor stepping session if space is available. The walk takes little setup. Stepping is easier to repeat in poor weather. I would plan a gradual start and record the minutes spent walking at an effort where conversation is possible but singing is difficult. I would repeat the same measure next time and use time, access, and preference to decide whether to keep this option.</p>
    </details>
    <h3>Check What Each Student Learned</h3>
    <p>Choose the grade-level standard and set a measurable target. For example, when a teammate gains possession in a modified game, each student moves to an open position that offers a usable pass in at least three of four observed opportunities. At closure, ask each student to explain one choice using an observation from play. Track pass execution separately when deciding who needs a passing or receiving cue.</p>
    ${depthTable(["Sample Individual Record", ["Learner", "Four Observed Opportunities", "Support-Position Result"], [
      ["A", "Open, open, blocked, open", "3 of 4. Meets the movement criterion."],
      ["B", "Blocked, open, blocked, open", "2 of 4. Recheck after practice."]
    ]])}
    <p>If the team’s passing improves but Learner B still stops behind the defender, ask B to show both support options on a court diagram. In the next round, begin with slower defender pressure and check whether B moves when a teammate gains possession. Score B’s explanation separately from the movement tally. In a lesson plan, mark when students propose options, examine evidence, and revise. Specify what you’ll collect so an observer can locate the Thinking and Problem Solving work discussed in the Tennessee TEAM course materials.</p>
    <details class="subsection extra-reading"><summary>Plan a Lesson and Check Your Design</summary>
      <p>Choose a PE activity you already teach. Write one measurable objective and a short movement task that gives students a real choice. Plan where you’ll explicitly teach two types of thinking, give students practice in three problem-solving processes, and collect evidence from each learner. Identify one way to make the task accessible while preserving the objective.</p>
      <p>For a model, plan a three-on-three basketball lesson on supporting the passer. Have students sketch two safe ways to get open (creative thinking and generating ideas), predict which will work against the defense, and compare the same tally across short trials (analytical thinking and observing and experimenting). Reserve time to replay one revision. Let students trace a route, indicate it with a marker, or explain it aloud during the strategy break. During play, look for the same support decision with each student’s available movement options.</p>
    </details>
    <details class="subsection extra-reading"><summary>Sources and Related Study</summary>
      <ul class="refs">
        <li>Jeff Knox, <cite>Thinking &amp; Problem Solving in PE</cite>, class presentation and presenter notes.</li>
        <li><cite>Teaching Critical Thinking and Problem Solving in Physical Education</cite>, companion course reading.</li>
        <li>Charlotte Humphries (2014), <cite>Critical Thinking in Physical Education</cite>, <i>Strategies</i>, 27(5), 18–21. ${link("https://doi.org/10.1080/08924562.2014.938877", "Publisher Record")}</li>
        <li><a href="${companion[0]}">${companion[1]}</a></li>
      </ul>
    </details>
  </section>`;
}

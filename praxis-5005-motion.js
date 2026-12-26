"use strict";

const praxis5005RelativeMotionVideo = "https://www.khanacademy.org/science/ap-college-physics-1/xf557a762645cccc5%3Akinematics/xf557a762645cccc5%3Ascalars-and-vectors-in-1d/v/intro-to-relative-velocity-class-11-india-physics-khan-academy?t=324";

function praxis5005MotionPath() {
  return `<figure class="panel subsection math-figure">
    <figcaption>Same Trip, Two Measurements</figcaption>
    <svg viewBox="0 0 400 172" style="display:block;width:100%;max-width:38rem" role="img"
      aria-label="East is right. Travel starts at 2 meters, reaches 11 meters, and ends at 5 meters. Displacement points from 2 to 5 meters.">
      <defs>
        <marker id="motion-arrow-east" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#246070"/></marker>
        <marker id="motion-arrow-west" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#9c5222"/></marker>
      </defs>
      <rect width="400" height="172" rx="12" fill="#f0f6f8"/>
      <g stroke="#4f6673" stroke-width="1.5"><path d="M32 109H368"/><path d="M32 103v12 M88 103v12 M172 103v12 M340 103v12"/></g>
      <g fill="#173647" font-family="system-ui,sans-serif" font-size="13" text-anchor="middle">
        <text x="32" y="134">0 m</text><text x="88" y="134">2 m</text><text x="172" y="134">5 m</text><text x="340" y="134">11 m</text>
        <text x="214" y="28">Leg 1 · 9 m east</text><text x="258" y="68">Leg 2 · 6 m west</text><text x="280" y="161">East is positive →</text>
        <text x="107" y="161">Net · 3 m east</text>
      </g>
      <g fill="none" stroke-width="2.5">
        <path d="M88 43H334" stroke="#246070" marker-end="url(#motion-arrow-east)"/>
        <path d="M340 81H178" stroke="#9c5222" marker-end="url(#motion-arrow-west)"/>
        <path d="M88 143H165" stroke="#246070" stroke-dasharray="5 3" marker-end="url(#motion-arrow-east)"/>
      </g>
    </svg>
    <p>The solid arrows trace the path. The dashed arrow joins the starting and ending positions.</p>
  </figure>`;
}

function praxis5005MotionLab() {
  return `<section class="panel subsection" data-science-motion>
    <h2>Reference Frame Lab</h2>
    <p>A bus moves east at 8 m/s. A rider walks west inside it at 2 m/s relative to the bus. Switch observers and advance the model by one second at a time. Watch which object stays fixed.</p>
    <fieldset>
      <legend>Choose an Observer</legend>
      <label><input type="radio" name="motion-observer" value="ground" data-motion-observer checked> Ground observer</label>
      <label><input type="radio" name="motion-observer" value="bus" data-motion-observer> Bus observer</label>
    </fieldset>
    <p class="meta">The modeled road marker, bus center, and rider all begin at 0 m. The axis runs from −45 m to +45 m.</p>
    <div aria-hidden="true" style="position:relative;background:#eef5f7;border-radius:8px;height:9.25rem;overflow:hidden">
      <div style="position:absolute;left:50%;top:0;bottom:0;border-left:1px dashed #587381"></div>
      <div data-motion-marker="road" style="position:absolute;left:50%;top:.5rem;transition:none;transform:translateX(-50%);white-space:nowrap;color:#285568">● Road marker</div>
      <div data-motion-marker="bus" style="position:absolute;left:50%;top:2.7rem;transform:translateX(-50%);white-space:nowrap;color:#814322">◆ Bus center</div>
      <div data-motion-marker="rider" style="position:absolute;left:50%;top:4.9rem;transform:translateX(-50%);white-space:nowrap;color:#173647">▲ Rider</div>
      <div style="position:absolute;inset:auto .5rem .4rem;display:flex;justify-content:space-between;color:#173647"><span>West</span><span>0 m</span><span>East</span></div>
    </div>
    <div class="actions">
      <button type="button" class="button" data-motion-step="1">Advance 1 Second</button>
      <button type="button" class="button" data-motion-step="0">Reset the Clock</button>
    </div>
    <p role="status" aria-atomic="true" data-motion-feedback>At 0 s in the ground frame, the road marker, bus center, and rider are all at 0 m.</p>
    <details class="literacy-reveal"><summary>Check the Model After 3 Seconds</summary>
      ${depthTable(["Positions After 3 Seconds",["Observer","Road Marker","Bus Center","Rider"],[
        ["Ground","0 m","+24 m","+18 m"],["Bus","−24 m","0 m","−6 m"]]])}
      <p>Ground-frame rider speed is 6 m/s east. Subtract the bus’s position from each ground position to get the bus-frame position. A direction statement must identify the observer.</p>
    </details>
  </section>`;
}

function showPraxis5005Motion(root, second) {
  const bus = root.querySelector('[data-motion-observer]:checked')?.value === "bus";
  const positions = bus ? [-8*second,0,-2*second] : [0,8*second,6*second];
  root.dataset.motionTime = second;
  for (const [i,object] of ["road","bus","rider"].entries()) {
    root.querySelector('[data-motion-marker="'+object+'"]').style.left = (50 + positions[i]*0.92) + "%";
  }
  const position = value => value ? Math.abs(value)+" m "+(value < 0 ? "west" : "east") : "0 m";
  root.querySelector("[data-motion-feedback]").textContent = "At "+second+" s in the "+(bus?"bus":"ground")+
    " frame, the road marker is at "+position(positions[0])+", the bus center is at "+position(positions[1])+
    ", and the rider is at "+position(positions[2])+".";
  root.querySelector('[data-motion-step="1"]').disabled = second >= 4;
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-motion-step]");
  if (!button) return;
  const root = button.closest("[data-science-motion]");
  showPraxis5005Motion(root,button.dataset.motionStep === "0" ? 0 : Math.min(4,1+Number(root.dataset.motionTime||0)));
});

document.addEventListener("change", event => {
  const root = event.target.closest("[data-science-motion]");
  if (root && event.target.matches("[data-motion-observer]")) showPraxis5005Motion(root,Number(root.dataset.motionTime||0));
});

function praxis5005TeachMotion() {
  return `<section class="lesson subsection">
    <h2>Choose the Reference Frame Before Measuring</h2>
    <p>Motion is a change of position over time relative to a chosen reference frame. Give your observer a reference object, a zero point, and a positive direction. For a hallway use a wall sign as a fixed reference, the first doorway as 0 m, and east as positive. When a runner stands at −3 m, they are 3 m west of the doorway. A negative position alone tells you nothing about which way they are moving.</p>
    <p>Two observers can report different velocities for the same object. A bag on a bus seat is at rest relative to the seat. To someone at a bus stop, the bag moves with the bus. Changing where you mark zero on the same stationary sidewalk shifts every coordinate equally. Changing to a moving observer can change measured velocity.</p>
    <h2>Decide What the Question Is Measuring</h2>
    ${depthTable(["Choose a Quantity",["Question to Ask","Quantity","How to Find It"],[
      ["Where is it now?","Position","Read the signed coordinate relative to the origin."],
      ["How much ground did it cover?","Distance","Add the lengths of all legs, including backtracking."],
      ["How far and in which direction did it end from its start?","Displacement","Subtract starting position from ending position. Include direction."],
      ["How fast did it cover the route overall?","Average speed","Divide total distance by total elapsed time, including any stops in that interval."],
      ["How quickly did its position change overall?","Average velocity","Divide signed displacement by total elapsed time. Include direction when nonzero."]
    ]])}
    <p>Distance has magnitude only. In one dimension, a sign gives displacement and velocity their direction after you choose a positive axis. The magnitude of displacement cannot exceed the distance traveled in the same frame.</p>
    <h2>Worked Example From Position to Average Velocity</h2>
    <p>A student starts at the 2 m marker, walks east to the 11 m marker in 3 s, waits 2 s, then walks west to the 5 m marker in 5 s. Use the ground frame with east positive.</p>
    ${praxis5005MotionPath()}
    <ol class="refs">
      <li><strong>Distance.</strong> The two moving legs are 9 m and 6 m. Add them to get 15 m. The stop adds time without adding distance.</li>
      <li><strong>Displacement.</strong> Final minus initial position is 5 m − 2 m = +3 m, or 3 m east.</li>
      <li><strong>Average speed.</strong> Elapsed time is 3 + 2 + 5 = 10 s. Divide 15 m by 10 s to get 1.5 m/s.</li>
      <li><strong>Average velocity.</strong> Divide +3 m by 10 s to get +0.30 m/s, or 0.30 m/s east. On the last leg the student was moving west, even though the whole-trip average velocity points east.</li>
    </ol>
    <p>Compare the snapshot with the trip. At the stop, instantaneous speed is zero. Over the full trip, average speed is 1.5 m/s. On any route that returns to the starting point, displacement and average velocity are zero even when distance and average speed are positive.</p>
  </section>
  ${praxis5005MotionLab()}
  <section class="lesson subsection">
    <h2>Recognize and Reteach</h2>
    <p>A student says a cart that ends at +5 m must have moved 5 m east. Ask, “Where did the cart start?” If they still use the origin as its starting point, put tape on the floor at 0 m, 2 m, and 5 m. Move a token from 2 m to 5 m. Have the student point to the origin, starting position, and ending position before calculating the difference.</p>
    <p>To check transfer, move the origin to the former 2 m mark. The same token trip now starts at 0 m and ends at 3 m. The coordinates change and the displacement remains 3 m east. Next have the student use a finger to trace the route while a second finger connects its endpoints.</p>
    <h2>Watch and Apply</h2>
    <p>${link(praxis5005RelativeMotionVideo,"Relative Velocity and Reference Frames")} includes a transcript. Pause when the observer changes. Predict which vehicle will be stationary in the new frame. Then use the lab above to explain how the rider can move west relative to the bus and east relative to the road.</p>
  </section>`;
}

const praxis5005MotionQuestions = [
  ["A book stays on the seat of a train moving east. Which observation is consistent with this?",["The book is at rest relative to the seat but moves east relative to the platform.","The book is at rest in both the seat and platform frames.","The book moves east relative to both the seat and the platform.","The book moves west relative to the seat and is at rest relative to the platform."],"Check whether the book’s position changes relative to each observer. It stays on the same part of the seat and travels past points on the platform."],
  ["With east positive, a cart moves from −5 m to −2 m. What is its displacement?",["3 m east","3 m west","7 m east","2 m west"],"Subtract the starting position: −2 − (−5) = +3 m. Both positions are west of the origin, but the cart moved east."],
  ["A walker starts at 3 m, reaches 11 m, and returns to 6 m. What distance did the walker travel?",["13 m","3 m","8 m","17 m"],"Add the two path lengths, 8 m and 5 m. The difference between final and initial positions gives the 3 m displacement, not the distance."],
  ["A runner runs a 300 m lap in 75 s and finishes at the starting mark. What is the average velocity?",["0 m/s","4 m/s forward","4 m/s backward","300 m/s"],"The start and finish coincide, so displacement is zero. Dividing 300 m by 75 s gives the runner’s average speed of 4 m/s."],
  ["A student walks 12 m east in 4 s, waits 2 s, then walks 6 m west in 3 s. What is the average speed for the whole trip?",["2 m/s","0.67 m/s","2.57 m/s","3 m/s"],"Add the lengths 12 + 6 = 18 m. Divide by all 9 seconds, including the wait. Using only 7 moving seconds gives a rate for a different interval."],
  ["A delivery cart moves 20 m north and then 35 m south. The trip takes 11 s. With north positive, what is its average velocity?",["About −1.36 m/s","About +1.36 m/s","−5 m/s","5 m/s"],"The displacement is 20 − 35 = −15 m. Divide by 11 s. The sign indicates south, and 55 ÷ 11 = 5 m/s is average speed."],
  ["The origin is shifted 5 m east in the same stationary room, with east still positive. What changes?",["The starting and ending coordinates both decrease by 5 m.","The starting coordinate decreases and the ending coordinate increases.","The displacement decreases by 5 m.","Average velocity reverses direction."],"Subtract 5 m from both coordinates. The difference between them stays the same, so the origin change does not alter displacement."],
  ["A rider walks west at 1 m/s relative to a train moving east at 7 m/s. What velocity does a platform observer measure?",["6 m/s east","8 m/s east","6 m/s west","1 m/s west"],"Add signed velocities in the same direction convention: +7 + (−1) = +6 m/s relative to the platform."],
  ["A cart’s position is 4 m at 2 s and 4 m at 6 s. What can you conclude from those two readings alone?",["The cart’s average velocity over the interval is zero.","The cart’s average speed over the interval is zero.","The cart stayed at the same point the whole time.","The cart traveled exactly 8 m."],"The endpoints establish zero displacement and average velocity. The cart may have moved between the readings, so its distance and average speed are unknown."],
  ["An eastbound cart slows to a stop. A student says it must be moving west because its acceleration is west. What should you compare?",["The direction its position changes and whether that change is getting smaller over time.","The sign of acceleration alone.","The sign of its position relative to the origin.","The cart’s mass and its starting coordinate."],"Velocity describes which way the cart moves. Acceleration describes the change in velocity. An eastward velocity can become smaller under westward acceleration."],
  ["At t = 3 s, a moving walkway has carried a standing passenger 6 m relative to the floor. What is the passenger’s speed relative to the walkway?",["0 m/s","2 m/s","3 m/s","6 m/s"],"The passenger does not change position on the walkway. Their average speed relative to the floor is 6 ÷ 3 = 2 m/s."],
  ["A 5 m cart trip with no reversal takes 2 s. A second 5 m trip with one turnaround takes 2 s. Which quantity must match?",["Average speed","Average velocity","Displacement magnitude","Final position"],"The trips have the same total distance and elapsed time. The trip with a turnaround can end closer to its start and have a different average velocity."],
  ["An object goes from +12 m to +3 m in 3 s. Its path is straight with no reversal. Which pair is correct?",["Average speed 3 m/s, average velocity −3 m/s","Average speed −3 m/s, average velocity 3 m/s","Average speed 4 m/s, average velocity −4 m/s","Average speed 5 m/s, average velocity −5 m/s"],"The distance is 9 m and displacement is −9 m. Divide each by 3 s. Speed is nonnegative, while velocity uses a directional sign."],
  ["Take east as positive. What does the falling segment from 3 s to 5 s show in this position–time plot?",["The cart moves west at a constant 2 m/s.","The cart speeds up while moving west.","The cart remains 3 m east of the origin.","The cart moves east at a constant 2 m/s."],"Position decreases from 10 m to 6 m in 2 s, so the constant slope is −2 m/s. The negative sign means west.",()=>praxis5005DepthLine("Cart Position During a Practice Run","Time (s)","Position (m)",[0,1,2,3,4,5,6],[0,2,4,6,8,10,12],
    [["Cart",[[0,2],[2,10],[3,10],[5,6],[6,6]]]],"Read the coordinates at the ends of the falling segment.")],
  ["A student divides a trip into two equal distances. One half takes 2 s and the other takes 6 s. Why is averaging the two segment speeds directly misleading?",["The segment speeds act for different amounts of time.","The segments cover different lengths.","Average speed is calculated from the final position alone.","Direction must be included in every speed calculation."],"The slower speed applies for longer. For 4 m each way, total speed is 8 m ÷ 8 s = 1 m/s, not the mean of 2 m/s and about 0.67 m/s."]
];

function praxis5005MotionQuiz() {
  return praxis5005MotionQuestions.map(([prompt,options,reason,exhibit],index)=>
    ({...praxis5005Question("III.B.1","5005-motion-v2-"+(index+1),prompt,options,reason,undefined,exhibit),
      reviewKey:"topic:III.B.1:motion-v2:"+(index+1)}));
}

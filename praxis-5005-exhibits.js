"use strict";

function scienceModel(title, prompt, [leftTitle,rightTitle], rows) {
  return `<section class="panel subsection"><h2>${html(title)}</h2><p>${html(prompt)}</p>
    ${depthTable(["Compare the Model",[leftTitle,rightTitle],rows])}</section>`;
}

function scienceChoice(title, prompt, options, key, reason, exhibit = "") {
  return praxis5004Case(title,prompt,options,key,reason,exhibit);
}

function scienceMoonModel() {
  return `<figure class="panel subsection"><figcaption>Moon Positions Viewed From Above Earth’s North Pole</figcaption>
    <svg viewBox="0 0 440 230" role="img" aria-label="Sun on the left. Earth at center. Positions A, B, C, and D are respectively left, above, right, and below Earth." style="width:100%;max-width:42rem">
      <rect width="440" height="230" rx="12" fill="#10283c"/>
      <circle cx="50" cy="115" r="29" fill="#f6ba63"/><text x="50" y="164" text-anchor="middle" fill="#fff">Sun</text>
      <path d="M91 89h75m-75 26h75m-75 26h75" stroke="#ffcd80" stroke-width="2"/>
      <circle cx="295" cy="115" r="78" fill="none" stroke="#7d9baf" stroke-dasharray="5 5"/>
      <circle cx="295" cy="115" r="21" fill="#50aab5"/><text x="295" y="120" text-anchor="middle" fill="#10283c">Earth</text>
      <g fill="#dbe9f0"><circle cx="217" cy="115" r="9"/><circle cx="295" cy="37" r="9"/><circle cx="373" cy="115" r="9"/><circle cx="295" cy="193" r="9"/></g>
      <g fill="#fff" font-size="19" font-weight="bold"><text x="205" y="93">A</text><text x="311" y="43">B</text>
        <text x="387" y="121">C</text><text x="311" y="200">D</text></g>
    </svg><p>Positions A, B, C, and D are respectively sunward, above, opposite the Sun, and below Earth in this view. Distances and sizes are simplified.</p></figure>`;
}

const praxis5005Exhibits = {
  "I.G.1":()=>scienceChoice("Test One Factor at a Time","A team wants to know whether mulch reduces erosion. Which comparison makes the effect of mulch easiest to interpret?",["Same slope, soil and rainfall. Vary mulch cover and measure sediment mass.","Same mulch on both slopes. Change the amount of rainfall.","Change mulch and slope together and measure collected sediment."],0,
    "Separate the proposed cause from other changing conditions. Use equal-area trays and the same slope and rain rate. Vary mulch, collect runoff for the same duration, and weigh its dried sediment. Repeat with several independently prepared trays."),
  "I.G.2":()=>scienceChoice("Distinguish Replication From Repeated Readings","Each angle is tested once in each of two trays. A sensor reports the same tray five times. Which improves independent replication?",["Repeat more readings from each existing run.","Use several independently prepared trays at each angle.","Add one angle and record no baseline at either original angle."],1,
    "Sensor readings can help reduce reading error, but do not create new trials. Independent trays estimate ordinary variation between trials. Match rainfall and starting soil, then compare the distributions at both angles."),
  "II.I.1":()=>scienceChoice("Improve a Germination Experiment","A class uses one container for 12 warmed seeds and one for 12 cool seeds. What revision addresses container effects while testing temperature?",["Count the same two containers twice every day.","Use several similar containers at each temperature and keep light and water equal.","Add sugar to all warm containers and compare with untreated cool containers."],1,
    "Use independent containers for both conditions so container or location effects are less likely to masquerade as temperature effects. Keep light, water and seed source consistent. Compare the percentage germinated at the same elapsed time."),
  "III.B.2":()=>scienceChoice("Calculate From a Trip With a Stop","A cyclist covers 600 m in 2 min, waits 1 min, then continues 300 m in 2 min. What is the average speed from departure to arrival?",["2 m/s","3 m/s","3.75 m/s","4.5 m/s"],1,
    "Count all 900 m and all 5 minutes. Convert 5 minutes to 300 seconds, then divide 900 by 300. Omitting the wait would instead give 900 divided by 240, or 3.75 m/s."),
  "III.B.4":()=>scienceChoice("Distinguish a Force Pair From Balanced Forces","A box rests on a floor. Which force is the third-law partner of Earth’s gravitational pull on the box?",["The normal force of the floor on the box.","The weight of a second box on the floor.","The gravitational pull of the box on Earth."],2,
    "Label exerting and receiving bodies. Earth pulls the box, and the box pulls Earth. The normal force on the box may balance its weight, but balancing forces act on one object. Use a separate free-body diagram for each object."),
  "III.F.1":()=>scienceChoice("Identify and Remove a Confound","Trial A uses a tall ramp and smooth track. Trial B uses a short ramp and rough track. Which next comparison isolates surface texture?",["Use the same ramp height and release point on both surfaces.","Compare the same rough track on tall and short ramps.","Test two different carts but retain each original height."],0,
    "Hold ramp height, cart, release point and timing method fixed. Vary the surface directly. Repeat independent releases, record units and report both typical performance and spread."),

  "I.A.1":()=>scienceModel("Build a Cross-Section Model","Stack a thin paper crust above thick foam for the mantle. Put a separate liquid-layer card above the solid-center card. Explain why the thickness and state need different symbols.",["Layer","Model Key"],[
    ["Crust","Thin outer rocky layer"],["Mantle","Thick, mostly solid rock that can deform slowly"],["Outer Core","Liquid metal"],["Inner Core","Solid metal under very high pressure"]]),
  "I.A.6":()=>scienceChoice("Recognize and Reteach","A student says both P and S waves should stop at liquid. Which observation distinguishes the two responses?",["A compression arrival crosses the layer, while a shear arrival does not.","Both arrivals are slower at the same station.","A wave appears first at the closest station."],0,
    "Use a physical slinky to show compression traveling along its length and a sideways pulse as a distinct model. In liquids, compression can propagate, but a shear wave lacks a restoring response."),
  "I.B.3":()=>scienceModel("Trace Water Through a Model","Use cups for ocean, cloud, soil, and stream. Move paper tokens along each path. Name the transfer process before moving a token.",["Move","Process"],[
    ["Ocean to air","Evaporation"],["Vapor to cloud droplets","Condensation"],["Cloud to land","Precipitation"],["Land to stream","Runoff"],["Land into soil","Infiltration"]]),
  "I.B.7":()=>scienceChoice("Test a Boundary Model","Two cardboard strips move toward one another and one slips underneath. Which geologic prediction best matches the model?",["New crust forms between the strips.","A trench and inclined earthquake zone develop.","The only motion recorded is horizontal offset."],1,
    "One descending edge models oceanic subduction. Compare with sliding the strips sideways and pulling them apart. The model shows relative motion, not heat, friction, or scale."),
  "I.C.1":()=>scienceChoice("Read a Rock Column","In the undisturbed sequence, where does a fossil from layer C fall in numerical age?",["Younger than 72 million years.","Older than 79 million years.","Between 72 and 79 million years."],2,
    "Read bottom as older and top as younger when layers are undisturbed. The lower ash sets the older bound and the upper ash sets the younger bound.",
    depthTable(["Core From Top to Bottom",["Layer","Observation"],[["A","Sandstone"],["B","Ash dated to 72 million years"],["C","Fossil-bearing shale"],["D","Ash dated to 79 million years"]]])),
  "I.D.5":()=>scienceChoice("Model a Possible Solar Eclipse","At which diagram position could a solar eclipse occur if the orbital planes align?",["A","B","C","D"],0,
    "At A the Moon is between Earth and the Sun. The alignment has to be close enough for its shadow to meet Earth. In the ordinary monthly new Moon, tilt often carries the shadow above or below Earth.",scienceMoonModel()),
  "I.E.3":()=>scienceChoice("Test the Distance Explanation","A student tilts a card and moves it farther from the lamp. How should the class revise the demonstration to test tilt?",["Hold the lamp distance fixed while changing the card’s angle.","Keep the angle fixed and change the lamp’s brightness.","Change both distance and angle in opposite directions."],0,
    "With the beam and distance fixed, compare the lit area on the card at two angles. A tilted card spreads the beam over more area. The model isolates solar angle. A rotating tilted globe can separately model hours of daylight."),
  "II.A.7":()=>scienceChoice("Read a Microscope Scale","A fictional specimen spans a 24 mm line on an image. The 8 mm scale bar stands for 5 µm. What is the specimen’s actual width?",["3 µm","15 µm","120 µm"],1,
    "24 mm is three scale-bar lengths. Multiply by 5 µm per length. Copying the image at a larger size preserves the ratio if the bar scales with it."),
  "II.B.3":()=>scienceChoice("Model What Each Parent Can Pass On","A student labels the top of a Bb × bb grid with both letters together as Bb. What is the best correction?",["Write B and b in separate columns as possible gametes.","Write Bb in both columns because the parent's genotype is fixed.","Write BB and bb to represent the two phenotypes."],0,
    "Place one allele token per gamete. Combine one token from each parent in every cell. The four cells model probabilities, so they do not guarantee four specific offspring.",
    depthTable(["Bb × bb Model",["Second Parent","B From First Parent","b From First Parent"],[["b","Bb","bb"],["b","Bb","bb"]]])),
  "II.E.3":()=>scienceModel("Follow Nodes Rather Than Tip Order","Use a string with two tied branches. Rotate either branch around its knot. Identify the shared knot again and see whether the relationships changed.",["Assembly","Evidence"],[
    ["Branch 1 joins A and B","A and B share a recent node"],["Branch 2 joins C and D","C and D share a recent node"],["Root joins both branches","A inherits an older common ancestor with C and D"]]),
  "II.F.2":()=>scienceChoice("Recognize Reversed Food-Web Arrows","A student draws owl → vole → grass to show what eats what. Which version shows energy transfer?",["Owl → vole → grass","Grass → vole → owl","Vole → grass → owl"],1,
    "Start at the resource. Move a token from grass to vole, then from vole to owl, and label it stored chemical energy. Remove some tokens for respiration and heat at each step. Work through a second path such as seeds → mouse → fox."),
  "II.F.5":()=>scienceChoice("Read a Lag Between Population Peaks","How many weeks after the prey peak does the predator peak occur?",["One week","Two weeks","Four weeks"],1,
    "The prey peak is at week 2 and the predator peak is at week 4. Subtract the x-coordinates. The lag is consistent with the model, but this fictional time series cannot prove the mechanism.",
    mathChart("Fictional Predator and Prey Counts","Week","Organisms counted",[0,1,2,3,4,5,6],[0,5,10,15,20],
      [["Prey",[[0,5],[1,12],[2,20],[3,16],[4,10],[5,6],[6,9]],true],["Predator",[[0,2],[1,3],[2,5],[3,9],[4,12],[5,9],[6,5]],true]],
      "Follow the horizontal axis to compare when the curves reach their peaks.")),
  "II.I.2":()=>scienceChoice("Compare Replicates and Confounds","In the data, which design problem prevents isolating fertilizer as the cause?",["Height is measured in centimeters.","Light exposure changes with fertilizer treatment.","Each set contains more than one plant."],1,
    "Use independent pots in each treatment and balance their window locations. Give the same water and soil to both groups. Repeat the measurement at a planned time.",
    depthTable(["Fictional Seedling Results",["Treatment","Light","Final Heights"],[["Fertilizer","Bright","18, 21, 21 cm"],["No fertilizer","Shade","14, 15, 16 cm"]]])),
  "III.A.9":()=>scienceChoice("Model Conservation With Atom Tokens","What changes if a learner replaces H₂O with H₂O₂ while balancing?",["The number of water molecules only.","The chemical identity of the product.","Only the number in front of the formula."],1,
    "Keep every formula fixed. Use colored counters for four hydrogen atoms and two oxygen atoms. Rearrange them as two H₂O groups. A coefficient multiplies a group, while a changed subscript changes the group."),
  "III.B.6":()=>scienceChoice("Read Actual Position–Time Data","Which interval shows the cart moving in the negative direction?",["0–2 s","2–4 s","4–6 s"],2,
    "From 4 to 6 s, position drops from 6 m to 2 m. Divide −4 m by 2 s for −2 m/s. Between 2 and 4 s position is constant.",
    mathChart("Fictional Cart Motion","Time (s)","Position (m)",[0,2,4,6],[0,2,4,6,8],[["Cart",[[0,0],[2,6],[4,6],[6,2]],true]],
      "A slope describes change in position per second, and its sign indicates direction.")),
  "III.B.8":()=>scienceChoice("Compare Two Shapes of the Same Clay","Which change makes the clay bowl more likely to float?",["Keep the same mass and increase its outer volume below the rim.","Compress all the clay into a compact ball.","Fill its interior with water before releasing it."],0,
    "An open bowl can push aside enough water for upward buoyancy to balance the same weight. Model displacement with equal masses of material in a basin. Stop before water enters over the rim."),
  "III.D.6":()=>scienceChoice("Trace Paths in a Parallel Circuit","The switch on branch A opens. What happens if branch B still completes its path?",["Both branches stop carrying current.","Branch B can still carry current.","Branch B becomes a series connection with A."],1,
    "Trace branch B from one terminal to the other. The open switch breaks A only. Use conductive strips on a diagram or an insulated low-voltage classroom kit. Never use a household outlet.",
    depthTable(["Path Model",["Branch","Path"],[["A","Battery + → switch A → lamp A → battery −"],["B","Battery + → lamp B → battery −"]]])),
  "III.D.10":()=>scienceChoice("Read a Wave on a Time Axis","What is the period shown between the two positive peaks?",["0.02 s","0.04 s","0.06 s"],1,
    "The peaks are at 0.01 and 0.05 seconds. One period is 0.04 s, so frequency is 25 Hz. A time plot alone does not give wavelength.",
    mathChart("Fictional Oscillation at One Point","Time (s)","Displacement (cm)",[0,.01,.02,.03,.04,.05,.06],[-2,-1,0,1,2],
      [["Sensor",[[0,0],[.01,2],[.02,0],[.03,-2],[.04,0],[.05,2],[.06,0]],true]],"Compare the time coordinates at matching points on successive cycles.")),
  "III.F.2":()=>scienceChoice("Check a Claim Against Repeat Measurements","Which conclusion is strongest for this fictional trial?",["The 8 cm ramp always yields exactly 26 cm.","The 16 cm ramp gave consistently greater travel in these trials.","The data establish how every ramp material affects distance."],1,
    "The smallest measurement at 16 cm exceeds the largest at 8 cm. The pattern supports a relationship in this setup. Generalization needs further conditions and repetitions.",
    depthTable(["Travel Distance in Repeated Trials",["Ramp Height","Trial 1","Trial 2","Trial 3"],[["8 cm","24 cm","26 cm","25 cm"],["16 cm","43 cm","42 cm","44 cm"]]]))
};

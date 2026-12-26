"use strict";

const praxis5005DepthLessons = new Map([praxis5005DepthEarth,praxis5005DepthLife,praxis5005DepthPhysical]
  .flatMap(block=>block.trim().split("\n")).map(line=>{
    const [id,title,method,model,prompt,first,second,third,reason] = line.split("|");
    return [id,{title,method,model,prompt,options:[first,second,third],reason}];
  }));

function praxis5005DepthInstruction(id) {
  const {title,method,model} = praxis5005DepthLessons.get(id);
  return `<h2>${html(title)}</h2><p>${html(method)}</p>
    <h2>Worked Example</h2><p>${html(praxis5005Lessons.get(id).worked)}</p>
    <h3>Apply the Method in a New Setting</h3><p>${html(model)}</p>`;
}

function praxis5005DepthCheck(id) {
  const {prompt,options,reason} = praxis5005DepthLessons.get(id);
  const key = Number(id.at(-1)) % options.length;
  const order = options.slice(1);
  order.splice(key,0,options[0]);
  return scienceChoice("Check Your Understanding",prompt,order,key,reason);
}

function praxis5005Flow(title, steps, caption) {
  return `<figure class="panel subsection math-figure"><figcaption>${html(title)}</figcaption>
    <ol class="refs" style="display:flex;flex-wrap:wrap;gap:.65rem;list-style:none;padding-left:0">
      ${steps.map(([box,description],i)=>`<li style="flex:1 1 10rem;padding:.75rem;border:1px solid #9abec5;border-radius:.5rem;background:#f1f7f8;color:#203b47">
      <strong>${i+1}. ${html(box)}</strong><p style="margin:.35rem 0 0">${html(description)}</p></li>`).join("")}
    </ol><p>${html(caption)}</p></figure>`;
}

function praxis5005DepthLine(title, x, y, ticks, levels, series, caption) {
  return mathChart(title,x,y,ticks,levels,series.map(([label,points])=>[label,points,true]),caption);
}

const praxis5005DepthVisuals = {
  "I.A.4":()=>praxis5005DepthLine("Schematic Temperature Profile","Altitude (km)","Temperature (°C)",[0,20,40,60,80,100],[-100,-75,-50,-25,0,25,50],
    [["Simplified profile",[[0,15],[12,-55],[20,-55],[50,0],[85,-90],[100,0]]]],
    "Watch how the direction of the temperature trend changes with altitude. This schematic displays an illustrative profile, not a forecast or a claim about the exact boundaries everywhere."),
  "I.A.5":()=>scienceModel("Two Different Boundary Locations","Look for the boundary drawn inside the mantle in this fictional continental column.",["Composition Band","Mechanical Band"],
    [["0–30 km · crust","0–100 km · lithosphere"],["30–100 km · upper mantle","The same lithosphere continues through this part of the mantle"],["Below 100 km · mantle continues","Asthenosphere below this modeled lithosphere"]]),
  "I.B.5":()=>praxis5005DepthLine("Fictional Coastal and Inland Seasons","Month","Average temperature (°C)",[1,3,5,7,9,11],[0,5,10,15,20,25,30,35],
    [["Coastal",[[1,10],[3,12],[5,17],[7,24],[9,21],[11,14]]],["Inland",[[1,2],[3,8],[5,20],[7,29],[9,22],[11,8]]]],
    "Compare hottest and coldest plotted months at each site. The graphic shows seasonal range, not the possible high or low on an individual day."),
  "I.B.6":()=>scienceModel("Compare Paired Magnetic Bands","Read out from the ridge. Similar patterns at matched distances are evidence for creation and movement of crust on both sides.",["Distance From Ridge","West and East Samples"],
    [["0 km","Newly formed crust"],["25 km","About 2 million years old on both sides"],["50 km","About 4 million years old on both sides"],["75 km","About 6 million years old on both sides"]]),
  "I.B.9":()=>praxis5005Flow("Follow One Carbon Atom",[
    ["Atmosphere","Carbon dioxide holds the carbon atom."],["Plant","Photosynthesis incorporates it into organic matter."],["Litter","The atom moves into dead plant tissue."],["Atmosphere or Soil","Respiration may return it to air, or it can remain stored in soil organic matter."]
  ],"Trace a second route by drawing a consumer between the plant and litter. The carbon atom moves between reservoirs without being destroyed."),
  "I.C.5":()=>praxis5005DepthLine("Fictional Hotspot Chain","Distance Northwest From Active Center (km)","Volcano age (million years)",[0,60,120,180,240],[0,1,2,3,4],
    [["Volcanic centers",[[0,0],[60,1],[120,2],[180,3],[240,4]]]],
    "Find how many kilometers separate the 1-million-year-old and 3-million-year-old sites. Divide by 2 million years to estimate their relative rate."),
  "I.D.2":()=>scienceModel("Compare Force and Motion Arrows","Describe both arrows at the top and right of a circular orbit viewed with counterclockwise motion.",["Satellite Location","Velocity and Gravitational Acceleration"],
    [["Top of orbit","Velocity points left along the tangent; acceleration points down toward the center."],
     ["Right of orbit","Velocity points up along the tangent; acceleration points left toward the center."],
     ["Gravity absent at the right","The satellite initially travels upward along the tangent rather than curving left."]]),
  "I.D.6":()=>praxis5005DepthLine("Fictional Harbor Tide Range","Day","Water level (m)",[0,1,2,3,4],[0,1,2,3,4,5],
    [["High tide",[[0,4.2],[1,4],[2,3.5],[3,3],[4,2.8]]],["Low tide",[[0,.6],[1,.8],[2,1],[3,1.2],[4,1.3]]]],
    "Compute range as high minus low for the same day. Compare the 3.6 m range at day 0 with the 1.5 m range at day 4."),
  "II.A.3":()=>praxis5005Flow("From One Cell to a Coordinated System",[
    ["Heart Muscle Cell","One cell can contract."],["Cardiac Muscle Tissue","Many cardiac cells contract together."],
    ["Heart","Muscle, connective tissue and nerve tissue work together."],["Circulatory System","The heart and blood vessels move blood through the body."]
  ],"Transfer the structure: choose one digestive cell, its tissue, its organ, and the organs that work with it."),
  "II.A.4":()=>praxis5005Flow("Two Routes Through a Plant",[
    ["Root to Leaf","Water and dissolved minerals travel in xylem."],["Within the Leaf","Light energy helps the leaf build sugars from carbon dioxide and water."],
    ["Leaf to Growing Tissue","Phloem carries sugars to roots, fruits or other sinks."]
  ],"Sketch the xylem and phloem routes in separate colors. The numbered model traces dependencies and does not imply the two tissues are the same pipe."),
  "II.A.8":()=>scienceModel("Read the Product in an Information Model","Cover the process column and identify each step from its product. Then explain why the arrows differ.",["Process","Input and Product"],
    [["Replication","DNA template → DNA copy"],["Transcription","DNA template → RNA copy"],["Translation","Messenger RNA → amino-acid chain"]]),
  "II.A.10":()=>praxis5005DepthLine("Fictional Plant Chamber CO₂","Time (min)","CO₂ (parts per million)",[0,2,4,6,8,10],[300,350,400,450,500],
    [["CO₂",[[0,450],[2,420],[4,390],[6,360],[8,380],[10,400]]]],
    "The lamp is on from 0 to 6 minutes and then switched off. Interpret the slope as net gas exchange. A decrease under light does not mean respiration stops."),
  "II.A.11":()=>praxis5005Flow("What Changes at Each Cell-Cycle Stage",[
    ["Interphase","The cell grows and copies its DNA before division."],["Alignment","Duplicated chromosomes line up in mitosis."],
    ["Segregation","Sister chromatids move to opposite ends."],["Division","Nuclei re-form and the cytoplasm can divide."]
  ],"Circle the step that copies genetic material, then mark the steps that separate copied material and divide the cell."),
  "II.C.1":()=>scienceModel("Find the Stage That Distinguishes Insect Cycles","Find what happens between the immature and adult forms.",["Cycle","Evidence"],
    [["Butterfly","Egg → larva → pupa → adult"],["Grasshopper","Egg → nymph → adult"],["Compare","The pupa belongs to the complete cycle. Repeated nymph molts belong to the incomplete cycle."]]),
  "II.E.3":()=>`<figure class="panel subsection math-figure"><figcaption>Read Shared Nodes on a Branching Tree</figcaption>
    <svg viewBox="0 0 380 190" role="img" aria-label="Root splits into lineage C and a later node. The later node splits into lineages A and B." style="width:100%;max-width:34rem">
      <rect x="0" y="0" width="380" height="190" rx="12" fill="#f1f8f8"/>
      <path d="M40 112H115V151H321 M115 112V65H217V35H320 M217 65V95H320" fill="none" stroke="#27616f" stroke-width="3"/>
      <circle cx="115" cy="112" r="5" fill="#9c5222"/><circle cx="217" cy="65" r="5" fill="#9c5222"/>
      <g fill="#163647" font-family="system-ui,sans-serif" font-size="14"><text x="24" y="133">Root</text><text x="193" y="157">Earlier split</text><text x="230" y="58">Later split</text><text x="334" y="39">A</text><text x="334" y="99">B</text><text x="334" y="155">C</text></g>
    </svg><p>Trace A and B back to the nearer shared node. A and C meet at the earlier node. The drawing shows branching order. Branch lengths have no defined time scale.</p></figure>`,
  "II.E.4":()=>mathBarChart("Same Richness, Different Evenness",["Species A","Species B","Species C","Species D"],
    [["Plot 1",[10,10,10,10]],["Plot 2",[34,2,2,2]]],"Both plots have four species and 40 observed individuals. Compare how evenly individuals are divided among species.",40),
  "II.F.2":()=>scienceModel("Read Alternate Paths in a Food Web","Follow arrows as matter and stored chemical energy pass from resource to consumer.",["Path","What the Path Shows"],
    [["Grass → rabbit → owl","Rabbit is a primary consumer in this path."],["Grass → insect → frog → owl","Frog feeds on a primary consumer. The owl is one step farther from the producer than in the rabbit path."],["Dead organisms → decomposers","Matter returns to environmental reservoirs, while energy dissipates along pathways."]]),
  "II.D.2":()=>praxis5005Flow("Negative Feedback in Body Temperature",[
    ["Departure","Body temperature rises during activity."],["Detection","Sensors detect the increase."],
    ["Response","Sweating can increase and water evaporates."],["Effect","Thermal energy leaves the skin, helping reduce the original increase."]
  ],"If humidity slows evaporation, identify which link in the loop loses effectiveness."),
  "III.A.5":()=>scienceModel("Compare Neighboring Periodic-Table Groups","Read group down a column, then read across the second or third period. The numbers in parentheses are atomic numbers.",["Rows","Group 1 and Group 2 Samples"],
    [["Period 2","Lithium (3), beryllium (4)"],["Period 3","Sodium (11), magnesium (12)"],["Period 4","Potassium (19), calcium (20)"]]),
  "III.A.8":()=>praxis5005DepthLine("Equal pH Steps Are Not Equal Activity Steps","pH","Relative hydrogen-ion activity (pH 7 = 1)",[4,5,6,7],[0,250,500,750,1000],
    [["Relative activity",[[4,1000],[5,100],[6,10],[7,1]]]],
    "The ratios between adjacent values are all ten, even though the differences get smaller. Reading the linear vertical axis as equal steps would miss that pattern."),
  "III.B.5":()=>scienceModel("Compare Forces on One Stationary Crate","Draw one arrow per force, with length proportional to magnitude. Add only forces acting on the crate.",["Condition","Vertical Forces in a Simple Model"],
    [["A 50 N crate on a level floor","50 N weight down and 50 N normal force up"],["A student also pushes down with 20 N","70 N normal force up balances the total downward force"],["Why they are not a third-law pair","Weight and the normal force both act on the crate. Their partners act on Earth and the floor."]]),
  "III.C.2":()=>scienceModel("Build an Energy Ledger for a Braking Cart","Use the cart and track as a single boundary. Assume no other initial energy changes in this fictional measurement.",["Energy at the Start or End","Energy Recorded"],
    [["Initial mechanical energy","20 J of motion"],["End of motion","4 J stays mechanical"],["Warmed cart and track","14 J ends as thermal energy inside the boundary"],["Sound leaving the system","2 J moves to the surroundings"]]),
  "III.D.4":()=>scienceModel("Trace the Rays in Two Lens Cases","Draw two rays from the top of the object. First trace a ray through the lens center. Then trace a parallel ray that bends through the far focus.",["Object Position","What the Rays Do"],
    [["Beyond the focal length","Rays meet at a real image on the far side."],["Inside the focal length","The emerging rays diverge. Extend them backward to an apparent virtual image on the object's side."]]),
  "III.D.11":()=>scienceModel("Compare Arriving Wave Crests","Picture a siren emitting one crest every fixed interval. Sketch four successive wavefronts spaced closer ahead and farther behind.",["Observer Position","Arrival Evidence"],
    [["Ahead of approaching source","Crests arrive more often than the emission rate."],["Moving with source","At constant separation, the observer hears the source frequency in this simple model."],["Behind receding source","Crests arrive less often than the emission rate."]])
};

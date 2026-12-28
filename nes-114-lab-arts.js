"use strict";

const nes114ArtsLabs = {
  drama: {
    title:"Change the Delivery of One Line",
    controls:[nes114LabChoice("Delivery",[[0,"Pause before the final word"],[1,"Say the line quickly"],[2,"Say it slowly and quietly"]]),
      nes114LabChoice("Character’s situation",[[0,"A friend arrives unexpectedly"],[1,"A partner has missed a cue"]])],
    model([voice,scene]) {
      const readings=[
        ["The pause can signal surprise or give weight to ‘here.’","The pause can emphasize the lateness without changing the dialogue."],
        ["The quick pace can suggest excitement.","The quick pace might read as urgency because the cue has already passed."],
        ["The quiet delivery can suggest relief or invite closeness.","The quiet delivery can make the line sound reassuring or subdued."]
      ][voice][scene];
      return {graphic:nes114LabCards([["Line","I’m glad you’re here."],["Words","Stay the same"]]),
        summary:readings+" Ask another person to cite the timing or volume behind their interpretation. Several interpretations can be supported."};
    }
  },
  dance: {
    title:"Change One Movement Feature",
    controls:[nes114LabChoice("Pathway",[[0,"Straight"],[1,"Curved"],[2,"Zigzag"]]),
      nes114LabChoice("Level",[[0,"Low"],[1,"Middle"],[2,"High"]],1),
      nes114LabChoice("Duration in counts",[2,4,8],1)],
    model([path,level,duration]) {
      const route=["Straight","Curved","Zigzag"][path], height=["Low","Middle","High"][level];
      return {graphic:`<div class="nes114-lab-dance route-${path}"><i></i></div>`+
         nes114LabCards([["Pathway",route],["Level",height],["Duration",`${duration} counts`]]),
        summary:`Use a ${route.toLowerCase()} path at a ${height.toLowerCase()} level for ${duration} counts. Keep two controls fixed and change one to identify what a partner could see or count.`};
    }
  },
  contrast: {
    title:"Direct the Eye With Contrast and Placement",
    controls:[nes114LabChoice("Accent",[[0,"Similar value"],[1,"Dark blue"],[2,"Warm orange"]],1),
      nes114LabChoice("Accent position",[[0,"Left"],[1,"Center"],[2,"Right"]],1),
      nes114LabChoice("Accent size",[[0,"Same size"],[1,"Larger"]])],
    model([color,position,large]) {
      const title=["similar value","a dark value","a contrasting hue"][color], place=["left","center","right"][position];
      return {graphic:`<div class="nes114-lab-art">${[0,1,2].map(i=>
        `<i class="${i===position?`accent-${color}${large?" enlarged":""}`:""}"></i>`).join("")}</div>`,
        summary:`The ${place} shape has ${title} and is ${large?"larger than the others":"the same size as the others"}. Observe what draws attention when you change only value, color, size, or placement.`};
    }
  },
  systems: {
    title:"Follow Oxygen During Movement",
    controls:[nes114LabChoice("Process",[[0,"Exchange in the lungs"],[1,"Transport in blood"],[2,"Use in working muscles"]])],
    model([i]) {
      const cases=[
        ["Lungs","Air and blood exchange gases","Oxygen moves from the air in the lungs into the blood. Carbon dioxide moves the other way."],
        ["Heart and vessels","Blood carries oxygen","The heart pumps blood through vessels toward working muscles. The lungs do not pump blood around the body."],
        ["Muscle cells","Cellular respiration uses oxygen","Working tissues use oxygen as they release energy from nutrients. Breathing and circulation help supply a greater demand during sustained movement."]
      ][i];
      return {graphic:nes114LabPath(cases.slice(0,2)),summary:cases[2]};
    }
  },
  prevention: nes114LabStage("Walk Through a Clean-Hand Routine",[
    ["Wet and lather","Wet with clean running water, then apply soap. Lather palms and areas that are easily missed.",["Cue","Include backs of hands"]],
    ["Scrub","Scrub for at least 20 seconds. Include spaces between fingers and under nails.",["Cue","Keep scrubbing for 20 seconds"]],
    ["Rinse","Rinse under clean running water after scrubbing.",["Cue","Remove the soap during rinsing"]],
    ["Dry","Dry using a clean towel or an air dryer.",["Cue","Finish with dry hands"]]
  ],"Handwashing stage"),
  support: {
    title:"Choose a Safe Next Step",
    controls:[nes114LabChoice("What happened?",[[0,"A one-time disagreement"],[1,"Repeated teasing after a request to stop"],[2,"An immediate safety risk"]])],
    model([i]) {
      const actions=[
        ["State the concern","Listen","Plan a fair repair","A one-time disagreement may be resolved if both people feel safe and can speak. A trusted adult can still help."],
        ["State the boundary","Move away if needed","Tell a trusted adult","Repeated targeting after a boundary is stated needs adult support. A learner can keep seeking help when the first response is insufficient."],
        ["Stop","Move to safety","Alert the supervising adult","An immediate danger calls for protection and adult help first. Do not require the learner to negotiate with a person or object creating the risk."]
      ][i];
      return {graphic:nes114LabPath(actions.slice(0,3)),summary:actions[3]};
    }
  },
  practice: {
    title:"Adapt the Equipment While Keeping the Skill",
    controls:[nes114LabChoice("Skill",[[0,"Catch"],[1,"Roll to a target"],[2,"Balance"]]),
      nes114LabChoice("Practice challenge",[[0,"Build control"],[1,"Increase challenge"]])],
    model([skill,more]) {
      const options=[
        [["Track a slow scarf","Receive it in personal space"],["Track a soft ball","Receive it from a longer distance"]],
        [["Roll a soft ball","Aim at a wide, nearby target"],["Roll the same ball","Aim at a smaller or farther target"]],
        [["Hold a stable shape","Use a broad base or approved support"],["Hold a stable shape","Change the base or position slowly"]]
      ][skill][more];
      return {graphic:nes114LabPath(options),summary:`${options.join(". ")}. Keep the goal of ${["receiving an object","directing an object","maintaining stability"][skill]} and change one challenge at a time. Use an accessible starting position and safe spacing.`};
    }
  },
  fitness: {
    title:"Match Movement Demands to Fitness",
    controls:[nes114LabChoice("Activity emphasis",[[0,"Sustain a brisk movement pattern"],[1,"Produce one high-force effort"],
      [2,"Repeat manageable resistance"],[3,"Move a joint through a comfortable range"]])],
    model([mode]) {
      const [name,because]=[
        ["Cardiorespiratory endurance","The participant sustains movement while breathing and circulation continue to support the effort."],
        ["Muscular strength","A high-force effort emphasizes the largest force that can be produced, rather than the count of repetitions."],
        ["Muscular endurance","Repeated manageable effort emphasizes maintaining work over time."],
        ["Flexibility","Exploring a comfortable range emphasizes how far a joint can move."]
      ][mode];
      return {graphic:nes114LabCards([["Primary component",name]]),summary:because+" A classroom task can support more than one component; classify it by the main demand."};
    }
  },
  movement: {
    title:"Change the Action and Classify the Skill",
    controls:[nes114LabChoice("Action",[[0,"Travel between floor spots"],[1,"Reach while staying on one spot"],[2,"Roll a soft ball toward a target"]]),
      nes114LabChoice("Support",[[0,"Standard classroom setup"],[1,"Adapt access or challenge"]])],
    model([mode,adapt]) {
      const cases=[
        ["Locomotor","The learner travels through the space.",["Use a clearly marked path.","Shorten the route or provide a mobility-accessible path."]],
        ["Nonlocomotor","The learner moves body parts without traveling.",["Show the reach direction first.","Offer a seated version with the same directional cue."]],
        ["Manipulative","The learner controls an object.",["Place an open target within a safe space.","Use a larger target and shorten the rolling distance."]]
      ][mode];
      return {graphic:nes114LabCards([["Skill type",cases[0]],["Instructional adjustment",cases[2][adapt]]]),
        summary:`${cases[1]} ${cases[2][adapt]} The movement goal determines the classification.`};
    }
  },
  dataMoves: {
    title:"Connect a Movement Graph to a Teaching Decision",
    controls:[nes114LabChoice("Measure",[[0,"Minutes of fictional activity breaks"],[1,"Practice attempts in a fictional lesson"]]),
      nes114LabChoice("Format",[[0,"Compare days"],[1,"Compare two sets of the same type"]])],
    model([measure,compare]) {
      const facts=measure?[3,7,9]:[4,6,8], axis=measure?"attempts":"minutes", labels=compare?["Set A","Set B","Set C"]:["Monday","Tuesday","Wednesday"];
      return {graphic:nes114LabBars(labels.map((x,i)=>[x,facts[i],`${facts[i]} ${axis}`]),10),
        summary:`In this invented data, ${labels[2]} has ${facts[2]-facts[0]} more ${axis} than ${labels[0]}. Use this comparison to justify an activity choice; these counts alone do not measure an individual’s health or effort.`};
    }
  }
};

nes114ArtsLabs.beat = {
  title:"Separate the Steady Beat From Accents",
  controls:[nes114LabChoice("Accented counts",[[0,"1 and 3"],[1,"2 and 4"],[2,"1 only"]]),
    nes114LabChoice("Subdivision",[[0,"One clap per count"],[1,"Two claps per count"]])],
  model([pattern,split]) {
    const accent=[[1,3],[2,4],[1]][pattern];
    return {graphic:nes114LabCards([1,2,3,4].map(n=>[`Count ${n}`,accent.includes(n) ? (split?"Strong then soft":"Strong") : (split?"Soft then soft":"Soft")])),
      summary:`Count 1, 2, 3, 4 evenly. Accent the first clap on count${accent.length===1?"":"s"} ${accent.join(" and ")}. ${split?"Clap twice per count without speeding up the underlying counts.":"Clap once per count."} Accents and subdivisions can change while the beat stays steady.`};
  }
};

nes114ArtsLabs.print = nes114LabStage("Follow the Image From Block to Paper",[
  ["Design a block","Raised surfaces can transfer ink to paper. Recessed surfaces ordinarily leave gaps in a relief print.",["Look for","Raised shapes and cut-away areas"]],
  ["Roll on ink","A roller deposits ink on the raised parts. A raised letter facing you will print as its mirror image after transfer.",["Look for","Ink on the raised surface"]],
  ["Press and lift","Place the inked block face down on paper and make contact. The print reverses the block design when it transfers.",["Look for","Transferred and reversed shapes"]]
],"Relief printing stage");

nes114ArtsLabs.nutrition = nes114LabStage("Connect a Classroom Example to a Nutrition Concept",[
  ["Compare food labels","Serving size tells how much the label values are based on. Compare the same amount of each food or account for the difference in serving sizes.",["Concept","Serving size"]],
  ["Plan a water break","Hydration means supplying the body with enough water for normal functions. Build opportunities to drink into the activity and let students access water when needed.",["Concept","Hydration"]],
  ["Compare a varied meal","Different foods contribute different nutrients. Use more than one example when teaching how foods support the body.",["Concept","Variety"]]
],"Classroom example");

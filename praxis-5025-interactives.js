"use strict";

// These models are shared with the numeracy guide. The task on each page
// connects the model to the specific 5025 learning objective.
const praxis5025InteractiveModels = {
  "early-quantity-and-position": [["countSet","Rearrange the same number of counters. Compare the count for the whole set with the position of one counter."]],
  "place-value": [["wholePlace","Build a number and exchange one ten for ten ones. Record two groupings and show why the total remains unchanged."]],
  "mental-math": [["jumps","Find the first benchmark before advancing. Explain why the length of both jumps together equals the original addend."]],
  "addition-subtraction": [["jumps","Model a story with a known start and result. Hide the length of the combined jump and explain how to recover the missing change."]],
  "multiplication-division": [["groups","Use the same collection for sharing and packing. Explain how the number of groups and the number per group switch roles."]],
  "multistep-whole-number-problems": [["batches","Name the units after each step. Check the final result against an estimate made with rounded starting quantities."]],
  "fraction-meanings": [["decimalGrid","Describe the shaded amount in hundredths and as a percent. Check which grid represents one whole."]],
  "fraction-models": [["equivalents","Count the chosen unit fractions before and after refinement. Identify one original part and its smaller pieces."]],
  "compare-fractions": [["commonUnits","Predict which fraction is larger, then rename both using equal-sized parts and compare."]],
  "pattern-rules": [["pattern","Compare the first term and the amount added at each new stage. Identify how each part appears in the rule."]],
  "operation-properties": [["area","Keep layers set to one. Rotate a rectangular array by swapping rows and columns. Compare totals and explain the operation property."]],
  "unknowns-in-equations": [["equation","Predict the value that balances the equation, then verify by evaluating both sides."]],
  "shape-attributes": [["prisms","Compare visible faces and distinguish face, edge, and vertex. Find another representation of the same solid."]],
  "measurement-and-units": [["measures","Predict the end reading for the same object from two starting marks and verify that its length does not change."],
    ["convert","Compare feet and inches or liters and milliliters. Name the larger unit before converting."]],
  "area-and-perimeter": [["area","Use one layer and find two rectangles with the same area but different boundary lengths."]],
  "data-displays": [["chart","Choose a display and read two values using the common scale. Compare their difference with a new value after changing the last count."]],
  "map-skills": [["coordinates","Treat the axes as a classroom floor grid. Describe one location and one route from a stated starting point."]],
  "scientific-inquiry": [["investigation","Choose a variable to change and explain what must remain the same for a fair comparison."]],
  "properties-of-matter": [["particles","Compare the modeled arrangements. Explain which visible property of each state the model helps represent."]],
  "physical-energy": [["light","Change one part of a light interaction. Describe whether the model shows a reflected, transmitted, or absorbed part."],
    ["branches","Trace a complete route through the battery and a device. Explain what a gap prevents and compare with another complete path."]],
  "force-and-motion": [["force","Predict the direction of the net force before selecting equal and unequal push and friction values."]],
  "sky-and-daylight": [["moon","Find a crescent and a fuller phase and compare how much of the lit half is visible in each position."],
    ["seasons","Compare daylight at the same hemisphere in different orbital positions. Identify the direction of the axis."]],
  "earth-materials-and-weather": [["sediment","Follow one grain and identify where breaking, movement, and settling are shown."],
    ["waterCycle","Follow more than one route for water after precipitation and explain where a state change occurs."]],
  "organisms-and-habitats": [["plantEnergy","Change one condition and trace its effect on the plant’s ability to obtain resources or make sugars."]],
  "life-cycles-and-traits": [["lifeStages","Record one observable feature at each stage and explain how reproduction connects one generation to the next."]],
  "ecosystem-relationships": [["foodWeb","Name one direct feeding link and predict a second effect farther along the modeled web."]],
  "engineering-and-technology": [["ramp","Choose a shorter and a longer ramp that raise the same load to the same height. Compare the length and ideal force under equal conditions."]],
  "wellness-and-prevention": [["prevention","Identify what germ-transfer route the procedure interrupts and when to use it."],
    ["nutrition","Compare two meal examples by nutritional variety rather than judging an individual food by itself."]],
  "body-systems": [["systems","Follow oxygen from the lungs to a moving muscle and name the system carrying it at each stage."]],
  "personal-and-community-health": [["support","Choose a response that matches the situation and explain how a school adult can connect students with support."]],
  "motor-development": [["movement","Separate the skill being practiced from the space, effort, or relationship that changes the task demand."]],
  "fitness-and-participation": [["fitness","Compare the main physical demand in two tasks and identify an observation that would show improvement."]],
  "purposes-of-the-arts": [["contrast","Compare two versions and identify which visible evidence supports a proposed purpose."]],
  "visual-art-models": [["contrast","Change one visual feature and describe its effect on the focal point."],
    ["print","Track how the same image changes during transfer from block to paper."]],
  "music-elements": [["beat","Tap the same steady counts while changing accents or the number of claps per count. Explain what changed and what stayed steady."]],
  "dance-elements": [["dance","Hold the timing steady while changing space or energy. Describe the resulting movement in dance vocabulary."]],
  "theater-and-arts-integration": [["drama","Try two staging choices for the same scene. Explain how each directs a viewer’s attention."]]
};

function praxis5025ExtraModels(id) {
  const models = praxis5025InteractiveModels[id] || [];
  return models.map(([model, directions]) => nes114RenderLab(model, directions)).join("");
}

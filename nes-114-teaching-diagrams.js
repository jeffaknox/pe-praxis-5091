"use strict";

const nes114Diagrams = {
  "0001.4": () => nes114PathFigure("From a Shorter Bar to a Longer Bar",
    [["8 cubes", "Shorter quantity"], ["+4 cubes", "Comparison gap"], ["12 cubes", "Longer quantity"]],
    "The four-unit gap connects 8 + 4 = 12 and 12 − 8 = 4."),
  "0001.7": () => depthTable(["Two Meanings of Division", ["Question", "Known", "Unknown"],
    [["24 counters shared among 6 groups","Six groups","Four counters per group"],
     ["Arrange 24 counters in groups of 6","Six counters per group","Four groups"]]]),
  "0002.6": () => {
    const cells = Array.from({length:100}, (_, index) => index%10 < 6 ? '<i class="filled"></i>' : '<i></i>').join("");
    return `<figure class="nes114-path-figure"><figcaption>One Whole, Three Equivalent Names</figcaption>
      <div class="nes114-hundred-grid" aria-hidden="true">${cells}</div>
      <p>Six complete columns with 10 shaded cells each give 60 of 100 cells. The unshaded four columns contain the remaining 40 cells. The same amount is 3/5 = 0.60 = 60%.</p></figure>`;
  },
  "0002.7": () => depthTable(["Scale Both Ingredients Together", ["Number of Kits", "Concentrate", "Water"],
    [["1","3 cups","5 cups"],["2","6 cups","10 cups"],["3","9 cups","15 cups"]]]),
  "0003.7": () => mathChart("Compare a Linear Rule and a Nonlinear Rule","Input x","Output y",[0,1,2,3,4],[0,4,8,12,16],
    [["2x + 1",[[0,1],[1,3],[2,5],[3,7],[4,9]],true],["x²",[[0,0],[1,1],[2,4],[3,9],[4,16]],true]],
    "The first series adds 2 to y for each unit increase of x. The second adds 1, 3, 5, and 7. Both rules assign one y to each x."),
  "0004.1": () => praxis5003AngleClassification(),
  "0004.2": () => mathPrismNet(),
  "0004.5": () => mathChart("Reflect Points Across the Vertical Axis","x","y",[-4,-3,-2,-1,0,1,2,3,4],[0,1,2,3,4],
    [["Original",[[1,1],[3,1],[2,3],[1,1]],true],["Reflection",[[-1,1],[-3,1],[-2,3],[-1,1]],true]],
    "Each original vertex and its reflection have the same y-coordinate and opposite x-coordinates. They lie equally far from x = 0."),
  "0004.7": () => depthTable(["Same Mean, Different Spread", ["Data Set", "Mean", "Median", "Range"],
    [["4, 5, 6","5","5","2"],["0, 5, 10","5","5","10"]]]),
  "0004.11": () => mathBarChart("Use the Axis to Read Each Bar",["Art","Music","Dance"],
    [["Responses",[5,10,15]]],"The bars reach 5, 10, and 15 responses. Between two labeled marks are five responses, regardless of how tall the bars look.",20),
  "0005.2": () => praxis5005FoundationImage("II.A.2"),
  "0005.4": () => nes114PathFigure("One Butterfly Life Cycle",
    [["Egg","Embryo develops"],["Larva","Feeds and grows"],["Pupa","Body reorganizes"],["Adult","Can reproduce"]],
    "A new cycle can begin with eggs laid by the adult. The sequence repeats across generations."),
  "0005.6": () => nes114PathFigure("One Energy Path Through a Food Web",
    [["Grass","Producer"],["Grasshopper","Primary consumer"],["Frog","Secondary consumer"],["Hawk","Higher-level consumer"]],
    "From left to right, energy travels from food to eater. Decomposers can break down dead matter from any level, returning materials that can be reused."),
  "0005.8": () => depthTable(["What Can This Test Show?", ["Design Choice", "Example"],
    [["Factor changed","Hours of available light"],["Response measured","Change in plant height"],["Factors kept comparable","Plant type, water, soil, and observation time"],["Evidence to review","Repeated heights and variation across plants"]]]),
  "0006.1": () => praxis5005FoundationImage("I.D.5"),
  "0006.2": () => depthTable(["Separate Five Common Sky Patterns", ["Pattern", "What Produces It", "Useful Evidence"],
    [["Day and night","Earth’s rotation","The same place moves to the lit and dark sides in one turn."],
     ["Seasons","Axial tilt as Earth orbits the Sun","The two hemispheres have opposing seasons."],
     ["Moon phases","Changing viewing geometry of the Moon’s lit half","A quarter Moon looks half lit from Earth."],
     ["Eclipses","Sun, Earth, and Moon align closely enough for one object's shadow to fall on another","A lunar eclipse can occur near full Moon but does not happen at every full Moon."],
     ["Tides","Differences in gravitational pull, largely from the Moon, plus the Sun","Local coastlines shape the exact timing and height."]]]),
  "0006.3": () => praxis5005FoundationImage("I.C.5") + nes114PathFigure("Break Down, Move, and Settle",
    [["Weathering","Breaks or alters rock in place"],["Erosion","Carries loosened material"],["Deposition","Leaves the sediment in a new location"]],
    "A stream can perform different processes at different places. Look for a change in the material, its location, or where it accumulates."),
  "0006.4": () => praxis5005FoundationImage("I.B.3"),
  "0006.5": () => depthTable(["Match Evidence to the Claim", ["Claim", "Record to Compare"],
    [["It rained yesterday.","A dated report or rain-gauge reading."],["This location tends to have wetter winters.","Many years of seasonal averages and their variability."],["Winter rainfall is changing over time.","A long record for the location with consistent measurement."]]]),
  "0007.1": () => praxis5005FoundationVisuals["III.A.1"](),
  "0007.4": () => depthTable(["Recognize Each Machine", ["Machine", "Example", "Feature to Point Out"],
    [["Lever","Crowbar","Rigid bar turns about a fulcrum."],["Pulley","Flagpole rope","Grooved wheel redirects a rope."],
     ["Wheel and axle","Doorknob","Large wheel and smaller shaft turn together."],["Inclined plane","Ramp","A longer sloping path reaches a height."],
     ["Wedge","Doorstop","Sloping faces fit under or separate material."],["Screw","Jar lid thread","An inclined plane winds around a cylinder."]]]),
  "0007.5": () => depthTable(["Three Different Paths for Light", ["Observation", "Process", "What to Trace"],
    [["The light spot moves after a mirror turns.","Reflection","Light changes direction at the surface."],
     ["A straw appears shifted at the water surface.","Refraction","Light bends at an angle between air and water."],
     ["A card creates a patch with less light.","Shadow","The card blocks direct paths to part of the screen."]]]),
  "0007.7": () => praxis5005FoundationVisuals["III.D.6"](),
  "0007.9": () => nes114PathFigure("Track Energy Through a Flashlight",
    [["Battery","Chemical energy available"],["Closed circuit","Electrical transfer"],["Bulb","Light and thermal transfer"]],
    "The battery transfers energy through the circuit. The bulb lights and warms, while energy also spreads into the surroundings."),
  "0008.4": () => `<figure class="nes114-path-figure"><figcaption>Use Value to Direct Attention</figcaption>
    <div class="nes114-value-example" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
    <p>Three light shapes sit beside one very dark shape. The dark shape stands out because its value contrasts with the light ones. Comparable contrast can also draw attention at a different location.</p></figure>`,
  "0008.7": () => nes114PathFigure("Move Oxygen From Air to Working Muscles",
    [["Lungs","Exchange gases"],["Blood and heart","Carry oxygen through circulation"],["Muscle cells","Use oxygen as they release energy from nutrients"]],
    "Air stays in the airways and lungs. Oxygen passes into the blood, which carries it to cells throughout the body."),
  "0008.8": () => nes114PathFigure("Practice the Handwashing Sequence",
    [["Wet","Use clean running water"],["Lather","Use soap"],["Scrub","At least 20 seconds"],["Rinse","Use running water"],["Dry","Use a clean towel or air dryer"]],
    "Include backs of hands, spaces between fingers, and under nails. Model the sequence before learners try it."),
  "0008.13": () => depthTable(["Classify the Action You Observe", ["Movement Goal", "Clue", "Example"],
    [["Locomotor","Body travels","Gallop to a marker."],["Nonlocomotor","Body changes shape or position in one spot","Reach while staying at the marker."],
     ["Manipulative","Object is controlled","Roll a soft ball to a partner."]]])
};

function nes114PathFigure(title, stages, note) {
  return `<figure class="nes114-path-figure"><figcaption>${html(title)}</figcaption>
    <ol>${stages.map(([label, detail]) => `<li><strong>${html(label)}</strong><span>${html(detail)}</span></li>`).join("")}</ol>
    <p>${html(note)}</p>
  </figure>`;
}

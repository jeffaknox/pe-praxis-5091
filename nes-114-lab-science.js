"use strict";

const nes114ScienceLabs = {
  living: nes114LabStage("Sort Evidence of Living Processes",[
    ["Dormant seed","The seed is alive. Germination under suitable conditions can reveal growth and development.",["Evidence","Germinates later"]],
    ["Mechanical toy","The toy can move when powered. It does not grow through cell activity or carry out life processes on its own.",["Movement","External power"]],
    ["Growing seedling","The seedling uses resources and grows. Its root, stem, and leaves have different functions.",["Evidence","Organized growth"]]
  ],"Object"),

  lifeStages: nes114LabStage("Follow Butterfly Development",[
    ["Egg","An embryo develops inside the egg. The egg is present before the caterpillar hatches.",["Next stage","Larva"]],
    ["Larva","The caterpillar feeds and grows. It is an immature butterfly rather than an adult that will simply grow larger.",["Next stage","Pupa"]],
    ["Pupa","Body structures reorganize during metamorphosis. The adult emerges from the pupa.",["Next stage","Adult"]],
    ["Adult","An adult can reproduce; eggs laid by the adult begin the next generation.",["Next generation","Egg"]]
  ],"Current stage"),

  plantEnergy: {
    title:"Trace the Inputs and Outputs of a Plant",
    controls:[nes114LabChoice("Process",[[0,"Photosynthesis"],[1,"Cellular respiration"]]),
      nes114LabChoice("Condition",[[0,"Light is available"],[1,"Darkness"]])],
    model([resp,dark]) {
      if (resp) return {graphic:nes114LabPath(["Sugar + oxygen","Cellular respiration","Usable energy + carbon dioxide + water"]),
        summary:"Plant cells can carry out respiration in light or dark when they have fuel and oxygen. Respiration releases usable energy from sugars."};
      return {graphic:nes114LabPath(["Water + carbon dioxide",dark?"No light":"Added light energy",dark?"No light-driven sugar production":"Sugars + oxygen"]),
        summary:dark?"Without light, the leaf does not carry out light-driven photosynthesis. Its cells can still respire.":"Photosynthesis uses light energy to build sugars from water and carbon dioxide, releasing oxygen. Roots supply water, not ready-made sugar."};
    }
  },

  fieldKey: {
    title:"Classify by Shared Evidence",
    controls:[nes114LabChoice("Organism",[[0,"Bat"],[1,"Sparrow"],[2,"Dolphin"],[3,"Turtle"]]),
      nes114LabChoice("Clue to emphasize",[[0,"Movement"],[1,"Body covering and care of young"]])],
    model([id,trait]) {
      const facts=[
        ["Flies","Fur and milk to young","Mammal"],
        ["Flies","Feathers","Bird"],
        ["Swims","Feeds young with milk","Mammal"],
        ["Swims or walks","Scaly skin and a shell","Reptile"]
      ][id];
      return {graphic:nes114LabCards([[trait?"Shared traits":"Observed movement",facts[trait]],["Classification evidence",trait?facts[2]:"A second clue is needed"]]),
        summary:trait?`${facts[1]} supports the classification ${facts[2].toLowerCase()}. An animal’s way of moving can overlap across groups.`:
          `${facts[0]} describes how this animal moves. Movement alone may fit more than one group; use the body and reproduction clues to classify it.`};
    }
  },

  foodWeb: {
    title:"Change One Link in a Food Web",
    controls:[nes114LabChoice("Change",[[0,"All food sources available"],[1,"Fewer insects"],[2,"Fewer seeds"]]),
      nes114LabChoice("Organism to track",[[0,"Frog"],[1,"Bird"]])],
    model([event,animal]) {
      const primary=animal?"Bird":"Frog";
      const messages=[
        ["Insects provide energy to frogs.","Insects and seeds both provide energy to these birds."],
        ["With fewer insects, frogs have less of their modeled food source.","Insects decline, but seeds provide another modeled food source for the birds."],
        ["Seed loss has no direct arrow to frogs in this model; indirect effects are still possible.","Birds have fewer seeds available, but insects are another modeled food source."]
      ];
      return {graphic:nes114LabCards([["Consumer",primary],["Insect input",event===1?"Fewer insects":"Insects available"],["Seed input",animal?(event===2?"Fewer seeds":"Seeds available"):"No direct link in this model"]]),
        summary:messages[event][animal]+" A real ecosystem may have additional pathways and responses."};
    }
  },

  inheritance: {
    title:"Separate Inherited Variation and Growing Conditions",
    controls:[nes114LabChoice("Compare",[[0,"One variety at two light levels"],[1,"Two varieties at one light level"],[2,"Two varieties at two light levels"]])],
    model([i]) {
      const conditions=[
        [["Variety A · low light","Variety A · higher light"],"Light changes while variety stays fixed. A measured difference could support a light effect if other conditions are comparable."],
        [["Variety A · same light","Variety B · same light"],"Variety changes while light stays fixed. Differences may be related to inherited variation; keep water, soil, and observation time comparable."],
        [["Variety A · low light","Variety B · higher light"],"Both variety and light changed. A height difference does not isolate either influence."]
      ][i];
      return {graphic:nes114LabCards([["Group A",conditions[0][0]],["Group B",conditions[0][1]]]),summary:conditions[1]};
    }
  },

  investigation: {
    title:"Build a Fair Seedling Comparison",
    controls:[nes114LabChoice("Group B light",[[0,"Same as group A"],[1,"Brighter than group A"]],1),
      nes114LabChoice("Group B water",[[0,"Same as group A"],[1,"More than group A"]]),
      nes114LabChoice("Outcome measured",[[0,"Height gain over two weeks"],[1,"Color of the label"]])],
    model([light,water,measure]) {
      const isFair=light&&!water&&!measure;
      const summary=isFair?"Only light changes, and height gain measures growth. Use repeated measurements with matching soil, plant variety, and observation times.":measure?"Label color does not measure plant growth. Record a growth measure such as height gain while keeping other conditions comparable.":light&&water?"Both light and water change, so the comparison cannot isolate a light effect.":"You have not isolated a change in light. Change light while keeping water fixed to test the effect.";
      return {graphic:nes114LabCards([["Light",light?"Different":"Same"],["Water",water?"Different":"Same"],["Outcome",measure?"Label color":"Height gain"]]),summary};
    }
  },

  solar: {
    title:"Trace What Orbits What",
    controls:[nes114LabChoice("Object",[[0,"Earth"],[1,"Earth’s Moon"],[2,"Halley’s Comet"],[3,"Sun"]])],
    model([i]) {
      const cases=[
        ["Earth","Sun","Planet","Earth orbits the Sun and reflects sunlight."],
        ["Earth’s Moon","Earth","Natural satellite","The Moon orbits Earth and reflects sunlight. Its satellite classification comes from what it orbits."],
        ["Halley’s Comet","Sun","Comet","The comet orbits the Sun. Its icy material can release gas and dust as it warms near the Sun."],
        ["Sun","Center of the Milky Way","Star","The Sun produces light and is the star of our solar system. On a larger scale it orbits the center of the Milky Way."]
      ][i];
      return {graphic:nes114LabCards([["Object",cases[0]],["Orbits",cases[1]],["Type",cases[2]]]),summary:cases[3]};
    }
  },

  moon: {
    title:"Change the Moon’s Position",
    controls:[nes114LabChoice("Phase",[[0,"New Moon"],[1,"Waxing crescent"],[2,"First quarter"],[3,"Full Moon"],[4,"Last quarter"],[5,"Waning crescent"]],2)],
    model([phase]) {
      const cases=[
        [0,0,"The sunlit half faces mostly away from Earth."],
        [.23,0,"Less than half of the visible disk is lit, and that share is increasing."],
        [.5,0,"Half of the visible disk is lit, and the lit share is increasing."],
        [1,0,"Nearly the entire Earth-facing disk appears lit."],
        [.5,1,"Half of the visible disk is lit, and the lit share is decreasing."],
        [.23,1,"Less than half of the visible disk is lit, and that share is decreasing."]
      ];
      const [fraction,waning,view]=cases[phase], rows=Array.from({length:41},(_,i)=>i/20-1);
      const boundary=(y,scale)=>50*(1+(waning?-1:1)*scale*Math.sqrt(Math.max(0,1-y*y)));
      const outline=rows.map(y=>[boundary(y,1),50*(1+y)])
        .concat(rows.slice().reverse().map(y=>[boundary(y,1-2*fraction),50*(1+y)]));
      const shape=outline.map(([x,y])=>`${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",");
      return {graphic:`<div class="nes114-lab-moon"><i style="clip-path:polygon(${shape})"></i></div>`,
        summary:view+" Outside an eclipse, roughly half the Moon as a whole receives sunlight. The image uses one orientation for comparison; the side that appears lit can look different from different locations."};
    }
  },

  seasons: {
    title:"Compare Sunlight in the Two Hemispheres",
    controls:[nes114LabChoice("Point in Earth’s orbit",[[0,"June solstice"],[1,"September equinox"],[2,"December solstice"],[3,"March equinox"]]),
      nes114LabChoice("Observer",[[0,"Northern midlatitude"],[1,"Southern midlatitude"]])],
    model([season,south]) {
      const equinox=season%2===1, more=season===2?south:!south;
      const tilt=equinox?"Neither hemisphere tilted toward the Sun":more?"Observer’s hemisphere tilted toward the Sun":"Observer’s hemisphere tilted away from the Sun";
      const daylight=equinox?"About 12 hours":more?"Longer than 12 hours":"Shorter than 12 hours";
      return {graphic:nes114LabCards([["Geometry",tilt],["Daylight at this location",daylight],["Midday Sun",equinox?"Intermediate angle":more?"Higher seasonal angle":"Lower seasonal angle"]]),
        summary:`${daylight} of daylight at the chosen location. ${tilt}. Change hemispheres while keeping the date fixed and compare.`};
    }
  },

  sediment: nes114LabStage("Track a Grain of Sediment",[
    ["Rock cracks","A piece breaks from the rock but stays in place. That is physical weathering.",["Evidence","Material breaks in place"]],
    ["Water carries the piece","The current transports the grain. That is erosion, which moves material to a different place.",["Evidence","Material travels"]],
    ["The grain settles","When the current can no longer carry the grain, it settles to the bottom. That is deposition.",["Evidence","Material accumulates"]]
  ],"Process evidence"),

  waterCycle: {
    title:"Trace a Route Through the Watershed",
    controls:[nes114LabChoice("Rain falls on",[[0,"A vegetated slope"],[1,"A paved lot"],[2,"A cold mountain"]]),
      nes114LabChoice("Process to trace",[[0,"Surface movement"],[1,"Water storage or soil"]])],
    model([surface,track]) {
      const nodes=[
        [["Rain","Runoff","Stream"],["Rain","Soil infiltration","Groundwater storage"]],
        [["Rain","Paved runoff","Storm drain"],["Rain","Shallow puddle","Evaporation"]],
        [["Snowpack","Melting","Stream flow"],["Snowfall","Snow storage","Later melting"]]
      ][surface][track];
      return {graphic:nes114LabPath(nodes),summary:`One possible route is ${nodes.join(" to ")}. Changing the surface changes how quickly water moves or where it can be stored. This is a simplified route, not a forecast.`};
    }
  },

  climate: {
    title:"Compare Daily Observations With a Long Record",
    controls:[nes114LabChoice("Record length",[[0,"Five daily observations"],[1,"Thirty annual averages"]]),
      nes114LabChoice("Location",[[0,"Town A"],[1,"Town B"]])],
    model([record,place]) {
      const values=record?(place?[18,19,19]:[15,16,17]):(place?[19,22,18,23,20]:[17,13,16,15,14]);
      const names=record?["First decade","Second decade","Third decade"]:["Mon","Tue","Wed","Thu","Fri"];
      return {graphic:nes114LabBars(names.map((name,i)=>[name,values[i],`${values[i]} °C`]),25),
        summary:`Illustrative data for ${place?"Town B":"Town A"}: ${values.map(x=>x+" °C").join(", ")}. ${record?"The bars summarize three decades of annual averages. A long record can reveal a climate pattern.":"Daily fluctuations describe weather; five days cannot establish climate."}`};
    }
  },

  stock: {
    title:"Balance Resource Use and Replenishment",
    controls:[nes114LabChoice("Added each year",[2,4,6,8],1),nes114LabChoice("Used each year",[2,4,6,8],2),
      nes114LabChoice("Number of years",[1,2,3,4,5],3)],
    model([gain,loss,years]) {
      const amount=Math.max(0,30+(gain-loss)*years);
      return {graphic:nes114LabBars([["Start",30],["After comparison",amount]],60),
        summary:`Start with 30 units. With ${gain} added and ${loss} used per year, the simplified model gives ${amount} remaining after ${years} years. ${gain===loss?"The stock is stable as additions and use balance.":gain>loss?"The stock increases.":"The stock declines because use exceeds replenishment."}`};
    }
  }
};

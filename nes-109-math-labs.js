"use strict";

function nes109MathCells(values, columns = values.length) {
  return nes114LabCells(columns, values);
}

function nes109MathFrame(first, second = 0) {
  const slots = Math.max(10, 10 * Math.ceil((first + second) / 10));
  return nes109MathCells(Array.from({length:slots}, (_, index) =>
    index < first ? "marked" : index < first + second ? "contrast" : ""), 5);
}

function nes109MathShape(name, tilt) {
  const points = {triangle:"50% 0,100% 100%,0 100%", square:"0 0,100% 0,100% 100%,0 100%",
    rectangle:"0 0,100% 0,100% 66%,0 66%", circle:null};
  return `<div style="padding:1.5rem 2rem"><div style="width:5rem;height:5rem;background:#19736c;
    ${name === "circle" ? "border-radius:50%;" : "clip-path:polygon(" + points[name] + ");"}
    transform:rotate(${tilt}deg)"></div></div>`;
}

Object.assign(nes114Labs, {
  nes109Count:{
    title:"Move Counters Onto a Ten-Frame",
    controls:[nes114LabChoice("Counters",[0,3,5,6,7,8,9,10],4),
      nes114LabChoice("Arrangement",[[0,"Ten-frame"],[1,"One row"],[2,"Pairs"]])],
    model([count, arrangement]) {
      const tenFrame = arrangement === 0;
      const columns = arrangement === 2 ? 2 : 10;
      const diagram = tenFrame ? nes109MathFrame(count) : nes109MathCells(Array(count).fill("marked"),columns);
      return {graphic:diagram + nes114LabCards([["Objects",count+" counters"],["Numeral",count]]),
        summary:tenFrame
          ? `The numeral ${count} names the total. The frame has ${count} filled and ${10-count} empty spaces.`
          : `There are still ${count} counters. Changing the arrangement keeps the total ${count}.`};
    }
  },
  nes109Operations:{
    title:"Build a Sum, Difference, or Missing Part",
    controls:[nes114LabChoice("Story",[[0,"Join two parts"],[1,"Remove a part"],[2,"Find a missing part"]]),
      nes114LabChoice("First group",[5,7,8,9],1),nes114LabChoice("Second group",[1,2,3,4],2)],
    model([story,a,b]) {
      const choices = [
        [nes109MathFrame(a,b),`${a} + ${b} = ${a+b}`,`Join ${a} and ${b} counters. The total is ${a+b}.`],
        [nes109MathFrame(a-b,b),`${a} − ${b} = ${a-b}`,`Make ${a} counters. The ${b} amber counters show the part to remove. ${a-b} stay.`],
        [nes109MathFrame(a-b,b),`${a-b} + □ = ${a}; □ = ${b}`,`Start with a known part of ${a-b}. ${b} more counters fill the known total of ${a}.`]
      ];
      const [picture,equation,summary] = choices[story];
      return {graphic:picture + nes114LabCards([["Equation",equation]]),summary:summary + " " + equation + "."};
    }
  },
  nes109Patterns:{
    title:"Build and Translate a Tile Pattern",
    controls:[nes114LabChoice("Repeat unit",["AB","AAB","ABB","ABC"]),
      nes114LabChoice("Representation",[[0,"Pattern tiles"],[1,"Claps and taps"]]),
      nes114LabChoice("Tiles already shown",[5,6,7,8,9],1)],
    model([unit, mode, count]) {
      const tiles = Array.from({length:count}, (_, index) => unit[index % unit.length]);
      const codes = mode ? {A:"Clap", B:"Tap", C:"Snap"} : {A:"Circle", B:"Square", C:"Triangle"};
      const tileIcons = {A:"●", B:"■", C:"▲"};
      const next = unit[count % unit.length];
      return {graphic:nes114LabCards(tiles.map((letter,index) => [index+1,mode ? codes[letter] : tileIcons[letter] + " " + codes[letter]])) +
        nes114LabCards([["Repeating unit",unit],["Next element",codes[next]]]),
        summary:`A means ${codes.A}, B means ${codes.B}, and C means ${codes.C}. The displayed sequence is ${tiles.map(letter=>codes[letter]).join(", ")}. The next element is ${codes[next]}. The repeating unit is ${unit}.`};
    }
  },
  nes109Shapes:{
    title:"Rotate a Shape and Check Its Attributes",
    controls:[nes114LabChoice("Cutout",["triangle","square","rectangle","circle"]),
      nes114LabChoice("Turn",[[0,"Original"],[45,"45 degrees"],[90,"90 degrees"]])],
    model([name, tilt]) {
      const facts = {triangle:"3 straight sides and 3 vertices",square:"4 equal sides and 4 right angles",
        rectangle:"4 straight sides and 4 right angles",circle:"a curved boundary and no vertices"};
      return {graphic:nes109MathShape(name,tilt) + nes114LabCards([["Name",name],["Attributes",facts[name]]]),
        summary:`Turning the ${name} ${tilt} degrees does not change its attributes. It has ${facts[name]}.`};
    }
  },
  nes109Measure:{
    title:"Measure One Length With Two Units",
    controls:[nes114LabChoice("Ribbon length",[8,10,12],2),nes114LabChoice("Unit length",[[1,"1 cm tile"],[2,"2 cm cube train"]])],
    model([length, unit]) {
      const count = length/unit;
      return {graphic:nes109MathCells(Array(length).fill("marked")) +
        nes109MathCells(Array(count).fill("contrast")) +
        nes114LabCards([["Unit count",count],["Recorded length",`${count} × ${unit} cm = ${length} cm`]]),
        summary:`The ribbon is ${length} centimeters long. It fits ${count} identical units of ${unit} centimeter${unit===1?"":"s"} each, without gaps or overlaps.`};
    }
  },
  nes109Data:{
    title:"Turn Votes Into a Picture, Bar, and Number",
    controls:[nes114LabChoice("Votes for blocks",[1,2,3,4,5,6],4),
      nes114LabChoice("Votes for puzzles",[1,2,3,4,5,6],2),
      nes114LabChoice("Votes for books",[1,2,3,4,5,6],3)],
    model([blocks,puzzles,books]) {
      const rows = [["Blocks",blocks],["Puzzles",puzzles],["Books",books]];
      const total = blocks+puzzles+books, difference = Math.abs(blocks-puzzles);
      return {graphic:rows.map(([label,n]) => `<div><span>${label}</span>${nes109MathCells(Array.from({length:6},(_,i)=>i<n?"marked":""))}</div>`).join("") +
        nes114LabBars(rows,6) + nes114LabCards([["Total votes",total],["Difference: blocks and puzzles",difference]]),
        summary:`Each filled square represents one vote. Blocks: ${blocks}. Puzzles: ${puzzles}. Books: ${books}. There are ${total} votes. Blocks and puzzles differ by ${difference} votes.`};
    }
  },
  nes109Chance:{
    title:"Compare a Counter Bag With Trial Results",
    controls:[nes114LabChoice("Teal counters",[0,1,2,3,4,5,6],4)],
    action:"Draw 12 times with replacement",
    run([teal]) { return Array.from({length:12}, () => Math.random() < teal/6).filter(Boolean).length; },
    model([teal], observed) {
      const gold = 6-teal;
      const comparison = teal === gold ? "The two colors are equally likely." : (teal > gold ? "Teal is more likely." : "Gold is more likely.");
      const summary = `The bag has ${teal} teal and ${gold} gold counters. Teal has ${teal} out of 6 chances. ${comparison}` +
        (observed === undefined ? "" : ` This run gave ${observed} teal and ${12-observed} gold. Each counter was returned before the next draw.`);
      return {graphic:nes109MathCells([...Array(teal).fill("marked"),...Array(gold).fill("contrast")]) +
        nes114LabCards([["Teal counters",teal],["Gold counters",gold],["Chance of teal",teal+"/6"]]) +
        (observed === undefined ? "" : nes114LabBars([["Teal draws",observed],["Gold draws",12-observed]],12)),summary};
    }
  },
  nes109Teaching:{
    title:"Move From Child Strategy to Teaching Action",
    controls:[nes114LabChoice("Observed approach",[[0,"Counts all"],[1,"Counts on"],[2,"Makes ten"]])],
    model([approach]) {
      const states = [
        ["Counts all 8 and 5 from the beginning", "Keep the set of 8 intact and model counting on 9, 10, 11, 12, 13."],
        ["Starts at 8 and counts on 5 moves", "Shift 2 of the added counters to complete ten. Connect the remaining 3 to 10 + 3."],
        ["Makes ten with 2 of the 5 and has 3 left to add", "Offer 9 + 6. Ask what changes in the parts when the first group is one from ten."]
      ];
      return {graphic:nes109MathFrame(8,5) + nes114LabCards([["Same sum","8 + 5 = 13"],["Evidence",states[approach][0]],["Next Move",states[approach][1]]]),
        summary:states[approach].join(". ")};
    }
  }
});

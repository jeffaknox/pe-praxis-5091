"use strict";

const nes114GeometryLabs = {
  angle: {
    title:"Turn an Angle",
    controls:[nes114LabChoice("Opening in degrees",[20,45,75,90,110,145,180],1),
      nes114LabChoice("Ray length",[[35,"Short"],[58,"Long"]],1)],
    model([angle,length]) {
      const ground=length, kind=angle<90?"acute":angle===90?"right":angle<180?"obtuse":"straight";
      return {graphic:`<div class="nes114-lab-angle"><i class="angle-ray" style="--ray:0deg;--length:${ground}px"></i>
       <i class="angle-ray" style="--ray:-${angle}deg;--length:${length}px"></i><span>${angle}°</span></div>`,
       summary:`The opening is ${angle}°, a ${kind} angle. The ray length can change while the angle measure stays the same.`.replace("a acute","an acute").replace("a obtuse","an obtuse")};
    }
  },
  prisms: {
    title:"Count the Parts of a Prism",
    controls:[nes114LabChoice("Shape of each base",[[3,"Triangle"],[4,"Rectangle"],[5,"Pentagon"],[6,"Hexagon"]],1)],
    model([n]) {
      return {graphic:nes114LabCards([["Faces",n+2],["Edges",3*n],["Vertices",2*n]]),
        summary:`Each base has ${n} sides and ${n} vertices. Two bases plus ${n} joining faces give ${n+2} faces. Two sets of base edges and one set of joining edges give ${3*n} edges; two bases give ${2*n} vertices.`};
    }
  },
  scale: {
    title:"Resize a Rectangle",
    controls:[nes114LabChoice("Horizontal factor",[[0.5,"½"],[1,"1"],[1.5,"1½"],[2,"2"],[3,"3"]],3),
      nes114LabChoice("Vertical factor",[[0.5,"½"],[1,"1"],[1.5,"1½"],[2,"2"],[3,"3"]],3)],
    model([w,h]) {
      const same=w===h;
      const rectangle=(x,y)=>`<i style="inline-size:${18*x}px;block-size:${18*y}px"></i>`;
      return {graphic:`<div class="nes114-lab-rectangles"><div>Original${rectangle(4,2)}</div><div>Resized${rectangle(4*w,2*h)}</div></div>`,
        summary:`The original is 4 by 2 units; the image is ${4*w} by ${2*h}. ${same?"The matching scale factors preserve shape.":"Different horizontal and vertical factors change the side-length ratio."} ${w===1&&h===1?"The figures are also congruent.":""}`.trim()};
    }
  },
  area: {
    title:"Build Area, Perimeter, and Volume",
    controls:[nes114LabChoice("Columns",[1,2,3,4,5,6,7,8],3),
      nes114LabChoice("Rows",[1,2,3,4,5,6],1),nes114LabChoice("Layers",[1,2,3,4],2)],
    model([w,h,l]) {
      return {graphic:nes114LabCells(w,Array(w*h).fill("marked"))+
        nes114LabCards([["Area of one layer",`${w*h} square units`],["Boundary of one layer",`${2*(w+h)} units`],["Filled prism",`${w*h*l} cubic units`]]),
        summary:`A ${w}-by-${h} rectangle has ${w*h} square units of area and ${2*(w+h)} units around its boundary. Stack ${l} equal layers to make ${w*h*l} cubic units.`};
    }
  },
  coordinates: {
    title:"Transform a Point on the Coordinate Grid",
    controls:[nes114LabChoice("Original x",[-3,-2,-1,0,1,2,3],4),nes114LabChoice("Original y",[-3,-2,-1,0,1,2,3],5),
      nes114LabChoice("Transformation",[[0,"Reflect across the y-axis"],[1,"Reflect across the x-axis"],[2,"Turn 90° counterclockwise"],[3,"Slide 2 right and 1 up"]])],
    model([x,y,t]) {
      const [a,b]=[[-x,y],[x,-y],[-y,x],[x+2,y+1]][t];
      const backing=(u,v)=>`left:${100*(u+5)/10}%;bottom:${100*(v+5)/10}%;`;
      return {graphic:`<div class="nes114-lab-grid"><i style="${backing(x,y)}">A</i><i class="image-point" style="${backing(a,b)}">B</i></div>`,
        summary:`Original point A is (${x}, ${y}); image B is (${a}, ${b}). ${["Only horizontal position reverses.","Only vertical position reverses.","The origin stays fixed and (x, y) becomes (−y, x).","Add 2 to x and 1 to y."][t]}`};
    }
  },
  measures: {
    title:"Start a Ruler Away From Zero",
    controls:[nes114LabChoice("Start mark in centimeters",[0,1,2,3,4,5],2),nes114LabChoice("Object length in centimeters",[3,5,7,9],2)],
    model([start,length]) {
      const end=start+length;
      return {graphic:`<div class="nes114-lab-measure"><i style="margin-inline-start:${100*start/15}%;inline-size:${100*length/15}%"></i></div>
        ${nes114LabPath([`Start: ${start} cm`,`End: ${end} cm`,`Length: ${length} cm`])}`,
        summary:`The object spans marks ${start} to ${end}. Subtract the endpoints: ${end} − ${start} = ${length} centimeters. The end mark alone works only if the object starts at zero.`};
    }
  },
  convert: {
    title:"Change Units Without Changing the Object",
    controls:[nes114LabChoice("Number of larger units",[1,2,3,4,5],1),
      nes114LabChoice("Measurement",[[0,"Length: meters to centimeters"],[1,"Area: square meters to square centimeters"],[2,"Length: feet to inches"],[3,"Capacity: liters to milliliters"]])],
    model([value,mode]) {
      const [from,to,factor]=[["m","cm",100],["m²","cm²",10000],["ft","in",12],["L","mL",1000]][mode];
      return {graphic:nes114LabPath([`${value} ${from}`,`× ${factor}`,`${value*factor} ${to}`]),
        summary:`${value} ${from} equals ${value*factor} ${to}. ${mode===1?"Each side of a unit square uses a factor of 100, so use 100 × 100 for area.":"Smaller units give a larger numerical count for the same quantity."}`};
    }
  },
  center: {
    title:"Move an Outlier and Compare the Summaries",
    controls:[nes114LabChoice("Final observation",[9,12,20,29,39],0)],
    model([last]) {
      const values=[5,6,7,8,last], mean=values.reduce((sum,n)=>sum+n,0)/values.length;
      return {graphic:nes114LabBars(values.map((n,i)=>[`Observation ${i+1}`,n]),40)+
        nes114LabCards([["Mean",mean],["Median",7],["Range",last-5]]),
        summary:`For ${values.join(", ")}, the mean is ${mean}, the median is 7, and the range is ${last-5}. Changing only the maximum affects the total and extremes while the middle stays put.`};
    }
  },
  chart: {
    title:"Read a Display on a Common Scale",
    controls:[nes114LabChoice("Display",[[0,"Compare categories"],[1,"Follow values by day"]]),
      nes114LabChoice("Change the last count",[4,6,9,12],2)],
    model([view,final]) {
      const labels=view?["Mon","Tue","Wed","Thu"]:["Art","Music","Dance","Drama"];
      const values=[5,8,6,final];
      return {graphic:nes114LabBars(labels.map((v,i)=>[v,values[i]]),12),
        summary:view?`In day order the values are ${values.join(", ")}. From Wednesday to Thursday the signed change is ${final-6}. A line graph would connect these ordered daily values.`:
          `The category counts are ${labels.map((l,i)=>l+" "+values[i]).join(", ")}. Compare bars using the common maximum of 12; do not connect categories as though they represent time.`};
    }
  },
  sample: {
    title:"Compare a Prediction With Random Draws",
    controls:[nes114LabChoice("Marked counters in a bag of 10",[1,2,3,4,5,6,7,8,9],2),
      nes114LabChoice("Trials per run",[12,24,48],0)],
    action:"Run a new set of draws",
    model([marked,trials],sample) {
      const observed=sample?.filter(n=>n<marked).length;
      return {graphic:nes114LabCells(10,Array.from({length:10},(_,i)=>i<marked?"marked":""))+
        nes114LabCards([["Expected chance per draw",`${marked}/10`],["Observed in this run",sample?`${observed}/${trials}`:"Run a set"]]),
        summary:`There are ${marked} marked counters among ten. ${sample?`This run drew a marked counter ${observed} times in ${trials} draws with replacement. Results vary from run to run.`: "Predict the proportion before running a set of random draws."}`};
    },
    run([,trials]) { return Array.from({length:trials},()=>Math.floor(Math.random()*10)); }
  }
};

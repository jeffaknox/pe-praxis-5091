"use strict";

function praxis5003AngleClassification() {
  const examples = [
    ["acute", "Acute Angle", "Greater than 0° and less than 90°.",
      "Two rays make a narrow opening marked 45°.",
      "The arc marks a 45° turn, which is smaller than a 90° quarter turn."],
    ["right", "Right Angle", "Exactly 90°.",
      "A horizontal ray and a vertical ray meet at 90°, with a small square at the vertex.",
      "The rays make a 90° quarter turn. The small square marks the right angle."],
    ["obtuse", "Obtuse Angle", "Greater than 90° and less than 180°.",
      "A ray pointing right and a ray slanting up to the left form a 120° opening.",
      "The arc marks a 120° turn. It opens wider than 90° but stops short of 180°."],
    ["straight", "Straight Angle", "Exactly 180°.",
      "Two opposite rays form a straight line with a semicircular arc labeled 180°.",
      "The arc marks a 180° half turn. The rays point in opposite directions from the same vertex."]
  ];
  return `<section class="subsection" aria-labelledby="praxis-5003-angle-types">
    <h3 id="praxis-5003-angle-types">Four Types of Angles</h3>
    <p>The dot is the vertex, where the two rays meet. The curved mark shows the opening being measured. Turning the whole drawing or extending either ray leaves that measure the same.</p>
    <div class="math-angle-grid">${examples.map(([type, title, definition, alt, explanation]) => `
      <figure class="math-angle-card">
        <img src="./praxis-5003-angle-${type}.webp" width="600" height="300" loading="lazy" alt="${html(alt)}">
        <figcaption>
          <h4>${html(title)}</h4>
          <p>${html(definition)}</p>
          <p>${html(explanation)}</p>
        </figcaption>
      </figure>`).join("")}</div>
    <p>When you know the measure, compare it with 90° first. If it is greater than 90°, compare it with 180° to tell an obtuse angle from a straight angle.</p>
  </section>`;
}

// Original, precisely positioned HTML diagrams. The captions and data tables
// carry the same mathematical evidence for readers who cannot see the plots.
function mathChart(title, xLabel, yLabel, xTicks, yTicks, series, interpretation) {
  const xMin=xTicks[0],xMax=xTicks.at(-1),yMin=yTicks[0],yMax=yTicks.at(-1);
  const x = value => 100*(value-xMin)/(xMax-xMin);
  const y = value => 100*(value-yMin)/(yMax-yMin);
  const point = ([a,b], color) => `<span class="math-dot ${color}" style="--x:${x(a)}%;--y:${y(b)}%"></span>`;
  const line = (from,to,color) => {
    const dx = x(to[0])-x(from[0]), dy = y(to[1])-y(from[1]);
    const angle = Math.atan2(-dy, dx);
    return `<span class="math-connector ${color}" style="--x:${x(from[0])}%;--y:${y(from[1])}%;--length:${Math.hypot(dx,dy)}%;--angle:${angle}rad"></span>`;
  };
  return `<figure class="panel subsection math-figure">
    <figcaption>${html(title)}</figcaption>
    <div class="math-chart-ylab" aria-hidden="true">${html(yLabel)}</div>
    <div class="math-chart" aria-hidden="true">
      <div class="math-chart-grid">
        ${xTicks.map(value=>`<span class="math-chart-x" style="--x:${x(value)}%">${html(String(value))}</span>`).join("")}
        ${yTicks.map(value=>`<span class="math-chart-y" style="--y:${y(value)}%">${html(String(value))}</span>`).join("")}
        ${xMin<0&&xMax>0?`<span class="math-internal-x" style="--x:${x(0)}%"></span>`:""}
        ${yMin<0&&yMax>0?`<span class="math-internal-y" style="--y:${y(0)}%"></span>`:""}
        ${series.map(([name,points,connect],index)=>{
          const color=["math-primary","math-secondary","math-tertiary"][index] || "math-secondary";
          return (connect ? points.slice(1).map((p,i)=>line(points[i],p,color)).join("") : "") + points.map(p=>point(p,color)).join("");
        }).join("")}
      </div>
    </div>
    <p class="math-chart-xlab" aria-hidden="true">${html(xLabel)}</p>
    <p>${html(interpretation)}</p>
    <details class="literacy-reveal"><summary>Read the Plot Data</summary>
      ${depthTable([title,["Series",xLabel,yLabel],series.flatMap(([name,points])=>points.map(([a,b])=>[name,String(a),String(b)]))])}
    </details>
  </figure>`;
}

function mathNumberLine(title, ticks, cases) {
  const first=ticks[0],last=ticks.at(-1);
  const pos = n => 100*(n-first)/(last-first);
  return `<figure class="panel subsection math-figure"><figcaption>${html(title)}</figcaption>
    ${cases.map(([label,end,direction,closed,text])=>`<section>
      <h3>${html(label)}</h3>
      <div class="math-numberline" aria-hidden="true">
        ${ticks.map(n=>`<span class="math-tick" style="--x:${pos(n)}%">${n}</span>`).join("")}
        <span class="math-ray ${direction}" style="--point:${pos(end)}%"></span>
        <span class="math-end ${closed?"closed":""}" style="--point:${pos(end)}%"></span>
      </div><p>${html(text)}</p>
    </section>`).join("")}
  </figure>`;
}

function mathFractionGrid() {
  return `<figure class="panel subsection math-figure">
    <figcaption>Why Addition and Multiplication Use Different Units</figcaption>
    <p>The same unit square is partitioned into five columns and three rows. Each cell is 1/15 of the whole.</p>
    <div class="math-grid-cases">
      ${[["3/5 of the Whole",(r,c)=>c<3,"9 selected cells"],["2/3 of the Whole",(r,c)=>r<2,"10 selected cells"],["Overlap of Both Parts",(r,c)=>c<3&&r<2,"6 selected cells"]].map(([title,mark,text])=>
        `<div><h3>${title}</h3><div class="math-cells" aria-hidden="true">${Array.from({length:15},(_,i)=>`<span class="${mark(Math.floor(i/5),i%5)?"filled":""}"></span>`).join("")}</div><p>${text}</p></div>`).join("")}
    </div>
    <p>For addition, combine the selected counts from two copies of the whole: 9/15 + 10/15 = 19/15. For multiplication, take the intersection in one whole: 6/15 = 2/5.</p>
  </figure>`;
}

function mathPrismNet() {
  return `<figure class="panel subsection math-figure">
    <figcaption>A Net for a 2 × 3 × 5 Rectangular Prism</figcaption>
    <div class="math-net-layout" aria-hidden="true">
      <span class="cap top">5 × 2</span>
      <span class="side first">2 × 3</span><span class="side second">5 × 3</span><span class="side third">2 × 3</span><span class="side fourth">5 × 3</span>
      <span class="cap bottom">5 × 2</span>
    </div>
    <p>The side strip alternates 2 × 3 and 5 × 3. The top and bottom are 5 × 2 rectangles, attached to opposite 5-unit edges of the second face. The drawing keeps the proportions of the faces.</p>
    <p>Two 5 × 2 caps attached to the two upper edges of the 5 × 3 faces would overlap when folded. Attaching one to a 2-unit edge by its 5-unit side would leave an edge mismatch.</p>
  </figure>`;
}

function mathBoxplots(title = "Compare Two Boxplots on One Scale", sets = [["Group A",[2,5,8,12,17]],["Group B",[1,7,8,10,19]]], explanation = "Both medians equal 8. Group A has the wider middle half (IQR 7 versus 3), while Group B has the larger range.") {
  const scale = Math.ceil(Math.max(...sets.map(([, values]) => values[4])) / 5) * 5;
  const pct = value => 100 * value / scale;
  return `<figure class="panel subsection math-figure"><figcaption>${html(title)}</figcaption>
    ${sets.map(([name,[lo,q1,m,q3,hi]])=>`<div><h3>${html(name)}</h3>
    <div class="math-boxplot" aria-hidden="true" style="--lo:${pct(lo)}%;--left:${pct(q1)}%;--median:${pct(m)}%;--right:${pct(q3)}%;--hi:${pct(hi)}%">
      <span class="math-whisker"></span><span class="math-box"></span><span class="math-median"></span>
      ${Array.from({length:6}, (_, i) => `<span class="math-box-tick" style="--x:${i*20}%">${i*scale/5}</span>`).join("")}</div></div>`).join("")}
    <details class="literacy-reveal"><summary>Read the Boxplot Data</summary>
      ${depthTable(["Five-Number Summaries",["Group","Minimum","Q1","Median","Q3","Maximum"],sets.map(([name,row])=>[name,...row.map(String)])])}
    </details>
    ${explanation ? `<p>${html(explanation)}</p>` : ""}
  </figure>`;
}

function mathBarChart(title, labels, groups, analysis, max = 10, baseline = 0, histogram = false, labelHeights = true) {
  const ticks = max-baseline <= 10 ? Array.from({length:max-baseline+1}, (_, index) => max-index) : [max,(max+baseline)/2,baseline];
  return `<figure class="panel subsection math-figure">
    <figcaption>${html(title)}</figcaption>
    <div class="math-bars ${histogram?"math-histogram":""}" aria-hidden="true">
      <div class="math-bar-axis">${ticks.map(value => `<span style="--y:${100*(value-baseline)/(max-baseline)}%">${value}</span>`).join("")}</div>
      ${labels.map((label,index)=>`<div class="math-bar-group">
        <div class="math-bar-pair">${groups.map(([,values],g)=>`<span class="math-bar ${g?"math-secondary":"math-primary"} ${values[index] === null ? "math-bar-missing" : ""}" style="--height:${100*((values[index] ?? max)-baseline)/(max-baseline)}%">${values[index] === null ? "<span>?</span>" : labelHeights && values[index] > baseline ? `<span>${values[index]}</span>` : ""}</span>`).join("")}</div>
        <span>${html(label)}</span>
      </div>`).join("")}
    </div>
    ${groups.length > 1 ? `<ul class="math-legend">${groups.map(([name],index)=>`<li class="${index?"math-secondary":"math-primary"}">${html(name)}</li>`).join("")}</ul>` : ""}
    <details class="literacy-reveal"><summary>Read the Graph Data</summary>
      ${depthTable([title+" Data",[histogram ? "Interval" : "Category",...groups.map(g=>g[0])],labels.map((label,i)=>[label,...groups.map(g=>String(g[1][i] ?? "To complete"))])])}
    </details>
    ${analysis ? `<p>${html(analysis)}</p>` : ""}
  </figure>`;
}

function mathCircleChart(title = "Build a Circle Graph From 24 Votes", rows = [["Games",12],["Art",8],["Music",4]]) {
  const colors = ["#1d697b","#c27b2e","#3b7750"];
  const total = rows.reduce((sum,[,count]) => sum + count,0);
  let accumulated = 0;
  const sectors = rows.map(([,count], index) => {
    const start = accumulated;
    accumulated += count;
    return `${colors[index]} ${100*start/total}% ${100*accumulated/total}%`;
  });
  return `<figure class="panel subsection math-figure"><figcaption>${html(title)}</figcaption>
    <div class="math-circle-chart" aria-hidden="true" style="background:conic-gradient(${sectors.join(",")})"></div>
    <ul class="math-legend">${rows.map(([name], index) => `<li style="--plot-color:${colors[index]}">${html(name)}</li>`).join("")}</ul>
    ${depthTable(["Sector Sizes",["Choice","Count","Share","Angle"],rows.map(([name,count])=>[name,String(count),mathFraction(count,total),`${mathFixed(360*count/total)}°`])])}
    <p>Each sector uses its category count divided by ${total}, the total count. The sector angles sum to 360°.</p>
  </figure>`;
}

function mathDoubleNumberLine() {
  return `<figure class="panel subsection math-figure"><figcaption>Two Scales for One Rate</figcaption>
    ${depthTable(["Copies and Cost at $3 per Copy",["Quantity","Origin","First Pair","Second Pair","Third Pair"],[["Copies","0","1","2","3"],["Dollars","0","3","6","9"]]])}
    <div aria-hidden="true" class="math-double-line">${[["Copies",[0,1,2,3]],["Dollars",[0,3,6,9]]].map(([name,row])=>`<div><span>${name}</span>${row.map(n=>`<span>${n}</span>`).join("")}</div>`).join("")}</div>
    <p>Each paired tick on the lower scale is three times the paired tick on the upper scale. Both quantities start at zero.</p>
  </figure>`;
}

const praxis5003Visuals = {
  "I.A.6": () => mathNumberLine("Round to the Nearest Whole Number",[12,12.5,13],[["12.5 Is the Midpoint",12.5,"right",true,"Values at or above the half-unit marker round to 13 within this interval. Values below it round to 12."]]),
  "I.B.12": mathFractionGrid, "I.B.14": mathFractionGrid, "I.B.19": mathFractionGrid,
  "I.B.13": () => mathNumberLine("Model −3 − (−4)",[-5,-4,-3,-2,-1,0,1,2],[["Start at −3 and Make Four Right Moves",1,"left",true,"The right endpoint marks the result, 1. From −3, the four moves land at −2, −1, 0, and 1."]]),
  "I.C.5": () => mathDoubleNumberLine() + mathChart("Compare a Proportional Rate and a Starting Fee","Copies","Cost in Dollars",[0,1,2,3,4],[0,3,6,9,12,15],[["$3 per copy",[[0,0],[1,3],[2,6],[3,9],[4,12]],true],["$3 per copy plus $2",[[0,2],[1,5],[2,8],[3,11],[4,14]],true]],"The blue solid trace starts at the origin. The amber trace starts at $2. Both rise by $3 each step, but only the blue trace has a constant ratio of cost to copies."),
  "II.B.2": () => mathNumberLine("Compare x < −2 and x ≥ −2",[-4,-3,-2,-1,0,1,2],[["x < −2",-2,"left",false,"An open dot excludes −2; the ray extends left."],["x ≥ −2",-2,"right",true,"A closed dot includes −2; the ray extends right."]]),
  "II.B.3": () => mathNumberLine("Real Solutions and a Practical Cutoff",[0,1,2,3,4,5,6],[["x < 4",4,"left",false,"The ray extends left and the open point excludes 4."],["x ≥ 4",4,"right",true,"The closed point includes 4 and all larger values. If x is a count, only the whole-number points qualify."]]),
  "II.B.4": () => mathChart("Read a Linear Cost Graph","Hours","Cost in Dollars",[0,1,2,3,4],[0,4,8,12,16,20],[["Cost",[[0,4],[1,8],[2,12],[3,16],[4,20]],true]],"Read $4 at zero hours. From (1, 8) to (3, 16), divide the $8 rise by the 2-hour run. The model is C = 4h + 4."),
  "II.B.6": () => mathChart("Read Slope on a Draining-Tank Graph","Minutes","Liters",[0,1,2,3,4],[0,3,6,9,12,15],[["Water",[[0,15],[1,12],[2,9],[3,6],[4,3]],true]],"From minute 1 to minute 4, the volume drops from 12 L to 3 L. Slope is −9/3 = −3 L per minute. The intercept at minute zero is 15 L."),
  "III.B.1": mathPrismNet, "III.B.2": mathPrismNet, "III.B.4": mathPrismNet,
  "III.C.1": () => mathChart("The Four Quadrants","x","y",[-3,-2,-1,0,1,2,3],[-3,-2,-1,0,1,2,3],[["Sample points",[[2,2],[-2,2],[-2,-1],[2,-1]],false]],"Read x first and y second. Starting at (2, 2) and moving counterclockwise, the plotted points sit in Quadrants I, II, III, and IV."),
  "III.C.2": () => mathChart("Plot and Connect the Vertices","x","y",[-3,-2,-1,0,1,2,3],[-2,-1,0,1,2,3],[["Rectangle",[[-2,-1],[2,-1],[2,2],[-2,2],[-2,-1]],true]],"The horizontal sides change x by four. The vertical sides change y by three. The enclosed area is 12 square units."),
  "III.C.3": () => mathChart("Use Coordinate Differences to Find Lengths","x","y",[-3,-2,-1,0,1,2,3],[-2,-1,0,1,2,3],[["Rectangle",[[-2,-1],[2,-1],[2,2],[-2,2],[-2,-1]],true]],"Width is 2 − (−2) = 4. Height is 2 − (−1) = 3. The perimeter is 14 units and area is 12 square units."),
  "III.E.7": mathBoxplots,
  "III.F.1": () => mathBoxplots() + mathBarChart("Read the Frequency in a Histogram",["0–4","5–9","10–14","15–19"],[["Frequency",[2,7,4,1]]],"There are 9 values below 10. The seven entries in the second interval need not be equal to one another.",8,0,true) + mathCircleChart(),
  "III.F.2": () => mathBarChart("Compare Classes by Month",["September","October","November"],[["Class A",[4,6,8]],["Class B",[3,8,6]]],"Use the same scale for both bars in each month. Blue is Class A and gold is Class B.") + mathChart("Construct a Double-Line Graph","Month Index","Books Read",[1,2,3],[0,2,4,6,8,10],[["Class A",[[1,4],[2,6],[3,8]],true],["Class B",[[1,3],[2,8],[3,6]],true]],"Use the same table to place both series on shared axes. Connect only points from the same class to compare patterns over time.") + mathCircleChart()
    + mathBarChart("Work a Histogram From Raw Durations",["[0, 5)","[5, 10)","[10, 15)","[15, 20)"],[["Frequency",[2,3,0,1]]],
      "For durations 1, 3, 5, 5, 8, and 17 minutes, place both 5s in [5, 10). The third interval remains empty. The bar heights sum to six, the number of observations.",5,0,true),
  "III.F.3": () => mathChart("Keep Two Measures Paired in a Scatterplot","Reading Time in Minutes","Pages Read",[0,5,10,15,20],[0,2,4,6,8,10],[["Students",[[5,2],[5,3],[10,4],[10,5],[15,6],[20,8]],false]],"Each dot represents one student's paired measurements. Connecting the points would imply a sequence the data do not contain."),
  "III.F.4": () => mathChart("Compare a Line and a Curving Association","Input x","Output y",[0,1,2,3,4],[0,4,8,12,16],[["Linear",[[0,0],[1,4],[2,8],[3,12],[4,16]],false],["Curved",[[0,0],[1,1],[2,4],[3,9],[4,16]],false]],"The blue points rise by four at every step. The gold points rise by one, three, five, then seven. Both associations are positive. Only the blue one is linear."),
  "III.F.5": () => mathBoxplots() + mathHistogramPair("Compare Histogram Counts on a Common Scale",["0–4","5–9","10–14","15–19","20–24"],["Group A",[1,3,6,3,1]],["Group B",[0,1,10,1,2]],10,"Group A is approximately symmetric. Group B concentrates most values in the middle interval and has more observations in the high tail."),
  "III.F.6": () => mathBarChart("Counts With a Zero Baseline",["A","B"],[["Counts",[40,42]]],"With a zero baseline, the difference of two units appears small compared with either full bar.",44) + mathBarChart("The Same Counts With a Truncated Baseline",["A","B"],[["Counts",[40,42]]],"From a baseline of 39, the drawn heights are one and three. The second looks three times as tall even though 42 is only 5% greater than 40.",43,39)
};

function mathTriangularNet() {
  return `<figure class="panel subsection math-figure">
    <figcaption>Net of a 3–4–5 Right Triangular Prism</figcaption>
    <div class="math-triangular-net" aria-hidden="true">
      <span class="tip top"></span><span class="tip bottom"></span>
      <span class="rect first">3 × 7</span><span class="rect second">4 × 7</span><span class="rect third">5 × 7</span>
    </div>
    <p>Three labeled rectangles form a strip. Two right triangles attach along the opposite 4-unit edges of the middle rectangle. On each triangle, the perpendicular altitude is 3 and the longest side is 5. The strip measures 7 units in its other direction.</p>
  </figure>`;
}

function mathRegroupChart() {
  return depthTable(["Subtraction Trades for 502 − 278",["Step","Hundreds","Tens","Ones","Total"],
    [["Start", "5","0","2","502"],["Trade One Hundred","4","10","2","502"],
    ["Trade One Ten","4","9","12","502"],["After Subtraction","2","2","4","224"]]]);
}

Object.assign(praxis5003Visuals, {
  "I.B.5": mathRegroupChart,
  "III.B.2": mathTriangularNet
});

function mathGraphTask(title, prompt, exhibit, reasoning, solution = "", check = "") {
  return `<section class="subsection math-graph-task">
    <h3>${html(title)}</h3><p>${html(prompt)}</p>${exhibit}
    ${praxis5003GraphCheckForm(check)}
    <details class="literacy-reveal"><summary>Check Your Reasoning</summary>
      <p>${html(reasoning)}</p>${solution}
    </details>
  </section>`;
}

function mathHistogramPair(title, labels, first, second, max, analysis = "") {
  const charts = mathBarChart(first[0],labels,[first],"",max,0,true,false)
    + mathBarChart(second[0],labels,[second],"",max,0,true,false);
  return `<section class="subsection"><h3>${html(title)}</h3><div class="math-exhibit-pair">${charts}</div>
    ${analysis ? `<p>${html(analysis)}</p>` : ""}</section>`;
}

function mathSymbolComparison(title, a, b, sideA, sideB) {
  const base = Math.max(sideA, sideB);
  return `<figure class="panel subsection math-figure"><figcaption>${html(title)}</figcaption>
    <div class="math-symbol-pair" aria-hidden="true">${[[a,sideA],[b,sideB]].map(([count,side],index) =>
      `<div><span class="${index ? "math-secondary" : "math-primary"}" style="--side:${5*side/base}rem"></span>${count} records</div>`).join("")}</div>
    <p>The square for ${a} records has side ${sideA} units. The square for ${b} records has side ${sideB} units.</p>
  </figure>`;
}

const praxis5003GraphTasks = {
  "II.B.4": () => mathGraphTask("Recover a Model From a New Graph",
    "Read the starting amount and use two plotted points to find the rate. Write a model for the remaining water and use it to predict the amount at minute 5.",
    mathChart("Water in a Tank","Time (minutes)","Water (liters)",[0,1,2,3,4],[0,4,8,12,16,20,24],
      [["Water",[[0,24],[1,20],[2,16],[3,12],[4,8]],true]],"Each point shows the amount of water at the indicated time."),
    "At time zero the tank holds 24 L. From minute 1 to minute 3, the change is 12 − 20 = −8 L over 2 minutes. The rate is −4 L per minute. The model is V = 24 − 4t, so V = 4 L at minute 5 if the rate continues.", "", "linear-model"),
  "III.F.1": () => {
    const foods = [["Apples",8],["Pears",6],["Plums",2]];
    return mathGraphTask("Read Center and Spread From Plotted Marks",
      "Read Q1, median, and Q3 for each group. Which group has the wider middle half? Which has the greater overall range?",
      mathBoxplots("Travel Times in Minutes", [["Group A",[2,4,8,12,14]],["Group B",[0,6,8,10,16]]],""),
      "A has Q1 = 4, median = 8, and Q3 = 12. B has Q1 = 6, median = 8, and Q3 = 10. A has the larger IQR (8 versus 4). B has the larger overall range (16 versus 12).", "", "boxplot-reading")
    + mathGraphTask("Use the Appropriate Denominator",
      "How many more students chose apples than pears? What share chose either pears or plums?",
      `<div class="math-exhibit-pair">${mathBarChart("Fruit Votes by Category",foods.map(([name])=>name),[["Votes",foods.map(([,count])=>count)]],"",8,0,false,false)}
        ${mathCircleChart("Fruit Votes as Shares of the Whole",foods)}</div>`,
      "The bar heights show 8 − 6 = 2 more apple votes. Pears and plums together have 6 + 2 = 8 of the 16 total votes, or one half. A share of all votes uses the whole as its denominator.", "", "categorical-share")
    + mathGraphTask("Read Time and Paired Measurements",
      "On the line graph, how many liters per hour were added from hour 1 to hour 3? On the scatterplot, how many different page counts were recorded for 10 minutes of reading?",
      `<div class="math-exhibit-pair">${mathChart("Water Added Over Time","Time (hours)","Total water (liters)",[0,1,2,3],[0,4,8,12,16],
        [["Water",[[0,0],[1,4],[2,12],[3,16]],true]],"The line connects successive times.")}
      ${mathChart("Individual Reading Records","Time (minutes)","Pages",[0,5,10,15,20],[0,2,4,6,8,10],
        [["Readers",[[5,2],[10,4],[10,6],[15,6],[20,8]],false]],"Each point represents one person's record.")}</div>`,
      "The line rises from 4 L to 16 L over two hours, for an average of 6 L per hour over that interval. At 10 minutes, two points appear on the scatterplot, one at 4 pages and one at 6 pages.", "", "time-and-pairs");
  },
  "III.F.2": () => {
    const votes = [["Robotics",10],["Drama",6],["Cooking",4]];
    const supplies = [["Paper","3","7"],["Tape","6","4"],["Markers","5","8"]];
    const bins = ["[0, 5)","[5, 10)","[10, 15)","[15, 20)"];
    return mathGraphTask("Construct a Circle Graph",
      "Draw and label all three sectors. Write each share, calculate its angle, and check that your sectors close one full circle.",
      depthTable(["Club Votes",["Club","Votes"],votes.map(([name,count])=>[name,String(count)])]),
      "Divide each count by 20, then multiply by 360°. The angles are 180°, 108°, and 72°. They sum to 360°. Start at one radius and use each sector's ending radius as the next starting radius.",
      mathCircleChart("Completed Club Vote Circle Graph",votes), "draw-sectors")
    + mathGraphTask("Construct a Double-Bar Graph",
      "Draw two bars side by side for each supply. Start the vertical scale at zero and label both series. Why would joining each series with a line be misleading?",
      depthTable(["Supplies Collected",["Supply","Team A","Team B"],supplies]),
      "Group the bars by supply, with a consistent left-to-right team order and one scale for both. Supplies are distinct categories. A line between paper and tape would imply intermediate values along an ordered scale.",
      mathBarChart("Completed Double-Bar Graph",supplies.map(row=>row[0]),[["Team A",[3,6,5]],["Team B",[7,4,8]]],"Counts of items collected.",8), "draw-double-bars")
    + mathGraphTask("Complete a Histogram",
      "The recorded durations in minutes are 1, 4, 5, 7, 10, 10, 14, and 16. Fill in the missing bar. Explain where exactly 10 minutes belongs. Each interval includes its left endpoint and excludes its right endpoint.",
      mathBarChart("Durations in Minutes by Interval",bins,[["Frequency",[2,2,null,1]]],"The outlined bar marks the interval you need to complete.",5,0,true),
      "Place both values of 10 and the value 14 in [10, 15), so the missing bar height is 3. A 5 belongs in [5, 10). All eight measurements appear exactly once, and equal-width bars touch because the intervals are adjacent.",
      mathBarChart("Completed Duration Histogram",bins,[["Frequency",[2,2,3,1]]],"",5,0,true), "complete-histogram");
  },
  "III.F.4": () => {
    const scatter = (title, points, text) => mathChart(title,"Distance (km)","Signal strength (units)",[0,1,2,3,4],[0,2,4,6,8,10],
      [["Measurements",points,false]],text);
    return `<div class="math-exhibit-pair">${scatter("Negative Linear Pattern",[[0,10],[1,8],[2,6],[3,4],[4,2]],"A line would fit the dots closely and slope downward.")}
      ${scatter("No Clear Direction",[[0,2],[0,8],[1,6],[2,2],[2,8],[3,4],[4,2],[4,8]],"High and low readings occur at both ends. The plot supplies little evidence of a consistent direction.")}</div>`
    + mathGraphTask("Classify an Unfamiliar Scatterplot",
      "Describe the direction, form, and strength of the association. What feature of the plot supports each part of your claim?",
      scatter("Signal Survey Along a New Route",[[0,10],[1,6],[1,7],[2,3],[2,4],[3,2],[4,1]],"Each dot represents one reading."),
      "The association is negative because typical strength falls as distance increases. It is nonlinear because the drop is steep near the start and flattens. The association is fairly strong because the readings lie close to a common curve. The plot alone does not establish what caused the change.", "", "scatterplot-form");
  },
  "III.F.5": () => mathGraphTask("Compare Two New Histograms",
    "Where does each group concentrate? Compare the occupied intervals and identify the group with an isolated observation at the upper end. Can you read that observation's exact value?",
    mathHistogramPair("Minutes Spent on a Puzzle",["0–4","5–9","10–14","15–19","20–24"],["Group A",[1,6,3,0,1]],["Group B",[0,1,3,6,1]],6),
    "A peaks at 5–9 minutes. Its first occupied interval is 0–4 and its last is 20–24. Its highest-bin observation is separated by an empty interval. B peaks at 15–19 and occupies four consecutive intervals from 5–24. The graphs reveal the intervals containing observations. An exact value within an interval cannot be recovered.", "", "histogram-comparison"),
  "III.F.6": () => mathGraphTask("Correct an Area-Scaled Symbol",
    "The chart compares 20 with 45 records. Calculate the ratio of the counts and the ratio of the displayed square areas. If the first square keeps its side of 2 units, choose a corrected side for the second.",
    mathSymbolComparison("Draft Square-Symbol Chart",20,45,2,4.5),
    "The count ratio is 45 ÷ 20 = 2.25. The drawn area ratio is 4.5² ÷ 2² = 5.0625. To make areas proportional, multiply side length by √2.25 = 1.5, so 2 becomes 3 units.",
    mathSymbolComparison("Corrected Square-Symbol Chart",20,45,2,3), "symbol-scale")
};

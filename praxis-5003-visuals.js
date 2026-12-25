"use strict";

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
          const color=index===0?"math-primary":"math-secondary";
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

function mathBoxplots() {
  const set=[["Group A",[2,5,8,12,17]],["Group B",[1,7,8,10,19]]];
  return `<figure class="panel subsection math-figure"><figcaption>Compare Two Boxplots on One Scale</figcaption>
    ${set.map(([name,[lo,q1,m,q3,hi]])=>`<div><h3>${name}</h3>
    <div class="math-boxplot" aria-hidden="true" style="--lo:${lo*5}%;--left:${q1*5}%;--median:${m*5}%;--right:${q3*5}%;--hi:${hi*5}%">
      <span class="math-whisker"></span><span class="math-box"></span><span class="math-median"></span>
      ${[0,5,10,15,20].map(n=>`<span class="math-box-tick" style="--x:${n*5}%">${n}</span>`).join("")}</div></div>`).join("")}
    ${depthTable(["Five-Number Summaries",["Group","Minimum","Q1","Median","Q3","Maximum"],set.map(([name,row])=>[name,...row.map(String)])])}
    <p>Both medians equal 8. Group A's box is wider (IQR 7 compared with 3), so its middle half is more spread out. Group B has the larger overall range.</p>
    <details class="literacy-reveal"><summary>Check a New Pair</summary><p>For summaries (2, 4, 7, 8, 18) and (3, 5, 7, 11, 13), which group has the wider box and which has the longer total span?</p>
    <details><summary>Show the Answer</summary><p>The second box is wider (6 versus 4). The first has the longer total span (16 versus 10).</p></details></details>
  </figure>`;
}

function mathBarChart(title, labels, groups, analysis, max = 10, baseline = 0, histogram = false) {
  return `<figure class="panel subsection math-figure">
    <figcaption>${html(title)}</figcaption>
    <div class="math-bars ${histogram?"math-histogram":""}" aria-hidden="true">
      <div class="math-bar-axis"><span>${max}</span><span>${(max+baseline)/2}</span><span>${baseline}</span></div>
      ${labels.map((label,index)=>`<div class="math-bar-group">
        <div class="math-bar-pair">${groups.map(([name,values],g)=>`<span class="math-bar ${g?"math-secondary":"math-primary"}" style="--height:${100*(values[index]-baseline)/(max-baseline)}%"><span>${values[index]}</span></span>`).join("")}</div>
        <span>${html(label)}</span>
      </div>`).join("")}
    </div>
    ${depthTable([title+" Data",["Category or Interval",...groups.map(g=>g[0])],labels.map((label,i)=>[label,...groups.map(g=>String(g[1][i]))])])}
    <p>${html(analysis)}</p>
  </figure>`;
}

function mathCircleChart() {
  return `<figure class="panel subsection math-figure"><figcaption>Build a Circle Graph From 24 Votes</figcaption>
    <div class="math-circle-chart" aria-hidden="true"></div>
    ${depthTable(["Sector Sizes",["Choice","Votes","Share","Angle"],[["Games","12","1/2","180°"],["Art","8","1/3","120°"],["Music","4","1/6","60°"]]])}
    <p>The blue half represents games, the gold third represents art, and the remaining green sixth represents music. The sector angles sum to 360°. The denominator includes all 24 votes.</p>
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
  "III.F.2": () => mathBarChart("Compare Classes by Month",["September","October","November"],[["Class A",[4,6,8]],["Class B",[3,8,6]]],"Use the same scale for both bars in each month. Blue is Class A and gold is Class B.") + mathChart("Construct a Double-Line Graph","Month Index","Books Read",[1,2,3],[0,2,4,6,8,10],[["Class A",[[1,4],[2,6],[3,8]],true],["Class B",[[1,3],[2,8],[3,6]],true]],"Use the same table to place both series on shared axes. Connect only points from the same class to compare patterns over time.") + mathCircleChart(),
  "III.F.3": () => mathChart("Keep Two Measures Paired in a Scatterplot","Reading Time in Minutes","Pages Read",[0,5,10,15,20],[0,2,4,6,8,10],[["Students",[[5,2],[5,3],[10,4],[10,5],[15,6],[20,8]],false]],"Each dot represents one student's paired measurements. Connecting the points would imply a sequence the data do not contain."),
  "III.F.4": () => mathChart("Compare a Line and a Curving Association","Input x","Output y",[0,1,2,3,4],[0,4,8,12,16],[["Linear",[[0,0],[1,4],[2,8],[3,12],[4,16]],false],["Curved",[[0,0],[1,1],[2,4],[3,9],[4,16]],false]],"The blue points rise by four at every step. The gold points rise by one, three, five, then seven. Both associations are positive. Only the blue one is linear."),
  "III.F.5": () => mathBoxplots() + mathBarChart("Compare Histogram Counts on a Common Scale",["0–4","5–9","10–14","15–19","20–24"],[["Group A",[1,3,6,3,1]],["Group B",[0,1,10,1,2]]],"Group A is approximately symmetric. Group B concentrates most values in the middle interval and has more observations in the high tail.",10,0,true),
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

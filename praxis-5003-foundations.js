"use strict";

const praxis5003Foundations = new Map(
  [praxis5003FoundationsNumber, praxis5003FoundationsAlgebra, praxis5003FoundationsGeometry]
    .flatMap(group => group.trim().split("\n"))
    .map(row => {
      const [id, title, explanation, connection, prompt, answer] = row.split("|");
      return [id, { title, explanation, connection, prompt, answer }];
    })
);

const praxis5003FoundationMedia = {
  "I.A.2": ["https://www.mathlearningcenter.org/apps/number-pieces", "Explore Number Pieces", "The Math Learning Center", "Build a ten with ten ones. Then show 32 as three tens and two ones and as two tens and twelve ones."],
  "I.B.8": ["https://www.khanacademy.org/v/generating-equivalent-fractions", "Watch Generating Equivalent Fractions", "Khan Academy", "Watch how splitting every original part changes the number and size of the pieces while keeping the shaded amount fixed."],
  "I.B.18": ["https://www.khanacademy.org/v/equivalent-fractions-on-number-lines", "Watch Equivalent Fractions on Number Lines", "Khan Academy", "Find the point shared by two fractions. Explain why both number lines need the same distance from 0 to 1."],
  "I.B.19": ["https://www.khanacademy.org/v/dividing-fractions-and-whole-number-word-problems", "Watch Dividing Fractions and Whole Numbers in Word Problems", "Khan Academy", "Before calculating, decide whether the answer counts groups or gives the size of each share."],
  "I.C.1": ["https://www.khanacademy.org/math/pre-algebra/pre-algebra-ratios-rates/pre-algebra-rates/v/introduction-to-rates", "Watch Introduction to Rates", "Khan Academy", "Write the two units in each rate. Explain what one unit in the denominator means in the situation."],
  "II.B.2": ["https://www.khanacademy.org/v/equations-and-inequalities", "Watch Testing Solutions to Inequalities", "Khan Academy", "Substitute a value on each side of your proposed boundary. Use the truth of the original inequality to check the direction."],
  "II.B.3": ["https://www.mathlearningcenter.org/apps/number-line", "Explore the Number Line", "The Math Learning Center", "Mark 2 on the line. For x < 2, test 1, 2, and 3 before deciding on an open endpoint and the direction to shade."],
  "II.B.6": ["https://www.khanacademy.org/v/slope-and-rate-of-change", "Watch Finding Slope From a Graph", "Khan Academy", "Pause after choosing two points. Write the vertical change over the horizontal change before watching the calculation."],
  "III.B.2": ["https://www.khanacademy.org/v/surface-area-from-net", "Watch Surface Area Using a Rectangular Prism Net", "Khan Academy", "Pair matching faces and find their areas before adding. Explain which term you would remove if the box had no lid."],
  "III.B.3": ["https://www.mathlearningcenter.org/apps/geoboard", "Explore the Geoboard", "The Math Learning Center", "Build 1 × 5 and 2 × 4 rectangles. Compare their boundary lengths and the number of unit squares inside."],
  "III.B.4": ["https://www.khanacademy.org/v/measuring-volume-with-unit-cubes", "Watch Measuring Volume With Unit Cubes", "Khan Academy", "Count all the cubes in one layer, including the ones hidden behind others. Then count the layers."],
};

function praxis5003FoundationVideo(skillId) {
  const media = praxis5003FoundationMedia[skillId];
  if (!media) return "";
  const [url, title, publisher, prompt] = media;
  return `<aside class="panel subsection science-foundation-media" aria-label="Watch or Explore">
    <p>${resourceLink(url, html(title + " · " + publisher), publisher)}</p><p>${html(prompt)}</p>
  </aside>`;
}

function praxis5003ModelFigure(title, description, width, height, drawing) {
  return `<figure class="subsection science-foundation-figure">
    <figcaption>${html(title)}</figcaption>
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${html(description)}"
      xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="18">
      <rect width="${width}" height="${height}" rx="12" fill="#eef5f8"/>
      <g fill="#173445">${drawing}</g>
    </svg>
    <p>${html(description)}</p>
  </figure>`;
}

const praxis5003ModelFigures = {
  "III.A.2": praxis5003AngleClassification,
  "I.A.2": () => praxis5003ModelFigure("One Ten Equals Ten Ones",
    "The joined ten-rod on top and the ten separate squares below each contain ten unit squares.", 440, 176,
    `<text x="24" y="33">1 ten</text><text x="24" y="104">10 ones</text>
    ${Array.from({length: 10}, (_, index) => `
      <rect x="${24 + index * 26}" y="44" width="26" height="26" fill="#4e9eb3" stroke="#173445"/>
      <rect x="${24 + index * 34}" y="115" width="26" height="26" fill="#efbe69" stroke="#173445"/>`).join("")}`),
  "I.B.8": () => praxis5003ModelFigure("Different Partitions of the Same Whole",
    "The two strips are the same length. Two thirds and four sixths end at the same point because each third was divided into two sixths.", 440, 162,
    `<line x1="296" y1="35" x2="296" y2="140" stroke="#173445" stroke-dasharray="5 4"/>
    ${[[3, 2, 49], [6, 4, 103]].map(([pieces, count, y]) =>
      Array.from({length: pieces}, (_, index) =>
        `<rect x="${56 + index * 360 / pieces}" y="${y}" width="${360 / pieces}" height="33"
          fill="${index < count ? "#4e9eb3" : "#fff"}" stroke="#173445"/>`).join("") +
      `<text x="14" y="${y + 23}">${count}/${pieces}</text>`).join("")}`),
  "II.B.1": () => praxis5003ModelFigure("Remove the Same Amount From Both Sides",
    "The top row shows x plus 2 equal to 5. Cross out two unit squares on each side. The second row shows x equal to 3.", 440, 184,
    `<rect x="24" y="41" width="70" height="28" rx="3" fill="#9cd3dc" stroke="#173445"/>
    <rect x="24" y="111" width="70" height="28" rx="3" fill="#9cd3dc" stroke="#173445"/>
    <text x="53" y="61">x</text><text x="53" y="131">x</text>
    <text x="183" y="62">=</text><text x="183" y="132">=</text>
    <text x="24" y="164">Same change on both sides</text>
    ${[[107,41,2,0],[221,41,5,3],[221,111,3,3]].map(([x,y,total,kept]) =>
      Array.from({length:total}, (_, index) => {
        const position = x + index * 32;
        return `<rect x="${position}" y="${y}" width="26" height="28" fill="#efbe69" stroke="#173445"/>
          ${index >= kept ? `<path d="M${position+4} ${y+4} l18 20 m0 -20 l-18 20" stroke="#833b36" stroke-width="2"/>` : ""}`;
      }).join("")).join("")}`),
  "III.D.2": () => praxis5003ModelFigure("Measure From 2.5 to 8 Centimeters",
    "Each short interval is half a centimeter. The object spans eleven half-centimeter intervals from 2.5 to 8, so it measures 5.5 centimeters.", 440, 150,
    `<rect x="127" y="33" width="231" height="23" rx="4" fill="#4e9eb3" stroke="#173445"/>
    <line x1="22" y1="83" x2="400" y2="83" stroke="#173445" stroke-width="2"/>
    <path d="M127 58 V97 M358 58 V97" stroke="#173445" stroke-dasharray="4 3"/>
    ${Array.from({length:19}, (_, index) => {
      const x = 22 + index * 21;
      return `<line x1="${x}" x2="${x}" y1="83" y2="${index % 2 ? 93 : 101}" stroke="#173445"/>
        ${index % 2 ? "" : `<text x="${x}" y="125" text-anchor="middle">${index / 2}</text>`}`;
    }).join("")}`),
  "III.G.1": () => praxis5003ModelFigure("Count Equal Sectors, Then Combine Events",
    "The spinner has four equal sectors labeled A, A, B, and C. Two sectors are labeled A, so an ideal spin has a one-half probability of stopping on A.", 360, 216,
    `<g stroke="#173445" stroke-width="2">
      <path d="M112 108 V25 A83 83 0 0 1 195 108 Z" fill="#8ac7d6"/>
      <path d="M112 108 H195 A83 83 0 0 1 112 191 Z" fill="#efbe69"/>
      <path d="M112 108 V191 A83 83 0 0 1 29 108 Z" fill="#8ac7d6"/>
      <path d="M112 108 H29 A83 83 0 0 1 112 25 Z" fill="#c5d4ee"/>
    </g><text x="144" y="81">A</text><text x="70" y="155">A</text>
    <text x="144" y="155">B</text><text x="70" y="81">C</text>
    <text x="214" y="95">2 of 4 sectors</text><text x="214" y="124">P(A) = 2/4 = 1/2</text>`),
};

function praxis5003FormulaMedia() {
  const areaFigure = praxis5003ModelFigure(
    "Area Covers the Inside. Perimeter Measures the Edge.",
    "The same garden is shown twice. Six columns of four unit tiles cover 24 square meters. Its boundary measures 6 + 4 + 6 + 4, or 20 meters.",
    480, 218,
    `<g text-anchor="middle" font-weight="700">
      <text x="122" y="34">Area</text><text x="358" y="34">Perimeter</text>
      <text x="122" y="201">24 m² = 6 m × w</text><text x="358" y="201">20 m = 12 m + 2w</text>
    </g>
    <g stroke="#286579">
      ${Array.from({length: 24}, (_, index) => {
        const x = 47 + 25 * (index % 6);
        const y = 70 + 25 * Math.floor(index / 6);
        const fill = index % 6 === 0 ? "#6db4c8" : "#bfe2eb";
        return `<rect x="${x}" y="${y}" width="25" height="25" fill="${fill}"/>`;
      }).join("")}
    </g>
    <rect x="283" y="70" width="150" height="100" fill="#fff6e6" stroke="#995b25" stroke-width="4"/>
    <g text-anchor="middle" font-size="16" font-weight="620">
      <text x="122" y="61">6 m</text><text x="19" y="126">w</text>
      <text x="358" y="61">6 m</text><text x="358" y="159">6 m</text>
      <text x="264" y="126">w</text><text x="453" y="126">w</text>
    </g>`
  );
  const tripFigure = praxis5003ModelFigure(
    "Distance Divided by Rate Gives Time",
    "At 40 miles per hour, each one-hour segment accounts for 40 miles. Three equal segments cover 120 miles, so the trip takes 3 hours.",
    480, 166,
    `<g text-anchor="middle" font-size="16">
      <text x="24" y="41">0 mi</text><text x="168" y="41">40 mi</text>
      <text x="312" y="41">80 mi</text><text x="456" y="41">120 mi</text>
      ${[0, 1, 2].map(index => {
        const x = 24 + 144 * index;
        return `<rect x="${x}" y="54" width="144" height="44"
          fill="${index === 1 ? "#bfe2eb" : "#a6d3df"}" stroke="#286579" stroke-width="2"/>
          <text x="${x + 72}" y="81" font-weight="700">1 hour</text>`;
      }).join("")}
      <text x="240" y="136" font-size="22" font-weight="700">120 mi ÷ (40 mi/h) = 3 h</text>
    </g>`
  );
  const videos = [
    ["https://www.khanacademy.org/kmap/measurement-and-data-d/area/multiply-to-find-area/v/finding-missing-side-when-given-area-math-3rd-grade-khan-academy",
      "Finding a Missing Side When Given Area", "Pause after the area and one side are identified. Write a multiplication equation, then divide to find the missing factor."],
    ["https://www.youtube.com/watch?v=NQLhy5DbqQc",
      "Finding Rectangle Side Lengths When Given Perimeter", "Mark the two known edges. Once you subtract their total from the perimeter, explain why you divide the remaining length by two."],
    ["https://www.khanacademy.org/v/solving-for-time",
      "Solving for Time", "Use the opening example to identify distance and rate. Pause before the calculation and predict which unit remains after dividing."],
  ];
  const watch = index => {
    const [url, title, prompt] = videos[index];
    return `<p>${resourceLink(url, html(title + " · Khan Academy"), "Khan Academy")}</p><p>${html(prompt)}</p>`;
  };
  return `<section class="lesson subsection">
    <h2>See the Formulas in Action</h2>
    ${areaFigure}
    <p><strong>Area.</strong> Six equal columns cover 24 square meters. Divide 24 by 6 to find the width, 4 meters. The units confirm the result because square meters divided by meters gives meters.</p>
    ${watch(0)}
    <p><strong>Perimeter.</strong> The two known edges use 12 of the 20 meters. The other two edges share the remaining 8 meters equally, so each is 4 meters. Check by adding 6 + 4 + 6 + 4.</p>
    ${watch(1)}
    ${tripFigure}
    <p><strong>Time.</strong> Start with distance = rate × time. Divide both sides by the rate. Miles cancel, leaving hours. Check by multiplying 40 miles per hour by 3 hours.</p>
    ${watch(2)}
  </section>`;
}

const praxis5003FoundationLabs = {
  "I.B.19": {
    title: "Fraction Operations Model Lab",
    summary: "Use the same whole to compare joining, finding part of a part, and counting groups.",
    figure: mathFractionGrid,
    steps: [
      "For 3/5 + 2/3, shade each fraction on a separate copy of the same 15-cell grid. Join the 9 shaded cells and the 10 shaded cells to make 19/15. The total extends past one whole.",
      "For 3/5 × 2/3, shade both fractions on one grid using different directions. The overlap has 6 of the 15 cells, so the product is 6/15 or 2/5.",
      "For 3/4 ÷ 1/8, draw a strip split into eight equal parts. Shade six eighths for 3/4. Each shaded piece is one group of size 1/8. There are six groups.",
    ],
    prompt: "How many 1/6-meter pieces can you cut from 2/3 meter of ribbon?",
    answer: "Four pieces. Split the meter into sixths. Two thirds covers four sixths, and each sixth is one piece.",
  },
  "II.B.6": {
    title: "Slope and Starting Value Model Lab",
    summary: "Read a starting amount and a rate from a graph, then describe what the signs and units mean.",
    figure: () => mathChart("Water Level Over Time", "Minutes", "Liters", [0, 2, 4, 6, 8],
      [0, 4, 8, 12, 16], [["Water", [[0, 16], [2, 12], [4, 8], [6, 4], [8, 0]], true]],
      "The tank starts at 16 liters. Over each 2-minute interval, the water drops by 4 liters."),
    steps: [
      "Read the vertical value at time zero. The point (0, 16) gives the starting amount of 16 liters.",
      "From (2, 12) to (6, 4), the volume changes by 4 − 12 = −8 liters and the time changes by 6 − 2 = 4 minutes. Divide to get −2 liters per minute.",
      "Write V = 16 − 2t, where t is in minutes. The situation described by the graph ends when the tank reaches 0 liters at minute 8.",
    ],
    prompt: "A second tank follows V = 12 − 2t. What is shared by the graphs, and how do their starting points differ?",
    answer: "They fall at the same rate, 2 liters per minute. The second graph starts at 12 liters, which is 4 liters lower.",
  },
  "III.B.2": {
    title: "Surface Area and Nets Model Lab",
    summary: "Use a flat pattern to decide which faces contribute area to a box.",
    figure: mathPrismNet,
    steps: [
      "Find pairs of congruent faces. The two caps each measure 5 × 2, two sides each measure 5 × 3, and the other two sides each measure 2 × 3.",
      "Multiply to get each area, then add every face once. The closed box has 2(10) + 2(15) + 2(6) = 62 square units of surface area.",
      "If the lid comes off, one 5 × 2 cap disappears. Subtract 10 to get 52 square units. The base and the four side faces still count.",
    ],
    prompt: "If one short 2 × 3 side is removed from an otherwise closed box, how much surface area remains?",
    answer: "56 square units. Start with 62 and subtract the area of the one removed face, 6 square units.",
  },
  "III.E.7": {
    title: "Quartiles and Boxplots Model Lab",
    summary: "Use two plots on one scale to compare center, middle spread, and overall spread.",
    figure: mathBoxplots,
    steps: [
      "Locate the line inside each box. It gives the median. Both groups have a median of 8.",
      "Read the two ends of each box. Subtract the lower quartile from the upper quartile. Group A has IQR 12 − 5 = 7. Group B has IQR 10 − 7 = 3.",
      "Use the outside whisker endpoints for the full range in these plots, which show minimum and maximum. Group A has range 17 − 2 = 15. Group B has range 19 − 1 = 18.",
    ],
    prompt: "Which group has the more consistent middle half, and which group has the greater full range?",
    answer: "Group B has the tighter middle half, with an IQR of 3. It also has the greater full range, 18.",
  },
};

function praxis5003FoundationCheck(prompt, answer) {
  return `<h3>Quick Check</h3><p>${html(prompt)}</p>
    <details class="literacy-reveal"><summary>Reveal the Answer and Explanation</summary><p>${html(answer)}</p></details>`;
}

function praxis5003FoundationSection(skillId) {
  const foundation = praxis5003Foundations.get(skillId);
  if (!foundation) return "";
  const lab = praxis5003FoundationLabs[skillId];
  return `<section class="lesson subsection science-foundations">
    <h2>Start with the Basics</h2><h3>${html(foundation.title)}</h3>
    <p>${html(foundation.explanation)}</p><p>${html(foundation.connection)}</p>
    ${praxis5003ModelFigures[skillId]?.() ?? ""}
    ${praxis5003FoundationCheck(foundation.prompt, foundation.answer)}
    ${lab ? `<div class="actions">${button(lab.title, praxis5003Path(skillId) + "/model-lab")}</div>` : praxis5003FoundationVideo(skillId)}
  </section>`;
}

function praxis5003FoundationLab(skillId) {
  const lab = praxis5003FoundationLabs[skillId];
  if (!lab) return notFound();
  const parent = praxis5003SkillLessons.get(skillId);
  const parentPath = praxis5003Path(skillId);
  return `<article class="narrow">
    <a class="breadcrumb" href="#${parentPath}">${html(parent.title)}</a>
    ${intro(lab.title, lab.summary)}
    ${lab.figure()}
    <section class="lesson subsection"><h2>Work Through the Model</h2>
      <ol>${lab.steps.map(step => `<li><p>${html(step)}</p></li>`).join("")}</ol>
      ${praxis5003FoundationCheck(lab.prompt, lab.answer)}
      ${praxis5003FoundationVideo(skillId)}
    </section>
    <div class="actions">${button("Return to the Lesson", parentPath, true)}</div>
  </article>`;
}

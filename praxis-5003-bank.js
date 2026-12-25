"use strict";

const praxis5003Exam = "praxis-5003";
const praxis5003Route = "tennessee/elementary-education/" + praxis5003Exam;
const praxis5003Details = "https://praxis.ets.org/test/elementary-education-mathematics-subtest-5003.html";
const praxis5003Companion = "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5001.pdf#page=10";
const praxis5003Sections = [
  { id: "numbers-operations", number: "I", title: "Numbers and Operations", weight: 40, count: 20, summary: "Use place value, operation models, proportional reasoning, and estimation to compute and check rational-number results." },
  { id: "algebraic-thinking", number: "II", title: "Algebraic Thinking", weight: 30, count: 15, summary: "Translate among language, symbols, tables, and graphs. Use equivalent steps and interpret the solutions in context." },
  { id: "geometry-data", number: "III", title: "Geometry and Measurement, Data, Statistics, and Probability", weight: 30, count: 15, summary: "Connect shapes, quantities, and units. Read data displays on their own terms and distinguish what observed data and theoretical models support." }
];

const praxis5003Topics = {
  "I.A": "Place Value System",
  "I.B": "Rational Numbers, Operations, and Properties",
  "I.C": "Proportional Relationships and Percents",
  "I.D": "Basic Number Theory",
  "I.E": "Reasonableness of Results",
  "II.A": "Expressions, Equations, and Formulas",
  "II.B": "Linear Equations, Inequalities, and Relationships",
  "II.C": "Patterns",
  "III.A": "Classification of Geometric Figures",
  "III.B": "Perimeter, Area, Surface Area, and Volume",
  "III.C": "Coordinate Plane",
  "III.D": "Measurement",
  "III.E": "Statistical Concepts",
  "III.F": "Data Representation and Interpretation",
  "III.G": "Probability"
};

const praxis5003Guide = {
  route: praxis5003Route, title: "Praxis 5003 Study Guide", sections: praxis5003Sections,
  storagePrefix: "praxis-5003-assessment-v1-", timedExamRoute: "full-exam",
  resultsHeading: "Practice Results by Content Category"
};

function praxis5003TopicId(skill) {
  return skill.slice(0, skill.lastIndexOf("."));
}

function praxis5003Section(id) {
  return praxis5003Sections.find(section => id.startsWith(section.number + "."));
}

function praxis5003Path(skill) {
  const topic = praxis5003TopicId(skill);
  return praxis5003Route + "/" + praxis5003Section(topic).id + "/" + topic + "/skill/" + skill;
}

function praxis5003Skills(topic) {
  return [...praxis5003SkillLessons.values()].filter(skill => praxis5003TopicId(skill.id) === topic)
    .sort((a, b) => Number(a.id.split(".").at(-1)) - Number(b.id.split(".").at(-1)));
}

function praxis5003Catalog() {
  return Object.entries(praxis5003Topics).map(([id, title]) => {
    const section = praxis5003Section(id);
    return { id, title, section, path: praxis5003Route + "/" + section.id + "/" + id,
      terms: praxis5003Skills(id).map(skill => skill.id + " " + skill.title + " " + skill.concept).join(" ") };
  });
}

function praxis5003Choice(skillId, prompt, correct, explanation, ...distractors) {
  const topic = praxis5003TopicId(skillId);
  return {
    skillId, topic, section: praxis5003Section(topic).id, skill: praxis5003SkillLessons.get(skillId).title,
    path: praxis5003Path(skillId), prompt, options: [String(correct), ...distractors.map(([option]) => String(option))],
    explanation, explanations: [explanation, ...distractors.map(([, feedback]) => feedback + " " + explanation)]
  };
}

// Five parallel problem families per topic, each with different values in the three quiz rounds.
const praxis5003QuizFamilies = {
  "I.A": [
    n => { const d = n + 3; return ["I.A.1", `Expand ${d},040.07.`, `${d*1000} + 40 + 0.07`, "The 4 is in the tens place and the 7 is in the hundredths place.", [`${d*1000} + 400 + 0.07`, "This puts the 4 in the hundreds place."], [`${d*1000} + 40 + 0.7`, "This puts the 7 in the tenths place."], [`${d*100} + 40 + 0.07`, "This moves the first digit to the hundreds place."]]; },
    n => ["I.A.2", `Regroup ${n+4} hundreds and 3 tens as tens.`, (n+4)*10+3, "Trade ten tens per hundred and add the three original tens.", [(n+4)*100+3, "A hundred contains ten tens."], [n+7, "This adds the counts without matching their units."], [(n+4)*10, "This leaves out three tens."]],
    n => ["I.A.4", `The digit ${n+4} occurs in the hundreds and hundredths places. How many times as large is its value in the hundreds place?`, 10000, "There are four tenfold steps across these places.", [100, "Two steps reach the ones place."], [1000, "Three steps reach the tenths place."], [0.0001, "This is the reverse comparison."]],
    n => ["I.A.6", `Round ${n+2}.965 to the nearest hundredth.`, `${n+2}.97`, "The number is at the midpoint, so round up a hundredth.", [`${n+2}.96`, "This rounds the midpoint down."], [`${n+3}.00`, "This jumps past the adjacent hundredth."], [`${n+2}.90`, "This discards too many places."]],
    n => ["I.A.7", `Which is greatest among the following numbers near ${n+4}?`, `${n+4}.71`, "Compare aligned decimals. Among the entries with 7 tenths, 1 hundredth beats 0 hundredths.", [`${n+4}.701`, "The 1 contributes a thousandth."], [`${n+4}.17`, "This has only 1 tenth."], [`${n+4}.709`, "The 9 thousandths do not reach one hundredth."]]
  ],
  "I.B": [
    n => { const p = n+5; return ["I.B.4", `A shuttle seats 7. How many trips are required for ${7*p+2} passengers if one person rides only once?`, p+1, "The quotient counts full trips. Two additional riders require another trip.", [p, "This leaves two riders behind."], [p+2, "Both remaining riders fit in a single trip."], [p*7, "This counts seats on the full trips."]]; },
    n => ["I.B.19", `Find ${n+2}/6 + 1/4. Choose an equivalent fraction.`, `${2*(n+2)+3}/12`, "Convert both fractions to twelfths before adding the counts.", [`${n+3}/10`, "Adding denominators changes the unit."], [`${2*(n+2)+1}/12`, "One quarter equals three twelfths."], [`${n+3}/12`, "The denominators changed, but the numerator counts were left unchanged."]],
    n => ["I.B.20", `Calculate 0.${n+4} × 0.07.`, `0.0${(n+4)*7}`, "Tenths times hundredths gives thousandths.", [`0.${(n+4)*7}`, "This treats the product as hundredths."], [`0.00${(n+4)*7}`, "This places the digits one place too far right."], [`0.${n+4}7`, "This acts like adding hundredths to the first factor."]],
    n => ["I.B.13", `Evaluate −${n+2} − (−${n+8}).`, 6, "Start below zero and move right by the magnitude of the negative subtrahend.", [-6, "This reverses the two quantities."], [-2*n-10, "This combines the negatives as addition."], [n+8, "This leaves out the initial location."]],
    n => ["I.B.14", `An area model represents 3/5 × ${n+1}/4. If the grid has 5 columns and 4 rows, how many cells lie in the overlap?`, 3*(n+1), "Intersect the three chosen columns with the chosen rows.", [20, "Twenty counts the entire grid."], [4*(n+1), "The part spans three columns, not four."], [5*(n+1), "This includes all five columns of the chosen rows."]]
  ],
  "I.C": [
    n => ["I.C.1", `A kit has ${n+3} small clips and ${n+7} large clips. What fraction of all clips is small?`, `${n+3}/${2*n+10}`, "Use the count of both sizes in the denominator.", [`${n+3}/${n+7}`, "This is the small-to-large ratio."], [`${n+7}/${2*n+10}`, "This gives the large fraction."], [`${2*n+10}/${n+3}`, "This inverts part divided by whole."]],
    n => ["I.C.3", `A cart travels ${(n+4)*6} meters in 6 seconds at a constant rate. Find meters per second.`, n+4, "Divide distance by seconds to get the distance in one second.", [`1/${n+4}`, "This gives seconds per meter."], [(n+4)*36, "This multiplies by time instead of finding per second."], [(n+4)*6, "This is the distance in six seconds."]],
    n => ["I.C.4", `A $${(n+4)*20} order is reduced by 25%. What is the sale price?`, `$${(n+4)*15}`, "A 25% discount leaves 75% of the original price.", [`$${(n+4)*5}`, "This is the discount amount."], [`$${(n+4)*25}`, "This increases the price by 25%."], [`$${(n+4)*20-10}`, "This subtracts a flat ten dollars."]],
    n => ["I.C.5", `Which cost rule is proportional to the number x of orders if each order costs $${n+4}?`, `C = ${n+4}x`, "A fixed rate with zero starting cost gives the same cost per order.", [`C = ${n+4}x + 2`, "The fixed charge prevents proportionality."], [`C = x + ${n+4}`, "This treats the per-order charge as a starting fee."], [`C = ${n+4}x²`, "Squaring the input makes the cost per order vary."]],
    n => ["I.C.6", `After a 20% increase a club has ${(n+5)*6} members. What was the original count?`, (n+5)*5, "The new total is 120% of the original. Divide by 1.2.", [(n+5)*6, "This is the final count."], [(n+5)*6-20, "The change is a percentage, not a count of 20."], [(n+5)*30, "Dividing by 0.20 treats the final total as the change."]]
  ],
  "I.D": [
    n => { const p = [11,13,17][n]; return ["I.D.1", `Which prime factorization equals ${p*12}?`, `2² × 3 × ${p}`, "Break 12 into 2×2×3 and keep the other prime factor.", [`2 × 3 × ${p}`, "One factor of 2 is missing."], [`4 × 3 × ${p}`, "The product is correct, but 4 is composite."], [`2³ × 3 × ${p}`, "This includes one extra factor of 2."]]; },
    n => { const k = n+4; return ["I.D.2", `Make as many identical kits as possible with ${6*k} pens and ${4*k} clips. Use every item. How many kits?`, 2*k, "The number of kits must divide both counts. Their greatest common factor is twice the common multiplier.", [k, "This is a common factor, but a larger one exists."], [4*k, "This does not divide the pen count."], [12*k, "This is a common multiple, too large to divide either count."]]; },
    n => { const k = n+5; return ["I.D.2", `Lights flash every ${3*k} and ${5*k} seconds together at time zero. When do they next flash together?`, 15*k, "The first positive common multiple is 3×5 times the shared factor.", [k, "This is the greatest common factor."], [8*k, "Adding the intervals does not give a multiple of either interval."], [15*k*k, "The product is a common multiple but counts the shared factor twice."]]; },
    n => ["I.D.3", `Which number near ${n+2},000 is divisible by 4?`, `${n+2},316`, "A whole number is divisible by 4 when the final two-digit number is divisible by 4.", [`${n+2},314`, "14 is even but not a multiple of 4."], [`${n+2},318`, "18 is not divisible by 4."], [`${n+2},322`, "22 is not divisible by 4."]],
    n => { const k = [5,7,11][n]; return ["I.D.3", `Find the GCF of ${18*k} and ${24*k}.`, 6*k, "The common powers are one factor of 2, one of 3, and the shared prime.", [3*k, "This omits the common factor 2."], [12*k, "This does not divide the first number."], [72*k, "This is the least common multiple."]]; }
  ],
  "I.E": [
    n => ["I.E.1", `A formula gives ${n+5}.3 shelves needed. Each shelf is either installed whole or unused. What is the minimum to hold everything?`, n+6, "The partial additional shelf requires one whole shelf.", [n+5, "This capacity falls short."], [`${n+5}.3`, "A fractional shelf is unavailable."], [n+7, "This uses one more shelf than is necessary."]],
    n => ["I.E.2", `Which estimate is closest to ${(n+4)*10-0.2} × 20.1?`, (n+4)*200, "Round the factors to a nearby multiple of ten and to 20, then multiply.", [(n+4)*20, "This is one tenth of the benchmark product."], [(n+4)*2000, "This is ten times the benchmark product."], [(n+4)*10+20, "This adds the rounded factors."]],
    n => ["I.E.3", `A family buys ${n+3} tickets at $11.90 each and pays one $4.75 fee. Which expression matches the bill?`, `${n+3} × 11.90 + 4.75`, "Multiply the per-ticket cost before adding the flat fee once.", [`${n+3} × (11.90 + 4.75)`, "This repeats the single fee for each ticket."], [`${n+3} + 11.90 + 4.75`, "This adds a count to dollar amounts."], [`${n+3} × 11.90 − 4.75`, "A fee adds to the cost."]],
    n => ["I.E.2", `A checker uses strict lower and upper integer bounds for ${n+22}.4 × 3.1. Which certified interval comes from bounding each factor by adjacent integers?`, `Between ${(n+22)*3} and ${(n+23)*4}`, "Positive factors preserve order. Multiply both lower endpoints and both upper endpoints.", [`Below ${(n+22)*3}`, "The answer exceeds the product of lower bounds."], [`Above ${(n+23)*4}`, "The answer is below the product of upper bounds."], [`Exactly ${(n+22)*3}`, "Lower bounds are approximations."]],
    n => ["I.E.1", `A workbook has ${n+7} equal sections. A page count divided by the section count is 11 remainder 4. What does 4 measure?`, "Pages left after assigning 11 per section", "The remainder uses dividend units, which are pages.", ["Additional sections", "The divisor counts sections."], ["Pages in every section", "The quotient counts pages per section."], ["All pages in the workbook", "The dividend counts the total pages."]]
  ],
  "II.A": [
    n => ["II.A.2", `Simplify (${n+6}x + 3y) − (2x − 4y).`, `${n+4}x + 7y`, "Subtract both terms of the second group before combining.", [`${n+4}x − y`, "The sign of the second group's y term must change."], [`${n+8}x + 7y`, "The 2x must be subtracted."], [`${n+11}xy`, "Terms in x and y cannot combine."]],
    n => ["II.A.3", `Expand ${n+3}(2m − 5).`, `${2*(n+3)}m − ${5*(n+3)}`, "Multiply both interior terms by the outside factor.", [`${2*(n+3)}m − 5`, "The constant was not scaled."], [`2m − ${5*(n+3)}`, "The variable term was not scaled."], [`${2*(n+3)}m + ${5*(n+3)}`, "The inside constant is negative."]],
    n => { const x=n+3; return ["II.A.4", `Evaluate 2a² + a at a = −${x}.`, 2*x*x-x, "Square the negative input in parentheses. The separate a term stays negative.", [-2*x*x-x, "This makes the square of a negative negative."], [2*x*x+x, "This uses a positive value in the linear term."], [3*x*x, "The linear and squared terms are unlike."]]; },
    n => ["II.A.6", `Translate “${n+4} less than triple a number x.”`, `3x − ${n+4}`, "Triple x first, then subtract the specified constant.", [`${n+4} − 3x`, "This reverses what is being reduced."], [`3(x − ${n+4})`, "This subtracts first and triples the difference."], [`3x + ${n+4}`, "The phrase calls for subtraction."]],
    n => ["II.A.7", `A rectangular mat has area ${(n+5)*8} m² and length 8 m. Find its width.`, `${n+5} m`, "Divide area by length to isolate width.", [`${(n+5)*4} m`, "Dividing by two would ignore the given side."], [`${(n+5)*8-8} m`, "Subtracting length from area mixes units."], [`${(n+5)*64} m`, "Multiplying by length does not isolate width."]]
  ],
  "II.B": [
    n => ["II.B.1", `Solve 5x − 4 = 3x + ${2*(n+5)-4}.`, n+5, "Subtract 3x and add 4 to isolate 2x, then divide by 2.", [2*(n+5), "This stops at the value of 2x."], [n+1, "This subtracts 4 instead of adding it."], [-(n+5), "This reverses the sign of the resulting quotient."]],
    n => ["II.B.2", `Solve −3x + 2 < ${3*(n+5)+2}.`, `x > −${n+5}`, "Subtract 2, divide by −3, and reverse the inequality.", [`x < −${n+5}`, "Dividing by a negative requires a reversal."], [`x > ${n+5}`, "The boundary is negative."], [`x ≥ −${n+5}`, "The original relation is strict."]],
    n => ["II.B.3", `At most $${n*6+49} is available after a $10 booking fee and at $6 per ticket. What is the largest feasible number of tickets?`, n+6, "Subtract $10 and divide by $6. The whole-number count must be within the budget.", [n+7, "This exceeds the budget."], [n+5, "This is feasible but fewer than the maximum."], [n+8, "This treats the booking fee as money available for tickets."]],
    n => ["II.B.5", `How many real solutions satisfy ${n+3}(2x−1) = ${2*(n+3)}x − ${n+4}?`, "None", "The variable terms cancel and the constants are unequal.", ["One", "There is no variable left to isolate."], ["All real numbers", "That would require the constants to match."], ["Exactly two", "No input can make the distinct constants equal."]],
    n => ["II.B.6", `Find the slope through (1, ${n+6}) and (4, ${n+15}).`, 3, "The vertical change of 9 divided by the horizontal change of 3 gives 3.", [9, "This is only the vertical change."], ["1/3", "This uses run over rise."], [-3, "The coordinates increase together."]]
  ],
  "II.C": [
    n => ["II.C.1", `A tile sequence has ${n+3}, ${n+7}, ${n+11} tiles in its first three stages. With the same increase, find stage 5.`, n+19, "Add four twice to move from stage 3 to stage 5.", [n+15, "This gives stage 4."], [n+23, "This gives stage 6."], [n+13, "An increase of one stage adds four tiles."]],
    n => ["II.C.2", `Which explicit rule gives ${n+7}, ${n+13}, ${n+19}, … starting at term k=1?`, `${n+7} + 6(k−1)`, "At the first term there are zero increases; then add six for every stage.", [`${n+7} + 6k`, "This begins at the second displayed value."], [`${n+7}k`, "This uses the first term as the step size."], [`6 + ${n+7}(k−1)`, "This swaps the starting value and difference."]],
    n => ["II.C.3", `Inputs 0, 2, 4 give outputs ${n+3}, ${n+13}, ${n+23}. Choose the linear rule.`, `y = 5x + ${n+3}`, "An input rise of two produces an output rise of ten. The output at zero is the intercept.", [`y = 10x + ${n+3}`, "This uses rise without dividing by run."], [`y = ${n+7}x + 5`, "This uses the wrong slope."], ["y = 5x", "This omits the nonzero intercept."]],
    n => ["II.C.4", `Which explicit rule has first term ${n+4} and multiplies by 3 at every new term?`, `${n+4} × 3^(k−1)`, "Use one factor of 3 per transition after the first term.", [`${n+4} × 3^k`, "This triples too early at term one."], [`${n+4} + 3(k−1)`, "This adds three each time."], [`3 × ${n+4}^(k−1)`, "This swaps the ratio and first term."]],
    n => ["II.C.1", `A cycle goes star, moon, moon, sun. What is at position ${(n+3)*4+3}?`, "Moon", "The position leaves a remainder of 3 after grouping by four, so take the third symbol.", ["Star", "Star begins each group."], ["Sun", "Sun ends each group."], ["Cannot be determined", "The repeating unit and exact position are given."]]
  ],
  "III.A": [
    n => ["III.A.1", `A drawing begins at A, passes through B (${n+4} units from A), and continues forever. Which description fits?`, "A ray with endpoint A", "A ray has one endpoint and continues in one direction.", ["A line through A and B", "A line also extends beyond A."], ["A segment with endpoints A and B", "A segment stops at B."], ["A ray with endpoint B", "B is on the ray beyond A."]],
    n => ["III.A.2", `A turn measures ${100+12*n}°. How is its magnitude classified?`, "Obtuse", "Its measure is between 90° and 180°.", ["Acute", "An acute angle is below 90°."], ["Right", "A right angle is exactly 90°."], ["Straight", "A straight angle is exactly 180°."]],
    n => ["III.A.4", `A quadrilateral has four right angles. Its dimensions are ${n+4} cm by ${n+7} cm. Which classification fits?`, "Rectangle", "Four right angles meet the rectangle definition. Adjacent sides have different lengths.", ["Rhombus", "A rhombus needs all four sides equal."], ["Square", "A square also needs all four sides equal."], ["Kite with two pairs of equal adjacent sides", "This figure has equal opposite sides and unequal adjacent sides."]],
    n => ["III.A.5", `A 2-cm by 3-cm rectangle becomes ${2*(n+3)} cm by ${3*(n+3)} cm by one transformation. Which could produce the change?`, `Dilation with scale factor ${n+3}`, "Each corresponding length is multiplied by the same factor.", ["Translation", "Translations preserve lengths."], ["Reflection", "Reflections preserve lengths."], ["Rotation", "Rotations preserve lengths."]],
    n => ["III.A.6", `A circle has diameter ${2*(n+7)} cm. Which statement is true?`, `Its radius is ${n+7} cm.`, "The radius is half the diameter and starts at the center.", [`Its radius is ${2*(n+7)} cm.`, "That number is the full distance across the circle."], [`Its circumference is ${n+7} cm.`, "Circumference is π times the diameter."], ["A central angle has its vertex on the circumference.", "Its vertex is the center."]]
  ],
  "III.B": [
    n => ["III.B.2", `A prism's net uses two 3–4–5 right triangles and three rectangles of length ${n+7} units. Find its surface area.`, 12*(n+7)+12, "Add twice the triangle area (12) to the lateral area of 12 times the length.", [12*(n+7), "This counts the rectangles only."], [12*(n+7)+6, "This counts only one triangular end."], [6*(n+7), "Base area times length computes volume."]],
    n => ["III.B.3", `A ${n+7}-by-8 m rectangle loses a 2-by-3 m corner. Find remaining area.`, (n+7)*8-6, "Subtract the removed rectangular area from the original area.", [(n+7)*8, "This includes the missing corner."], [(n+7)*8+6, "The corner was removed."], [(n+7)*8-5, "Use the product of the cutout dimensions."]],
    n => ["III.B.4", `Find the volume of a ${n+5} cm by 4 cm by 0.5 cm rectangular prism.`, `${2*(n+5)} cm³`, "Multiply all three edge lengths to find the number of cubic centimeters.", [`${4*(n+5)} cm³`, "This omits the height."], [`${2*(n+5)} cm²`, "Volume requires cubic units."], [`${4.5*(n+5)} cm³`, "Additive combinations do not give the product of three dimensions."]],
    n => ["III.B.5", `All dimensions of a solid are multiplied by ${n+3}. What is the volume multiplier?`, (n+3)**3, "Three linear dimensions contribute to the volume.", [(n+3)**2, "This is the area multiplier."], [n+3, "This is the linear scale factor."], [3*(n+3)**3, "The cube already accounts for three dimensions."]],
    n => ["III.B.6", `What is the area in square centimeters of a circle with diameter ${2*(n+4)} cm?`, `${(n+4)**2}π`, "Halve the diameter before squaring the radius and multiplying by π.", [`${(2*(n+4))**2}π`, "This squares the diameter."], [`${2*(n+4)}π`, "This gives circumference."], [`${n+4}π`, "The radius must be squared."]]
  ],
  "III.C": [
    n => ["III.C.1", `Which quadrant contains (−${n+3}, ${n+7})?`, "II", "Negative x means left of the y-axis. Positive y means above the x-axis.", ["I", "Quadrant I requires positive x."], ["III", "Quadrant III has both coordinates negative."], ["IV", "Quadrant IV has positive x and negative y."]],
    n => ["III.C.2", `The first three rectangle vertices are (−${n+3}, 2), (4, 2), (4, 7) in order. Find the fourth.`, `(−${n+3}, 7)`, "The fourth corner shares x with the first and y with the third.", [`(${n+3}, 7)`, "The left edge has negative x."], [`(4, −${n+3})`, "This stays on the right edge."], [`(−${n+3}, 2)`, "This repeats the first point."]],
    n => ["III.C.3", `Find the horizontal distance from (−${n+4}, 3) to (6, 3).`, n+10, "Subtract the two x-values. Subtracting a negative adds its magnitude.", [6+(n+4)*2, "This counts the left-hand distance twice."], [6, "This omits the distance from the first point to the y-axis."], [0, "Only the change in y is zero."]],
    n => ["III.C.3", `An axis-aligned rectangle has opposite corners (−${n+5}, −2) and (3, 4). Find the perimeter.`, 2*(n+14), "Width is the horizontal difference and height is six. Count each dimension twice.", [(n+8)*6, "This computes area."], [n+14, "This counts only one width and one height."], [2*(n+10), "This treats the height as two rather than six."]],
    n => ["III.C.1", `How is (0, −${n+6}) located on a standard coordinate plane?`, "On the negative y-axis", "Zero x puts the point on the y-axis. Its y-coordinate is below zero.", ["In Quadrant III", "Points in III have a negative x-coordinate."], ["On the negative x-axis", "The y-coordinate must be zero for the x-axis."], ["At the origin", "Both coordinates must be zero for the origin."]]
  ],
  "III.D": [
    n => ["III.D.1", `How many minutes pass from ${n+7}:48 a.m. to ${n+8}:16 a.m.?`, 28, "Add the 12 minutes to the hour and the next 16 minutes.", [32, "This treats clock minutes as base ten instead of base sixty."], [16, "This counts only minutes after the hour."], [44, "The first interval is 12 minutes."]],
    n => ["III.D.2", `A pencil begins at the ${n+2} cm mark and ends at the ${n+16} cm mark. What is its length?`, "14 cm", "Measure the distance by subtracting the starting mark.", [`${n+16} cm`, "The pencil does not start at zero."], [`${2*n+18} cm`, "Do not add the two locations."], ["14 mm", "The ruler marks in centimeters."]],
    n => ["III.D.4", `Convert ${n+3}.5 yards to inches.`, (n+3.5)*36, "Use 3 feet per yard and 12 inches per foot.", [(n+3.5)*12, "This treats the original number as a count of feet."], [(n+3.5)*3, "This is a count of feet."], [(n+3)*36, "The half yard contributes 18 additional inches."]],
    n => ["III.D.5", `Convert ${n+3}.5 quarts to cups.`, (n+3.5)*4, "There are two pints in a quart and two cups per pint.", [(n+3.5)*2, "This gives pints."], [(n+3.5)/4, "This reverses the conversion factor."], [(n+3)*4, "Half a quart adds two cups."]],
    n => ["III.D.6", `A tank has ${n+2}.5 L and receives 250 mL more. Find its total in mL.`, (n+2.5)*1000+250, "Multiply liters by 1,000 before adding milliliters.", [(n+2.5)*1000, "The additional 250 mL must be included."], [(n+2)*1000+250, "This omits the half liter."], [(n+2.5)*100+250, "A liter contains 1,000 mL."]]
  ],
  "III.E": [
    n => ["III.E.1", `Which question about the ${n+4}th week of school anticipates variation across observations?`, "How much time did each student spend reading?", "The question gathers measurements across multiple students that can vary.", ["What was the date on Monday?", "This asks for a single calendar value."], ["How many days are in a standard week?", "The value is fixed."], ["What time did the first bell ring Monday?", "This asks for a single recorded value."]],
    n => ["III.E.2", `Find the median of ${n+4}, ${n+11}, ${n+6}, ${n+8}, ${n+6}, ${n+13}.`, n+7, "Sort the six observations, then average the third and fourth values.", [n+6, "This is the mode and one of the two middle values."], [n+8, "This uses only the upper middle value."], [n+11, "This takes an upper value rather than averaging the center."]],
    n => ["III.E.3", `Waits are ${n+3}, ${n+4}, ${n+5}, ${n+6}, and ${n+40} minutes. Which measure shows a routine wait with little influence from the longest wait?`, "Median", "The median depends on rank and stays central despite the unusually long wait.", ["Mean", "The unusual high value pulls the mean upward."], ["Range", "The range describes spread."], ["Maximum", "The maximum is the unusually long wait."]],
    n => ["III.E.4", `One value far above every other value is added to ${n+2}, ${n+4}, ${n+4}, ${n+6}. Which two summaries necessarily rise?`, "Mean and range", "The sum per observation rises and a new maximum increases the span.", ["Median and mode", "The median and the most frequent value stay the same in this case."], ["Mode and range", "The mode stays at the repeated value."], ["Median and range", "The third value in the new list equals the old median."]],
    n => ["III.E.7", `Two reports have median ${n+14}. Report A has Q1=9 and Q3=23; B has Q1=12 and Q3=19. Which middle half is more spread?`, "A, with IQR 14", "IQR is Q3−Q1. Group B's IQR is 7, so A's middle half spans more units.", ["B, with IQR 31", "Add neither quartile value to obtain IQR."], ["They match because the medians match", "The median measures location, not distance between quartiles."], ["A, with IQR 23", "23 is Q3 alone."]]
  ],
  "III.F": [
    n => ["III.F.1", `A dot plot has ${n+3} dots at 4 and ${n+6} dots at 7. How many observations equal 7?`, n+6, "The count is the number of dots stacked at the value 7.", [n+3, "This is the count at 4."], [2*n+9, "This counts both stacks."], [n+7, "This adds an observation to the stack."]],
    n => ["III.F.2", `In a circle chart, ${n+3} of ${4*(n+3)} votes belong to one category. What central angle represents this share?`, "90°", "The fraction is one quarter, or one quarter of the full 360°.", ["25°", "25 is the percent, not the angle."], ["45°", "45 degrees represents one eighth."], ["270°", "This represents the remaining three quarters."]],
    n => ["III.F.3", `An analyst has reading time and number of pages for each of ${n+12} readers. Which display reveals the association?`, "Scatterplot", "Each reader contributes one paired point.", ["One circle graph", "This would convert categories to shares of one whole."], ["A histogram of reading time only", "This drops page counts."], ["A boxplot of page counts only", "This loses the paired reading times."]],
    n => ["III.F.4", `The points (1,${n+10}), (2,${n+8}), (3,${n+6}), (4,${n+4}) show which association?`, "Negative and linear", "Each step right lowers the plotted value by two.", ["Positive and linear", "The outputs decrease as inputs increase."], ["Negative and nonlinear", "The rate of change is constant."], ["No association", "All points follow a clear line."]],
    n => ["III.F.6", `A bar graph shows counts of ${n+40} and ${n+42}, beginning the vertical scale at ${n+39}. What concern applies?`, "A small count difference looks much larger", "The visible bar lengths are 1 and 3 even though the original counts differ by only 2.", ["The categories cannot be compared numerically", "Both counts appear on an explicit scale."], ["The total must be 100", "This is a count chart, not a percent chart."], ["The graph combines the two bars", "Each bar still represents a separate category."]]
  ],
  "III.G": [
    n => ["III.G.1", `A spinner has ${n+3} blue and ${n+6} white equal-sized sections. What is P(blue)?`, `${n+3}/${2*n+9}`, "Count the blue sections over the total number of equal sections.", [`${n+3}/${n+6}`, "This is the ratio of blue to white."], [`${n+6}/${2*n+9}`, "This represents white."], ["1/2", "The two colors have unequal numbers of sections."]],
    n => ["III.G.2", `A coin lands heads ${n+10} times in 30 flips. What is the experimental probability of heads?`, `${n+10}/30`, "Divide the observed count of heads by the number of trials.", ["1/2", "This is the theoretical chance for a fair coin."], [`${20-n}/30`, "This is the observed tails share."], [`${n+10}/${20-n}`, "The denominator must include all trials."]],
    n => ["III.G.2", `If P(no snow) is 0.${n+6}, what is P(snow) for the same place and time?`, `0.${4-n}`, "An event and its complement together make probability 1.", [`0.${n+6}`, "This is the probability of the complement."], ["1", "Snow is not certain."], ["0", "Snow is not ruled out."]],
    n => ["III.G.1", `Draw a card numbered 1 through ${n*2+10} with each number equally likely. What is P(even)?`, "1/2", "Exactly half the consecutive numbers from 1 to an even endpoint are even.", ["1/3", "Even and odd outcomes occur in matched pairs."], [`1/${n*2+10}`, "That is the probability of a particular number."], ["1", "Odd numbers can also occur."]],
    n => ["III.G.2", `A fair six-sided die shows 4 on ${n+8} of 36 rolls. Which statement is supported?`, "The observed rate can differ from the theoretical 1/6", "Six is an expected count in 36 trials, rather than a guaranteed count.", ["A fair die must show 4 exactly six times", "Random trials vary."], ["A 4 is impossible on the next roll", "Earlier outcomes do not remove a face."], ["The observed count is the theoretical probability", "The equally likely faces determine the theoretical probability."]]
  ]
};

const praxis5003TransferQuizItems = {
  "I.B": {
    0: ["I.B.8", "Three identical planks are cut into 5, 9, and 12 equal pieces respectively. Which single piece is longest?", "A fifth", "For equal wholes, fewer cuts into equal pieces means each part is larger.", ["A ninth", "Nine equal pieces are shorter than five."], ["A twelfth", "Twelve equal pieces are the shortest."], ["All are equal in length", "The wholes match, but the partitions differ."]],
    3: ["I.B.21", "Which comparison directly proves division is not commutative for nonzero rational numbers?", "12÷3=4 while 3÷12=1/4", "Reversing the same two operands changes the quotient.", ["12÷1=12 while 3÷1=3", "This shows the identity for the divisor 1."], ["(12÷3)÷2=2 while 12÷(3÷2)=8", "This changes the grouping, demonstrating a failure of associativity."], ["12÷3=4 while 4×3=12", "This uses inverse operations with different operands."]]
  },
  "II.A": {
    2: ["II.A.10", "A learner says x²+3x is linear because it has only one variable. Which evaluation illustrates that the output does not change at a constant rate?", "The values at −1, 0, 1 are −2, 0, 4.", "The squared term gives output increases of 2 and 4 for equal input steps.", ["The values are −4, 0, 4.", "Squaring −1 gives positive one, so the value there is −2."], ["The values are 2, 0, 4.", "The linear term at −1 is negative 3."], ["There is no value at zero.", "Substituting zero is valid and gives zero."]]
  },
  "II.B": {
    0: ["II.B.4", "A van rental has a fixed charge plus the same charge per mile. The totals at 5, 10, and 15 miles are $24, $34, and $44. Which rule fits?", "C=2m+14", "The total grows $10 every five miles, so the rate is $2 per mile. At five miles, the fixed charge is $24−$10=$14.", ["C=10m+14", "The $10 increase covers five miles."], ["C=2m+24", "$24 already includes the charge for five miles."], ["C=14m+2", "This interchanges the per-mile rate and starting charge."]]
  },
  "III.D": {
    1: ["III.D.3", "Which pair gives reasonable estimates for a full reusable water bottle and the mass of an apple?", "750 mL and 180 g", "A reusable bottle frequently holds less than a liter and an apple has mass in hundreds of grams.", ["750 L and 180 g", "750 liters would require a large tank."], ["750 mL and 180 kg", "180 kilograms is far too heavy for an apple."], ["750 cm and 180 g", "Centimeters measure length rather than bottle capacity."]]
  },
  "III.E": {
    1: ["III.E.5", "The observed waiting times in minutes are 4, 4, 5, 5, 6, 18. Which is the most complete description?", "Five are clustered from 4 to 6, with one isolated high value.", "Report both the cluster and the unusually high observation.", ["The data have a high cluster around 18.", "Only one observation is near 18."], ["The distributions are symmetric about 5.", "The high tail extends much farther from 5 than the low tail."], ["The usual wait is 18 minutes.", "18 is the maximum and is separated from the majority."]]
  }
};

const praxis5003QuizBank = Object.fromEntries(Object.entries(praxis5003QuizFamilies).map(([topic, families]) => [
  topic, Array.from({ length: 3 }, (_, round) => families.map((make, index) => ({
    ...praxis5003Choice(...(round === 2 && praxis5003TransferQuizItems[topic]?.[index] || make(round))), id: `5003-q-${topic}-${index+1}-${round+1}`, family: `5003-${topic}-${index+1}`
  }))).flat()
]));

// Original diagnostic cases. E marks numeric entry and M marks an exact-set multiple selection.
const praxis5003DiagnosticSource = `
I.A.3|E|What is the value of the 6 in 21.064?|0.06|It contributes six hundredths.
I.A.5|S|Which expression gives 90,005?|9×10⁴ + 5×10⁰|The leading 9 contributes 90,000 and 10⁰ contributes one per unit.|9×10³ + 5×10⁰|9×10⁴ + 5×10¹|9×10⁵ + 5×10⁰
I.A.6|S|A bridge is 7,485 m long. Round this length to the nearest hundred meters.|7,500 m|7,485 is closer to 7,500 than to 7,400. The midpoint is 7,450.|7,400 m|7,490 m|7,000 m
I.A.7|S|Which pair records exactly the same measurement?|18.405 m and 18.4050 m|A zero appended to the right of the last fractional digit adds zero of a smaller unit.|18.405 m and 18.45 m|18.405 m and 18.0405 m|18.405 m and 18.0045 m
I.B.1|E|A storage bin contains 23.5 kg. Remove three bags of 2.75 kg each, then add 1.2 kg. Give the final mass in kilograms.|16.45|The bags remove 8.25 kg. Compute 23.5−8.25+1.2=16.45.
I.B.2|S|Which situation asks for the number of groups in 56 ÷ 7?|Packing 56 beads with 7 in each bag|Group size is 7 and the number of bags is unknown.|Sharing 56 beads among 7 students|Comparing a 56-bead collection with a 7-bead collection|Adding 7 beads to a collection of 56
I.B.6|S|Which expression has a value greater than 18?|18 ÷ 0.6|Units of size 0.6 fit into 18 more than 18 times.|18 × 0.6|18 ÷ 1.6|18 − 0.6
I.B.10|E|Evaluate 52 − 24 ÷ 4 × 3 + 2².|38|Division then multiplication gives 18. The square is 4. Compute 52−18+4=38.
I.B.11|S|Which rewrite uses the associative property of addition?|9 + (17 + 3) = (9 + 17) + 3|Only the grouping changes. The addends remain in order.|9 + 17 = 17 + 9|9(17 + 3) = 153 + 27|9 + 0 = 9
I.B.15|S|Which list goes from least to greatest?|−0.72, −7/10, −0.07, 1/8|Compare equivalent decimals: −0.72, −0.70, −0.07, 0.125.|−7/10, −0.72, −0.07, 1/8|−0.07, −7/10, −0.72, 1/8|−0.72, −7/10, 1/8, −0.07
I.B.18|M|Select exactly two fractions greater than 2/3.|7/10;3/4|On a common denominator of 60, 2/3 is 40/60, while the two correct choices are 42/60 and 45/60.|5/8|13/20
I.B.20|E|A total of 2.24 L is poured into identical 0.16-L containers. How many full containers does this fill?|14|Scale both quantities by 100. Then 224÷16=14.
I.C.1|S|On a map, 2 cm represents 9 km. Which rate expresses actual distance per centimeter?|4.5 km/cm|Divide 9 km by 2 cm to find the distance for one centimeter.|2/9 km/cm|18 km/cm|9 km/cm
I.C.2|S|Which statement describes 6.5% of a shipment?|6.5 of every 100 in equivalent rate terms|The percent value expresses a rate per hundred, or 0.065 of the base.|65 of every 100|6.5 of every 10|0.65 of every 100
I.C.5|S|Which table can be represented by y=kx?|x: 2, 5, 8. y: 3, 7.5, 12.|Each output is 1.5 times the input.|x: 2, 5, 8. y: 3, 6, 9.|x: 2, 5, 8. y: 2, 5, 9.|x: 2, 5, 8. y: 3, 9, 27.
I.C.6|E|A drill was reduced by 15% to $102. Give the original price in dollars.|120|The sale price is 85% of the base. Divide 102 by 0.85.
I.D.1|M|Select exactly two composite numbers.|77;121|77=7×11 and 121=11×11. The remaining choices have no prime divisors up to their square roots.|67|83
I.D.2|S|Cycles last 18 and 30 seconds. They start together. What is the first later time when both restart?|90 seconds|90 is the smallest positive number divisible by both 18 and 30.|6 seconds|48 seconds|540 seconds
I.D.2|E|What is the largest number of identical piles that can be made with 45 green tiles and 75 blue tiles, using all tiles?|15|The pile count is the GCF of 45 and 75. Each pile has 3 green and 5 blue tiles.
I.D.3|S|Which number is divisible by both 3 and 4?|156|Its digit sum is 12, and the final two digits 56 are divisible by 4.|150|160|154
I.E.1|S|A recipe calls for 124 pieces of fruit. Each tray holds at most 15 full pieces. How many trays suffice using the fewest possible trays?|9|8 trays hold only 120 pieces. The extra 4 need a ninth tray.|8|8.27|10
I.E.1|S|A student reports a loss of 20 cm for a block that shrinks from 42 mm to 22 mm. Which correction preserves the reasoning?|The difference is 20 mm, or 2 cm.|The subtraction gives a difference in the same units as the original measurements.|The loss is 200 cm.|The loss is 0.2 mm.|The loss is −2 cm when reported as an amount lost.
I.E.2|S|Which estimated product is most reasonable for 398×0.49?|200|400×0.5 gives 200. Both factors are close to the benchmark values.|20|800|2,000
I.E.3|S|A club orders 8 packs at $14.80 per pack and uses one $10 coupon. Which quick check best catches a reported total of $1,084?|The total should be near 8×15−10=$110.|The estimate preserves the eight packs and one reduction. The reported total is about ten times too large.|The total should be near 8×5=$40.|The total should be near 8+15−10=$13.|The total should be near 8×25=$200.
II.A.1|S|Which is an inequality?|7 + 3t ≤ 23|The symbol ≤ compares the two expressions by order.|7 + 3t|7 + 3t = 23|7 + 3t − 23
II.A.2|S|Simplify (9b−6c)−(4b−3c).|5b−3c|Subtract 4b and add 3c, then combine like terms.|5b−9c|13b−3c|5bc−3
II.A.7|E|A rectangular garden has area 37.5 square meters and length 7.5 meters. Give its width in meters.|5|Solve 37.5=7.5w by dividing by 7.5.
II.A.8|S|In d=9h, with driving duration chosen and distance calculated, which variable is dependent?|d, distance|The output d depends on how many hours h are chosen.|h, duration|Both variables are fixed|9, the constant rate
II.B.1|E|Solve 7(x−2)=4x+10.|8|Expand to 7x−14=4x+10. Then 3x=24.
II.B.2|S|Solve 15−5u>30.|u < −3|Subtract 15 and divide by −5, reversing the comparison.|u > −3|u < 3|u ≤ −3
II.B.3|S|A trail group must carry at least 18 L. It already has 6 L and can add whole 4-L bottles. Which graph on the bottle-count number line fits?|Closed point at 3 and points at larger integers|6+4b≥18 gives b≥3. A whole number of bottles is required.|Open point at 3 and points at larger integers|Closed point at 3 and points at smaller integers|Continuous line through every real value
II.B.6|S|A print order costs $13 for 3 copies and $25 for 9 copies. If cost is linear, what is the fixed fee?|$7|The slope is ($25−$13)/(9−3)=$2 per copy. Subtract 3×$2 from $13.|$2|$4|$13
II.C.1|S|A repeated border has one black tile and three white tiles per block, starting with black. What color is the 53rd tile?|Black|52 positions cover 13 full blocks. The next starts with black.|White|Alternating black and white|There is insufficient information.
II.C.2|E|A sequence begins 17, 24, 31, 38 and keeps the same difference. Find term 18.|136|Use 17+7(18−1)=136.
II.C.3|S|A linear table has x values −2, 1, 5 and corresponding y values −3, 3, 11. What rule fits?|y=2x+1|Calculate a slope of 2 over either interval and use (1,3) to find intercept 1.|y=x+2|y=3x|y=2x−1
II.C.4|S|A display starts with 6 lights and doubles at every stage. Which rule gives the number at stage n, starting at n=1?|6×2^(n−1)|There are n−1 doublings after the initial display.|6×2^n|6+2(n−1)|2×6^(n−1)
III.A.1|S|Which description gives a pair of perpendicular lines?|One is horizontal and the other vertical, intersecting at (2,3).|Horizontal and vertical lines form 90° where they meet.|Two horizontal lines lie six units apart.|Two lines cross at an angle of 30°.|Two segments have the same endpoint and continue in the same direction.
III.A.2|S|A turn of 118° is followed by a turn that completes a straight angle. How is the additional angle classified?|Acute|A straight angle measures 180°. The remaining 62° is acute.|Right|Obtuse|Straight
III.A.4|M|The art club cuts a frame with four equal outer sides and right angles at all corners. Select exactly two properties its outer edges must have.|Two pairs of parallel sides;Four lines of reflection symmetry|Opposite sides are parallel. Reflections through the two diagonals and the midlines preserve the shape.|Exactly one right angle|Unequal lengths on adjacent outer edges
III.A.5|S|Which transformation can change the size of a figure while keeping corresponding angles equal?|Dilation by scale factor 3/2|The dilation multiplies lengths by 3/2 while preserving angle measures.|Translation by 3 units|Reflection across a horizontal line|Rotation through 60°
III.B.1|S|Each candidate cube net has four squares in a straight row. Where should the last two squares attach to give a valid net?|One above the second square and one below the third|The row creates four side faces and opposite attachments cover the top and bottom.|Both above, on the first and second squares|Both below, on the second and third squares|Both extending the row from its two ends
III.B.3|E|An L-shaped floor is a 9-by-8 m rectangle with a 3-by-4 m corner removed. Give its area in square meters.|60|Subtract the 12-square-meter cutout from 72 square meters.
III.B.4|S|A closed storage box measures 7 m by 3 m by 2 m. Which expression gives the total area to paint on all its outer faces?|2(21+14+6)|The three products give the areas of the distinct face sizes. Each occurs in an opposite pair.|21×2|7×3×2|4(7+3+2)
III.B.5|E|A rectangular prism holds 40 cubic units. When every linear dimension triples, give the new volume in cubic units.|1080|Uniformly tripling dimensions multiplies volume by 27.
III.C.1|S|Which point is in Quadrant IV?| (6,−2)|Quadrant IV has positive x and negative y.|(−6,2)|(−6,−2)|(6,2)
III.C.2|S|A triangle has vertices (−2,0), (4,0), and (−2,5). What feature follows from the coordinates?|It has a right angle at (−2,0).|One side from that vertex is horizontal and the other is vertical.|It has three equal sides.|It has a right angle at (4,0).|It is a triangle with all three angles acute.
III.C.3|E|Find the area of the axis-aligned rectangle with opposite vertices (−7,−1) and (1,3).|32|The width is 8 and the height 4, giving area 32 square units.
III.C.3|S|How far apart are (5,−8) and (5,−2)?|6 units|The points share x, so take the absolute difference of y-coordinates.|10 units|3 units|0 units
III.D.1|E|A workshop begins at 10:37 a.m. and ends at 12:05 p.m. Give the elapsed minutes.|88|23 minutes to 11:00 plus 60 to noon plus 5.
III.D.2|S|A narrow card starts at 17 mm on a ruler and ends at 98 mm. Which measurement is its length?|81 mm|Subtract 17 mm from the right-end reading.|98 mm|115 mm|8.1 mm
III.D.4|S|What is the length of a 3.75-km route in meters?|3,750 m|Multiply 3.75 by 1,000 meters per kilometer.|375 m|37,500 m|0.00375 m
III.D.5|E|A jug contains 1¾ U.S. gallons. How many quarts is that?|7|Multiply 1.75 gallons by 4 quarts per gallon.
III.E.1|S|Which question anticipates variation and can be answered using a sample of data?|How much do backpacks carried by fourth graders weigh?|Different students' backpacks have different weights.|How many digits does the numeral 420 have?|What is 1 kg in grams?|What is the mass on this scale right now?
III.E.2|E|For the six counts 3, 6, 6, 10, 12, and 17, give the median.|8|Average the third and fourth ordered values, 6 and 10.
III.E.4|S|The maximum of 2, 3, 3, 5, 9 is replaced by 29. What changes?|The mean and range increase and the median remains 3.|The replacement raises the total and the maximum, leaving the middle rank at 3.|The mode moves to 29.|The mean and median both rise.|The range remains 7.
III.E.6|S|A principal asks only families attending a morning PTA meeting about schoolwide start-time preferences. Which conclusion is sound?|Families with morning availability may be overrepresented.|A convenience sample can exclude families whose schedules differ.|A convenience sample guarantees a representative estimate.|This is an experiment because families selected a preference.|A large sample would automatically remove the sampling bias.
III.F.1|S|Histogram bins 0–9, 10–19, 20–29 have counts 5, 8, 3. Which claim follows?|13 observations fall below 20.|The first two disjoint bins contain 5+8=13 observations.|Eight observations equal 15.|The maximum is exactly 29.|The exact arithmetic mean is 14.5.
III.F.2|S|Which display specification compares two classes' fluency scores measured every week across a semester?|Two lines on common time and score axes|Comparable weekly trajectories require a shared time axis and measurement scale.|A single pie chart of all weekly values|A tally of only the highest score from each class|Two unscaled icons per week
III.F.4|S|Pairs (1,2), (2,3), (3,6), (4,11), (5,18) have what pattern?|Positive and nonlinear|The outputs increase, and successive increases of 1, 3, 5, 7 rule out a constant slope.|Positive and linear|Negative and nonlinear|No association
III.F.5|S|The five-number summaries are (2,5,7,14,19) and (1,6,7,9,20). Which comparison follows?|The first has a larger interquartile range.|Its IQR is 9. The second IQR is 3. The medians both equal 7.|The first has a larger median.|The second has the larger IQR.|The two data sets have equal ranges.
III.G.1|E|A bag has 6 black, 5 orange, and 9 silver markers. For a uniformly random draw, enter the probability of orange as a fraction or decimal.|0.25|Five favorable markers out of twenty give 5/20=1/4.
III.G.1|S|Which probability represents an impossible event?|0|The event has no favorable outcome in the model.|0.01|0.5|1
III.G.2|S|A spinner landed on purple 27 of 100 times. Theory predicts 1/4. Which conclusion fits?|The experimental result can differ from 1/4 because of random variation.|Observed relative frequency was 0.27. A difference of 0.02 alone does not establish a faulty spinner.|The theoretical value becomes 0.27.|The experimental value equals 0.25.|Purple cannot occur in the next spin.
III.G.2|E|In 80 trials an event occurred 32 times. Enter the experimental probability of its complement as a fraction or decimal.|0.6|48 of 80 trials did not contain the event, giving 3/5.
`;

const praxis5003FullSource = `
I.A.1|S|A label shows 8,071.304. Which sum preserves its place values?|8,000 + 70 + 1 + 0.3 + 0.004|The nonzero decimal places are tenths and thousandths.|8,000 + 700 + 1 + 0.3 + 0.004|8,000 + 70 + 1 + 0.03 + 0.004|8,000 + 70 + 1 + 0.3 + 0.04
I.A.2|E|A container holds 5 ones, 14 tenths, and 8 hundredths of a liter. Enter its amount in liters.|6.48|14 tenths is 1.4 and 8 hundredths is 0.08. The total is 6.48.
I.A.4|S|The first 8 in 80.008 contributes how many times the value of the last 8?|10,000|The first 8 is in the tens and the last in the thousandths. Four place moves give 10⁴.|100|1,000|100,000
I.A.6|S|Round both 62.748 and 62.751 to the nearest tenth, in order.|62.7 and 62.8|The two values lie on opposite sides of the 62.75 midpoint.|62.7 and 62.7|62.8 and 62.8|62.74 and 62.75
I.B.1|E|A lab starts with 7¾ L, fills five ¾-L bottles, and then receives 1⅛ L more. Enter the final amount in liters.|5.125|7¾−3¾+1⅛=5⅛.
I.B.3|S|Which equation verifies that 248 ÷ 15 is 16 remainder 8?|15×16 + 8 = 248|Multiply the divisor by the quotient and add the remainder.|15×16 − 8 = 248|15×8 + 16 = 248|248×15 − 8 = 16
I.B.5|S|A learner expands 58×24 into 50×20, 8×20, and 8×4. Which area is missing?|50×4|Each place-value component of one factor needs to multiply each component of the other.|50×20|58×4|8×20
I.B.7|M|Which two expressions represent 7/10? Select exactly two.|3/10+4/10;1/2+2/10|The first uses seven tenths directly. In the second, 1/2 is 5/10.|2/5+2/10|3/10+1/5
I.B.9|S|Talia takes 2/3 of a 15-oz bottle. Ren takes 1/2 of a 24-oz bottle. Which comparison is correct?|Ren takes 2 oz more.|Talia takes 10 oz and Ren takes 12 oz. Use the matching whole for each fraction.|Talia takes 4 oz more.|Their amounts are equal.|Talia takes 2 oz more.
I.B.12|S|A strip is split into ten equal cells and seven are shaded. Which question is answered by counting the shaded cells?|How many one-tenth units are in 7/10?|Each shaded cell is one unit fraction of 1/10, so the count represents measurement division.|How many wholes are in 7/10?|How many tenths are unshaded?|What is 7/10 of one tenth?
I.B.16|E|Enter 13/16 as a percent, using a number without the percent sign.|81.25|13÷16=0.8125; multiplying by 100 yields 81.25%.
I.B.17|S|A submarine moves from −26 m to −41 m relative to sea level. What are its signed change and the distance traveled?|−15 m and 15 m|Final minus initial is −41−(−26)=−15. Distance is the magnitude of that change.|15 m and 15 m|−67 m and 67 m|−15 m and −15 m
I.C.1|S|A blend uses 6 scoops oats to 14 scoops seeds. What is the ratio of seeds to oats in lowest terms?|7:3|Use seeds first and divide both 14 and 6 by 2.|3:7|7:10|3:10
I.C.3|S|Pack A has 9 oz for $3.24. Pack B has 16 oz for $5.44. Which comparison is accurate?|B costs $0.02 less per ounce.|Unit prices are $0.36 and $0.34, making B cheaper per ounce by $0.02.|A costs $0.02 less per ounce.|B costs $2.20 less per ounce.|Both have the same unit price.
I.C.4|E|A $125 jacket is 12% off. A 6% sales tax applies to the reduced price. Enter the total in dollars.|116.6|125×0.88=$110. Then 110×1.06=$116.60.
I.C.5|S|A recreation center charges $18 to enroll and $5 per visit. Which graph property shows total cost is not proportional to visits?|The line has vertical intercept 18.|A proportional relationship must pass through the origin. The enrollment fee remains at zero visits.|The line has slope 5.|The line rises to the right.|The input uses whole numbers of visits.
I.D.1|S|Which statement about 143 is correct?|Composite because 11×13=143.|A factor pair other than 1 and the number establishes that the number is composite.|Prime because it is odd.|Prime because its digit sum is 8.|Composite because it is divisible by 3.
I.D.2|S|A teacher wants the greatest number of identical supply trays made from 84 cards and 126 cubes with no leftovers. How many of each go in a tray?|2 cards and 3 cubes|The GCF is 42. Divide each total by 42 trays.|4 cards and 6 cubes|3 cards and 2 cubes|42 cards and 42 cubes
I.E.1|S|A calculation gives 3.8 as the number of boxes needed for identical sealed boxes that must hold all purchased kits. Which answer is usable?|4 boxes|The capacity of 3 boxes is insufficient. Boxes can only be used whole.|3 boxes|3.8 boxes|5 boxes
I.E.2|S|Which estimate is closest to 6.12×79.4?|480|Round to 6 and 80. Their product is 480.|48|120|4,800
II.A.1|S|Which pair contains an expression first and an equation second?|4v+9 and 4v+9=21|The first denotes a value; the second uses equality.|4v+9=21 and 4v+9|4v+9≤21 and 4v+9=21|4v+9 and 4v+9≤21
II.A.3|S|A floor's width is w and its length is 2w+6. Which is its simplified perimeter?|6w+12|Use 2(w+2w+6)=2(3w+6).|3w+6|6w+6|4w+12
II.A.4|E|For x=−3 find 5x²−4x+2.|59|The square contributes 45, the linear term contributes 12, and the constant adds 2.
II.A.5|S|What is the coefficient of the linear term in 7x² − x + 2?|−1|The term −x is −1 times x.|1|7|2
II.A.6|S|What equation represents “twice the sum of p and seven is twelve more than p”?|2(p+7)=p+12|Double the sum, and set it equal to the quantity increased by 12.|2p+7=p+12|2(p+7)=12−p|2p+14=12p
II.A.9|M|Select exactly two expressions equivalent to 8−3(2x−5).|23−6x;−6x+23|Distribution gives 8−6x+15, which simplifies to 23−6x in either order.|−7−6x|23+6x
II.B.1|E|Solve 4(x+1)−5=2(x−2)+11.|4|Expand to 4x−1=2x+7. Then 2x=8.
II.B.2|S|Solve 18−3t≤6.|t ≥ 4|Subtract 18 to get −3t≤−12. Divide by a negative and reverse the comparison.|t ≤ 4|t ≥ −4|t > 4
II.B.3|S|A delivery budget requires 3+2.75m < 25 where m is a whole number of miles. What is the greatest allowable m?|7|Solving gives m<8. The strict inequality excludes 8.|8|9|6
II.B.5|S|Which equation has every real number as a solution?|7(2b−1)=14b−7|Both sides simplify to the same expression.|7(2b−1)=14b+7|7(2b−1)=7b−7|7(2b−1)=21b−7
II.B.6|E|A linear tank model gives 22 liters at 4 minutes and 13 liters at 7 minutes. Enter the initial volume in liters.|34|The rate is −3 L/min. Back up four minutes from 22 L and add 12 L.
II.C.1|S|A row repeats circle, square, triangle, square. Which symbol is at position 78?|Square|76 fills 19 cycles. Position 78 is second in the next cycle.|Circle|Triangle|Cannot be determined
II.C.2|E|Find term 23 of the arithmetic sequence starting 12, 7, 2, −3.|-98|The common difference is −5 and there are 22 changes after term one. 12−110=−98.
II.C.3|S|A linear input–output table lists (2,1), (6,9), (9,15). What output corresponds to x=0?|−3|The constant slope is 2. Substituting (2,1) into y=2x+b gives b=−3.|0|1|3
II.C.4|S|Which recursive rule matches 3, 12, 48, 192?|Start at 3 and multiply the previous term by 4.|Successive quotients all equal 4.|Start at 3 and add 9.|Start at 12 and multiply the previous term by 3.|Start at 3 and square the previous term.
III.A.3|S|A 9-cm by 5-cm rectangle and a triangle with base 5 cm and height 4 cm share only the 5-cm edge. Find their combined area.|55 cm²|The rectangle contributes 45 and the triangle contributes 10. The shared edge has no area.|65 cm²|50 cm²|45 cm²
III.A.4|M|A solid has two congruent parallel hexagons and six rectangular lateral faces. Select exactly two true statements.|It is a hexagonal prism.;It has eight faces.|The six side rectangles and two hexagonal bases give eight faces.|It has one hexagonal base.|It has six faces.
III.B.2|E|A right triangular prism has triangle sides 8, 15, and 17 cm and prism length 6 cm. Enter its surface area in square centimeters.|360|Lateral area is (8+15+17)×6=240. The two right triangles total 120.
III.B.5|S|A scale model uses half the original length, width, and height. What fractions of the original surface area and volume does it have?|1/4 of the surface area and 1/8 of the volume|Square the linear factor for surface area and cube it for volume.|1/2 and 1/2|1/8 and 1/4|1/4 and 1/4
III.C.1|S|A point travels from (2,−6) left 5 units and up 2 units. Which quadrant contains the final point?|III|The final point is (−3,−4), with both coordinates negative.|I|II|IV
III.C.3|E|For an axis-aligned rectangle with opposite corners (−6,2) and (4,8), enter the perimeter in units.|32|Width is 10 and height is 6. Twice their sum is 32.
III.D.1|S|A train leaves at 10:46 a.m. and arrives at 1:17 p.m. What is the elapsed time?|2 hours 31 minutes|Count 14 minutes to 11:00, two hours to 1:00, and then 17 minutes.|3 hours 31 minutes|2 hours 11 minutes|2 hours 59 minutes
III.D.6|E|A course includes segments of 1.2 km, 850 m, and 450 m. Enter the combined distance in kilometers.|2.5|Convert to meters and add: 1,200+850+450=2,500 m, or 2.5 km.
III.E.2|S|A learner claims the range of 4, 5, 5, 10, 13, 17 is 6 because there are six values. What is the actual range?|13|Range is maximum minus minimum: 17−4=13.|17|5|6
III.E.3|S|Home values in thousands are 135, 145, 155, 165, 900. Which measure best describes a typical value resistant to the high observation?|Median of 155|The median is determined by position and remains central. The mean is pulled upward by 900.|Mean of 300|Range of 765|Maximum of 900
III.E.7|E|Data have Q1=26, median=35, Q3=44, and maximum=80. Enter the interquartile range.|18|The interquartile range is 44−26.
III.F.2|E|Out of 45 classroom votes, 20 favor option A. Enter the sector angle in degrees for option A in a circle graph.|160|20/45 of 360° is 160°.
III.F.6|S|Class A has 16 readers out of 20 who met a target. Class B has 21 out of 30. Which comparison is correct?|A leads by 10 percentage points.|A: 16/20=80%. B: 21/30=70%. The difference is 10 percentage points.|B leads by 5 percentage points.|B leads by 10 percentage points.|They have the same relative frequency.
III.G.1|E|Each integer from 1 through 24 is equally likely. Enter the probability of choosing a multiple of 6, as a fraction or decimal.|0.16666666666666666|Four integers qualify: 6, 12, 18, and 24. The exact probability is 4/24=1/6.
III.G.2|S|A machine picked a yellow token 14 times in 50 trials. What is the experimental probability of a token that is not yellow?|0.72|There were 36 nonyellow outcomes out of 50 trials.|0.28|0.64|0.86
`;

function praxis5003AssessmentItems(source, bank) {
  const topicCounts = new Map();
  return source.trim().split("\n").map(row => {
    const [skillId, type, prompt, key, explanation, ...alternatives] = row.split("|");
    const topic = praxis5003TopicId(skillId);
    const ordinal = (topicCounts.get(topic) || 0) + 1;
    topicCounts.set(topic, ordinal);
    const choices = type === "M" ? key.split(";") : type === "S" ? [key] : [];
    return {
      id: `5003-${bank}-${topic}-${ordinal}`, skillId, topic, section: praxis5003Section(topic).id,
      skill: praxis5003SkillLessons.get(skillId).title, path: praxis5003Path(skillId), prompt: prompt.trim(),
      options: choices.concat(alternatives), correct: type === "M" ? [0, 1] : undefined,
      numeric: type === "E" ? Number(key) : undefined, explanation
    };
  });
}

const praxis5003Diagnostic = praxis5003AssessmentItems(praxis5003DiagnosticSource, "d");
const praxis5003Full = praxis5003AssessmentItems(praxis5003FullSource, "f");

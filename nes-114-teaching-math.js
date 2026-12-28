"use strict";

// Keyed by workbook study ID. Each row gives a concept explanation, observable error,
// targeted correction, and a worked teaching activity with evidence of understanding.
const nes114MathTeaching = {
  "0001.1": [
    "A child may be able to recite numbers long before using them to tell how many. The spoken sequence supplies labels, one-to-one matching assigns one label to each object, and cardinality turns the last label into a total for the entire collection. The fourth counter is one object in a position. Four counters are a quantity that includes three and one more.",
    "After counting five objects accurately, a learner points to the fifth object when asked to show five, or starts the count over whenever asked how many.",
    "Circle the whole set and attach the numeral 5 to the circle. Put a separate arrow above the fifth object. Move the objects into a cluster while keeping all five. Ask the learner to point to the whole five again and explain why it stayed five.",
    "Use large counters and two mats. Move each counter while saying exactly one number. Slide one off the mat, show four, then return it. Ask for the new total without recounting; listen for ‘four and one more make five.’"
  ],
  "0001.2": [
    "Treat a wrong total as evidence to investigate. An omitted number word, a skipped object, and forgetting the last count word can all change the final answer, but they call for different teaching. A stable-order check uses no objects; a matching check watches hands and words together; a cardinality check follows a successful count.",
    "A learner says ‘one, two, three, four’ while touching the second counter twice. The teacher sees four spoken words and assumes the child counted four objects correctly.",
    "Mark one dot on a tally sheet for each touch and trace which counter it belongs to. Have the student move each counted counter across a line, then offer a fresh scattered set without the divider. Look for one touch and one label for every object.",
    "Set out six buttons and two contrasting mats. Compare a student who skips the word four with one who double-taps a button. Ask which learner needs oral sequencing practice and which needs a counted side."
  ],
  "0001.3": [
    "Base ten is a system of nested units. Ten ones make one ten and ten tens make one hundred. A place-value digit counts units of its place, so the 3 in 347 means three hundreds. Exchanging a rod for ten units changes the way a number is written or built while preserving its value.",
    "A learner writes 304 as 34 because the tens column is empty, or calls 2 tens and 14 ones ‘214.’",
    "Use a hundreds, tens, and ones mat and keep the empty column visible. Build 304, record 300 + 0 + 4, and say ‘three hundred four.’ Then bundle 10 of 14 loose ones to show that 2 tens and 14 ones equal 34.",
    "Build 152 with a flat, five rods, and two units. Trade one rod for ten units and record 1 hundred, 4 tens, 12 ones beside 1 hundred, 5 tens, 2 ones. Have learners explain what changed and name the unchanged sum."
  ],
  "0001.4": [
    "Addition and subtraction connect parts, a whole, and a difference. A story can hide a starting amount, an amount that changes, a result, or a comparison gap. Draw what each number names before choosing an operation. ‘How many more?’ describes a comparison gap that can be found by counting up or subtracting.",
    "A learner sees the word ‘more’ in ‘Ada has 15, which is 6 more than Ben’ and adds 15 + 6.",
    "Draw Ada’s bar as the longer bar. Align Ben’s unknown bar at the same start and mark the extra 6. Ask the learner to complete Ben + 6 = 15 and label 9 as Ben’s amount. Recheck with a comparison in which the longer amount is unknown.",
    "Use two contrasting snap-cube trains for 12 and 8. Align the first cubes so the difference of four is visible. Build the same gap on an open number line by moving from 8 to 12, then write 8 + 4 = 12 and 12 − 8 = 4."
  ],
  "0001.5": [
    "Number relationships can reduce the work. Crossing a multiple of ten makes it easier to track jumps. Compensation replaces an awkward number with an easier one and corrects exactly what changed. In subtraction, increasing both quantities equally preserves their difference because the two points shift together.",
    "A learner changes 63 − 29 to 63 − 30 − 1 and moves one step farther in the wrong direction.",
    "Make a jump of 30 down from 63 to 33. Since the learner took away one extra, move one back to 34. Check by adding 29 and 34. Then compare 72 − 39 with 73 − 40 and explain why the equal shift works.",
    "Use a board or strip of paper as an open number line. Solve 48 + 27 by breaking 27 into 2 and 25, then by using 50 + 27 − 2. Under each jump, write the amount added or removed. Ask learners when each strategy simplifies the work."
  ],
  "0001.6": [
    "Multiplication counts equal groups, while arrays make two factor dimensions visible. A 3-by-4 array has three rows of four, or four columns of three. The area model extends that structure to a rectangle split into parts. Division can recover the number of rows or the number in a row from the same total.",
    "A learner draws 3 rows of 4 and writes 3 + 4 = 7, or treats an array with an incomplete row as a multiplication model.",
    "Trace one full row, bundle it as a unit of four, and count three copies of that unit. Rotate the array to explain why the total is still 12. Cover the labels and have the student write two multiplication and two division facts.",
    "Make a 4-by-6 rectangle with square tiles. Split the six columns into four and two, then combine 4 × 4 and 4 × 2. Remove the tiles and have learners redraw the split with labels and explain why every square was counted once."
  ],
  "0001.7": [
    "In sharing division the number of groups is known and the size of each share is unknown. In measurement division the group size is known and the number of groups is unknown. A remainder represents what could not fill a group. The story determines whether to round up, leave extras, give a fractional share, or report only complete groups.",
    "A learner finds 25 ÷ 6 = 4 remainder 1 and answers four vans when every person needs a seat.",
    "Make four full groups of six counters and leave the remaining counter visible. Ask what happens to that person. Add a fifth empty van mat, then compare with packing only full cartons from the same 25 items.",
    "Use 25 counters and small containers. First share them among six groups, then build groups of six. Label the 4 in each solution with its unit. Try 26 feet of ribbon cut into 6-foot pieces and explain why four pieces is appropriate."
  ],
  "0001.8": [
    "Commutative means order can change. Associative means a grouping can change while order stays fixed. The distributive property links multiplication with addition or subtraction by applying a factor to every part. An identity leaves a value unchanged, such as 0 for addition and 1 for multiplication.",
    "A learner writes 6 × (10 + 2) as 60 + 2, or assumes 8 − 3 = 3 − 8 because factors can switch in multiplication.",
    "Separate a 6-by-12 array after column 10 and outline both resulting rectangles. Label their dimensions 6 by 10 and 6 by 2. For subtraction, compare directed moves or quantities in two contrasting stories.",
    "Use tiles to build 4 × 17 as 4 × (10 + 7). Draw one boundary around each part and match the two partial products to the squares. Have the learner create a different split and prove it gives 68."
  ],
  "0001.9": [
    "Work out the quantities the situation needs before performing arithmetic. Parentheses can group a repeated quantity or identify an intermediate result. Without parentheses, multiplication and division come before addition and subtraction, with equal-priority operations evaluated from left to right. Estimate using rounded quantities and compare the result with a plausible range.",
    "A learner totals 8 + 3 × 12 as 132 by proceeding left to right, although the story says 8 loose items plus three boxes of 12.",
    "Build three 12-item boxes on separate mats and show eight unboxed counters. Label the 36 as ‘boxed items’ and add the 8 loose ones. Try a story that actually means (8 + 3) × 12, then compare the two models.",
    "Use group cards and counters to model 5 packets of 18 tickets with 7 left over. Estimate near 100 using 20 tickets per packet, calculate 97, and explain why the estimate is a bit high."
  ],
  "0001.10": [
    "Separate the answer, the representation, and the reason. A correct numerical answer can hide fragile reasoning, while a wrong total can result from one slip in a sound strategy. Ask what each mark represents and what operation a student intended. An additional matched item can help separate a lasting misconception from a momentary error.",
    "A learner writes 52 − 27 = 35 after subtracting the smaller digit from the larger in each column. The teacher records an arithmetic slip without checking the pattern.",
    "Ask the learner to build 52 and show which seven ones will be removed. Keep 52 visible while trading one ten. Record the trade in the drawing and written calculation, then check 61 − 28 with a fresh explanation.",
    "Give partners two work cards for the same subtraction, one showing a valid trade with a faulty total and one showing smaller-from-larger digit subtraction. Have them point to the first unsupported step and choose a different teaching move for each."
  ],
  "0001.11": [
    "Concrete, pictorial, and abstract representations show the same relationship in different forms. Narrate the action before writing a mark: trading one ten for ten ones preserves the amount. Then connect the action to a crossed-out drawing and the new digits. Fade the blocks once the learner can picture and explain the exchange.",
    "A learner changes a 5 in the tens column to 4 without changing the ones. The marks have been copied without a corresponding trade.",
    "Set the written problem beside the place-value mat. Pair each crossed-out tens rod with exactly ten ones in the picture. Ask the learner to say what stayed the same before they remove the ones.",
    "Use blocks, quick sticks-and-dots, and a written calculation for 56 − 28. Start with 5 tens and 6 ones, trade to 4 tens and 16 ones, then remove 2 tens and 8 ones. Give 62 − 37 for a drawing-only check."
  ],
  "0001.12": [
    "Differentiation adjusts access, representation, or challenge while keeping the same mathematical goal. If the goal is reasoning about subtraction, a small quantity or open number line can reduce memory demands. An extension can ask students to generalize when compensation works. Follow-up evidence guides which support to fade.",
    "Learners with weak place-value understanding receive easier fact drills every day, so they rarely practice the goal of explaining subtraction with regrouping.",
    "Give the same trade question to everyone. Offer a place-value mat and fewer digits to a learner who needs them, and invite another to compare the exchange with counting up. Check both on a new problem for the same explanation.",
    "Use 42 − 18 with two starts: blocks for trading, and a number line for counting up. Ask every learner to label the difference. A further task compares 42 − 18 with 44 − 20 and justifies the equal difference."
  ],
  "0001.13": [
    "Problem solving begins with making sense of the story. Retell the situation, identify what must be found, and match each quantity to a unit. Discussion improves understanding when students connect different representations and justify why the methods agree. Roles should rotate so everyone builds, explains, and checks.",
    "A group posts a correct answer quickly. When asked, only one student can explain where the numbers came from.",
    "Give private planning time before discussion. Ask each learner to draw or build one part, then have a partner restate the explanation and connect it to the equation. Collect an individual exit response on a similar story.",
    "Model ‘54 books, 6 on each shelf’ with tiles, a sketch, or repeated jumps. Compare a groups model and a division equation. Ask each student to name what 9 counts and predict how one extra book would change the answer."
  ],
  "0001.14": [
    "Precision means numbers, units, and marks have the same meaning across the context and the representation. In a division story, 7 could mean boxes or objects per box. Use equal signs between equal values and include zero placeholders when they mark empty places. A precise explanation lets someone else test each step.",
    "A learner writes 27 + 6 = 33 + 4 = 37 to narrate work, creating a chain that says 33 equals 37.",
    "Read each equal sign as ‘has the same value as.’ Put 27 + 6 = 33 and 33 + 4 = 37 on separate lines, or write 27 + 6 + 4 = 33 + 4 = 37. Ask learners to explain both sides of each equality.",
    "Place number and unit cards beside a diagram of five bags with eight apples each and three loose apples. Build 5 bags × 8 apples per bag + 3 apples = 43 apples. Have learners spot and repair a missing unit on a new story."
  ],
  "0002.1": [
    "A fraction can name an equal share, a location on a number line, a quotient, or a measurement. The denominator sets the size of one unit fraction relative to the whole. The numerator counts those units, even beyond one whole. In 3 ÷ 4, each of four people receives three fourths when three equal wholes are shared.",
    "A learner calls three shaded sections 3/4 when four parts of the figure have unequal areas, or counts four tick marks and makes three intervals.",
    "Make four equal sections of one strip and mark both endpoints. Step across three equal gaps from zero. Match each step to a quarter strip, then ask how many gaps reach 1.",
    "Use same-length paper strips and a number line. Build 5/4 from five quarter strips and mark it just past 1. Compare a drawing with five areas of different sizes and ask what must be fixed before describing fourths."
  ],
  "0002.2": [
    "Equivalent fractions occupy the same point on a number line using the same whole. When every piece is divided into two, its size halves and the total piece count doubles. For comparison, use a common unit, compare both fractions with a benchmark, or reason about the distance remaining to one whole.",
    "A learner claims 3/8 is greater than 3/4 because 8 is larger than 4, applying whole-number thinking to piece size.",
    "Align strips at zero and verify that their wholes match. Place three eighths above three fourths and describe which pieces are larger. Measure the two amounts against 1/2 so the learner has a second way to decide.",
    "Overlay fourths and eighths on equal wholes. Find 3/4 and 6/8 at one endpoint, then use the halfway mark to compare 3/8 and 5/8. Ask for justification with the strips removed."
  ],
  "0002.3": [
    "Addition and subtraction combine or remove quantities expressed in the same unit. A third and a half can be renamed as sixths while keeping their lengths. Their numerators count equal units only after that renaming. Choose a common denominator that both original denominators divide evenly.",
    "A learner adds 1/2 + 1/3 and gets 2/5 by adding the two unit names along with the counts.",
    "Ask whether adding one third to a half should produce less than one half. Align sixth strips under both pieces and rename them as three sixths and two sixths. Join five sixths end to end and record the number sentence.",
    "Build 3/4 − 1/6 with strips. Identify twelfths as a unit that labels both ends, rename the amounts as 9/12 and 2/12, then remove two twelfths. Check that the result is below 3/4 and above 1/2."
  ],
  "0002.4": [
    "A fraction multiplier scales the original quantity. Taking half of three fourths gives three eighths because each fourth is halved. Fraction division asks how many groups of the divisor fit in a quantity, or how large equal shares are. Ask which meaning the problem uses before choosing a drawing or calculation.",
    "A learner insists multiplication must increase a quantity or division must decrease it, and rejects that 2 ÷ 1/3 equals 6.",
    "Lay out two whole strips and cover them with thirds. Count six copies of the divisor and say ‘six one-third units fit.’ Then use a rectangle overlap to show why 1/2 × 3/4 gives less than 3/4.",
    "Use a 4-column, 2-row grid. Shade three columns for 3/4 and one row for 1/2. Count the three overlapping eighths. Then ask how many 1/4-length units fit in 1 1/2 wholes and verify that six do."
  ],
  "0002.5": [
    "Each decimal place is one tenth the value of the place immediately to its left. Adding a trailing zero permits regrouping without changing the value, so 0.6 = 0.60. In decimal addition and subtraction, align values by units; in multiplication, use the meanings of the units. A tenth of a tenth is one hundredth.",
    "A learner calls 0.45 greater than 0.6 because 45 is greater than 6, or aligns nonmatching places from the right when adding.",
    "Rename both amounts in hundredths and compare 45 to 60 on the same 100-square grid. Label the columns ones, tenths, and hundredths before recording 0.60 + 0.45.",
    "Designate a hundred flat as one whole, a rod as one tenth, and a small cube as one hundredth. Build 0.62, exchange one rod for ten hundredths, and explain why 6 tenths and 2 hundredths equal 5 tenths and 12 hundredths."
  ],
  "0002.6": [
    "Fractions, decimals, and percents are different names for a quantity relative to a whole. Percent means per hundred, so 37% means 37/100 or 0.37. A fraction can be renamed with denominator 100 when possible or converted by dividing numerator by denominator. Benchmarks provide a quick sense check.",
    "A learner writes 0.7 as 7% because the digit 7 looks unchanged, or reads 125% as impossible.",
    "Shade seven full strips of ten on a hundred grid and count 70 cells. Then show 125% with one full grid plus 25 cells on a second identical grid. Use the same whole for both representations.",
    "Build 3/5 on a 10-by-10 grid by grouping the columns in pairs. Three fifths occupy six columns or 60 cells. Place 0.6 and 60% next to the grid and ask where 7/10 belongs relative to the same whole."
  ],
  "0002.7": [
    "A ratio compares two quantities in a stated order. A rate compares quantities with units, and a unit rate expresses the amount per one of a designated unit. In a proportional table, both entries scale by the same factor and the same per-one rate holds. A part-to-part ratio is different from a part-to-whole fraction.",
    "A learner changes a paint ratio from 2 blue to 3 yellow into 4 blue to 5 yellow by adding two to both amounts.",
    "Join physical 2-blue and 3-yellow kits. Two kits contain four blue and six yellow. Make a third kit and place 2:3, 4:6, and 6:9 in a table. Ask what stays fixed for each one yellow unit.",
    "Use two colors of cubes to build 3 measures of concentrate per 5 measures of water. Draw aligned intervals on a double number line and find water for 9 measures of concentrate. Ask why concentrate is 3/8 of the mixture."
  ],
  "0002.8": [
    "In a scale or unit price problem, label the units and identify the ratio that stays constant. In a discount problem, the original price is ordinarily the 100% reference. The amount saved and the amount paid are complementary parts of that price. A proportional drawing can show why the same percent has different dollar values on different totals.",
    "A learner subtracts 20 dollars from every price labeled 20% off, or selects a package by sticker price without considering size.",
    "On a tape split into five equal parts, mark one part as 20% and four as the sale price. Give originals of $50 and $80 and compare the savings. For package prices, write dollars per ounce for each before comparing.",
    "Use a 100% bar and price cards for a $60 item discounted 25%. Split the bar into four equal $15 parts. Mark $15 saved and $45 paid; ask learners to identify the effect of a larger original price at the same discount."
  ],
  "0002.9": [
    "In a multistep rational problem the reference quantity can change from step to step. A percent decrease followed by a tax uses the discounted value as the base for tax when the context states that rule. Keep unrounded intermediate values in the calculation when possible and round money at the stated precision.",
    "A learner subtracts 20 percentage points from a $50 price and adds 10 points for tax, assuming the combined change must be a 10% reduction.",
    "Draw one bar for $50 and a new bar for the resulting $40. Ten percent of the second bar is $4, yielding $44. Compare with a same-base calculation that would have produced $45 and ask why the two answers differ.",
    "Use separate bar strips labeled ‘original’ and ‘discounted.’ Estimate a final price for $80 with 25% off and then 5% tax on the sale price. Compute $60 + $3 = $63 and explain why $80 remains the wrong tax base."
  ],
  "0002.10": [
    "Select the model based on the relationship you need to see. An area model shows equal shares within a whole. A number line keeps distance, order, and values beyond one visible. A ratio table supports repeated scaling, and a double number line makes paired quantities and their zero points explicit.",
    "A student compares 1/3 of a large rectangle and 1/2 of a small one using shaded area alone and concludes that 1/3 is the greater number.",
    "Overlay equal-length whole strips to compare the numbers. Then deliberately change the whole and discuss a different question: which shaded physical amount is larger under these new conditions?",
    "Give a choice of fraction strips, a blank number line, and a two-column table. Ask learners to represent 7/4, compare 4 items for $6 with 6 for $8, and explain which representation made each question easier."
  ],
  "0002.11": [
    "Read the student’s representation for the unit, the whole, and the operation. A student might know how to divide a whole into fair shares but still use an invalid comparison when the whole changes. A second problem that changes just one feature can show which part of the reasoning is sound.",
    "A learner correctly shades 4/5 of one strip and 3/4 of another but compares different-length wholes by the visible amount of shading.",
    "First acknowledge correct partitioning. Provide strips of the same length, then compare the distances from 1 using fifths and fourths. Ask the learner to explain the need for a common whole before another comparison.",
    "Sort three work samples for 2/3 + 1/6: a mismatched-whole sketch, a correctly partitioned model with an addition slip, and a complete solution. Ask learners to attach the exact feedback each writer needs."
  ],
  "0002.12": [
    "The physical model should clarify the mistaken relationship. When learners add denominators, use equal-size pieces to show common units. When a decimal comparison is wrong, place value grids show how to rename units. After the model, ask learners to sketch and express the same reasoning with symbols.",
    "A learner can stack fraction strips accurately when coached but writes 2/3 + 1/6 = 3/9 on paper.",
    "Have the learner trace the strip ends, draw sixth-size sections inside the thirds, and write 2/3 = 4/6 under the drawing. Remove the strips one at a time and ask for an independent model of 1/2 + 1/4.",
    "Build 0.8 and 0.75 with a base-ten mat whose flat is one whole. Draw eight tenths as 80 hundredths, compare to 75 hundredths, and then write 0.8 > 0.75 without drawing. Ask for a new comparison to test transfer."
  ],
  "0002.13": [
    "Keep the target idea constant and vary the route into it. To compare magnitudes, offer equal-size strips, a number line, or a spoken explanation frame. Challenge a learner to justify a shortcut with a counterexample. A common exit task shows whether supports developed transferable reasoning.",
    "A learner who hesitates with fraction symbols copies a partner’s cross products without knowing what the two fractions represent.",
    "Limit the start to two same-whole strips and the half benchmark, then remove the strips and ask the learner to place both fractions. Give a fluent learner fractions near 1 and ask for an efficient justification from the missing portions.",
    "Compare 3/8 and 5/12 with aligned paper strips or a number line. Ask every student for a same-unit explanation using 9/24 and 10/24, then invite a second method or a check with a diagram."
  ],
  "0002.14": [
    "A useful comparison of strategies begins by naming the quantities and the unit rate being compared. Invite learners to explain why a method works, critique the assumptions in a model, and respect a different representation. Individual explanations show whether students understand the common structure beyond their assigned group role.",
    "A group compares two mixtures by the number of cups of concentrate alone, although the amount of water is also different.",
    "Ask pairs to create equivalent quantities for an equal amount of water. Then have another pair compute the same rates per cup of water. All students should name the numerator and denominator units independently.",
    "Build 2 cups of concentrate to 3 water and 3 to 5 with color-coded cubes. Scale to 15 water for each. Compare 10 to 9 concentrate, then have partners explain why 2/3 exceeds 3/5 without pointing to the original counts."
  ],
  "0002.15": [
    "Be explicit about the reference whole, ratio order, and units. The percent change divides the amount of change by the original amount. A unit rate needs both compared quantities, such as miles per gallon. Equal signs connect equal numbers measured with compatible units.",
    "A learner says a rise from 40 to 50 is a 20% increase because 10 is 20% of 50, although the comparison asks for change from 40.",
    "Label the original bar 40 and 100%. Place the extra 10 against that bar and count one fourth of the starting total. Explain that 10/50 addresses a different question and test a decrease from 50 to 40.",
    "Use a bar with four ten-blocks for 40 and attach one ten-block. Write ‘10 ÷ 40 = 25% of the starting amount.’ Then reverse the comparison and explain why a move down from 50 has a different percent."
  ]
};

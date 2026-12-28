"use strict";

// Original instruction and questions mapped to every numbered workbook entry.
const nes114Rows = [
  [
    "0001.1",
    9,
    "Counting Principles",
    [
      "I.A.1",
      "I.A.3"
    ],
    "One-to-one means one spoken number per object. Stable order means the count words follow the same sequence. Cardinality means the last word gives the total. Ordinality tells position, such as fourth. Hierarchical inclusion means a collection of seven contains collections of six, five and so on. Moving the objects changes their spacing but leaves the total fixed.",
    "Place six counters in a row. Touch each once while saying one through six. Point at the fourth counter to show ordinal position, then sweep a hand over all six to show the cardinal number. Cover one to show five within six.",
    "If a child skips counters, ask them to move each counted piece to a separate mat. If the count is accurate but the total is uncertain, ask them to label the whole set with the final numeral.",
    [
      "Nora says the count words correctly and touches each button once. Asked how many, she does not know until she recounts. Which understanding should the teacher check next?",
      "Whether the final count word names the complete set",
      "Whether she remembers the order of the count words",
      "Whether she can pair a word with each button",
      "Whether she can name the button in third position",
      "Her sequence and pairing were accurate. The follow-up tests cardinality, the link from the final spoken number to the whole collection."
    ],
    "3–4",
    "Understand one-to-one correspondence, stable number sequence, cardinality, ordinality, and hierarchical inclusion in counting.",
    [
      "Lay out nine counters and cover the last two. Ask a partner what “seventh” means and how many counters are still part of the whole. How do the answers use different counting ideas?",
      "“Seventh” marks a position. Nine is the cardinal total because covering counters does not remove them. Seeing seven uncovered and two covered also shows how the smaller sets are included in the whole."
    ]
  ],
  [
    "0001.2",
    10,
    "Diagnose Counting From Student Work",
    [
      "I.A.1",
      "I.A.3"
    ],
    "Use three observations before choosing an activity. Listen for the count sequence, watch the alignment of words and touches, and ask for a total without recounting. Then rearrange the same set. This separates a counting procedure from understanding that the number of objects stays the same after rearrangement.",
    "Lena says one, two, four, five while moving one counter per word. Her movements suggest one-to-one matching. The skipped three points to the sequence. Practice the count sequence with a short row, then check a new set without prompting.",
    "When children double count a scattered array, offer a counted and uncounted mat. When they lose track of totals after spreading the pieces, first verify they realize no object was added or removed.",
    [
      "A child can say one through ten aloud, but counts an eight-counter pile as nine after touching one counter twice. Which activity directly addresses the evidence?",
      "Move each counter to a second mat after saying its number",
      "Practice reciting the numbers from one through ten",
      "Place a numeral next to the last counter only",
      "Spread the counters farther apart and count faster",
      "Moving counted items separates them from items still to count and supports one spoken label per object."
    ],
    "3–4",
    "Assess counting principles from student work and select instructional activities that develop the missing principle.",
    [
      "A child recites the number sequence through ten, counts seven counters correctly, then says there are ten after the counters are spread apart. What evidence would you collect before choosing a counting activity?",
      "Ask whether anything was added and have the child match the same objects before and after the rearrangement. The accurate initial count suggests the sequence and matching may be sound. The change after spreading points to investigating conservation of number."
    ]
  ],
  [
    "0001.3",
    11,
    "Base-Ten Units and Regrouping",
    [
      "I.A.1",
      "I.A.2",
      "I.A.3",
      "I.A.4"
    ],
    "A digit names how many units of its place are present. A unit one place to the left is ten times as large. A cube can represent one, a rod ten and a flat one hundred. Regrouping exchanges equal quantities at different scales. A zero records that a place has none in the standard representation.",
    "Build 264 with two flats, six rods and four cubes. Exchange one flat for ten rods. One flat, sixteen rods and four cubes still equal 264. Write both decompositions and read each aloud.",
    "If a student treats a rod as one unit in a total made of ones, ask how many cubes line up with it. Mark the relationship on a place-value chart before writing the numerals.",
    [
      "Which materials show 245 with exactly one hundred flat?",
      "1 flat, 14 ten-rods, 5 unit cubes",
      "1 flat, 4 ten-rods, 5 unit cubes",
      "1 flat, 24 ten-rods, 5 unit cubes",
      "1 flat, 15 ten-rods, 4 unit cubes",
      "Trading one of the two flats for ten rods changes 2 hundreds and 4 tens into 1 hundred and 14 tens."
    ],
    "3–4",
    "Interpret quantity, place value, units, and regrouping in base ten with blocks, drawings, expanded form, and oral descriptions.",
    [
      "Build 415 with exactly three hundred flats and fewer than ten loose ones. How many tens rods and ones do you need? What equation checks the representation?",
      "Use eleven rods and five ones with three flats. The equation 300 + 110 + 5 = 415 shows one hundred was traded for ten tens."
    ]
  ],
  [
    "0001.4",
    12,
    "Addition and Subtraction Structures",
    [
      "I.B.2",
      "I.B.3",
      "I.B.12"
    ],
    "Joining and separating describe change over time. Part-whole situations describe pieces of one total. Comparison uses two quantities and their difference. Any quantity can be unknown. Use a number line for change or distance, a bar for parts and whole, and aligned bars for comparing two quantities.",
    "Sam has 12 cards and gives away 5. Sam's remaining 7 comes from 12 − 5. Mira has 12 cards and Kai has 5. Their difference of 7 also comes from 12 − 5. In the second case nobody loses cards.",
    "If a student treats “more” as an instruction to add, have them label who has more and align the bars. Ask where the question mark belongs before selecting an operation.",
    [
      "Which story uses subtraction to find a difference between two existing quantities?",
      "June has 17 shells and Mei has 11. How many more does June have?",
      "June has 17 shells and gives away 11. How many are left?",
      "June finds 17 shells and then 11 more. How many did she find?",
      "June puts 17 shells into two bags. One bag has 11. How many are in the other?",
      "The quantities belong to two people and neither changes. The unknown is the difference between the two quantities."
    ],
    "3–4",
    "Analyze addition/subtraction relationships and representations using number lines, part-whole models, and comparison problems.",
    [
      "A child has 14 stamps and needs 22 to fill a card. Model the unknown with a number line and describe one other story that uses 22 − 14 with a different structure.",
      "The line starts at 14 and moves 8 units to reach 22, giving the missing addend. A separate comparison story could ask how many more stamps a student with 22 has than a student with 14."
    ]
  ],
  [
    "0001.5",
    13,
    "Flexible Addition and Subtraction",
    [
      "I.B.3",
      "I.B.5",
      "I.E.2"
    ],
    "Decompose numbers by place or around useful anchors. Counting on is helpful with a small addend or a close difference. Compensation uses an easier nearby number then corrects the adjustment. Standard regrouping records trades between places. Choose the strategy that reduces mental load for the specific numbers.",
    "For 398 + 257, raise 398 to 400. Calculate 400 + 257 = 657, then remove the extra 2 to get 655. For 502 − 498, count up from 498 to 500 and then to 502 to get 4.",
    "If a child compensates the wrong way, draw original and adjusted quantities. Ask how the adjustment changed the intermediate total and what restores the original.",
    [
      "For 596 + 278, a learner finds 600 + 278 = 878. What should happen next?",
      "Subtract 4 from 878",
      "Add 4 to 878",
      "Subtract 6 from 878",
      "Leave 878 unchanged",
      "The learner added four extra units to the first addend and must remove them. The exact answer is 874."
    ],
    "3–4",
    "Use and compare whole-number addition/subtraction strategies: decomposition, anchor numbers, counting on, compensation, and regrouping.",
    [
      "Solve 601 − 587 by two strategies. Which takes fewer steps mentally, and why?",
      "Count up 3 to 590, 10 to 600 and 1 to 601, giving 14. Or use 601 − 600 + 13 = 14 by compensating for raising 587 to 600. Counting or compensation avoids multiple written exchanges here."
    ]
  ],
  [
    "0001.6",
    14,
    "Multiplication, Arrays, and Fact Families",
    [
      "I.B.2",
      "I.B.5",
      "I.B.14"
    ],
    "Multiplication counts equal groups or the unit squares in a rectangular area. Rows and columns show two factors. Rotating the array swaps factors without changing the total. Division uses that same structure to recover the missing factor. Fluency includes finding a known fact and explaining its relationship to another.",
    "A 6-by-8 array has 48 tiles. Break the eight columns into five and three. The pieces have 30 and 18 tiles. The same rectangle supports 8 × 6 = 48 and 48 ÷ 6 = 8.",
    "If a learner adds the factors, compare the perimeter side labels with the interior units. Count equal rows, then cover one row and ask how the total changed.",
    [
      "A class uses a 7-by-9 array. Which split helps find the product using a nearby fact?",
      "7 × 10 minus one row of 7",
      "7 × 10 minus one row of 9",
      "7 × 10 minus both side lengths",
      "7 × 10 minus the difference of 3",
      "Replacing nine groups of seven with ten adds one extra group of seven. Subtract it to get 63."
    ],
    "3–4",
    "Analyze whole-number multiplication and division through equal groups, arrays, area models, fact families, and fluency.",
    [
      "Sketch an 8-by-7 array. Use a break-apart method to find its total and write two related division facts.",
      "Split the seven columns into five and two, giving 40 + 16 = 56. The related facts are 56 ÷ 8 = 7 and 56 ÷ 7 = 8."
    ]
  ],
  [
    "0001.7",
    15,
    "Division Meanings and Remainders",
    [
      "I.B.2",
      "I.B.4",
      "I.B.12"
    ],
    "Partitive division gives the number of groups and asks how much belongs in each. Measurement division gives the group size and asks how many groups can be formed. The same quotient can mean very different things. A remainder may be left over, require another group, or be shared as a fraction.",
    "For 26 ÷ 4, four teams can get six whole supplies each with two left over. With four seats in each car, six full cars leave two riders. Seven cars are needed when every rider must travel.",
    "Ask learners to write a unit after the dividend, divisor and quotient. Have them act out one sharing and one grouping case with the same numbers.",
    [
      "There are 29 students and each van seats 6. What is the least number of vans needed?",
      "5 vans because 4 vans seat only 24",
      "4 vans because the quotient is 4",
      "4 vans and 5 extra students travel without seats",
      "6 vans because 6 is the divisor",
      "The division gives four full groups with five students left. A fifth van is necessary."
    ],
    "3–4",
    "Distinguish sharing (partitive) and measurement (quotitive) division; interpret remainders in context.",
    [
      "Write one sharing and one grouping story for 38 ÷ 5. Explain what the quotient and remainder mean in each.",
      "Five groups receive seven whole items each, with three items remaining. Alternatively, 38 items fill seven bags of five, with three items left. The quotient names items per group in the first and groups in the second."
    ]
  ],
  [
    "0001.8",
    16,
    "Properties of Whole-Number Operations",
    [
      "I.B.5",
      "I.B.11",
      "I.B.21"
    ],
    "Commutativity changes order and associativity changes grouping. Both work for addition and multiplication. Distribution splits one factor across a sum or difference. Zero is the additive identity and one is the multiplicative identity. Subtraction and division depend on order, so test proposed properties with examples and counterexamples.",
    "Use 7 × 19 = 7 × (20 − 1) = 140 − 7 = 133. Every piece of the second factor is multiplied by seven. Compare 9 − 4 and 4 − 9 to see why changing order does not generally preserve subtraction.",
    "If a learner says every multiplication rewrite uses commutativity, ask what changed about the original expression. Rotate an array for commutativity and cut a rectangle for distribution.",
    [
      "Which equality shows associativity of addition?",
      "(8 + 5) + 2 = 8 + (5 + 2)",
      "8 + 5 = 5 + 8",
      "8 + 0 = 8",
      "8 × (5 + 2) = 8 × 5 + 8 × 2",
      "The order of terms remains the same and only the grouping changes."
    ],
    "3–4",
    "Apply associative, commutative, distributive, and identity properties and relationships among operations.",
    [
      "A learner changes 14 × 9 into 9 × (10 + 4) and then into 90 + 36. Name the two properties supporting the moves.",
      "Switching the factors uses commutativity. Multiplying 9 by both 10 and 4 and adding the products uses distribution."
    ]
  ],
  [
    "0001.9",
    17,
    "Multistep Whole-Number Reasoning",
    [
      "I.B.1",
      "I.B.10",
      "I.E.2",
      "I.E.3"
    ],
    "Identify the quantities and units, then choose an operation for each step. Grouping marks come first, multiplication and division have equal priority, then addition and subtraction have equal priority. Within a priority level read left to right. Estimate separately so a reasonable-looking calculation can still be checked.",
    "A school buys 21 packs of 48 stickers and already has 97. The expression 48 × 21 + 97 gives 1,105 stickers. The estimate 50 × 20 + 100 = 1,100 closely checks it.",
    "When a learner computes strictly left to right across different priorities, ask which quantities must form complete groups first. Connect each subexpression to a labeled drawing.",
    [
      "A club buys 18 packs of 31 pencils and donates 46 pencils from that purchase. Which estimate best checks the number kept?",
      "20 × 30 − 50 ≈ 550",
      "20 × (30 − 50) ≈ −400",
      "20 + 30 − 50 ≈ 0",
      "20 × 30 + 50 ≈ 650",
      "Estimate the purchase product, then subtract the donation. The exact count is near 550."
    ],
    "3–4",
    "Solve multi-operation whole-number problems using appropriate order of operations and estimation; check reasonableness.",
    [
      "A bakery packs 22 rolls per tray on 17 trays. It keeps 37 rolls for the counter. Write a calculation and an estimate for the number sent out.",
      "17 × 22 − 37 = 337 rolls. An estimate of 17 × 20 − 40 = 300 is a rough check, and 20 × 20 − 40 = 360 provides a second nearby estimate. In both, multiplication gives the starting total."
    ]
  ],
  [
    "0001.10",
    18,
    "Interpret Whole-Number Student Reasoning",
    [
      "I.B.3",
      "I.B.5",
      "I.E.1"
    ],
    "Read the representation and the explanation together. A correct result alone cannot establish understanding, and an incorrect result may contain a valid intermediate step. Identify the first unsupported move, decide what it suggests, and ask a follow-up that differentiates a slip from a misconception.",
    "A learner gets 302 − 178 = 276 by taking the smaller digit from the larger in each column. The written rule treats places as unrelated. Regroup 302 as 2 hundreds, 9 tens and 12 ones, then remove 178 to get 124.",
    "Ask the learner whether 178 + 276 gives 302. Then have them model an exchange across an empty tens place and explain why the value remains unchanged.",
    [
      "A student computes 401 − 186 and writes 385. Which observed move would best support a diagnosis of subtracting smaller digits from larger digits?",
      "They explain that each column may be reversed whenever the lower digit is larger",
      "They place the numbers in aligned columns before subtracting",
      "They estimate an answer a little above 200 before starting",
      "They use addition to check the final difference",
      "The stated column reversal reveals the erroneous rule. Placement and estimation may be sound even when the computation is wrong."
    ],
    "3–4",
    "Analyze work samples, drawings, and student explanations for correct, partial, or incorrect mathematical reasoning.",
    [
      "A learner claims 500 − 267 = 367. They correctly estimate the answer should be near 230. What can you infer, and what follow-up would distinguish a slip from an incorrect rule?",
      "Their estimate shows useful magnitude reasoning. Ask them to explain the place-by-place subtraction and check with addition. Then ask them to show 500 as 4 hundreds, 9 tens and 10 ones. The result should be 233, and the exchange explanation reveals whether the difficulty is conceptual."
    ]
  ],
  [
    "0001.11",
    19,
    "Reteach Regrouping Across Models",
    [
      "I.A.2",
      "I.B.5",
      "I.B.12"
    ],
    "Use a concrete model to reveal the relationship, draw the same move, and represent it with equations or the written algorithm. Name what each unit represents so a learner can transfer the model. Move toward abstract work when the learner can explain the exchange independently.",
    "For 403 − 187, trade one hundred for ten tens, then trade one ten for ten ones. The board now shows 3 hundreds, 9 tens and 13 ones. Remove 1 hundred, 8 tens and 7 ones to leave 216.",
    "If the class can imitate the exchange but cannot generalize, use a fresh problem with a zero in another place. Ask students to label and justify their drawings before solving.",
    [
      "Which task best checks that a learner understands the exchange in 305 − 178?",
      "Draw a new regrouping and label why the value of 305 is unchanged",
      "Repeat the same worked subtraction with the teacher’s blocks",
      "Say the written algorithm rule from memory",
      "Circle the digits the teacher has already crossed out",
      "A novel diagram with a value explanation tests the concept instead of imitation."
    ],
    "3–4",
    "Address counting and operations misconceptions with developmentally appropriate concrete, pictorial, and abstract instruction.",
    [
      "Using blocks or a sketch, show how to subtract 168 from 402. Name each trade and explain what stays the same.",
      "Exchange a hundred for ten tens, then one ten for ten ones. Now 402 is 3 hundreds, 9 tens and 12 ones. Remove 1 hundred, 6 tens and 8 ones, leaving 234. The exchanges preserve the starting quantity."
    ]
  ],
  [
    "0001.12",
    20,
    "Differentiate Whole-Number Instruction",
    [
      "I.B.2",
      "I.B.5",
      "I.E.2"
    ],
    "Hold the same mathematical goal while varying access. A place-value board or manipulatives can reveal structure. An open number line can serve learners ready for mental reasoning. An extension can ask for a generalization or another strategy without changing the goal.",
    "For 199 + 176, one group represents the quantities and trades units. Another computes 200 + 176 − 1. A third explains when adding one then subtracting one makes sense. Everyone explains preservation of the total.",
    "Use the learner’s explanation to choose support. Remove a scaffold when it is no longer necessary and keep the next independent check focused on the shared goal.",
    [
      "Which design differentiates access to comparing strategies for 299 + 186?",
      "Offer blocks or an open number line, then ask everyone to justify an exact method",
      "Give some learners unrelated single-digit facts with no explanation",
      "Require everyone to copy the same method at the same speed",
      "Allow early finishers to skip explaining their approach",
      "The representations vary while the mathematical target and evidence of learning remain common."
    ],
    "3–4",
    "Differentiate and target whole-number instruction while promoting multiple flexible solution strategies.",
    [
      "Design two versions of the same task for 398 + 127, one for a learner using blocks and one for a learner who already uses mental math. What evidence will you collect from both?",
      "One version uses flats, rods and cubes with a record of trades. The other adds 400 and compensates by subtracting 2. Both should reach 525 and explain why the changes preserve the original sum."
    ]
  ],
  [
    "0001.13",
    21,
    "Whole-Number Problem Solving and Discussion",
    [
      "I.B.1",
      "I.B.2",
      "I.E.1"
    ],
    "A productive math discussion connects a context, representation, reasoning and answer. Give independent think time, select contrasting methods on purpose, and have peers explain why the methods agree or differ. A group answer gives weak evidence unless each learner can describe a step.",
    "A supply room has 7 boxes of 18 markers and gives away 32. Compare 7 × (20 − 2) − 32 with repeated sums or an array. Label 126 as the starting total and 94 as the amount left.",
    "When students talk only about speed, redirect with “Which step in the drawing matches subtracting 14 in the equation?” Ask them to defend an inference using the same quantities.",
    [
      "Two groups give different numerical results for a classroom supply problem. What is the best next discussion move?",
      "Label each intermediate quantity and compare where their representations first diverge",
      "Vote on the answer that more groups selected",
      "Accept the group that completed the work fastest",
      "Have each group repeat its final total without sharing a model",
      "Connecting each step to a quantity helps the class locate the error and understand the valid reasoning."
    ],
    "3–4",
    "Promote collaborative problem solving, mathematical discourse, and comprehension of real-world whole-number situations.",
    [
      "Two groups solve 6 boxes of 24 crayons minus a donation of 18. One uses an array and the other uses repeated addition. Plan a discussion move that connects their work and checks each learner’s reasoning.",
      "Ask where each of the six 24s appears, where 144 is represented, and why 18 is subtracted once. Have every learner label and explain an intermediate quantity, then check the shared result of 126 crayons."
    ]
  ],
  [
    "0001.14",
    22,
    "Precision With Whole Numbers",
    [
      "I.A.3",
      "I.B.2",
      "I.E.1"
    ],
    "Precision means naming quantities, their units, any assumptions, and the operation that connects them. A digit and its value are distinct. A quotient might count groups or items per group. Use exact equalities for exact work and an approximation sign for estimates.",
    "For 36 crayons shared among 4 tables, write 36 crayons ÷ 4 tables = 9 crayons per table. Check that 4 tables × 9 crayons per table gives all 36 crayons. The units clarify the type of division.",
    "Ask a learner who says “nine crayons” whether this is a classroom total or an amount for each table. Match language to a drawing and the quotient label.",
    [
      "Which label completes 45 students ÷ 5 teams = 9 in an equal-sharing problem?",
      "9 students per team",
      "9 teams per student",
      "9 teams in all",
      "9 students in all",
      "The divisor counts teams. The quotient is the number of students assigned to one team."
    ],
    "3–4",
    "Develop precision in whole-number vocabulary, reasoning, computations, units, and models.",
    [
      "Write a precise answer for 72 folders distributed equally among eight groups. Check it using multiplication and identify the units at each step.",
      "The quotient is 9 folders per group. Multiplying 8 groups by 9 folders per group gives 72 folders. Nine alone does not distinguish folders per group from groups."
    ]
  ],
  [
    "0002.1",
    24,
    "Fraction Meanings and Models",
    [
      "I.B.7",
      "I.B.8",
      "I.B.9",
      "I.B.12"
    ],
    "A fraction a/b can name a part of a whole, a point on a number line, an amount obtained by sharing a among b groups, or a measure built from a copies of 1/b. The denominator establishes the unit. Equal-sized wholes are essential when comparing shaded parts as physical quantities.",
    "On a strip one meter long, divide the length into four equal pieces. Three pieces make 3/4 meter. On a number line, start at zero and take three jumps of 1/4 to locate 3/4. Sharing three identical bars among four people also gives 3/4 bar each.",
    "If a child counts tick marks instead of spaces, have them move a counter across one interval at a time. Label the whole stretch from 0 to 1.",
    [
      "Which expression gives each person’s amount when 5 equal-size sandwiches are shared equally among 8 people?",
      "5/8 sandwich per person",
      "8/5 sandwiches per person",
      "3/8 sandwich per person",
      "1/8 sandwich per person",
      "The sandwiches are the dividend and people the divisor. Dividing each sandwich into eight parts gives each person five eighths of a sandwich."
    ],
    "4–6",
    "Interpret fractions as part-whole relationships, numbers, quotients, and measures; use fraction strips, area models, and number lines.",
    [
      "Explain three meanings of 5/6 using a strip, a number line, and a sharing situation. Where does the unit fraction appear in each?",
      "Shade five of six equal parts of a strip. On a line, advance five intervals each 1/6 of the distance from 0 to 1. Divide five identical bars among six people to give each five sixths. All three depend on identifying the whole unit."
    ]
  ],
  [
    "0002.2",
    25,
    "Equivalent Fractions and Benchmarks",
    [
      "I.B.7",
      "I.B.8",
      "I.B.18"
    ],
    "Equivalent fractions name the same point on a number line. Splitting each unit fraction into k pieces multiplies both counts by k without changing the covered length. Benchmark values such as 0, 1/2 and 1 can resolve many comparisons before computation.",
    "Split each fourth in half. The same three fourths then occupy six eighths. Compare 5/8 with 3/7 using 1/2: 5/8 exceeds 1/2 while 3/7 falls short.",
    "When a student compares only denominators, show two equal wholes and mark how many pieces are selected. Ask whether the two quantities are both above or below a benchmark.",
    [
      "Which pair names the same location on a number line?",
      "4/6 and 6/9",
      "4/6 and 5/7",
      "4/6 and 4/9",
      "4/6 and 8/9",
      "Both 4/6 and 6/9 simplify to 2/3. The numerator and denominator must scale together."
    ],
    "4–6",
    "Recognize equivalent fractions, benchmark fractions, ordering, and representations of fractional quantities.",
    [
      "Compare 4/9 and 5/8 using a benchmark first, then explain how a common denominator would confirm your comparison.",
      "4/9 is below one half and 5/8 is above one half. With denominator 72, they are 32/72 and 45/72, confirming the order."
    ]
  ],
  [
    "0002.3",
    26,
    "Add and Subtract With Common Fraction Units",
    [
      "I.B.7",
      "I.B.18",
      "I.B.19"
    ],
    "You can combine counts only when their units match. Rewrite fractions using a common denominator, then combine numerators and preserve the common unit. A least common denominator is efficient but any common denominator works. Check against benchmarks before simplifying.",
    "To find 1/3 + 1/4, split each third into four twelfths and each fourth into three twelfths. Combine 4/12 and 3/12 to get 7/12. The answer must be greater than either addend.",
    "If a learner adds both denominators, overlay equal-size strips. Ask whether a third and a fourth can be counted as copies of one unit without repartitioning.",
    [
      "Which computation uses the correct unit for 3/4 − 1/6?",
      "9/12 − 2/12 = 7/12",
      "9/12 − 1/12 = 8/12",
      "3/10 − 1/10 = 2/10",
      "3/4 − 1/6 = 2/2",
      "The common denominator 12 converts 3/4 to 9/12 and 1/6 to 2/12. The difference is seven twelfths."
    ],
    "4–6",
    "Reason flexibly about fraction addition and subtraction using common units, models, and computation.",
    [
      "A cook uses 5/6 cup of milk and then removes 1/4 cup from the bowl. Find what remains and explain your common unit.",
      "Use twelfths. 5/6 becomes 10/12 and 1/4 becomes 3/12, leaving 7/12 cup. The cup remains the whole and each counted part has the same volume."
    ]
  ],
  [
    "0002.4",
    27,
    "Multiply and Divide Fractions",
    [
      "I.B.6",
      "I.B.12",
      "I.B.14",
      "I.B.19"
    ],
    "Multiplication by a fraction scales a quantity. In an area model, overlap shows a fraction of a fraction. Division asks how many divisor-sized parts fit or how much each group receives. Multiplying by the reciprocal expresses the factor required to turn the divisor into one unit.",
    "To find 3/4 ÷ 1/8, rename 3/4 as 6/8. Six segments of length 1/8 fit. For 2/3 × 3/4, shade 2 of 3 rows and 3 of 4 columns. Six of twelve cells overlap, giving 1/2.",
    "When a student expects multiplication to always increase a quantity, compare scaling by 1/2, 1 and 2 on the same strip.",
    [
      "How many 1/6-length pieces are contained in a 2/3-length strip?",
      "4 pieces",
      "2 pieces",
      "3 pieces",
      "6 pieces",
      "Two thirds equals four sixths. Four copies of the divisor fit in the available length."
    ],
    "4–6",
    "Reason about fraction multiplication and division using scaling, area models, sharing, and measurement interpretations.",
    [
      "A student claims that 3/5 ÷ 1/10 is smaller than 3/5 because division makes numbers smaller. Use a strip explanation and compare with 3/5 × 1/10.",
      "Three fifths covers six tenths, so six divisor-sized pieces fit. Multiplying by one tenth instead gives three fiftieths. Dividing by a small unit counts how many such units fit."
    ]
  ],
  [
    "0002.5",
    28,
    "Decimal Place Value and Operations",
    [
      "I.A.3",
      "I.A.7",
      "I.B.20"
    ],
    "The first place after the decimal is tenths, then hundredths, then thousandths. Appending a zero to a terminating decimal leaves its value intact. For addition and subtraction, line up matching place units. In multiplication, combine units: a tenth times a tenth is a hundredth.",
    "To compare 0.45 with 0.5, rename 0.5 as 0.50. Forty-five hundredths is less than fifty hundredths. In 0.6 × 0.4, 6 by 4 overlapping cells in a hundred grid represent 24 hundredths.",
    "If a learner aligns digits by their rightmost positions, rename all numbers in the same unit first and align them on a place-value chart.",
    [
      "Which expression correctly shows 1.4 − 0.36 in hundredths?",
      "140 hundredths − 36 hundredths",
      "14 hundredths − 36 hundredths",
      "140 hundredths − 360 hundredths",
      "14 tenths − 36 tenths",
      "One and four tenths is 140 hundredths. Subtracting 36 hundredths leaves 104 hundredths or 1.04."
    ],
    "4–6",
    "Interpret decimal place value and representations in the base-ten system; solve decimal arithmetic problems.",
    [
      "Compare 0.305 and 0.35, then find their difference. Tell a learner why aligning the final digits is misleading.",
      "Write 0.35 as 0.350. The numbers are 305 and 350 thousandths, differing by 45 thousandths, or 0.045. Align like units rather than final written digits."
    ]
  ],
  [
    "0002.6",
    29,
    "Fractions, Decimals, and Percents",
    [
      "I.B.16",
      "I.C.2",
      "I.B.18"
    ],
    "A fraction can be divided to obtain a decimal. Percent means per hundred, so 0.37 is 37%. A hundred grid or a number line can show all three names. Compare numbers after converting to common units, or place them relative to benchmarks.",
    "Convert 5/8 to 0.625. Compare 0.620, 0.625 and 0.640. The order is 0.62, 5/8, 64%. Each comparison refers to the same-sized whole.",
    "When learners think 0.07 is 70%, count seven hundredths on a grid. Compare the position with 0.70 so the distinction is visible.",
    [
      "Which quantity is greatest?",
      "3/8",
      "0.37",
      "36%",
      "0.365",
      "Three eighths equals 0.375, which exceeds 0.370, 0.360 and 0.365."
    ],
    "4–6",
    "Compare and convert fractions, decimals, and percentages using benchmarks and equivalence.",
    [
      "Order 7/20, 0.348 and 35.2% from least to greatest. State which common representation you chose.",
      "Use decimal thousandths. 0.348 < 0.350 < 0.352, so 0.348 < 7/20 < 35.2%."
    ]
  ],
  [
    "0002.7",
    30,
    "Ratios, Unit Rates, and Proportions",
    [
      "I.C.1",
      "I.C.3",
      "I.C.4",
      "I.C.5"
    ],
    "A ratio compares ordered amounts. A unit rate specifies the quantity per one unit, so track units and direction. Equivalent ratios multiply both quantities by the same positive factor. A proportional relationship has a constant unit rate and its graph passes through the origin.",
    "A recipe uses 3 cups for 2 batches. One batch needs 1.5 cups. On a double number line, 2 batches align with 3 cups and 8 with 12. Both quantities scale by four.",
    "If a learner adds the same number to both quantities, ask for the amount for one batch in both ratios. Compare the unit rates before accepting equivalence.",
    [
      "A mixture uses 4 cups of water for 3 cups of concentrate. Which batch has the same ratio?",
      "12 cups water and 9 cups concentrate",
      "12 cups water and 11 cups concentrate",
      "8 cups water and 3 cups concentrate",
      "9 cups water and 12 cups concentrate",
      "Multiplying both components by three preserves the ordered ratio."
    ],
    "4–6",
    "Understand ratio meanings, unit rates, equivalent ratios, and proportional relationships using tables and double number lines.",
    [
      "For every 5 tiles of one color, a design uses 3 of a second color. Build a table for one design, four designs and two-thirds of a design. What stays constant?",
      "The paired counts are (5, 3), (20, 12) and (10/3, 2) in a mathematical scaling model. The second-to-first rate is 3/5 throughout. For actual whole tiles, a fractional tile requires a model or a design adjustment."
    ]
  ],
  [
    "0002.8",
    31,
    "Scale, Discounts, and Unit Prices",
    [
      "I.C.1",
      "I.C.3",
      "I.C.4",
      "I.C.6"
    ],
    "Start by identifying the quantity the percent describes. A discount of p% leaves the factor 1 − p/100. For rate comparisons use the same unit and divide in the same direction. To scale, match corresponding quantities before multiplying.",
    "A 12-ounce package at $3.60 costs $0.30 per ounce. A 20-ounce package at $5.40 costs $0.27 per ounce. The larger package costs more overall and has the lower unit price.",
    "When a learner selects the smallest sticker price as the better value, ask for the cost of one common unit and the total amount they actually need.",
    [
      "A $45 jacket is marked 20% off. How much does the customer pay before tax?",
      "$36",
      "$9",
      "$25",
      "$54",
      "The customer pays 80% of $45, which is $36. The $9 is the discount."
    ],
    "4–6",
    "Solve proportional and percentage problems, including scaling, discounts, and rate comparisons.",
    [
      "A 16-ounce bag costs $5.60 and a 24-ounce bag costs $7.92. Decide which is the better price per ounce and whether that answers which bag costs less overall.",
      "The prices per ounce are $0.35 and $0.33. The larger bag has the lower unit price, and the smaller bag has the lower total price."
    ]
  ],
  [
    "0002.9",
    32,
    "Multistep Rational-Number Problems",
    [
      "I.B.1",
      "I.C.4",
      "I.E.1",
      "I.E.3"
    ],
    "Translate the situation into an ordered sequence of quantities. Group identical amounts before discounting, keep exact intermediate values, and round at the point the context requests. Estimate with benchmark prices and percentages to check magnitude.",
    "Three items at $4.85 cost $14.55. A 20% discount leaves 0.8 × $14.55 = $11.64. With about $15 before the discount, paying about $12 is reasonable.",
    "If a learner subtracts 20 cents or adds 20% to undo a 20% discount, ask “20% of which amount?” Write the base beside each percent.",
    [
      "Four items cost $6.25 each and the purchase is discounted 12%. What is the final price before tax?",
      "$22.00",
      "$3.00",
      "$24.88",
      "$28.00",
      "The original total is $25. The discount is $3, leaving $22."
    ],
    "4–6",
    "Solve multi-operation problems involving fractions, decimals, percentages, ratios, and proportions; estimate and check reasonableness.",
    [
      "Two sets priced $8.50 each are on sale for 15% off. Shipping costs $2 and is excluded from the discount. Find and estimate the total.",
      "The item total is $17. Multiply by 0.85 to get $14.45, then add $2 for $16.45. A rough check is $17 minus about $2.50 plus $2, or about $16.50."
    ]
  ],
  [
    "0002.10",
    33,
    "Choose a Rational-Number Representation",
    [
      "I.B.9",
      "I.B.12",
      "I.B.14",
      "I.C.5"
    ],
    "Match the model to the question. Strips align equal wholes, number lines show magnitude or signed direction, area grids reveal overlap and hundredths, and ratio tables and double number lines pair two quantities. Check whether the model keeps the relevant unit constant and what information it hides.",
    "For recipes, a table can pair 2, 4 and 6 batches with 3, 6 and 9 cups. A double number line also highlights the common scale factor. A single shaded square is useful for one part-whole fraction and does not directly display the paired units.",
    "If learners compare shaded areas using different whole sizes, use equal-sized strips and tie endpoints to a common reference.",
    [
      "What would best display matching amounts of flour and water for several equivalent recipes?",
      "A two-row ratio table with labeled units",
      "A single shaded whole showing flour only",
      "An unlabeled hundred grid",
      "A tally of the different recipe names",
      "A ratio table keeps both quantities visible at corresponding scale factors."
    ],
    "4–6",
    "Evaluate features, advantages, and limitations of representations and solution strategies for rational quantities.",
    [
      "Choose a representation to show how 4 cups of juice for 10 servings scales to 25 servings. Why does your model fit better than a shaded fraction circle?",
      "A ratio table or double number line pairs servings with cups. At 25 servings the amount is 10 cups. A shaded circle represents part of one whole and would need extra structure to show two co-varying quantities."
    ]
  ],
  [
    "0002.11",
    34,
    "Diagnose Rational-Number Reasoning",
    [
      "I.B.8",
      "I.B.18",
      "I.B.19",
      "I.A.7"
    ],
    "Look for the rule behind a response. Treating numerator and denominator as independent whole numbers can lead to adding across both or reversing unit-fraction size. Decimal-length errors can come from ignoring place units. Check interpretations using a new model and a new task.",
    "A child says 1/8 > 1/6 because 8 > 6. Divide two equal-sized strips into eighths and sixths. One of eight parts is smaller than one of six. Ask the child to explain how the denominator changes piece size.",
    "Change the numbers to 1/10 and 1/5 after modeling. If the learner can explain why fifths are larger, the new evidence supports conceptual change.",
    [
      "A learner says 0.307 is larger than 0.41 because 307 is larger than 41. What should the teacher examine first?",
      "Whether the learner compares equivalent place units",
      "Whether the learner can read negative signs",
      "Whether the learner knows total area formulas",
      "Whether the learner can name a fraction’s numerator",
      "The response suggests a whole-number comparison. Renaming 0.41 as 0.410 makes the common thousandths visible."
    ],
    "4–6",
    "Analyze student work and mathematical explanations to evaluate correct, partially correct, or incorrect understanding of rational quantities.",
    [
      "A learner adds 3/8 and 1/4 and gets 4/12. Describe the likely rule, a test of the diagnosis, and a corrected result.",
      "The learner may have added the tops and bottoms separately. Ask what eighths and fourths represent on equal strips. Rewrite 1/4 as 2/8, so the sum is 5/8, and check that the result exceeds each addend."
    ]
  ],
  [
    "0002.12",
    35,
    "Reteach Rational Quantities From Concrete to Abstract",
    [
      "I.B.7",
      "I.B.18",
      "I.B.19",
      "I.C.2"
    ],
    "Begin with a model that matches the specific misconception. Make the unit visible, connect the model to a drawing, and record the same move symbolically. Then offer a slightly different independent case.",
    "For 1/2 + 1/3, align equal strips. Divide both into sixths and label the two quantities 3/6 and 2/6. Combine them into 5/6. The denominator describes the unit used after the exchange.",
    "Have students predict whether the sum should exceed one half. If their answer is 2/5, the benchmark exposes the problem before the teacher gives the procedure.",
    [
      "A learner adds 2/5 and 1/2 by writing 3/7. Which follow-up best checks conceptual understanding after using fraction strips?",
      "Use a different sum and explain why the two addends must be rewritten in equal-sized units",
      "Copy the solved example and underline the denominators",
      "Repeat the incorrect rule with smaller numbers",
      "State the name of the numerator with no calculation",
      "Transfer to a new sum plus a unit explanation measures understanding beyond copying."
    ],
    "4–6",
    "Select concrete-to-abstract instruction for misconceptions involving fractions, decimals, percentages, ratios, or proportions.",
    [
      "Show an instructional sequence for 2/3 − 1/4 with manipulatives, a drawing, and symbols. What feature should stay visible across all three?",
      "Align equal wholes and repartition into twelfths. Draw eight twelfths and remove three. Record 8/12 − 3/12 = 5/12. Every representation counts equal-size pieces of the same whole."
    ]
  ],
  [
    "0002.13",
    36,
    "Differentiate Rational-Number Instruction",
    [
      "I.C.1",
      "I.C.4",
      "I.C.5"
    ],
    "Support early multiplicative reasoning with repeated equal groups, then connect those groups to a scale factor or unit rate. Give advanced learners fractional scale factors or a nonproportional contrast. Both groups should justify which comparison stays constant.",
    "A blend uses 2 cups of juice for 3 cups of water. Learners can build three batches with colored counters or use the factor 3 to obtain 6 and 9. For a challenge, find the ingredients for one half batch.",
    "If repeated addition is correct, connect it explicitly to multiplication rather than stopping the method. Ask students to choose between repeated groups and unit rates for a fractional number of batches.",
    [
      "Which extension preserves the goal of reasoning about proportional recipes for a student ready for greater challenge?",
      "Ask for a half batch and a justification that the ratio stays constant",
      "Assign a longer list of unrelated fraction computations",
      "Provide the final amounts and ask the student to copy them",
      "Replace the recipe with a geometry vocabulary worksheet",
      "The fractional scale factor increases the reasoning demand while preserving the proportionality goal."
    ],
    "4–6",
    "Use differentiation and targeted instruction to promote flexible reasoning with rational quantities.",
    [
      "A recipe uses 6 cups for 8 servings. Give a common goal and one scaffold or extension for learners at different levels.",
      "Everyone explains the invariant rate of 3/4 cup per serving. A scaffold groups equivalent serving amounts on a table. An extension asks for 18 servings, giving 13.5 cups, and requests a justification using either a unit rate or a fractional scale factor."
    ]
  ],
  [
    "0002.14",
    37,
    "Discuss and Compare Rational Strategies",
    [
      "I.C.1",
      "I.C.3",
      "I.C.4"
    ],
    "Have students identify quantities and units, represent a relationship, and compare why strategies work. Publicly connect a multiplicative scale factor to a unit-rate calculation. For group work, give each person time to explain one move before the group presents a conclusion.",
    "For 3 cups of fruit across 4 servings, 12 servings can be found by multiplying 3 cups by three or by finding 3/4 cup per serving and multiplying by twelve. Match each operation to its role.",
    "If a group only announces the answer, ask them to point to where one serving and where twelve servings appear in each representation.",
    [
      "Two teams use different valid methods to scale a recipe. Which discussion prompt best connects their reasoning?",
      "Where does each method show the same amount per serving?",
      "Which group finished its work first?",
      "Which solution has the fewest written symbols?",
      "Which group prefers its own approach?",
      "The unit rate is invariant across correct proportional methods and ties both explanations to the context."
    ],
    "4–6",
    "Promote collaboration, mathematical discussion, and real-world problem comprehension involving rational quantities.",
    [
      "One team scales 5 cups for 8 servings up to 24 by multiplying by three. Another uses 5/8 cup per serving. Explain why the two methods agree.",
      "The first uses three whole groups of eight servings. The second multiplies 5/8 cup per serving by 24 servings, giving 15 cups. Both maintain 5/8 cup per serving."
    ]
  ],
  [
    "0002.15",
    38,
    "Precision With Fractions, Rates, and Percent",
    [
      "I.C.1",
      "I.C.2",
      "I.C.6",
      "I.E.1"
    ],
    "Name the whole, the ordered ratio units, and the percent base. For relative change, divide the difference by the original amount. A percentage-point change subtracts two percent values directly. Use an approximation symbol for rounded quantities.",
    "Attendance rose from 20 to 25. The difference is 5 learners. Relative to the original 20, that is 5/20 = 25% growth. If an attendance rate rises from 20% to 25%, the change is five percentage points.",
    "Ask which quantity serves as the denominator in a claim about growth. Compare what changes when the starting amount is different.",
    [
      "A club grew from 40 to 50 members. Which statement is precise?",
      "Membership increased by 25% relative to the original 40",
      "Membership increased by 20% relative to the original 40",
      "Membership increased by 10 percentage points",
      "Membership increased by 125% relative to the original 40",
      "The increase is 10 members. Its relative size is 10 divided by 40, or 25%."
    ],
    "4–6",
    "Promote precision in mathematical vocabulary, units, computation, models, and explanations involving rational quantities.",
    [
      "A school participation rate rises from 32% to 40%. Report the difference in percentage points and the relative increase.",
      "The increase is eight percentage points. Relative to 32%, it is 8/32 = 25%. The two figures answer different questions."
    ]
  ],
  [
    "0003.1",
    41,
    "Integers and Rational Numbers on a Line",
    [
      "I.B.13",
      "I.B.15",
      "I.B.17"
    ],
    "A rational number is a quotient of integers with a nonzero denominator. Use the number line to separate position, distance and signed change. Adding a negative moves left. Subtracting a number adds its opposite. For multiplication or division, opposite signs give a negative result and like signs give a positive result.",
    "Start at −3. Subtracting −5 means adding 5, so move five units right to 2. The distance between −3 and 2 is five units regardless of travel direction.",
    "If a student treats −8 as greater than −3 because 8 is larger than 3, plot both. Left-right position answers the order question and distance from zero answers the absolute-value question.",
    [
      "A temperature of −4 °C rises by 7 °C, then falls by 2 °C. Where does it end?",
      "1 °C",
      "−1 °C",
      "3 °C",
      "−13 °C",
      "The signed calculation is −4 + 7 − 2 = 1."
    ],
    "6–7",
    "Perform operations with integers and rational numbers and interpret signs and magnitude on number lines.",
    [
      "A hiker is 3 meters below a marker and another is 2 meters above. Write the difference from the higher position to the lower, and give the distance between them.",
      "The directed change from +2 to −3 is −3 − 2 = −5 meters. The distance is 5 meters. Direction appears in change and is omitted from distance."
    ]
  ],
  [
    "0003.2",
    42,
    "Exponent Rules and Scientific Notation",
    [
      "I.A.5",
      "II.A.10"
    ],
    "For a common nonzero base, multiply powers by adding exponents and divide by subtracting them. Raising a power to another power multiplies exponents. Negative powers of ten represent reciprocals. Scientific notation uses a factor at least 1 and less than 10 multiplied by a power of ten.",
    "Write 0.00045 as 4.5 × 10⁻⁴ because dividing 4.5 by 10 four times gives 0.00045. For comparison, 3 × 10⁻³ exceeds 9 × 10⁻⁴, since 0.003 exceeds 0.0009.",
    "If a learner multiplies exponents in a product, expand each power into its repeated factors before combining.",
    [
      "What is the scientific notation for 0.00072?",
      "7.2 × 10⁻⁴",
      "7.2 × 10⁻³",
      "7.2 × 10⁴",
      "72 × 10⁻³",
      "Moving from 7.2 to 0.00072 divides by 10 four times. The leading factor is between 1 and 10."
    ],
    "6–7",
    "Apply exponent rules and scientific notation, including powers of ten and comparisons of quantities.",
    [
      "Simplify (10⁵ ÷ 10²)². Write 0.000085 in scientific notation and compare its size with 7 × 10⁻⁵.",
      "The quotient is 10³ and squaring gives 10⁶. The decimal is 8.5 × 10⁻⁵, which exceeds 7 × 10⁻⁵ because the powers match and 8.5 exceeds 7."
    ]
  ],
  [
    "0003.3",
    43,
    "Factors, Primes, GCF, and LCM",
    [
      "I.D.1",
      "I.D.2",
      "I.D.3"
    ],
    "A factor or divisor divides a whole number evenly. A multiple is a product with a whole-number factor. A prime has exactly two positive divisors. For the greatest common factor use the smallest shared prime exponents. For the least common multiple use the largest exponent of each present prime.",
    "12 = 2² × 3 and 18 = 2 × 3². Their GCF is 2 × 3 = 6, useful for largest equal shares. Their LCM is 2² × 3² = 36, useful for the first time two repeating schedules align.",
    "Ask whether a result must divide both inputs or be divisible by both. Test the proposed value against both conditions.",
    [
      "Signals repeat every 8 and 12 seconds from a common start. When do they next coincide?",
      "24 seconds",
      "4 seconds",
      "16 seconds",
      "96 seconds",
      "The first common positive multiple is 24. Four divides both intervals but is not itself a multiple of either interval."
    ],
    "6–7",
    "Identify factors, divisors, multiples, composite numbers, prime numbers, greatest common factors, and least common multiples.",
    [
      "Two lights flash every 15 and 18 seconds. Find when they next flash together and the largest interval that divides both original periods evenly.",
      "15 = 3 × 5 and 18 = 2 × 3², so the least common multiple is 90 seconds. Their greatest common factor is 3 seconds."
    ]
  ],
  [
    "0003.4",
    44,
    "Patterns, Variables, and Expressions",
    [
      "II.A.5",
      "II.A.6",
      "II.C.1",
      "II.C.2"
    ],
    "A repeating pattern cycles through a unit. A growing pattern changes by a rule. Identify the starting arrangement and what is added at each stage. A recursive rule gives the next term from the previous term. An explicit expression gives the output for any stage number.",
    "Tile figures have 5, 8 and 11 tiles at stages 1, 2 and 3. Each new stage adds three. Use 5 + 3(n − 1), or 3n + 2, then verify the rule at more than one stage.",
    "When a student writes 3n because the difference is 3, use stage 1 to notice two fixed tiles. Keep fixed and growing pieces visually distinct.",
    [
      "A design has 7, 11, 15 tiles at stages 1, 2, 3. Which rule matches?",
      "4n + 3",
      "4n",
      "7n + 4",
      "3n + 4",
      "There are four more tiles each stage. At stage one, 4 × 1 must be supplemented by three fixed tiles."
    ],
    "6–7",
    "Recognize and extend numerical, geometric, and data patterns; represent quantitative relationships with variables and expressions.",
    [
      "Shapes contain 8, 13 and 18 tiles at stages 1, 2 and 3. Write both a recursive and an explicit rule, then test a new stage.",
      "Start at 8 and add 5 per stage for the recursive rule. The explicit rule 5n + 3 yields 23 at stage 4. The three fixed tiles account for the intercept."
    ]
  ],
  [
    "0003.5",
    45,
    "Equations, Inequalities, and Solutions",
    [
      "II.A.1",
      "II.B.1",
      "II.B.2",
      "II.B.3"
    ],
    "An expression names a value, an equation asserts equality, and an inequality compares values or defines a range. An inequality can have many solutions. Change its direction only when multiplying or dividing by a negative. Test a proposed solution and apply any context restrictions.",
    "A room costs $12 plus $4 per guest and a group has at most $36. Write 12 + 4g ≤ 36, giving g ≤ 6. Real guest counts must also be nonnegative whole numbers.",
    "If a learner stops at a decimal number of people, ask which whole values actually satisfy the original constraint.",
    [
      "Admission costs $6 plus $3 per ride. A visitor can spend at most $21. Which condition describes the allowable ride counts r?",
      "Whole numbers from 0 through 5",
      "Whole numbers from 0 through 7",
      "Whole numbers strictly less than 5",
      "Whole numbers of 5 or greater",
      "Subtract the admission fee and divide by three. The limit is inclusive because spending exactly $21 is allowed."
    ],
    "6–7",
    "Use equations and inequalities to represent relationships and interpret solutions.",
    [
      "A book fair ticket costs $5 and each activity costs $2. You have $16. Write and solve an inequality and explain what “at most” permits.",
      "Use 5 + 2a ≤ 16. Then a ≤ 5.5, so the permissible whole counts are 0 through 5. Equality with the budget is allowed but there is no half activity."
    ]
  ],
  [
    "0003.6",
    46,
    "Model Situations With Patterns",
    [
      "II.B.6",
      "II.C.2",
      "II.C.3",
      "II.C.4"
    ],
    "Set the time origin, determine the starting value, and compare changes over equal input steps. A constant additive change gives a linear model. A constant multiplier gives an exponential pattern. State what the model assumes before extrapolating.",
    "A student starts with $12 and saves $5 each week. At week 0 the total is $12. After w weeks it is 12 + 5w. At week 6 it is $42 if the contribution stays constant.",
    "If a learner writes 5w, identify the missing starting amount by evaluating at time zero.",
    [
      "A tank begins with 18 liters and gains 4 liters each minute. How much is in it after six minutes?",
      "42 liters",
      "24 liters",
      "40 liters",
      "66 liters",
      "The increase is 6 × 4 = 24 liters, added to the initial 18 liters."
    ],
    "6–7",
    "Model real-world situations with patterns and make predictions based on an identified rule.",
    [
      "Two patterns start at 3. One adds 3 every step and the other triples each step. List the first four values and explain which model fits a constant monthly contribution.",
      "The additive pattern is 3, 6, 9, 12. The multiplying pattern is 3, 9, 27, 81. A fixed contribution adds the same amount each month, so the first model fits."
    ]
  ],
  [
    "0003.7",
    47,
    "Functions and Their Representations",
    [
      "II.A.8",
      "II.B.4",
      "II.C.3"
    ],
    "A function gives exactly one output to each allowed input. More than one input can share an output. In a table check repeated inputs, on a mapping diagram check arrows leaving inputs, and on a graph use the vertical-line test. Constant change for equal input steps signals a linear pattern.",
    "The ordered pairs (1, 5), (2, 5) and (3, 9) form a function because each input has one output. Adding (2, 7) breaks that property. For y = 2x + 3, every additional x-unit adds 2 to y.",
    "When a student rejects a function because an output repeats, cover the output column and track arrows from each input instead.",
    [
      "Which set of ordered pairs fails to define a function?",
      "(1, 3), (1, 4), (2, 5)",
      "(1, 3), (2, 3), (3, 3)",
      "(1, 3), (2, 4), (3, 5)",
      "(1, 3), (2, 5), (3, 4)",
      "Input 1 has two different outputs. Repeated outputs on their own are allowed."
    ],
    "6–7",
    "Recognize types and properties of functions, including input/output relationships, linear and nonlinear patterns, and function representations.",
    [
      "A table has pairs (2, 5), (3, 6), (4, 5), and (3, 7). Explain what a graph and a table each reveal about whether it is a function.",
      "Input 3 has two distinct outputs. On a graph, the vertical line x = 3 crosses two plotted points. The repeated output 5 is allowed."
    ]
  ],
  [
    "0003.8",
    48,
    "Solve and Check Algebraic Models",
    [
      "II.A.7",
      "II.B.1",
      "II.B.4",
      "II.B.6"
    ],
    "Choose a variable and name its unit. Separate fixed and changing costs, then translate into an equation. Undo operations in reverse order, preserving equality on each side. Substitute into the original model and check the units and context.",
    "A rental costs $9 plus $4 per hour. A total of $33 gives 9 + 4h = 33. Subtract 9, then divide by 4 to get 6 hours. Check 9 + 4 × 6 = 33.",
    "If a child divides the whole total by the hourly rate, identify the fixed fee in a bar diagram. Ask which amount actually represents rental hours.",
    [
      "A trip starts with a $7 fee and costs $2 per mile. The trip costs $23. How many miles were traveled?",
      "8 miles",
      "11.5 miles",
      "15 miles",
      "16 miles",
      "Subtract $7 to isolate the mileage charge. Divide $16 by $2 per mile."
    ],
    "6–7",
    "Solve equations and real-world problems using patterns, algebra, and functions; check solutions in context.",
    [
      "A printing service charges $11 plus $0.25 per page. A customer pays $24.50. Set up an equation and verify the number of pages by substitution.",
      "11 + 0.25p = 24.50. The page charge is $13.50, giving 54 pages. Check 11 + 0.25 × 54 = 24.50."
    ]
  ],
  [
    "0003.9",
    49,
    "Translate Verbal and Symbolic Statements",
    [
      "II.A.1",
      "II.A.5",
      "II.A.6"
    ],
    "Translate relationships rather than following word order. “Three less than x” subtracts 3 from x, and “three minus x” starts with 3. Parentheses show an operation on a whole expression. Look for equality or a comparison when deciding whether a statement is an equation or an inequality.",
    "“Twice the sum of k and five” is 2(k + 5). “Five more than twice k” is 2k + 5. Set k = 1 to check that the phrases give 12 and 7.",
    "Ask a learner to plug in a small value and read aloud the sequence of steps. This catches reversed subtraction or lost grouping.",
    [
      "Which expression means “four less than three times n”?",
      "3n − 4",
      "4 − 3n",
      "3(n − 4)",
      "4n − 3",
      "First multiply n by three, then reduce that result by four."
    ],
    "6–7",
    "Translate among verbal descriptions, mathematical language, symbols, expressions, equations, and functions.",
    [
      "Write “three times the difference between x and two” and “the difference between three times x and two.” Show that they differ when x = 4.",
      "The expressions are 3(x − 2) and 3x − 2. At x = 4 they give 6 and 10. The placement of the subtraction changes the grouping."
    ]
  ],
  [
    "0003.10",
    50,
    "Represent Algebra With Models",
    [
      "II.A.8",
      "II.B.1",
      "II.B.4",
      "II.C.3"
    ],
    "Use a balance model to make equal operations on both sides visible. Tiles represent known units and unknown units. Use a table to connect changing values and a graph to show rate and intercept. Name which relationship the model preserves and where the analogy has limits.",
    "For 2x + 3 = 11, remove three unit tiles from both pans. Divide the remaining two x-tiles and eight units into two equal groups to show x = 4. Substitute 4 to check.",
    "If a learner moves a tile across and changes its sign without explanation, physically remove the same unit from both sides. Then connect that action to symbolic subtraction.",
    [
      "Which balance-model move is valid first for 3x + 2 = 14?",
      "Remove two unit tiles from both sides",
      "Remove two unit tiles only from the right side",
      "Divide the x-tiles by three without changing any units",
      "Add two tiles to the left side only",
      "Making the same subtraction on both sides preserves equality and leaves 3x = 12."
    ],
    "6–7",
    "Use and interpret diagrams, models, charts, manipulatives, and other tools to represent algebraic and functional relationships.",
    [
      "Draw a balance for 3x + 5 = 20. Describe each action on both sides, then show how x can be checked without a drawing.",
      "Remove five units from each side to get 3x = 15. Split each side into three equal groups, giving x = 5. Substitution checks that 3 × 5 + 5 = 20."
    ]
  ],
  [
    "0004.1",
    52,
    "Lines, Angles, and Inclusive Shape Classes",
    [
      "III.A.1",
      "III.A.2",
      "III.A.4"
    ],
    "A line extends both ways, a ray extends one way from an endpoint, and a segment has two endpoints. Parallel lines in a plane never meet. Perpendicular lines meet at 90°. Acute angles are smaller than 90°, right angles are 90°, obtuse angles are between 90° and 180°, and straight angles are 180°. Shape categories can overlap.",
    "A square has four right angles, satisfying the rectangle definition, and four equal sides, satisfying the rhombus definition. Rotating it changes its orientation and preserves side lengths and angles.",
    "Rotate or redraw a purported non-example. Ask the learner to mark defining properties instead of relying on a familiar appearance.",
    [
      "What classification fits a quadrilateral with four equal sides and four right angles?",
      "It is both a rhombus and a rectangle",
      "It is a rhombus only because rectangles have unequal sides",
      "It is a rectangle only because rhombi have no right angles",
      "It is neither because squares form a separate category",
      "The same shape meets both sets of defining properties. A square is a special case of each."
    ],
    "7",
    "Recognize lines, segments, rays, parallel and perpendicular lines, and angle types; classify two-dimensional figures by properties.",
    [
      "Draw an 85° angle and a 95° angle using the same ray lengths. Label them and explain whether turning the diagram changes the classification.",
      "85° is acute because it lies between 0° and 90°. 95° is obtuse because it lies between 90° and 180°. Moving or rotating the whole model preserves the angle opening."
    ]
  ],
  [
    "0004.2",
    53,
    "Solids, Faces, Edges, Vertices, and Nets",
    [
      "III.B.1",
      "III.B.2",
      "III.B.4"
    ],
    "A face is a flat boundary surface. An edge is where faces meet and a vertex is a corner in a polyhedron. A net is an arrangement of faces that can fold to enclose the solid without overlap. Counting faces is necessary but does not prove an arrangement folds.",
    "A cube has six square faces, twelve edges and eight vertices. For a common cube net, lay out four squares in a row and attach one above and one below an inner square. Fold the row as a band and close its ends with the attached faces.",
    "If a student assumes every six-square arrangement works, trace the intended positions of opposite faces and check for overlap by folding a paper copy.",
    [
      "Which observation proves that a six-square arrangement cannot fold into a cube?",
      "Two squares land on the same cube face when folded",
      "The arrangement looks asymmetrical on the page",
      "The arrangement has a longer row than column",
      "One of its squares is printed upside down",
      "A valid net covers each of the six cube faces once. Overlap means a face is missing."
    ],
    "7",
    "Recognize three-dimensional shapes and identify faces, edges, vertices, and nets.",
    [
      "A student draws six squares in one straight line for a cube net. Describe the folding problem and show how you would test a modified design.",
      "The line can wrap only as a band. It does not close both ends without repeated face positions. Try four in a row with two others on opposite sides of an interior square and track the six face positions as you fold."
    ]
  ],
  [
    "0004.3",
    54,
    "Symmetry, Congruence, and Similarity",
    [
      "III.A.4",
      "III.A.5",
      "III.B.5"
    ],
    "Reflection symmetry means folding or reflecting across a line maps the figure onto itself. Congruent figures match in shape and size under rigid motions. Similar figures have equal corresponding angles and one constant factor relating corresponding lengths. Congruence is similarity with scale factor one.",
    "Triangles with sides 3, 4, 5 and 6, 8, 10 are similar with factor two. A translated copy of the smaller triangle is congruent. A fold line in an isosceles triangle through its apex and base midpoint demonstrates line symmetry.",
    "If learners compare only one side, label all corresponding sides and compute every ratio. Use tracing paper to test rigid matches.",
    [
      "Triangles have side lengths 4, 5, 6 and 8, 10, 12. What is true?",
      "They are similar with scale factor 2",
      "They are congruent because each has three sides",
      "They are similar with scale factor 4",
      "They cannot be similar because side lengths differ",
      "Every side of the second triangle is twice its corresponding side in the first."
    ],
    "7",
    "Distinguish symmetry, congruence, and similarity of geometric figures.",
    [
      "Compare a 3-by-5 rectangle, a 6-by-10 rectangle, and a rotated 5-by-3 rectangle. Identify all congruent or similar relationships.",
      "All three are similar because the side ratios agree and angles are right. The 3-by-5 and rotated 5-by-3 rectangles are congruent. The 6-by-10 rectangle is larger by a factor of two."
    ]
  ],
  [
    "0004.4",
    55,
    "Perimeter, Area, Volume, and Units",
    [
      "III.B.3",
      "III.B.4",
      "III.A.3"
    ],
    "Perimeter measures boundary length, area measures coverage in square units, and volume measures space in cubic units. For composite shapes decompose into non-overlapping pieces or subtract a missing piece. Include only exposed boundary edges when finding perimeter.",
    "For a 6 m by 4 m garden, the fence around all edges is 20 m and its planting area is 24 m². A rectangular bed 0.5 m deep would hold 12 m³. The calculations answer different questions.",
    "When a student multiplies sides for a fence, have them draw a path along the boundary and mark each segment. Use tiles to show what area would count.",
    [
      "An 8 m by 5 m patio has a 2 m by 2 m corner removed. What is the remaining area?",
      "36 m²",
      "40 m²",
      "32 m²",
      "26 m²",
      "The original area is 40 m². Remove the 4 m² square to leave 36 m²."
    ],
    "7",
    "Solve perimeter, area, and volume problems with appropriate formulas, units, and reasoning about composite shapes.",
    [
      "A 9 m by 5 m yard includes a 3 m by 2 m corner where grass will not be planted. Find grass coverage and the length of fence around the full outer rectangle.",
      "Coverage is 45 − 6 = 39 m². The outer rectangle perimeter is 2 × (9 + 5) = 28 m. The grass exclusion does not change the specified outer fence path."
    ]
  ],
  [
    "0004.5",
    56,
    "Transformations, Scale, and Coordinates",
    [
      "III.A.5",
      "III.B.5",
      "III.C.1",
      "III.C.2"
    ],
    "A translation slides, a reflection flips across a line, and a rotation turns about a center. These preserve distances and angles. A dilation of factor k scales linear measurements by k and areas by k². For a dilation about the origin multiply each coordinate by k.",
    "Move (2, −1) three units right and two up to (5, 1). Reflect the original point across the y-axis to (−2, −1). Dilate the original point by 2 about the origin to (4, −2).",
    "If a learner multiplies area by the same factor as length, make a scaled rectangle with grid squares and count the cells.",
    [
      "A rectangle of area 12 cm² is dilated by a factor of 3. What is its area afterward?",
      "108 cm²",
      "36 cm²",
      "24 cm²",
      "144 cm²",
      "Both dimensions triple, so the area is multiplied by nine."
    ],
    "7",
    "Apply translations, reflections, rotations, dilations, scale, and coordinate-plane reasoning.",
    [
      "Start with point (−2, 3). Reflect it across the x-axis, then dilate the resulting point by 2 about the origin. What changes under each move?",
      "Reflection produces (−2, −3) and preserves lengths. Dilation gives (−4, −6) and doubles lengths relative to the origin."
    ]
  ],
  [
    "0004.6",
    57,
    "Choose Measurement Tools and Units",
    [
      "III.D.1",
      "III.D.2",
      "III.D.3"
    ],
    "Choose a tool and unit for the attribute being measured and the needed precision. Length uses a ruler or tape, mass a scale or balance, capacity a graduated container, time a clock or timer, and temperature a thermometer. Read between marks only as the instrument permits.",
    "For 18 mL of water use a small graduated cylinder, set it level, and read the bottom of the water meniscus near eye height. For a tabletop length use a meterstick or tape and record the unit.",
    "If a ruler starts at a nonzero mark, subtract the starting reading from the ending reading. The difference is the measured length.",
    [
      "A pencil starts at 2.1 cm and ends at 12.8 cm on a ruler. What is its length?",
      "10.7 cm",
      "12.8 cm",
      "14.9 cm",
      "10.0 cm",
      "Length is the difference between endpoint readings, 12.8 − 2.1."
    ],
    "7",
    "Select appropriate measurement units, tools, and techniques for length, mass, capacity, time, and temperature.",
    [
      "Choose a tool and practical units for the time a cart rolls down a short ramp, the length of the ramp, and the mass of a small block.",
      "Use a timer in seconds, a meterstick or tape in centimeters or meters, and a scale in grams. Choose instrument precision appropriate to the intended comparison."
    ]
  ],
  [
    "0004.7",
    58,
    "Center and Variability",
    [
      "III.E.2",
      "III.E.3",
      "III.E.4",
      "III.E.7"
    ],
    "Mean is the total divided by count, median is the middle after sorting, mode is most frequent, and range is maximum minus minimum. Standard deviation describes spread around the mean and uses the data’s units. It is zero if every value is equal. Large extremes can affect the mean and spread more than the median.",
    "For 2, 3, 3, 4, 8, the mean is 4, median and mode are 3, and range is 6. Replace 8 with 18 and the mean rises to 6 and range to 16, while median and mode stay 3.",
    "If a student calculates median before sorting, reorder a shuffled list of data cards. Then test whether the middle position changes when an extreme grows.",
    [
      "Which pair of lists has the same mean but different standard deviations?",
      "4, 4, 4 and 1, 4, 7",
      "1, 2, 3 and 2, 3, 4",
      "2, 4, 6 and 3, 5, 7",
      "1, 3, 5 and 5, 3, 1",
      "Both lists center at 4, but the first has zero spread and the second varies around 4."
    ],
    "7",
    "Interpret mean, median, mode, range, and standard deviation as measures of center and variability.",
    [
      "Compare lists 4, 5, 6, 7, 8 and 4, 5, 6, 7, 18. Identify which measures change and which one gives the same description of the middle.",
      "The median stays 6. The mean rises from 6 to 8 and the range increases from 4 to 14. Standard deviation increases. Neither list has a mode."
    ]
  ],
  [
    "0004.8",
    59,
    "Convert Units Within and Across Systems",
    [
      "III.D.4",
      "III.D.5",
      "III.D.6"
    ],
    "A conversion factor is a ratio of equal measures, so multiplying by it preserves the quantity. Put the old unit in the denominator to cancel it. For squared or cubed units, convert each dimension. Use a supplied equivalence when switching systems and mark approximate conversions honestly.",
    "3.5 m × 100 cm per m = 350 cm. With 1 in = 2.54 cm, 5 in = 12.7 cm. For 2.5 h multiply by 60 min per h to get 150 min.",
    "If a learner divides when converting meters to centimeters, sketch one meter as a hundred smaller units and compare the expected size of the numerical count.",
    [
      "Using 1 foot = 12 inches, how many inches are in 3.5 feet?",
      "42 inches",
      "36 inches",
      "15.5 inches",
      "0.292 inch",
      "Multiply 3.5 ft by 12 in per ft. Feet cancel and leave inches."
    ],
    "7",
    "Convert measurements within metric and customary systems and between systems using given or known conversion relationships.",
    [
      "A container holds 1.75 liters. Convert this to milliliters and explain why the new count is larger even though the amount is fixed.",
      "1.75 L × 1,000 mL/L = 1,750 mL. It takes more smaller units to represent the same amount."
    ]
  ],
  [
    "0004.9",
    60,
    "Multistep Geometry and Data Problems",
    [
      "III.A.3",
      "III.B.3",
      "III.C.3",
      "III.D.1"
    ],
    "Read what the quantity represents, convert to a common unit, then calculate. Applying a length scale to both dimensions scales area by its square. Round upward if whole packages must cover a requirement. A statistical summary should use the actual measurements named in the question.",
    "A model drawing measures 6 cm by 4 cm with 1 cm representing 2 m. The room is 12 m by 8 m and covers 96 m². If each package covers 10 m², buy 10 packages.",
    "If a student finds the drawing area then doubles it once, draw a scaled side in both directions. Cases with squared measurements need a squared scale factor.",
    [
      "On a drawing 5 cm by 3 cm, each centimeter represents 4 m. What is the real rectangular area?",
      "240 m²",
      "60 m²",
      "64 m²",
      "15 m²",
      "The dimensions are 20 m and 12 m. Multiply to obtain 240 square meters."
    ],
    "7",
    "Solve real-world multistep problems using geometry, measurement, scale, and statistical reasoning.",
    [
      "A drawing shows a room as 4 cm by 7 cm, using 1 cm for 1.5 m. Tiles cover 4 m² per pack. Find the minimum pack count.",
      "The room is 6 m by 10.5 m with an area of 63 m². Dividing by four gives 15.75 packs. Buy 16 whole packs."
    ]
  ],
  [
    "0004.10",
    61,
    "Translate Geometry and Data Relationships",
    [
      "II.A.5",
      "II.A.6",
      "III.B.3",
      "III.E.2"
    ],
    "Name the unknown and its units before writing an expression. A rectangle with length l and width w has area lw square units and perimeter 2l + 2w linear units. A mean value times the number of observations gives the total. Check dimensional consistency.",
    "A garden is 3 m longer than it is wide. With width w meters, its area is w(w + 3) m². Its fence length is 2w + 2(w + 3) m. The same input quantities support different expressions.",
    "Ask learners to label each term on a sketch. If the formula has squared units but the question asks for fence length, reconsider the structure.",
    [
      "A rectangle is twice as long as it is wide. Which expression gives area when width is w?",
      "2w²",
      "6w",
      "2w + 2",
      "w² + 2",
      "Length is 2w and area is width times length, giving 2w²."
    ],
    "7",
    "Translate verbal descriptions into mathematical symbols, units, and quantitative geometry or data relationships.",
    [
      "A class collected four values with a mean of 12. After adding x, the mean is 13. Write an equation that describes the new mean.",
      "The first total is 4 × 12 = 48. Use (48 + x)/5 = 13, so x = 17. The numerator is the total and the denominator counts observations."
    ]
  ],
  [
    "0004.11",
    62,
    "Read and Construct Data Displays",
    [
      "III.F.1",
      "III.F.2",
      "III.F.3",
      "III.F.6"
    ],
    "Choose a chart based on what the values represent. Bar graphs compare categories, line graphs show change over ordered time, line plots count measurements along a scale, and picture graphs use a key. Build from records, label axes, use equal scale intervals, and verify plotted quantities against the original data.",
    "Print a table of daily temperatures at noon, put days on the horizontal axis and degrees on the vertical axis, plot each ordered pair, and connect consecutive days. For favorite animals, use one bar per category with a common scale.",
    "If learners confuse a high bar with a large raw value regardless of axis, ask them to read the units and tick intervals before describing the relationship.",
    [
      "Students measured seedling height at the end of each week for six weeks. Which display best highlights the change over time?",
      "A line graph of week and measured height",
      "An unlabeled picture graph of the seedlings",
      "A bar graph of favorite plants",
      "A line plot that discards the measured week",
      "A line graph preserves the ordered time sequence and the size of each change."
    ],
    "7",
    "Interpret and construct diagrams, tables, picture graphs, bar graphs, line plots, line graphs, and other models for geometric and data tasks.",
    [
      "Graph these seedling heights at weeks 1 through 5: 2, 4, 5, 9, 9 cm. Describe one interval of rapid growth and one interval of no change.",
      "Plot time on the horizontal axis and height on the vertical axis with equal intervals. Height grew 4 cm from week 3 to 4 and did not change from week 4 to 5. A line graph preserves the order of measurements."
    ]
  ],
  [
    "0004.12",
    63,
    "Probability, Simulations, and Counting",
    [
      "III.G.1",
      "III.G.2"
    ],
    "A sample space lists all possible outcomes. For equally likely outcomes, theoretical probability is favorable outcomes divided by all outcomes. Experimental probability comes from counts in trials. A simulation needs rules that reproduce relevant chances, such as replacing a token after a draw for independent trials.",
    "If a fair spinner has 2 red and 3 blue equal sectors, P(red) is 2/5. Fifty spins might produce 17 red, so the experimental rate is 17/50. Variation across batches does not by itself signal an unfair spinner.",
    "Students may compare favorable outcomes only. Have them label the number of total equally likely outcomes and distinguish theoretical chances from observed frequency.",
    [
      "A fair die is rolled 30 times and lands on six 7 times. Which comparison is correct?",
      "Experimental 7/30 and theoretical 1/6",
      "Experimental 1/6 and theoretical 7/30",
      "Experimental 7/30 and theoretical 1/30",
      "Experimental 1/7 and theoretical 1/6",
      "The observed frequency is 7 of 30 trials. The die has one six among six equally likely faces."
    ],
    "7",
    "Apply basic probability, sample spaces, experimental versus theoretical probability, simulations, and counting procedures.",
    [
      "Three red, two blue and five green tokens go into a bag. Explain how a simulation could model ten independent draws, and compare a result of four reds with the theoretical chance.",
      "Replace and mix the token after each draw to keep the chance constant. Theoretical red chance is 3/10 per draw. Four reds in ten trials give a sample frequency of 4/10, which can differ from the underlying probability."
    ]
  ],
  [
    "0005.1",
    66,
    "Characteristics and Needs of Living Things",
    [
      "II.A.1",
      "II.A.3",
      "II.D.1"
    ],
    "Living organisms are made of cells, use energy, exchange matter, respond to conditions, and grow or develop. Reproduction sustains a population even though an individual need not reproduce. Organisms obtain energy in different ways. Plants capture light energy, animals obtain energy from food, and many decomposers obtain it from dead material.",
    "A bean seed may show little visible activity when dry. Given suitable water, oxygen and temperature, it can germinate. Growth from a seed shows how a living system can be temporarily dormant.",
    "Contrast a seed with a rolling pebble. Both can move in a setting, but movement alone cannot distinguish living systems from nonliving material.",
    [
      "Which evidence best supports classifying a dormant seed as living?",
      "It can germinate and grow under suitable conditions",
      "It takes up space in a jar",
      "It can move when the jar is shaken",
      "It shares the color of surrounding soil",
      "Germination and development are biological processes. Shape and externally caused movement do not distinguish living things."
    ],
    "8",
    "Describe characteristics of living things and basic structures, functions, and life processes of plants, animals, and other organisms.",
    [
      "Compare a seed that germinates with a powered toy that moves. Identify two stronger pieces of evidence for being alive than motion alone.",
      "The seed is made of cells and develops when conditions support it. It also uses energy in life processes. A toy can move with a power source without displaying cellular development."
    ]
  ],
  [
    "0005.2",
    67,
    "Cells, Plant Structures, and Energy",
    [
      "II.A.1",
      "II.A.2",
      "II.A.4",
      "II.A.10"
    ],
    "Cells are the basic units of life. Both plant and animal cells have membranes and use cellular respiration. Typical photosynthetic plant cells have chloroplasts, and plant cells have walls. Roots take in water and minerals, stems support and transport materials, and leaves exchange gases and capture light. Photosynthesis stores energy in sugars and respiration makes energy available for cell work.",
    "A leaf in light uses carbon dioxide and water to make sugars and releases oxygen. A root cell usually receives sugar from elsewhere in the plant and breaks it down to support its own work. This connects plant parts to the same need for usable energy.",
    "If a learner says plants get food from soil, distinguish minerals and water from the sugars the plant makes. Ask for evidence each structure contributes.",
    [
      "Which statement explains why a root cell can function without photosynthesizing?",
      "It can use sugars transported from other parts of the plant",
      "It takes in ready-made sugar as its primary food from soil minerals",
      "It does not need energy because it is underground",
      "It uses sunlight directly even when it receives none",
      "Nonphotosynthetic cells can use sugar made elsewhere. Respiration makes energy in that sugar available to the cell."
    ],
    "8",
    "Understand cells, plant and animal structures, photosynthesis, respiration, and organism needs at an elementary science level.",
    [
      "Trace carbon dioxide, water and sugar between roots and leaves in a growing plant.",
      "Roots take in water from the soil and water moves upward through the plant. Leaves exchange carbon dioxide with air and use it with water and light energy to make sugars. Sugars can move to roots and other growing or storage tissues."
    ]
  ],
  [
    "0005.3",
    68,
    "Classification and Population Change",
    [
      "II.C.2",
      "II.C.3",
      "II.E.1",
      "II.E.3"
    ],
    "Classify organisms using shared features and evidence of relationships. A branching diagram groups lineages by shared ancestors. Populations contain inherited variation. If a heritable trait affects survival or reproduction in a particular setting, the trait may become more common over generations.",
    "Whales and bats are mammals because shared traits include feeding young milk, despite differences in habitat and locomotion. A population of insects may show more camouflaged individuals after many generations if camouflage helps those individuals leave more offspring.",
    "When a learner says individuals evolve because they need to, ask whether the variation existed first and what evidence compares generations.",
    [
      "On dark rocks, dark-colored beetles already present in a population are less likely to be eaten. Which outcome fits natural selection?",
      "Dark coloration may become more common in later generations",
      "All light individuals change color because they need to",
      "Predators pass dark coloration directly to the beetles",
      "Dark coloration will increase equally in every environment",
      "If color is heritable, differences in reproduction on dark rocks can shift how common each trait is."
    ],
    "8",
    "Classify living organisms using shared characteristics and understand how species and populations change over time.",
    [
      "Why can penguins and eagles both be birds despite different movement patterns? Then explain how a variation could spread over many generations.",
      "Classification can use shared traits such as feathers rather than whether an animal flies. When an inherited trait improves reproductive success in a setting, its frequency can rise in later generations."
    ]
  ],
  [
    "0005.4",
    69,
    "Life Cycles and Reproduction",
    [
      "II.C.1",
      "II.B.1",
      "II.A.4"
    ],
    "A life cycle describes stages of development and includes a stage capable of reproduction. Complete insect metamorphosis includes egg, larva, pupa and adult. A flowering plant cycles through seed, germination, growth, flowering and new seeds. Sexual reproduction involves union of reproductive cells. Some organisms also reproduce asexually.",
    "Compare a butterfly larva feeding and growing with a seedling developing roots and leaves. Both are stages of growth. A butterfly pupa reorganizes before emerging as an adult. A flowering plant later produces reproductive structures that can lead to seeds.",
    "If learners treat an immature stage as a separate species, sequence cards and ask for evidence linking the forms over time.",
    [
      "Which sequence is complete metamorphosis in a butterfly?",
      "Egg, larva, pupa, adult",
      "Egg, pupa, larva, adult",
      "Seed, seedling, flower, adult",
      "Egg, juvenile adult, seed, pupa",
      "The larva grows before the pupa forms. The adult emerges after the pupal stage."
    ],
    "8",
    "Describe common organism life cycles, reproduction, and development (including metamorphosis and plant life cycles).",
    [
      "Compare the stages of a flowering bean plant and a moth. Which stage functions as the developed reproductive stage in each?",
      "A bean plant germinates from seed, grows, flowers and can produce seeds. A moth proceeds through egg, larva, pupa and adult. A mature flowering plant and the adult moth can reproduce."
    ]
  ],
  [
    "0005.5",
    70,
    "Inherited Traits and Environmental Effects",
    [
      "II.B.2",
      "II.B.3",
      "II.C.2"
    ],
    "Genes carry inherited information and can occur in different versions. Offspring of sexual reproduction receive inherited information from two parents, giving possible variation among siblings. Some visible characteristics are influenced by both inheritance and environment. A probability is a prediction across possible outcomes.",
    "In a simple one-gene model, crossing Aa with Aa gives possible pairs AA, Aa, Aa and aa. The predicted chance of aa is one in four. In a separate case, two genetically similar plants may grow to different heights in different light conditions.",
    "If a student says “dominant” means most common or strongest, distinguish expression in a heterozygote from how frequent an allele is in the population.",
    [
      "Two plants of the same variety receive different light and grow to different heights. Which inference is supported?",
      "Light may affect height even when inherited traits are similar",
      "The taller plant must have inherited an entirely different species identity",
      "Height is controlled only by inheritance",
      "Light changes every inherited allele to a dominant form",
      "An environmental difference can influence the observed trait. The result does not demonstrate a change in inherited information."
    ],
    "8",
    "Apply basic heredity concepts, inherited traits, variation, and environmental influences.",
    [
      "Cross Aa with aa in a simple one-gene model. What combinations and probabilities result, and what can the model tell about an individual offspring?",
      "One parent contributes A or a and the other always contributes a. Aa and aa are each predicted with probability 1/2. This gives a probability under the model, while the actual individual has one outcome."
    ]
  ],
  [
    "0005.6",
    71,
    "Food Webs and Ecosystems",
    [
      "II.F.1",
      "II.F.2",
      "II.F.3",
      "II.F.4"
    ],
    "A population consists of individuals of one species in an area. A community includes interacting populations, and an ecosystem includes physical factors too. Producers capture energy, consumers eat other organisms, and decomposers help recycle matter. Food-web arrows point from a resource to its consumer to represent energy transfer.",
    "In a pond model, algae → insects → fish shows a pathway of energy. Herons eat fish, and decomposers act on dead material. If algae decline, organisms depending on that pathway may be affected, although alternative foods can buffer the change.",
    "A learner may point arrows toward food because that is where an animal moves. Label arrows “energy moves to” and retell the chain from the producer.",
    [
      "In a web with grasses → grasshoppers → birds, which interpretation of the first arrow is correct?",
      "Energy in grasses can become available to grasshoppers when eaten",
      "Grasshoppers supply most of the grasses’ energy",
      "Energy is recycled indefinitely from insects to grasses",
      "Grasshoppers produce energy originally used by grasses",
      "The direction shows transfer from the organism eaten to the consumer."
    ],
    "8",
    "Analyze ecosystems, populations, habitats, food chains and webs, producers, consumers, decomposers, and organism-environment interactions.",
    [
      "For a meadow model with grass, rabbits, foxes and decomposers, draw a feeding pathway and explain where matter and energy go.",
      "Show grass → rabbit → fox. Decomposers break down dead material and return matter to usable forms in the environment. Energy enters through producers and some transfers at each step, with energy also dissipated as heat."
    ]
  ],
  [
    "0005.7",
    72,
    "Adaptation, Competition, and Population Change",
    [
      "II.E.2",
      "II.F.3",
      "II.F.4",
      "II.F.5"
    ],
    "Adaptations are inherited features that can improve success under particular conditions. Organisms compete when they rely on the same limited resource. Predation transfers energy and also affects population sizes. Changes in water, shelter or food can affect several linked populations and may be delayed.",
    "After a dry season limits grass, two herbivore species might compete more for food. A predator that eats both may switch prey or move. The web supports conditional predictions rather than a guaranteed outcome for every population.",
    "Ask learners to identify which interaction is observed and which is predicted. Use before-and-after counts to check whether an inferred change actually occurred.",
    [
      "Two bird species raise young in the same small set of nest cavities. What relationship is most directly supported?",
      "Competition for a limited resource",
      "Predation because both species occupy the same place",
      "Mutual benefit because both need shelter",
      "Decomposition because both use a tree",
      "Both species need the same scarce nesting resource. That overlap supports competition."
    ],
    "8",
    "Explain adaptation, competition, predation, interdependence, and effects of environmental changes on populations.",
    [
      "Two kinds of plants occupy a garden where water becomes limited. List one interaction that may increase and one observation that would help test the prediction.",
      "Competition for water may increase. Compare moisture and plant growth under controlled water levels, keeping other factors comparable and recording more than one plant per condition."
    ]
  ],
  [
    "0005.8",
    73,
    "Plan and Evaluate Life Science Investigations",
    [
      "II.I.1",
      "II.I.2",
      "II.K.1"
    ],
    "Begin with a testable question and define what will be changed and measured. Compare groups that differ mainly in the tested variable. Use repeat measurements or multiple organisms to reduce reliance on one individual. Analyze patterns before making a claim, discuss uncertainty, and use evidence to justify a model or design revision.",
    "To test light duration and seedling growth, use multiple same-variety seedlings per light condition, keep water and soil comparable, and record height at regular intervals. A taller average in one group supports a claim about those conditions.",
    "If two conditions change together, ask for two possible explanations. Redesign so the changed and measured variables can be named separately.",
    [
      "Which change best improves an investigation of whether light duration affects plant height?",
      "Use several similar plants per light condition and give all plants the same water",
      "Give plants with longer light exposure more water as well",
      "Measure height only in the longest-light group",
      "Choose the tallest plant from each condition and discard the rest",
      "Replication and controlled water make it easier to attribute an observed difference to light duration."
    ],
    "8",
    "Apply science and engineering practices: asking questions, modeling, investigation, data analysis, mathematical reasoning, explanations/design, evidence-based argument, and communication.",
    [
      "Plant A grows 4 cm and Plant B grows 7 cm. A receives less light and less water than B. What can the class conclude and how could the study be improved?",
      "The growth differs under combined conditions. It does not isolate light or water. Test one variable at a time while holding the other comparable, use multiple seedlings, and compare repeated observations."
    ]
  ],
  [
    "0005.9",
    74,
    "Crosscutting Ideas in Life Science",
    [
      "II.A.4",
      "II.F.2",
      "II.K.1",
      "II.I.2"
    ],
    "Crosscutting ideas are lenses for explaining evidence. Patterns guide questions, while cause-and-effect claims need evidence. Scale changes what can be measured. Systems models define boundaries and flows. Energy moves and matter cycles. Structure can support function, and feedback can help maintain stability despite change.",
    "A leaf can be studied as a flat structure suited to intercept light, as part of a plant system that exchanges gases and water, or as part of a pattern in light and growth data. Each lens asks for different evidence.",
    "If learners name a lens without explaining the phenomenon, ask for a link from the observed feature or measured pattern to the process.",
    [
      "Which statement best uses structure and function to explain a leaf feature?",
      "A broad blade exposes more surface to incoming light",
      "A month is longer than a week",
      "A plant species has a scientific name",
      "Two seedlings differ in age but were measured together",
      "The statement links the physical shape of the leaf to a function, capturing incoming light."
    ],
    "8",
    "Apply science crosscutting concepts (patterns; cause/effect; scale, proportion, quantity; systems/models; energy/matter; structure/function; stability/change) to life science.",
    [
      "Use two crosscutting ideas to explain how a leaf works. Give an observation for each idea.",
      "Structure and function connects a broad blade to exposure to light. Energy and matter connects light input and chemical energy stored in sugars, plus water and carbon dioxide going into photosynthesis."
    ]
  ],
  [
    "0006.1",
    76,
    "Objects in the Solar System and Beyond",
    [
      "I.D.1",
      "I.D.2",
      "I.D.7"
    ],
    "Stars emit their own light and are powered by fusion. Planets orbit stars, and natural satellites orbit larger bodies such as planets. Asteroids are mainly rocky or metallic. Comets contain ice and dust and can develop tails near the Sun. A galaxy contains many stars and other matter.",
    "The Sun is a star. Earth is a planet orbiting the Sun. The Moon orbits Earth and shines mainly by reflected sunlight. Observing a bright object alone cannot tell you whether it is a star or a planet.",
    "Have learners classify objects by how they shine and what they orbit. Discuss how pictures compress scale and where the model is useful.",
    [
      "An object orbits a planet and appears bright by reflected sunlight. Which category best fits?",
      "Natural satellite",
      "Star",
      "Galaxy",
      "Planet orbiting a star directly",
      "The orbit around a planet and reflected light fit a natural satellite."
    ],
    "8–9",
    "Describe characteristics of solar-system and universe objects, including the sun, planets, moons, stars, and other celestial objects.",
    [
      "Compare a comet, the Moon, and the Sun in terms of material, orbit or light. Which observation helps tell them apart more than apparent brightness?",
      "A comet is rich in ice and dust and can develop a tail near the Sun. The Moon orbits Earth and shines by reflected light. The Sun is a star that generates and emits light. Orbit and source of light are more useful than apparent brightness alone."
    ]
  ],
  [
    "0006.2",
    77,
    "Earth, Sun, and Moon Motions",
    [
      "I.D.3",
      "I.D.5",
      "I.D.6",
      "I.E.3"
    ],
    "Earth’s rotation gives day and night. Earth’s axial tilt and orbit change sunlight angle and day length, causing seasons. Moon phases show how much of its sunlit side is visible from Earth. An eclipse needs a closer alignment and occurs only at certain phases. Tides are driven mainly by the Moon and also by the Sun.",
    "For a first quarter Moon, position the Moon roughly a right angle from the Sun as seen from Earth. Half of the visible disk is illuminated. In a lunar eclipse Earth’s shadow falls on the Moon near full Moon. These are different geometries.",
    "A lamp and spheres help test explanations. Tilt an Earth model and compare day length at the same latitude on opposite sides of its orbit without changing the distance to the lamp.",
    [
      "Why can it be summer in one hemisphere while winter occurs in the other?",
      "Earth’s tilt gives one hemisphere longer days and more direct sunlight",
      "Earth is always closer to the Sun when both hemispheres have winter",
      "The Moon blocks sunlight over one entire hemisphere for months",
      "Earth’s daily rotation slows each winter",
      "Tilt and orbit produce opposite hemispheric sunlight patterns. Distance alone cannot explain simultaneous opposite seasons."
    ],
    "8–9",
    "Explain the effects of the relative positions and motions of the sun, Earth, and moon: day/night, seasons, lunar phases, eclipses, and tides.",
    [
      "In a lamp-and-ball model, one hemisphere of the Earth ball tilts towards the lamp. Predict the day length and sunlight angle there, then explain why a normal full Moon can occur without a lunar eclipse.",
      "The tilted-toward hemisphere generally has longer days and more direct sunlight. A full Moon presents its lit face toward Earth. Because its orbit is tilted, it usually passes above or below Earth’s shadow."
    ]
  ],
  [
    "0006.3",
    78,
    "Earth Materials and Geologic Change",
    [
      "I.A.1",
      "I.A.2",
      "I.B.1",
      "I.B.2"
    ],
    "Earth has a crust, mantle and core. Minerals are naturally occurring substances with characteristic properties. Rocks are made of one or more minerals or other material. Weathering breaks or alters material in place, erosion transports it, and deposition leaves it in a new place. Plate movements can build mountains and contribute to seismic and volcanic activity.",
    "A stream carries pieces broken from a hillside and leaves them as its flow slows. Breaking is weathering, carrying is erosion, and settling is deposition. Over time deposited sediments can become sedimentary rock.",
    "If a learner calls all three processes erosion, label a sequence of pictures with the observable action at each step.",
    [
      "A river slows at a lake and leaves a fan of sand and silt. Which process is the final step?",
      "Deposition",
      "Chemical weathering",
      "Plate subduction",
      "Erosion of the original hillside",
      "Dropping sediment as moving water loses transport capacity is deposition."
    ],
    "8–9",
    "Describe Earth's composition, layers, rocks, minerals, and geologic processes such as weathering, erosion, deposition, and tectonic activity.",
    [
      "Freeze-thaw loosens rocks on a hillside. Water carries the pieces into a stream and leaves them beside a bend. Label the three processes and justify them.",
      "Loosening or breaking is weathering. Carrying is erosion. Settling in a new place is deposition. The observable distinction is whether material changes in place, moves, or stops."
    ]
  ],
  [
    "0006.4",
    79,
    "Interacting Earth Systems and Water",
    [
      "I.B.3",
      "I.E.2",
      "I.A.3",
      "I.I.1"
    ],
    "The geosphere is solid Earth, hydrosphere is water, atmosphere is air, and biosphere includes living things. Water moves by evaporation, transpiration, condensation, precipitation, runoff and infiltration. Energy drives changes in state and gravity moves water downhill or into the ground.",
    "A storm brings water from the atmosphere to land. Some infiltrates soil, some flows to streams carrying sediment, and some is taken up by plants. A storm therefore changes more than one Earth system.",
    "Trace one drop in a diagram and permit multiple paths. Ask how changing ground cover could change the balance of runoff and infiltration.",
    [
      "After a slope is paved, a storm produces more water in a nearby stream. Which mechanism best explains it?",
      "Less water infiltrates and more moves as surface runoff",
      "Paving makes the stream evaporate more rapidly during the storm",
      "The pavement removes the atmosphere from the system",
      "Plant transpiration immediately produces most of the stream water",
      "Relatively impermeable pavement reduces entry into soil, so more precipitation can run off."
    ],
    "8–9",
    "Explain interactions among the geosphere, hydrosphere, atmosphere, and biosphere, including the water cycle and landform changes.",
    [
      "Trace two paths for rainfall on a school lawn. Predict a change if it is replaced with a paved surface.",
      "Rain can infiltrate soil or flow into a drain as runoff. Some water can later be taken up by plants or evaporate. Paving generally reduces infiltration and increases rapid runoff."
    ]
  ],
  [
    "0006.5",
    80,
    "Weather, Climate, and the Atmosphere",
    [
      "I.B.4",
      "I.B.5",
      "I.G.2"
    ],
    "Weather describes current or short-term conditions. Climate describes long-term patterns and variability. Temperature, pressure, humidity, wind and precipitation help characterize the atmosphere. A front is a boundary between air masses and can change weather over a short time.",
    "A rain gauge shows 35 mm on one afternoon. That documents weather. Comparing long-term monthly rainfall distributions can establish seasonal climate patterns. A single rainy day cannot supply that long-term evidence.",
    "When a student treats a cold day as climate evidence by itself, plot that daily observation beside many years of monthly records and ask what each scale shows.",
    [
      "Which evidence is best for characterizing a region’s climate?",
      "Decades of seasonal temperature and precipitation records",
      "One record-breaking afternoon temperature",
      "A storm photo from last weekend",
      "A weather forecast for the next three days",
      "Climate relies on long-term distributions and recurring conditions, not a short episode."
    ],
    "8–9",
    "Describe atmospheric processes, weather, and climate; distinguish short-term weather observations from long-term climate patterns.",
    [
      "The forecast predicts unusually cool weather next week. What evidence is needed to describe the climate, and why is the forecast insufficient?",
      "Compare many years of seasonal observations such as temperature and precipitation distributions. The forecast describes a short period and does not establish a long-term pattern."
    ]
  ],
  [
    "0006.6",
    81,
    "Natural Resources, Use, and Conservation",
    [
      "I.F.1",
      "I.E.2",
      "I.I.1"
    ],
    "Renewable resources replenish on a timescale relevant to use, such as wind or sunlight. Nonrenewable resources replenish extremely slowly on a human timescale, such as fossil fuels and many mineral deposits. Renewable resources can still be depleted locally when use exceeds replacement. Conservation reduces waste or manages use.",
    "Sunlight reaches Earth continually, and coal deposits form over geologic time. Groundwater can recharge but wells may draw it down faster than rainfall replenishes it. Choosing a resource requires considering location, demand and environmental effects.",
    "Ask learners to compare rate of use with rate of replacement. This prevents classifying everything found in nature as instantly renewable.",
    [
      "A town withdraws more groundwater each year than it receives through recharge. What is the likely consequence?",
      "The aquifer’s stored water can decline even though recharge continues",
      "The aquifer instantly returns all water whenever it rains",
      "Groundwater becomes sunlight and can never be depleted",
      "Withdrawal has no effect because the resource is underground",
      "The balance between inflow and withdrawal controls stored water. Persistent greater withdrawal reduces storage."
    ],
    "8–9",
    "Identify renewable and nonrenewable resources, their uses, environmental effects, conservation, and management.",
    [
      "A school proposes using solar panels and reducing electricity waste. Explain what each step changes and identify an important limitation.",
      "Panels change the energy source for some demand. Reducing waste lowers demand. Output varies with sunlight, equipment and setting, so compare timing, storage or backup needs, and impacts of installation."
    ]
  ],
  [
    "0006.7",
    82,
    "Earth and Space Models and Investigations",
    [
      "I.G.1",
      "I.G.2",
      "I.D.5",
      "I.I.1"
    ],
    "A model represents selected parts of a system so a question can be investigated. State which variables represent the real system, what is being held fixed, and what the model simplifies. Observations over time can test predictions and show where the model needs revision.",
    "Put a lamp at one side and move a Moon ball around an Earth observer. Record the illuminated fraction visible from that position. The lamp and balls model geometry but do not accurately represent relative sizes, separations or orbital tilt.",
    "If a model appears to predict an eclipse each month, have students identify the missing orbital inclination and revise the geometry.",
    [
      "Which observation most directly tests a lamp-and-sphere prediction about Moon phases?",
      "Record the shape of the illuminated Moon on several dates",
      "Measure the temperature of the classroom lamp once",
      "Count the number of planets in the solar system",
      "Compare the weight of each classroom sphere",
      "The prediction concerns visible illumination over time, so observations should measure that feature."
    ],
    "8–9",
    "Apply science and engineering practices to Earth and space science through observing, modeling, investigation, evidence interpretation, and design.",
    [
      "A globe-and-lamp model predicts two annual patterns. Describe one measurement that could test a prediction and one model limitation.",
      "Compare hours of daylight at the same location across different months. Scale and distance are simplified, so the classroom model reliably illustrates tilt geometry more than absolute light levels."
    ]
  ],
  [
    "0006.8",
    83,
    "Crosscutting Ideas in Earth and Space Science",
    [
      "I.I.1",
      "I.B.3",
      "I.E.2",
      "I.D.7"
    ],
    "Use system boundaries to decide what flows in or out. Changes in energy can drive changes in matter, and quantity should be interpreted at the right scale. Patterns guide prediction, while stability and change require comparison over time. Earth models often need several interacting causes.",
    "For a water-cycle model, solar energy helps cause evaporation and gravity drives precipitation and runoff. Two watersheds may show different runoff after equal rainfall because their slopes, surfaces or soils differ. Record these factors before attributing the result to one cause.",
    "If the learner says a recurring pattern proves its cause, ask what competing factor might fit the same observations and how to measure it.",
    [
      "Which statement best applies a system model to a watershed after a storm?",
      "Water enters as precipitation and leaves through runoff, evaporation, or movement underground",
      "Water entering the watershed can only remain where it landed",
      "A watershed is unaffected by changes to the land surface",
      "A single rainfall value determines all water flows without other evidence",
      "The description identifies a model boundary and traces major movements of water across it."
    ],
    "8–9",
    "Apply crosscutting concepts (patterns, cause/effect, scale/proportion/quantity, systems/models, energy/matter, structure/function, stability/change) to Earth and space science.",
    [
      "Two streams receive similar rainfall, yet one floods sooner. Give two possible causes and what additional evidence would distinguish them.",
      "Surface pavement could increase runoff. Steeper slopes or saturated soil could also deliver more water quickly. Compare surface cover, slopes, soil moisture and stream measurements before assigning a cause."
    ]
  ],
  [
    "0007.1",
    85,
    "Matter, Materials, and Mixtures",
    [
      "III.A.1",
      "III.A.2",
      "III.A.7"
    ],
    "Matter has mass and takes up space. Solid particles remain near fixed positions, liquid particles can move past each other, and gas particles spread through available space. An element is one kind of atom, a compound combines elements chemically, and a mixture combines substances physically. Physical properties guide separation.",
    "A mixture of sand and salt remains a mixture. Water can dissolve the salt while sand stays largely undissolved. Filtering can separate sand, and evaporation can recover the salt. The method uses differences in physical properties.",
    "If learners say dissolving makes salt vanish, ask what mass or evaporation evidence would show that it remains in solution.",
    [
      "What physical property best explains how a magnet can remove iron filings from sand?",
      "Different responses to a magnetic field",
      "Different ability to produce new chemical substances",
      "Both samples being solid at room temperature",
      "Both samples being visible under ordinary light",
      "Iron responds strongly to the magnet while typical sand in this example does not."
    ],
    "9",
    "Describe composition, structure, physical properties, and states of matter, including mixtures and substances.",
    [
      "A dry mixture contains salt and small pieces of gravel. Design a physical separation and explain the properties used.",
      "Use a sieve if particle sizes differ enough. Alternatively, dissolve the salt in water, filter the gravel and recover salt by evaporation under safe classroom procedures. The steps use size, solubility or state changes."
    ]
  ],
  [
    "0007.2",
    86,
    "Physical and Chemical Changes",
    [
      "III.A.4",
      "III.A.9",
      "III.A.1"
    ],
    "A physical change alters size, shape or state while the material’s chemical identity remains. A chemical change creates substances with different compositions. Gas, a lasting color change, or a temperature change can support a chemical interpretation, but a single sign can have a physical explanation. A closed system allows mass conservation to be checked.",
    "Ice melts to liquid water, so its state changes without changing the substance. Rust forms when iron reacts with oxygen in the presence of moisture, creating new iron compounds.",
    "Compare bubbles in boiling water with gas collected when two reacting substances are mixed. Ask what evidence identifies the gas or another new material.",
    [
      "Which is strongest evidence of a chemical change?",
      "Analysis shows a new substance formed",
      "A solid was crushed into smaller grains",
      "Water was heated and began to boil",
      "A sheet of paper was folded in half",
      "New substances distinguish chemical changes. Crushing, boiling and folding can preserve identity."
    ],
    "9",
    "Distinguish physical changes from chemical changes and recognize evidence of new substances.",
    [
      "A clear liquid evaporates and leaves crystals. Does this show a chemical change? Describe evidence that would support a stronger conclusion.",
      "Crystals alone do not establish a new substance because a dissolved material can be recovered physically. Compare the crystals with the original solute using safe evidence about composition or characteristic properties."
    ]
  ],
  [
    "0007.3",
    87,
    "Forces, Gravity, Friction, and Motion",
    [
      "III.B.1",
      "III.B.3",
      "III.B.4",
      "III.B.5",
      "III.D.7"
    ],
    "A force is a push or pull. Net force combines forces with direction, and a nonzero net force changes velocity. Gravity attracts masses, friction opposes relative motion, and magnets can attract or repel through space. A zero net force allows rest or constant velocity.",
    "A sliding block slows when friction acts opposite its motion. A heavier block is not automatically faster; mass, gravity and surface interactions must be considered. Two carts pulled with equal opposite forces can remain at rest if their overall net force is zero.",
    "If a student says moving objects always need a forward force, contrast a slowly rolling cart on a smooth surface with a cart slowed by friction.",
    [
      "A cart moves to the right and friction is the only horizontal force. What happens while it is rolling?",
      "Its velocity decreases because the net horizontal force is leftward",
      "It speeds up because all forces point in the direction it moves",
      "Its velocity stays constant because friction does no work",
      "Its mass decreases as the surface slows it",
      "A leftward net force causes leftward acceleration and reduces the cart’s rightward speed."
    ],
    "9",
    "Describe and predict effects of gravity, friction, magnetism, and other forces on the motion of objects.",
    [
      "A cart rolls right across a level surface and gradually slows. Draw arrows for vertical and horizontal forces and explain the motion.",
      "Weight acts down and the surface acts upward. On a level surface with no vertical acceleration those balance. Friction or rolling resistance acts left and changes the rightward velocity."
    ]
  ],
  [
    "0007.4",
    88,
    "Simple Machines and Force–Distance Tradeoffs",
    [
      "III.C.4",
      "III.C.5",
      "III.E.1"
    ],
    "A lever pivots, a pulley uses a rope and wheel, a wheel and axle turn together, and an inclined plane changes the distance over which a load rises. A wedge is used to separate material, and a screw uses a wrapped inclined plane. Machines trade force, distance, or direction. Friction adds required work.",
    "Move the fulcrum of a simple lever closer to the load. The input arm becomes longer relative to the load arm. A smaller input force can lift the load, while the input end moves farther.",
    "Compare two ramps that reach the same height. Ask learners to measure both pull force and distance before concluding which design changes the effort.",
    [
      "Which result is expected when using a longer, less steep ramp to raise the same load in an ideal model?",
      "Smaller force over a longer distance",
      "Smaller force over a shorter distance",
      "Greater force over the same distance",
      "No input force because the ramp supplies energy",
      "The same gain in gravitational potential energy can be achieved with less force applied over more distance."
    ],
    "9",
    "Identify properties and applications of simple machines: lever, pulley, wheel and axle, inclined plane, wedge, and screw.",
    [
      "Compare a short steep ramp and a long shallow ramp reaching the same shelf. Predict differences in force and distance in an ideal model.",
      "The longer, shallower ramp requires a smaller lifting force along the ramp over a greater distance. Both give the same ideal work for the same load and height. Real friction adds work."
    ]
  ],
  [
    "0007.5",
    89,
    "Reflection, Refraction, and Shadows",
    [
      "III.D.3",
      "III.D.4",
      "III.D.1"
    ],
    "Reflection redirects light at a surface. Refraction is a direction change when light enters a different medium at an angle. Transmission allows light through and absorption transfers its energy to matter. An opaque object blocks light and can cast a shadow.",
    "A pencil partly submerged in water looks bent because light reaching the eye refracts at the boundary. A mirror sends light back by reflection. A dark surface under light can warm as it absorbs energy.",
    "A learner may think the submerged pencil changed shape. Lift it out and ask which part of the system changed: the pencil or the path of light.",
    [
      "Why does a coin under water appear displaced when viewed from an angle?",
      "Light refracts as it travels from water into air",
      "The coin becomes physically bent in water",
      "Water completely absorbs the light from the coin",
      "Sound waves reflect off the water’s surface",
      "The boundary changes the direction of light that travels toward the observer."
    ],
    "9",
    "Understand properties of light, including reflection, refraction, transmission, absorption, and shadows.",
    [
      "Explain how a mirror, a clear cup of water, and opaque paper change the light reaching an observer.",
      "A mirror redirects light by reflection. Light changes direction at the water boundary and some is transmitted. Opaque paper blocks direct transmission and can cast a shadow."
    ]
  ],
  [
    "0007.6",
    90,
    "Sound, Vibration, Pitch, and Loudness",
    [
      "III.D.1",
      "III.D.5",
      "III.D.10"
    ],
    "Sound begins with vibration and travels through matter as a mechanical wave. Frequency measures vibrations per second and relates to pitch. Amplitude relates to loudness under comparable conditions. Sound travels in gases, liquids and solids, and needs a medium.",
    "A shorter vibrating length in otherwise comparable stretched strings generally vibrates faster and gives a higher pitch. Plucking an unchanged string farther from rest increases amplitude, making it louder without a comparable change in pitch.",
    "If students treat louder and higher as the same, vary plucking strength while holding the vibrating length fixed and compare the two descriptions.",
    [
      "Which change is most directly associated with a higher pitch?",
      "An increase in vibration frequency",
      "An increase in amplitude at the same frequency",
      "An increase in string color intensity",
      "A decrease in frequency at the same amplitude",
      "Pitch follows frequency. Greater amplitude at fixed frequency is mainly a loudness change."
    ],
    "9",
    "Understand properties of sound, vibration, pitch, volume, and sound transmission.",
    [
      "A student makes the same string longer and plucks it harder. Predict two effects if other features of the setup remain comparable.",
      "A longer vibrating length generally lowers pitch. A harder pluck generally increases amplitude and loudness. The changes affect different wave properties."
    ]
  ],
  [
    "0007.7",
    91,
    "Circuits, Conductivity, and Magnets",
    [
      "III.D.6",
      "III.D.7",
      "III.D.8"
    ],
    "A simple circuit needs a continuous path through a source and load for current to flow. Conductors allow charge to move more readily than insulators. An open switch breaks the path. Magnets have two poles, with like poles repelling and unlike poles attracting. Current can create a magnetic field.",
    "With a battery, bulb and two connecting wires, the bulb lights if the wires contact both terminals and complete the loop. Replacing one conducting link with dry plastic ordinarily opens the electrical path.",
    "When a learner connects only one battery terminal, trace a complete loop through both battery terminals and both bulb contacts. Use safe classroom low-voltage equipment.",
    [
      "A bulb lights, then stops when a conducting link is replaced by plastic. What explains this change?",
      "The insulator interrupts the conducting path",
      "The battery changes its chemical energy into mass",
      "The bulb stops because there are too many complete loops",
      "Plastic attracts both battery terminals magnetically",
      "Plastic is a poor conductor under these conditions, so the circuit no longer provides a conducting path for useful current."
    ],
    "9",
    "Understand basic electricity, circuits, conductors, insulators, and magnetic interactions.",
    [
      "Predict what a lamp does when a switch opens. Then replace part of the wire with a good conductor while leaving the switch open. Does the result change?",
      "The lamp goes out when the circuit path breaks. Adding a good conductor elsewhere cannot restore current because the open switch still interrupts the loop."
    ]
  ],
  [
    "0007.8",
    92,
    "Forms and Sources of Energy",
    [
      "III.C.1",
      "III.C.2",
      "III.C.5"
    ],
    "Kinetic energy is associated with motion and potential energy with position or configuration. Chemical energy is associated with substances and their reactions. Electrical, thermal, light and sound are ways energy can be stored or transferred. Name the system before tracing its changes.",
    "A battery-powered flashlight transfers energy from chemical stores through the electrical circuit. The lamp transfers energy out as light and thermal energy. The battery is a source for the circuit, and light is one output.",
    "If learners say a flashlight creates energy, draw arrows from the battery’s store through the circuit to light and warming.",
    [
      "A ball slows as it rolls up a ramp. Which change explains part of the energy transfer?",
      "Kinetic energy decreases while gravitational potential energy increases",
      "Gravitational potential energy decreases while the ball rises",
      "Chemical energy becomes the only form present",
      "The motion creates new energy without any transfer",
      "Raising the ball increases gravitational potential energy. Part of the prior kinetic store accounts for that rise."
    ],
    "9",
    "Identify forms and sources of energy, including thermal, light, sound, electrical, chemical, kinetic, and potential energy.",
    [
      "Trace energy from a charged battery through a small fan. Identify one desired output and one other energy transfer.",
      "The battery stores chemical energy, which is available through the circuit. The motor turns the blades, transferring energy to moving air. Some energy also transfers as heat and sound."
    ]
  ],
  [
    "0007.9",
    93,
    "Trace Energy Transfers and Transformations",
    [
      "III.C.2",
      "III.C.3",
      "III.C.5"
    ],
    "Energy transfer moves energy between systems. Transformation describes a change in the form used to account for it. Thermal energy moves spontaneously from a warmer region to a cooler one. Conduction occurs through contact, convection with the movement of fluid, and radiation through electromagnetic waves.",
    "A metal spoon in hot soup warms along its handle through conduction. Rising warmer soup participates in convection. A person can feel radiation from a warm surface across a small air gap. The routes can occur together.",
    "Ask students to outline the objects and draw arrows from hotter to cooler. Have them label which mechanism fits each arrow.",
    [
      "A metal strip warms at one end after the other end touches a hot surface. Which process explains the transfer along the strip?",
      "Conduction",
      "Convection of the solid strip",
      "Reflection of sound",
      "Refraction through the strip",
      "Thermal energy spreads through the solid by conduction. Bulk fluid motion is not needed."
    ],
    "9",
    "Explain energy transfer and transformations in everyday situations, including thermal energy transfer.",
    [
      "At a warm radiator, air rises and a person across the room feels heat. Name two transfer routes and explain when conduction might also occur.",
      "Moving warm air illustrates convection, and infrared radiation can transfer energy across the gap. Direct contact with a safe warm surface gives an example of conduction."
    ]
  ],
  [
    "0007.10",
    94,
    "Test and Refine Physical Science Ideas",
    [
      "III.F.1",
      "III.F.2",
      "III.E.1"
    ],
    "Pose a testable question, change one variable per comparison, control important alternatives, and measure the outcome consistently. Repeat trials and compare variation instead of selecting only favorable runs. An engineering design also has criteria and constraints, and revised versions should be retested.",
    "To test ramp slope and travel time, use the same cart, starting point rule, ramp surface and distance measured. Release without pushing and record multiple times for each angle. Report typical times and spread.",
    "If trials with steep ramps also use a different cart, ask which alternative explanations remain. Redesign for one change at a time.",
    [
      "Which design best tests how ramp steepness affects travel time?",
      "Change the ramp angle and repeat trials with the same cart, surface and travel distance",
      "Change both angle and cart mass each trial",
      "Push the cart harder on steeper ramps",
      "Use only the fastest trial regardless of conditions",
      "Holding other factors comparable and repeating trials isolates the proposed cause more effectively."
    ],
    "9",
    "Apply science and engineering practices to physical science investigations, data interpretation, modeling, evidence-based explanation, and design.",
    [
      "Test which surface slows a rolling toy car fastest. Choose a measure and name two variables you would control.",
      "Use the same car and release height, switch the test surface, and measure stopping distance or time consistently. Repeat runs and compare typical results and variation."
    ]
  ],
  [
    "0007.11",
    95,
    "Crosscutting Ideas in Physical Science",
    [
      "III.H.1",
      "III.C.5",
      "III.F.2",
      "III.D.6"
    ],
    "Use patterns to describe repeated results, then design comparisons to test their causes. Define a system boundary, trace energy and matter, and relate structures to their functions. Consider scale and stability when a small model or a brief test represents a bigger or longer process.",
    "A circuit model shows the battery, switch and bulb as connected components. The closing of a switch changes the path, which changes current and energy transfer. Repeating the comparison provides evidence for a cause-and-effect claim.",
    "If learners draw electricity consumed at the first component, ask what the closed path represents and trace where energy is transferred separately.",
    [
      "Which observation best supports a cause-and-effect claim about a switch in a simple circuit?",
      "Repeatedly closing only the switch makes the same bulb light",
      "A different bulb is brighter in a different room",
      "The switch and battery have the same color",
      "The student used more wires on the second day",
      "Changing just the switch repeatedly connects the difference in circuit behavior to that change."
    ],
    "9",
    "Apply crosscutting concepts (patterns, cause/effect, scale/proportion/quantity, systems/models, energy/matter, structure/function, stability/change) to physical science.",
    [
      "Explain the effect of opening a switch using two crosscutting ideas. What observation supports the cause you propose?",
      "Systems thinking traces the switch, source and load in one loop. Cause and effect examines the light changing when only the switch changes. Repeated opening and closing supports the explanation."
    ]
  ],
  [
    "0008.1",
    98,
    "Music Elements in Classroom Examples",
    [],
    "Beat is the steady pulse. Rhythm is the pattern of sounds and silences against that pulse. Tempo is beat speed, pitch is perceived highness or lowness, and melody is an organized sequence of pitches. Dynamics describe loudness and form describes sections such as A–B–A.",
    "Students tap four evenly spaced beats as the teacher claps a short-long pattern. A second performance can speed up the beat while preserving the rhythm’s relative durations. Mark repeating sections A–B–A to show form.",
    "A student who speeds up when asked to play louder is confusing tempo and dynamics. Give two brief original clapping demonstrations with only one parameter changed, then ask the student to label them.",
    [
      "A class plays the same note pattern at the same beat rate but gradually plays louder. What changed?",
      "Dynamics",
      "Tempo",
      "Pitch",
      "Form",
      "Loudness is the dimension that changed. Speed, pitches and organization stayed the same."
    ],
    "10",
    "Identify basic music terms and elements: rhythm, beat, tempo, pitch, melody, dynamics, and form; recognize these concepts in classroom examples.",
    [
      "A group keeps the steady pulse while changing a short-short-long sound pattern into long-short-short. Explain what changed and what remained stable. Then describe a way to change tempo only.",
      "The rhythm changed while the beat remained steady. To change tempo only, keep the relative sound pattern and play the same number of beats at a faster or slower rate."
    ]
  ],
  [
    "0008.2",
    99,
    "Drama Elements and Performance Choices",
    [],
    "The character is who acts, the setting is time and place, and the plot is the sequence of events. Conflict is the problem or competing goal driving action. Dialogue is what characters say. Gesture, facial expression, position and voice can reveal intent or feeling to an audience.",
    "In an original scene, two characters want the same library book before closing. Closing time is part of the setting, competition for the book is the conflict, and a character backing away silently is a movement choice that can show hesitation.",
    "If students treat conflict as always a physical fight, offer a quiet choice scene about returning an item. Ask what either character wants and what prevents it.",
    [
      "Two characters disagree about whether to repair or replace a costume before a performance. Which drama element is this disagreement?",
      "Conflict",
      "Setting",
      "Dialogue format",
      "Costume texture",
      "The competing goals create a conflict that can drive what happens next."
    ],
    "10",
    "Identify basic drama elements: character, setting, plot, conflict, dialogue, movement, and expression.",
    [
      "Invent two performance choices for showing that a character who wants to return a borrowed costume is worried about arriving late. Identify the conflict and what the audience could observe.",
      "Time pressure creates the conflict with the character’s goal. Tight posture, a rushed glance at a clock, or a hurried but quiet delivery can communicate worry. Cite the behavior that led to your interpretation."
    ]
  ],
  [
    "0008.3",
    100,
    "Dance Elements and Movement Patterns",
    [],
    "Body identifies parts, shapes and actions. Space includes level, direction and pathway. Time includes tempo and duration. Energy describes movement qualities such as sustained or sudden. Relationships describe how dancers move relative to partners or objects. A sequence can repeat or contrast these elements.",
    "Students cross the floor along a curved pathway at a low level, then repeat on a straight path at a high level. Keep timing and energy steady so learners can see how two spatial qualities change the meaning.",
    "If learners mix tempo with energy, ask for a slow sharp action and a slow smooth action. Time remains similar while the movement quality changes.",
    [
      "Two dancers repeat the same step and timing, first side by side and then facing one another. What changed?",
      "Their spatial relationship to one another",
      "The count of beats in the sequence",
      "The softness of each step",
      "The body part making the step",
      "The revised orientation changes how the dancers are positioned relative to each other."
    ],
    "10",
    "Identify basic dance elements: body, space, time, energy, relationships, and movement patterns.",
    [
      "Plan a four-count gesture phrase and revise only its energy. Then revise only its space.",
      "Keep action and timing while making an original reach sharp rather than sustained to change energy. Keep the other qualities while changing level or direction to test space."
    ]
  ],
  [
    "0008.4",
    101,
    "Visual Arts Elements and Principles",
    [],
    "Elements are the building blocks, including line, shape, color, value, texture, form and space. Principles describe arrangement: balance distributes visual weight, contrast uses differences, and emphasis directs attention. Real texture is felt and implied texture is suggested visually.",
    "A bright yellow leaf stands out in a dark green scene. High color and value contrast create emphasis. Repeating smaller leaves on the other side can balance visual weight without making the picture symmetrical.",
    "When a student identifies value as the name of a color, compare pale blue and dark blue. They share a hue but differ in lightness.",
    [
      "A poster uses one large dark shape on a pale field to direct attention. Which pair best explains the effect?",
      "Value contrast and emphasis",
      "Physical texture and sound",
      "Pitch and tempo",
      "Symmetry and line breaks",
      "A difference in lightness creates contrast. The singled-out shape becomes a focal point."
    ],
    "10",
    "Identify visual arts elements and principles such as line, shape, color, value, texture, form, space, balance, contrast, and emphasis.",
    [
      "A grayscale poster has several equally dark shapes and viewers miss the intended focal point. Suggest two changes using different visual principles.",
      "Increase value contrast around the target and change its size or surrounding negative space to create emphasis. Check that viewers can identify the focal point and cite the relevant feature."
    ]
  ],
  [
    "0008.5",
    102,
    "Arts Tools, Techniques, and Processes",
    [],
    "Select a medium or performance tool based on the intended effect and learner access. Collage arranges and attaches pieces, relief printing transfers ink or paint from raised shapes, an ensemble coordinates sound, and tableau freezes dramatic action. Dance composition can repeat, vary, and sequence movements.",
    "To convey an opening flower, learners first make a low folded shape, then unfold slowly with a partner mirroring, then decide where to pause. They perform, describe the visible choices, and revise the sequence.",
    "If a student selects the fanciest materials, ask which tool best reveals the idea. Provide equivalent accessible options and model safe process steps.",
    [
      "Which process best lets students communicate a moment of suspense without speaking or moving during its display?",
      "A frozen dramatic tableau",
      "A relief print made repeatedly",
      "A loud percussion improvisation",
      "A dance run-through with no pauses",
      "A tableau communicates through a fixed arrangement of bodies and expressions."
    ],
    "10",
    "Recognize basic techniques, tools, and processes for creating and performing in music, drama, dance, and visual arts.",
    [
      "Choose a visual or performance technique to show two characters making an important decision. Explain what gives learners access and how you would judge whether the technique worked.",
      "A tableau can use position and facial expression, with standing, seated or voiced descriptive options. Ask viewers to identify the likely decision and cite the features that communicated it."
    ]
  ],
  [
    "0008.6",
    103,
    "Communicate Ideas Through the Arts",
    [],
    "An artistic choice communicates an idea when a viewer, listener or participant can connect it to evidence in the work. Arts can express personal meaning and shared community experience. Cross-curricular work needs both a content target and an arts target, with explicit criteria for both.",
    "Groups make a short movement sequence showing evaporation, condensation and precipitation. They use levels and pathways intentionally. They explain which movement represents each process and refine choices after peers interpret the sequence.",
    "If a science-art assignment is graded only for neatness, add separate criteria for scientific accuracy and intentional visual or performance choices.",
    [
      "Which evidence best supports both arts and science goals in a water-cycle performance?",
      "Learners explain how movement choices represent essential changes and movements of water",
      "The costumes match while the science processes are absent",
      "All learners repeat a definition without making artistic choices",
      "The longest performance receives the highest score",
      "The evidence demonstrates science understanding and deliberate artistic communication."
    ],
    "10",
    "Explain arts as communication, self-expression, and social expression and connections to other content areas and everyday life.",
    [
      "A class wants to communicate what happens in a food web through visual art. Give one science criterion and one visual-art criterion.",
      "The science criterion checks direction of energy transfer among organisms. The visual-art criterion checks how deliberate arrangement and contrast guide a reader through the relationships."
    ]
  ],
  [
    "0008.7",
    104,
    "Body Systems During Movement",
    [
      "II.A.3",
      "II.A.5",
      "II.D.2"
    ],
    "The movement system uses muscles, bones and joints. The nervous system receives cues and coordinates action. The respiratory system exchanges gases and the cardiovascular system transports them. The digestive system breaks down food and absorbs materials needed for growth and energy. Body systems interact when activity increases demand.",
    "During a brisk walk, working muscles need more oxygen. Breathing usually increases to support exchange in the lungs. Increased heart rate helps circulate blood to deliver oxygen and carry carbon dioxide away.",
    "If learners say lungs pump oxygen directly to muscles, trace lungs → blood → heart-driven circulation → tissues, then trace the return of carbon dioxide.",
    [
      "What is the most direct role of the circulatory system during movement?",
      "Transport oxygen in blood to working muscles",
      "Bring air through the airway into the lungs",
      "Move bones without muscle contraction",
      "Make the joints absorb all the oxygen",
      "Blood transports oxygen. Air movement and gas exchange belong to the respiratory system."
    ],
    "10",
    "Identify major body systems, basic structures, functions, and relationships that support health and movement.",
    [
      "Trace oxygen from breathing to a muscle during a movement task. Name the roles of three body systems.",
      "The respiratory system brings air to the lungs and exchanges gases with blood. The cardiovascular system transports the oxygenated blood to tissues. The muscular system uses available oxygen in processes that support continued activity."
    ]
  ],
  [
    "0008.8",
    105,
    "Health Habits and Illness Prevention",
    [
      "II.G.2"
    ],
    "A communicable illness is caused by an agent that can spread between people or through a transmission route. Regular handwashing, covering coughs, school illness procedures, and recommended vaccination can reduce risk. Distinguish prevention and classroom support from diagnosing or prescribing. Seek a trusted adult or qualified health professional when needed.",
    "Students wash hands before food and after restroom use, cover a cough, and tell their teacher when they feel unwell. The teacher follows school policy and refers the student to the appropriate school health contact.",
    "If learners assume illness is always visible, explain that prevention routines apply even when no one looks sick. Avoid singling out or labeling classmates.",
    [
      "A child feels unwell during class and asks what medicine to take. What response fits the teacher’s role?",
      "Follow school procedures and connect the child to the designated health adult",
      "Give medication from a classmate as a trial",
      "Tell the child to diagnose the condition online",
      "Ask the class to vote on what illness the child has",
      "A teacher can protect privacy and follow the school referral process while health professionals determine care."
    ],
    "10",
    "Recognize common illnesses and disease-prevention principles, appropriate care-seeking, and prevention practices such as hygiene and vaccination.",
    [
      "Design a short lesson to reduce disease transmission before shared art materials are used. What happens if a child feels unwell during the lesson?",
      "Teach the class when and how to wash hands and cover coughs. If a child feels unwell, follow the school’s health procedures and contact the designated adult while respecting the child’s privacy."
    ]
  ],
  [
    "0008.9",
    106,
    "Respectful Relationships and Help-Seeking",
    [],
    "Respectful relationships use listening, clear boundaries, and language that addresses behavior without attacking a person. Help-seeking includes identifying a trusted adult and telling what happened. Group work can be organized to give each child a meaningful role and accessible way to respond.",
    "When two children disagree over a game rule, first give each time to explain. Restate the issue, choose a fair next step, and teach a phrase such as “I see it differently because…”. Ongoing harm should be reported to a trusted adult.",
    "Do not require an unsafe confrontation. Use a classroom scenario to practice recognizing when the disagreement can be resolved collaboratively and when adult help is needed.",
    [
      "What is the best response when a student reports repeated intimidation during recess?",
      "Listen and follow school procedures to connect the student with adult support",
      "Ask the student to confront the other children alone",
      "Treat the situation as normal disagreement and ignore it",
      "Discuss the student’s private details with the whole class",
      "Repeated intimidation calls for adult support and a response that protects the student."
    ],
    "10",
    "Describe supportive, respectful, developmentally appropriate relationships with peers, teachers, families, caregivers, and parents/guardians.",
    [
      "Two students disagree on which of them should lead the group. Model a respectful discussion and explain when you would add adult support.",
      "Let both describe the issue, paraphrase what you heard, then agree on a fair turn-taking plan. If someone is threatened, repeatedly targeted, or unsafe, get adult help using school procedures."
    ]
  ],
  [
    "0008.10",
    107,
    "Physical, Mental, and Emotional Safety",
    [],
    "Health lessons can teach students to recognize emotions, pause, identify safer choices, and ask for support. Separate the feeling from the action taken. Physical safety includes safe equipment, spacing and routines, and emotional safety includes respectful language and access to a trusted adult.",
    "A student becomes frustrated during a game. The class practices pausing in a safe spot, naming the feeling, choosing a calming action and telling the adult what support would help. The child can return when ready.",
    "Teach a practice scenario before an incident and provide more than one way to communicate distress, including a private signal. Follow the school's emergency procedures when safety is at risk.",
    [
      "Which classroom routine builds emotional regulation and help-seeking?",
      "Practice naming a feeling, choosing a safe response, and contacting an identified trusted adult",
      "Require students to hide signs of frustration",
      "Ask peers to diagnose one another’s emotions",
      "Treat asking for help as losing the activity",
      "A taught routine links recognition, action, and access to support."
    ],
    "10",
    "Apply age-appropriate principles for physical, mental, and emotional health, safety, and reduction of health risks.",
    [
      "A learner is upset after a noisy game and begins moving too close to others. Design a safe response and a cue the child could learn for next time.",
      "Move or signal to a safe space, name the feeling if the child wishes, and practice a calm choice or private help signal. Keep others at a safe distance and follow school procedures when immediate safety is at risk."
    ]
  ],
  [
    "0008.11",
    108,
    "Health-Related Fitness Components",
    [],
    "Cardiorespiratory endurance supports sustained activity. Muscular strength concerns how much force can be generated. Muscular endurance concerns sustained or repeated muscle effort. Flexibility concerns range of motion. Body composition refers to proportions of body tissues and is not inferred from appearance or used to shame children.",
    "During activity stations, continuous brisk movement targets aerobic endurance, several controlled repetitions with a light resistance target muscular endurance, and a gentle range-of-motion task targets flexibility. Activities can be modified without changing the purpose.",
    "If a child says every activity with muscles primarily develops strength, ask whether the task emphasizes a large force, continued effort, or motion range.",
    [
      "Which practice most directly focuses on muscular endurance?",
      "Repeated controlled wall push-ups with suitable effort",
      "A single attempt to generate maximum force",
      "Maintaining a stretch to explore joint range",
      "Identifying the position of a joint on a poster",
      "Muscular endurance is the ability to sustain or repeat muscular effort."
    ],
    "10",
    "Identify health-related fitness components (cardiorespiratory endurance, muscular strength, muscular endurance, flexibility, body composition) and appropriate activities.",
    [
      "Design one station for muscular endurance and one for cardiorespiratory endurance. Name a safe way to make each accessible.",
      "Use repeated controlled wall presses with resistance adjusted by distance from the wall. Use continuous comfortable-paced movement for cardiorespiratory endurance, with standing or seated options and self-paced breaks."
    ]
  ],
  [
    "0008.12",
    109,
    "Motor Development and Individual Variation",
    [],
    "Development progresses at different rates and depends on experience and access to practice. Observe the movement pattern and the conditions rather than treating age as a precise milestone. Adjust equipment, space, speed or support while preserving the target skill.",
    "For beginning catching, use a large soft ball and a close slow toss. As tracking and hand placement improve, increase distance or shift to a smaller ball. Check progress with a fresh catch at a comparable difficulty.",
    "If children close their eyes at contact, try a slower, softer object and ask them to track it before adding challenge. This supports skill development without turning it into a speed contest.",
    [
      "A student tracks a large ball well but pulls hands away on contact. Which adaptation preserves the catching goal?",
      "Use a softer, slower ball and practice receiving it close to the body",
      "Ask the student to sit outside the activity until older",
      "Make the task harder by increasing speed and distance at once",
      "Replace catching with a written rule quiz only",
      "A slower, softer object reduces the contact demand while the student practices meeting and controlling an object."
    ],
    "10",
    "Understand developmental milestones in motor development and individual variability; select developmentally appropriate movement activities.",
    [
      "A student catches a slow toss reliably but struggles when the object travels farther. Design one small adjustment and a fresh transfer check.",
      "Increase distance a short step while keeping the same ball and toss speed. Later try a new partner at that distance. Observe tracking, ready hands and controlled receiving."
    ]
  ],
  [
    "0008.13",
    110,
    "Locomotor, Nonlocomotor, and Manipulative Skills",
    [],
    "Locomotor actions move the body through space, such as running, skipping and traveling hops. Nonlocomotor actions occur around a stable body base, such as bending or twisting in place. Manipulative skills control an object, such as throwing or catching. A single movement sequence can combine categories.",
    "A learner skips to a cone, pivots in place, then tosses a beanbag. Skipping travels, the pivot changes body orientation around a base, and the toss controls an object. Progress from a stationary toss to a target and then add movement.",
    "When students classify by whether any movement occurs, ask whether the whole body changes location or the key purpose is controlling an object.",
    [
      "A student stands in place, rotates the torso, and then rolls a ball to a target. How are the two actions classified?",
      "Nonlocomotor, then manipulative",
      "Locomotor, then nonlocomotor",
      "Manipulative, then locomotor",
      "Both are locomotor because the ball travels",
      "Rotating around a fixed base is nonlocomotor. Directing an object is manipulative."
    ],
    "10",
    "Distinguish locomotor, nonlocomotor, and manipulative skills; use skill progressions and developmentally appropriate practice.",
    [
      "A learner slides sideways to a marker, bends to pick up a beanbag, then tosses it into a hoop. Classify each movement and explain the deciding feature.",
      "The slide is locomotor because it travels. The bend is nonlocomotor because the body changes shape around a base. The toss is manipulative because it controls an object."
    ]
  ],
  [
    "0008.14",
    111,
    "Perceptual Awareness and Movement Concepts",
    [],
    "Body awareness concerns parts and positions. Spatial awareness concerns personal and general space, levels, pathways and directions. Effort describes how the movement is performed, such as quick or sustained. Relationships include position relative to people or objects. A task can vary one dimension while holding the others constant.",
    "Ask learners to walk on a curved path, pause at a low level, then cross a partner’s path after the partner passes. Call out directions and use visual boundaries for safe spacing.",
    "If a learner uses “right” relative to the teacher instead of their own body, have them identify their own right side and then turn before repeating the direction.",
    [
      "Students repeat the same step first along a straight line and then along a curved line. Which feature is deliberately varied?",
      "Pathway in general space",
      "The identity of their partner",
      "Relative force in each step",
      "The part of the body starting the motion",
      "Straight and curved describe the path through space."
    ],
    "10",
    "Develop perceptual awareness through body awareness, spatial awareness, effort, directionality, and relationships in movement.",
    [
      "Design a movement path using a change of direction, a low level, and a partner relationship. Identify the evidence you would look for.",
      "For example, take two steps backward, make a low shape, then return beside a partner without touching. Direction is shown by the backward travel, level by height, and relationship by position beside the partner."
    ]
  ],
  [
    "0008.15",
    112,
    "Nutrition and Hydration Fundamentals",
    [
      "II.G.1"
    ],
    "Carbohydrates and fats can supply energy. Protein provides building blocks for growth and repair and can also supply energy. Vitamins and minerals support varied processes. Water supports hydration, temperature regulation and transport. Variety matters because food choices can contribute multiple nutrients.",
    "Use a familiar meal to identify several contributions. Beans can provide protein and carbohydrate, a vegetable can supply vitamins and minerals, and water supports hydration. The teaching aim is recognizing roles and balanced patterns over time.",
    "Avoid labeling foods or children as good or bad. Use culturally familiar examples and follow individual school health plans for allergies and dietary needs.",
    [
      "Which explanation of hydration is most accurate for an elementary class?",
      "Water helps the body regulate temperature and supports transport",
      "Water supplies most of the calories needed during exercise",
      "Water replaces every nutrient available from food",
      "Hydration matters only during organized competition",
      "Water supports essential body functions but is not an energy-yielding nutrient."
    ],
    "10",
    "Understand general nutrition principles supporting health and development: varied foods, nutrients, hydration, and balanced eating patterns.",
    [
      "Compare two culturally familiar meals to show why variety matters. Explain what hydration contributes separately.",
      "Identify several nutrient contributions in each meal. For example, grains and roots offer carbohydrate, beans or other protein foods offer building blocks for growth, and vegetables contribute various vitamins and minerals. Water supports hydration and temperature regulation."
    ]
  ],
  [
    "0008.16",
    113,
    "Connect Health, Movement, and Academic Learning",
    [],
    "An integrated lesson needs a clear academic question and an accessible movement or health target. Data from activity can connect measurement, graphing and body-system concepts. Use safe intensity, equitable choices, and individual evidence without comparing students' health or bodies.",
    "Learners choose a short accessible activity, compare breathing observations before and afterward, and explain how working muscles, breathing and circulation are connected. A class graph uses fictional or de-identified group data rather than public rankings.",
    "If the activity replaces the learning goal, ask what evidence each learner will produce. Include an equally meaningful accessible movement or observation option.",
    [
      "Which plan best integrates math and health while providing individual evidence?",
      "Learners graph a fictional activity dataset and explain a relationship using the graph",
      "Learners run longer and receive a grade based only on speed",
      "Learners copy a graph while all discussion of health is omitted",
      "Learners rank classmates publicly by body measurements",
      "Each learner interprets data and connects the result to a health concept while avoiding sensitive public comparisons."
    ],
    "10",
    "Connect health and fitness to academic subjects, daily life, and lifelong well-being.",
    [
      "Design a health and math task using a dataset and an accessible movement choice. What tells you each learner understood the connection?",
      "Graph fictional data showing activity time and breaks, and offer an accessible movement demonstration or observation. Each learner explains a pattern in the graph and one relevant health decision."
    ]
  ]
];
const nes114CaseData = {
  "0008.1": [
    [
      "Beat",
      "Two children tap the evenly spaced pulse beneath a changing drum pattern."
    ],
    [
      "Rhythm",
      "A class claps a pattern of short sounds, longer sounds, and rests."
    ],
    [
      "Tempo",
      "A conductor keeps the same pattern but moves from 76 to 104 beats per minute."
    ],
    [
      "Pitch",
      "Two whistles have equal loudness, but one tone sounds higher."
    ],
    [
      "Melody",
      "The class hums an ordered series of different pitches."
    ],
    [
      "Dynamics",
      "Singers gradually increase loudness while the beat rate remains steady."
    ],
    [
      "Form",
      "Listeners identify how an opening section returns after a contrasting middle."
    ],
    [
      "Rhythm",
      "Students use different note lengths while continuing to count the same steady four beats."
    ],
    [
      "Pitch",
      "Two bells are rung gently and cannot be distinguished by loudness, but their tones are high and low."
    ],
    [
      "Tempo",
      "A student slows the steady pulse without changing the relative lengths within the pattern."
    ],
    [
      "Form",
      "A performance has two contrasting sections, then repeats only the first."
    ],
    [
      "Dynamics",
      "A hand drum pattern becomes softer without changing its speed or note lengths."
    ]
  ],
  "0008.2": [
    [
      "Character",
      "A cautious inventor and an impatient neighbor want to solve the same problem."
    ],
    [
      "Setting",
      "The action takes place in a closed museum late at night."
    ],
    [
      "Conflict",
      "Each traveler wants the last train ticket and only one ticket remains."
    ],
    [
      "Plot",
      "Someone finds a key, tries the locked cabinet, and discovers the missing letter."
    ],
    [
      "Dialogue",
      "Two characters explain their plans to each other in spoken lines."
    ],
    [
      "Gesture",
      "An actor reaches for a hat and quickly retracts the hand to show uncertainty."
    ],
    [
      "Facial Expression",
      "An actor narrows the eyes and purses the lips without moving from the spot."
    ],
    [
      "Setting",
      "The scene takes place after a storm near a school garden."
    ],
    [
      "Conflict",
      "A character wants to tell a friend the truth but is afraid of causing hurt."
    ],
    [
      "Plot",
      "A visitor loses a ticket, seeks help and reaches the event just before closing."
    ],
    [
      "Gesture",
      "A character opens both arms silently to welcome a visitor."
    ],
    [
      "Dialogue",
      "A student writes the words the characters exchange while deciding what to do."
    ]
  ],
  "0008.3": [
    [
      "Body",
      "A dancer uses the shoulders and elbows to make an angular shape."
    ],
    [
      "Space",
      "Dancers alternate between near-floor shapes and standing on tiptoe."
    ],
    [
      "Time",
      "A sequence of steps shifts from a slow pulse to a much quicker pulse."
    ],
    [
      "Energy",
      "At equal speed, a dancer switches from smooth movement to sharp accents."
    ],
    [
      "Relationships",
      "Partners change from mirroring one another to following one behind the other."
    ],
    [
      "Movement Pattern",
      "A group repeats the sequence step, turn, pause, step, turn, pause."
    ],
    [
      "Space",
      "A performer repeats one step along a straight path and then along a zigzag."
    ],
    [
      "Time",
      "Dancers continue the same movement quality but double how long each pose is held."
    ],
    [
      "Relationships",
      "Dancers approach a partner, circle around the partner, then separate."
    ],
    [
      "Energy",
      "A reach begins strongly and becomes light while its duration stays the same."
    ],
    [
      "Body",
      "A learner makes the shape using the upper body with feet remaining planted."
    ],
    [
      "Movement Pattern",
      "Several gestures recur in the same order as a recognizable phrase."
    ]
  ],
  "0008.4": [
    [
      "Line",
      "An artist uses diagonal strokes to lead the eye across a sketch."
    ],
    [
      "Shape",
      "Several flat circles and triangles are arranged on colored paper."
    ],
    [
      "Color",
      "A poster alternates blue and orange hues of similar lightness."
    ],
    [
      "Value",
      "A wash progresses from pale gray to charcoal gray."
    ],
    [
      "Texture",
      "Crosshatching makes a smooth drawing look like rough bark."
    ],
    [
      "Form",
      "A clay construction extends in height, width and depth."
    ],
    [
      "Space",
      "A landscape uses overlap to make some trees appear farther away."
    ],
    [
      "Balance",
      "A large pale object on one side is offset by several small dark objects on the other."
    ],
    [
      "Contrast",
      "The design places light and dark tones side by side to show a strong difference."
    ],
    [
      "Emphasis",
      "A single spotlight-like circle makes one small object the first thing viewers notice."
    ],
    [
      "Value",
      "An artist keeps the hue blue and makes successive panels darker."
    ],
    [
      "Texture",
      "Clay is pressed with a comb to create a surface the viewer can feel."
    ]
  ],
  "0008.5": [
    [
      "Collage",
      "Cut pieces of paper and fabric are arranged and attached to a base."
    ],
    [
      "Relief Printing",
      "Paint is applied to a raised stamp and transferred to several sheets."
    ],
    [
      "Tableau",
      "Students freeze in a shared pose to show what happened just before a turning point."
    ],
    [
      "Ensemble Rehearsal",
      "Musicians practice coordinating entries while listening to the other parts."
    ],
    [
      "Movement Composition",
      "Learners arrange a movement phrase with a repeated opening and a contrasting ending."
    ],
    [
      "Sculpture",
      "A maker molds clay with depth and checks how it looks from several sides."
    ],
    [
      "Drawing",
      "A student uses shading and contour marks to show the shape of a bowl on a flat sheet."
    ],
    [
      "Tableau",
      "A group shows a story conflict using levels and facial expression while everyone holds still."
    ],
    [
      "Movement Composition",
      "Partners alter the pathway and timing of a phrase to communicate two different ideas."
    ],
    [
      "Collage",
      "A class selects and glues contrasting scraps to represent the parts of an ecosystem."
    ],
    [
      "Sculpture",
      "A student joins three-dimensional pieces so the object can stand on its own."
    ],
    [
      "Ensemble Rehearsal",
      "Players practice maintaining a shared beat and balancing loudness across the group."
    ]
  ],
  "0008.6": [
    [
      "Personal Expression",
      "An artist chooses colors and marks to convey a personal experience."
    ],
    [
      "Social Expression",
      "A class creates an artwork reflecting several perspectives on its shared community."
    ],
    [
      "Scientific Representation",
      "Dancers use movement level and direction to model precipitation and runoff."
    ],
    [
      "Historical Perspective",
      "Students dramatize a fictional scenario grounded in evidence about a past event."
    ],
    [
      "Artistic Criterion",
      "A reviewer describes how composition guides attention to the center of the scene."
    ],
    [
      "Content Criterion",
      "A reviewer checks whether a diagram shows energy moving from food resource to consumer."
    ],
    [
      "Audience Interpretation",
      "Peers explain what meaning they read in a performance, citing specific choices."
    ],
    [
      "Scientific Representation",
      "The class stages parts of an electric circuit so position and movement show its connections."
    ],
    [
      "Personal Expression",
      "A student uses a slow movement phrase to communicate the feeling of anticipation."
    ],
    [
      "Social Expression",
      "Students collectively design a mural using ideas that families have volunteered about their neighborhood."
    ],
    [
      "Audience Interpretation",
      "Viewers compare the clues that led them to identify the same emotion in one scene."
    ],
    [
      "Artistic Criterion",
      "A rubric scores intentional use of contrasting levels in a dance sequence."
    ]
  ],
  "0008.7": [
    [
      "Respiratory System",
      "Air moves into the lungs, where gases are exchanged with blood."
    ],
    [
      "Cardiovascular System",
      "The heart moves blood to working tissues and back toward the lungs."
    ],
    [
      "Muscular System",
      "Muscle contraction creates force that helps move a joint."
    ],
    [
      "Skeletal System",
      "Bones support the body and serve as levers for movement."
    ],
    [
      "Nervous System",
      "Sensory information is processed and movement is coordinated."
    ],
    [
      "Digestive System",
      "Food is broken down and materials are absorbed for use by the body."
    ],
    [
      "Cardiovascular System",
      "Oxygen that entered the blood is carried to the leg muscles during a brisk walk."
    ],
    [
      "Respiratory System",
      "Breathing brings fresh air to surfaces that exchange oxygen and carbon dioxide."
    ],
    [
      "Nervous System",
      "A learner sees a ball approaching and coordinates a movement to catch it."
    ],
    [
      "Muscular System",
      "Tissues contract to bend the arm at the elbow."
    ],
    [
      "Skeletal System",
      "A rigid framework protects organs and provides attachment points for muscles."
    ],
    [
      "Digestive System",
      "A process makes nutrients from food available for absorption."
    ]
  ],
  "0008.8": [
    [
      "Hand Hygiene",
      "Students wash their hands with soap and water before a classroom snack."
    ],
    [
      "Respiratory Hygiene",
      "A child covers a cough with their elbow and washes their hands afterward."
    ],
    [
      "Vaccination",
      "A family consults a qualified provider about recommended preventive immunizations."
    ],
    [
      "School Health Referral",
      "An ill student is connected to the school’s designated health contact."
    ],
    [
      "Illness Procedures",
      "Staff follow school instructions for responding to illness and contacting families."
    ],
    [
      "Communicable Illness",
      "A condition can spread from one person to another by a transmission route."
    ],
    [
      "Hand Hygiene",
      "After using the restroom a student washes before handling classroom supplies."
    ],
    [
      "Respiratory Hygiene",
      "A student uses a tissue for a sneeze and disposes of it appropriately."
    ],
    [
      "School Health Referral",
      "A teacher tells a child feeling dizzy to stop activity and follows the school’s procedure for adult care."
    ],
    [
      "Vaccination",
      "A health program explains that immunization prepares the immune system against selected diseases."
    ],
    [
      "Illness Procedures",
      "A teacher checks the school policy before advising a family about returning after symptoms."
    ],
    [
      "Communicable Illness",
      "A school lesson focuses on diseases that can pass through droplets, touch or another route."
    ]
  ],
  "0008.9": [
    [
      "Active Listening",
      "A partner restates what a peer said before replying."
    ],
    [
      "Respectful Disagreement",
      "A learner critiques an idea without criticizing the person who shared it."
    ],
    [
      "Personal Boundary",
      "A child asks before touching a peer’s belongings."
    ],
    [
      "Trusted Adult Support",
      "A child reports repeated intimidation to an identified adult."
    ],
    [
      "Equitable Participation",
      "Every member of a group has an accessible role and a turn to contribute."
    ],
    [
      "Repairing Harm",
      "A student acknowledges an action hurt someone and offers a meaningful way to make it right."
    ],
    [
      "Respectful Disagreement",
      "A learner says they interpreted a rule differently and explains why using calm words."
    ],
    [
      "Personal Boundary",
      "A student says they would prefer more space and their partner moves back."
    ],
    [
      "Active Listening",
      "A child explains both sides of a disagreement after hearing a peer’s perspective."
    ],
    [
      "Trusted Adult Support",
      "A child who feels unsafe uses the class plan to reach an adult privately."
    ],
    [
      "Equitable Participation",
      "Roles are adjusted so a student can contribute with a communication device."
    ],
    [
      "Repairing Harm",
      "After excluding a peer, a student apologizes and changes how the group assigns turns."
    ]
  ],
  "0008.10": [
    [
      "Recognize an Emotion",
      "A student notices a tight jaw and names frustration before reacting."
    ],
    [
      "Pause and Regulate",
      "A learner steps into a calm space and slows their breathing before responding."
    ],
    [
      "Choose a Safe Action",
      "A child puts down equipment and steps away from a crowded spot."
    ],
    [
      "Seek Support",
      "A student uses an agreed signal so an adult knows they need help."
    ],
    [
      "Physical Safety Routine",
      "Students check the space and place unused equipment outside the activity area."
    ],
    [
      "Emotion Versus Action",
      "A class discusses how feeling angry is understandable while pushing is unsafe."
    ],
    [
      "Recognize an Emotion",
      "A learner notices worry before a new game and describes how it feels."
    ],
    [
      "Pause and Regulate",
      "A child waits quietly for a moment before rejoining after a difficult turn."
    ],
    [
      "Seek Support",
      "A learner explains to a trusted adult that the situation is becoming more than they can manage alone."
    ],
    [
      "Choose a Safe Action",
      "A student chooses to walk away from an escalating argument."
    ],
    [
      "Physical Safety Routine",
      "Pairs check that there is enough arm space before practicing a throwing task."
    ],
    [
      "Emotion Versus Action",
      "Students distinguish the feeling of disappointment from choices they make after losing."
    ]
  ],
  "0008.11": [
    [
      "Cardiorespiratory Endurance",
      "A learner sustains a brisk movement pattern for several minutes."
    ],
    [
      "Muscular Strength",
      "A movement task emphasizes producing a large amount of force once."
    ],
    [
      "Muscular Endurance",
      "A learner makes many controlled repetitions with moderate resistance."
    ],
    [
      "Flexibility",
      "A student explores the comfortable range through which a joint can move."
    ],
    [
      "Body Composition",
      "The concept describes the proportions of fat and other tissues in the body."
    ],
    [
      "Cardiorespiratory Endurance",
      "A group maintains a steady dance activity long enough for breathing and heart rate to rise."
    ],
    [
      "Muscular Strength",
      "The activity focuses on a large force against resistance rather than repeating many times."
    ],
    [
      "Flexibility",
      "A learner practices controlled range of motion at the shoulder."
    ],
    [
      "Muscular Endurance",
      "The task asks whether students can maintain a light muscular effort over many repetitions."
    ],
    [
      "Body Composition",
      "This health-related component describes tissue proportions and cannot be determined by looking at a person."
    ],
    [
      "Cardiorespiratory Endurance",
      "A sustained accessible march targets how the heart and lungs support continuous activity."
    ],
    [
      "Muscular Endurance",
      "The goal is to hold a controlled position for a reasonable duration as muscles continue working."
    ]
  ],
  "0008.12": [
    [
      "Adjust Equipment",
      "Use a larger soft object so the learner can see and receive it more easily."
    ],
    [
      "Adjust Distance",
      "Move the partner closer without changing the intended catching technique."
    ],
    [
      "Adjust Speed",
      "Use a slower toss to give a learner more time to track the object."
    ],
    [
      "Observe Readiness",
      "Watch whether the learner keeps eyes on the object and prepares the hands."
    ],
    [
      "Increase Challenge",
      "Once several easy catches are controlled, try a slightly farther distance."
    ],
    [
      "Check Transfer",
      "Assess whether a child can use the same receiving action with a new partner."
    ],
    [
      "Adjust Equipment",
      "Offer a high-contrast ball against the background while keeping the catch task."
    ],
    [
      "Adjust Distance",
      "Bring the target within reach so the thrower can focus on release direction."
    ],
    [
      "Adjust Speed",
      "Roll an object slowly before progressing to a faster traveling object."
    ],
    [
      "Observe Readiness",
      "Notice how feet and hands respond before choosing the next challenge."
    ],
    [
      "Increase Challenge",
      "Change one task variable after the learner performs the current task consistently."
    ],
    [
      "Check Transfer",
      "After practice in place, see whether the learner can catch when positioned in a new safe space."
    ]
  ],
  "0008.13": [
    [
      "Locomotor",
      "A child gallops across a court."
    ],
    [
      "Nonlocomotor",
      "A child bends at the waist with feet steady in one spot."
    ],
    [
      "Manipulative",
      "A learner sends a ball toward a partner with an underhand motion."
    ],
    [
      "Locomotor",
      "A student hops forward from one floor marker to the next."
    ],
    [
      "Nonlocomotor",
      "A child twists the upper body around a fixed base."
    ],
    [
      "Manipulative",
      "A student catches and controls a tossed scarf."
    ],
    [
      "Locomotor",
      "A child skips around cones without handling an object."
    ],
    [
      "Nonlocomotor",
      "A learner reaches upward while remaining on one floor mark."
    ],
    [
      "Manipulative",
      "A child rolls a ball toward a floor target."
    ],
    [
      "Locomotor",
      "A group slides sideways across the activity area."
    ],
    [
      "Nonlocomotor",
      "A learner balances on one foot and changes body shape without traveling."
    ],
    [
      "Manipulative",
      "A student uses a paddle to direct an object into a marked area."
    ]
  ],
  "0008.14": [
    [
      "Body Awareness",
      "A learner identifies and moves only the left elbow."
    ],
    [
      "Spatial Awareness",
      "A class plans a curved route and maintains personal space."
    ],
    [
      "Effort",
      "A learner compares a sustained reach with a sudden reach."
    ],
    [
      "Relationships",
      "Two students move in front of and then behind one another."
    ],
    [
      "Directionality",
      "A learner makes the same step to the right and then to the left."
    ],
    [
      "Levels",
      "Students move low near the floor and then high with arms extended."
    ],
    [
      "Body Awareness",
      "A child describes the position of the knees and shoulders during a balance."
    ],
    [
      "Spatial Awareness",
      "Students decide how to travel without entering a partner's personal space."
    ],
    [
      "Effort",
      "A learner changes from gentle to strong force while repeating the same action."
    ],
    [
      "Relationships",
      "Pairs stand side by side, then face one another at the same distance."
    ],
    [
      "Directionality",
      "Each child practices moving forward and backward from a fixed spot."
    ],
    [
      "Levels",
      "A dancer repeats a shape at a high, middle and low height."
    ]
  ],
  "0008.15": [
    [
      "Carbohydrate",
      "A lesson identifies sugars and starches as nutrients that can provide energy."
    ],
    [
      "Protein",
      "A class discusses nutrients that supply amino-acid building blocks for tissues."
    ],
    [
      "Fat",
      "A learner identifies a nutrient used for energy storage and needed for absorption of certain vitamins."
    ],
    [
      "Vitamins and Minerals",
      "A label identifies nutrients such as iron and vitamin C that support body processes."
    ],
    [
      "Water",
      "During a warm activity, a student drinks to help maintain hydration."
    ],
    [
      "Variety",
      "A class plans flexible meals across several food groups and cultural traditions."
    ],
    [
      "Carbohydrate",
      "A teacher describes starch in grain foods as one source of energy."
    ],
    [
      "Protein",
      "Learners identify beans as one food that can provide building blocks used for growth."
    ],
    [
      "Fat",
      "A learner recognizes oils contain nutrients that can supply energy."
    ],
    [
      "Vitamins and Minerals",
      "A student groups calcium and vitamin D as nutrients that support bone health."
    ],
    [
      "Water",
      "A student explains that hydration helps with temperature regulation."
    ],
    [
      "Variety",
      "Students compare different meals that can meet similar nutrition goals without using the same foods."
    ]
  ],
  "0008.16": [
    [
      "Mathematics Integration",
      "Students calculate an average from fictional step counts and describe what it represents."
    ],
    [
      "Science Integration",
      "Learners explain oxygen transport using a movement scenario and a system diagram."
    ],
    [
      "Health Application",
      "Children apply hydration and safe-break routines to a recess scenario."
    ],
    [
      "Movement Access",
      "A student meets the movement goal using an adapted pace, pathway or equipment."
    ],
    [
      "Individual Evidence",
      "Each learner interprets a graph and explains one conclusion after group discussion."
    ],
    [
      "Lifelong Well-Being",
      "Students identify comfortable forms of movement they can keep doing outside class."
    ],
    [
      "Mathematics Integration",
      "A group compares durations of daily activities on a labeled bar graph."
    ],
    [
      "Science Integration",
      "A learner links the effects of activity to the interaction of heart, lungs and muscles."
    ],
    [
      "Health Application",
      "Students use a fictional case to choose a safe response in warm conditions."
    ],
    [
      "Movement Access",
      "The task offers seated or standing movement options with the same learning goal."
    ],
    [
      "Individual Evidence",
      "Each student explains a decision in an exit note or recorded response."
    ],
    [
      "Lifelong Well-Being",
      "Learners plan a realistic weekly movement routine suited to their needs and interests."
    ]
  ],
  "counting": [
    [
      "Stable Order",
      "While touching one object per word, a child says one, two, four, five."
    ],
    [
      "One-to-One Correspondence",
      "The child knows the count sequence but touches one toy twice in a scattered set."
    ],
    [
      "Cardinality",
      "After moving one counter at a time, a child can use the last number to tell how many are in the set."
    ],
    [
      "Ordinality",
      "The learner identifies the third desk from the door."
    ],
    [
      "Hierarchical Inclusion",
      "A child sees five counters as four counters and one more."
    ],
    [
      "Conservation of Number",
      "A learner recognizes the count stays eight after the same buttons are spread out."
    ],
    [
      "One-to-One Correspondence",
      "A learner assigns one cup to each plate without leaving any plate unmatched."
    ],
    [
      "Stable Order",
      "The count words are recited in a reproducible sequence every time."
    ],
    [
      "Cardinality",
      "Asked how many again, the learner states the previous final count without recounting."
    ],
    [
      "Ordinality",
      "A learner correctly says who finished second rather than how many people ran."
    ],
    [
      "Hierarchical Inclusion",
      "A student covers three of seven counters and can recognize three and four as parts of the seven."
    ],
    [
      "Conservation of Number",
      "A child knows a line of seven cubes is still seven when its spacing changes."
    ]
  ],
  "whole-teaching": [
    [
      "Concept Diagnosis",
      "The teacher asks where a learner first changes a place-value unit after seeing smaller-digit subtraction."
    ],
    [
      "Concrete Model",
      "A child exchanges a ten-rod for ten ones and explains the preserved value."
    ],
    [
      "Pictorial Model",
      "A learner sketches the same exchange with a place-value drawing once materials are removed."
    ],
    [
      "Abstract Reasoning",
      "A student substitutes a decomposition in an equation to justify the regrouping."
    ],
    [
      "Differentiation",
      "All children explain the same sum using a choice of base-ten pieces or a labeled number line."
    ],
    [
      "Mathematical Discourse",
      "The teacher asks peers to identify the same step in an open number line and a written strategy."
    ],
    [
      "Precision",
      "A student labels a division quotient as pencils per box."
    ],
    [
      "Transfer Check",
      "The learner independently explains regrouping for a different number with a zero in the tens place."
    ],
    [
      "Concept Diagnosis",
      "The teacher asks a child who reverses digits in subtraction to explain what each digit represents."
    ],
    [
      "Differentiation",
      "A class works on the same comparison while some students receive a place-value mat and others justify an anchor strategy."
    ],
    [
      "Mathematical Discourse",
      "Two groups compare which operation in their approaches represents trading ten ones for one ten."
    ],
    [
      "Precision",
      "A learner marks an estimated sum with an approximation sign and names the unit."
    ]
  ],
  "rational-teaching": [
    [
      "Diagnose the Unit",
      "A learner says 1/9 is larger than 1/4. The teacher asks how large each piece is when the wholes match."
    ],
    [
      "Compare Representations",
      "A class places a scale factor and a unit rate side by side in a ratio table and double number line."
    ],
    [
      "Match the Whole",
      "A teacher gives equal-sized strips before comparing shaded fractions."
    ],
    [
      "Distinguish the Percent Base",
      "A learner labels which original price a discount percent refers to before calculating."
    ],
    [
      "Concrete-to-Abstract Teaching",
      "Students use strips, draw an equal partition and write the equivalent common-denominator subtraction."
    ],
    [
      "Differentiate the Task",
      "One group uses counters to build repeated batches, while another solves for a fractional batch with the same ratio."
    ],
    [
      "Mathematical Discourse",
      "Peers explain where the same amount per serving is represented in both methods."
    ],
    [
      "Precision With Units",
      "A learner names a rate as dollars per ounce and keeps that direction across two comparisons."
    ],
    [
      "Independent Transfer",
      "A child corrects a new fraction sum and explains the unit without prompts from the teacher."
    ],
    [
      "Diagnose the Unit",
      "The teacher asks a child who adds denominators whether one fifth and one half are equal-sized parts."
    ],
    [
      "Distinguish the Percent Base",
      "A teacher compares 25% off two different starting prices to show why equal percentages can mean different dollar amounts."
    ],
    [
      "Differentiate the Task",
      "A warm-up uses colored counters to support a learner and a nonproportional contrast to extend the same core idea."
    ]
  ]
};
const nes114WorkbookItems = [
  [
    "0001.1",
    "A child touches each of seven counters once, says the numbers 1 through 7, then answers “seven” when asked how many. Which principle is most directly shown by the final answer?",
    "Cardinality",
    "Ordinality",
    "Compensation",
    "Conservation of length",
    "Cardinality: the last number named represents the total quantity. One-to-one correspondence is shown by touching each counter once, but the question specifically asks about the final answer."
  ],
  [
    "0001.11",
    "A student computes 404 − 178 as 374 by subtracting the smaller digit from the larger digit in each column. Which instructional response best addresses the misconception?",
    "Model regrouping using base-ten blocks and connect it to written notation",
    "Memorize the answer",
    "Practice timed subtraction",
    "Teach that subtraction is commutative",
    "Model regrouping of hundreds and tens to establish equivalent quantities before subtraction. The result is 226. Timed practice alone would not address the place-value misconception."
  ],
  [
    "0001.8",
    "A student solves 19 × 7 as (20 × 7) − (1 × 7). Which property most directly justifies the strategy?",
    "Distributive property",
    "Associative property of addition",
    "Identity property",
    "Commutative property of division",
    "The distributive property applies multiplication to a difference: (20 − 1) × 7 = 140 − 7 = 133."
  ],
  [
    "0002.12",
    "A student claims 2/7 + 3/7 = 5/14. Which representation best illustrates the misconception?",
    "A fraction strip partitioned into seven equal parts with five shaded",
    "A place-value chart showing tens and ones",
    "A line graph of temperature",
    "A multiplication table of prime numbers",
    "With a common denominator, the parts already have the same size; five of seven parts are shaded, so the sum is 5/7. Adding denominators changes the unit incorrectly."
  ],
  [
    "0002.8",
    "A recipe uses 3 cups of flour for 8 servings. At the same rate, how much flour is needed for 20 servings?",
    "7.5 cups",
    "6 cups",
    "8 cups",
    "12 cups",
    "The scale factor is 20 ÷ 8 = 2.5; 3 × 2.5 = 7.5 cups. A ratio table or double number line makes multiplicative scaling visible."
  ],
  [
    "0003.4",
    "A class notices that a growing pattern has 5 tiles at stage 1, 8 at stage 2, and 11 at stage 3. Which rule gives the number of tiles at stage n?",
    "3n + 2",
    "n + 4",
    "5n",
    "2n + 3",
    "The number increases by 3 per stage; substituting n = 1, 2, and 3 yields 5, 8, and 11."
  ],
  [
    "0003.3",
    "Which number is the least common multiple of 12 and 18?",
    "36",
    "6",
    "24",
    "216",
    "12 = 2² × 3 and 18 = 2 × 3², so their least common multiple is 2² × 3² = 36. Six is the greatest common factor."
  ],
  [
    "0004.5",
    "A rectangular playground is 8 meters long and 5 meters wide. A drawing doubles both side lengths. How does the area of the drawn rectangle compare with the original rectangle?",
    "It quadruples",
    "It doubles",
    "It triples",
    "It stays the same",
    "The original area is 40 square meters; the scaled dimensions are 16 and 10, yielding 160 square meters. The area is multiplied by the square of the scale factor."
  ],
  [
    "0004.7",
    "A data set contains 3, 4, 4, 5, and 19. Which measure best represents a typical value when the extreme value should exert minimal influence?",
    "Median",
    "Mean",
    "Range",
    "Maximum",
    "The median is 4 and is less affected by the extreme value 19 than the mean, which is 7. Range and maximum measure other aspects of the data."
  ],
  [
    "0004.12",
    "A bag contains 3 red counters and 5 blue counters. If one counter is chosen at random, what is the probability of choosing red?",
    "3/8",
    "3/5",
    "5/8",
    "1/3",
    "There are 3 favorable outcomes out of 8 equally likely counters. A simulation could approximate this theoretical probability over repeated draws with replacement."
  ],
  [
    "0005.8",
    "A plant investigation compares seedlings grown with different amounts of light. Which procedure best supports a fair test of light's effect?",
    "Keep other relevant conditions the same and vary light exposure",
    "Change both water and light",
    "Use different plant species in each condition",
    "Observe only the tallest plant",
    "Varying one independent variable while controlling other relevant factors supports a clearer causal interpretation. Repeated measurements and multiple seedlings strengthen the evidence."
  ],
  [
    "0005.6",
    "In a grassland food web, a drought substantially reduces the abundance of grasses. Which change is most directly predicted?",
    "Reduced available energy for grass-eating herbivores",
    "Greater food availability for grass-eating herbivores",
    "Immediate disappearance of all decomposers",
    "Consumers begin producing their own food",
    "Grass is a producer supplying food energy to herbivores. Lower producer abundance can reduce available food and affect higher trophic levels."
  ],
  [
    "0006.2",
    "Which explanation best accounts for the seasons in the Northern Hemisphere?",
    "Earth's axial tilt changes the angle and duration of sunlight during its orbit",
    "Earth's changing distance from the sun is the main cause",
    "The moon blocks sunlight every winter",
    "Earth rotates more slowly in summer",
    "Axial tilt affects sunlight angle and day length as Earth orbits the sun. Seasonal changes are not primarily caused by distance from the sun."
  ],
  [
    "0006.3",
    "Which process best explains sediments settling in a river delta?",
    "Deposition",
    "Condensation",
    "Melting",
    "Photosynthesis",
    "As water slows, it loses the capacity to transport some sediments, which settle and accumulate. Weathering breaks material down; erosion transports it."
  ],
  [
    "0007.2",
    "Which classroom observation provides the strongest evidence of a chemical change?",
    "Iron develops rust",
    "Ice melts",
    "Paper is cut",
    "Water evaporates",
    "Rust formation produces a new substance through a chemical reaction. Melting, cutting, and evaporation change physical form or state without forming a new substance."
  ],
  [
    "0007.3",
    "Students use identical toy cars on a ramp covered with different materials. On rougher material, the cars generally travel a shorter distance. Which force best explains the difference?",
    "Greater friction",
    "Greater magnetism",
    "Reduced gravity",
    "Increased electrical current",
    "Friction opposes motion and can cause the car to lose kinetic energy more quickly. Comparing surface materials while holding other conditions constant investigates the effect."
  ],
  [
    "0008.4",
    "A class observes a painting in which a brightly colored shape draws attention against a muted background. Which visual arts principle most directly describes the resulting focal point?",
    "Emphasis",
    "Tempo",
    "Plot",
    "Pitch",
    "Emphasis directs the viewer's attention to a focal point; color contrast is one technique that creates emphasis."
  ],
  [
    "0008.13",
    "Which activity is most directly intended to develop a manipulative movement skill?",
    "Throwing a soft ball at a target",
    "Hopping across marked spaces",
    "Twisting in place",
    "Balancing on one foot",
    "Throwing involves controlling an object. Hopping is locomotor; twisting and stationary balancing are nonlocomotor/stability activities."
  ],
  [
    "0008.11",
    "Which fitness component is most directly developed by appropriately paced, sustained aerobic activity?",
    "Cardiorespiratory endurance",
    "Flexibility",
    "Reaction time",
    "Balance",
    "Cardiorespiratory endurance is the capacity of the heart, lungs, and circulatory system to support sustained physical activity."
  ],
  [
    "0008.10",
    "Which classroom practice is most appropriate for supporting elementary students' emotional health?",
    "Teach students to identify feelings, use safe coping strategies, and seek help from trusted adults",
    "Require students to suppress difficult feelings",
    "Compare students' emotional responses publicly",
    "Remove all opportunities for students to work collaboratively",
    "Age-appropriate emotional literacy, constructive coping, and access to trusted support promote healthy interpersonal and self-management skills."
  ]
];
const nes114TeachingItems = {
  "0001.1": [
    [
      "Fifteen cubes are arranged in a line. Which question directly tests ordinality?",
      "Which cube comes just before the fifth cube?",
      "How many cubes are in the whole line?",
      "Do the cubes still total fifteen when spread out?",
      "Can you split the cubes into groups of ten and five?",
      "Ordinality concerns the position of a member within an ordered collection."
    ],
    [
      "A teacher covers one cube in a seven-cube tower and asks why the rest is six. What does the task make visible?",
      "The six-cube subcollection is included within the seven-cube whole",
      "A cube gains value when the tower is taller",
      "The seven-cube total becomes six when covered",
      "The sequence of counting words changes with height",
      "Hierarchical inclusion concerns smaller quantities contained within a larger quantity."
    ],
    [
      "Which student demonstrates stable count order without demonstrating one-to-one correspondence?",
      "Says the words in sequence but double touches two tiles",
      "Touches every tile once and consistently skips six",
      "Counts all items accurately and gives the total",
      "Names the first and last tile without saying number words",
      "The sequence is intact, but individual pieces received more than one word."
    ]
  ],
  "0001.2": [
    [
      "A learner stops at eight in a scattered set and cannot remember which tiles were touched. Which follow-up would diagnose the source before reteaching?",
      "Ask them to count a fixed line of the same tiles while moving each counted tile aside",
      "Say the correct total every time without watching",
      "Give them fewer tiles and recite the numbers for them",
      "Ask them to compare written numerals without counters",
      "Organizing the tiles makes it possible to observe coordination of count words and individual pieces."
    ],
    [
      "A learner accurately counts five blocks in two arrangements but guesses that a widely spaced row has more before counting. What does the combined evidence suggest?",
      "They can enumerate each set and still need work on conservation of number",
      "They lack stable count order because the count is always five",
      "They understand ordinality but cannot match words to objects",
      "They cannot enumerate because the sets were spaced differently",
      "Accurate counting coexists with a visual-spacing misconception. The teacher should compare matched sets without adding objects."
    ],
    [
      "A child gives the correct total immediately but names the “fourth” counter as all four counters on the right. What should the teacher target?",
      "Distinguishing a position from a quantity",
      "Repeating the count sequence faster",
      "Subtracting four from the total",
      "Writing numerals in expanded form",
      "The child is confusing an individual ordinal position with a cardinal number of objects."
    ]
  ],
  "0001.10": [
    [
      "A learner answers 403 − 186 = 383 and says “the larger digit comes first.” Which interpretation fits the work?",
      "The learner applies a digit-by-digit rule without preserving the original place-value subtraction",
      "The learner has completed a correct regrouping across a zero",
      "The learner intentionally gives an approximate result",
      "The learner uses counting on and then checks with addition",
      "The rule reverses digits within places and fails to preserve the overall quantity."
    ],
    [
      "A student’s written steps are valid but the learner records 316 instead of 361 at the end. What best distinguishes a transcription mistake from a conceptual one?",
      "Ask the learner to read back the units and check the result with an inverse operation",
      "Assume the learner cannot subtract with regrouping",
      "Replace all written work with a timed drill",
      "Reteach multiplication before asking about the difference",
      "A targeted read-back and inverse check show whether the intermediate reasoning was understood."
    ],
    [
      "Two learners give the same wrong answer but different explanations. What should the teacher examine?",
      "The first unsupported move in each explanation",
      "The final digit shared by their answers",
      "Which learner wrote fewer steps",
      "Whether the written work used the same pencil color",
      "Different misunderstandings can lead to the same answer. The reasoning reveals the appropriate response."
    ]
  ],
  "0001.11": [
    [
      "After a learner models 510 − 276 with blocks, which next representation most clearly connects to the notation?",
      "Draw the same base-ten exchanges and label the hundreds, tens and ones before subtracting",
      "Draw only the final answer and omit the starting units",
      "Erase the record and introduce a different operation",
      "Trace the digits of the subtraction without changes or labels",
      "A drawing that records each exchange bridges the concrete model and algorithm."
    ],
    [
      "A child exchanges one hundred flat for ten ten-rods. Which prompt most directly checks the principle of equivalence?",
      "How many ones do the flat and the ten rods each represent?",
      "Can you find ten objects with a matching color?",
      "Which piece takes up more space on the desk?",
      "Can you copy the new stack without touching it?",
      "Each representation must be linked to a quantity of 100 ones, which is invariant under the trade."
    ],
    [
      "A class models a valid trade in 602 − 183. What is the best follow-up before removing the materials?",
      "Ask learners to explain a different regrouping with a sketch and labels",
      "Repeat the same demonstration at faster speed",
      "Switch to guessing the final digit from answer choices",
      "Teach that borrowing always changes the number being subtracted from",
      "An independent representation in a new case tests conceptual transfer."
    ]
  ],
  "0001.12": [
    [
      "A learner succeeds with place-value pieces but struggles to explain how they relate to symbols. What support preserves the target?",
      "Ask the learner to draw and label each exchange alongside the original expression",
      "Change the task to copying the answer without explaining",
      "Require the class to stop using all representations",
      "Replace the task with memorizing isolated facts",
      "The labeled drawing makes an explicit bridge while keeping the same operation and reasoning goal."
    ],
    [
      "Which extension is appropriate for a learner who efficiently finds 298 + 135?",
      "Ask which nearby addend adjustments work and why their corrections preserve the sum",
      "Give fifteen equivalent problems with no reasoning prompt",
      "Require the learner to copy a base-ten drawing and stop",
      "Move the learner to another topic before discussing their method",
      "Generalizing the adjustment increases reasoning while preserving the target."
    ],
    [
      "Two learners solve the same problem with different supports. What common evidence should the teacher collect?",
      "An explanation of how the representation accounts for every whole-number quantity",
      "An identical number of drawn marks",
      "The same speed of completion",
      "Use of the same physical object on both desks",
      "The evidence is understanding of the quantities and reasoning, independent of the chosen support."
    ]
  ],
  "0001.13": [
    [
      "After silent problem-solving time, what grouping step best supports mathematical discussion?",
      "Invite partners to compare a labeled diagram and equation, then explain one matching step",
      "Pick the first group to finish as the only presenter",
      "Have one learner solve each group's problem for everyone",
      "Ask teams to share numbers without showing how they computed them",
      "Comparing representations with labeled intermediate steps shows individual and group reasoning."
    ],
    [
      "A candidate uses a different but sound representation from the one the teacher expected. Which response strengthens the discussion?",
      "Ask peers to connect the representation to the same operation in their method",
      "Require the learner to erase the work and copy the model",
      "Accept the answer without asking about reasoning",
      "Tell the learner to give a shorter answer next time",
      "A valid alternative is an opportunity to connect the structure of the problem across methods."
    ],
    [
      "Which exit task checks whether each student understood a group's strategy?",
      "Have each explain one operation and its unit in a new but parallel context",
      "Record that the group presented a correct total",
      "Give the group leader the only written response",
      "Ask students to select the most colorful diagram",
      "Individual explanations in a parallel context provide evidence of transfer."
    ]
  ],
  "0001.14": [
    [
      "Which sentence best uses a quotient with its unit after solving 54 bottles ÷ 6 bottles per crate?",
      "There are nine full crates",
      "There are nine bottles in each crate",
      "There are nine bottles in all",
      "There are nine bottles per crate remaining",
      "The divisor is bottles per crate, so the quotient counts crates."
    ],
    [
      "A student estimates that 39 × 21 is 800 by rounding both factors. Which notation is appropriate?",
      "39 × 21 ≈ 800",
      "39 × 21 = 800 exactly",
      "39 + 21 = 800",
      "39 × 21 < 800 because all rounding is upward",
      "The estimated products use nearby factors, 40 × 20. An approximation sign preserves the difference from the exact product of 819."
    ],
    [
      "What is precise about the two sevens in 717?",
      "The left 7 represents 700 and the right 7 represents 7",
      "The two 7s have the same place value because the symbol matches",
      "The left 7 always represents seven tens",
      "The right 7 represents seven hundreds",
      "The digit symbol is the same but its contribution differs according to place."
    ]
  ],
  "0002.10": [
    [
      "A class wants to compare annual growth from a fixed fee and a per-unit charge. Which model makes initial amounts and constant rate visible together?",
      "An input-output table and corresponding line graph with labeled axes",
      "A single area grid without a time scale",
      "A shaded circle with no corresponding amounts",
      "An ordered list of solution strategies with no values",
      "A table and graph show paired values, starting amounts, and change for equal input steps."
    ],
    [
      "Which model shows 3/4 of 2/3 as an overlap of two selections of the same whole?",
      "A rectangular area grid with rows and columns shaded in two directions",
      "An unordered list of decimal names",
      "A bar graph of student preferences",
      "A table of unrelated unit prices",
      "An area grid shows both partitions and the common shaded area."
    ],
    [
      "Students compare 7/8 with 5/6. Which representation supports magnitude comparison most directly?",
      "Align both amounts on a single number line with common 0 and 1",
      "Shade fractions on visibly different sized paper without labels",
      "Mark fractions by comparing just their numerators",
      "Use a ratio table without keeping a common unit",
      "A shared number line anchors the amounts against the same whole and benchmarks."
    ]
  ],
  "0002.11": [
    [
      "A student says 2/5 equals 2/10 because both use two pieces. What evidence should the teacher collect?",
      "Ask the learner to build both fractions on equal-sized strips and explain each piece size",
      "Ask the learner to count aloud to ten more quickly",
      "Give two strips of different whole lengths and ignore the scale",
      "Teach a multiplication algorithm without showing the pieces",
      "The claim treats the numerator as sufficient. Equal strips reveal what the different denominators mean."
    ],
    [
      "A student writes 0.6 × 0.3 = 1.8. Which diagnosis is most directly worth checking?",
      "Whether the learner understands the product of two positive numbers less than one as a scaling down",
      "Whether the learner knows the name of a polygon",
      "Whether the learner always knows the decimal point position in money",
      "Whether the learner has memorized all of the seven-times facts",
      "The product exceeds both factors, suggesting the learner may have misplaced the decimal and not used a magnitude check."
    ],
    [
      "Which question best distinguishes confusion about the percent base from an arithmetic mistake?",
      "What original quantity does your 15% describe?",
      "Would another calculator produce the same digits?",
      "Can you round both numbers to integers?",
      "Which step was written last on your page?",
      "Naming the reference quantity isolates interpretation before computation."
    ]
  ],
  "0002.12": [
    [
      "A class models 0.4 + 0.35 on a hundred grid. What next step best connects the model to the symbolic operation?",
      "Label 40 and 35 hundredths, then combine them as 75 hundredths",
      "Count each decimal’s last digit without naming its unit",
      "Color two grids of different sizes and compare the darker one",
      "Write 39 hundredths because the digits 4 and 35 are combined",
      "Renaming 0.4 as 40 hundredths supports combining equal units."
    ],
    [
      "Which action makes 2/3 − 1/6 possible on equal fraction strips?",
      "Repartition each third into two sixths, then remove one sixth",
      "Cut one of the whole strips in half and keep its new length as one",
      "Change the subtraction to adding the two denominators",
      "Ignore the unshaded part of each strip and compare colors",
      "Repartitioning changes the labels and part count without changing the amount represented."
    ],
    [
      "A student relies on a ratio table to scale a recipe. What is a good next representation?",
      "Record how both paired amounts change by the same factor and write that relationship symbolically",
      "Remove labels and practice only column addition",
      "Replace the paired quantities with a single shaded fraction",
      "Keep the table and provide every new pair",
      "Naming and then recording the shared scale factor links the table to general proportional reasoning."
    ]
  ],
  "0002.13": [
    [
      "A learner can build two batches with counters but cannot find the amount for half a batch. Which intermediate support fits?",
      "Show one complete batch on a ratio table and partition both amounts in half",
      "Ask the learner to memorize double the original amounts",
      "Let the learner halve only one ingredient",
      "Replace proportions with rounding whole numbers",
      "Both quantities must scale by the same factor, including fractional factors."
    ],
    [
      "Which task adds challenge while preserving comparison of unit rates?",
      "Compare package prices with different units and convert both to a shared unit",
      "Assign a page of unrelated geometry names",
      "Grade the learners only on how fast they divide",
      "Have the learners compare any two sticker prices without quantities",
      "Common units increase reasoning demand without changing the goal of comparing rates."
    ],
    [
      "Which choice keeps one target for students using a double number line and students using equations?",
      "Ask both to justify that scaling preserves the rate and to label the quantities",
      "Accept a diagram from one group without any explanation",
      "Give the groups different topics and compare speed",
      "Require the equation group to skip showing its reasoning",
      "Both representations should produce comparable evidence about the invariant rate."
    ]
  ],
  "0002.14": [
    [
      "Two students compare fraction sizes with different reasoning. Which question best moves their discussion forward?",
      "Where do both of your comparisons use the same whole or benchmark?",
      "Whose answer should count as correct first?",
      "Which partner drew more objects?",
      "Which fraction has the most total digits?",
      "The comparison must share a whole or benchmark across representations."
    ],
    [
      "A group scales a recipe with a double number line while another uses unit rates. What should learners explain to each other?",
      "How the amount for one serving appears in both methods",
      "Which method uses fewer marks",
      "Why a ratio never needs units",
      "Why a longer written explanation always indicates understanding",
      "The unit rate connects the two valid strategies rather than merely comparing their appearance."
    ],
    [
      "What independent check should follow a group discussion about percent discounts?",
      "Each learner applies the same reasoning to a new price and identifies the original base",
      "The group repeats its original answer in unison",
      "One volunteer silently copies the completed work",
      "Each learner chooses the discount with the largest printed numerals",
      "A fresh problem with an identified base reveals understanding for each candidate."
    ]
  ],
  "0002.15": [
    [
      "A survey proportion changes from 40% to 50%. Which description is precise?",
      "An increase of 10 percentage points, or a 25% relative increase",
      "An increase of 10 percentage points, or a 10% relative increase",
      "An increase of 25 percentage points because 50 divided by 40 is 1.25",
      "An increase of 50% because 50% is the ending proportion",
      "The absolute difference is ten points and the relative difference is 10/40 = 25%."
    ],
    [
      "Two ratios are described as “three to four” with the quantities in reverse order across the drawings. What needs correction?",
      "Name and preserve which quantity is first and which quantity is second",
      "Simplify both ratios by dividing each value by four",
      "Use an approximation sign instead of naming the quantities",
      "Change the larger quantity into a percent without a base",
      "The order and units determine what an equal pair of numerals means."
    ],
    [
      "Which is the most precise interpretation of 0.28 in a picture where one square represents one whole?",
      "Twenty-eight hundredths of the stated whole",
      "Twenty-eight wholes divided into no parts",
      "Twenty-eight tenths of the square",
      "Twenty-eight percent more than the full square",
      "The digits represent 2 tenths plus 8 hundredths, or 28 hundredths of the whole."
    ]
  ]
};

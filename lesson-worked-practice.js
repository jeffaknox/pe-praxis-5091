"use strict";

const lessonWorkedCases = {
  "praxis-5003/I.A.2": {
    "title": "Trade a Unit and Keep the Value",
    "questions": [
      {
        "prompt": "A bakery has 4 crates of 100 wrappers, 18 packs of 10, and 6 loose wrappers. What is the normal place-value form after trading one group?",
        "options": [
          "586",
          "4186",
          "486"
        ],
        "explanations": [
          "Eighteen tens are one hundred and eight tens. Add that hundred to the original four.",
          "The count 18 cannot occupy the tens place as two digits.",
          "This drops the hundred made by exchanging ten packs."
        ]
      },
      {
        "prompt": "A student shows 205 as 1 hundred and 105 ones for a subtraction. How can those ones be represented with the fewest rods and cubes?",
        "options": [
          "10 tens and 5 ones",
          "1 ten and 5 ones",
          "10 tens and 50 ones"
        ],
        "explanations": [
          "One hundred ones can be traded into ten rods, leaving five ones. The other hundred stays in place.",
          "One rod represents only ten of the 105 ones.",
          "Five ones stay as five. There is no additional exchange of five for fifty."
        ]
      }
    ],
    "steps": [
      "A supply room has 2 hundred flats, 13 ten-rods, and 7 unit cubes.",
      "Trade exactly 10 of the ten-rods for 1 hundred flat. Both sides of the trade have value 100.",
      "Three rods remain. Read the model as 3 hundreds, 3 tens, and 7 ones, or 337."
    ],
    "error": [
      "A learner writes 2,137 by putting the counts side by side.",
      "Ask the learner to exchange ten rods physically, then write 200 + 130 + 7 and 300 + 30 + 7. Check both totals before moving to the digit form."
    ],
    "model": "regroup"
  },
  "praxis-5003/I.B.5": {
    "title": "Connect Partial Products to an Array",
    "questions": [
      {
        "prompt": "A 26-by-15 seating grid has been partitioned into 20 and 6 rows and 10 and 5 columns. The learner has accounted for 200, 60, and 30 seats. Which part is missing?",
        "options": [
          "20 × 5",
          "6 × 5",
          "26 × 5"
        ],
        "explanations": [
          "Two of the recorded products use the 6 rows. The only uncounted intersection is 20 rows by 5 columns.",
          "Those 30 seats are already counted.",
          "That includes 6 × 5 again, so its seats would be counted twice."
        ]
      },
      {
        "prompt": "A shop estimates 19 stacks of 48 cards as 20 × 48. Which adjustment gives the exact total?",
        "options": [
          "Subtract 48",
          "Subtract 20",
          "Subtract 1"
        ],
        "explanations": [
          "Increasing the number of stacks by one adds one entire stack of 48 cards.",
          "20 is the adjusted number of stacks. It is not the number of cards in the extra stack.",
          "The change is one group rather than one card."
        ]
      }
    ],
    "steps": [
      "Find 34 × 17 with a rectangle. One side splits into 30 and 4. The other splits into 10 and 7.",
      "Trace all intersections: 30 × 10, 30 × 7, 4 × 10, and 4 × 7.",
      "The four areas are 300, 210, 40, and 28. They cover the rectangle once and total 578."
    ],
    "model": "array",
    "error": [
      "A learner finds 30 × 10 and 4 × 7 only.",
      "Shade the two omitted regions in a different pattern and ask which length meets which width. Then have the learner check that the four regions cover the entire model."
    ]
  },
  "praxis-5003/I.B.12": {
    "title": "Match a Fraction Operation to the Units",
    "questions": [
      {
        "prompt": "A pump dispenses ⅔ liter per minute for ¾ minute. Which quantity is wanted?",
        "options": [
          "½ liter",
          "⅞ minute",
          "17/12 liters"
        ],
        "explanations": [
          "Multiply the rate by elapsed time. The minutes cancel, and the remaining unit is liters.",
          "The question asks for a volume, not a time. Multiply liters per minute by minutes.",
          "Adding the values treats a time and a rate as if they were both volumes."
        ]
      },
      {
        "prompt": "A 1½-liter pitcher fills three identical jars to the same level. Which equation gives the amount in one jar?",
        "options": [
          "1½ ÷ 3 = ½ liter",
          "1½ ÷ ½ = 3 liters",
          "1½ × 3 = 4½ liters"
        ],
        "explanations": [
          "The number of groups is known. Divide the total volume by three to obtain the amount per group.",
          "This counts groups of a given size rather than finding their size, and the result does not have units of liters.",
          "Multiplying replicates the entire pitcher volume for each jar."
        ]
      }
    ],
    "steps": [
      "A maker has ¾ meter of elastic and wants pieces of length ⅛ meter. Ask what one piece represents before calculating.",
      "Draw one meter as eight equal intervals. Three quarters occupies six of those intervals, so six pieces of the target size fit.",
      "Write ¾ ÷ ⅛ = 6 pieces. The answer counts pieces rather than measuring length."
    ],
    "error": [
      "A learner multiplies ¾ by ⅛ because both numbers are fractions.",
      "Ask the learner to show one piece and count how many fit. Compare this with taking one eighth of some elastic, which gives a smaller length."
    ]
  },
  "praxis-5003/I.B.18": {
    "title": "Line Up the Wholes Before Comparing",
    "questions": [
      {
        "prompt": "Which statement correctly compares 7/10 with ⅔ of equal-length ribbon?",
        "options": [
          "7/10 is larger by 1/30.",
          "⅔ is larger by 1/10.",
          "They are equal because both are greater than one half."
        ],
        "explanations": [
          "Write 7/10 as 21/30 and ⅔ as 20/30.",
          "The unit thirds are larger, but there are fewer of them. Compare in the same unit.",
          "A benchmark locates both values but does not show that they coincide."
        ]
      },
      {
        "prompt": "One student shades 3/6 of a 24-centimeter strip. Another shades 4/8 of a 16-centimeter strip. What is equal?",
        "options": [
          "The fraction of each strip, but not the shaded length.",
          "Both the fraction and the shaded length.",
          "The shaded lengths, but not the fractions."
        ],
        "explanations": [
          "Each fraction equals one half, but the shaded lengths are 12 and 8 centimeters.",
          "Equal fractions give equal lengths only when the wholes have equal lengths.",
          "The fractions represent equal portions of different wholes, rather than equal measured lengths."
        ]
      }
    ],
    "steps": [
      "Use two paper strips of the same length. Mark ¾ on one and ⅚ on the other.",
      "Split both strips into twelfths without changing their lengths. The shaded parts become 9/12 and 10/12.",
      "Same-size pieces make the comparison meaningful. ⅚ is one twelfth larger than ¾."
    ],
    "error": [
      "A learner says ¾ is larger because quarters are larger than sixths.",
      "Keep the observation about unit fractions, then count how many of the larger and smaller pieces are used. Verify the resulting lengths on aligned strips."
    ],
    "model": "fractions"
  },
  "praxis-5003/II.B.1": {
    "title": "Undo Operations on a Balance",
    "questions": [
      {
        "prompt": "A theater charges the same ticket price for each of four children, plus a single $6 order fee. The total is $38. Which first transformation keeps 4t + 6 = 38 equivalent?",
        "options": [
          "4t = 32",
          "4t = 38",
          "t + 6 = 9.50"
        ],
        "explanations": [
          "Subtract the single fee from both sides before dividing among four tickets.",
          "This removes six from one side only.",
          "Dividing by four must divide every term, including the fixed fee."
        ]
      },
      {
        "prompt": "A student writes 2(x + 3) = 24, then 2x + 3 = 24. How can the student repair the reasoning?",
        "options": [
          "Use two groups of x + 3, so the expansion is 2x + 6.",
          "Use 2x + 3 because the bracket only marks the number next to x.",
          "Subtract 3 from the right side before expanding and keep the left side the same."
        ],
        "explanations": [
          "The factor multiplies the entire group. Solving then gives x = 9.",
          "Parentheses group both addends, so both must be counted twice.",
          "Subtracting on only one side changes the equation."
        ]
      }
    ],
    "steps": [
      "Represent 3x + 4 = 19 with three identical covered cups and four unit counters on the left, and nineteen counters on the right.",
      "Remove four counters from each side. Three cups now balance fifteen counters.",
      "Share the fifteen counters into three equal groups. One cup holds five. Substitute 5 to verify that both original sides equal 19."
    ],
    "error": [
      "A learner removes four counters on the left only.",
      "Ask which side now has less value. Restore the balance by making the same removal on both sides, then read the resulting equation aloud."
    ],
    "model": "balance"
  },
  "praxis-5003/III.A.2": {
    "title": "Rotate the Drawing and Keep the Angle",
    "questions": [
      {
        "prompt": "A protractor gives direction readings of 18° and 132° for two rays from the same vertex. What is the smaller angle?",
        "options": [
          "114°, which is obtuse.",
          "132°, which is obtuse.",
          "150°, which is obtuse."
        ],
        "explanations": [
          "Subtract the readings. The result lies between 90° and 180°.",
          "132° is only the reading of one ray against the scale’s zero line.",
          "Adding the two indicated directions does not find their separation."
        ]
      },
      {
        "prompt": "A book unfolded flat makes a straight angle at a corner view of its spine. The entire book is tilted upward while remaining fully flat. What classification still applies?",
        "options": [
          "Straight, because the two rays remain opposite.",
          "Right, because the spine has been lifted.",
          "Obtuse, because the book is now above the table."
        ],
        "explanations": [
          "A rigid tilt changes absolute orientation without changing the 180° opening.",
          "The tilt does not create a quarter-turn opening between the rays.",
          "The table provides an external reference, not a ray of the angle being measured."
        ]
      }
    ],
    "steps": [
      "Start with the angle between a compass ray pointing east and one pointing north. Its smaller opening is a quarter turn, or 90°.",
      "Turn the entire drawing 35° without moving either ray relative to the other. The rays point elsewhere, but their separation is still a quarter turn.",
      "Extend both rays with a ruler. The opening still has the same measure because the direction difference, not the drawn length, defines it."
    ],
    "error": [
      "A learner calls all tilted corners acute.",
      "Place a tracing of a right angle over the tilted corner to match the vertex and one ray. Check whether the second rays coincide, then compare the angle with a slightly wider opening."
    ],
    "model": "angles"
  },
  "praxis-5003/III.F.6": {
    "title": "Check the Scale Before Judging the Change",
    "questions": [
      {
        "prompt": "A graph starts at 180 library loans. Its plotted values are 190 on Monday and 200 on Tuesday. What actually changed?",
        "options": [
          "Ten more loans, an increase of about 5.3%.",
          "Loans doubled.",
          "Ten more loans, an increase of 50%."
        ],
        "explanations": [
          "The increase is 10 relative to the original 190, not relative to a cropped bar.",
          "The drawn heights above 180 double, but the actual counts do not.",
          "The percent must use the actual first count as denominator."
        ]
      },
      {
        "prompt": "A tally lists categories Tree 12, Shrub 7, and Grass 5. The graph shows Tree 12, Shrub 7, and Grass 8. What is the first correction?",
        "options": [
          "Change the Grass value to 5 and verify the new total of 24.",
          "Start the graph at 3 so the Grass bar appears shorter.",
          "Add 3 to the tally because the graph is easier to read."
        ],
        "explanations": [
          "The record is the stated source. Confirm the values match before interpreting the display.",
          "Changing the axis does not correct the encoded data value.",
          "Legibility does not establish which value is accurate."
        ]
      }
    ],
    "steps": [
      "A club counted 48 visitors in week one and 52 in week two. A bar display begins at 46, making its visible heights 2 and 6.",
      "Read the actual values at the bar tops. The difference is 52 − 48 = 4 people, not a tripling of attendance.",
      "For bar lengths meant to encode magnitude, redraw from zero. A table can also make the actual counts easy to compare."
    ],
    "error": [
      "A learner divides visible bar heights and reports a 200% increase.",
      "Ask which quantity the calculation describes. Compare 4 to the original 48 visitors, giving about 8.3%, and distinguish that comparison from the cropped drawing."
    ],
    "evidence": {
      "caption": "Original attendance record",
      "header": [
        "Week",
        "Visitors"
      ],
      "rows": [
        [
          "One",
          "48"
        ],
        [
          "Two",
          "52"
        ]
      ]
    }
  },
  "nes-114/0002.5": {
    "title": "Read Decimal Digits in Matching Units",
    "questions": [
      {
        "prompt": "Which relation compares water marks 1.09 L and 1.1 L correctly?",
        "options": [
          "1.09 is lower by 0.01 liter.",
          "1.09 is higher because it has more digits.",
          "The marks are equal because each rounds to one whole."
        ],
        "explanations": [
          "One tenth is ten hundredths. Subtract 1.09 from 1.10.",
          "More digits to the right of the decimal can indicate precision, without indicating a greater value.",
          "Sharing a rounded whole does not make adjacent hundredths identical."
        ]
      },
      {
        "prompt": "A student gets 0.8 − 0.47 = 0.39. Which model corrects the place error?",
        "options": [
          "Trade 8 tenths for 80 hundredths and remove 47 hundredths.",
          "Trade 8 tenths for 8 hundredths and remove 47 hundredths.",
          "Treat the first value as 0.08 before subtracting."
        ],
        "explanations": [
          "The matched units make 80 − 47 = 33 hundredths visible.",
          "Each tenth contains ten hundredths. Trading into a smaller unit increases the unit count.",
          "Adding a zero before the 8 changes its place and value."
        ]
      }
    ],
    "steps": [
      "A baker records 0.6 kg on one scale and 0.58 kg on another. Compare the amounts without comparing the digit strings.",
      "Write 0.6 as 0.60. Six tenths can be traded for sixty hundredths in a same-size decimal grid.",
      "Compare 60 hundredths with 58 hundredths. The first amount is larger by 2 hundredths of a kilogram."
    ],
    "error": [
      "A learner says 0.58 is larger because 58 is greater than 6.",
      "Have the learner represent both in equal-size grids, name the units, and record why 0.6 and 0.60 occupy the same amount of space."
    ],
    "model": "decimals"
  },
  "nes-114/0002.4": {
    "title": "Tell Sharing Apart From Measuring",
    "questions": [
      {
        "prompt": "A musician has ⅚ meter of ribbon for two equally long ties. What does the quotient represent?",
        "options": [
          "5/12 meter per tie",
          "5/3 ties",
          "2/5 meter per tie"
        ],
        "explanations": [
          "The number of ties is given. Splitting ⅚ into two equal shares gives 5/12 meter in each.",
          "That multiplies by two and gives an inappropriate unit.",
          "This does not account for the sixth-meter units in the original length."
        ]
      },
      {
        "prompt": "A 2-liter container fills cups of capacity ⅜ liter. How many completely full cups can be made?",
        "options": [
          "Five full cups with ⅛ liter left.",
          "Six full cups.",
          "Five full cups with ⅜ liter left."
        ],
        "explanations": [
          "Two liters contains sixteen eighths. Five groups of three eighths use fifteen, leaving one eighth.",
          "Six cups would require eighteen eighths, more than the available sixteen.",
          "Five uses fifteen eighths, leaving one eighth rather than a full cup’s capacity."
        ]
      }
    ],
    "steps": [
      "A 2¼-meter tape is cut into ¾-meter strips. On a number line marked in quarters, the tape reaches the ninth tick.",
      "Group the nine quarter-meter intervals in sets of three. There are three complete strips.",
      "Write 2¼ ÷ ¾ = 3 strips. The size of each strip is given, so the unknown is how many strips fit."
    ],
    "error": [
      "A learner divides the numerator by three after changing only the divisor’s size.",
      "Give both quantities the same linear unit first. Ask the learner to group nine quarter-meter pieces into groups of three before using a symbolic rule."
    ]
  },
  "praxis-5004/I.E.1": {
    "title": "Build a Causal Explanation From a Timeline",
    "questions": [
      {
        "prompt": "What follow-up would best test whether the uphill move reduced access?",
        "options": [
          "Compare visits by households that faced different walking routes after the move.",
          "Compare the date the market moved with the date the ferry closed.",
          "Compare sales in May with the number of ferry rides in March."
        ],
        "explanations": [
          "That comparison varies the access barrier while keeping the move timing similar.",
          "The dates establish order but do not measure any difference in access.",
          "Those records use different measures and cannot isolate the effect of the walk."
        ]
      },
      {
        "prompt": "A clinic added Saturday hours and sent reminder texts in June. Which finding most directly supports a contribution from the texts?",
        "options": [
          "Weekday visits rose among patients who got texts more than among similar patients who did not.",
          "Saturday visits rose among patients who got texts and among patients who did not.",
          "The clinic recorded more total visits in June than in May."
        ],
        "explanations": [
          "Weekday visits help separate the reminder effect from access to new Saturday appointments.",
          "That pattern fits added Saturday hours and does not distinguish a contribution from texts.",
          "The increase follows both changes. Compare groups with different exposure to the texts."
        ]
      }
    ],
    "steps": [
      "In a fictional town, the ferry closed in April and the market moved uphill in May. A May ledger shows weekday market sales fell.",
      "The sequence allows a ferry explanation. It cannot tell you whether steep access, the closure, or both changed who shopped.",
      "Compare sellers serving ferry riders with sellers serving nearby residents. If sales fell in both groups, examine access, prices, and other changes too."
    ],
    "error": [
      "Two events occurred before a change, so both must have caused it.",
      "Have students draw a separate arrow for each proposed cause and write one observation that would strengthen or weaken each arrow."
    ],
    "evidence": {
      "caption": "Fictional market records",
      "header": [
        "Month",
        "Event",
        "Record"
      ],
      "rows": [
        [
          "March",
          "Ferry running and market at dock",
          "100 weekday transactions per day"
        ],
        [
          "April",
          "Ferry closed",
          "94 per day"
        ],
        [
          "May",
          "Market relocated uphill",
          "61 per day"
        ]
      ]
    }
  },
  "praxis-5004/I.E.2": {
    "title": "Separate a Source Detail From the Claim It Supports",
    "questions": [
      {
        "prompt": "Which statement can be verified from the inspection log alone?",
        "options": [
          "It records two beam replacements on July 15.",
          "It proves that no other repair work took place.",
          "It establishes that delivery delays ended after the repair."
        ],
        "explanations": [
          "This claim reports what that document directly records.",
          "The log entry reports two replacements. It gives no complete inventory of work.",
          "The log gives repair details. Dated delivery records are needed for the delay claim."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "A museum label says a chipped bowl was probably used every day. Which finding would best test that interpretation?",
        "options": [
          "Several bowls from the same kind of household deposit show similar wear from repeated use.",
          "The excavated bowl was larger than most bowls in the museum display.",
          "The artist who painted the bowl used two colors of pigment."
        ],
        "explanations": [
          "A pattern across comparable pieces supports regular use more directly than one chip.",
          "Display size cannot establish use frequency. Compare wear in comparable contexts.",
          "Pigment describes decoration. Evidence of repeated handling or use is more relevant."
        ]
      }
    ],
    "steps": [
      "Read the words or numbers you can directly point to. A fictional bridge inspection records that two support beams were repaired in July.",
      "A newspaper argues that delivery delays ended because of the repair. The author is drawing a cause-and-effect conclusion from the change over time.",
      "Compare delivery logs before and after the repair. Check for a new route or schedule that could also explain the change."
    ],
    "error": [
      "A sentence printed in a primary source is automatically a verified fact.",
      "Ask students to circle the observable detail and underline the author's explanation. Have a partner name one other explanation the detail could fit."
    ],
    "sources": [
      "Fictional Bridge Records",
      "July inspection log: Workers replaced two support beams on July 15.",
      "August newspaper editorial: Deliveries arrived on time because the town fixed the bridge."
    ]
  },
  "praxis-5004/II.A.2": {
    "title": "Read a Map in the Order the Question Requires",
    "questions": [
      {
        "prompt": "How far is the walk from the school to the lookout along the two trail segments in the table?",
        "options": [
          "10 km",
          "About 7.2 km",
          "5 km"
        ],
        "explanations": [
          "Add the two trail segments first, then multiply five intervals by 2 km.",
          "That is the straight-line distance. Follow the trail through the crossing.",
          "Five is the number of intervals. The scale converts each one to 2 km."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "A wall map makes a high-latitude island look larger than a low-latitude country. Which revision best supports a comparison of land area?",
        "options": [
          "Use an equal-area projection and compare the outlines.",
          "Find a larger printout of the same map and compare the outlines.",
          "Check the legend and use latitude to infer which place is larger."
        ],
        "explanations": [
          "An equal-area projection preserves relative area, which is the quantity the question asks about.",
          "Enlarging the print preserves the same area distortion.",
          "Latitude gives position. It cannot substitute for an area-preserving comparison."
        ]
      }
    ],
    "steps": [
      "A map legend identifies a dashed line as a trail and a solid blue line as water. Start by asking which line answers the question.",
      "When the map scale says a grid interval equals 2 km, multiply the number of trail intervals by 2. Count distance along the route when the question asks how far you walk.",
      "On a world map, a projection may preserve some properties at the cost of others. Choose the scale and projection that fit the comparison."
    ],
    "error": [
      "Counting the straight-line separation between the endpoints gives walking distance.",
      "Have students cover the line between the endpoints with paper and mark each trail turn with a counter before tracing the route."
    ],
    "evidence": {
      "caption": "A schematic trail with 2 km per grid interval",
      "header": [
        "Route segment",
        "Grid intervals"
      ],
      "rows": [
        [
          "School east to crossing",
          "2"
        ],
        [
          "Crossing north to lookout",
          "3"
        ],
        [
          "Direct separation on the grid",
          "About 3.6"
        ]
      ]
    }
  },
  "praxis-5004/III.A.7": {
    "title": "Use an Artifact's Context to Test an Interpretation",
    "questions": [
      {
        "prompt": "Which conclusion is best supported by the fictional field notes?",
        "options": [
          "The jar may have been used near heat, and further analysis could clarify its function.",
          "The jar held a specific kind of grain that cooked beside the hearth.",
          "The jar was put in mixed fill long after the hearth was abandoned."
        ],
        "explanations": [
          "The hearth location and the soot are related clues. Neither identifies a single cooking or storage function.",
          "The notes do not report interior residue or any grain identification.",
          "The notes identify an intact floor layer rather than mixed fill."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "Which discovery would most help a researcher decide whether a stone tool was used to cut plants?",
        "options": [
          "A microscopic wear pattern matching experimental plant-cutting tools.",
          "A second stone tool of the same size from a distant display.",
          "A traveler's later account that describes farming in another region."
        ],
        "explanations": [
          "Compare traces produced by known activities with those on the artifact to test the proposed use.",
          "Size similarity can guide comparison but does not establish what either tool cut.",
          "The account adds background. It supplies little direct evidence about this tool's function."
        ]
      }
    ],
    "steps": [
      "In a fictional excavation, a chipped clay jar is recovered near a hearth. Its material, condition, and location are observations.",
      "Storage, cooking, and disposal are competing explanations for why it was there. Char on the outer wall would add evidence about heating.",
      "Ask how the sediment layer formed and compare similar finds. An object in mixed fill has a weaker connection to nearby objects than an object in an intact floor layer."
    ],
    "error": [
      "One object tells the exact job or identity of its owner.",
      "Give learners three plausible uses for the jar. Have them match a residue test, wear pattern, or find location to the use it could help evaluate."
    ],
    "sources": [
      "Fictional Field Notes",
      "Feature 6: Several jar fragments were found next to the hearth in an intact floor layer.",
      "Lab record: Three fragments have a soot layer on the exterior. The interior has not yet been sampled."
    ]
  },
  "praxis-5004/III.C.2": {
    "title": "Compare Two Accounts of the Same Decision",
    "questions": [
      {
        "prompt": "What do the two fictional rail sources together support?",
        "options": [
          "The proposal could reduce travel time and require some households to relocate.",
          "The east route is the least expensive proposal and has been completed.",
          "The building residents agreed that the shorter trip justified relocating."
        ],
        "explanations": [
          "The documents address different effects of one proposal. Their evidence can be combined with attribution.",
          "Neither document compares costs or says construction is complete.",
          "The tenant reports a notice. The letter supplies no evidence of resident agreement."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "A factory owner and a worker give different accounts of a shift change. Which source would best check their disagreement about the new start time?",
        "options": [
          "A dated timecard record covering the weeks just before and after the change.",
          "A later advertisement praising the factory's new product.",
          "A chart showing how far employees traveled to the factory."
        ],
        "explanations": [
          "Timecards offer an independent measure of when shifts started and how that changed.",
          "The advertisement concerns products. It does not establish work hours.",
          "Commute distance could explain different experiences but does not verify the shift start."
        ]
      }
    ],
    "steps": [
      "Identify each writer and their reason for writing. A fictional rail planner emphasizes travel time, while a tenant writes about receiving a notice to relocate.",
      "Look for overlap before resolving disagreement. Both texts can support the existence of a proposed route while documenting different effects.",
      "Check the proposed route map and public meeting record to see whose estimates or concerns are documented and what each source leaves out."
    ],
    "error": [
      "One account must be inaccurate because the writers focus on different consequences.",
      "Give learners a three-column chart with agreement, distinct evidence, and unanswered question. Sort a sentence from each source before judging reliability."
    ],
    "sources": [
      "Fictional Rail Proposal",
      "Planner's memo to council: The proposed east route cuts the trip from 42 to 30 minutes.",
      "Tenant's letter to the editor: Our building sits on the marked route and we have received a relocation notice."
    ]
  },
  "nes-113/0006.16": {
    "title": "Tell a Documented Event From an Interpretation",
    "questions": [
      {
        "prompt": "Which statement is supported by the minutes alone?",
        "options": [
          "All six members present voted for the garden.",
          "All households near the garden wanted it installed.",
          "A majority of all eligible committee members voted for the garden."
        ],
        "explanations": [
          "That is the recorded vote for the named group. It makes no claim about absent people.",
          "A committee vote is evidence about its members. Check neighborhood responses separately.",
          "The minutes give attendance and votes, but do not state the full membership."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "Which source would most directly test whether households near the proposed garden agreed with the committee?",
        "options": [
          "A resident survey that reports the question, response totals, and who was invited.",
          "A map that identifies the houses within a short walk of the site.",
          "A copy of the same minutes reproduced in a second newsletter."
        ],
        "explanations": [
          "The survey samples the group the newsletter is making a claim about, and its method can be evaluated.",
          "The map identifies proximity. It does not record what residents think.",
          "A reprint does not add evidence from a different group or source."
        ]
      }
    ],
    "steps": [
      "In a fictional school archive, the meeting minutes record a unanimous vote for a neighborhood garden. That record directly supports what the committee voted to do.",
      "A later newsletter says the vote reflected broad community agreement. That reading is possible, but it goes beyond the voices captured in the minutes.",
      "Check who could speak or vote, and look for independent accounts from people outside the meeting."
    ],
    "error": [
      "A unanimous vote means everyone in the community agreed.",
      "Ask students to list who appears in the record, who is missing, and which extra source could answer a question about the missing group."
    ],
    "sources": [
      "Fictional Garden Records",
      "Committee minutes: The six members present voted for the garden.",
      "Newsletter: The vote showed that the whole neighborhood supported the garden."
    ]
  },
  "nes-113/0007.8": {
    "title": "Trace a Route and Use Its Scale",
    "questions": [
      {
        "prompt": "Which information from the table establishes that the walk from the clinic to the library is 2 km?",
        "options": [
          "Four route intervals with the scale of 500 m per interval.",
          "Two letter steps from column B to column D.",
          "The identical row number of 3 for both buildings."
        ],
        "explanations": [
          "The distance is 4 × 500 m, or 2,000 m.",
          "Columns show position. The traced route can be longer than the direct separation.",
          "The row number locates both sites. It does not measure the length of the walk."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "A trail symbol crosses a blue line on a park map. What should a beginner check before assuming there is a bridge?",
        "options": [
          "The legend and any symbol specifically marking a crossing.",
          "The straight-line distance between the trailhead and the blue line.",
          "The rectangular grid square containing both lines."
        ],
        "explanations": [
          "A crossing in the drawing may be a bridge, a ford, or unmarked. Use the legend to decide what is documented.",
          "The distance locates the crossing and cannot tell whether a bridge is present.",
          "A grid square locates features. The mapped symbols give their meaning."
        ]
      }
    ],
    "steps": [
      "An index can locate the clinic in B3. The square is a search area; the legend identifies the clinic symbol.",
      "Trace the required route around a barrier. On a map with 500 m per grid interval, four intervals equal 2,000 m, or 2 km.",
      "For world maps, examine the projection before comparing the areas of places. A street-map scale and a global projection answer different questions."
    ],
    "error": [
      "The grid label tells the distance to travel.",
      "Have students first find a named grid square, then mark a route with string and count the intervals it covers."
    ],
    "evidence": {
      "caption": "Local map index and measured route",
      "header": [
        "Entry",
        "What the map shows"
      ],
      "rows": [
        [
          "Clinic",
          "B3"
        ],
        [
          "Library",
          "D3"
        ],
        [
          "Walkable route from clinic to library",
          "4 intervals"
        ],
        [
          "Map scale",
          "500 m per interval"
        ]
      ]
    }
  },
  "praxis-5205/I.B": {
    "title": "Listen for the Sound That Changed",
    "questions": [
      {
        "prompt": "A child asked to say clap without /l/ says lap. What should the teacher model next?",
        "options": [
          "Touch four counters for /k/ /l/ /ă/ /p/ and remove the second before blending.",
          "Move the first counter aside, then ask the child to blend the other sounds.",
          "Ask the child to clap the syllables in clap and lap before responding."
        ],
        "explanations": [
          "The response shows the child removed /k/. Mapping the sounds identifies the requested /l/ and preserves /k/.",
          "Moving the first counter again repeats the child's deletion of /k/. Have the child touch each sound before removing the second.",
          "Both words contain one syllable. The difficulty is distinguishing and manipulating individual sounds."
        ]
      },
      {
        "prompt": "Which task assesses oral phoneme substitution?",
        "options": [
          "Say thin and ask the learner to replace /th/ with /f/.",
          "Say thin and ask the learner to tap once for each sound.",
          "Give the child the printed words thin and fin to read aloud."
        ],
        "explanations": [
          "The learner replaces one sound and blends the result, fin. The digraph spelling need not be shown.",
          "That assesses segmentation. No sound is replaced.",
          "This checks printed-word reading. The task supplies the substitution rather than asking the child to make it orally."
        ]
      }
    ],
    "steps": [
      "Say slip, without showing the spelling. Model /s/ /l/ /ĭ/ /p/ while touching one blank counter per sound.",
      "Ask the learner to say slip without /s/. Slide the first counter away, then blend /l/ /ĭ/ /p/ into lip.",
      "Try a new word such as frog. Ask the learner to remove /r/. The new word fog shows that deletion can happen inside an onset as well as at the beginning."
    ],
    "error": [
      "A learner says sip after being asked to remove /s/ from slip.",
      "They kept /s/ and removed /l/. Slow the four sounds, have the learner point to /s/, and repeat the task using four counters and no printed letters."
    ],
    "model": "sounds"
  },
  "praxis-5205/II.D": {
    "title": "Find the Meaning-Carrying Parts Before Inferring",
    "questions": [
      {
        "prompt": "A learner argues that preheat means heat after baking. What should the teacher demonstrate?",
        "options": [
          "Compare preheat with preview and match pre- to a step that happens before the main event.",
          "Compare preheat with overheat and choose whichever word seems more intense.",
          "Underline heat and read the complete word several times for speed."
        ],
        "explanations": [
          "Cross-word comparison makes the meaning of the shared prefix explicit and helps the learner check it in context.",
          "Intensity concerns over-, while the error is about order of events.",
          "Reading the base can improve recognition, but it leaves the temporal meaning of pre- unresolved."
        ]
      },
      {
        "prompt": "Which response best transfers the meaning of -less from cloudless to seedless?",
        "options": [
          "Break seedless into seed and -less, then check whether the fruit is described as having no seeds.",
          "Interpret seedless as a fruit with many small seeds because the base names seeds.",
          "Use the number of syllables in cloudless and seedless to decide whether they mean the same thing."
        ],
        "explanations": [
          "The response carries the ending's meaning to a new base and verifies the interpretation against context.",
          "The base identifies what the word concerns. The ending changes the meaning to absence.",
          "Syllable structure can aid reading, but the words differ because their bases carry different meanings."
        ]
      }
    ],
    "steps": [
      "In a caption about storing water, underline the base use in reusable. Box re- and -able, then read each part aloud.",
      "Combine the parts into a provisional meaning: able to be used again. Reread the caption to check that the interpretation fits.",
      "Compare reusable and refillable. The ending keeps its meaning while the base changes the action."
    ],
    "error": [
      "A learner reads return and assumes re- means again in every word beginning with those letters.",
      "Compare reprint with reach. Have students test whether the letters remaining after re- form a meaningful base and whether the proposed meaning fits."
    ]
  },
  "praxis-5205/III.I": {
    "title": "Use Fluency Evidence to Plan the Next Check",
    "questions": [
      {
        "prompt": "What conclusion is supported by the two reading records?",
        "options": [
          "Both read 80 words correctly in one minute, and their phrasing differed.",
          "Amal read more correct words because Amal attempted more total words.",
          "Both understood the passage equally well because their oral scores match."
        ],
        "explanations": [
          "Subtract five from 85 and three from 83. The notes add information about phrasing that the identical scores do not show.",
          "Attempted words include errors. Subtract the errors before comparing scores.",
          "The score records correct words per minute. A separate comprehension check is needed."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "A reader decodes unfamiliar words accurately but stops after nearly every word. Which first follow-up best matches the evidence?",
        "options": [
          "Model meaningful phrases in a short sentence and have the learner reread and explain how the phrases fit.",
          "Increase the reader's daily speed target and omit oral discussion.",
          "Reassess initial consonant sounds before giving any connected text."
        ],
        "explanations": [
          "The teacher targets phrasing while checking whether grouping helps preserve meaning.",
          "A faster rate alone may preserve choppy phrasing and leaves comprehension unchecked.",
          "The observations point to phrasing. Accurate unfamiliar-word reading provides little reason to start with isolated consonants."
        ]
      }
    ],
    "steps": [
      "For a one-minute oral reading, subtract errors from words attempted. A learner who attempts 85 words with 5 errors reads 80 words correctly in that minute.",
      "Listen for phrasing as well. One learner may read accurately in disconnected groups while another reads with smooth pauses and makes more word errors.",
      "After a brief retell check, match the follow-up to the evidence. For example, teach phrasing with a short modeled passage if word reading is secure and pauses break meaning."
    ],
    "error": [
      "A learner with a higher count automatically reads with better phrasing and understanding.",
      "Mark errors and meaningful pauses on the same sample, then ask the learner to explain a sentence that was hard to follow."
    ],
    "evidence": {
      "caption": "Fictional one-minute reading records",
      "header": [
        "Reader",
        "Words attempted",
        "Errors",
        "Observation"
      ],
      "rows": [
        [
          "Amal",
          "85",
          "5",
          "Paused inside several phrases"
        ],
        [
          "Sam",
          "83",
          "3",
          "Paused at clause boundaries"
        ]
      ]
    }
  },
  "praxis-5205/IV.D": {
    "title": "Model an Inference the Learner Can Try Again",
    "questions": [
      {
        "prompt": "After a teacher models one inference, which task best checks independent transfer?",
        "options": [
          "Give a new short scene and ask students to justify a new inference with two relevant details.",
          "Ask students to repeat the teacher's conclusion about Lena and copy the evidence.",
          "Provide highlighted evidence and the conclusion, then ask students to read both aloud."
        ],
        "explanations": [
          "The text and conclusion change, while the reasoning strategy stays the same.",
          "Repeating the modeled answer checks recall. Transfer calls for a new decision.",
          "Students can read supplied reasoning without showing they can select or connect details."
        ]
      },
      {
        "prompt": "A student infers that a character is late after reading that the character checks a watch twice. The next line reveals an expected caller. What should the teacher ask first?",
        "options": [
          "Which explanation now fits both the repeated watch checks and the expected call?",
          "Can you find a second word that proves the character arrived late?",
          "Can you state the dictionary meaning of watch before drawing any conclusion?"
        ],
        "explanations": [
          "The new evidence may favor waiting for the call. Comparing both clues teaches readers to revise a provisional inference.",
          "This assumes the first conclusion is true and encourages searching only for supporting evidence.",
          "The issue is integrating the next line, not the meaning of an isolated word."
        ]
      }
    ],
    "steps": [
      "Read this fictional excerpt: When the doorbell rang, Lena pushed the half-finished card under a book. She called, Give me a minute.",
      "Think aloud: The writer does not name the purpose. Hiding the card and asking for time suggest Lena wants to keep someone from seeing it, perhaps for a surprise.",
      "Give a new excerpt and remove the model gradually. Ask the learner to combine two details, explain the inference, and revise it if another line changes the picture."
    ],
    "error": [
      "A learner calls Lena angry because she spoke quickly.",
      "Ask what each detail directly tells us. Offer two possible explanations and have the learner explain which is better supported by the action with the card."
    ]
  },
  "nes-890/0001.3": {
    "title": "Model, Practice Together, Then Check a New Word",
    "questions": [
      {
        "prompt": "A learner correctly segments coast with counters. Which prompt next checks deletion independently?",
        "options": [
          "Say toast aloud and ask the learner to remove /s/ and say the result.",
          "Model the removal in coast again and have the learner repeat coat.",
          "Give the printed word toast and ask the learner to erase the letter s."
        ],
        "explanations": [
          "The learner has to locate and remove an individual sound in a new word, with no printed cues.",
          "Repeating the modeled result cannot distinguish hearing the change from echoing the teacher.",
          "That requires access to print and tests a different task from oral deletion."
        ]
      },
      {
        "prompt": "What should a teacher do first when a learner uses five counters for the sounds in coast?",
        "options": [
          "Stretch the word and match each heard sound to one counter.",
          "Show the printed word and ask the learner to point to the five letters.",
          "Have the learner say the word more loudly and move one counter per syllable."
        ],
        "explanations": [
          "The spelling contains five letters, but the oral word has four phonemes. Hearing and mapping vowel /ō/ as one sound resolves the mismatch.",
          "Letter counting confirms the spelling length and leaves the sound segmentation error intact.",
          "Changing volume will not clarify phoneme boundaries, and syllable tapping is a coarser task."
        ]
      }
    ],
    "steps": [
      "Keep print away for this listening routine. Say coast, then model a counter for each of the four sounds /k/ /ō/ /s/ /t/.",
      "Guide learners to say coast without /s/. Move the third counter away and blend /k/ /ō/ /t/ into coat.",
      "Give a new word, toast, and have the learner independently remove /s/. Listen for tote before choosing the next prompt."
    ],
    "error": [
      "A learner moves the counter for /t/ when asked to remove /s/.",
      "Isolate and contrast /s/ and /t/, then ask the learner to point as they articulate each sound. Use another word to check whether they can locate both independently."
    ]
  },
  "nes-890/0003.3": {
    "title": "Compare a Suffix Change Across Word Pairs",
    "questions": [
      {
        "prompt": "A learner spells moving as moveing. Which comparison best addresses the error?",
        "options": [
          "Compare move → moving with move → movement and notice the first letter of each suffix.",
          "Compare moving with hopping and double the last consonant of every base.",
          "Compare moving with mover and conclude that base spellings must always be copied intact."
        ],
        "explanations": [
          "A vowel-initial ending typically drops the final e in these examples. The consonant-initial suffix in movement keeps it.",
          "Hop doubles its final consonant. Move ends in silent e and follows a different pattern.",
          "Both forms drop the e before a vowel-initial suffix. A comparison should show that common feature."
        ]
      },
      {
        "prompt": "Which written pair best checks whether students distinguish short-vowel doubling from silent-e deletion?",
        "options": [
          "tapping and taping",
          "running and sitting",
          "shining and smiling"
        ],
        "explanations": [
          "Tap doubles p, while tape loses its final e. The contrast carries the earlier spelling decision to a new base pair.",
          "Both bases double their last consonant. The pair does not check silent-e deletion.",
          "Both bases drop final e. The pair does not check short-vowel doubling."
        ]
      }
    ],
    "steps": [
      "Write a base and ending separately: hope + ing. Say the whole word first, then rewrite it as hoping while explaining the dropped final e.",
      "Compare hope + ful → hopeful. The suffix begins with a consonant, so the final e normally stays in this example.",
      "Now compare hope and hop. Hop becomes hopping: doubling the p keeps the short vowel spelling pattern visible."
    ],
    "error": [
      "A learner generalizes that the last letter is always removed before any ending.",
      "Sort hope → hoping, hope → hopeful, and hop → hopping in three columns. Have the learner circle the base ending and the first letter of the suffix."
    ],
    "evidence": {
      "caption": "Compare Bases and Endings",
      "header": [
        "Base",
        "Ending",
        "Result"
      ],
      "rows": [
        [
          "hope",
          "-ing",
          "hoping"
        ],
        [
          "hope",
          "-ful",
          "hopeful"
        ],
        [
          "hop",
          "-ing",
          "hopping"
        ]
      ]
    }
  },
  "nes-890/0006.4": {
    "title": "Build a Theme From a Choice and Its Consequence",
    "questions": [
      {
        "prompt": "Which response expresses a defensible theme for the story about Ellis?",
        "options": [
          "People can adjust plans responsibly when they communicate and honor a commitment.",
          "Ellis trades a shift so there will be time for a visit to the park.",
          "Responsibility is the subject the story explores."
        ],
        "explanations": [
          "The response generalizes from Ellis's request and continued care for the seedlings.",
          "This summarizes an event. A theme states what the events suggest beyond the story.",
          "This names a topic but does not say what the story suggests about it."
        ]
      },
      {
        "prompt": "A new story ends with a team losing a contest after one member admits a scoring error. Which detail best supports a theme about honesty?",
        "options": [
          "After the correction, the teammates trust the member to keep score in their next game.",
          "The contest included teams from four surrounding schools.",
          "The team met in the gym twice to plan for the final contest."
        ],
        "explanations": [
          "The detail shows a consequence of telling the truth despite a cost.",
          "The number of teams adds setting. It does not connect honesty with a consequence.",
          "Preparation relates to effort, but does not show what the admission meant to the team."
        ]
      }
    ],
    "steps": [
      "In a fictional story, Ellis promises to guard a neighbor's seedlings. When a friend invites Ellis to the park, Ellis asks the neighbor's permission to trade shifts.",
      "Distinguish the topic, responsibility, from a possible theme: You can keep a commitment and still ask for help.",
      "Check the theme against the ending. If the seedlings are cared for and Ellis keeps the neighbor informed, both details support it."
    ],
    "error": [
      "A learner names a topic or lists an event as the theme.",
      "Ask what the story suggests about the topic, and underline a choice and its consequence before drafting a sentence."
    ]
  },
  "nes-890/0007.10": {
    "title": "Combine Findings Without Erasing Disagreement",
    "questions": [
      {
        "prompt": "Which statement best synthesizes the fictional custodial tally and lunch survey?",
        "options": [
          "Fewer bottles were discarded after installation, while some surveyed students still had limited lunch access.",
          "The refill stations removed all access barriers and caused the school's decline in bottle waste.",
          "Since some students could not reach the station at lunch, schoolwide bottle waste probably did not fall."
        ],
        "explanations": [
          "This combines the overall trend with a specific access issue while keeping the time claim and respondent group clear.",
          "The survey reports an ongoing barrier. The before-and-after tally alone cannot establish cause.",
          "The survey qualifies a claim about access, not the separately observed waste tally."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "An article reports that planted shade reduced sidewalk temperatures in two blocks. A second source shows the coolest readings were taken earlier in the morning. How should a learner combine them?",
        "options": [
          "Treat the cooling as an observed pattern and compare readings at matched times before assigning a cause.",
          "Average all the readings from different times to remove the effect of timing.",
          "Use the temperature article alone because numerical results take priority over scheduling details."
        ],
        "explanations": [
          "The sources together identify a possible time-of-day explanation that a fair comparison should address.",
          "An average of unmatched times can retain the bias. Time needs to be addressed in the comparison.",
          "The timing details matter because they can alter the temperature even without shade."
        ]
      }
    ],
    "steps": [
      "In a fictional school audit, a custodial tally shows fewer discarded bottles after refill stations opened. A student survey reports some children cannot reach the shorter hallway's only station during lunch.",
      "Write a statement using both sources: Discarded bottles fell overall, but access remained uneven during lunch.",
      "Name a limit. A before-and-after tally does not establish that refill stations alone caused the decline, and the survey describes only respondents."
    ],
    "error": [
      "A learner summarizes source A and source B in separate sentences without answering the joint question.",
      "Ask the learner to underline the claim the two sources answer together and circle where one source qualifies the other."
    ],
    "sources": [
      "Fictional School Sources",
      "Custodial tally: Discarded bottles fell from 48 to 31 each school day after refill stations opened.",
      "Lunch survey: 12 of 30 students in the short hallway said they could not reach its station during lunch."
    ]
  },
  "praxis-5002/I.B.4": {
    "title": "Explain Which Medium Supplies Each Piece of Evidence",
    "questions": [
      {
        "prompt": "A caption says the club moved one meeting to the gym. An updated calendar names the Thursday meeting and marks Gym in the location column. Which summary uses both details accurately?",
        "options": [
          "The Thursday meeting has moved to the gym.",
          "All club meetings now take place in the gym.",
          "The Thursday meeting moved to a different time because the gym is busy."
        ],
        "explanations": [
          "The caption identifies a one-time change, while the calendar identifies the meeting and location.",
          "The caption says one meeting. The calendar does not authorize generalizing the change.",
          "The calendar identifies a location change. Neither source gives a time change or cause."
        ]
      },
      {
        "prompt": "A narrated video claims the recycling bin filled more slowly this week. What would a chart need to add to substantiate the claim?",
        "options": [
          "Comparable fill measurements by day for this week and a prior week.",
          "A labeled drawing showing the bin's shape and color.",
          "A single measurement from the end of this week."
        ],
        "explanations": [
          "A comparable set of measurements can establish a rate difference over time.",
          "The drawing identifies the bin and may clarify what was monitored, but does not measure change.",
          "One point establishes the level at one time. A rate comparison needs observations over time."
        ]
      }
    ],
    "steps": [
      "Read a fictional school news notice saying the library will extend its closing time on Tuesdays. Then read the branch's weekly schedule, where Tuesday shows 7 p.m. and Wednesday shows 5 p.m.",
      "Combine the notice and schedule into a specific statement: The library stays open until 7 p.m. on Tuesday, while Wednesday keeps its 5 p.m. closing.",
      "If there is a conflict, check publication dates and audience. A current dated schedule is stronger evidence of today's hours than an undated clip."
    ],
    "error": [
      "The learner says Tuesday and Wednesday both close at 7 p.m. after hearing the extension announcement.",
      "Have them mark the specific weekday in each source, then underline the detail each contributes to the joint answer."
    ],
    "evidence": {
      "caption": "Fictional Branch Hours",
      "header": [
        "Day",
        "Current closing time"
      ],
      "rows": [
        [
          "Monday",
          "5 p.m."
        ],
        [
          "Tuesday",
          "7 p.m."
        ],
        [
          "Wednesday",
          "5 p.m."
        ]
      ]
    }
  },
  "praxis-5205/IV.H": {
    "title": "Use an Organizer to Write a Summary",
    "questions": [
      {
        "prompt": "A new passage explains that a library moved its return slot near the door, making it easier to use before work. Returns rose in the mornings and stayed steady in the afternoons. Which draft summarizes that pattern?",
        "options": [
          "Moving the slot closer to the door made it easier to return books before work, and morning returns rose.",
          "Morning returns rose and afternoon returns stayed steady after several weeks.",
          "After the slot was moved, returns increased throughout the day as the route became easier."
        ],
        "explanations": [
          "This identifies the main change and the specific outcome without exaggerating the afternoon results.",
          "This records outcomes but omits the change the passage uses to explain them.",
          "The source limits the increase to mornings. The summary should preserve that distinction."
        ]
      },
      {
        "prompt": "A student lists several facts from a passage about how a seed travels but misses the order of events. Which organizer would most directly help revise the summary?",
        "options": [
          "A sequence chart that links seed release, transport, and landing in order.",
          "A two-column chart to compare the seed with another kind of seed.",
          "A web with the seed in the center and every descriptive detail on a branch."
        ],
        "explanations": [
          "The challenge is temporal order. The chart helps connect the major stages before the student writes.",
          "A comparison chart can show similarities and differences, but does not directly address the sequence.",
          "A web collects details. Without links showing order, the learner may still produce a list."
        ]
      }
    ],
    "steps": [
      "Read an original note: During a dry week, garden volunteers covered some beds with leaves. The covered soil stayed damp longer. The volunteers watered those beds less often.",
      "Put the main relationship at the top of a cause-and-effect organizer. Record the cover, slower moisture loss, and reduced watering in order.",
      "Use the organizer to say the central idea in one sentence: Covering the soil helped the garden retain moisture, so the volunteers watered less often."
    ],
    "error": [
      "A learner copies every sentence into boxes or lists details without showing how they relate.",
      "Ask which arrow connects the intervention to the outcome, and have the learner leave out a detail that does not help explain that connection."
    ]
  },
  "nes-890/0003.2": {
    "title": "Use Word Parts to Explain a New Word",
    "questions": [
      {
        "prompt": "A learner reads reread fluently but thinks retell means tell incorrectly. Which response best addresses the evidence?",
        "options": [
          "Compare the shared re- in reread and retell, then use misread to contrast the idea of doing it incorrectly.",
          "Practice reading reread and retell faster in a list without discussing either meaning.",
          "Practice recalling the whole sentence where retell appeared and accept any context-based meaning."
        ],
        "explanations": [
          "The learner can read the words but confuses prefix meanings. Contrasting appropriate words isolates the meaning difference.",
          "Faster naming would leave the misconception about the prefix unchanged.",
          "The sentence can verify a meaning, but context alone does not teach the reusable prefix distinction."
        ]
      },
      {
        "prompt": "After instruction on mis- and re-, which task provides the strongest evidence that a learner can apply the idea independently?",
        "options": [
          "Read misplace in a new sentence, explain its prefix and base, and spell the word from dictation.",
          "Match the previously studied words to the same definitions used during the demonstration.",
          "Locate mis- and re- in a printed list of words and count how often they occur."
        ],
        "explanations": [
          "This changes the word and checks reading, meaning, and spelling across the same meaningful parts.",
          "This measures retrieval of taught examples. It gives less evidence that the learner can analyze an unfamiliar word.",
          "Recognizing letter patterns does not establish their role in meaning or spelling a new word."
        ]
      }
    ],
    "steps": [
      "Use an original field note: We miscounted the nests, so we recounted them before sending the tally. Read the two words in the note and identify the shared base count.",
      "Show how mis- means incorrectly and re- means again. The -ed ending places both actions in the past. Combine the parts and verify the meaning against the correction described in the sentence.",
      "Test transfer with a new note about a mislabeled map and a relabeled drawer. Have students read each word, explain the changed meaning, and spell it from dictation."
    ],
    "error": [
      "A learner gives a plausible meaning from the sentence but cannot explain why the two words differ.",
      "Ask the learner to point to the base and switch the two prefixes on cards. Reread each result and decide which fits a mistake and which fits repeating the action."
    ]
  },
  "praxis-5005/III.B.1": {
    "title": "Describe the Same Motion From Two Viewpoints",
    "questions": [
      {
        "prompt": "A standing traveler stays in place on a moving airport walkway. Which report is accurate?",
        "options": [
          "The traveler is at rest relative to the walkway and in motion relative to the terminal wall.",
          "The traveler is in motion relative to the walkway and at rest relative to the terminal wall.",
          "The traveler moves relative to the walkway whenever the walkway moves relative to the wall."
        ],
        "explanations": [
          "The traveler keeps the same place on the walkway, while both traveler and walkway move relative to the wall.",
          "Those relationships are reversed. Check the distance from a fixed point in each frame.",
          "The traveler's distance from a point on the walkway can stay constant even while both move relative to the wall."
        ]
      },
      {
        "prompt": "Two bikes move east at matching steady speeds with a fixed gap. How would the rider on the rear bike describe the front bike?",
        "options": [
          "The front bike stays in the same position relative to the rear bike.",
          "The front bike moves steadily farther away whenever both bikes are moving.",
          "The front bike moves west relative to the rear bike because the rear bike is behind it."
        ],
        "explanations": [
          "When speed and direction match, their separation and relative direction remain constant.",
          "Steady ground speed need not change their separation. Compare the two velocities.",
          "Being ahead describes position. Relative motion requires a change in that position over time."
        ]
      }
    ],
    "steps": [
      "Picture a bus crawling forward while a seated passenger places a bag on the seat. Choose the seat as the reference point. The bag's distance from that point stays constant.",
      "Choose a streetlight as the reference point. The bag moves forward with the bus, so its position relative to the streetlight changes.",
      "Always complete the sentence with relative to ___. The two descriptions can both be true because they use different reference points."
    ],
    "error": [
      "The learner says that a stationary bag on a bus is stopped relative to everything.",
      "Mark positions against a tabletop and against a rolling tray. Move the tray with the object on it and ask what changed from each viewpoint."
    ],
    "model": "frames"
  },
  "praxis-5005/III.B.6": {
    "title": "Read Position and Slope Separately",
    "questions": [
      {
        "prompt": "Which comparison of cart speeds follows from the worked record?",
        "options": [
          "Its speed is the same from 0 to 2 seconds and from 4 to 5 seconds.",
          "Its speed is greater from 0 to 2 seconds because it covers more meters.",
          "Its speed is greater from 4 to 5 seconds because the cart changes direction."
        ],
        "explanations": [
          "Each interval has 1 meter of position change per second in magnitude. The directions differ.",
          "The first interval covers twice the distance in twice the time, so the rates match.",
          "Direction alone cannot tell how fast it moves. Compare the magnitudes of the slopes."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "A rover moves from −6 m to +2 m in 4 seconds, then returns directly to −6 m in 4 seconds. What are its average velocity and average speed for the entire trip?",
        "options": [
          "Average velocity 0 m/s and average speed 2 m/s.",
          "Average velocity 2 m/s and average speed 2 m/s.",
          "Average velocity 0 m/s and average speed 0 m/s."
        ],
        "explanations": [
          "The rover ends where it began, so displacement is zero. It travels 8 m in each direction, for 16 m in 8 seconds.",
          "Dividing 16 m by 8 seconds gives the average speed. Velocity uses displacement, which is zero.",
          "The ending position matches the start, but the rover traveled 16 m. That distance gives a nonzero average speed."
        ]
      }
    ],
    "steps": [
      "A position–time record gives a location at each time. Between the first two readings the cart gains two meters in two seconds, so its average velocity over that interval is 1 m/s in the positive direction.",
      "From two to four seconds the value stays at two meters. A horizontal segment means zero change in position, so the cart stops for that interval if the position graph is flat throughout.",
      "From four to five seconds the cart returns to one meter. The falling line marks motion toward smaller position values."
    ],
    "error": [
      "A learner says the highest point on the graph is the fastest moment.",
      "Point to a high flat segment and a lower steep segment. Ask the learner to compute position change divided by time change for both."
    ],
    "model": "cart",
    "evidence": {
      "caption": "Cart positions connected by straight graph segments",
      "header": [
        "Time (s)",
        "Position (m)"
      ],
      "rows": [
        [
          "0",
          "0"
        ],
        [
          "2",
          "2"
        ],
        [
          "4",
          "2"
        ],
        [
          "5",
          "1"
        ]
      ]
    }
  },
  "praxis-5005/III.F.1": {
    "title": "Turn an Observation Into a Fair Comparison",
    "questions": [
      {
        "prompt": "A class changes both ramp height and surface covering. What should they do to learn about the surface effect?",
        "options": [
          "Repeat both coverings at a common ramp height with the same car and release procedure.",
          "Collect more trials at the two original heights and compare the averages.",
          "Calculate distance per centimeter of ramp height from the two original trials."
        ],
        "explanations": [
          "The new comparison keeps the other major influences stable so covering is the tested difference.",
          "Repeating the original groups preserves the height difference. It cannot separate covering from height.",
          "That assumes a fixed relationship between height and distance. The two trials do not establish that relationship."
        ]
      },
      {
        "prompt": "A group compares which cup design slows cooling. Which measurement plan best matches the question?",
        "options": [
          "Start equal water volumes at the same temperature and compare temperature drops over the same time.",
          "Record final temperatures at the same time after beginning with different water temperatures.",
          "Record a starting temperature for each cup and measure each at a different elapsed time."
        ],
        "explanations": [
          "The design varies while starting energy conditions and duration are comparable.",
          "The final readings confound the cup effect with different initial temperatures.",
          "Cooling depends on elapsed time, so a direct drop comparison requires a shared duration."
        ]
      }
    ],
    "steps": [
      "Ask whether a toy car rolls farther on smooth paper than on felt. Choose surface covering as the one factor to vary.",
      "Hold the car, ramp height, starting line, and release method constant. Measure distance from the same starting reference after release without a push.",
      "Use more than one release per surface. Switch the order or alternate the surfaces so a change over time does not consistently favor one group."
    ],
    "error": [
      "A learner raises the ramp for felt so both cars roll well.",
      "Draw two columns for the planned runs. Cross out any change besides the surface. Predict how a higher ramp could alter the travel distance on either surface."
    ]
  },
  "praxis-5025/scientific-inquiry": {
    "title": "Use Children's Observations to Build an Explanation",
    "questions": [
      {
        "prompt": "Which response best helps a child explain the result in the table?",
        "options": [
          "Ask the child to point to what the drops did and relate that observation to the material.",
          "Give the child the word absorb and have them repeat it three times.",
          "Ask the child to choose which material they liked before measuring again."
        ],
        "explanations": [
          "The prompt makes the observation usable as evidence for a claim about absorbency.",
          "The word can support language, but repetition alone does not connect the claim to evidence.",
          "Preference is an engagement prompt. It does not explain what happened to the water."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "Two children's sprout cups differ in both water amount and light. How can the teacher investigate water with a fairer test?",
        "options": [
          "Use the same seeds and light conditions while assigning different water amounts.",
          "Assign each condition a different spot on the windowsill while keeping the two water amounts.",
          "Switch the existing cups each day and use the sprouts' current height as the outcome."
        ],
        "explanations": [
          "The plan keeps light stable so the comparison more clearly addresses water.",
          "Different positions can change light or temperature too. Fix the other conditions or distribute positions fairly.",
          "Switching positions can help future comparisons. Existing heights already reflect the earlier differences."
        ]
      }
    ],
    "steps": [
      "Give children two absorbent materials and equal droppers of water. Ask them to predict what they will see before adding water.",
      "Use a drawing or spoken note to capture where the water collects or spreads. Keep the amount of water and the waiting time the same.",
      "Invite a child to point to the observation behind a claim. Offer a new material so the child can test a similar prediction independently."
    ],
    "error": [
      "A child says that the red paper absorbed more water because red is a stronger color.",
      "Acknowledge the observed difference, then test same-kind paper in two colors or equal-size samples in one color. Help the child name what changed in each comparison."
    ],
    "evidence": {
      "caption": "Fictional Investigation Notes",
      "header": [
        "Sample",
        "Water added",
        "After one minute"
      ],
      "rows": [
        [
          "Waxed paper",
          "3 drops",
          "Drops remain on the surface"
        ],
        [
          "Paper towel",
          "3 drops",
          "A dark wet spot spreads across the towel"
        ]
      ]
    }
  },
  "praxis-5025/identity-and-relationships": {
    "title": "Make a Social Strategy Visible Through Play",
    "questions": [
      {
        "prompt": "Which teacher response best teaches a replacement action when a child grabs a preferred prop?",
        "options": [
          "Prompt the child to hand it back, model how to request a turn, and help them practice with the peer.",
          "Tell the child to be kind, return the prop, and resume the center without another prompt.",
          "Seat both children apart with an identical prop until the activity ends."
        ],
        "explanations": [
          "This repairs the immediate interaction and rehearses a usable replacement in the relevant setting.",
          "A broad rule labels the expectation but gives little guidance on what to say or do next.",
          "Additional materials may prevent this conflict, but the children still need a strategy for future shared materials."
        ]
      },
      {
        "prompt": "Which observation best shows that a turn-taking strategy has transferred?",
        "options": [
          "During a different game, the child asks a new partner for the next turn without an adult cue.",
          "The child repeats the request when the teacher says the first few words.",
          "The child explains to the teacher why turn-taking matters after circle time."
        ],
        "explanations": [
          "The setting and partner change while the child independently uses the taught strategy.",
          "This shows supported performance. It does not show independent use in a new situation.",
          "Verbal understanding helps, but spontaneous use with a peer is stronger evidence of behavioral transfer."
        ]
      }
    ],
    "steps": [
      "Two children reach for the same truck. Describe what you observe and name each child's goal without deciding who started it.",
      "Model a way to ask: Can I use it after your turn? Offer an activity or prop while the child waits, and give the waiting child a clear signal when the turn changes.",
      "Try a new toy or partner next time and briefly observe whether a child initiates the request with fewer adult prompts."
    ],
    "error": [
      "A child repeats the request to the teacher but grabs the toy when a peer is holding it.",
      "Role-play with puppets first, then coach the request at the actual play center and fade the spoken prompt to a visual turn cue."
    ]
  },
  "praxis-5091/adapted-pe-instruction-safety-and-inclusion": {
    "title": "Adapt the Equipment and Check the Same Skill",
    "questions": [
      {
        "prompt": "A learner locates the lane but cannot grip the standard ball securely. Which trial best keeps the same rolling target?",
        "options": [
          "Try a ball the learner can grip, and score rolls through the same gate.",
          "Have a peer release the ball on cue and score the pair's roll as the learner's.",
          "Remove the gate and count each ball release as a directed roll."
        ],
        "explanations": [
          "This changes the access demand while preserving the action and the goal.",
          "The peer would perform the measured skill. A separate participation goal could capture the learner's signal.",
          "The gate provides evidence of direction control. Removing it also removes the success criterion."
        ]
      },
      {
        "prompt": "Which observation best checks transfer after a learner practiced rolling toward one gate?",
        "options": [
          "Record independent rolls toward a relocated gate with the same accessible markings.",
          "Use the original gate and have a partner guide the learner's arm during the roll.",
          "Count how often the learner chooses the adapted ball from a rack."
        ],
        "explanations": [
          "Moving the target requires the learner to apply the skill anew while preserving access.",
          "Physical prompting can help during instruction. It does not show independent direction control.",
          "Equipment choice documents participation, not the accuracy of the rolling skill."
        ]
      }
    ],
    "steps": [
      "The class target is to send a rolling ball to a partner through a gate with controlled direction. A learner cannot consistently locate the gate from the starting line.",
      "Keep the roll and direction criterion. Provide high-contrast gate markers, orient the learner to the lane before the trial, and check that the gate boundaries are perceptible.",
      "Observe rolling accuracy across five turns, then change the gate location. Record independent direction control as well as the equipment used."
    ],
    "error": [
      "A teacher scores all attempts as successful once the learner joins the activity.",
      "Track access and skill separately. Check whether the learner had usable information and then measure the actual direction of the roll."
    ]
  },
  "praxis-5091/psychomotor-learning-in-physical-education": {
    "title": "Distinguish Immediate Performance From Learning",
    "questions": [
      {
        "prompt": "Which design best checks whether a footwork cue was retained?",
        "options": [
          "In the next lesson, use a comparable drill without the reminder and record the footwork.",
          "Immediately repeat the drill while saying the cue before each attempt.",
          "In the next lesson, change the movement to a different skill and score only speed."
        ],
        "explanations": [
          "A delayed trial under comparable conditions tests persistence of the learning without the prompting cue.",
          "This measures supported practice performance at the end of the lesson.",
          "That changes both the skill and scoring criterion, making it difficult to interpret retention."
        ]
      },
      {
        "prompt": "Students now land with knees bent during a practiced jump. Which task best checks transfer?",
        "options": [
          "Observe the same landing criterion after a sideways jump introduced without a new demonstration.",
          "Show a video of the practiced jump and ask students to identify the landing.",
          "Repeat the practiced jump at the original spot and score without the teacher's cue."
        ],
        "explanations": [
          "The movement context changes, while the landing principle and score criterion stay the same.",
          "This can check recognition. It does not show that students can apply the movement in a new task.",
          "That can check independent performance on the learned task. Transfer adds a new context."
        ]
      }
    ],
    "steps": [
      "During a throwing lesson a teacher gives an aim cue before every attempt, and a student improves quickly. That improvement shows what the student can do under the current teaching conditions.",
      "In the next class, use comparable distances and equipment and omit the extra cue. Record whether the same cue-relevant movement and throws persist.",
      "Then use a different target location. This asks whether the student can take the same throwing principle into a new situation."
    ],
    "error": [
      "A teacher calls an immediate improvement proof of durable learning.",
      "Treat practice scores as initial evidence and run a delayed check. Use a distinct new setup when the goal is transfer."
    ]
  },
  "nes-516/adapted-pe-ieps-and-disability-supports": {
    "title": "Separate Access Support From a Decision Prompt",
    "questions": [
      {
        "prompt": "Which assessment change best preserves the target of selecting an open teammate?",
        "options": [
          "Describe all positions without identifying the open teammate, then score the learner's choice.",
          "Tell the learner which teammate has the longest passing lane, then score the selection.",
          "Mark every completed pass correct regardless of which teammate receives it."
        ],
        "explanations": [
          "A neutral description gives access to the same situation while preserving the tactical decision.",
          "That cue can identify the tactic for the learner, weakening evidence of an independent choice.",
          "A completed pass shows execution. It does not show that the learner selected an open partner."
        ]
      },
      {
        "prompt": "A student chooses an open teammate on five trials where the same partner is always unguarded. What should the teacher do next?",
        "options": [
          "Change the open player and defender positions, then score the choice under the same access conditions.",
          "Repeat the original layout five more times and average the results.",
          "Ask the student to make a longer pass to the same partner and score only accuracy."
        ],
        "explanations": [
          "The learner must carry the decision rule to a new arrangement rather than repeating a familiar answer.",
          "More identical trials may improve consistency while leaving transfer untested.",
          "This changes the execution difficulty and does not test an independent tactical decision."
        ]
      }
    ],
    "steps": [
      "A class target is deciding when to send a pass to an open partner. One learner can make the decision when player locations are communicated clearly.",
      "Provide an accessible representation of every player's location, and ask the learner to choose a receiver before the pass. Keep the pass selection criterion consistent.",
      "Record whether the learner chose independently. Change which player is open in the next trial, and keep the accessible format."
    ],
    "error": [
      "A peer calls out which partner is open and the teacher scores the learner's response as an independent tactical decision.",
      "Use the peer cue during guided practice if helpful. In the scored trial, give access to the locations while leaving the choice to the learner."
    ]
  },
  "praxis-5003/III.B.3": {
    "title": "Cover the Floor or Trace the Fence",
    "questions": [
      {
        "prompt": "Two unit squares and a third square directly above the left square form an L when they meet edge to edge. How many unit lengths of trim cover the outside?",
        "options": [
          "8 unit lengths",
          "12 unit lengths",
          "10 unit lengths",
          "6 unit lengths"
        ],
        "explanations": [
          "The three tiles contribute 12 edges before joining. Each of the two joins hides two edges, leaving eight exposed edges.",
          "This counts every square's edges, including both sides of each shared edge.",
          "Two joins hide four edges, because each join includes an edge from both tiles.",
          "Six undercounts the exposed boundary. Trace the inset corner as well as the other turns."
        ]
      },
      {
        "prompt": "A 3-by-8 garden and a 4-by-6 garden have equal areas. Which claim about fencing is supported?",
        "options": [
          "The 4-by-6 garden needs 2 fewer units of fencing.",
          "The 4-by-6 garden needs 2 more units of fencing.",
          "The gardens need equal fencing because both cover 24 square units.",
          "The 4-by-6 garden needs 1 fewer unit of fencing."
        ],
        "explanations": [
          "Double the sum of the side lengths. The two perimeters are 22 and 20.",
          "The 3-by-8 garden has the larger sum of adjacent sides, so the direction is reversed.",
          "Equal areas do not imply equal perimeter. Count the outside units separately.",
          "The adjacent sides differ in sum by one. Doubling includes both pairs of sides."
        ]
      }
    ],
    "steps": [
      "Build a 1-by-6 rectangle and a 2-by-3 rectangle with six unit tiles each. The area of each rectangle is 6 square units.",
      "Trace the exposed edges or count them with a finger. The first shape has perimeter 14 units, while the second has perimeter 10 units.",
      "Look for the shared edges. An edge between two tiles belongs inside the shape and has no fence around it."
    ],
    "model": "tileBorder",
    "error": [
      "A learner counts every edge of every tile to find the perimeter.",
      "Mark each shared edge with a removable strip, then trace only the exposed edges. Check by walking a finger around the complete boundary once."
    ]
  },
  "praxis-5003/III.F.2": {
    "title": "Choose a Display That Keeps the Relationship Visible",
    "questions": [
      {
        "prompt": "Which display directly lets a reader compare the two genre counts within each branch and the mystery counts across branches?",
        "options": [
          "Two bars for each branch on a common zero-based count axis.",
          "One bar per branch showing the combined total of the two genres.",
          "A line connecting branch totals in alphabetical order.",
          "One circle graph per branch showing the percent for each genre."
        ],
        "explanations": [
          "Side-by-side bars keep each raw count visible and make both requested differences readable on the same scale.",
          "Combining the genres hides the within-branch difference and the mystery count at each branch.",
          "The line hides the two separate counts and suggests a sequence between location labels.",
          "Percents describe composition. The question asks for raw counts, which depend on branch totals."
        ]
      },
      {
        "prompt": "The same 20 gardens each record rainfall and weekly plant growth. Which display best shows whether wetter gardens tend to show more growth?",
        "options": [
          "A scatterplot pairing rainfall and growth for each garden.",
          "Two histograms, one for rainfall and one for plant growth.",
          "A line joining plant growth values by alphabetical garden name.",
          "A circle graph showing the total growth attributed to each garden."
        ],
        "explanations": [
          "Each dot preserves the rainfall and growth pair. The pattern can show association across gardens.",
          "Separate distributions lose the pairings, so they cannot show which growth measurement goes with each rainfall value.",
          "The line shows patterns in name order, and the rainfall measurement is missing.",
          "A share of total growth does not retain the paired rainfall information needed for an association."
        ]
      }
    ],
    "steps": [
      "A librarian records mystery and biography checkouts at two branches in one week. Branch category and genre are the two labels needed for a comparison.",
      "Draw two neighboring bars for each branch, one for each genre. Use one scale for all the bars so the heights can be compared.",
      "If instead the purpose is to study how returns change over six consecutive weeks, put week in order on the horizontal axis. A line can show the direction of change."
    ],
    "error": [
      "A learner draws a line between the values for alphabetically ordered branches.",
      "Ask whether traveling along the line represents continuous change. Try rearranging the branch labels. A branch comparison should still make sense after reordering them."
    ],
    "evidence": {
      "caption": "Fictional One-Week Checkout Tally",
      "header": [
        "Branch",
        "Mystery",
        "Biography"
      ],
      "rows": [
        [
          "Cedar",
          "21",
          "11"
        ],
        [
          "Hillside",
          "16",
          "18"
        ]
      ]
    }
  },
  "praxis-5003/I.B.19": {
    "title": "Make the Units Match Before Subtracting Fractions",
    "questions": [
      {
        "prompt": "A spool contains 7/8 meter of thread. A repair uses 2/3 meter. How much remains?",
        "options": [
          "5/24 meter",
          "5/8 meter",
          "5/5 meter",
          "5/12 meter"
        ],
        "explanations": [
          "Subtract 16/24 from 21/24. The equivalent fractions keep the original lengths and give matching units.",
          "Subtracting the numerators here treats 2/3 as 2/8. Thirds and eighths have different lengths.",
          "Subtracting denominators changes the unit rather than measuring the leftover length.",
          "The difference is five twenty-fourths. There is no factor common to five and twenty-four that would justify simplification."
        ]
      },
      {
        "prompt": "A learner estimates 5/6 + 5/8 as slightly less than one. Which quick test corrects the estimate?",
        "options": [
          "Each fraction is more than one half, so together they exceed one.",
          "Sixths are larger than eighths, so their sum is just under one.",
          "The numerators match, so their sum is 10/14 and below one.",
          "Each addend is less than one, so the total remains less than one."
        ],
        "explanations": [
          "Compare each fraction with one half of the same whole to determine that together they exceed a whole.",
          "The size comparison is true for the unit fractions, but both addends here exceed one half.",
          "Adding the denominators incorrectly changes the sizes of the pieces. The benchmark already rules out a total below one.",
          "Two numbers below one can sum to more than one. Compare them with two halves."
        ]
      }
    ],
    "steps": [
      "Start with a strip marked in sixths and shade five pieces to show 5/6.",
      "Partition the same strip into twelfths. Five sixths becomes ten twelfths. One fourth of the same whole occupies three twelfths.",
      "Remove three of the ten shaded pieces. The remaining length is 7/12. The subtraction changes the count of equal pieces and keeps their size."
    ],
    "model": "fractionDifference",
    "error": [
      "A learner subtracts both numerators and denominators to turn 5/6 − 1/4 into 4/2.",
      "Ask whether taking away some of a strip could leave more than one whole. Repartition the strips into matching pieces before removing any."
    ]
  },
  "nes-114/0002.7": {
    "title": "Keep the Rate Fixed When the Quantity Changes",
    "questions": [
      {
        "prompt": "A sensor records 18 readings in 6 seconds at a constant rate. What count should it record in 14 seconds?",
        "options": [
          "42 readings",
          "26 readings",
          "36 readings",
          "84 readings"
        ],
        "explanations": [
          "Each second contributes three readings. Multiply three readings per second by fourteen seconds.",
          "Adding the eight extra seconds to the count assumes one reading each second. The rate is three.",
          "Doubling covers only twelve seconds. Two additional seconds contribute six more readings.",
          "This uses the original count of seconds as readings per second. Divide readings by seconds to obtain the rate."
        ]
      },
      {
        "prompt": "Plan A charges $8 for 4 copies. Plan B charges $15 for 6 copies. What comparison is valid?",
        "options": [
          "Plan A is cheaper by $0.50 per copy.",
          "Plan B is cheaper by $0.50 per copy.",
          "Plan A is cheaper by $7 per copy.",
          "The unit prices are equal because the larger package costs more."
        ],
        "explanations": [
          "The unit prices are $2 and $2.50 per copy. Compare costs for one copy.",
          "The unit-price difference is correct, but the larger total divided by six still yields the higher price per copy.",
          "Seven dollars is the difference in package prices, not a unit-price difference.",
          "Packages with more items can cost more at the same rate, but here the quotients differ."
        ]
      }
    ],
    "steps": [
      "Three identical trays hold 12 starters in an even arrangement. Use one counter for each starter and one group for each tray.",
      "Find the unit rate, four starters per tray. To fill five trays at the same rate, build five groups of four.",
      "Check whether the ratio remains equivalent: 12 ÷ 3 and 20 ÷ 5 are both four starters per tray."
    ],
    "model": "unitGroups",
    "error": [
      "A learner adds two to both counts and predicts 14 starters for five trays.",
      "Build the two extra trays with four counters each. Connect adding two trays to adding eight starters, then compare the quotients."
    ]
  },
  "nes-114/0004.4": {
    "title": "Distinguish Cubes That Fill From Squares That Cover",
    "questions": [
      {
        "prompt": "A rectangular box is 5 cm long, 3 cm wide, and 4 cm tall. How many cubic centimeters fill it?",
        "options": [
          "60 cm³",
          "15 cm³",
          "47 cm³",
          "94 cm³"
        ],
        "explanations": [
          "There are 15 unit cubes per layer and four layers. Multiply 15 by four.",
          "This counts one layer of cubes. Four such layers fill the box.",
          "This is the sum of areas of three different faces. Interior capacity is a product of three lengths.",
          "This number equals the total surface area in square centimeters. It counts covering rather than filling."
        ]
      },
      {
        "prompt": "A box has two opposite 6-by-4 faces, two 6-by-2 faces, and two 4-by-2 faces. How much cardstock covers it, allowing no overlap or waste?",
        "options": [
          "88 square units",
          "44 square units",
          "48 square units",
          "48 cubic units"
        ],
        "explanations": [
          "Add both of each face: 2 × (24 + 12 + 8) = 88.",
          "This includes one face of each size, leaving out the opposite faces.",
          "This counts only the two largest faces. The four sides need cardstock as well.",
          "The product of three lengths describes the capacity and uses the wrong units for covering."
        ]
      }
    ],
    "steps": [
      "Build the bottom of a 3-by-2-by-2 box with six unit cubes. Add an identical layer to fill the box with twelve cubes.",
      "Count outward-facing squares separately. The two largest pairs of opposite faces have six squares each, and the remaining pair has four each.",
      "The numbers 12 and 32 answer different questions. Use cubic units for filling and square units for covering the outside."
    ],
    "model": "layers",
    "error": [
      "A learner adds the visible square faces to report the volume.",
      "Lift one layer off the model and show that cubes still occupy the inside, including faces hidden where layers meet."
    ]
  },
  "praxis-5004/II.C.2": {
    "title": "Combine Map Layers Before Choosing a Site",
    "questions": [
      {
        "prompt": "In the table, which decision follows the town's two rules?",
        "options": [
          "Advance Birch because its route is under 600 m and the lot is outside the zone.",
          "Advance Mill because the shortest route makes it suitable regardless of flood exposure.",
          "Advance Pine because being outside the flood zone makes it suitable at any distance.",
          "Advance Birch and Pine because the flood rule separates both from Mill."
        ],
        "explanations": [
          "It is the only lot that meets both the distance and flood conditions.",
          "Mill meets the walking rule but fails the flood rule. Both criteria are required.",
          "Pine meets the flood rule but exceeds the 600 m walking limit.",
          "Both avoid the zone, but only Birch meets the other required condition."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "A city is considering bus stops for people using mobility devices. Which additional layer most directly tests whether people can reach each stop from their homes?",
        "options": [
          "Continuous sidewalks, accessible crossings, and curb ramps.",
          "Parcel ownership categories for commercial buildings near the routes.",
          "Population totals by district without the locations of homes or paths.",
          "Street lengths along the bus route after each pickup point."
        ],
        "explanations": [
          "Continuity and crossings describe whether the route can actually be used, which a distance circle cannot show.",
          "Ownership may matter for construction permission, but it does not establish physical access to the stop.",
          "Totals indicate possible demand but cannot show whether particular routes are passable.",
          "That information describes bus travel after boarding, not how riders reach the stop."
        ]
      }
    ],
    "steps": [
      "A town wants a play area outside its mapped flood zone with a walking route of 600 meters or less. The records are fictional.",
      "Check flood exposure and walking distance on the same base map. By distance alone the Mill lot looks best, but it fails the flood criterion.",
      "The Birch lot meets both rules. Before building, verify the crossing and whether the route is usable from the entrance."
    ],
    "evidence": {
      "caption": "Fictional Site Records",
      "header": [
        "Lot",
        "Walking route from school",
        "Mapped flood zone"
      ],
      "rows": [
        [
          "Mill",
          "300 m",
          "Inside"
        ],
        [
          "Birch",
          "550 m",
          "Outside"
        ],
        [
          "Pine",
          "800 m",
          "Outside"
        ]
      ]
    },
    "model": "siteMap",
    "error": [
      "A learner selects the site closest in straight-line distance or reads only one layer.",
      "Have learners cross off any site that fails one required criterion, then trace the actual walking path for the remaining sites."
    ]
  },
  "praxis-5004/II.B.5": {
    "title": "Separate a Growing Population From a Densely Settled One",
    "questions": [
      {
        "prompt": "What does the table establish about Ash and Elm in Year 2?",
        "options": [
          "Ash had the larger population and Elm had the higher population density.",
          "Ash had the larger population and Ash had the higher population density.",
          "Elm had the larger population and Elm had the higher population density.",
          "Elm had the larger population and Ash had the higher population density."
        ],
        "explanations": [
          "Ash has 2,400 people. Elm has 300 people per square kilometer compared with Ash's 200.",
          "Ash has more people, but its area is twice Elm's. Divide each count by its own area.",
          "The density comparison is correct, but Ash has the larger population count.",
          "Both comparisons are reversed. Check the original counts and then calculate people per square kilometer."
        ]
      },
      {
        "prompt": "A town grew by 200 residents. Births exceeded deaths by 120 during the same period, and there were no boundary changes. What would reconcile the population records?",
        "options": [
          "Net migration of 80 more arrivals than departures.",
          "Net migration of 80 more departures than arrivals.",
          "Net migration of 320 more arrivals than departures.",
          "Net migration of 120 more arrivals than departures."
        ],
        "explanations": [
          "Subtract the natural increase of 120 from the total increase of 200. The remaining 80 is positive net migration.",
          "That would reduce the natural increase to 40. The observed growth was greater than the natural increase.",
          "Adding the natural increase to the total counts it twice. The total already includes both sources of change.",
          "The 120 already describes births minus deaths. The migration contribution is the remaining change."
        ]
      }
    ],
    "steps": [
      "Population is a count. Density divides the count by area. Elm has 1,800 people in 6 square kilometers, or 300 per square kilometer.",
      "Ash has more people, but 2,400 spread over 12 square kilometers gives 200 per square kilometer. Elm is denser.",
      "To explain growth, compare records over time. A rising total alone does not tell whether births, deaths, or migration changed the count."
    ],
    "error": [
      "A learner points to the higher total and labels that place both denser and faster-growing.",
      "Make three columns for count, density, and change over time. Ask which raw measurements are needed to fill each one."
    ],
    "evidence": {
      "caption": "Fictional District Records",
      "header": [
        "District",
        "Population in Year 1",
        "Population in Year 2",
        "Land area"
      ],
      "rows": [
        [
          "Elm",
          "1700",
          "1800",
          "6 km²"
        ],
        [
          "Ash",
          "2000",
          "2400",
          "12 km²"
        ]
      ]
    }
  },
  "nes-113/0007.12": {
    "title": "Trace a Repeated Claim to Its Original Source",
    "questions": [
      {
        "prompt": "Which statement correctly reconciles the park records?",
        "options": [
          "The notice scheduled June 7, and the gate log records opening on June 10.",
          "June 7 is the confirmed opening because two newsletters reported it.",
          "June 10 is the date on which the original schedule was published.",
          "The two dates prove that someone fabricated one of the reports."
        ],
        "explanations": [
          "The documents refer to different events. A scheduled date and a documented gate opening can differ.",
          "The newsletters rely on the same notice, which describes a plan rather than observing the reopening.",
          "The gate log dates an action. The planning notice was published on May 28.",
          "The records describe different things, so their dates do not establish fabrication."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "Three websites give the same estimate for attendance at a meeting. Each cites the organizer's press release. What adds the strongest independent check?",
        "options": [
          "A separately maintained entrance count with a record of how it was collected.",
          "A fourth article quoting the same press release and adding nearby traffic conditions.",
          "A shorter summary of the press release written by a different editor.",
          "An organizer's later presentation copying the earlier press release number."
        ],
        "explanations": [
          "An independently collected count can support or challenge the estimate and its method can be examined.",
          "The contextual detail is new, but the attendance claim still has the same origin.",
          "Changing the editor does not create new observational evidence.",
          "The number still comes from the same source even when it appears at a later date."
        ]
      }
    ],
    "steps": [
      "A neighborhood blog and a parent newsletter both claim that a park reopened on June 7. Each links to the same early notice.",
      "Count the shared notice as one line of evidence. Two retellings do not independently confirm that the plan happened.",
      "Compare a dated gate log or direct record from a different origin. Distinguish a planned opening date from the date the gate actually opened."
    ],
    "sources": [
      "Fictional Park Records",
      "Planning notice posted May 28: The reopening is planned for June 7. Two newsletters repeat this date.",
      "Gate log entered June 10: Crew removed the closure sign and unlocked the public gate at 9 a.m."
    ],
    "error": [
      "A learner equates the number of websites repeating a date with the amount of independent evidence.",
      "Draw an arrow from each article to where it got the date. Look for an additional record that observed the actual event."
    ]
  },
  "nes-113/0007.9": {
    "title": "Match the Visual to the Question About Change",
    "questions": [
      {
        "prompt": "A city wants to show where three schools are and how each school's enrollment changed from 2018 through 2023. What combination answers both parts?",
        "options": [
          "A location map and a line graph showing each school on the same annual scale.",
          "A labeled location map and three drawings sized by current enrollment.",
          "A timeline of the schools' opening dates and a list of current enrollments.",
          "A line graph of combined enrollment and a color key identifying the three schools."
        ],
        "explanations": [
          "The map answers where. The lines show the time pattern and allow direct comparisons across schools.",
          "This locates the schools and depicts current enrollment but gives no time trend.",
          "This shows openings and a snapshot but omits locations and the annual enrollment trend.",
          "The aggregate line cannot show which school gained or lost students, and the key does not give locations."
        ]
      },
      {
        "prompt": "A timeline places a 1920 event 2 cm from a 1930 event. On the same scale, how far apart should events in 1930 and 1960 appear?",
        "options": [
          "6 cm",
          "2 cm",
          "3 cm",
          "9 cm"
        ],
        "explanations": [
          "Thirty years is three times the reference interval of ten years, so it takes three times the distance.",
          "Equal label spacing would hide the unequal time gaps. Use the time scale rather than the number of events.",
          "Three counts the ten-year intervals, not their widths. Each interval is two centimeters.",
          "That length would represent 45 years at the stated scale, rather than 30 years."
        ]
      }
    ],
    "steps": [
      "A class records a neighborhood store's opening in 1950, relocation in 1970, and closure in 1990. A timeline uses positions 20 years apart to show timing and equal durations.",
      "A map shows the two locations and surrounding streets. It can answer how far the store moved but does not show how long it operated at either address.",
      "Choose the display by asking whether the relationship is time, location, category size, or association between paired measurements."
    ],
    "error": [
      "A learner spaces timeline labels evenly even when the dates are uneven.",
      "Use a ruler and mark equal-length time intervals first. Put event labels at their actual positions, then check whether the gaps represent elapsed time."
    ]
  },
  "praxis-5002/II.A.1": {
    "title": "Turn Two Sources Into a Supported Recommendation",
    "questions": [
      {
        "prompt": "Which draft uses the fictional refill evidence while avoiding a claim it cannot support?",
        "options": [
          "Trial a second station near the gym and measure whether it shortens the reported lines at comparable times.",
          "Replace the hall station with a gym station, because the survey shows that the whole school enters by the gym.",
          "Keep only the gym station, because its longer line shows students prefer it over every alternative.",
          "Build permanent stations schoolwide, because the two reports prove that extra stations end lines."
        ],
        "explanations": [
          "The two sources support a focused trial. The recommendation includes a way to test whether the change helps.",
          "The survey covers respondents using the gym entrance. It provides no count of how the whole school enters.",
          "Waits can reflect location or demand. The count does not measure preference or show that the hall station is unnecessary.",
          "These reports describe an existing issue. They do not establish that permanent expansion will eliminate lines."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "Which source use is strongest in an explanatory paragraph about the refill lines?",
        "options": [
          "Cite the line counts and use the survey to describe gym users’ responses.",
          "Quote the survey twice so the paragraph contains as many references as the assignment requests.",
          "Combine the two sources into one numeric average for student wait time.",
          "State that students gave up and omit where the information came from."
        ],
        "explanations": [
          "The two attributed sources serve different jobs: measuring the observed line and describing reported behavior.",
          "Repeated quotations from one source do not give a second kind of evidence.",
          "The counts and reports do not contain measured wait durations, so a time average cannot be computed.",
          "Attribution helps a reader distinguish students' reports from direct observations and evaluate the claim."
        ]
      }
    ],
    "steps": [
      "Read the fictional facilities report and survey. The report tells which refill station has lines, while the survey tells what some students say keeps them from using it.",
      "Write one recommendation tied to both: Test a second refill location near the gym so students can fill bottles without joining the long line.",
      "Describe a check rather than guaranteeing success. Compare wait times at both locations before and after the trial."
    ],
    "sources": [
      "Fictional Refill Station Records",
      "Facilities a.m. count: The gym station had a line of at least five students on four mornings. The hall station never had more than two.",
      "Student survey: Twelve of 20 respondents who use the gym entrance reported giving up when the line was long."
    ],
    "error": [
      "A writer says 12 of 20 students prove that most of the school would use the new station.",
      "Name the respondent group and what they actually reported, then explain what result would support the recommendation after a trial."
    ]
  },
  "praxis-5205/IV.K": {
    "title": "Use Two Reading Conditions to Find the Next Teaching Step",
    "questions": [
      {
        "prompt": "Which next step best matches Nia's pattern in the table?",
        "options": [
          "Check vowel-team decoding in new words and a printed passage.",
          "Teach chronology first using the same passage read aloud.",
          "Repeat the listening passage and ask the same questions for a score.",
          "Start teaching how to distinguish a character's opinion from a fact."
        ],
        "explanations": [
          "The listening response suggests she can explain the events when print is removed. Check the specific pattern that interrupted her reading.",
          "The listening sample already shows a coherent explanation. A check of the observed misreadings is the more direct first step.",
          "That repeats an already successful task and offers little evidence about vowel-team reading.",
          "The record does not show a fact-opinion error. Choose instruction connected to the observed difficulty."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "A student reads an unfamiliar passage accurately and understands a retell only after the teacher defines three terms. Which follow-up best tests transfer?",
        "options": [
          "Review the terms in context and have the student use them to explain a new passage.",
          "Have the student repeat the original retell immediately after hearing the teacher's version.",
          "Give the student a more difficult passage on an unrelated topic without checking the vocabulary.",
          "Time another oral reading of the original passage without asking what the terms mean."
        ],
        "explanations": [
          "A new passage checks whether the vocabulary learning carries beyond the original explanation.",
          "Repeating the modeled answer can show imitation and does not test use of the terms in a new setting.",
          "The added difficulty introduces several possible reasons for failure and makes the vocabulary effect unclear.",
          "Fluency timing does not test whether the learner can use the language to understand an unfamiliar text."
        ]
      }
    ],
    "steps": [
      "Compare what happens when the student reads and when similar text is read aloud. In these fictional records, Nia accurately answers listening questions but misreads several vowel teams while reading. Omar reads accurately yet misses the chain of events in both conditions.",
      "For Nia, test print-to-sound mapping of the patterns she actually misread. For Omar, teach how to connect events, and check whether vocabulary or relevant background knowledge also needs support.",
      "Use new matched samples to check the response. One short comparison helps plan instruction and should be combined with further observations."
    ],
    "evidence": {
      "caption": "Fictional Reading Conference Records",
      "header": [
        "Learner",
        "Own reading",
        "Listening to a comparable text"
      ],
      "rows": [
        [
          "Nia",
          "Misreads boat and float and misses the outcome",
          "Explains the main event and outcome"
        ],
        [
          "Omar",
          "Reads accurately and lists events out of order",
          "Lists events out of order"
        ]
      ]
    },
    "error": [
      "A teacher puts both learners in the same rereading group because both missed a meaning question.",
      "Record enough about word reading and meaning to tell the patterns apart. Set one next teaching goal per learner and collect a fresh sample."
    ]
  },
  "praxis-5205/II.E": {
    "title": "Test a Vowel Pattern Before Settling on a Pronunciation",
    "questions": [
      {
        "prompt": "A student reads pilot with a short first vowel. Which teaching move directly targets the error?",
        "options": [
          "Contrast the open pi in pi/lot with a closed syllable and reblend.",
          "Count the two vowels and read each as short before blending.",
          "Mark the final t as silent and reread the second syllable.",
          "Practice changing the pitch on the second syllable without examining the print."
        ],
        "explanations": [
          "The open pi syllable suggests trying long i. Blending and checking meaning verify the word.",
          "A word's vowel count does not determine its sounds. Check the written pattern of each syllable.",
          "The error is at the first vowel. Treating the final t as silent introduces a different error.",
          "Changing pitch can affect phrasing or stress. It does not teach how to try a different first vowel."
        ]
      },
      {
        "prompt": "After teaching a reader to decode open syllables in robot and pilot, which check shows independent application?",
        "options": [
          "Read basic in a new sentence and explain which pattern helped decode it.",
          "Ask the student to repeat robot and pilot after the teacher.",
          "Draw two pictures and have the student match them to the words read aloud.",
          "Have the student count the letters in the two original words."
        ],
        "explanations": [
          "The word changes but the open-syllable pattern still supports trying the long first vowel.",
          "This checks repetition of familiar pronunciations and supplies the decoding decision.",
          "Matching meaning to spoken words does not show how the student decoded a printed word.",
          "Counting letters does not establish vowel choice or whole-word pronunciation."
        ]
      }
    ],
    "steps": [
      "In a fictional reading sample, a student reads robot with the first vowel as short o. Write ro/bot to show the first syllable ending in a vowel.",
      "Contrast ro with a closed syllable such as rob. Try the long vowel in ro, blend both syllables, then verify the whole word in the original sentence.",
      "Explain that division is a strategy for generating a likely pronunciation. Some words require a different division or a different sound, so a reader checks meaning as well."
    ],
    "error": [
      "A learner treats the first division attempt as a rule every word must follow.",
      "Model a second plausible attempt when the first does not match a known spoken word. Use familiar meanings so the check is possible."
    ]
  },
  "nes-890/0008.5": {
    "title": "Choose an Assessment That Shows the Student's Own Reasoning",
    "questions": [
      {
        "prompt": "A student gives accurate interpretive answers in a group, but a peer always reads the evidence first. Which measure clarifies the student's independent evidence selection?",
        "options": [
          "Ask the student to justify a claim from a new passage independently.",
          "Have the student restate the peer's answer in a second group discussion.",
          "Ask a different peer to select a line and have the student record it on a form.",
          "Use a word-reading list and count correct words per minute."
        ],
        "explanations": [
          "A new individual trial removes the peer's selection and samples the same target.",
          "Restating the choice leaves the source of the evidence selection uncertain.",
          "The form changes, but someone else still makes the selection being assessed.",
          "That can show aspects of word reading, but it does not measure evidence selection."
        ]
      },
      {
        "prompt": "Which procedure best checks classwide understanding of a recently taught text feature while preserving individual evidence?",
        "options": [
          "Ask every student to annotate the same diagram and explain its function independently.",
          "Ask each table group to pick a spokesperson and record only each spoken answer.",
          "Show the correct annotation before asking students to copy it into their notebooks.",
          "Count students who raise a hand when asked whether the diagram makes sense."
        ],
        "explanations": [
          "Everyone works on the same criterion, and the teacher can identify each learner's reasoning.",
          "The oral responses represent the spokespeople. They can hide differences within each group.",
          "Copying shows completion, without showing who identified or understood the feature independently.",
          "Self-reports offer some information about confidence but give no sample of demonstrated understanding."
        ]
      }
    ],
    "steps": [
      "A class partner retell shows that two students can produce a coherent summary together. It does not reveal which student made which inference.",
      "Use a short individual passage when planning instruction for one learner. Ask for a response and the line supporting it, then record the reasoning.",
      "Keep the partner activity for supported practice. Use the individual evidence to decide whether a learner needs help making an inference or selecting supporting evidence."
    ],
    "error": [
      "A teacher assigns a shared retell score to each pupil as proof both learned independently.",
      "Collect one fresh individual sample with the needed access supports. Distinguish those supports from prompts that supply the answer."
    ]
  },
  "nes-890/0006.6": {
    "title": "Use a Picture to Extend a Claim From the Text",
    "questions": [
      {
        "prompt": "Which interpretation uses the narration and illustration description accurately?",
        "options": [
          "Raya plans to reach the dock, and the branch may block the direct route.",
          "Raya reaches the dock before the rain by taking the unmarked path.",
          "Raya sets out to clear the branch from the path so others can pass.",
          "The unmarked path leads to the dock because it appears beside the main route."
        ],
        "explanations": [
          "The dock sign and departure support the goal, while the illustrated obstruction supports a possible complication.",
          "Neither source shows her arrival, so the route and outcome remain uncertain.",
          "The branch creates a possible obstacle. The sentence gives no branch-clearing purpose.",
          "Proximity in the picture does not establish the path's destination."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "A character says, “I’m ready,” while an illustration shows a packed bag beside the door and a coat still on its hook. What question best checks integration of the two sources?",
        "options": [
          "What supports the claim of readiness, and what might still be unfinished?",
          "How many words did the character say on the page?",
          "What color is the bag, and how many hooks are pictured?",
          "Does the character always tell the truth, based only on this one picture?"
        ],
        "explanations": [
          "The reader has to connect the claim to visual evidence and distinguish readiness from an action the image does not show.",
          "Counting words uses one source and gives no evidence about the meaning of the picture.",
          "This locates visual details but does not relate them to what the character said.",
          "A single scene does not establish a stable trait. Ask about the specific statement and visible evidence."
        ]
      }
    ],
    "steps": [
      "Read the fictional narration and the written description of the illustration as separate sources. The sentence gives a planned goal. The picture shows a possible barrier that the sentence never names.",
      "Combine them cautiously: Raya intended to reach the dock, but a downed branch may force her to change paths.",
      "Compare with the next page to confirm what she actually did. An illustration can supply evidence without proving what happens next."
    ],
    "sources": [
      "Original Text and Illustration Description",
      "Narration: Raya checked the dock sign and set off before the rain.",
      "Illustration description: A low branch lies across the path to the dock. A second path goes around it but has no destination marker."
    ],
    "error": [
      "A learner says the illustration proves Raya used the alternate path.",
      "Ask the learner to point to something shown, then say what they are inferring from it. Check the later action if the story gives it."
    ]
  },
  "praxis-5025/oral-language-development": {
    "title": "Respond to Identical Silence With Different Supports",
    "questions": [
      {
        "prompt": "Which response best follows the evidence about the two learners in the table?",
        "options": [
          "Give Rae partner rehearsal and model language Sol can use to explain how events connect.",
          "Offer both learners the same word-labeling drill before allowing story discussion.",
          "Ask Rae to retell first in front of the group and ask Sol to copy picture labels.",
          "Give both children the model retell and score any repeated line as independent language."
        ],
        "explanations": [
          "The first support changes the conversational setting. The second targets an observed difficulty in linking events.",
          "Rae already produces a detailed retell. Neither observation identifies word labeling as the common need.",
          "This raises the participation demand for Rae and leaves Sol's event relationships unaddressed.",
          "Repeating a provided line is supported production and cannot establish each child's independent language use."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "Which follow-up best shows that a picture sequence helped Sol learn to connect events?",
        "options": [
          "Use new pictures and fewer prompts, and listen for Sol’s event links.",
          "Show the practiced pictures again and count the nouns that Sol names.",
          "Repeat the exact modeled sentence and ask Sol to echo it more quickly.",
          "Ask whether Sol enjoyed the first story and use a smile as evidence of learning."
        ],
        "explanations": [
          "The new story and reduced prompting test whether Sol can use the language to reason across events.",
          "Naming objects can be a strength. The target concerns connections among events.",
          "An echo can support practice but does not show independent use in a new sample.",
          "Engagement is worth observing, but it does not demonstrate the language connection."
        ]
      }
    ],
    "steps": [
      "Two children are quiet during a whole-group story discussion. Rae tells a detailed version to a partner later. Sol points to pictures but has difficulty stating how events connect in both settings.",
      "Offer Rae a private rehearsal before a voluntary turn. Offer Sol a picture sequence and model a sentence that connects two actions.",
      "Listen again on a new story. Look for an independently shared idea from Rae and a clearer connection between events from Sol. Use additional observations and family input if the pattern persists."
    ],
    "evidence": {
      "caption": "Fictional Classroom Observations",
      "header": [
        "Learner",
        "Whole group",
        "Partner discussion"
      ],
      "rows": [
        [
          "Rae",
          "Quiet",
          "Uses complete ideas in a detailed retell"
        ],
        [
          "Sol",
          "Quiet",
          "Names pictured objects but does not link the events"
        ]
      ]
    },
    "error": [
      "A teacher interprets silence in a group as evidence that both children lack story vocabulary.",
      "Compare settings and response types. A familiar partner or more wait time may help one learner, while another may need an explicit language model."
    ]
  },
  "praxis-5005/III.F.2": {
    "title": "Use Repeated Readings to Judge an Apparent Difference",
    "questions": [
      {
        "prompt": "What is the best conclusion from the helicopter trial table?",
        "options": [
          "B’s mean was slightly higher, but the trial readings overlap.",
          "B always stayed in the air longer, because its longest flight was 2.2 seconds.",
          "A has the higher mean because its readings are closer together.",
          "A and B had identical results because some readings match."
        ],
        "explanations": [
          "This distinguishes a descriptive result from a reliable difference between designs.",
          "B also had a 1.8-second flight, the same as A's shortest flight. A maximum says little about every run.",
          "Consistency describes spread. It does not determine which mean is higher.",
          "Matching readings show overlap, while the full sets and their means still differ."
        ],
        "repeatEvidence": true
      },
      {
        "prompt": "Two students' stopwatches differ by about 0.3 s when timing the same flight. The measured difference between two designs is about 0.1 s. What action best addresses the problem?",
        "options": [
          "Use the same video timing rule and repeat trials for both designs.",
          "Average these two stopwatch values and report the result to four decimals.",
          "Use the larger stopwatch value for the design expected to fly longer.",
          "Reduce the number of trials so observers can take more time between releases."
        ],
        "explanations": [
          "The technique reduces inconsistent reaction-time decisions, which are larger than the apparent design effect.",
          "Extra decimals do not remove inconsistent timing. Report precision consistent with the method.",
          "Choosing the reading based on the expectation biases the comparison.",
          "Fewer trials provide less information about variability and do not standardize the timing rule."
        ]
      }
    ],
    "steps": [
      "A class tests two paper helicopter shapes with the same release height. Time the flights three times per shape and keep the original readings.",
      "The first shape's mean is 1.9 s and the second's is 2.0 s. The ranges overlap: 1.8–2.0 s for the first and 1.8–2.2 s for the second.",
      "The second mean is higher in this small sample. Collect more trials with a consistent release and video timing before claiming a reliable design advantage."
    ],
    "evidence": {
      "caption": "Fictional Helicopter Trials",
      "header": [
        "Shape",
        "Trial 1",
        "Trial 2",
        "Trial 3"
      ],
      "rows": [
        [
          "A",
          "1.8 s",
          "2.0 s",
          "1.9 s"
        ],
        [
          "B",
          "2.2 s",
          "1.8 s",
          "2.0 s"
        ]
      ]
    },
    "error": [
      "A learner concludes that the largest single observation proves shape B is better.",
      "Circle the largest and smallest readings for each shape. Ask how much the reading changes between trials without changing the design."
    ]
  },
  "praxis-5005/I.B.1": {
    "title": "Trace a Grain From Rock to Deposit",
    "questions": [
      {
        "prompt": "A crack widens in a boulder and flakes form. Later, a stream carries the flakes to a pool where they settle. Which sequence fits the observations?",
        "options": [
          "Weathering, then erosion, then deposition.",
          "Erosion, then weathering, then deposition.",
          "Weathering, then deposition, then erosion.",
          "Deposition, then weathering, then erosion."
        ],
        "explanations": [
          "Breaking, moving, and settling correspond to the three observations in that order.",
          "The first event makes fragments. Transport begins in the second event.",
          "Transport precedes settling. The stream moves the flakes before they reach the pool.",
          "The first observation concerns a crack in the original rock. Settling is the last event."
        ]
      },
      {
        "prompt": "A stream tray has the same slope for both runs. Adding a flat basin at the end creates a pile of sand there. What observation best supports deposition in the basin?",
        "options": [
          "Sand carried into the basin settles and remains after drainage.",
          "A dry clod at the top of the slope breaks into smaller pieces before the run.",
          "Particles continue past the basin and leave the tray in suspension.",
          "The water is cloudy upstream before the basin is added."
        ],
        "explanations": [
          "The evidence shows the sediment was transported and then left behind in that location.",
          "That is evidence about physical weathering at the source, not deposition in the basin.",
          "Those particles are still being transported through the basin.",
          "Cloudy water may contain moving sediment but does not show where it settled."
        ]
      }
    ],
    "steps": [
      "Picture a rock at the top of a slope. Water in a crack freezes, expands, and helps a piece break loose. Breaking rock into pieces is physical weathering.",
      "After rain, running water picks up that grain and moves it downhill. That transport is erosion.",
      "Where the water enters a broad, quieter basin, the grain can settle. Material left behind is deposited."
    ],
    "model": "sediment",
    "error": [
      "A learner sees rock fragments at the base of a hill and calls everything weathering.",
      "Give the learner a paper grain to move through a labeled slope model. At each stop, ask whether the material changed, moved, or settled."
    ]
  },
  "nes-114/0007.5": {
    "title": "Compare Shadow Size While Keeping Other Distances Fixed",
    "questions": [
      {
        "prompt": "The card is moved toward a fixed point light while the screen stays in place. What should happen to the shadow?",
        "options": [
          "The shadow gets wider even though the dimensions of the card stay the same.",
          "The shadow gets smaller because the card is farther from the screen.",
          "The shadow keeps its size because the card's dimensions stay the same.",
          "The shadow disappears because a closer card receives more light."
        ],
        "explanations": [
          "The card blocks a wider region on the distant screen when it is closer to the source of the spreading rays.",
          "That extra distance lets the blocked region spread farther before reaching the screen, so the size increases.",
          "Shadow size also depends on the geometry of the light, card, and screen.",
          "The opaque card still blocks light. Brightness at the card does not make it transparent."
        ]
      },
      {
        "prompt": "What plan best tests how card position affects a shadow's width?",
        "options": [
          "Move the same card through marked positions with a fixed light and screen.",
          "Use a larger card each time the card is moved closer to the light.",
          "Move the screen and light together whenever the card changes position.",
          "Move the card to two positions and estimate each shadow with different units."
        ],
        "explanations": [
          "Only card position changes. Width can be measured with the same scale at each position.",
          "Card size and position both change, so either could contribute to the result.",
          "Altering all distances makes it hard to identify which geometric change caused the effect.",
          "Using incompatible units without conversion makes the comparison difficult. Hold the measurement method constant."
        ]
      }
    ],
    "steps": [
      "Put a card between a small light and a screen. Keep the light and screen fixed. Observe the outline with the card near the screen.",
      "Move the same card closer to the light. The card blocks rays that spread outward across more of the distant screen, so the shadow grows.",
      "Use the same card, screen, and light to isolate distance. Repeat at two marked positions and measure the widest part of each shadow."
    ],
    "model": "shadow",
    "error": [
      "A learner changes the size of the card and moves the light, then attributes the change to light distance alone.",
      "Place tape marks for fixed objects and change only the card position. Repeat the comparison with the same card."
    ]
  },
  "praxis-5091/assessment-design-and-instructional-decisions": {
    "title": "Record the Decision and the Execution Separately",
    "questions": [
      {
        "prompt": "The learner chooses an open partner consistently but throws behind that partner. What is the best next teaching move?",
        "options": [
          "Model leading a moving receiver and track placement separately from choice.",
          "Reteach the definition of an open partner and score only correct choices.",
          "Have the receiver remain still and count all completed passes as good choices.",
          "Score every pass as a failure until the learner places it accurately."
        ],
        "explanations": [
          "The record isolates a placement difficulty. Keeping the choice score checks whether the tactical skill stays intact.",
          "Correct choices are already consistent. This plan offers no instruction or measure for throwing placement.",
          "This may simplify practice, but the completion score still blends a choice with its execution.",
          "One total hides useful evidence of correct tactical decisions and does not describe what to teach."
        ]
      },
      {
        "prompt": "Which new assessment best measures whether a learner can choose an open receiver without being helped?",
        "options": [
          "Use a new defender arrangement and record the receiver selected before each throw.",
          "Use the practiced arrangement and let the teacher point to the receiver before each throw.",
          "Remove defenders and score the fastest completed pass in each trial.",
          "Tell all receivers to move to the same cone and score only arm mechanics."
        ],
        "explanations": [
          "Changing the arrangement tests the choice, and scoring before the throw separates it from execution.",
          "The cue supplies the decision, so the result does not establish independent selection.",
          "With no defender there is little evidence about choosing an open route, and speed is a different criterion.",
          "The setup removes the meaningful choice and shifts the assessment to execution form."
        ]
      }
    ],
    "steps": [
      "In a small-sided passing drill, assess the decision to choose an open partner before evaluating pass accuracy. One short mark per trial can record each outcome.",
      "A learner may choose the open partner on four of five trials and complete only one pass. That points to an execution need more than a recognition need under these conditions.",
      "Keep the decision task, model one passing cue, and compare both outcomes again with an equivalent but unfamiliar arrangement."
    ],
    "error": [
      "A teacher scores every incomplete pass as a tactical mistake.",
      "Record the intended receiver before the ball is sent. Then score the result of the throw independently, so instruction can address the right issue."
    ]
  },
  "nes-516/observing-and-recording-learning": {
    "title": "Select an Observation Method That Matches the Skill",
    "questions": [
      {
        "prompt": "Which observation best answers whether a learner consistently lands with control?",
        "options": [
          "Record the share of landings that meet the control criterion.",
          "Record how many turns the learner takes during class.",
          "Record whether the learner can name the landing cues after class.",
          "Record the longest jump and use it as the landing score."
        ],
        "explanations": [
          "The numerator and total show the proportion of successful attempts using a consistent observable rule.",
          "Turn count measures opportunity. It does not establish the quality of the landings.",
          "The answer measures knowledge of cues. The target here is observed performance.",
          "Distance and control are different outcomes. A long jump can end in an uncontrolled landing."
        ]
      },
      {
        "prompt": "One student shows six controlled landings in eight tries, and a second shows four in five. What conclusion is justified?",
        "options": [
          "The second has a higher observed success rate in this small sample.",
          "The first has a higher observed success proportion because six is greater than four.",
          "Both have the same proportion because both missed fewer than three landings.",
          "The second is definitively more skilled because four of five exceeds six of eight."
        ],
        "explanations": [
          "Four of five is 80 percent and six of eight is 75 percent. More comparable trials would improve confidence.",
          "Comparing only successful counts ignores the different numbers of opportunities.",
          "Having small miss counts does not make the fractions equal. Use each student's total attempts.",
          "The observed proportion is higher, but small trial samples do not establish a reliable general difference."
        ]
      }
    ],
    "steps": [
      "A PE teacher wants to know how often students clear the landing zone after a jump and whether they land with control. Define the two behaviors so another observer can spot them.",
      "Record one mark for each controlled landing out of a known number of jumps, and note whether the student clears the zone before the next turn.",
      "Check again in a different station where the zone is marked differently but the expectations stay the same."
    ],
    "error": [
      "A teacher counts only the number of jumps and assumes more jumps mean better landings.",
      "Give each trial a separate control mark and a separate clearance mark. Compare proportion of successful trials when learners have different numbers of turns."
    ]
  }
};

function lessonModelMarks(count) {
  return Array.from({ length: count }, () => "<i></i>").join("");
}

function lessonModelStrip(parts, filled) {
  return `<div class="lesson-model-strip" style="--parts:${parts}">${lessonModelMarks(filled)}${"<i class='unfilled'></i>".repeat(parts - filled)}</div>`;
}

const lessonModels = {
  tileBorder: {
    label: "Rearrange Six Square Tiles",
    prediction: "Predict whether the boundary will stay the same when the six tiles are rearranged.",
    states: [
      ["Build one long row", "One row of six tiles covers six square units. The boundary measures 14 units.", [6, 14]],
      ["Build two shorter rows", "Two rows of three tiles still cover six square units. The boundary is now 10 units.", [3, 10]]
    ],
    draw: ([columns, length]) => `<div class="lesson-tile-border">
      <div class="lesson-tiles" style="--columns:${columns}">${lessonModelMarks(6)}</div>
      <span>Area: 6 square units · Boundary: ${length} units</span>
    </div>`
  },
  fractionDifference: {
    label: "Remove Equal Pieces From the Same Whole",
    prediction: "How many pieces will remain when one fourth is taken away?",
    states: [
      ["Shade five sixths", "First, shade five of the six equal parts.", [6, 5, 0]],
      ["Mark twelfths", "Partition each sixth into two. The same shaded length is now ten twelfths.", [12, 10, 0]],
      ["Take away one fourth", "One fourth equals three twelfths. Remove three of the ten shaded parts to leave seven twelfths.", [12, 7, 3]]
    ],
    draw: ([parts, remaining, removed]) => `<div class="lesson-model-strip" style="--parts:${parts}">
      ${lessonModelMarks(remaining)}${'<i class="removed"></i>'.repeat(removed)}${'<i class="unfilled"></i>'.repeat(parts - remaining - removed)}
    </div>${removed ? '<span>Striped pieces were removed.</span>' : ''}`
  },
  unitGroups: {
    label: "Extend a Constant Rate",
    prediction: "If two more trays are added, predict how many more counters will be needed.",
    states: [
      ["Fill three trays", "Three trays filled with four starters each hold twelve starters.", 3],
      ["Fill five trays", "Five trays at the same rate hold twenty starters. Two added trays need eight more starters.", 5]
    ],
    draw: count => `<div class="lesson-trays">${Array.from({ length: count }, () => `<span>${lessonModelMarks(4)}</span>`).join("")}</div>`
  },
  layers: {
    label: "Build a Box in Layers",
    prediction: "How many unit cubes will the second layer add?",
    states: [
      ["Show the bottom layer", "The bottom layer has two rows of three cubes, for six cubic units.", 1],
      ["Add the top layer", "Two layers have six cubes each. The complete box holds twelve cubic units.", 2]
    ],
    draw: count => `<div class="lesson-cube-layers">${Array.from({ length: count }, (_, index) =>
      `<div><span>Layer ${index + 1}</span><div class="lesson-tiles" style="--columns:3">${lessonModelMarks(6)}</div></div>`).join("")}</div>`
  },
  siteMap: {
    label: "Compare Site Criteria",
    prediction: "Predict which location will meet both rules before turning on both layers.",
    states: [
      ["Show the walking routes", "Mill is 300 m away, Birch is 550 m away, and Pine is 800 m away. Mill and Birch meet the distance rule.", 0],
      ["Show the flood zone", "Mill is inside the flood zone. Birch and Pine are outside the zone.", 1],
      ["Show both criteria", "Only Birch is outside the flood zone and within the 600 m walking limit.", 2]
    ],
    draw: state => `<div class="lesson-site-map">${[["Mill", 300, true], ["Birch", 550, false], ["Pine", 800, false]].map(([name, distance, flood]) =>
      `<span class="${state !== 0 && flood ? "flood" : ""}${state === 2 && !flood && distance <= 600 ? " eligible" : ""}">
        <b>${name}</b>${state !== 1 ? `<small>${distance} m</small>` : ""}${state !== 0 ? `<small>${flood ? "Inside zone" : "Outside zone"}</small>` : ""}
      </span>`).join("")}</div>`
  },
  sediment: {
    label: "Follow One Grain Down the Slope",
    prediction: "Decide where the grain changes, where it moves, and where it is left behind.",
    states: [
      ["Break a fragment loose", "Weathering: the parent rock breaks and a grain forms at the top of the slope.", 0],
      ["Carry the grain", "Erosion: running water carries the grain down the slope.", 1],
      ["Let the grain settle", "Deposition: the grain settles on the basin floor as the flow slows.", 2]
    ],
    draw: step => `<div class="lesson-sediment-path">
      ${["Rock", "Slope", "Basin"].map((label, index) => `<span>${label}${step === index ? "<i></i>" : ""}</span>`).join("")}
    </div>`
  },
  shadow: {
    label: "Move a Card Between a Light and Screen",
    prediction: "Which card position makes the wider shadow on the screen?",
    states: [
      ["Card closer to the screen", "The blocked rays cover a smaller part of the screen.", [70, 13]],
      ["Card closer to the light", "The same card blocks a wider region on the screen when it is closer to the light.", [38, 24]]
    ],
    draw: ([card, halfShadow]) => `<div class="lesson-shadow-stage" style="--card:${card}%;--top:${50 - halfShadow}%;--bottom:${50 + halfShadow}%">
      <span class="lesson-shadow-light"></span><span class="lesson-shadow-beam"></span>
      <span class="lesson-shadow-card"></span><span class="lesson-shadow-screen"></span><span class="lesson-shadow-blocked"></span>
    </div><div class="lesson-shadow-labels"><span>Light</span><span>Screen</span></div>`
  },
  array: {
    label: "Account for the Four Partial Products",
    states: [
      ["Show the common shortcut", "Two regions are marked: 30 × 10 and 4 × 7. The other two are still uncounted.", false],
      ["Fill the missing regions", "Add 4 × 10 and 30 × 7. The four regions total 578.", true]
    ],
    draw: complete => `<div class="lesson-array">
      <span>30 × 10</span><span>${complete ? "4 × 10" : "?"}</span>
      <span>${complete ? "30 × 7" : "?"}</span><span>4 × 7</span>
    </div>`
  },
  cart: {
    label: "Read the Cart Graph",
    states: [
      ["Look at the climb", "From 0 to 2 seconds, position increased from 0 to 2 meters. The velocity was +1 m/s.", 0],
      ["Look at the flat segment", "From 2 to 4 seconds, position stayed at 2 meters. The cart was stopped.", 1],
      ["Look at the decline", "From 4 to 5 seconds, position fell from 2 to 1 meter. The velocity was −1 m/s.", 2]
    ],
    draw: active => `<div class="lesson-graph"><div class="lesson-graph-axis">Position (m)</div>
      <div class="lesson-plot">
        <span class="lesson-y-label" style="--level:0%">0</span>
        <span class="lesson-y-label" style="--level:33.33%">1</span>
        <span class="lesson-y-label" style="--level:66.67%">2</span>
        ${[[0, 2, 0, 2], [2, 4, 2, 2], [4, 5, 2, 1]].map(([start, end, first, last], index) =>
          `<i class="${index === active ? "active" : ""}" style="--start:${start * 20}%;--end:${end * 20}%;--first:${100 - first / 3 * 100}%;--last:${100 - last / 3 * 100}%"></i>`).join("")}
        ${[0, 1, 2, 3, 4, 5].map(time => `<span class="lesson-x-label" style="--at:${time * 20}%">${time}</span>`).join("")}
      </div><div class="lesson-graph-time">Time (s)</div>
    </div>`
  },
  regroup: {
    label: "Trade Base-Ten Blocks",
    states: [
      ["Show 13 tens", "2 hundreds + 13 tens + 7 ones = 337", [2, 13, 7]],
      ["Trade 10 tens for 1 hundred", "3 hundreds + 3 tens + 7 ones = 337. The total stayed the same.", [3, 3, 7]]
    ],
    draw: counts => counts.map((count, index) =>
      `<div class="lesson-model-blocks blocks-${index}">${lessonModelMarks(count)}</div>`).join("")
  },
  fractions: {
    label: "Repartition Two Equal-Size Strips",
    states: [
      ["Show fourths and sixths", "Top strip: 3 of 4 equal parts shaded. Bottom strip: 5 of 6 equal parts shaded.", [4, 3, 6, 5]],
      ["Mark both in twelfths", "Top strip: 9 of 12 shaded. Bottom strip: 10 of 12 shaded. The bottom strip shows the greater fraction.", [12, 9, 12, 10]]
    ],
    draw: ([top, a, bottom, b]) => lessonModelStrip(top, a) + lessonModelStrip(bottom, b)
  },
  balance: {
    label: "Keep the Sides in Balance",
    states: [
      ["Start with both sides equal", "Three cups and four counters balance 19 counters.", [3, 4, 19]],
      ["Remove 4 counters from each side", "Three cups balance 15 counters.", [3, 0, 15]],
      ["Make 3 equal groups", "One cup balances 5 counters, so x = 5.", [1, 0, 5]]
    ],
    draw: ([cups, left, right]) => `<div class="lesson-model-equation"><span>${'<b class="lesson-model-cup">x</b>'.repeat(cups)} ${lessonModelMarks(left)}</span><b>=</b><span>${lessonModelMarks(right)}</span></div>`
  },
  angles: {
    label: "Turn the Angle",
    states: [
      ["Start with a level ray", "The turn between the two rays measures 90°. It is a right angle.", 0],
      ["Rotate both rays together", "Both rays turned 35°. The opening still measures 90°.", 35]
    ],
    draw: turn => `<div class="lesson-model-angle"><i style="--ray:${turn}deg"></i><i style="--ray:${turn - 90}deg"></i></div>`
  },
  decimals: {
    label: "Compare Decimal Grids",
    states: [
      ["Shade 6 tenths", "The first grid shows 6 filled rows, or 60 hundredths.", [60]],
      ["Add 58 hundredths", "The second grid shows 58 hundredths. The first has 2 more hundredths shaded, so 0.6 > 0.58.", [60, 58]]
    ],
    draw: counts => `<div class="lesson-decimal-grids">${counts.map(count =>
      `<div class="lesson-decimal-grid">${lessonModelMarks(count)}${"<i class='unfilled'></i>".repeat(100 - count)}</div>`).join("")}</div>`
  },
  sounds: {
    label: "Move Sound Counters",
    states: [
      ["Map slip", "Four counters: /s/ /l/ /ĭ/ /p/. Say each sound once as you touch a counter.", 4],
      ["Take away /s/", "Three counters: /l/ /ĭ/ /p/. Blend those sounds to say lip.", 3]
    ],
    draw: count => `<div class="lesson-sound-counters">${lessonModelMarks(count)}</div>`
  },
  frames: {
    label: "Switch Reference Points",
    states: [
      ["Watch from the sidewalk", "The bus moves from grid mark 1 to mark 4. The bag moves with the bus relative to the streetlight at mark 5.", true],
      ["Watch from the bus seat", "The bag stays beside the same seat. Its position relative to that seat stays constant.", false]
    ],
    draw: sidewalk => `<div class="lesson-frame-positions">${["Before", "After"].map((time, index) =>
      `<div><b>${time}</b><div class="lesson-frame-track">
        <span style="--slot:${sidewalk && !index ? 1 : 4}">${sidewalk ? "Bus" : "Bag"}</span>
        <span style="--slot:5">${sidewalk ? "Light" : "Seat"}</span>
      </div></div>`).join("")}</div>`
  }
};

function lessonEvidence(lesson) {
  const { evidence, sources } = lesson;
  return (evidence ? `<div class="lesson-evidence-table" tabindex="0" role="region" aria-label="${html(evidence.caption)}">
      <table><caption>${html(evidence.caption)}</caption>
        <thead><tr>${evidence.header.map(text => `<th scope="col">${html(text)}</th>`).join("")}</tr></thead>
        <tbody>${evidence.rows.map(row => `<tr>${row.map((text, col) => col === 0
          ? `<th scope="row">${html(text)}</th>` : `<td>${html(text)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>` : "") + (sources ? `<div class="lesson-evidence-sources"><h3>${html(sources[0])}</h3>
      ${sources.slice(1).map(source => `<blockquote>${html(source)}</blockquote>`).join("")}
    </div>` : "");
}

function lessonModel(key) {
  const model = lessonModels[key];
  const [, summary, state] = model.states[0];
  return `<div class="lesson-model" data-lesson-model="${key}">
    <h3>${model.label}</h3>
    ${model.prediction ? `<p>${model.prediction}</p>` : ""}
    <div class="lesson-model-controls" role="group" aria-label="${model.label}">
      ${model.states.map(([label], index) => `<button type="button" class="button" data-lesson-state="${index}" aria-pressed="${index === 0}">${label}</button>`).join("")}
    </div>
    <div class="lesson-model-display" data-lesson-drawing aria-hidden="true">${model.draw(state)}</div>
    <p class="lesson-model-summary" data-lesson-summary role="status" aria-atomic="true">${summary}</p>
  </div>`;
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-lesson-state]");
  if (!button) return;
  const panel = button.closest("[data-lesson-model]");
  if (!panel || button.getAttribute("aria-pressed") === "true") return;
  const model = lessonModels[panel.dataset.lessonModel];
  const [, summary, state] = model.states[Number(button.dataset.lessonState)];
  panel.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
  button.setAttribute("aria-pressed", "true");
  panel.querySelector("[data-lesson-drawing]").innerHTML = model.draw(state);
  panel.querySelector("[data-lesson-summary]").textContent = summary;
});

function peWorkedPractice(id) {
  const exam = Object.hasOwn(lessonWorkedCases, "nes-516/" + id) ? "nes-516" : "praxis-5091";
  const entry = exam + "/" + id;
  const lesson = lessonWorkedCases[entry];
  if (!lesson) return "";
  return lessonWorkedPractice(exam, id) + `<section class="subsection concept-check" aria-labelledby="pe-transfer-title">
    <h2 id="pe-transfer-title">Apply the Skill in a New Situation</h2>
    ${lesson.questions.map((item, index) => `<fieldset data-pe-worked-question="${index}" data-pe-worked-case="${entry}">
      <legend>${html(item.prompt)}</legend>
      ${shuffled(item.options.map((_, choice) => choice)).map(choice =>
        `<button type="button" class="choice concept-answer" data-pe-worked-choice="${choice}">${html(item.options[choice])}</button>`).join("")}
      <div data-pe-worked-feedback aria-live="polite" aria-atomic="true"></div>
    </fieldset>`).join("")}
  </section>`;
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-pe-worked-choice]");
  if (!button) return;
  const field = button.closest("[data-pe-worked-question]");
  const item = lessonWorkedCases[field.dataset.peWorkedCase].questions[Number(field.dataset.peWorkedQuestion)];
  const choice = Number(button.dataset.peWorkedChoice);
  for (const option of field.querySelectorAll("[data-pe-worked-choice]")) {
    option.classList.toggle("correct", option.dataset.peWorkedChoice === "0");
    option.classList.toggle("missed", option === button && choice !== 0);
  }
  field.querySelector("[data-pe-worked-feedback]").innerHTML = choice === 0
    ? `<p class="feedback">Correct. ${html(item.explanations[0])}</p>`
    : nes114IncorrectFeedback(item, choice);
});

function lessonWorkedPractice(exam, id) {
  const lesson = lessonWorkedCases[exam + "/" + id];
  if (!lesson) return "";
  return `<section class="subsection lesson-worked-practice" aria-labelledby="lesson-worked-title">
    <h2 id="lesson-worked-title">${html(lesson.title)}</h2>
    ${lessonEvidence(lesson)}
    <h3>Work Through an Example</h3>
    <ol>${lesson.steps.map(step => `<li>${html(step)}</li>`).join("")}</ol>
    ${lesson.model ? lessonModel(lesson.model) : ""}
    <h3>Recognize and Fix a Common Error</h3>
    <p><strong>What you might see.</strong> ${html(lesson.error[0])}</p>
    <p><strong>How to help.</strong> ${html(lesson.error[1])}</p>
  </section>`;
}

function reviseLessonQuiz(exam, id, original) {
  const lesson = lessonWorkedCases[exam + "/" + id];
  if (!lesson) return { items: original, retired: [] };
  const items = [...original];
  const retired = [];
  const replacedFamilies = new Set();
  // Keep at least one original example from each family and preserve existing review keys.
  let candidate = items.length - 1;
  lesson.questions.forEach(({ prompt, options, explanations, repeatEvidence }, index) => {
    const item = {
      prompt, options, explanations, explanation: explanations[0],
      family: "worked-transfer:" + id + ":" + index,
      reviewKey: "worked-transfer:" + id + ":" + index,
      exhibit: repeatEvidence ? () => lessonEvidence(lesson) : undefined
    };
    if (exam === "praxis-5003") {
      item.topic = praxis5003TopicId(id);
      item.section = praxis5003Section(id).id;
      item.path = praxis5003Path(id);
      item.skill = praxis5003SkillLessons.get(id).title;
    }
    while (candidate >= 0) {
      const { family } = original[candidate];
      if (family && !replacedFamilies.has(family) && original.findIndex(other => other.family === family) < candidate) break;
      candidate--;
    }
    if (candidate >= 0 && original.length >= 15) {
      const previous = original[candidate];
      retired.push({ index: candidate, item: previous });
      replacedFamilies.add(previous.family);
      items[candidate--] = item;
    } else {
      items.push(item);
    }
  });
  return { items, retired };
}

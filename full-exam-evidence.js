"use strict";

// Original assessment exhibits, indexed by the positions they replace.
const fullExamEvidenceBank = {
  "praxis-5003": {
    "2": {
      "evidence": {
        "title": "Science Center Liquid Inventory",
        "table": {
          "headers": [
            "Storage unit",
            "Number of units"
          ],
          "rows": [
            [
              "Full liters",
              "3"
            ],
            [
              "Tenth-liter portions",
              "27"
            ],
            [
              "Hundredth-liter portions",
              "46"
            ]
          ]
        }
      },
      "options": [],
      "explanations": [],
      "prompt": "Use the inventory to find the total amount of liquid. Enter the amount in liters.",
      "explanation": "Regroup 27 tenths as 2.7 liters and 46 hundredths as 0.46 liter. Add 3 + 2.7 + 0.46 to get 6.16 liters.",
      "numeric": 6.16,
      "numericMistakes": {
        "5.746": "Write 27 tenths as 2.7 and 46 hundredths as 0.46 before adding. Appending counts as digits misplaces the units.",
        "5.7": "This leaves out the hundredth-liter portions. Add 0.46 liter after counting the full liters and tenths."
      }
    },
    "7": {
      "evidence": {
        "title": "Student’s Area Model for 37 × 26",
        "table": {
          "headers": [
            "Row factor",
            "20",
            "6"
          ],
          "rows": [
            [
              "30",
              "600",
              "180"
            ],
            [
              "7",
              "140",
              "Blank"
            ]
          ]
        }
      },
      "options": [
        "7 × 6 = 42",
        "30 × 6 = 180",
        "7 × 20 = 140",
        "37 × 6 = 222"
      ],
      "explanations": [
        "The missing cell lies where the row for 7 meets the column for 6, so it represents 42.",
        "That product belongs in row 30, column 6. It is already recorded.",
        "That product belongs in row 7, column 20. The missing region has width 6.",
        "This is the entire column for 6. The model already counts 180 in that column."
      ],
      "prompt": "The student has filled three cells. Which entry completes the remaining cell?",
      "explanation": "The missing cell lies where the row for 7 meets the column for 6, so it represents 42."
    },
    "8": {
      "evidence": {
        "title": "Tile Cards for One Equal-Sized Whole",
        "table": {
          "headers": [
            "Card",
            "Marked part"
          ],
          "rows": [
            [
              "J",
              "1 of 4 equal tiles"
            ],
            [
              "K",
              "3 of 8 equal tiles"
            ],
            [
              "L",
              "6 of 16 equal tiles"
            ],
            [
              "M",
              "2 of 8 equal tiles"
            ],
            [
              "N",
              "2 of 4 equal tiles"
            ]
          ]
        }
      },
      "options": [
        "J and K",
        "L and M",
        "K and L",
        "N and J"
      ],
      "explanations": [
        "Regroup the fourth as two eighths and add the three eighths from K.",
        "Reduce 6/16 to 3/8. Add M’s two eighths to reach five eighths.",
        "These two cards show three eighths each. Their sum is six eighths.",
        "Four eighths and two eighths total six eighths. Compare in one unit first."
      ],
      "prompt": "Which two pairs of cards show marked amounts that add to exactly five eighths of one whole? Select exactly two.",
      "explanation": "J is 2/8 and K is 3/8. L is 3/8 and M is 2/8. Both pairs total 5/8.",
      "correct": [
        0,
        1
      ]
    },
    "14": {
      "evidence": {
        "title": "Price Tags for Bulk Clay",
        "table": {
          "headers": [
            "Pack",
            "Weight (oz)",
            "Price"
          ],
          "rows": [
            [
              "A",
              "12",
              "$4.20"
            ],
            [
              "B",
              "18",
              "$5.76"
            ],
            [
              "C",
              "24",
              "$7.92"
            ]
          ]
        }
      },
      "options": [
        "B, by $0.01 per ounce",
        "B, by $0.03 per ounce",
        "C, by $0.02 per ounce",
        "A, by $1.56 per ounce"
      ],
      "explanations": [
        "Divide price by ounces. A is $0.35/oz, B is $0.32/oz, and C is $0.33/oz. B beats the next-best pack, C, by one cent.",
        "Three cents compares B with A. The question asks for the difference between B and C, the next-best pack.",
        "C beats A by two cents per ounce, but B costs even less per ounce than C.",
        "A has the lowest package price. $1.56 is a difference in package prices, and it does not compare equal ounces."
      ],
      "prompt": "Which pack gives the lowest price per ounce, and by how much is it cheaper per ounce than the next-best choice?",
      "explanation": "Divide price by ounces. A is $0.35/oz, B is $0.32/oz, and C is $0.33/oz. B beats the next-best pack, C, by one cent."
    },
    "15": {
      "evidence": {
        "title": "Discount and Tax Rules at a Shop",
        "table": {
          "headers": [
            "Receipt entry",
            "Value"
          ],
          "rows": [
            [
              "Sticker price",
              "$80.00"
            ],
            [
              "Member discount",
              "15% of the sticker price"
            ],
            [
              "Sales tax",
              "5% of the discounted price"
            ]
          ]
        }
      },
      "options": [],
      "explanations": [],
      "prompt": "Enter the final amount charged, in dollars.",
      "explanation": "Take 15% off $80 to get $68. Calculate 5% of $68 ($3.40), then add that tax to get $71.40.",
      "numeric": 71.4,
      "numericMistakes": {
        "72": "Tax is based on $68, not on the original $80.",
        "68": "This is the discounted price. The receipt still adds five percent tax."
      }
    },
    "16": {
      "evidence": {
        "title": "Rental Charges by Hours Used",
        "graph": {
          "xLabel": "Hours used",
          "yLabel": "Charge (dollars)",
          "series": "Rental",
          "xTicks": [
            0,
            1,
            2,
            3,
            4
          ],
          "yTicks": [
            0,
            10,
            20,
            30,
            40
          ],
          "points": [
            [
              0,
              8
            ],
            [
              1,
              14
            ],
            [
              2,
              20
            ],
            [
              3,
              26
            ],
            [
              4,
              32
            ]
          ]
        }
      },
      "options": [
        "At zero hours the charge is $8.",
        "The charge increases by $6 per hour.",
        "The point for two hours is at $20.",
        "The graph forms a straight line."
      ],
      "explanations": [
        "A proportional relationship has the form y = kx and goes through (0, 0). The graph instead shows a fixed charge at zero hours.",
        "A constant increase is consistent with proportionality if the starting charge is zero. Inspect the point at zero hours.",
        "One nonzero point can lie on a proportional graph too. The issue is the intercept.",
        "A straight line can represent proportional or nonproportional change. Check whether it goes through the origin."
      ],
      "prompt": "Which feature of the plotted line rules out a proportional relationship between charge and hours used?",
      "explanation": "A proportional relationship has the form y = kx and goes through (0, 0). The graph instead shows a fixed charge at zero hours."
    },
    "22": {
      "evidence": {
        "title": "Student’s Garden-Frame Sketch, in Words",
        "table": {
          "headers": [
            "Edge pair",
            "Length of each edge"
          ],
          "rows": [
            [
              "Two shorter sides",
              "w"
            ],
            [
              "Two longer sides",
              "3w + 4"
            ]
          ]
        }
      },
      "options": [
        "8w + 8",
        "4w + 4",
        "8w + 4",
        "6w + 8"
      ],
      "explanations": [
        "Add two widths and two lengths: 2w + 2(3w + 4) = 8w + 8.",
        "This adds one long side and one short side. Include the opposite pair as well.",
        "This counts both long sides but applies the fixed 4 only once. Each long side contains the extra 4.",
        "This counts two long sides only. Add the two short sides, which together contribute 2w."
      ],
      "prompt": "Which expression gives the amount of edging around the entire frame?",
      "explanation": "Add two widths and two lengths: 2w + 2(3w + 4) = 8w + 8."
    },
    "26": {
      "evidence": {
        "title": "Student Solutions for 9 − 2(3m − 4)",
        "table": {
          "headers": [
            "Student",
            "Final expression"
          ],
          "rows": [
            [
              "Asha",
              "17 − 6m"
            ],
            [
              "Ben",
              "−6m + 17"
            ],
            [
              "Cara",
              "1 − 6m"
            ],
            [
              "Diego",
              "17 + 6m"
            ]
          ]
        }
      },
      "options": [
        "Asha",
        "Ben",
        "Cara",
        "Diego"
      ],
      "explanations": [
        "The constant terms sum to 17 and the coefficient of m is −6.",
        "Adding the constant after the variable term gives the same value as 17 − 6m.",
        "Distributing −2 to −4 gives +8, so the constant is 17, not 1.",
        "Distributing −2 to +3m gives −6m. The positive variable term changes the expression."
      ],
      "prompt": "Which two students gave expressions equivalent to the original for every value of m? Select exactly two.",
      "explanation": "Distribute −2 to get −6m + 8, then combine 9 and 8. The two correct expressions differ only in the order of addition.",
      "correct": [
        0,
        1
      ]
    },
    "27": {
      "evidence": {
        "title": "Trial Values From a Student’s Equation Check",
        "table": {
          "headers": [
            "Value of x",
            "Value of 3x + 14",
            "Value of 5x − 8"
          ],
          "rows": [
            [
              "4",
              "26",
              "12"
            ],
            [
              "8",
              "38",
              "32"
            ],
            [
              "10",
              "44",
              "42"
            ]
          ]
        }
      },
      "options": [],
      "explanations": [],
      "prompt": "The student stopped before finding a match. Use the expression headings and trial values to find the x that makes both expressions equal. Enter x.",
      "explanation": "Set 3x + 14 equal to 5x − 8. This gives 22 = 2x, so x = 11. Both columns then equal 47.",
      "numeric": 11.0,
      "numericMistakes": {
        "10": "At x = 10 the two columns are close, but 44 and 42 are not equal.",
        "47": "Forty-seven is the common output when x equals 11. The question asks for the input x."
      }
    },
    "31": {
      "evidence": {
        "title": "Tank Volume During Constant-Rate Draining",
        "graph": {
          "xLabel": "Time (minutes)",
          "yLabel": "Volume (liters)",
          "series": "Tank",
          "xTicks": [
            2,
            4,
            6,
            8
          ],
          "yTicks": [
            0,
            10,
            20,
            30,
            40,
            50
          ],
          "points": [
            [
              2,
              42
            ],
            [
              4,
              36
            ],
            [
              6,
              30
            ],
            [
              8,
              24
            ]
          ]
        }
      },
      "options": [],
      "explanations": [],
      "prompt": "The same draining rate applied from minute zero. Use the plotted readings to enter the starting volume in liters.",
      "explanation": "The tank loses 6 L per 2 minutes, or 3 L per minute. Go back two minutes from the first plotted point (2, 42) and add 6 L.",
      "numeric": 48.0,
      "numericMistakes": {
        "42": "This is the first plotted reading at minute two. Extrapolate backward to minute zero.",
        "36": "Going back to minute zero increases the volume by six liters. Subtracting six lands at minute four."
      }
    },
    "34": {
      "evidence": {
        "title": "Values From a Linear Input–Output Rule",
        "table": {
          "headers": [
            "Input x",
            "Output f(x)"
          ],
          "rows": [
            [
              "3",
              "10"
            ],
            [
              "5",
              "18"
            ],
            [
              "8",
              "30"
            ]
          ]
        }
      },
      "options": [
        "−2",
        "0",
        "−14",
        "4"
      ],
      "explanations": [
        "From x = 3 to x = 5, the output increases by 8 over two input units, so the slope is 4. Move back three units from output 10 to get −2.",
        "A linear relationship need not pass through the origin. Use the rate from the recorded pairs.",
        "Treating the first difference of 8 as the rate per unit subtracts 24. The 8-unit increase takes two input units.",
        "Four is the rate per input unit, not the output at input zero."
      ],
      "prompt": "The same linear rule generates each pair. What output corresponds to input zero?",
      "explanation": "From x = 3 to x = 5, the output increases by 8 over two input units, so the slope is 4. Move back three units from output 10 to get −2."
    },
    "38": {
      "evidence": {
        "title": "Face Inventory for a Closed Triangular Prism",
        "table": {
          "headers": [
            "Piece in the net",
            "Quantity",
            "Dimensions"
          ],
          "rows": [
            [
              "Right-triangle ends",
              "2",
              "Legs 5 cm and 12 cm"
            ],
            [
              "Rectangle A",
              "1",
              "5 cm by 8 cm"
            ],
            [
              "Rectangle B",
              "1",
              "12 cm by 8 cm"
            ],
            [
              "Rectangle C",
              "1",
              "13 cm by 8 cm"
            ]
          ]
        }
      },
      "options": [],
      "explanations": [],
      "prompt": "Using the net inventory, enter the total surface area in square centimeters.",
      "explanation": "The rectangular faces contribute 40 + 96 + 104 = 240. Two right triangles contribute 2 × (5 × 12 ÷ 2) = 60. The total is 300 cm².",
      "numeric": 300.0,
      "numericMistakes": {
        "240": "This covers the side rectangles only. Add both triangular ends.",
        "270": "This covers the three rectangles and one end. The net lists two triangles."
      }
    },
    "40": {
      "evidence": {
        "title": "Grid Positions Recorded for Four Beacons",
        "graph": {
          "xLabel": "Horizontal coordinate x",
          "yLabel": "Vertical coordinate y",
          "series": "Beacons",
          "xTicks": [
            -6,
            -4,
            -2,
            0,
            2,
            4,
            6
          ],
          "yTicks": [
            -6,
            -4,
            -2,
            0,
            2,
            4,
            6
          ],
          "points": [
            [
              -4,
              2
            ],
            [
              4,
              -2
            ],
            [
              -2,
              -4
            ],
            [
              2,
              4
            ]
          ],
          "pointsOnly": true
        }
      },
      "options": [
        "(−4, 2)",
        "(4, −2)",
        "(−2, −4)",
        "(2, 4)"
      ],
      "explanations": [
        "The required beacon is left of the vertical axis and above the horizontal axis. Its x-value is −4 and its y-value is 2.",
        "This point is right of the vertical axis and below the horizontal axis.",
        "Its x is negative, but its y is negative too. It is below the horizontal axis.",
        "The y-value is positive, but this point has a positive x-value."
      ],
      "prompt": "A technician repairs the plotted beacon with negative x and positive y. What are its coordinates?",
      "explanation": "The required beacon is left of the vertical axis and above the horizontal axis. Its x-value is −4 and its y-value is 2."
    },
    "46": {
      "evidence": {
        "title": "Weekly Reading-Minute Summaries",
        "box": [
          [
            "Pine",
            [
              10,
              14,
              20,
              28,
              38
            ]
          ],
          [
            "Oak",
            [
              8,
              17,
              22,
              26,
              40
            ]
          ]
        ]
      },
      "options": [],
      "explanations": [],
      "prompt": "Using the Oak data, enter the interquartile range in minutes.",
      "explanation": "Oak’s middle half runs from Q1 = 17 to Q3 = 26. Subtract 17 from 26 to get 9 minutes.",
      "numeric": 9.0,
      "numericMistakes": {
        "32": "This is Oak’s full range. Use Q3 and Q1 for the middle half.",
        "14": "This is Pine’s interquartile range. Use the Oak row."
      }
    },
    "48": {
      "evidence": {
        "title": "Students Meeting a Reading Goal",
        "table": {
          "headers": [
            "Class",
            "Students who met goal",
            "All students"
          ],
          "rows": [
            [
              "A",
              "18",
              "24"
            ],
            [
              "B",
              "22",
              "32"
            ],
            [
              "C",
              "20",
              "25"
            ]
          ]
        }
      },
      "options": [
        "Class C leads by rate, with 80% meeting the goal.",
        "Class A leads by rate, with 75% meeting the goal.",
        "Class B leads by rate, with 68.75% meeting the goal.",
        "Class C leads by count, with 20 students meeting the goal."
      ],
      "explanations": [
        "Divide each count by its own class size. A is 75%, B is 68.75%, and C is 80%. Compare proportions because the classes differ in size.",
        "The percentage for A is correct, but C’s 20 of 25 is 80%, which is higher.",
        "B has the most students meeting the goal. Both other classes have higher percentages.",
        "B has a larger raw count of 22. C leads when class sizes are taken into account."
      ],
      "prompt": "A headline calls B the strongest class because it has the largest count meeting the goal. Which revision uses comparable evidence?",
      "explanation": "Divide each count by its own class size. A is 75%, B is 68.75%, and C is 80%. Compare proportions because the classes differ in size."
    },
    "50": {
      "evidence": {
        "title": "Spinner Trial Log",
        "table": {
          "headers": [
            "Color",
            "First 20 spins",
            "Next 30 spins"
          ],
          "rows": [
            [
              "Blue",
              "6",
              "13"
            ],
            [
              "Green",
              "8",
              "10"
            ],
            [
              "Orange",
              "6",
              "7"
            ]
          ]
        }
      },
      "options": [
        "31/50",
        "17/30",
        "19/50",
        "31/30"
      ],
      "explanations": [
        "Green occurred 18 times and orange 13 times. Together they make 31 outcomes in 50 spins.",
        "This uses green and orange only from the second batch. Include the first 20 spins as well.",
        "This counts blue outcomes. The question asks for green or orange.",
        "This includes 31 favorable outcomes across both batches but uses only the second batch as the denominator."
      ],
      "prompt": "Based on the complete log, what is the estimated probability that the next spin is green or orange?",
      "explanation": "Green occurred 18 times and orange 13 times. Together they make 31 outcomes in 50 spins."
    }
  },
  "praxis-5005": {
    "1": {
      "evidence": {
        "title": "Seismic Evidence From Two Inferred Earth Layers",
        "table": {
          "headers": [
            "Inferred layer",
            "P waves",
            "S waves"
          ],
          "rows": [
            [
              "Outer of the two",
              "Transmitted",
              "Not transmitted through the layer"
            ],
            [
              "Inner of the two",
              "Transmitted",
              "Evidence of shear rigidity from independent measurements"
            ]
          ]
        },
        "context": "P waves can travel through solids or liquids. Ordinary S waves require a material that resists shear."
      },
      "options": [
        "A liquid outer core surrounds an inner core with solid behavior.",
        "Both core layers are liquid because both transmit P waves.",
        "Both core layers are solid because P waves reached both layers.",
        "The outer core is solid and the inner core behaves like a liquid."
      ],
      "explanations": [
        "P-wave transmission alone is compatible with either state. The lack of S-wave transmission through the outer layer and evidence of inner shear rigidity support a liquid outer core and solid inner core.",
        "P waves travel through solids as well. Their transmission does not establish that the inner layer is a liquid.",
        "The P waves are compatible with solids, but this explanation does not account for the missing S-wave path through the outer layer.",
        "The proposed states are reversed. Evidence of shear rigidity concerns the inner layer, not the outer layer."
      ],
      "prompt": "Which model best explains the contrast in the observations?",
      "explanation": "P-wave transmission alone is compatible with either state. The lack of S-wave transmission through the outer layer and evidence of inner shear rigidity support a liquid outer core and solid inner core."
    },
    "4": {
      "evidence": {
        "title": "Runoff Collected From Matched Test Plots",
        "bars": {
          "label": "Runoff in first 5 minutes (L)",
          "max": 20,
          "labels": [
            "Packed soil",
            "Grass",
            "Pavement"
          ],
          "values": [
            12,
            4,
            17
          ]
        },
        "context": "The plots had equal areas and slopes. Each received 20 L in the same simulated storm."
      },
      "options": [
        "Pavement produced the most immediate runoff under the conditions tested.",
        "Packed soil produced the most immediate runoff because it received 20 L.",
        "The grass plot received less stormwater because it yielded 4 L.",
        "Exactly 3 L soaked through the pavement because 17 L ran off."
      ],
      "explanations": [
        "Read the first-five-minute column. Pavement yielded 17 L, packed soil 12 L, and grass 4 L after the same 20 L input.",
        "Twenty liters was the equal input, not the runoff collected. The packed plot produced 12 L.",
        "All plots received 20 L. Four liters is what ran off the grass plot during the measurement window.",
        "The record accounts for 17 L of early runoff. It does not separate water still on the surface, later runoff, or infiltration."
      ],
      "prompt": "What conclusion is supported by this test?",
      "explanation": "Read the first-five-minute column. Pavement yielded 17 L, packed soil 12 L, and grass 4 L after the same 20 L input."
    },
    "5": {
      "evidence": {
        "title": "Seasonal Temperature Profile at Two Towns",
        "table": {
          "headers": [
            "Town at 42° N",
            "Location",
            "January mean (°C)",
            "July mean (°C)"
          ],
          "rows": [
            [
              "Harbor",
              "Coastal",
              "8",
              "19"
            ],
            [
              "Ridge",
              "Inland",
              "−2",
              "26"
            ]
          ]
        }
      },
      "options": [
        "The nearby ocean moderates Harbor’s temperatures as it warms and cools slowly.",
        "Harbor has a smaller difference because it lies closer to the equator.",
        "Ridge has a smaller difference because inland ground changes temperature slowly.",
        "Harbor records permanently warmer air because it is next to water."
      ],
      "explanations": [
        "Harbor has an 11 °C difference between these months, compared with 28 °C at Ridge. Water changes temperature relatively slowly and can moderate coastal air temperatures.",
        "The towns are at the same latitude. Their coastal and inland settings differ.",
        "The recorded January–July difference is larger at Ridge. Land commonly warms and cools more quickly than a large water body.",
        "Harbor is warmer in January but cooler in July. The pattern indicates moderation rather than year-round warming."
      ],
      "prompt": "Which explanation fits the temperature pattern at these two towns?",
      "explanation": "Harbor has an 11 °C difference between these months, compared with 28 °C at Ridge. Water changes temperature relatively slowly and can moderate coastal air temperatures."
    },
    "8": {
      "evidence": {
        "title": "Field Notes From an Exposed Rock Face",
        "table": {
          "headers": [
            "Feature",
            "Recorded relationship"
          ],
          "rows": [
            [
              "Layer K",
              "Lowest sediment layer observed"
            ],
            [
              "Layer L",
              "Rests directly above K"
            ],
            [
              "Layer M",
              "Rests directly above L"
            ],
            [
              "Igneous dike",
              "Cuts K and L, then ends at an eroded surface beneath M"
            ],
            [
              "Layer M contact",
              "Undisturbed sediment extends across the eroded surface"
            ]
          ]
        }
      },
      "options": [
        "The dike formed after L, then erosion occurred before M covered the surface.",
        "The dike is younger than M because igneous rocks form later than sedimentary rocks.",
        "The dike is older than K because it appears at the height of that layer.",
        "The dike must be the same age as L because both touch the eroded surface."
      ],
      "explanations": [
        "The dike cuts L, so it formed after L. The top of the dike was eroded before the undisturbed M sediment covered the surface.",
        "Rock type alone does not determine relative age. Here M covers the eroded dike and is uncut by it.",
        "Intersection, rather than height on the rock face, shows the dike cut through K after K formed.",
        "The dike cuts L, which establishes a sequence despite their contact with the same surface."
      ],
      "prompt": "What relative age can be inferred for the dike?",
      "explanation": "The dike cuts L, so it formed after L. The top of the dike was eroded before the undisturbed M sediment covered the surface."
    },
    "12": {
      "evidence": {
        "title": "Observations From a Coastal Tide Gauge",
        "table": {
          "headers": [
            "Day",
            "Moon phase",
            "High water (m)",
            "Low water (m)"
          ],
          "rows": [
            [
              "A",
              "New moon",
              "2.8",
              "0.4"
            ],
            [
              "B",
              "First quarter",
              "2.1",
              "1.3"
            ],
            [
              "C",
              "Full moon",
              "2.7",
              "0.5"
            ],
            [
              "D",
              "Third quarter",
              "2.0",
              "1.1"
            ]
          ]
        }
      },
      "options": [
        "Day B, with a range of 0.8 m at first quarter.",
        "Day D, with a range of 0.9 m at third quarter.",
        "Day A, with a range of 2.4 m at new moon.",
        "Day C, with a range of 2.2 m at full moon."
      ],
      "explanations": [
        "Subtract low from high. The ranges for A through D are 2.4, 0.8, 2.2, and 0.9 m. A quarter moon fits a neap pattern.",
        "Third quarter also fits a neap configuration, but the measured range is slightly larger than on B.",
        "The range is correct, but it is the largest listed and a new moon fits a spring-tide configuration.",
        "Full moon generally fits a spring-tide configuration; its measured range is larger than on either quarter-moon day."
      ],
      "prompt": "Which day shows the smallest observed range and fits a neap-tide configuration?",
      "explanation": "Subtract low from high. The ranges for A through D are 2.4, 0.8, 2.2, and 0.9 m. A quarter moon fits a neap pattern."
    },
    "16": {
      "evidence": {
        "title": "Runoff Investigation Plan",
        "table": {
          "headers": [
            "Tray",
            "Soil cover",
            "Slope",
            "Water application"
          ],
          "rows": [
            [
              "A",
              "Bare soil",
              "10°",
              "500 mL over 2 min"
            ],
            [
              "B",
              "Leaf litter",
              "10°",
              "500 mL over 2 min"
            ],
            [
              "C",
              "Leaf litter",
              "20°",
              "500 mL over 2 min"
            ],
            [
              "D",
              "Bare soil",
              "10°",
              "500 mL over 1 min"
            ]
          ]
        },
        "context": "Trays used the same soil and area. The team collected runoff over equal times after watering began."
      },
      "options": [
        "A versus B, keeping the slope and water application matched.",
        "A versus C, changing from bare soil at 10° to leaf litter at 20°.",
        "B versus C, using leaf litter at both slopes.",
        "B versus D, applying the same volume over two different time periods."
      ],
      "explanations": [
        "A and B differ in surface cover while the stated soil, area, slope, and water application are comparable.",
        "The covers differ, but slope also changes. Differences could be due to either factor.",
        "Soil cover is identical here. This isolates slope, not soil cover.",
        "The application rate differs since D receives that volume in half the time."
      ],
      "prompt": "Which comparison best isolates the effect of soil cover?",
      "explanation": "A and B differ in surface cover while the stated soil, area, slope, and water application are comparable."
    },
    "17": {
      "evidence": {
        "title": "Legends From Two Rainfall Maps",
        "table": {
          "headers": [
            "Map",
            "Light fill",
            "Medium fill",
            "Dark fill",
            "County’s fill"
          ],
          "rows": [
            [
              "Year 1",
              "0 to under 30 cm",
              "30 to under 60 cm",
              "60 to under 90 cm",
              "Dark"
            ],
            [
              "Year 2",
              "0 to under 20 cm",
              "20 to under 40 cm",
              "40 to under 60 cm",
              "Dark"
            ]
          ]
        }
      },
      "options": [
        "The mapped total was lower in Year 2, although both fills were dark.",
        "The county received the same rainfall in both years because the fills match.",
        "The county received exactly 20 cm less in Year 2.",
        "The county likely received more rain in Year 2 because dark is the highest class."
      ],
      "explanations": [
        "Year 1 is at least 60 cm. Year 2 is under 60 cm. The legends place the two totals in distinct nonoverlapping intervals.",
        "Dark fill represents different intervals on these maps. Compare the values in the legends.",
        "Only classes are shown, not exact totals. A difference of precisely 20 cm is not established.",
        "Dark is the highest class on both maps; the different scale limits show that the Year 2 total is lower."
      ],
      "prompt": "What can be concluded about this county using the legends?",
      "explanation": "Year 1 is at least 60 cm. Year 2 is under 60 cm. The legends place the two totals in distinct nonoverlapping intervals."
    },
    "18": {
      "evidence": {
        "title": "Rainfall and Outlet Flow During a Storm",
        "graph": {
          "xLabel": "Hours after monitoring began",
          "yLabel": "Outlet flow (m³/s)",
          "series": "Outlet",
          "xTicks": [
            1,
            2,
            3,
            4,
            5,
            6
          ],
          "yTicks": [
            0,
            3,
            6,
            9,
            12
          ],
          "points": [
            [
              1,
              2
            ],
            [
              2,
              4
            ],
            [
              3,
              7
            ],
            [
              4,
              12
            ],
            [
              5,
              10
            ],
            [
              6,
              6
            ]
          ]
        },
        "table": {
          "headers": [
            "Hour",
            "Rain in prior hour (mm)"
          ],
          "rows": [
            [
              "1",
              "18"
            ],
            [
              "2",
              "24"
            ],
            [
              "3",
              "3"
            ],
            [
              "4",
              "0"
            ],
            [
              "5",
              "0"
            ],
            [
              "6",
              "0"
            ]
          ]
        }
      },
      "options": [
        "Water kept moving through the basin after the rain peak.",
        "The largest rainfall and outlet flow both occurred in hour 2.",
        "The outlet peaked earlier than rainfall because water traveled downstream quickly.",
        "The outlet stopped flowing at hour 4 because there was no rain that hour."
      ],
      "explanations": [
        "Rain peaks at hour 2 and outlet flow at hour 4. Collection and travel through the basin can produce this lag even after input drops.",
        "Hour 2 has the most rain, while hour 4 has the greatest measured outlet flow.",
        "The flow peak comes later in the data. A delay is compatible with travel and temporary storage.",
        "The flow was highest at hour 4 and persisted after rain stopped. The outlet carries water already in the basin."
      ],
      "prompt": "What explanation best fits the difference in the times of the two peaks?",
      "explanation": "Rain peaks at hour 2 and outlet flow at hour 4. Collection and travel through the basin can produce this lag even after input drops."
    },
    "22": {
      "evidence": {
        "title": "Microscope Image Calibration Log",
        "table": {
          "headers": [
            "Object on the same image",
            "Length on screen"
          ],
          "rows": [
            [
              "Calibration bar labeled 25 µm",
              "5 mm"
            ],
            [
              "Specimen from edge to edge",
              "14 mm"
            ]
          ]
        }
      },
      "options": [
        "70 µm",
        "2.8 µm",
        "35 µm",
        "125 µm"
      ],
      "explanations": [
        "The image span is 14 ÷ 5 = 2.8 times the calibration bar. Multiply 2.8 by the bar’s actual 25 µm.",
        "2.8 is the number of scale bars across the image. Each bar represents 25 µm.",
        "There is no reason to halve the observed width. The full specimen spans 2.8 calibration bars.",
        "This multiplies the screen length of the bar by its label. Use the ratio of the two screen lengths."
      ],
      "prompt": "Use the calibration log to estimate the specimen’s actual width.",
      "explanation": "The image span is 14 ÷ 5 = 2.8 times the calibration bar. Multiply 2.8 by the bar’s actual 25 µm."
    },
    "23": {
      "evidence": {
        "title": "Dissolved Oxygen in Sealed Chambers",
        "table": {
          "headers": [
            "Chamber",
            "Light condition",
            "Initial oxygen (mg/L)",
            "After 30 min (mg/L)"
          ],
          "rows": [
            [
              "Aquatic plant",
              "Illuminated",
              "7.0",
              "8.6"
            ],
            [
              "Aquatic plant",
              "Dark",
              "7.0",
              "6.1"
            ],
            [
              "No plant",
              "Illuminated",
              "7.0",
              "7.0"
            ],
            [
              "No plant",
              "Dark",
              "7.0",
              "7.0"
            ]
          ]
        }
      },
      "options": [
        "Net oxygen rose in light and fell in darkness because plant gas exchange changed.",
        "Plants respired only in darkness, because the bright chamber released a net amount of oxygen.",
        "In darkness the plant produced more oxygen than it used.",
        "The lamp increased oxygen in both bright chambers, including the chamber with no plant."
      ],
      "explanations": [
        "Oxygen increased only with the illuminated plant and decreased with the dark plant. Photosynthesis can supply oxygen in light, and respiration can use oxygen in either condition.",
        "An increase shows production exceeded use. Respiration can still occur while photosynthesis produces oxygen.",
        "Oxygen fell from 7.0 to 6.1 mg/L in the dark plant chamber. The net change shows use exceeded production.",
        "The no-plant illuminated control stayed at 7.0 mg/L. Light without a plant did not create the measured increase."
      ],
      "prompt": "Which interpretation explains the two plant chambers relative to the controls?",
      "explanation": "Oxygen increased only with the illuminated plant and decreased with the dark plant. Photosynthesis can supply oxygen in light, and respiration can use oxygen in either condition."
    },
    "25": {
      "evidence": {
        "title": "Cross for a Fictional Flower Trait",
        "table": {
          "headers": [
            "Parent 1 allele",
            "Parent 2 allele",
            "Offspring genotype"
          ],
          "rows": [
            [
              "B",
              "b",
              "Bb"
            ],
            [
              "B",
              "b",
              "Bb"
            ],
            [
              "b",
              "b",
              "bb"
            ],
            [
              "b",
              "b",
              "bb"
            ]
          ]
        },
        "context": "The four entries are equally likely outcomes. B is completely dominant to b."
      },
      "options": [
        "1/2, counting the two bb outcomes.",
        "1/4, because bb is only one distinct genotype.",
        "3/4, because every row contains at least one b.",
        "All, because Parent 2 supplies b in every row."
      ],
      "explanations": [
        "Only bb shows the recessive trait. There are two bb rows out of four equally likely outcomes.",
        "Count outcomes, not just distinct genotype names. Two rows represent bb.",
        "The rows with Bb express the dominant trait. Having one recessive allele does not produce the recessive phenotype here.",
        "The other parent's contribution matters. A B allele masks b in the Bb outcomes."
      ],
      "prompt": "What share of offspring is expected to show the recessive trait?",
      "explanation": "Only bb shows the recessive trait. There are two bb rows out of four equally likely outcomes."
    },
    "30": {
      "evidence": {
        "title": "Branching Model With Named Nodes",
        "table": {
          "headers": [
            "Node",
            "Direct branches from the node"
          ],
          "rows": [
            [
              "Root",
              "Taxon M and Node A"
            ],
            [
              "Node A",
              "Taxon N and Node B"
            ],
            [
              "Node B",
              "Taxon P and Taxon Q"
            ]
          ]
        },
        "context": "The root is the oldest node shown. Each named taxon is a living tip."
      },
      "options": [
        "P and Q, because their branches meet first at Node B.",
        "N and P, because P’s branch is listed below N’s branch.",
        "M and Q, because both can trace an unbroken path to the root.",
        "M and N, because they appear on successive rows in the record."
      ],
      "explanations": [
        "Tracing the branches back from P and Q reaches Node B before Node A or the root.",
        "N separates at Node A. P and Q share the more recent Node B.",
        "They do share that root, but their last shared node is older than Node B.",
        "Row order is a display convention. Trace the branches to find the shared ancestral node."
      ],
      "prompt": "Which pair shares the most recent common ancestor shown in the branching model?",
      "explanation": "Tracing the branches back from P and Q reaches Node B before Node A or the root."
    },
    "35": {
      "evidence": {
        "title": "Survey Visits for a Marsh Bird",
        "table": {
          "headers": [
            "Visit",
            "Time window",
            "Minutes observed",
            "Method",
            "Detections"
          ],
          "rows": [
            [
              "1",
              "Midday",
              "15",
              "Visual search only",
              "0"
            ],
            [
              "2",
              "Midday",
              "15",
              "Visual search only",
              "0"
            ],
            [
              "3",
              "Dawn",
              "15",
              "Visual search and listening",
              "2"
            ]
          ]
        }
      },
      "options": [
        "The bird was detected at dawn, when both timing and method changed.",
        "The bird is absent at midday, because both midday visits recorded zero detections.",
        "The bird was likely present on all three visits because the dawn survey successfully detected it.",
        "Listening alone caused the improvement, because observation time stayed at 15 minutes."
      ],
      "explanations": [
        "The positive detection documents presence on visit 3. Time of day and survey method both changed relative to visits 1 and 2.",
        "A zero detection is not proof of absence. Listen at midday, or repeat comparable surveys with the same methods.",
        "There is evidence of presence on visit 3. Conditions on earlier visits do not establish whether the bird was present.",
        "Duration stayed fixed, but the time of day also changed. This comparison cannot isolate the listening method."
      ],
      "prompt": "What conclusion is warranted by the survey record?",
      "explanation": "The positive detection documents presence on visit 3. Time of day and survey method both changed relative to visits 1 and 2."
    },
    "36": {
      "evidence": {
        "title": "Seedling Experiment Layout",
        "table": {
          "headers": [
            "Tray",
            "Treatment",
            "Plants measured",
            "Location"
          ],
          "rows": [
            [
              "1",
              "Nutrient solution",
              "12",
              "South window"
            ],
            [
              "2",
              "Plain water",
              "12",
              "Interior shelf"
            ]
          ]
        }
      },
      "options": [
        "Replicate both treatments and distribute the trays across both locations.",
        "Measure more plants in each of the two existing trays.",
        "Swap the locations of the two existing trays before starting, then leave them in place.",
        "Compare the tallest plant in each tray to account for differences in exposure."
      ],
      "explanations": [
        "Treatment and location are paired in the original design. Replicate and distribute trays so a location effect is not mistaken for a treatment effect.",
        "More plants in the same trays increase within-tray observations but leave location tied to treatment.",
        "A swap reverses the pairing but still confounds each treatment with a different location.",
        "Comparing extremes does not separate nutrient effects from lighting, temperature, or other location differences."
      ],
      "prompt": "Which revision would best address the confound shown in the layout?",
      "explanation": "Treatment and location are paired in the original design. Replicate and distribute trays so a location effect is not mistaken for a treatment effect."
    },
    "40": {
      "evidence": {
        "title": "Measurements for Equal Masses of Water",
        "table": {
          "headers": [
            "Sample",
            "Mass (g)",
            "Volume (cm³)"
          ],
          "rows": [
            [
              "Liquid water",
              "90",
              "90"
            ],
            [
              "Same water after freezing",
              "90",
              "98"
            ]
          ]
        }
      },
      "options": [
        "The solid has lower density because the same mass occupies more volume.",
        "The solid has lower density because its mass dropped during freezing.",
        "The solid has higher density because its volume increased at constant mass.",
        "The two have the same density because their masses are equal."
      ],
      "explanations": [
        "Density is mass divided by volume. The solid is about 0.92 g/cm³, less than the measured liquid value of 1.00 g/cm³.",
        "The recorded mass remains 90 g. The larger volume causes the lower density.",
        "A larger denominator at the same mass makes the density smaller, not larger.",
        "Equal masses can have different densities when their volumes differ."
      ],
      "prompt": "Which conclusion is consistent with the measurements and explains why the solid can float in liquid water?",
      "explanation": "Density is mass divided by volume. The solid is about 0.92 g/cm³, less than the measured liquid value of 1.00 g/cm³."
    },
    "44": {
      "evidence": {
        "title": "Cart Position Along a Straight Track",
        "graph": {
          "xLabel": "Time (s)",
          "yLabel": "Position (m)",
          "series": "Cart",
          "xTicks": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7
          ],
          "yTicks": [
            0,
            2,
            4,
            6,
            8,
            10,
            12,
            14,
            16
          ],
          "points": [
            [
              0,
              4
            ],
            [
              2,
              12
            ],
            [
              4,
              12
            ],
            [
              7,
              6
            ]
          ]
        }
      },
      "options": [
        "The cart moved twice as fast from 0–2 s as from 4–7 s.",
        "The cart moved equally fast from 0–2 s and from 2–4 s.",
        "The cart moved twice as fast from 4–7 s as from 0–2 s.",
        "The cart was fastest from 2–4 s because its position was highest."
      ],
      "explanations": [
        "The first slope has magnitude 8 ÷ 2 = 4 m/s. The last has magnitude 6 ÷ 3 = 2 m/s.",
        "Both intervals last two seconds, but the cart travels 8 m in the first and stays in place in the second.",
        "This reverses the comparison. The cart travels 6 m in 3 s on the last segment and 8 m in 2 s on the first.",
        "A high position is not a high speed. The line is flat from 2–4 s, so the speed is zero."
      ],
      "prompt": "Which statement correctly compares the cart’s average speeds across the plotted intervals?",
      "explanation": "The first slope has magnitude 8 ÷ 2 = 4 m/s. The last has magnitude 6 ÷ 3 = 2 m/s."
    },
    "54": {
      "evidence": {
        "title": "Temperature Readings for Insulation Tests",
        "table": {
          "headers": [
            "Test",
            "Wrap",
            "Starting water (°C)",
            "After 10 minutes (°C)",
            "Water volume"
          ],
          "rows": [
            [
              "A",
              "Felt",
              "65",
              "61",
              "200 mL"
            ],
            [
              "B",
              "Foam",
              "65",
              "63",
              "200 mL"
            ],
            [
              "C",
              "Felt",
              "58",
              "55",
              "200 mL"
            ],
            [
              "D",
              "Foam",
              "65",
              "64",
              "350 mL"
            ]
          ]
        },
        "context": "Room conditions and container construction were the same."
      },
      "options": [
        "A and B. Foam lost 2 °C while felt lost 4 °C.",
        "A and D. Foam lost 1 °C while felt lost 4 °C.",
        "B and C. Foam ended warmer, so it held heat better.",
        "C and D. Foam lost less heat even though the final temperatures differ."
      ],
      "explanations": [
        "Both start at 65 °C with 200 mL and the same test time. The measured drop is smaller for foam.",
        "Those drops are correct, but the water volume also differed. Use trials with the same volume.",
        "The trials began at different temperatures. A temperature comparison is fairer when starting temperatures match.",
        "These trials differ in both starting temperature and water volume. The data do not isolate the wrap."
      ],
      "prompt": "Which comparison best tests wrap material, and what does it show?",
      "explanation": "Both start at 65 °C with 200 mL and the same test time. The measured drop is smaller for foam."
    },
    "55": {
      "evidence": {
        "title": "Repeated Cart Timing Trials",
        "table": {
          "headers": [
            "Surface",
            "Trial 1 (s)",
            "Trial 2 (s)",
            "Trial 3 (s)"
          ],
          "rows": [
            [
              "A",
              "2.4",
              "2.6",
              "2.5"
            ],
            [
              "B",
              "2.3",
              "2.4",
              "2.5"
            ]
          ]
        },
        "context": "Practical timing uncertainty was about ±0.2 seconds per reading. All trials covered the same measured distance."
      },
      "options": [
        "B averaged 0.1 s faster, within practical timing uncertainty.",
        "B must be faster in every trial because its mean is lower.",
        "A and B must have identical true times because their repeated measurements include the same values.",
        "A was 0.3 s slower on average because its slowest trial was 2.6 s."
      ],
      "explanations": [
        "A’s mean is 2.5 s and B’s is 2.4 s. The 0.1 s difference is small relative to the uncertainty, and the readings overlap.",
        "The recordings overlap. A lower sample mean does not establish that every trial is faster, particularly with the stated uncertainty.",
        "Overlap weakens the evidence for a difference but does not prove the true times are identical.",
        "The 0.3 s difference compares A’s maximum with B’s minimum, not the two means."
      ],
      "prompt": "What is the strongest conclusion about the observed difference?",
      "explanation": "A’s mean is 2.5 s and B’s is 2.4 s. The 0.1 s difference is small relative to the uncertainty, and the readings overlap."
    }
  }
};

function fullExamEvidence(data) {
  const { title, context, table, graph, bars, box } = data;
  const graphSummary = graph?.pointsOnly ? "Each dot gives one beacon’s coordinates." : "Successive plotted points are connected by straight segments.";
  return '<div class="full-exam-evidence">' + (context ? '<p>' + html(context) + '</p>' : '') +
    (graph ? mathChart(title, graph.xLabel, graph.yLabel, graph.xTicks, graph.yTicks,
      [[graph.series, graph.points, !graph.pointsOnly]], graphSummary) : '') +
    (bars ? mathBarChart(title, bars.labels, [[bars.label, bars.values]], "", bars.max) : '') +
    (box ? mathBoxplots(title, box, "") : '') +
    (table ? depthTable([graph ? "Recorded Rainfall" : title, table.headers, table.rows]) : '') + '</div>';
}

function withFullExamEvidence(exam, items) {
  const revised = fullExamEvidenceBank[exam];
  return items.map((item, index) => {
    const replacement = revised[index + 1];
    if (!replacement) return item;
    const { evidence, ...question } = replacement;
    return {
      ...item, ...question, id: item.id + "-evidence",
      exhibit: () => fullExamEvidence(evidence),
      previous: item
    };
  });
}

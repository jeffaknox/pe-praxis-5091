"use strict";

// Each case starts with observable student work. The diagnosis is a hypothesis
// to test with a follow-up question, followed by a new problem for transfer.
const praxis5003TeachingCases = new Map(`
I.A.2|Trade Without Changing the Total|A student says 1 hundred, 13 tens, and 4 ones is 1,134.|Ask the student to build the amount and exchange ten of the rods. What does each rod represent?|The student may be reading the counts as a string of digits. In standard notation each place records fewer than ten of its own unit.|Build with a flat, 13 ten-rods, and four unit cubes on a place-value mat. Trade 10 rods for one flat. Point to each column as you record 100 + 130 + 4 = 200 + 30 + 4 = 234. Have the learner name what stayed fixed before removing the blocks.|Write 2 hundreds, 16 tens, and 5 ones in standard form, and explain the exchange.|365. Sixteen tens can be exchanged for one hundred and six tens. The new count is 3 hundreds, 6 tens, and 5 ones.|place
I.A.6|Find the Midpoint Before Rounding|A student rounds 46.48 to 46.5, then to 47 when asked for the nearest whole number.|Ask the student to place 46.48 and the midpoint on a number line from 46 to 47. Which mark should decide?|The student may be using an earlier rounded value in place of the original number.|Use a paper or virtual number line. Mark the original value and 46.50. Compare distances of 0.48 and 0.52. Record 46.48 → 46 directly, then repeat with 46.51 so the decision visibly changes.|Round 8.449 to the nearest tenth and show the deciding midpoint.|8.4. It lies below 8.45, the midpoint of 8.4 and 8.5.
I.A.7|Align the Units in a Decimal|A student picks 3.47 over 3.5 because 47 is greater than 5.|Ask the student to rename both fractional parts as hundredths. Does adding a zero to 3.5 change its magnitude?|The student may be comparing fractional digits as whole numbers or comparing different-sized units.|Use two identical hundred grids as the fractional part of the same three wholes. Shade 47 squares on one and five full columns on the other. Count 50 squares in the second model and write 3.5 = 3.50.|Which is larger, 6.08 or 6.1? Explain with a drawing or place-value units.|6.1 = 6.10. The whole parts match and ten hundredths exceed eight hundredths.
I.B.1|Track What Each Step Counts|A student computes 4 × (12 − 5) when four groups collect 12 items each and five items are rejected in all.|Ask the student to point to the five rejected items in a model. How many items does their expression actually reject?|The student may be applying a change to each group when the story applies it once to the whole collection.|Use four trays of 12 counters. Remove just five from the combined total. Record 4 × 12 − 5 = 43. Compare it with removing five from each tray and record 4 × (12 − 5) = 28. Label both totals in items.|Six boxes hold eight jars each. Three jars total break and the rest go equally to five tables. How many jars per table?|9. Use (6 × 8 − 3) ÷ 5. The numerator counts the usable jars once.
I.B.2|Separate Sharing From Grouping|A student solves 24 ÷ 6 and labels the answer four groups in a story about sharing between six people.|Ask what the six represents in this story. Have the student retell a different story in which six is the number in each group.|The division fact is correct. The student may be confusing the number of groups with the size of each group.|Use 24 counters and six paper plates. Share one to each plate in turn to get four per plate. For the second story, make piles of six and count four piles. Label total, group count, and items per group before writing the equations.|Thirty counters are put into bags of five. What does the quotient measure? Change the story so that the same calculation measures a group size.|Six bags. If 30 counters are shared equally among five bags, six measures counters per bag.
I.B.4|Decide What to Do With the Leftovers|A student reports four vans for 26 riders when each van seats six.|Ask the student to point to every rider after filling four groups of six. Can both leftover riders ride together?|The quotient may be understood, but the student may be treating the remainder as irrelevant regardless of context.|Use 26 counters and 6-cell paper frames for vans. Add a fifth frame for the two unseated riders. Then make a labels-only model of 26 items packed into full cartons of six so the answer is four full cartons and two loose items.|What is the smallest number of buses for 37 riders if each holds nine? How many seats are empty?|Five buses. Four hold 36. The fifth takes one rider and has eight unused seats.
I.B.5|Make Both Regrouping Trades Visible|A student writes 503 as 4 hundreds, 10 tens, and 13 ones before subtracting 187.|Ask the student to recombine those pieces. Is the amount still 503?|The student exchanged a ten for 10 ones without removing the ten from the tens column.|Use a base-ten mat. Trade one hundred for 10 rods, then move one rod out as 10 cubes move in. Count 4 hundreds, 9 tens, and 13 ones. Record each trade before subtracting 187 to get 316.|Show the two trades for 402 − 168. What quantity remains after the trades and what is the difference?|Before subtraction the amount is still 402, written as 3 hundreds, 9 tens, and 12 ones. The difference is 234.
I.B.6|Decide Whether to Take a Share or Count Groups|A student predicts that 6 × 1/2 must be more than 6 and 6 ÷ 1/2 must be less than 6.|Ask the student to show what one half of six means and then how many half-length pieces fit in six whole units.|The student may be relying on patterns from whole-number arithmetic and missing the different meanings of the two operations.|Use six unit-length strips. Shade half of their total length to model multiplication. Then cut or partition every whole into two and count the 12 half-units to model division. Match the units written in the answer to the question.|Predict and calculate 8 × 1/4 and 8 ÷ 1/4. Explain the meaning of each number.|The product is 2 whole units, one fourth of eight. The quotient is 32 quarter-units, the number that fit in eight wholes.
I.B.8|Keep the Whole Fixed|A student says one eighth is larger than one sixth because eight is larger than six.|Ask the student to sketch both fractions using copies of the same-size strip. What happens to one share when more people split the same whole?|The student may be reasoning about the count of pieces, without considering how their sizes shrink.|Line up two identical paper strips. Partition one into sixths and the other into eighths. Compare one piece of each; mark both on the same 0-to-1 number line to connect length to magnitude.|Of two identical ribbons, one is split into fifths and the other into tenths. How many tenths cover one fifth?|Two tenths. One fifth is twice the length of one tenth.|unitFractions
I.B.9|Find the Reference Whole|A student says half of a 12-inch strip is longer than one third of a 24-inch strip because one half is greater than one third.|Ask the student to mark the whole of each fraction and estimate the cut lengths in inches.|The fraction comparison is correct for equal wholes. The student may be carrying that comparison over to different wholes.|Use a pair of labeled paper strips drawn at a 1:2 length ratio. Fold the first into halves and the second into thirds. Compare the two shaded lengths on a common ruler: 6 and 8 inches.|Compare three fourths of 8 meters with one half of 14 meters. Which length is greater?|One half of 14 meters is 7 meters, which exceeds 6 meters.
I.B.13|Distinguish Subtracting From Moving Left|A student moves left for −3 − (−2) and lands at −5.|Ask the student how adding −2 and subtracting −2 should relate. Where does each arrow point from −3?|The student may know that a negative change points left and may be applying the same arrow after subtraction reverses the change.|Use a floor number line or virtual number line. Start both models at −3. For addition attach a left arrow of length 2. For subtraction reverse that same arrow and move right two steps. Check that adding −2 to the result −1 recovers −3.|Use arrows or an inverse check to compute −4 − (−7).|3. Start at −4 and move seven right. Check 3 + (−7) = −4.
I.B.14|Account for Every Partial Product|A student finds 14 × 23 by adding 10 × 20 and 4 × 3.|Ask the student to point to the missing regions on a 14-by-23 rectangle split at 10 and 20.|The student may be multiplying matching places only, leaving out the cross products.|Draw the rectangle on squared paper and divide it into four regions, or arrange tiles in a smaller analogous array first. Give each region its dimensions before adding 200 + 30 + 80 + 12. Connect each region to a term in (10 + 4)(20 + 3).|Which two regions are missing from a student's model of 12 × 15 if it includes 10 × 10 and 2 × 5 only? Find the full product.|10 × 5 and 2 × 10 are missing. The four areas sum to 180.
I.B.18|Split Each Piece the Same Way|A student says 2/3 becomes 3/4 by adding one to both numbers.|Ask the student to shade both fractions on equal strips. Does the endpoint stay fixed?|The student may be looking for an arithmetic pattern without checking that the original shaded quantity stays the same.|Partition one strip into thirds and shade two. Split every third into two equal pieces. The shading stays fixed and now covers four of six equal parts. Compare an aligned three-fourths strip to see that its endpoint is farther right.|Rename 3/4 using eighths. Explain why 4/5 is not another name for 3/4.|3/4 = 6/8 because all four parts split in two and each shaded part becomes two pieces. Four fifths covers a greater share.
I.B.19|Add Like-Sized Fraction Pieces|A student writes 1/2 + 1/3 = 2/5 because there are two shaded pieces altogether.|Ask whether the two shaded pieces are the same size. What should the denominator describe?|The student may be treating each shaded piece as the same unit despite the different partitions.|Use equal-length fraction strips. Partition both into sixths, then exchange the half for three sixths and the third for two sixths. Slide those equal units end to end and record 5/6. Ask why splitting changes the labels without changing the lengths.|Model 1/4 + 1/6 using a common strip partition. What is the sum and what unit does it count?|5/12. A fourth is three twelfths and a sixth is two twelfths.|addFractions
I.B.20|Align Place Values When Adding Decimals|A student aligns the last digits of 4.7 and 0.56, then obtains 1.03.|Ask the student which digits count tenths. Use a quick estimate to see whether the sum could be smaller than 4.7.|The student may be applying a whole-number alignment rule to decimal numerals of different lengths.|Use a place-value mat and let one flat stand for a whole, a rod for a tenth, and a unit cube for a hundredth. Model 4.70 + 0.56. Exchange 10 tenths for a whole to obtain 5.26. Label the whole before using the pieces.|Compute 2.8 + 0.37 and explain where any trade occurs.|3.17. Eight tenths plus three tenths make one whole and one tenth. Seven hundredths remain.
I.C.1|Distinguish Part-to-Part From Part-to-Whole|A student sees three blue and five gold tiles and calls 3:5 the blue share of all the tiles.|Ask the student to circle the collection named by the second number. How many tiles are in the whole set?|The student may be treating every ratio as a fraction of the whole.|Use three blue and five gold counters on a two-column mat. Compare blue to gold, then encircle all eight counters and compare blue to all. Write 3:5 and 3/8 with their labels.|A bag has four red and six black counters. Give red-to-black in lowest terms, and the red share of the bag.|Red to black is 2:3. The red share is 4/10 = 2/5.
I.C.2|Tie Percent to a Reference Whole|A student finds 35% of 60 by subtracting 35 from 60.|Ask the student what 35% would mean in a group of 100. Is 35 a count from this group of 60?|The student may be treating the percent number as a fixed count.|Shade 35 of 100 squares on a percent grid, or mark 0%, 35%, and 100% on a double number line. Pair 100% with 60 and 1% with 0.6. Use 35 × 0.6 to match 35% with 21.|A class completed 75% of 28 tasks. Show the completed count using a familiar fraction.|21 tasks. 75% is three fourths and a fourth of 28 is seven.
I.C.3|Read the Requested Unit Rate|A student divides 120 miles by 3 gallons to find the gallons needed per mile and reports 40 gallons per mile.|Ask the student to read the unit attached to each factor in their calculation. Which quantity should become one?|The student may have found miles per gallon and given it the reciprocal label.|Use two aligned strips labeled miles and gallons. Place 120 miles above 3 gallons. To find miles per gallon divide both by three. To find gallons per mile divide both by 120. Write the numerator and denominator units on each ratio.|A machine prints 28 pages in four minutes. Give pages per minute and minutes per page.|7 pages per minute and 1/7 minute per page. The rates answer different questions.
I.C.5|Test the Rate and the Starting Amount|A student calls a fee proportional because the graph is straight. It starts at $3 and rises by $2 per ticket.|Ask what a customer pays for zero tickets and whether doubling from one to two tickets doubles the cost.|The student may be recognizing constant differences and overlooking the origin and constant ratio conditions.|Pair two ticket-to-cost rows on a double number line: 0, 1, 2 tickets map to 0, 2, 4 in one case and 3, 5, 7 in the other. Plot both. Circle the origin and check the ratios at one and two tickets.|Two purchases cost $9 for one item and $15 for two. Assuming a constant rate, find the fee and decide if the relationship is proportional.|The rate is $6 per item and the fee is $3. The graph misses the origin, so it is not proportional.
I.C.6|Recover the Original Percent Base|A student says the price before a 20% discount was $84 because the $70 sale price should be increased by 20%.|Ask which price is represented by 100% and what fraction of that price is $70.|The student may be applying the original rate to the sale amount, which is a different reference whole.|Make a tape of five equal sections for the original price. Four sections correspond to $70 after a 20% discount. Write $17.50 on each section and total all five to get $87.50. Check that removing one section returns $70.|After a 25% discount a backpack costs $54. Find the original price using a four-part tape.|$72. Three quarters correspond to $54, so each quarter is $18.
I.D.1|Use Arrays to Explain Factors|A student says 1 is prime because it is divisible by 1 and itself.|Ask the student to list distinct positive factors of 1, 7, and 9. How many different numbers are in each list?|The student may be repeating a definition without noticing that for 1 the two descriptions name the same factor.|Use counters to build all distinct rectangular arrays, treating rotations as the same pair. Compare 1 × 1, 1 × 7, and the 1 × 9 and 3 × 3 arrays for 9. List the distinct factors under the arrays.|Is 49 prime? Use an array to justify your answer.|49 is composite. A 7 × 7 array shows a proper factor of 7.
I.D.2|Choose Factors for Grouping and Multiples for Repeats|A student uses the least common multiple to form the largest number of identical kits from 12 pencils and 18 erasers.|Ask whether the answer must divide each inventory or be reached by both repeating sequences.|The student may be choosing GCF or LCM by a keyword such as largest without identifying what the result counts.|Partition 12 and 18 counters into six matching kits, each with two pencils and three erasers. Then line up tick marks for events every 12 and 18 minutes and locate their first shared positive mark at 36.|Find the greatest number of identical packs from 16 and 24 items, then the first time events repeating every 16 and 24 minutes coincide again.|Eight packs. The first shared positive time is 48 minutes.
I.E.2|Use Bounds to Catch an Impossible Result|A student gets $4.87 for 19 items costing $2.49 each.|Ask the student to make a quick lower bound before checking the exact multiplication.|The student may have misplaced the decimal and used rounding as a last step without checking size.|Write $2 and $3 on a number line and place $2.49 between them. Use a virtual tape with 19 equal groups or multiply both bounds. The total must lie between $38 and $57. Compare with the exact total, $47.31.|Would $123.40 be a reasonable total for 31 items at $3.98 each? Give a useful benchmark.|Yes. The total should be just under 31 × $4 = $124. The exact total is $123.38.
II.A.2|Sort Tiles by Their Algebraic Unit|A student writes 3x + 4 = 7x.|Ask which tiles represent x and which represent one. Try x = 2 and compare both expressions.|The student may be adding counts of quantities that represent different units.|Put three labeled x tiles and four unit squares on separate regions of a mat. Add two more x tiles and collect only the like tiles. Record 3x + 4 + 2x = 5x + 4. Use substitution to confirm the match.|Simplify 4x + 2 + x + 3. Check both forms at x = 2.|5x + 5. Both forms give 15.
II.A.3|Distribute to Every Group Member|A student expands 3(x + 2) to 3x + 2.|Ask the student to build the three groups and count the unit tiles that are inside all the parentheses.|The student may be multiplying the first term only.|On a mat, build three groups, each with one x tile and two unit tiles. Gather the three x tiles and six unit tiles. Write 3(x + 2) = 3x + 6. Substitute x = 4 in both expressions to check 18.|Build or describe 4(x + 3), expand it, then check at x = 2.|4x + 12. Each form equals 20 when x = 2.
II.A.4|Keep a Negative Input Together|A student substitutes −3 for x in x² and writes −9.|Ask the student to write x² as x × x before replacing the factors. How many negative factors are there?|The student may be evaluating −3², in which the leading negative lies outside the power, instead of squaring the input −3.|Use a reusable input card that reads (−3). Place a copy in both factor slots on a board and compare (−3)(−3) with −(3 × 3). Have the learner say which quantity the exponent acts on.|Evaluate x² − 2x at x = −4. Write both substitutions with parentheses.|(−4)² − 2(−4) = 16 + 8 = 24.
II.A.9|Carry a Negative Across the Group|A student expands −2(x − 3) to −2x − 6.|Ask the student to find the opposite of x − 3 first. Which tile signs change?|The student may distribute the magnitude 2 but forget that both terms change sign.|Use signed algebra tiles or marked paper cards. Make two copies of x − 3, then flip every tile to its opposite, giving two negative x tiles and six positive units. Verify both expressions at x = 0.|Expand −3(x − 2) and check the result at x = 1.|−3x + 6. Both forms give 3 at x = 1.
II.B.1|Preserve Equality at Each Step|A student removes three from the left of 2x + 3 = 11 and writes 2x = 11.|Ask what happens to a balanced scale if three unit weights come off only one side.|The student may be treating the equals sign as an instruction to compute instead of a statement that two expressions have the same value.|Use two equal-size unknown bags and unit counters on a tabletop balance or two-sided mat. Remove three units from each side. Split the eight remaining units into two equal sets, one per bag. Write the equations beside the model and substitute x = 4 to check.|Solve 3x + 2 = 14. State what you do to both sides, then check.|Subtract 2 from each side and divide both sides by 3. x = 4, and 3(4) + 2 = 14.|balance
II.B.2|Reverse the Comparison After a Negative Scale|A student solves −2x < 8 as x < −4.|Ask the student to test x = 0 and x = −5 in the original inequality. Which test agrees with the proposed solution set?|The student may be using the same division rule as for a positive coefficient, even though multiplying both values by a negative reverses their order.|Use a number-line board with cards at 1 and 3. Multiply both by −1 and move them to −1 and −3. Compare the ordering before and after. Return to the inequality, divide by −2, and shade x > −4.|Solve −3x ≥ 12 and test the endpoint and a value in the shaded region.|x ≤ −4. At −4 the left side is 12, and at −5 it is 15, so both satisfy the inequality.
II.B.4|Separate Rate From the Starting Amount|A student sees $13 at hour 2 and $19 at hour 4 and calls the rate $13 per hour.|Ask what the point (2, 13) measures and what changes between the two plotted points.|The student may be reading a single height as a rate. A slope relates a vertical change to a horizontal change.|Use graph paper or a virtual grid. Place both points and build a rise/run triangle of $6 over two hours. Step back two hours from $13 to find $7 at hour zero. Record C = 3h + 7 and label the rate in dollars per hour.|A model shows 18 liters at minute 2 and 30 liters at minute 5. Find the rate and the starting volume.|The rate is 4 L per minute. The starting volume is 18 − 2 × 4 = 10 L.
II.C.2|Count Growth Steps From the First Term|A student uses 5 + 3n for a tile pattern whose first figure has five and each later figure adds three.|Ask the student to plug in n = 1 and compare with figure one. How many growth steps have happened at that point?|The student may be counting the figure number as the number of growth steps from figure one.|Build stages with five permanent tiles and groups of three in a different color. Put the stage number and number of added groups on a board. Connect stage n to n − 1 added groups and write 5 + 3(n − 1).|A pattern has seven tiles at stage 1 and grows by four per stage. Give a rule and find stage 6.|7 + 4(n − 1). Stage 6 has 27 tiles.
III.A.2|See Angle as Turn|A student says the angle with longer rays is larger even though both openings are 60°.|Ask which opening changes when the ends of the arms are extended. Can the two corners be placed on top of each other?|The student may be comparing ray lengths instead of the size of the turn.|Attach two paper strips with a brad or use a virtual hinged angle. Keep the turn fixed and extend one arm. Overlay a right-angle corner as a benchmark, then use a protractor to confirm both openings.|Which angle is bigger: 75° with long arms or 105° with short arms? Explain using a right-angle benchmark.|105°. It exceeds 90°, while 75° is less than 90°. Arm length does not affect the turn.
III.A.4|Classify by Properties Instead of Appearance|A student insists a square cannot be a rectangle and calls a rotated square a diamond.|Ask the student to test both drawings against the rectangle definition and explain what angle measurements change after rotation.|The student may be relying on familiar examples or treating shape classes as mutually exclusive.|Use a set of rotated and unrotated shape cards and nested sorting rings. Check for four right angles with a paper corner, then put the four-equal-side examples inside a square subset within rectangles.|A rotated quadrilateral has four equal sides but angles of 60°, 120°, 60°, and 120°. Is it a rhombus, rectangle, or both?|It is a rhombus. Its equal sides meet the rhombus condition, but its angles are not right angles.
III.A.5|Distinguish Motion From Resizing|A student calls an enlarged version of a triangle congruent because the angles match.|Ask the student to place a tracing over the second shape. Which measurements match after rotating or moving it?|The student may be treating equal angles as evidence of both equal shape and equal size.|Use tracing paper on a coordinate board. Slide, flip, and turn the tracing without stretching it. Compare with a dilation drawn at twice the distances from a center. Measure corresponding sides and name the scale factor.|A triangle has sides 3, 4, and 5. A second has corresponding sides 6, 8, and 10. How are they related?|They are similar with scale factor 2 from the first to the second. Their unequal side lengths show they are not congruent.
III.B.1|Predict Which Faces Overlap|A student draws a strip of four square faces and puts both remaining squares above the strip in a proposed cube net.|Ask which opening each extra square would cover when the side strip wraps around.|The student may be counting six faces without checking where they fold.|Cut the paper net or hinge squares with removable tape. Wrap the four side faces, fold both tabs, and mark the overlap and uncovered face. Move one tab to the other side. Reopen the net and sketch its changed attachment.|A strip of four square faces has one flap above and one below the second face. Why can it close?|The strip wraps around the sides. The tabs attach to opposite edges, so each closes a different opening.
III.B.3|Trace the Boundary and Tile the Interior|A student reports 12 square units for both the area and perimeter of a 3-by-4 rectangle.|Ask the student to point to what each unit counts and check whether corners are being counted as steps along the boundary.|The student may be using a single multiplication rule for two different measurements.|Fill the rectangle with unit square tiles. Trace its outside with string or count the exposed unit edges. Write 12 square units and 14 linear units. Rearrange the same 12 tiles into a 2-by-6 rectangle and compare the perimeters.|Compare the area and perimeter of a 2-by-8 and a 4-by-4 rectangle.|Both cover 16 square units. Their perimeters are 20 and 16 units, respectively.|area
III.B.4|Count Cubes in Hidden Layers|A student sees six cubes in the top of a 3-by-2-by-4 stack and reports a volume of six cubic units.|Ask how many equal layers sit under the top and how many cubes would fit in each layer.|The student may be counting visible squares or the top layer only.|Build four matching layers of six interlocking unit cubes or use the virtual layer model. Name 3 × 2 as the layer count, then multiply by four layers. Compare painting the outside with filling the inside to distinguish surface area and volume.|A filled prism is 4 cubes across, 2 cubes deep, and 3 cubes high. Give the cubes per layer and total volume.|Eight per layer and 24 cubic units in three layers.|volume
III.B.5|Scale the Measurements That Change|A student doubles every edge of a 2-by-3-by-4 prism and says the volume doubles.|Ask what would happen to the number of cubes along the width, depth, and height separately.|The student may be using the linear scale factor for a measure involving three dimensions.|Build or draw a 2-by-3 layer and its enlarged 4-by-6 layer. Count that area grows from 6 to 24 square units. Stack four of the first type and eight of the second to show 24 and 192 cubic units. Write 2 × 2 × 2 beside the three directions.|If all side lengths of a cube triple, by what factors do surface area and volume change?|Surface area grows by 9 and volume by 27. Each face has two scaled dimensions and the interior has three.
III.C.1|Read Horizontal Movement First|A student places (−2, 3) two squares down and three to the right.|Ask the student to trace the first coordinate from the origin along its named axis before moving along the other axis.|The student may be reversing coordinate order or applying the sign to the wrong axis.|Use a floor coordinate grid and two arrow cards marked x and y. From the origin move two left for x = −2, then three up for y = 3. Label the point and contrast it with (3, −2).|Describe moves for (−3, −1) and name the quadrant.|Move three left and one down from the origin. The point is in Quadrant III.
III.C.3|Subtract Coordinates to Count Unit Steps|A student adds the magnitudes of 2 and 5 and says the horizontal distance from (2, −1) to (5, −1) is 7.|Ask whether the segment crosses the y-axis. Use the grid to count the intervals between the marks.|The student may be applying an across-zero shortcut to two coordinates on the same side of zero.|Use a coordinate pegboard, graph paper, or a virtual grid. Join the points with a band and count three unit gaps. Translate both endpoints two units left and verify that the length stays three. Connect the visual count to the absolute difference.|Find the horizontal distance from (−3, 2) to (4, 2) and from (−4, 2) to (−1, 2).|7 units and 3 units respectively. Subtract the x-values and use their absolute difference.
III.D.2|Measure the Span Between Marks|A student calls a strip 9 cm long when its endpoints align with 2 cm and 9 cm on a ruler.|Ask the student to count one-centimeter gaps from the start to the end. How could they use a ruler with the zero end missing?|The student may be reading the final tick as the object length regardless of where the object began.|Put a paper strip on a ruler starting at 2, then place it at 0. Record both end-minus-start calculations. Count the spaces or lay one-centimeter tiles between ticks to show the length remains 7 cm.|A pencil runs from the 1.5 cm mark to the 12.5 cm mark. What is its length?|11 cm. Subtract the starting scale reading from the ending reading.
III.D.5|Match the Measurement Dimension and Unit|A student adds the numbers in 2 L and 350 mL and writes 352 mL.|Ask the student to point to what one unit represents in each number. Could the result be smaller than the starting 2 L?|The student may be adding unlike units without converting to a shared unit.|Use a marked measuring jug and a smaller graduated cylinder, or a sketch with 1 L labeled as 1,000 mL. Show two 1,000 mL groups and one 350 mL amount. Label and combine them to obtain 2,350 mL.|A bottle holds 1.2 L and loses 450 mL. How many milliliters remain?|750 mL. Convert 1.2 L to 1,200 mL before subtracting.
III.E.2|Level the Stacks to Find the Mean|A student calls 4 the mean of 2, 4, 9 because 4 is in the middle.|Ask for an equal share of the 15 objects, then ask for the middle value in the sorted list. Which question did the student answer?|The student has found the median and may be using one idea of middle for two different measures.|Build three stacks of linking cubes with heights 2, 4, and 9. Move three cubes from the tallest to the shortest and one more to the middle. All now have five. Record (2 + 4 + 9) ÷ 3 = 5 and compare with median 4.|For 3, 3, 5, 9, use an equal-share model for the mean and then use ordered positions for the median.|Mean 5 and median 4. Twenty cubes divide into four groups of five; the middle two ordered values are 3 and 5.|mean
III.E.3|Check How an Extreme Value Affects Center|A student chooses the mean as a typical daily number for 2, 3, 3, 4, and 28 visits without discussing the very large day.|Ask the student to compare the two measures after removing 28, then explain how each answers the question about a typical day.|The student may be applying an average formula instead of choosing a summary in context.|Put number cards on a sorted mat and point to the center card. Use cubes to show how 28 carries extra weight in the equal-share mean. Compare the mean 8 and median 3 before discussing which describes most days.|A wait-time list is 3, 4, 4, 5, 24 minutes. Which measure better describes a typical wait if the last case is an unusual delay?|The median is 4 minutes. The mean is 8 minutes and is pulled up by the 24-minute case.
III.F.1|Identify What a Mark Counts|A student sees a bar of height six over the 10–14 interval of a histogram and says six scores were exactly 10.|Ask which raw values fit the interval and whether the graph allows you to distinguish them.|The student may be treating a histogram bin as one exact value on a dot plot.|Sort value cards 10, 10, 11, 12, 13, 14 into one interval bin on a board. Then transfer the same cards to exact values along a number line. Compare the single frequency bar with the separate stacks.|A histogram bin at 20–24 has height five. What is known about score 22?|Five scores fall in the interval, but the histogram does not show how many equal 22.
III.F.2|Give Each Measurement One Place|A student places a reading of 10 into both of two adjacent bins because they wrote 5–10 and 10–15.|Ask the student where they would put one physical record card labeled 10. How will they ensure every record is counted once?|The student may be using overlapping intervals rather than a consistent endpoint rule.|Place labeled cards in bins using the posted rules 5 ≤ x < 10 and 10 ≤ x < 15. Move each card to the matching spot on a histogram mat. Check that heights add to the number of cards and connect adjacent bins to adjacent bars.|Bin 5, 9.9, 10, 10, and 14 into those two intervals. Give the heights in order.|Two and three. The two 10s belong in the second interval.
III.F.4|Read Direction and Form Separately|A student says a U-shaped scatterplot has no association because its left and right ends sit at the same height.|Ask the student to trace the typical y-values as x increases. Can a curved path predict the middle better than a horizontal line?|The student may be equating absence of one direction with absence of a pattern.|Plot cards with paired values on a coordinate board. Compare a U-shape with a scattered cloud adjusted to the same end heights. Lay a curved strip over the U-shaped pattern and describe where y falls and rises.|Points (0, 9), (1, 4), (2, 1), (3, 4), (4, 9) appear on one scatterplot. Describe their association.|They form a U-shaped nonlinear association. Values decrease to x = 2 and then increase.
III.F.6|Check the Graph Against the Counts|A student says 42 votes is three times 40 votes because the taller bar in a graph starting at 39 looks three times as tall.|Ask the student to say what each drawn length measures and to compare 42 and 40 using the original counts.|The student may be trusting the bar lengths without checking the starting value of the scale.|Use counters grouped in tens, then redraw the same counts on graph paper with a zero baseline. Compare the two full lengths and the two-unit difference. Label the clipped bars 1 and 3 above the baseline and discuss why those lengths exaggerate the difference.|Counts of 24 and 30 are graphed from a baseline of 20. Compare the drawn-length ratio with the original count ratio.|Drawn lengths 4 and 10 give a ratio of 2.5. The original count ratio is 30/24 = 1.25.
III.G.1|Count Equally Likely Outcomes|A student says red and blue each have probability one half because there are two colors, even though a spinner has three equal red sectors and one equal blue sector.|Ask the student to identify the equally likely units on the spinner and point to every way red can occur.|The student may be assuming colors are equally likely when each sector is the equally likely unit.|Fold a paper circle into four equal sectors and color three red. Use a paperclip spinner or use four identical counters with matching labels in an opaque bag. List all four labeled outcomes and circle the three red outcomes.|A fair six-sector spinner has one green sector, two gold, and three white. What is the probability of green or gold?|3/6 = 1/2. Three of six equally likely sectors meet the condition.
III.G.2|Keep Observed Results Separate From the Model|A student gets seven heads in ten fair-coin flips and says the next flip is now less likely to be heads.|Ask which information comes from past trials and which tells us how the next flip is generated.|The student may be expecting a short sequence to balance itself or treating the observed fraction as a new theoretical rate.|Use coins or a virtual coin simulator and a tally board. Have pairs run independent sets of 10 trials, compare their observed rates, then combine tallies. Explain what variability looks like and why a fair independent next flip still has probability one half.|A fair die shows three sixes in 12 independent rolls. Give the observed probability of six and the theoretical probability on the next roll.|Observed 3/12 = 1/4. The next roll still has probability 1/6.
`.trim().split("\n").map(line => {
  const [id, title, work, probe, diagnosis, teach, check, answer, lab] = line.split("|");
  return [id, {title, work, probe, diagnosis, teach, check, answer, lab}];
}));

function mathToolPieces(count, className) {
  return Array.from({length: count}, () => `<span class="${className}"></span>`).join("");
}

function mathPlaceValueMat(counts) {
  return `<div class="math-tool-columns" aria-hidden="true">${["Hundreds","Tens","Ones"].map((name,index) => `
    <div><span>${name} · ${counts[index]}</span><div class="math-tool-pieces">${mathToolPieces(counts[index],["math-flat","math-rod","math-unit"][index])}</div></div>`).join("")}</div>`;
}

function mathFractionStrips(rows) {
  return `<div class="math-tool-strips" aria-hidden="true">${rows.map(([label, parts, filled, second = 0]) => `
    <div><span>${label}</span><div class="math-tool-strip" style="--parts:${parts}">
      ${Array.from({length: parts}, (_,index) => `<span class="${index < filled ? "math-tool-selected" : index < filled + second ? "math-tool-secondary" : ""}"></span>`).join("")}
    </div></div>`).join("")}</div>`;
}

function mathBalanceMat([unknowns, left, right]) {
  return `<div class="math-tool-balance" aria-hidden="true">
    <div><span>Left Side</span><div class="math-tool-pieces">${Array.from({length: unknowns}, () => '<span class="math-unknown">x</span>').join("")}${mathToolPieces(left,"math-unit")}</div></div>
    <span class="math-equals">=</span>
    <div><span>Right Side</span><div class="math-tool-pieces">${mathToolPieces(right,"math-unit")}</div></div>
  </div>`;
}

function mathAreaMat([width, height]) {
  return `<div class="math-tile-board" aria-hidden="true" style="--columns:${width}">${mathToolPieces(width*height,"math-square-tile")}</div>`;
}

function mathCubeLayers(layers) {
  return `<div class="math-cube-layers" aria-hidden="true">${Array.from({length: layers}, (_, index) => `
    <div><span>Layer ${index+1}</span><div class="math-cube-grid">${mathToolPieces(6,"math-layer-cube")}</div></div>`).join("")}</div>`;
}

function mathMeanStacks(counts) {
  return `<div class="math-mean-stacks" aria-hidden="true">${counts.map((count,index) => `
    <div><span>Group ${index+1} · ${count}</span><div class="math-stack">${mathToolPieces(count,"math-unit")}</div></div>`).join("")}</div>`;
}

const praxis5003Manipulatives = {
  place: {
    title: "Virtual Base-Ten Mat",
    instruction: "Predict what will move and what will stay the same. Then exchange ten rods.",
    draw: mathPlaceValueMat,
    states: [
      ["Build 234", [1,13,4], "One hundred, thirteen tens, and four ones represent 100 + 130 + 4 = 234."],
      ["Trade Ten Rods", [2,3,4], "Ten rods are replaced by one hundred flat. The result is two hundreds, three tens, and four ones, still 234."]
    ]
  },
  unitFractions: {
    title: "Virtual Fraction Strips",
    instruction: "Compare one half with one fourth and one eighth. Keep the length of the whole fixed.",
    draw: mathFractionStrips,
    states: [
      ["Compare Halves and Fourths", [["One half",2,1],["One fourth",4,1]], "Both strips start at the same point and have equal total length. One half reaches twice as far as one fourth."],
      ["Add Eighths", [["One half",2,1],["One fourth",4,1],["One eighth",8,1]], "One eighth is shorter than one fourth. More equal pieces of the same whole make each piece smaller."],
      ["Find Equivalent Lengths", [["One half",2,1],["Two fourths",4,2],["Four eighths",8,4]], "One half, two fourths, and four eighths reach the same mark. They are equivalent fractions."]
    ]
  },
  addFractions: {
    title: "Virtual Fraction-Addition Board",
    instruction: "Exchange both lengths for sixths before combining them into one strip.",
    draw: mathFractionStrips,
    states: [
      ["Build the Addends", [["One half",2,1],["One third",3,1]], "The first shading covers one half. The second covers one third. These are different-sized pieces of equal wholes."],
      ["Rename in Sixths", [["Three sixths",6,3],["Two sixths",6,2]], "The two shaded lengths stay fixed. They are now three sixths and two sixths."],
      ["Combine Equal Units", [["Five sixths",6,3,2]], "Three sixths from the first addend and two sixths from the second fit end to end. The sum is five sixths."]
    ]
  },
  balance: {
    title: "Virtual Equation Balance",
    instruction: "Before using each control, say what operation must happen on both sides.",
    draw: mathBalanceMat,
    states: [
      ["Build Both Sides", [2,3,11], "Two x tiles and three unit tiles balance eleven unit tiles. The equation is 2x + 3 = 11."],
      ["Remove Three From Both", [2,0,8], "Subtract three units from each side. Two x tiles balance eight units, giving 2x = 8."],
      ["Split Both Sides in Half", [1,0,4], "Divide both sides into two equal shares. One x tile balances four units, so x = 4."]
    ]
  },
  area: {
    title: "Virtual Tile Board",
    instruction: "Rearrange the same square tiles. Check the number of exposed edges after each change.",
    draw: mathAreaMat,
    states: [
      ["Make a 3 × 4 Rectangle", [4,3], "The 3 by 4 rectangle covers 12 square units. Its outside boundary measures 4 + 3 + 4 + 3 = 14 units."],
      ["Make a 2 × 6 Rectangle", [6,2], "The same 12 tiles cover 12 square units. The perimeter is now 6 + 2 + 6 + 2 = 16 units."],
      ["Make a 1 × 12 Rectangle", [12,1], "The area is still 12 square units. The perimeter is now 12 + 1 + 12 + 1 = 26 units."]
    ]
  },
  volume: {
    title: "Virtual Cube Layers",
    instruction: "The trays separate the layers so the cubes hidden inside the finished prism can be counted.",
    draw: mathCubeLayers,
    states: [
      ["Build One Layer", 1, "One layer is 3 cubes across and 2 deep. It contains 6 unit cubes."],
      ["Build Two Layers", 2, "Two identical layers contain 6 + 6 = 12 unit cubes."],
      ["Build Four Layers", 4, "Four identical layers contain 4 × 6 = 24 unit cubes. The volume is 24 cubic units."]
    ]
  },
  mean: {
    title: "Virtual Cube Stacks for the Mean",
    instruction: "Watch the same 15 cubes move between three groups. Predict the equal share.",
    draw: mathMeanStacks,
    states: [
      ["Build the Data", [2,4,9], "The three stacks have 2, 4, and 9 cubes. The total is 15."],
      ["Move Three to Group 1", [5,4,6], "Moving three cubes from the tallest stack to the shortest makes heights 5, 4, and 6. The total is still 15."],
      ["Move One to Group 2", [5,5,5], "Moving one cube from Group 3 to Group 2 gives three equal stacks of 5. The mean is 5."]
    ]
  }
};

function praxis5003Manipulative(key) {
  const lab = praxis5003Manipulatives[key];
  const [, input, description] = lab.states[0];
  return `<section class="math-tool subsection" data-math-tool="${key}" aria-labelledby="math-tool-title">
    <h3 id="math-tool-title">${html(lab.title)}</h3>
    <p>${html(lab.instruction)}</p>
    <div class="actions" role="group" aria-label="Model steps">
      ${lab.states.map(([label], index) => `<button class="button" type="button" data-math-tool-step="${index}" aria-pressed="${index === 0}">${html(label)}</button>`).join("")}
    </div>
    <div class="math-tool-stage" data-math-tool-stage>${lab.draw(input)}</div>
    <p class="math-tool-reading" data-math-tool-reading role="status" aria-atomic="true">${html(description)}</p>
  </section>`;
}

document.addEventListener("click", event => {
  const control = event.target.closest("[data-math-tool-step]");
  if (!control) {
    const jump = event.target.closest("[data-math-teaching-jump]");
    if (!jump) return;
    const heading = document.querySelector("#math-teaching-title");
    heading.focus();
    heading.scrollIntoView({block: "start"});
    return;
  }
  const container = control.closest("[data-math-tool]");
  const lab = praxis5003Manipulatives[container.dataset.mathTool];
  const [, input, description] = lab.states[Number(control.dataset.mathToolStep)];
  for (const step of container.querySelectorAll("[data-math-tool-step]")) {
    step.setAttribute("aria-pressed", String(step === control));
  }
  container.querySelector("[data-math-tool-stage]").innerHTML = lab.draw(input);
  container.querySelector("[data-math-tool-reading]").textContent = description;
});

function praxis5003TeachingSection(id) {
  const lesson = praxis5003TeachingCases.get(id);
  if (!lesson) return "";
  return `<section class="panel subsection math-teaching" id="recognize-and-reteach" aria-labelledby="math-teaching-title">
    <h2 id="math-teaching-title" tabindex="-1">Recognize and Reteach</h2>
    <h3>${html(lesson.title)}</h3>
    <blockquote>${html(lesson.work)}</blockquote>
    <p><strong>Ask to Find the Cause.</strong> ${html(lesson.probe)}</p>
    <details class="literacy-reveal"><summary>What the Work May Reveal</summary><p>${html(lesson.diagnosis)}</p></details>
    <h3>Model the Concept</h3><p>${html(lesson.teach)}</p>
    ${lesson.lab ? praxis5003Manipulative(lesson.lab) : ""}
    <h3>Check for Independent Understanding</h3>
    <p>${html(lesson.check)}</p>
    <details class="literacy-reveal"><summary>Show the Answer and Reasoning</summary><p>${html(lesson.answer)}</p></details>
  </section>`;
}

function praxis5003TeachingLinks(topicId) {
  return praxis5003Skills(topicId).filter(skill => praxis5003TeachingCases.has(skill.id))
    .map(skill => `<li><a href="#${praxis5003Path(skill.id)}">${html(skill.title)}</a> <span class="meta">· ${html(praxis5003TeachingCases.get(skill.id).title)}${praxis5003TeachingCases.get(skill.id).lab ? " · Virtual model" : ""}</span></li>`).join("");
}

function praxis5003TeachingIndex() {
  return `<article class="narrow">
    <a class="breadcrumb" href="#${praxis5003Route}/topics">Praxis 5003 Study Topics</a>
    ${intro("Math Misconceptions and Manipulatives", "Use student work to identify a likely cause, teach with a model, and check understanding on a new problem.")}
    <section class="panel subsection">
      <h2>Move From Objects to Drawings to Symbols</h2>
      <ol class="refs">
        <li>Ask the learner to explain a specific mark, step, or answer. Use a follow-up question to distinguish a slip from a misunderstanding.</li>
        <li>Build the quantity with physical objects or a virtual model. Name what one piece, space, or position represents.</li>
        <li>Sketch the same relationships and connect each move to a word, number, symbol, or equation.</li>
        <li>Use a fresh example. Ask the learner to explain or draw it independently, then choose whether the model is still needed.</li>
      </ol>
    </section>
    ${praxis5003Catalog().map(topic => `<section class="panel subsection"><h2>${html(topic.title)}</h2><ul class="refs">${praxis5003TeachingLinks(topic.id)}</ul></section>`).join("")}
  </article>`;
}

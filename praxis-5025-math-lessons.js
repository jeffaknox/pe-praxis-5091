"use strict";

const praxis5025MathTools = {
  frames:["number-frames","Number Frames"], line:["number-line","Number Line"],
  fractions:["fractions","Fractions"], geo:["geoboard","Geoboard"], chart:["number-chart","Number Chart"]
};
const math5025Resource = (tool, task) => {
  const [slug, label] = praxis5025MathTools[tool];
  return [["https://www.mathlearningcenter.org/apps/" + slug, label + " Virtual Manipulative", "The Math Learning Center", task]];
};

function study5025Math(id, lesson, families) {
  const questions = families.flatMap(([make, examples]) => examples.slice(0,3).map(args => make(...args)));
  const cases = families.flatMap(([make, examples]) => examples.slice(3).map(args => make(...args)));
  study5025(id, lesson, questions, cases);
}

const praxis5025Quantity = {
  sort:["Sort by a named attribute","Describe the grouping rule and use it consistently. Change the rule explicitly when you want a new grouping."],
  subitize:["Subitize the quantity","Recognize a small quantity without counting each item, or see a larger one as familiar groups and combine them."],
  position:["Show order or position","An ordinal tells a position in a sequence. Give a starting point or direction so the place is unambiguous."],
  compare:["Compare by matching","Pair one item from each collection. An unmatched item identifies which collection has more."],
  represent:["Connect a numeral with a quantity","A numeral names how many. Build or choose a set of that many objects and connect it to the written symbol."]
};

study5025("early-quantity-and-position",{
  goal:"Sort and regroup objects, recognize small quantities, identify positions, and connect written numbers with sets.",
  teaching:`Sorting Uses a Rule|An attribute is a feature of an object, such as shape, color, or size. Sort by one rule and explain why each item fits. Then sort the same objects a different way. Changing the rule changes which objects belong together without changing any object.
See Quantity Without Counting Every Item|Subitizing means recognizing how many without counting each object aloud or silently one by one. A learner may recognize three dots immediately. They can also see a ten-frame with five and three as eight. Ask what groups they saw so you can distinguish a useful grouping strategy from a guess.
Compare Sets and Represent a Number|Match one object in one group with one object in a second group. If the pairs use all objects, the sets have the same number. If there are leftovers, that set has more. Match each collection to a written numeral and use the numeral to rebuild the set.
Distinguish How Many From Which Place|Cardinal numbers name quantities. Ordinal numbers name places in order. The train has five cars, but the third car is a single position. Name the starting side whenever a task asks a learner to identify a position.`,
  example:["A Set of Sorting Counters",["Four red circles, two blue circles, and three red squares. The circles are arranged in scattered groups."]],
  model:"A color sort makes a red group of seven and a blue group of two. A shape sort makes six circles and three squares. Show the circles in a ten-frame as five and one. Rebuild six with a different arrangement. If the learner still names six, the numeral is connected to the quantity rather than the pattern alone.",
  error:"A child labels the third cube ‘three cubes.’ Line up five cubes. Mark a starting side and attach a clip to exactly the third cube. Then move three cubes into a separate tray. Compare the single position with the collection of three.",
  apply:"A five-dot card looks like two dots above three dots. Name the quantity, explain a strategy, and describe one different arrangement that keeps the quantity.",
  answer:"Five. Recognize two and three as groups and put them together. A full five-frame also shows five. The arrangement changes but the number of dots remains the same.",
  activity:["Explore Quantity and Position",["Show eight","Ten-frame with five on top and three beneath","Cardinal number eight","The frame exposes a group of five and a group of three."],["Find third","Five cubes in line, with a clip on one cube","Ordinal position from a named end","Count positions from the stated end. There is only one third cube."],["Sort again","Red and blue circles and squares","Same objects, new rule","Grouping by shape puts red and blue circles together."]],
  image:["nes-114-numeracy-tools.jpg","Snap cubes and base-ten blocks on a work surface","Use loose cubes to match quantities, build a row, or sort by one feature at a time."],
  source:math5025Resource("frames","Show eight two ways and explain what remains the same.")
},praxis5025Classify(praxis5025Quantity,`
A child separates large buttons from small ones, then groups the same buttons by color. What skill is demonstrated?|sort|One collection can be regrouped using different attributes without changing its total.|subitize,position,represent
A child glances at dots on a small card and sees three instantly. What explains the response?|subitize|Recognizing a small quantity at a glance is perceptual subitizing.|sort,position,compare
A teacher asks which cube is fourth from the green end of a row. What idea is being emphasized?|position|Fourth identifies one place from a specified starting point.|compare,represent,sort
A student puts one napkin next to each cup to see whether enough cups are available. What strategy is being used?|compare|Every cup is paired with one napkin, making any leftovers visible.|subitize,position,represent
A child selects the printed 6 to label a group of six shells. What connection is the child making?|represent|The written numeral stands for the total in the collection.|position,subitize,sort
A child sees five and two as seven on a ten-frame without touching each counter. What strategy is the child using?|subitize|The child recognizes two familiar groups and composes their quantities.|sort,compare,position
Children group objects by whether each can roll. What skill are they practicing?|sort|Rolls or does not roll is the stated attribute rule.|compare,represent,subitize
A peer asks which child is first in a line after the children face the other end. What concept needs a fixed starting direction?|position|First depends on which end of the row leads the line.|sort,subitize,compare
Two rows have the same total but different lengths. Which strategy most directly verifies that the totals match?|compare|Pair across rows. Length from spacing does not change the number of pairs.|sort,subitize,position
A teacher shows a numeral card with 9 and asks the child to put that many tiles in a tray. What is being checked?|represent|The child must translate a written symbol into a quantity.|position,sort,compare
A learner says they saw three on each side of a six-dot domino. What strategy identifies how many?|subitize|The learner uses recognized subgroups instead of counting all the individual dots.|sort,position,compare
A rule says every triangle belongs on the left even if its color differs. What is being assessed?|sort|Shape is the relevant attribute and color does not change membership.|subitize,position,represent
A child points to the fifth bead rather than moving five beads. What did the child identify?|position|Fifth describes a specific bead in a row, not a stack of five.|sort,compare,represent
A learner matches each child in a picture with one hat and finds two hats left. What process shows which set is greater?|compare|The unmatched hats show there are more hats than children.|subitize,position,represent
A learner makes a line of four blocks and also a 2-by-2 square, then labels both 4. What is the main connection?|represent|The same numeral names the same total in different spatial arrangements.|sort,position,subitize
`),praxis5025Questions(`
A child says three large shells outnumber four small shells because the large shells take up more space. What should the teacher model?|One-to-one pairing leaves one small shell unmatched. The size of each shell is unrelated to how many are in the set.|Pair one large shell with one small shell until one set runs out|Line up the large shells with bigger spaces between them~Extra spacing exaggerates the same misleading spatial cue.|Add another shell to each group before counting~Changing both collections abandons the original comparison.|Ask which shell is second in the row~An ordinal position does not compare sizes of the two collections.
What does a child demonstrate by saying ‘I see four and one, so there are five’ while looking at a dot card?|Recognizing groups and combining their totals shows conceptual subitizing.|Seeing a quantity as familiar groups|Using an ordinal label to find a location~No position in a sequence is described.|Sorting the dots into colors over several rounds~The response does not change grouping rules.|Repeating a written numeral without connecting it to objects~The child explicitly connects the dot groups to the total.
`));

function math5025Place(mode, n) {
  const [h,t,u] = String(n).split("").map(Number);
  if (mode === "value") return praxis5025Choice(
    "What quantity does the middle digit represent in " + n + "?", t*10,
    t + " occupies the tens place, which represents " + t + " groups of ten.",
    [[t,"This is the digit itself. Its place gives it a different value."],[t*100,"The middle digit occupies the tens place, not the hundreds place."],[h*100,"That is the value represented by the leftmost digit."]]);
  if (mode === "exchange") return praxis5025Choice("After trading ten of the ones for a ten, how is "+h+" hundreds, "+(t-1)+" tens, and "+(u+10)+" ones recorded in standard form?", n,
    (u+10)+" ones trade for one ten and "+u+" ones. The total stays the same.",
    [[n-10,"The trade adds a ten to the tens column while removing ten ones."],[n+10,"This counts the new ten without removing the ten original ones."],[n+100,"An exchange of ten ones makes a ten, not a hundred."]]);
  if (mode === "round-ten") {
    const down = n-u;
    return praxis5025Choice("Round "+n+" to the nearest ten. Use the neighboring tens.",u>=5?down+10:down,
      n+" is "+u+" above "+down+" and "+(10-u)+" below "+(down+10)+". Choose the nearer ten.",
      [[u>=5?down:down+10,"That is the farther of the two neighboring tens."],[Math.round(n/100)*100,"That is rounding to the nearest hundred."],[n,"The number itself is between two tens. Select the nearest multiple of ten."]]);
  }
  if (mode === "round-hundred") {
    const down=h*100, rest=n-down;
    return praxis5025Choice("What is "+n+" to the nearest hundred?",rest>=50?down+100:down,
      "Compare "+n+" with the midpoint "+(down+50)+" between "+down+" and "+(down+100)+".",
      [[rest>=50?down:down+100,"That is the farther neighboring hundred."],[Math.round(n/10)*10,"That choice rounds to tens rather than hundreds."],[n,"Rounding to hundreds replaces the tens and ones with zeros."]]);
  }
  const reverse = h*100+u*10+t;
  return praxis5025Choice("Which comparison is true for "+n+" and "+reverse+"?",n>reverse?n+" > "+reverse:n+" < "+reverse,
    "Both have "+h+" hundreds. Compare "+t+" tens with "+u+" tens before considering ones.",
    [[n>reverse?n+" < "+reverse:n+" > "+reverse,"This reverses the relationship at the first position that differs."],[n+" = "+reverse,"The digits are the same set, but their place values differ."],[n+" < "+(reverse-100),"This ignores the greater hundreds digit in "+n+"."]]);
}
study5025Math("place-value",{
  goal:"Build numbers as groups of base-ten units. Compare them from largest place to smallest and round using distance to neighboring benchmarks.",
  teaching:`Build and Trade Groups of Ten|Ten ones compose one ten, and ten tens compose one hundred. A digit’s value is its face value multiplied by the place unit. A zero digit holds a place even when there are none of that unit. Use individual cubes, ten-rods, and hundred-flats to build and exchange groups.
Read One Number in Several Forms|In 304, the 3 is three hundreds, the 0 is zero tens, and the 4 is four ones. Expanded form is 300 + 4. You can trade one hundred for ten tens and describe the same total as two hundreds, ten tens, and four ones.
Compare by the First Differing Place|Compare hundreds before tens and tens before ones. If both numbers have three hundreds, the one with more tens is larger even if its ones digit is smaller. A number line confirms the number farther to the right is greater.
Round to a Named Place|Identify two neighboring multiples of the target unit and their midpoint. To round 346 to tens, compare 340 and 350. The distance to 350 is four. To round to hundreds, compare 300 and 400. The distance to 300 is 46. Conventionally, a midpoint between benchmark numbers rounds to the greater one for these whole-number cases.`,
  example:["Trade Without Changing the Number",["236 = two hundreds, three tens, six ones.","Trade one ten for ten ones: two hundreds, two tens, sixteen ones."]],
  model:"Both decompositions name 236. Use a mat with columns, physically swap the rod, and verify by adding 200 + 20 + 16. This is the regrouping used when a subtraction needs more ones than are drawn in standard form.",
  error:"A learner says 402 is less than 390 because 0 is less than 9. Align the place units and compare 4 hundreds with 3 hundreds. Build both with blocks and show that 390, even with ninety more after its hundreds, has not reached 400.",
  apply:"Compare 526 and 562. Round 526 to the nearest ten and nearest hundred, and name each pair of benchmarks.",
  answer:"526 is smaller because 2 tens is fewer than 6 tens. It rounds to 530 between 520 and 530, and to 500 between 500 and 600.",
  activity:["Trade, Compare, and Round",["Trade 1 ten","236 becomes 2 hundreds, 2 tens, 16 ones","Total remains 236","A ten-rod and ten individual cubes have the same value."],["Compare 304 and 340","3 hundreds in each; 0 tens compared with 4 tens","304 < 340","Compare units of the same size from left to right."],["Round 346","340 to 350; 300 to 400","350 to tens, 300 to hundreds","The benchmark choices depend on the requested unit."]],
  image:["nes-114-numeracy-tools.jpg","Individual cubes beside base-ten rods and flats","Make an exchange by replacing a rod with ten single cubes. Compare the total before and after."],
  source:math5025Resource("line","Mark 346 and its neighboring tens. Make a second line with neighboring hundreds.")
},[
  [n=>math5025Place("value",n),[[384],[276],[453],[629]]],
  [n=>math5025Place("exchange",n),[[246],[387],[514],[658]]],
  [n=>math5025Place("round-ten",n),[[623],[347],[581],[736]]],
  [n=>math5025Place("round-hundred",n),[[612],[759],[486],[533]]],
  [n=>math5025Place("compare",n),[[342],[517],[475],[682]]]
]);

function math5025Mental(mode,a,b) {
  if (mode==="bridge") {
    const gap=10-a%10;
    return praxis5025Choice("To find "+a+" + "+b+" by making a new ten, how should "+b+" be split first?",gap+" + "+(b-gap),
      gap+" moves "+a+" to "+(a+gap)+". Add the remaining "+(b-gap)+" after crossing that benchmark.",
      [[(gap-1)+" + "+(b-gap+1),"The first part stops one short of the next ten."],[(gap+1)+" + "+(b-gap-1),"The first part moves one past the next ten."],[gap+" + "+b,"This adds an extra "+gap+" instead of splitting the original addend."]]);
  }
  if (mode==="compensation") return praxis5025Choice(
    "To find "+a+" + "+b+", a student first changes "+b+" to "+(b+1)+". How should they adjust the result?", "Subtract 1 from "+(a+b+1),
    "Rounding the addend up adds one extra. Remove the extra after adding the friendly number.",
    [["Add 1 to "+(a+b+1),"That adds a second extra one."],["Subtract 10 from "+(a+b+1),"Only one was added to the original addend."],["Keep "+(a+b+1),"Keeping the rounded result answers a different sum."]]);
  if (mode==="subtract") return praxis5025Choice(
    "A student finds "+a+" − "+b+" by subtracting "+(b+1)+" first. What comes next?", "Add 1 to "+(a-b-1),
    "The first step removed one too many. Add one back to preserve the original difference.",
    [["Subtract 1 from "+(a-b-1),"This removes another one instead of restoring the extra one."],["Add 10 to "+(a-b-1),"Only one was removed beyond the intended subtrahend."],["Keep "+(a-b-1),"The first result is the difference using a larger subtrahend."]]);
  if (mode==="double") return praxis5025Choice("Which expression uses a near double to find "+a+" + "+(a+1)+"?",
    "2 × "+a+" + 1","Both addends include "+a+" and the larger addend adds a single extra one.",
    [["2 × "+a+" − 1","This subtracts the extra one rather than accounting for it."],["2 × "+(a+1)+" + 1","This doubles the larger amount and increases the result again."],["2 × "+(a-1)+" + 1","This doubles one less than the smaller addend."]]);
  return praxis5025Choice("Which jumps find "+a+" − "+b+" by counting up?",
    "Start at "+b+", jump to "+(b+10-b%10)+", then go to "+a,
    "The difference is the total distance from the number being subtracted up to the starting amount.",
    [["Start at 0 and jump to "+a,"This measures the full amount instead of the distance from "+b+"."],["Start at "+b+" and jump past "+a+" by "+b,"This makes the distance too large."],["Start at "+a+" and add "+b,"That shows addition of the two quantities."]]);
}
study5025Math("mental-math",{
  goal:"Choose and explain mental strategies using benchmarks, doubles, place value, or distance on a number line.",
  teaching:`Use a Benchmark to Reduce Load|To add 38 + 7, split 7 into 2 and 5. Move 38 to 40 with two and add the remaining five. The second step works because you account for every part of the original seven.
Compensate for an Adjustment|To add 46 + 19, add 20 and remove one. To subtract 46 − 19, subtract 20 and add one back. Trace each change on a line. Subtracting more makes the intermediate result smaller and fixes in the opposite direction from adding more.
Use Doubles and Partial Sums|To add 8 + 9, use 8 + 8 + 1. To add two double-digit numbers, combine tens and ones, then combine partial totals. These strategies use relationships between numbers.
Subtract by Finding Distance|For numbers that are close, count up from the smaller to the larger. From 57 to 60 is three and from 60 to 63 is three. The difference between 63 and 57 is six. On a number line, count interval lengths rather than marks.`,
  example:["Two Ways to Subtract 29 From 61",["Compensate: 61 − 30 = 31. Restore one to get 32.","Count up: 29 to 30 is 1, then 30 to 60 is 30, then 60 to 61 is 1."]],
  model:"Both approaches give 32. Compensating keeps the subtraction but uses a convenient benchmark. Counting up gives the distance between 29 and 61. Choose a strategy that fits the numbers.",
  error:"A child changes 43 − 19 to 43 − 20 and then removes another one. Show both subtractions as leftward jumps. The jump for 20 lands one too far left. The correction must move one right.",
  apply:"Use two different strategies for 47 + 38. Explain how each preserves the original total.",
  answer:"Compute 47 + 40 − 2 = 85 by compensation. Or take three from 38 to make 50 and add 35, also 85. In the second method the total of the addends is unchanged because the same three moved between them.",
  activity:["Check the Adjustment",["Add 19","Add 20 first","Remove 1","The estimated addend was one too large."],["Subtract 19","Subtract 20 first","Restore 1","The intermediate amount is one too small."],["Make the next ten","38 + 7 becomes 38 + 2 + 5","45","Split the original addend rather than adding beyond it."]],
  source:math5025Resource("line","Model adding 19 and subtracting 19 on separate number lines.")
},[
  [(a,b)=>math5025Mental("bridge",a,b),[[7,6],[28,7],[46,9],[57,8]]],
  [(a,b)=>math5025Mental("compensation",a,b),[[46,19],[57,29],[38,49],[22,39]]],
  [(a,b)=>math5025Mental("subtract",a,b),[[46,19],[53,29],[71,39],[62,49]]],
  [a=>math5025Mental("double",a),[[8],[12],[17],[24]]],
  [(a,b)=>math5025Mental("distance",a,b),[[64,58],[53,47],[72,68],[81,76]]]
]);

function math5025AddCase(mode,a,b,c) {
  if (mode==="change") return praxis5025Choice(
    "A shelf held "+a+" books. After returns, it held "+(a+b)+". Which equation finds how many were returned?", a+" + □ = "+(a+b),
    "The starting amount plus the unknown change equals the result. Subtract "+a+" from "+(a+b)+" to find the change, "+b+".",
    [[(a+b)+" + □ = "+a,"The final, larger amount is given. It is not the starting part."],[a+" + "+(a+b)+" = □","This adds the starting total and final total, even though those sets overlap."],[a+" − □ = "+(a+b),"This represents a decrease. The amount increased."]]);
  if (mode==="start") return praxis5025Choice(
    "After taking "+b+" markers from a box, "+a+" remain. How many were in the box before taking any?",a+b,
    "The start is the whole. The "+b+" removed and "+a+" left make that whole.",
    [[Math.abs(a-b),"This subtracts the known parts from one another rather than combining them."],[a,"This counts only the remaining markers."],[2*a+b,"This includes the remaining group twice."]]);
  if (mode==="compare") return praxis5025Choice(
    "One team made "+a+" cards. The other made "+(a+b)+". How many more cards did the second team make?",b,
    "Match "+a+" cards from each team. The second team has "+b+" unmatched cards.",
    [[a+b,"This counts the larger group instead of finding its extra cards."],[2*a+b,"Combining both groups gives a total, not the difference."],[a+b-1,"Removing one from the bigger group does not remove the whole matched part."]]);
  if (mode==="regroup") return praxis5025Choice(
    "Which trade helps solve "+a+" − "+b+" with base-ten blocks?", "Trade one ten for ten ones",
    "The ones in "+a+" are fewer than the ones to remove. Exchanging one ten gives enough ones while preserving "+a+".",
    [["Trade one one for ten tens","That exchange changes the total. A ten and ten ones have equal value."],["Remove one ten and leave the ones the same","Removing a ten reduces the starting quantity instead of renaming it."],["Switch the ones digits in the two numbers","Switching digits changes both numbers and does not model the story."]]);
  return praxis5025Choice("A child uses "+a+" − "+b+" = "+c+". Which equation verifies that the difference is correct?",c+" + "+b+" = "+a,
    "Addition reverses subtraction. The amount left and the amount removed must recombine to give the start.",
    [[a+" + "+b+" = "+c,"Adding to the starting amount cannot verify the smaller remainder."],[c+" − "+b+" = "+a,"This removes the same amount again instead of restoring it."],[a+" − "+c+" = "+(b+1),"Subtracting the remainder should give exactly the original amount removed."]]);
}

study5025Math("addition-subtraction",{
  goal:"Model join, separate, part–part–whole, and comparison problems. Find the unknown in whichever position the story gives.",
  teaching:`Identify the Quantities Before Choosing an Operation|A joining story has a start, a change, and a result. A separating story also has those three quantities, but the change removes something. Some stories compare two amounts or show two parts of a whole. Name each known amount and the unknown before writing an equation.
Use a Model That Matches the Story|Snap cubes can show a stack growing or shrinking. Two bars aligned at one end show comparison by making the extra portion visible. Draw two parts with an outline around both to show part–part–whole. Put the unknown marker on the space you are trying to determine.
Regroup by Trading Equal Units|To solve 42 − 16, show four tens and two ones. Trade one ten for ten ones. Remove six ones from twelve and one ten from three. The result is two tens and six ones. Check with 26 + 16 = 42.
Recognize Why Keywords Fail|In ‘Rita has 5 more cards than Cam, and Rita has 12,’ the word more relates two amounts. Cam has 7. In ‘Rita has 5 more cards than Cam, and Cam has 12,’ Rita has 17. The relationship stays the same but the unknown changes.`,
  example:["Two Missing Starts",["A box gives away 7 books and 12 remain.","A different box receives 7 books and now holds 12."]],
  model:"In the first case, rebuild the start by combining 12 and 7 to get 19. In the second, remove the seven newly added books from 12 to find five. A model helps track what happened and which time is unknown.",
  error:"A child adds whenever a problem contains more. Align two bars to the left. Put a bracket only on the unpaired extra portion and ask which bar or portion the question asks for.",
  apply:"Jana has 18 tickets. She has six more than Remy. Draw two bars and find Remy’s number. Verify using the reverse operation.",
  answer:"Remy has 12 tickets. The shorter bar and a segment of six make Jana’s 18. Verify that 12 + 6 = 18.",
  activity:["Locate the Unknown",["Join, change unknown","11 + □ = 16","Missing change is 5","Find the gap from the start to the total."],["Separate, start unknown","□ − 7 = 12","Start is 19","Rejoin the removed group with the remainder."],["Compare two amounts","18 and 12 with starts aligned","Extra amount is 6","Only the unpaired section represents the difference."]],
  image:["nes-114-numeracy-tools.jpg","Connectable cubes and regrouping blocks","Use matched towers for comparison and equal-value trades to model regrouping."],
  source:math5025Resource("line","Model a missing change as the interval between the start and result.")
},[
  [(a,b)=>math5025AddCase("change",a,b),[[13,7],[19,6],[24,8],[31,9]]],
  [(a,b)=>math5025AddCase("start",a,b),[[12,7],[15,9],[26,18],[34,12]]],
  [(a,b)=>math5025AddCase("compare",a,b),[[14,9],[27,6],[19,15],[31,8]]],
  [(a,b)=>math5025AddCase("regroup",a,b),[[42,16],[61,29],[53,17],[76,28]]],
  [(a,b,c)=>math5025AddCase("verify",a,b,c),[[32,15,17],[63,25,38],[69,16,53],[74,45,29]]]
]);

function math5025Groups(mode,a,b,r=0) {
  const total=a*b+r;
  if (mode==="share") return praxis5025Choice("Share "+total+" beads equally among "+a+" children. How many does each child get?",b,
    "The number of groups is known. Distribute until each of the "+a+" children has "+b+" beads.",
    [[a,"That is how many groups are receiving beads, rather than the size of each group."],[total-a,"One round of giving one bead to each child would leave this many unshared."],[total,"The total must be split among the children."]]);
  if (mode==="measure") return praxis5025Choice("Put "+total+" tiles into stacks of "+b+". How many stacks are made?",a,
    "The group size is known. Count how many "+b+"-tile stacks fit into "+total+".",
    [[b,"This is the size of each stack."],[total-b,"This is how many tiles remain after just one stack."],[total,"This treats each tile as a whole stack."]]);
  if (mode==="array") return praxis5025Choice("An array has "+a+" rows of "+b+" counters. Which description matches the total?",a+" groups of "+b+", for "+total,
    "Multiply the number of rows by the count in each row to account for every counter.",
    [[a+" plus "+b+", for "+(a+b),"Adding the dimensions does not count all the counters inside the array."],[b+" more than "+a+", for "+(a+b),"Rows and items per row describe equal groups, not an additive comparison."],[a+" groups of "+(b+1)+", for "+(a*(b+1)),"Each row contains "+b+" counters, not one more."]]);
  const noun=mode==="up"?"carts":"full trays";
  return praxis5025Choice(total+" objects must "+(mode==="up"?"all travel in carts holding at most "+b+" each":"be put in trays of exactly "+b)+". How many "+noun+" "+(mode==="up"?"are needed":"can be filled")+"?",
    mode==="up"?a+1:a,
    total+" = "+a+" × "+b+" + "+r+". "+(mode==="up"?"The remaining objects need a partial cart.":"Only groups completely filled to "+b+" count."),
    [[mode==="up"?a:a+1,mode==="up"?"The remaining "+r+" would be left behind.":"The remaining "+r+" do not fill an additional tray."],[a+2,"A remainder smaller than one group can require at most one additional container."],[total,"That counts objects instead of groups or containers."]]);
}
study5025Math("multiplication-division",{
  goal:"Model equal groups and arrays, distinguish the meanings of division, and interpret what a remainder means in context.",
  teaching:`Identify Equal Groups|In four rows of six, four is the count of rows and six is the count in a row. The product, 24, counts all objects. Rotate the array and see six rows of four. The arrangement changes while the total remains.
Interpret Division as Sharing or Measuring|Sharing 24 into four equal groups asks how many per group. Packing 24 at six per group asks how many groups. Draw the known feature first and keep the answer’s unit visible.
Use Multiplication to Verify Division|For 25 ÷ 6, four groups use 24 and leave 1. Check with 6 × 4 + 1 = 25. A remainder in whole-number division is smaller than the divisor.
Decide What the Remainder Means|With 25 children and six seats in each car, five cars are needed. With 25 tiles and six tiles required for one full pack, only four full packs can be made. If sharing a divisible object such as ribbon, the remainder can sometimes be divided further.`,
  example:["One Division, Two Explanations",["There are 29 water bottles and bins that hold six each.","Question A: How many completely filled bins? Question B: How many bins carry every bottle?"]],
  model:"Four bins hold 24 and five bottles remain. Answer four completely filled bins for A and five bins for B. The same calculation produces different answers because the questions count different things.",
  error:"A child always rounds the answer with a remainder up. Count only full trays in one task, then repeat with a requirement to carry every item. Label the leftover items and explain whether they must change the answer.",
  apply:"Arrange 28 tiles in rows of four. Write the multiplication equation and two related division equations with units.",
  answer:"Seven rows of four tiles make 28. 28 ÷ 4 gives seven rows. 28 ÷ 7 gives four tiles per row.",
  activity:["Compare Equal-Group Models",["Build 4 rows of 6","4 × 6 = 24","Total of 24","Rows and items in each row work together to determine total."],["Share 24 into 4 groups","Four equal groups","Six in each","Here the count of groups is known."],["Load 25 into groups of 6","Four groups and one leftover","Five containers if every item must travel","The purpose tells how to handle the remainder."]],
  source:math5025Resource("frames","Make a rectangular frame and use it to explain the two related division facts.")
},[
  [(a,b)=>math5025Groups("array",a,b),[[4,6],[3,8],[5,7],[6,9]]],
  [(a,b)=>math5025Groups("share",a,b),[[4,7],[6,5],[3,9],[5,8]]],
  [(a,b)=>math5025Groups("measure",a,b),[[3,7],[8,4],[4,6],[7,5]]],
  [(a,b,r)=>math5025Groups("up",a,b,r),[[3,7,1],[4,6,5],[5,4,1],[7,6,2]]],
  [(a,b,r)=>math5025Groups("full",a,b,r),[[4,7,3],[5,8,4],[6,5,2],[8,7,5]]]
]);

function math5025Steps(mode,a,b,c) {
  const total=a*b;
  if (mode==="remainder") return praxis5025Choice(
    a+" boxes each have "+b+" markers. After "+c+" markers are used, how many are left?",total-c,
    "Find the number in equal groups first, "+a+" × "+b+" = "+total+". Then subtract "+c+".",
    [[total,"This omits the second step."],[total+c,"The last step should remove used markers."],[total-a,"The number of boxes is not how many markers were used."]]);
  if (mode==="sharing") return praxis5025Choice(
    a+" groups each collect "+b+" cards and donate "+c+" cards total. The remaining cards are shared back equally across the "+a+" groups. How many does each group get?",(total-c)/a,
    "Multiply to find "+total+", subtract "+c+", and divide "+(total-c)+" by "+a+".",
    [[b,"This skips the donation."],[(total+c)/a,"This adds the donation instead of removing it."],[total-c,"This is the new total before sharing."]]);
  if (mode==="check") return praxis5025Choice("A student estimates "+a+" × "+b+" as "+c+". Which benchmark most clearly checks the estimate?",
    "Use "+(Math.round(a/10)*10)+" × "+b+" as a nearby product",
    "Round the factor "+a+" to a neighboring ten, preserve the other factor, then compare the products in size.",
    [["Add the two factors instead","The sum is not a useful substitute for the repeated groups in the product."],["Divide the factors before checking","Division does not preserve the scale of the multiplication."],["Round both factors to the nearest hundred","Rounding these small factors to hundreds would discard most or all of their value."]]);
  if (mode==="cost") return praxis5025Choice(
    "A class buys "+a+" packs of "+b+" labels and needs "+c+" labels. How many more labels are needed?",c-total,
    a+" × "+b+" = "+total+" labels are available. "+c+" − "+total+" gives the shortage.",
    [[total,"This gives the number available instead of the shortage."],[c+total,"This adds the inventory to the requirement."],[c-b,"This subtracts a single pack rather than using all the purchased packs."]]);
  return praxis5025Choice("A runner who starts with "+a+" laps adds "+b+" before lunch and "+c+" after lunch. Which model tracks the entire change?",
    a+" + ("+b+" + "+c+")","Combine the two added amounts and add their total to the start.",
    [[a+" + "+b+" − "+c,"The last "+c+" laps were added, not removed."],[a+" × "+(b+c),"The problem adds changes to a starting count. It does not make equal groups."],["("+a+" − "+b+") + "+c,"The first change also adds to the start."]]);
}
study5025Math("multistep-whole-number-problems",{
  goal:"Translate a story into an ordered set of operations, identify the units at each step, and check whether a result is plausible.",
  teaching:`Mark the Question and the Intermediate Values|Some problems ask for a quantity that depends on an amount you must find first. Label each number with its unit and ask what it measures. ‘Four packs of seven labels’ contains packs, labels per pack, and an unknown total of labels.
Build a Representation|Sketch equal groups, a bar model, or arrows showing the changes. Write what each equation finds. In a story where a collection grows and then shrinks, keep the start, combined total, and final amount distinct.
Use Estimation Before and After|Estimate numbers close to the originals. If 19 boxes hold six each, 20 × 6 = 120 is an upper benchmark for the product. If ten are then removed, a final result near 110 makes sense. The estimate checks scale and direction without replacing the exact work.
Check by Reversing Steps|When final stock equals purchase total minus used stock, add the used stock back to verify the purchase total. Ask whether the answer has the units requested and whether a remainder, minimum, or maximum changes the interpretation.`,
  example:["Planning Materials",["Three cartons contain 24 chalk pieces each. The class uses 19. The remaining pieces are placed into bags of five."]],
  model:"Multiply to get 72 pieces. Subtract 19 to get 53. Divide by five to make 10 full bags with three pieces left. If every piece must be put in a bag, use 11. An estimate of 75 − 20 ≈ 55 supports a result near 10 or 11 bags.",
  error:"A child finds 72 and stops. Underline what is requested and label 72 as starting inventory. Draw arrows for used pieces and bagging. Have the child state which quantities are known after each arrow.",
  apply:"Six packs have eight paper cups each. Twelve are used. The rest go equally to four tables. How many per table? Give a reverse check.",
  answer:"Six times eight is 48. Subtract twelve to get 36, then divide by four to get nine cups per table. Nine times four plus twelve returns to 48.",
  activity:["Trace the Units",["Buy packs","3 cartons × 24 pieces per carton","72 pieces","Multiplication converts the group quantities into pieces."],["Use chalk","72 pieces − 19 pieces","53 pieces","Subtract the number used from the running total."],["Pack the leftovers","53 pieces ÷ 5 pieces per bag","10 full bags and 3 pieces","The final question determines whether a partial bag counts."]],
  source:math5025Resource("line","At each step, label the number line with what one unit represents.")
},[
  [(a,b,c)=>math5025Steps("remainder",a,b,c),[[5,9,16],[6,7,19],[8,8,27],[9,7,31]]],
  [(a,b,c)=>math5025Steps("sharing",a,b,c),[[4,9,8],[3,8,9],[5,7,10],[6,8,18]]],
  [(a,b,c)=>math5025Steps("check",a,b,c),[[18,6,520],[29,7,63],[42,8,3],[37,4,680]]],
  [(a,b,c)=>math5025Steps("cost",a,b,c),[[4,7,36],[5,8,56],[6,9,65],[7,6,53]]],
  [(a,b,c)=>math5025Steps("join",a,b,c),[[5,8,4],[7,3,9],[9,5,6],[11,8,3]]]
]);

function math5025Fraction(mode,a,b,c,d) {
  if (mode==="division") return praxis5025Choice(
    a+" identical flatbreads are shared equally by "+b+" people. What amount does each get?",a+"/"+b+" of one flatbread",
    "Split each flatbread into "+b+" equal shares. Each person receives one share from each of the "+a+" flatbreads.",
    [[b+"/"+a+" of one flatbread","This reverses how many items are shared and the number receiving them."],["1/"+(a*b)+" of one flatbread","This treats the total number of pieces as parts of a single original flatbread."],["1/"+b+" of one flatbread","This counts a person’s share of just one of the flatbreads."]]);
  if(mode==="ratio") return praxis5025Choice(
    "A tray has "+a+" round counters and "+b+" square counters. What ratio compares round counters to all counters?",a+":"+(a+b),
    "The first number counts round counters. The second counts the entire collection.",
    [[a+":"+b,"This compares round to square, which is part to part."],[(a+b)+":"+a,"This reverses the specified order."],[b+":"+(a+b),"This compares square to total rather than round to total."]]);
  if (mode==="percent") {
    const conversion=a/b;
    return praxis5025Choice(a+"/"+b+" of the slots are filled. What percent is filled?",100*conversion+"%",
      "Multiply "+a+"/"+b+" by 100 to express the same part per hundred.",
      [[conversion+"%","This uses the decimal as the number of hundredths without multiplying it by 100."],[10*conversion+"%","This gives a number one tenth as large as the correct percentage."],[(100*(b-a)/b)+"%","This is the percentage of slots still empty."]]);
  }
  if (mode==="decimal") return praxis5025Choice(
    "Which decimal equals "+a+"/100?",(a/100).toFixed(2),
    "The hundredths position is two places after the decimal point. "+a+" hundredths is "+(a/100).toFixed(2)+".",
    [[(a/10).toFixed(1),"This reads the count as tenths instead of hundredths."],[(a/1000).toFixed(3),"This places the count in thousandths."],[String(a),"This places all of the quantity in whole units."]]);
  if (mode==="unit") return praxis5025Choice(
    "A strip has "+b+" equal spaces. "+a+" are colored. Which unit fraction names one space?", "1/"+b,
    "One space is one of the "+b+" equally sized parts of the whole strip.",
    [[a+"/"+b,"This counts all the colored parts rather than one part."],["1/"+a,"The denominator counts parts in the whole, not only colored ones."],["1/"+(b-a),"The uncolored parts do not define the denominator."]]);
  if (mode==="iterate") return praxis5025Choice(
    "On a number line split into "+b+" equal intervals per unit, what number is "+a+" intervals to the right of 0?",a+"/"+b,
    "Each interval is 1/"+b+" of a unit. Count the intervals rather than the tick marks.",
    [[(a+1)+"/"+b,"Counting the 0 mark as a first interval adds one too many."],[(a-1)+"/"+b,"This stops one interval before the requested point."],[b+"/"+a,"The denominator names the size of the repeated interval."]]);
  if (mode==="mixed") return praxis5025Choice(
    "Regroup "+a+"/"+b+" as a mixed number.",Math.floor(a/b)+" "+(a%b)+"/"+b,
    b+" copies of 1/"+b+" form one whole. Count the complete groups and then include the remaining "+(a%b)+" parts.",
    [[Math.floor(a/b)+" "+(a%b)+"/"+a,"The size of each leftover part stays 1/"+b+"."],[(Math.floor(a/b)+1)+" "+(a%b)+"/"+b,"There are not enough parts for that many whole groups."],[Math.floor(a/b)+" "+(b-a%b)+"/"+b,"This gives the extra parts needed to reach the next whole rather than the leftover parts."]]);
  if (mode==="equivalent") return praxis5025Choice(
    "Each "+a+"/"+b+" strip part is divided into "+c+" equal smaller parts. Which fraction names the same shaded length?",(a*c)+"/"+(b*c),
    "Refining each part multiplies the count of shaded parts and the total count by "+c+" without changing the length.",
    [[(a*c)+"/"+b,"This changes the shaded count without changing the size of parts in the denominator."],[a+"/"+(b*c),"This counts too few of the new smaller parts."],[(a+c)+"/"+(b+c),"Adding the same number to both parts of a fraction does not preserve its value."]]);
  if (mode==="compare") return praxis5025Choice(
    "Which is the greater fraction when the wholes have equal size: "+a+"/"+b+" or "+a+"/"+c+"?",a+"/"+Math.min(b,c),
    "For the same number of parts, the parts from the fewer-way partition are larger.",
    [[a+"/"+Math.max(b,c),"A larger denominator means smaller equal parts for equal wholes."],["The fractions are equal","A shared numerator alone does not make the counted part sizes equal."],["The wholes must be larger to decide","The equal size of the wholes is already sufficient for comparison."]]);
  if (mode==="benchmark") {
    const relation=2*a>b?"greater than":"less than";
    return praxis5025Choice("How does "+a+"/"+b+" compare with 1/2?",relation+" 1/2",
      "A half would be "+(b/2)+"/"+b+". Compare "+a+" parts of that size with "+(b/2)+".",
      [[(2*a>b?"less than":"greater than")+" 1/2","This reverses the comparison with half the number of equal parts."],["equal to 1/2","The number of selected parts differs from half of the denominator."],["greater than 1 whole","The number of selected parts is smaller than the whole number of parts."]]);
  }
  return praxis5025Choice(
    "One shape has 3 shaded sections and 2 unshaded sections of different areas. What would make 3/5 an accurate fraction model?",
    "Divide the whole into five equal-area parts and shade three",
    "The denominator counts equal parts of a specified whole. Counting five unequal areas does not establish fifths.",
    [["Color the existing sections with matching colors","Color does not make the areas equal."],["Arrange the sections in a different order","Reordering the same sections does not change their sizes."],["Write the numerator beside each shaded part","Labels do not fix unequal shares of the whole."]]);
}

study5025Math("fraction-meanings",{
  goal:"Interpret fractions as equal shares and division. Distinguish ratios from part-whole fractions and connect fractions, decimals, and percents.",
  teaching:`Read a Fraction as Division|The fraction a/b means a divided by b, with b nonzero. Sharing three identical sandwiches equally among four people gives each person three quarters of one sandwich. Divide each sandwich into four equal pieces and give each person one from each sandwich.
Name Both Quantities in a Ratio|A ratio compares two quantities in a named order. Three red and two blue tiles give a red-to-blue ratio of 3:2 and a red-to-total ratio of 3:5. The part of all tiles that is red is 3/5. Reverse either ratio and it describes a different relationship.
Use Decimal Place Units|In 0.35, three tenths plus five hundredths make 35 hundredths. Read the number as 35/100 and represent it with 35 cells on a hundred-grid. A trailing zero in 0.350 adds no additional amount.
Read Percent as Per Hundred|Thirty-five percent means 35 per hundred. To compare 3/4 and 70%, rename 3/4 as 75/100. The same whole is necessary when comparing actual quantities rather than just relative shares.`,
  example:["Share Three Bread Rounds Among Four",["Cut each round into fourths. Give each person one piece from every round."]],
  model:"Each person gets 3/4 of a round. Each share is also 0.75 of a round and 75% of a round. On a 100-cell grid, color 75 cells to show the same amount. The four shares use all three rounds.",
  error:"A child calls 3:2 the fraction of the set that is red. Place the three red and two blue tiles into a single five-cell frame. The ratio uses two names chosen by the question. A fraction of all five uses five as its denominator.",
  apply:"A bag has six green cubes and four orange cubes. State green-to-orange, green-to-total, and the green fraction, decimal, and percent.",
  answer:"Green-to-orange is 6:4, equivalent to 3:2. Green-to-total is 6:10. The green part is 6/10 = 0.6 = 60%.",
  activity:["Read the Same Collection Different Ways",["Part to part","6 green and 4 orange","6:4","Both parts are named separately."],["Part to whole","6 green of 10 cubes","6/10","The whole includes green and orange."],["Per hundred","60 of 100 equal cells","0.60 = 60%","The ratio to the whole remains the same."]],
  source:math5025Resource("fractions","Show three quarters and compare it to three of four whole circles shared equally.")
},[
  [(a,b)=>math5025Fraction("division",a,b),[[3,4],[5,6],[2,3],[7,8]]],
  [(a,b)=>math5025Fraction("ratio",a,b),[[3,5],[7,2],[8,3],[6,5]]],
  [(a,b)=>math5025Fraction("percent",a,b),[[3,4],[2,5],[1,5],[7,10]]],
  [a=>math5025Fraction("decimal",a),[[37],[56],[9],[62]]],
  [(a,b)=>math5025Fraction("ratio",a,b),[[4,7],[5,8],[2,6],[9,4]]]
]);

study5025Math("fraction-models",{
  goal:"Identify the whole and equal parts, build a fraction by iterating its unit fraction, and connect strips, sets, and number lines.",
  teaching:`Establish the Whole|A fraction refers to a whole, such as one strip, one collection, or the interval from 0 to 1. In an area model, parts must have equal areas. In a set model, the groups must contain equal numbers of items.
Build a Fraction From Unit Fractions|Divide the whole into b equal parts. One part is 1/b. A fraction a/b uses a copies of that unit fraction. This works for values smaller than, equal to, or greater than one.
Locate a Fraction on a Number Line|Mark 0 and 1 first. Partition the distance into b equal intervals and count a jumps from 0. For 5/4, continue one fourth beyond 1. The number under a point counts distance from 0, not the number of marks on the line.
Use the Same Unit to Join and Separate|With fractions of a common whole and equal denominators, add or subtract the counts of equal unit parts. Two fifths plus one fifth is three fifths. The number of equal parts per whole is still five.`,
  example:["Build Seven Fourths",["Mark 0, 1, and 2. Divide each unit into four equal intervals. Take seven jumps from 0."]],
  model:"Four jumps reach one whole. The next three jumps reach one and three fourths. Seven fourths and 1 3/4 refer to the same point. Lay two equal whole fraction strips above the line and match each jump to one fourth.",
  error:"A learner marks 3/4 at the second interval because the 0 tick is counted as the first mark. Trace each jump with a finger and count landings after a full fourth has been traveled.",
  apply:"A collection of 12 cubes makes one whole. Build 2/3 of that set using equal groups and connect the result with 2/3 on a number line.",
  answer:"The whole is 12 cubes. Each third is a group of four, so two thirds is eight cubes. On the line, divide 0 to 1 into three equal intervals and count two jumps.",
  activity:["Change the Representation, Keep the Amount",["Fraction strip","One strip split into 4 equal regions","Three regions show 3/4","The whole is exactly one strip."],["Number line","Four equal intervals between 0 and 1","Third landing is 3/4","Count jumps from zero, not the marks."],["Collection","12 cubes in 4 groups of 3","9 cubes show 3/4","Three of four equally sized groups are selected."]],
  image:["nes-114-fractions-tools.jpg","Fraction strips and pieces of a partitioned circle","Line up equal wholes and use their pieces to count repeated unit fractions."],
  source:math5025Resource("fractions","Build 3/4 in a strip and a circle, keeping the whole visible.")
},[
  [(a,b)=>math5025Fraction("unit",a,b),[[3,7],[4,9],[2,5],[2,7]]],
  [(a,b)=>math5025Fraction("iterate",a,b),[[3,5],[7,5],[9,6],[5,7]]],
  [(a,b)=>math5025Fraction("mixed",a,b),[[7,4],[11,5],[17,6],[13,4]]],
  [(a,b)=>math5025Fraction("unit",a,b),[[2,6],[3,8],[4,7],[4,9]]],
  [(a,b)=>praxis5025Choice("Two strips of the same length are marked in "+b+" equal parts. One shows "+a+"/"+b+" and the other 1/"+b+". What is their sum?",(a+1)+"/"+b,
    "Combine the counts of parts. The part size remains 1/"+b+".",[[a+"/"+b,"This omits the extra unit fraction."],[(a+1)+"/"+(2*b),"Changing the denominator changes the size of the parts."],[(a-1)+"/"+b,"This subtracts a unit fraction instead of adding."]]),[[3,8],[4,7],[2,6],[6,5]]]
]);

study5025Math("compare-fractions",{
  goal:"Generate equivalent fractions, compare using shared units or benchmarks, and distinguish the size of a fraction from the size of the whole.",
  teaching:`Compare Like Units|For equal wholes, two eighths and five eighths count parts of the same size. Compare the numerators. When the numerator is the same, such as three eighths and three fourths, fourths are larger parts, so three fourths is greater.
Refine a Partition to Make Equivalence|Start with one half colored. Split each half into two equal smaller parts. The colored region is now two fourths. Amount does not change when each old part is renamed as two new parts. Multiply numerator and denominator by the same positive integer.
Use a Benchmark or Common Denominator|Compare 3/8 and 5/8 to one half, which is 4/8. When neither shares a simple benchmark, rename using equal-sized parts. For 2/3 and 3/4, compare 8/12 with 9/12.
Check the Units of the Wholes|Half of a 20-centimeter strip is ten centimeters. Half of a 12-centimeter strip is six. The relative shares are equal, but the measured lengths differ. Align equal whole strips to compare fraction amounts directly.`,
  example:["A Common Boundary",["Strip A: 2/3 of an equal whole marked.","Strip B: 3/4 of the same-length whole marked. Refine both into twelfths."]],
  model:"Each third becomes four twelfths; each fourth becomes three twelfths. Strip A covers eight twelfths and Strip B nine twelfths. B extends one twelfth beyond A.",
  error:"A learner says three eighths is larger than three fourths because eight is larger than four. Start with equal strips and cut each into the required number of parts. Compare three pieces of each and describe the different sizes of one piece.",
  apply:"Compare 4/6 and 3/5 by renaming them in thirtieths. Would two different whole lengths let you infer which shaded length is longer from the fractions alone?",
  answer:"4/6 = 20/30 and 3/5 = 18/30, so 4/6 is greater as a number. Actual shaded lengths also depend on the size of each whole.",
  activity:["Test the Comparison",["Refine 1/2","Split both halves into three pieces","3/6","Three of six pieces cover the same length as one of two."],["Compare near one half","3/8 vs. 5/8, benchmark at 4/8","3/8 < 1/2 < 5/8","Same-sized parts make the benchmark visible."],["Change the whole","Half of 20 cm, half of 12 cm","10 cm versus 6 cm","The relative amount is equal. The measured lengths differ."]],
  image:["nes-114-fractions-tools.jpg","Bars and circle sectors for comparing equal shares","Align the full-length bars before comparing the amount shaded."],
  source:math5025Resource("fractions","Superimpose equivalent strips and name the number of refinement pieces per original unit.")
},[
  [(a,b,c)=>math5025Fraction("equivalent",a,b,c),[[2,5,3],[3,4,2],[1,3,4],[4,7,2]]],
  [(a,b,c)=>math5025Fraction("compare",a,b,c),[[3,5,8],[2,3,7],[4,5,9],[5,6,11]]],
  [(a,b)=>math5025Fraction("benchmark",a,b),[[3,8],[7,12],[5,16],[9,14]]],
  [(a,b)=>praxis5025Choice("One student colors half of a "+a+" cm strip. Another colors half of a "+b+" cm strip. Which conclusion follows?",
    "Equal fractions, but the "+a+" cm strip has a longer shaded part",
    "A half is the same share, but half of "+a+" cm is "+a/2+" cm, greater than "+b/2+" cm.",
    [["Both shaded lengths have the same measure","The whole lengths differ."],["The "+b+" cm strip has a longer shaded part","Taking the same fraction preserves the order of the positive whole lengths."],["The shaded fractions are different","Each part was specified as exactly one half."]]),[[16,12],[18,14],[20,10],[26,18]]],
  [(a,b)=>praxis5025Choice("Which is larger: "+a+"/"+b+" or "+(a+1)+"/"+b+"?",(a+1)+"/"+b,
    "Both count equal-size units of 1/"+b+". "+(a+1)+" of those units is one more than "+a+".",
    [[a+"/"+b,"This choice counts one fewer unit."],["They are equal","The numerators count different numbers of equal-size parts."],["The smaller denominator decides","Here the denominators are equal. Compare how many parts are included."]]),[[3,8],[5,12],[7,10],[4,9]]]
]);

function math5025Pattern(mode,a,b) {
  if (mode==="repeat") {
    const pattern=[a,b,b,a,b,b,a];
    return praxis5025Choice("The pattern is "+pattern.join(", ")+", … . What is the shortest repeating unit?",
      [a,b,b].join(", "),"Look for the smallest block that repeats without shifting. The next block begins at positions 4 and 7.",
      [[a+", "+b,"This omits the second "+b+" in each block."],[b+", "+b+", "+a,"That block starts at the second position and does not reproduce the sequence from its start."],[pattern.slice(0,6).join(", "),"This reproduces the pattern, but it contains two copies of a shorter repeat."]]);
  }
  if (mode==="grow") return praxis5025Choice("Stages contain "+[a,a+b,a+2*b,a+3*b].join(", ")+" blocks. If the same constant increase continues, how many blocks are in Stage 6?",a+5*b,
    "Stage 1 starts at "+a+". Getting to Stage 6 takes five increases of "+b+".",
    [[a+6*b,"This takes one increase too many by counting Stage 1 as a jump."],[a+4*b,"This reaches Stage 5, not Stage 6."],[6*b,"This assumes the size of Stage 1 equals the increase."]]);
  if (mode==="position") return praxis5025Choice("A design adds "+b+" tiles each stage. Stage 1 has "+a+" tiles. Which expression gives the number in Stage n?",
    a+" + "+b+" × (n − 1)","Start with the first stage and count n − 1 increases.",
    [[a+" + "+b+" × n","That rule predicts an extra increase at every stage."],[a+" × n + "+b,"This switches the role of the starting value and the repeated increase."],[b+" × n","This ignores the initial offset for this design."]]);
  if (mode==="input") return praxis5025Choice(
    "An input–output machine multiplies by "+a+" and then adds "+b+". Which output belongs to input 5?",5*a+b,
    "Follow the steps in the stated order. Multiply five by "+a+" before adding "+b+".",
    [[(5+b)*a,"This puts the addition inside the multiplication."],[5*a-b,"This subtracts rather than adds the constant."],[5+a+b,"This replaces the multiplication with addition."]]);
  const order=[a,b,a,b];
  return praxis5025Choice("Design A repeats "+order.join(", ")+", … . Design B starts with 2 tiles and adds a tile at each new stage. How do the rules differ?",
    "A cycles through a fixed unit. B uses a constant increase.",
    "The symbols in A return to an earlier phase. The number of tiles in B continues to grow.",
    [["A grows by a constant amount. B cycles through a fixed unit.","This reverses the roles. Design A has repeated symbols and B has increasing size."],["Both repeat an identical group of two symbols.","Adding a tile at each stage changes the size and does not cycle through Design A’s repeat."],["Both use the same steady increase in quantity.","The sequence of repeated symbols does not give a steady growing count."]]);
}
study5025Math("pattern-rules",{
  goal:"Identify repeating and growing structures, extend patterns under a stated rule, and explain how the term position determines an amount.",
  teaching:`Find the Shortest Repeating Unit|In red, blue, blue, red, blue, blue, the repeat is red-blue-blue. Bracket consecutive blocks. Read the same pattern with claps and taps to show that the relationship can survive a change of materials.
Distinguish a Growing Pattern|A growing pattern changes systematically from stage to stage. If stages have 4, 7, 10, and 13 blocks, the change is +3. Draw the first stage and distinguish what is added from what was already there.
Connect Position to Term Size|For constant growth, the amount at stage n is the first size plus the growth repeated n − 1 times. Verify the rule at stage 1 and at a later stage. A finite list can support more than one extension until a rule is stated.
Read Input–Output Rules in Order|Find what operation connects each input to its output. Test a proposed rule on every pair. The input can stand for a stage, but functions can also describe other relationships, such as three pencils per box plus two loose pencils.`,
  example:["A Tile Path Grows",["Stage 1 has 4 tiles. Each next stage adds a column of three. The first four counts are 4, 7, 10, and 13."]],
  model:"The number of added columns is one less than the stage number. Stage 6 has 4 + 5 × 3 = 19 tiles. Sketch the initial four in one color and the added columns in another to explain the rule.",
  error:"A child divides the sequence into red-blue units and treats each extra blue as an error. Put the physical pattern in a long row and slide repeated frames of three over it. Rewrite the pattern with one clap followed by two taps.",
  apply:"A stage begins with six cubes and grows by four cubes in each new stage. Give the first four terms and a rule for Stage 10.",
  answer:"6, 10, 14, 18. Stage 10 is 6 + 9 × 4 = 42. There are nine new stages after the first.",
  activity:["Find the Rule",["Red, Blue, Blue","Red-blue-blue | red-blue-blue","Repeat a fixed unit","The same three positions recur."],["Four, Seven, Ten","Add 3 at every new stage","Continue 13, 16, 19","A constant difference describes the change."],["Multiply by 3, Then Add 2","4 becomes 14","Rule 3n + 2","Do the multiplication before adding the two loose items."]],
  source:math5025Resource("chart","Highlight every third number, then shift the starting position and compare the resulting pattern.")
},[
  [(a,b)=>math5025Pattern("repeat",a,b),[["red","blue"],["triangle","square"],["clap","tap"],["long","short"]]],
  [(a,b)=>math5025Pattern("grow",a,b),[[4,3],[6,4],[5,2],[7,4]]],
  [(a,b)=>math5025Pattern("position",a,b),[[6,2],[4,3],[7,5],[8,3]]],
  [(a,b)=>math5025Pattern("input",a,b),[[3,2],[4,1],[2,4],[5,3]]],
  [(a,b)=>math5025Pattern("distinguish",a,b),[["red","yellow"],["circle","square"],["clap","stamp"],["high","low"]]]
]);

function math5025Property(mode,a,b,c) {
  const answer={
    commute:[a+" + "+b+" = "+b+" + "+a,"Commutative property","The addends change order and the sum stays the same."],
    associate:["("+a+" + "+b+") + "+c+" = "+a+" + ("+b+" + "+c+")","Associative property","The order of addends stays the same. The grouping changes."],
    distribute:[a+" × ("+b+" + "+c+") = "+a+" × "+b+" + "+a+" × "+c,"Distributive property","The same factor multiplies both parts of the sum."],
    identity:[a+" × 1 = "+a,"Multiplicative identity","Multiplying by one leaves the quantity unchanged."]
  }[mode];
  const notes={
    "Commutative property":"The commutative property changes the order of the operands.",
    "Associative property":"The associative property changes which pair is grouped first.",
    "Distributive property":"The distributive property applies a factor to each part inside a sum.",
    "Multiplicative identity":"The identity property uses 1 for multiplication and preserves the number."
  };
  if(answer) return praxis5025Choice("Which property is illustrated by "+answer[0]+"?",answer[1],answer[2],
    Object.entries(notes).filter(([key])=>key!==answer[1]));
  return praxis5025Choice("Evaluate "+a+" + "+b+" × "+c+".",a+b*c,
    "Multiply "+b+" × "+c+" before adding "+a+". Parentheses around the addition would change the order.",
    [[(a+b)*c,"This adds first as if the first two numbers were grouped."],[a+b+c,"This treats the multiplication sign as addition."],[a+b*c+1,"The product and addition give exactly "+(a+b*c)+"."]]);
}
study5025Math("operation-properties",{
  goal:"Use properties to rewrite operations, connect properties to arrays or tables, and evaluate expressions in the correct order.",
  teaching:`Change Order or Grouping|Addition and multiplication are commutative: reversing two inputs keeps the result. They are also associative: changing grouping across three inputs keeps the result. Subtraction and division fail these rules in general. Check with 8 − 3 versus 3 − 8.
Distribute a Factor Into Parts|Model 7 × 13 as a seven-row array with columns split into ten and three. Count each subarray and recombine 70 + 21 = 91. Every column is counted once.
Find Properties in a Table|In a multiplication table, entries at row a and column b match entries at row b and column a. The row for 1 reproduces the column labels. The row for 0 contains zero. Distinguish equality of two products from a rule that changes an expression’s interpretation.
Evaluate in Order|Group symbols first. Multiply or divide before adding or subtracting unless grouping changes the order. Operations of equal priority proceed from left to right. So 24 ÷ 4 × 2 = 6 × 2 = 12, while 24 ÷ (4 × 2) = 3.`,
  example:["An Array and an Expression",["Eight rows of 12 tiles can be split into eight rows of ten and eight rows of two."]],
  model:"Distribution gives 8 × (10 + 2) = 8 × 10 + 8 × 2 = 96. Write both partial rectangles before combining; multiplying one part alone would miss tiles in the other part.",
  error:"A student gets 20 for 2 + 3 × 4. Draw three groups of four and two loose items. The result is 14. Then draw (2 + 3) × 4 as five groups of four to see where 20 actually comes from.",
  apply:"Rewrite 9 × 14 using distribution. Then evaluate 18 − 3 × 4 and explain which operation comes first.",
  answer:"9 × 14 = 9 × 10 + 9 × 4 = 126. For 18 − 3 × 4, find 3 × 4 = 12 first. The difference is six.",
  activity:["See the Property in the Model",["Rotate an array","3 rows of 5 becomes 5 rows of 3","Commutative","Rotation reorders the factors and leaves the count unchanged."],["Split an array","6 rows of 12 splits into columns 10 and 2","Distributive","Both partial arrays have six rows."],["Compare parentheses","3 + 2 × 4 and (3 + 2) × 4","11 versus 20","Grouping changes the first operation."]],
  source:math5025Resource("frames","Split a 6-by-12 array into two subarrays and record both partial products.")
},[
  [(a,b)=>math5025Property("commute",a,b),[[7,12],[6,8],[4,13],[11,9]]],
  [(a,b,c)=>math5025Property("associate",a,b,c),[[3,4,7],[5,8,2],[6,4,15],[13,12,8]]],
  [(a,b,c)=>math5025Property("distribute",a,b,c),[[6,10,2],[7,5,1],[4,9,5],[8,10,4]]],
  [a=>math5025Property("identity",a),[[8],[14],[27],[35]]],
  [(a,b,c)=>math5025Property("order",a,b,c),[[3,4,6],[5,2,9],[8,3,4],[4,6,7]]]
]);

function math5025Unknown(mode,a,b) {
  if(mode==="balance") return praxis5025Choice(a+" + "+b+" = □ + "+(b+2)+". What value belongs in the box?",a-2,
    "The right side already has two more in its second addend. The first addend must have two fewer to keep the totals equal.",
    [[a+b,"The box is one part of the right expression, rather than its whole."],[a+2,"This gives the right side two extra in both terms."],[a,"Copying the opposite addend ignores the larger addend on the right."]]);
  if(mode==="missing-sub") return praxis5025Choice(a+" − □ = "+b+". What is the unknown?",a-b,
    "The removed part and the remaining "+b+" must total "+a+".",
    [[a+b,"The parts of the starting quantity cannot sum to more than the start."],[b,"The equal sign names the remainder, not the removed part."],[a-1,"Removing all but one would leave one."]]);
  if(mode==="missing-start") return praxis5025Choice("□ − "+b+" = "+a+". Which value makes the equation true?",a+b,
    "Restore the removed "+b+" to the given remainder.",
    [[a-b,"The start must exceed the remainder by "+b+"."],[a,"Starting with the remainder and subtracting would make it smaller."],[a+b+1,"Substitution would leave a value one too large."]]);
  if(mode==="factor") return praxis5025Choice("□ × "+b+" = "+(a*b)+". What is the missing factor?",a,
    "Divide the total by the size of each group. "+a+" × "+b+" gives "+(a*b)+".",
    [[b,"This is the known factor."],[a*b-b,"Subtracting one group gives a remaining quantity, not the number of groups."],[a*b+b,"This value is larger than the total being broken into groups."]]);
  return praxis5025Choice(a+" = □ + "+b+". Which statement explains how to find the box?",
    "Find the part that adds to "+b+" to make "+a,
    "The equal sign says both sides have the same value regardless of which side contains the expression.",
    [["Write "+a+" because it appears before the equal sign","This produces a greater amount on the right."],["Add "+a+" and "+b+" because the signs point to addition","The left already gives the total of the two parts."],["Put 0 in the blank because the answer is on the left","A right-hand expression can contain an unknown."]]);
}
study5025Math("unknowns-in-equations",{
  goal:"Treat the equal sign as same value, describe the role of a missing quantity, and use models or inverse operations to find and check it.",
  teaching:`Read Both Sides of the Equal Sign|An equation states that the values on both sides are equal. In 8 + 4 = 7 + 5, both sides represent 12. An expression can appear on either side, and an unknown can appear anywhere.
Identify the Unknown’s Role|In 13 − □ = 8, the removed part is missing. In □ − 5 = 8, the starting whole is missing. A part–whole bar can show where the unknown belongs before choosing a computation.
Use Equivalent Changes|In 9 + 6 = □ + 7, one right-hand addend is one larger than its counterpart, so the other must be one smaller. Build both sides of a balance with blocks and move a unit from one group to the other to preserve the total.
Check by Substitution|Put the solution back in the exact position of the box. Evaluate both sides independently. In □ × 4 = 28, try 7 and verify 7 × 4 = 28.`,
  example:["Does the Box Mean the Answer?",["9 + 6 = □ + 7"]],
  model:"The unknown is an addend. The left side is 15. Subtract 7 to find the missing part, eight. Check 8 + 7 = 15. On a balance with columns for each side, 15 tiles should remain on both sides.",
  error:"A child writes 15 in the box and ignores +7. Give two trays that represent the sides. Put 15 on the first and 7 on the second, then add until they match. Read the full equation aloud afterward.",
  apply:"Find the unknown in 24 − □ = 18 and in □ − 6 = 18. Explain why the blanks have different values.",
  answer:"The missing removed part is six in the first, since 24 − 6 = 18. The missing start is 24 in the second, since 18 + 6 = 24.",
  activity:["Locate and Check the Missing Value",["Missing start","□ − 6 = 18","24","Combine what was removed and what remains."],["Missing change","24 − □ = 18","6","Find the distance between the start and the result."],["Balance","9 + 6 = □ + 7","8","The right side needs 8 to match the left total of 15."]],
  source:math5025Resource("frames","Build both expressions in two frames and use equal totals to check your result.")
},[
  [(a,b)=>math5025Unknown("balance",a,b),[[9,6],[15,11],[8,5],[21,12]]],
  [(a,b)=>math5025Unknown("missing-sub",a,b),[[18,13],[24,16],[31,22],[52,44]]],
  [(a,b)=>math5025Unknown("missing-start",a,b),[[7,5],[16,9],[28,13],[32,18]]],
  [(a,b)=>math5025Unknown("factor",a,b),[[7,4],[6,9],[8,3],[9,5]]],
  [(a,b)=>math5025Unknown("part",a,b),[[15,6],[24,16],[36,20],[49,18]]]
]);

study5025Classification("shape-attributes",{
  goal:"Classify shapes by defining attributes, compose and decompose plane shapes and solids, and partition a whole into equal areas.",
  teaching:`Describe Defining Attributes|A triangle is a closed plane figure with three straight sides. Turning it or stretching its proportions while keeping those properties still gives a triangle. A rectangle has four right angles. A square has four right angles and four congruent sides, so every square also belongs to the rectangle category.
Distinguish Flat Shapes From Solids|A square is two-dimensional. A cube is three-dimensional and has six square faces. A face is a flat surface, an edge joins faces, and a vertex is a corner. Use a box, blocks, and face prints to connect the solid to its flat shapes.
Compose and Decompose|Join two congruent right triangles along their hypotenuses in a suitable orientation to form a rectangle. Separate a composite design into known pieces and reassemble it to show the equivalence. Use pattern blocks or a geoboard to test constructions.
Equal Areas Can Look Different|Four unit squares have the same area as a 1-by-4 rectangle or a 2-by-2 square. For a fractional partition, count equal-area parts within one whole, even if those parts have different shapes.`,
  example:["One Shape, Two Names",["A turned tile has four equal-length sides and four right angles."]],
  model:"It is a square and also a rectangle. Compare the definitions on a geoboard. A square fits everything a rectangle requires and adds equal side lengths.",
  error:"A child calls a turned square a diamond because one corner points up. Rotate the same tile on paper and trace it again. Compare side lengths and right angles before and after.",
  apply:"Cut a rectangle on one diagonal. Explain how you could prove the parts are equal and identify the area fraction of each.",
  answer:"The diagonal divides the rectangle into two congruent triangles. Place one over the other after turning it or compare their same base and height. Each area is one half of the rectangle.",
  activity:["Inspect a Shape’s Evidence",["Turn a square","All sides and angles are unchanged","Still a square and a rectangle","Orientation does not enter either definition."],["Build a rectangle","Two appropriate right triangles with a shared edge","Compose a larger shape","The shared edge disappears inside the outline."],["Compare two pieces","A row of four tiles and a square of four tiles","Equal area","Count the same-size unit squares even when arranged differently."]],
  image:["nes-114-geometry-tools.jpg","Geoboard, tiles, and a set square on a work surface","A geoboard, tiles, and a right-angle template let students test properties and compare areas."],
  source:math5025Resource("geo","Rotate a square, then compose two triangles into a rectangle.")
},{
  plane:["Classify by defining plane attributes","Use defining properties such as number of straight sides, equal lengths, and right angles across orientations."],
  solid:["Describe a solid by faces, edges, and vertices","A solid has three-dimensional volume and may have flat faces that are themselves polygons."],
  compose:["Compose or decompose shapes","Join or separate shapes and track the outline, shared boundaries, and pieces."],
  equal:["Partition the whole into equal areas","Each equal-area piece represents the same fraction of the whole, even if pieces have different shapes."]
},`
A large skinny figure has three straight sides and is closed. What approach shows it is a triangle?|plane|The definition depends on three straight sides and closure, regardless of proportions.
Students trace each side of a cube and label the six resulting squares. Which idea connects the traces to the object?|solid|The traces represent the cube’s six flat faces, not the cube’s full volume.
Two right triangles are rearranged to make a rectangle. Which idea describes the activity?|compose|The interior shared edge joins pieces into a new outline.
Two shapes occupy five square units each inside a 10-unit whole. What principle makes both one half?|equal|Each occupies the same area, even if the outlines differ.
A learner calls a rectangle a different shape after it is turned. Which check resolves the confusion?|plane|Rotation preserves four sides and four right angles.
A learner wants to distinguish a cube from a rectangular prism whose face lengths differ. What should they inspect?|solid|A cube has six square faces. A rectangular prism need not have six square faces.
A diagram shows an L-shaped polygon split into two rectangles to find the total area. Which strategy is shown?|compose|The two smaller nonoverlapping rectangles make up the original figure.
A student shades one of four regions in a rectangle, but the regions vary in size. What must be fixed for a fourth?|equal|One fourth requires a partition into four parts of equal area.
A child groups a square with rectangles even though it also has equal sides. What validates the choice?|plane|The four right angles satisfy the rectangle definition. Equal sides add a property.
A student confuses the line where two faces meet with a corner. What should the teacher model?|solid|An edge is a line where faces meet and a vertex is a corner where edges meet.
A student joins two identical cubes face to face. What action changes the overall shape?|compose|The faces are now shared inside a rectangular prism with two cube-sized parts.
A rectangle is split along a diagonal. What establishes that each triangle is half of it?|equal|The triangles can be matched by turning one, so they cover equal areas.
Two closed figures both have four sides, but only one has four right angles. How do you distinguish which is a rectangle?|plane|Use a right-angle template on each corner rather than selecting by side count alone.
A learner calls a single picture of a square a cube. What should help distinguish them?|solid|Inspect a real cube’s six faces and observe that the pictured square is flat.
A regular hexagon on a pattern-block mat is fully covered by six congruent triangles. Which check shows one triangle represents a sixth?|equal|Six equal-area pieces cover one whole exactly.
A child says a square ceases to be a rectangle when turned 45 degrees. Which evidence decides the claim?|plane|The number and measures of the angles and sides are invariant under rotation.
A figure is formed from two rectangles with no overlap. Which approach finds the original area?|compose|Add the two nonoverlapping parts and preserve all regions of the whole.
`);

function math5025Measure(mode,a,b,c) {
  if(mode==="time") {
    const end=60-b+c;
    return praxis5025Choice("A station starts at "+a+":"+b+" and ends at "+(a+1)+":"+String(c).padStart(2,"0")+". How many minutes elapse?",end+" min",
      "Jump "+(60-b)+" minutes to the next hour, then add "+c+" minutes.",
      [[(b-c)+" min","Subtracting minute fields directly ignores the change of hour."],[(end+60)+" min","The jump across the hour is already included in the correct interval."],[(60-b)+" min","This stops when the hour changes and leaves out the final minutes."]]);
  }
  if (mode==="money") return praxis5025Choice("A student has "+a+" quarters, "+b+" dimes, and "+c+" nickels. What is the total in cents?",(25*a+10*b+5*c)+"¢",
    "Multiply the count of each coin by 25, 10, or 5 cents, and add the amounts.",
    [[(a+b+c)+"¢","This counts the coins as though each were one cent."],[(10*a+25*b+5*c)+"¢","This switches the values of quarters and dimes."],[(25*a+10*b+1*c)+"¢","A nickel is worth five cents."]]);
  if (mode==="length") return praxis5025Choice(
    "A strip starts at the "+a+" cm mark and ends at the "+b+" cm mark of a ruler. How long is it?",(b-a)+" cm",
    "Measure the interval from "+a+" to "+b+". Subtract the start reading from the end reading.",
    [[b+" cm","This uses the end reading as though the strip started at zero."],[(b+a)+" cm","Lengths are differences between positions, not sums of positions."],[(b-a+1)+" cm","Counting both end marks as units adds an extra centimeter."]]);
  if(mode==="mass") return praxis5025Choice("A bag has a mass of "+a+" kilograms and "+b+" grams. What is its mass in grams?",(1000*a+b)+" g",
    "One kilogram is 1,000 grams. Convert the kilograms and then add the remaining grams.",
    [[(100*a+b)+" g","This uses 100 grams as a kilogram, one tenth of its actual size."],[(10*a+b)+" g","This uses a factor of ten rather than a thousand."],[(1000*(a+b))+" g","This converts the grams as though they were kilograms too."]]);
  return praxis5025Choice("A jar holds "+a+" liters. There are "+b+" full jars and another "+c+" mL in a cup. What is the total volume in mL?",(1000*a*b+c)+" mL",
    "Each liter has 1,000 mL. Multiply liters per jar by the number of full jars, convert, and add the contents of the cup.",
    [[(100*a*b+c)+" mL","The liter-to-milliliter factor is 1,000 rather than 100."],[(1000*a+c)+" mL","This counts just one full jar."],[(1000*a*b+c*10)+" mL","The amount in the cup is already in milliliters. Do not scale it by ten."]]);
}
study5025Math("measurement-and-units",{
  goal:"Measure and estimate time, money, length, liquid volume, and mass. Choose a tool and unit that match the attribute.",
  teaching:`Start by Naming the Attribute|Length is distance, liquid volume tells how much space a liquid occupies, and mass measures how much matter is present. Use a ruler for length, a marked vessel for liquid volume, and a balance or scale for mass. A classroom object can serve as a nonstandard length unit when copies are equal and laid end to end without gaps.
Count Intervals and Use Appropriate Scales|A ruler’s zero line may not be the physical edge. If an object begins at one mark and ends at another, subtract the readings. In a transparent graduated container, read the relevant scale at eye level. Use centimeters for classroom materials, meters for larger distances, and milliliters or liters for typical water containers.
Compare Unit Sizes|There are 100 centimeters in a meter, 1,000 grams in a kilogram, and 1,000 milliliters in a liter. In customary measurement one foot has 12 inches, one yard has three feet, and one cup has eight US fluid ounces. Converting to smaller units gives a greater number of units for the same amount.
Solve Time and Money With Units|Elapsed time is duration. Use a clock or number line to cross an hour in steps. In US money, a quarter is 25 cents, a dime is 10, and a nickel is 5. Combine values rather than counting coins as though they were equal.`,
  example:["Two Intervals",["A ribbon runs from 3 cm to 11 cm on a ruler.","A read-aloud begins at 9:48 and ends at 10:15."]],
  model:"The ribbon is eight centimeters because 11 − 3 = 8. For elapsed time, count 12 minutes to 10:00 and 15 more to 10:15, for 27 minutes. Both cases measure an interval between endpoints.",
  error:"A learner reads 11 as the length in the ribbon example. Draw the three-centimeter section before the ribbon in a different color. Only the distance covered by the object belongs to its length.",
  apply:"Two pitchers each contain 1.5 liters. A student pours out 600 mL. How much remains in milliliters?",
  answer:"Two times 1.5 liters gives 3 liters, or 3,000 mL. After removing 600 mL, 2,400 mL remain.",
  activity:["Choose the Scale and Unit",["Start at 3 cm, finish at 11 cm","8 one-centimeter intervals","Length = 8 cm","Beginning somewhere other than zero requires a difference."],["From 9:48 to 10:15","12 minutes plus 15 minutes","Elapsed time = 27 minutes","Count the minutes before and after the hour separately, then combine them."],["Compare 1 L and 800 mL","1 L = 1,000 mL","1 L is greater by 200 mL","Compare the quantities in a common unit."]],
  source:math5025Resource("line","Display departure and arrival times as a line with a jump to the next hour.")
},[
  [(a,b,c)=>math5025Measure("time",a,b,c),[[8,43,11],[9,52,15],[1,47,8],[2,56,12]]],
  [(a,b,c)=>math5025Measure("money",a,b,c),[[2,3,1],[3,2,2],[1,4,3],[4,3,2]]],
  [(a,b)=>math5025Measure("length",a,b),[[3,11],[2,9],[4,13],[5,16]]],
  [(a,b)=>math5025Measure("mass",a,b),[[2,350],[4,125],[3,540],[5,230]]],
  [(a,b,c)=>math5025Measure("volume",a,b,c),[[1,3,450],[2,2,250],[2,4,150],[3,2,350]]]
]);

function math5025Area(mode,a,b,c,d) {
  if(mode==="perimeter") return praxis5025Choice("A rectangle is "+a+" m by "+b+" m. How long is its outer boundary?",2*(a+b)+" m",
    "The four side lengths total "+a+" + "+b+" + "+a+" + "+b+". Boundary length uses linear units.",
    [[a*b+" m","Multiplying the dimensions finds the count of square units of area."],[(a+b)+" m","This counts only one long side and one short side."],[(2*a+b)+" m","This omits the second short side."]]);
  if(mode==="area") return praxis5025Choice("A rectangle contains "+a+" rows of "+b+" unit squares. What is its area?",a*b+" square units",
    "Counting each square in each row gives "+a+" × "+b+".",
    [[2*(a+b)+" square units","This computes boundary length and mislabels it with square units."],[(a+b)+" square units","This counts row and column dimensions, rather than the unit squares."],[(a*b-a)+" square units","This omits one column of unit squares."]]);
  if(mode==="missing") return praxis5025Choice("A rectangle has area "+a*b+" cm² and width "+b+" cm. What is its length?",a+" cm",
    "Area is length times width. Divide the area by the known dimension to find the other side.",
    [[(a*b-b)+" cm","Subtracting width from area combines different units rather than reversing multiplication."],[(a*b+b)+" cm","Adding a linear measure to an area does not give length."],[(a+1)+" cm","Substitution would make the area "+(a+1)*b+" cm² rather than the given area."]]);
  if(mode==="combine") return praxis5025Choice("A floor plan is made of two touching, nonoverlapping rectangles, "+a+" by "+b+" m and "+c+" by "+d+" m. What is its total area?",(a*b+c*d)+" m²",
    "Find the area of each rectangle and add the two results. There is no overlap to subtract.",
    [[((a+c)*(b+d))+" m²","This calculates a larger enclosing rectangle that may include space outside the plan."],[(a*b)+" m²","This leaves out the second rectangle."],[(a+b+c+d)+" m²","This adds side dimensions rather than finding the interior area."]]);
  return praxis5025Choice("An "+a+" by "+b+" grid rectangle has a "+c+" by "+d+" corner cut out. What is the area left?",(a*b-c*d)+" square units",
    "Find the area of the original rectangle and subtract the removed rectangle.",
    [[a*b+" square units","This includes the corner that was cut out."],[(a*b+c*d)+" square units","The cutout reduces, rather than adds to, the area."],[(a-c)*(b-d)+" square units","This removes full strips spanning two sides, leaving too little of the original rectangle."]]);
}
study5025Math("area-and-perimeter",{
  goal:"Distinguish boundary length from surface coverage. Find perimeter and area of rectangles and composite polygons and explain the units.",
  teaching:`Trace the Boundary or Cover the Inside|Perimeter measures distance around a polygon. Use a string or count edge lengths in linear units. Area measures how much surface is covered. Use equal unit squares without gaps or overlaps and report square units.
Connect Area to Multiplication|A rectangle with four rows and five square units in each row contains twenty square units. The product works because the rows are equal. Trace the same rectangle’s boundary: 4 + 5 + 4 + 5 = 18 units.
Decompose Composite Shapes|Split an L-shaped region into rectangles without gaps or overlap, then add their areas. Alternatively, subtract a missing corner from a larger rectangle. For perimeter, trace only the outside boundary and infer missing side lengths using matching parallel spans.
Compare Shapes With the Same Area or Perimeter|A 3-by-6 and a 2-by-9 rectangle both have area 18, but they have different perimeters. Build them using the same number of tiles. The measure of surface and the measure of boundary are independent properties.`,
  example:["A Corner Is Removed",["A 6-by-5 rectangle of square tiles loses a 2-by-2 corner."]],
  model:"The original area is 30 square units. Removing four squares leaves 26. To verify, split the remaining area into a 6-by-3 rectangle and a 4-by-2 rectangle. These cover 18 + 8 = 26 without overlap.",
  error:"A child counts interior squares to find the fencing needed. Outline the boundary with string, then tile the interior. Ask whether the answer unit should be meters or square meters and what each would measure.",
  apply:"Find the area and perimeter of a rectangle six units long and four units wide. Make another rectangle with the same area and a different perimeter.",
  answer:"Area is 24 square units and perimeter is 20 units. A 3-by-8 rectangle also has area 24 but perimeter 22 units.",
  activity:["Select the Right Measure",["Cover a 6 by 4 Rectangle","6 groups of 4 unit squares","24 square units","Each unit represents surface."],["Fence the Rectangle","Add 6 + 4 + 6 + 4","20 units","Only the outside edges count."],["Remove a 2 by 2 Corner","Start with 30 tiles and remove 4","26 square units remain","Area is additive across nonoverlapping pieces and subtractive across removed pieces."]],
  image:["nes-114-geometry-tools.jpg","A geoboard and square tiles for checking perimeter and area","Trace a shape with bands, then use tiles to count the area inside its boundary."],
  source:math5025Resource("geo","Construct rectangles with equal area and mark where the boundary lengths differ.")
},[
  [(a,b)=>math5025Area("perimeter",a,b),[[6,4],[7,3],[8,5],[9,6]]],
  [(a,b)=>math5025Area("area",a,b),[[6,5],[7,4],[9,3],[10,7]]],
  [(a,b)=>math5025Area("missing",a,b),[[8,3],[7,4],[6,5],[9,7]]],
  [(a,b,c,d)=>math5025Area("combine",a,b,c,d),[[7,4,3,2],[8,5,4,2],[6,5,2,2],[9,3,5,2]]],
  [(a,b,c,d)=>math5025Area("cut",a,b,c,d),[[6,5,2,2],[8,6,3,2],[9,4,2,1],[7,6,2,3]]]
]);

function math5025Data(mode,a,b,c) {
  if (mode==="picture") return praxis5025Choice("A picture graph uses one symbol for "+b+" visits. A row shows "+a+" symbols. How many visits does the row represent?",a*b,
    "Multiply the number of symbols by visits per symbol.",
    [[a,"This counts symbols without applying the key."],[a+b,"The key specifies equal groups, so multiplying matches the display."],[a*b+b,"This counts one extra symbol."]]);
  if (mode==="difference") return praxis5025Choice("A bar graph shows "+a+" cups on Monday and "+b+" on Tuesday. How many more were used Tuesday?",b-a,
    "Compare the two heights by subtracting Monday’s quantity from Tuesday’s quantity.",
    [[a+b,"This gives the combined count instead of the difference."],[b,"This is Tuesday’s total, including the part that matches Monday."],[b-1,"This leaves almost all of Tuesday’s amount instead of matching Monday’s count."]]);
  if (mode==="lineplot") return praxis5025Choice("A line plot shows "+a+" Xs above 2 cm and "+b+" Xs above 3 cm. How many observations are shown in these two groups?",a+b,
    "Each X is one observation. The labels name measurement values and the marks name how many times they occur.",
    [[2*a+3*b,"This gives total measured length, rather than the number of observations."],[2+3,"This adds the measured values and ignores frequency."],[a*b,"The groups of observations are combined by addition."]]);
  if (mode==="total") return praxis5025Choice("A survey counts "+a+" walkers, "+b+" bus riders, and "+c+" car riders. Each child names one main way of getting to school. What is the total sample size?",a+b+c,
    "The categories do not overlap. Add the frequency of each category.",
    [[a+b,"This omits car riders."],[b+c,"This omits walkers."],[a+c,"This omits bus riders."]]);
  return praxis5025Choice("A class has "+a+" blocks measured to the nearest centimeter. Which display best shows how often each measured length occurs?",
    "A line plot with one mark per block above its measured length",
    "A line plot keeps a numerical measurement scale and shows the count at each observed value.",
    [["A timeline labeled with calendar days","A timeline gives an order in time. The data are measured lengths."],["A map showing the locations of the blocks","Location is not the measured attribute."],["A drawing with one bar for each block without length labels","Unlabeled bars do not show how frequently the same measurement occurs."]]);
}
study5025Math("data-displays",{
  goal:"Collect and organize data, select a display that fits the data type, and read values using labels, scales, and keys.",
  teaching:`Start With a Collection Plan|State the question and define what each observation means. In a survey, decide if each child gives one response or can name multiple choices. A count of total responses might differ from the number of children.
Represent Categories With Bars or Pictures|A bar graph shows category frequencies on a common scale. A picture graph uses symbols; check how many observations each symbol stands for. Use a clear title, category labels, and consistent units.
Use a Line Plot for Measurement Frequencies|Place measurements on an evenly spaced number line and make one X or dot per observation above its value. A line plot shows the frequencies of length, time, or other measured values. A line graph commonly connects points to show how a value changes over an ordered variable such as time.
Explain What the Display Supports|Read the scale, units, and labels before comparing bars or summing categories. A frequency claim can describe the observations in a sample. It does not establish what all children would choose or why a difference occurred.`,
  example:["A Garden Visit Count",["Monday 4, Tuesday 7, Wednesday 5, and Thursday 2 visits."]],
  chart:["Garden Visits by Day",[["Monday",4],["Tuesday",7],["Wednesday",5],["Thursday",2]],8],
  model:"The longest bar shows seven visits on Tuesday. Compare Tuesday’s seven and Thursday’s two to find five more visits. Adding all four bars yields 18 visits. If some people visited more than once, these counts do not establish 18 different people.",
  error:"A learner says three picture symbols always mean three observations. Give a key of two students per symbol and show two student counters underneath each icon. Ask the learner to count the total and write 3 × 2.",
  apply:"Make a line plot for 2, 3, 3, 4, 4, 4, and 5 centimeters. Which value occurs most often, and what does one X mean?",
  answer:"Place one mark at 2, two at 3, three at 4, and one at 5. The most frequent value is 4 cm. Each X refers to one measured object.",
  activity:["Read Three Display Types",["Picture graph","4 symbols; each counts as 3","12 observations","Use the key before comparing or combining rows."],["Bar graph","7 and 2 visits on a consistent scale","Difference of 5","Read each bar against the same scale."],["Line plot","Three marks over 4 cm","Three measured objects are 4 cm long","The position is the value. The stack height gives frequency."]],
  source:[["https://ies.ed.gov/ncee/wwc/PracticeGuide/18","Teaching Math to Young Children","Institute of Education Sciences, What Works Clearinghouse","See the geometry, patterns, measurement, and data recommendation and plan one short collection activity."]]
},[
  [(a,b)=>math5025Data("picture",a,b),[[4,3],[5,2],[3,5],[6,4]]],
  [(a,b)=>math5025Data("difference",a,b),[[4,9],[6,13],[3,8],[12,19]]],
  [(a,b)=>math5025Data("lineplot",a,b),[[4,2],[3,5],[5,3],[6,2]]],
  [(a,b,c)=>math5025Data("total",a,b,c),[[7,11,4],[4,9,10],[6,8,5],[12,14,7]]],
  [a=>math5025Data("display",a),[[7],[10],[13],[17]]]
]);

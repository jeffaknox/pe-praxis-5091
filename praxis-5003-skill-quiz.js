"use strict";

// Each generator produces 15 original parallel practice items. Where a skill
// has several parts, use the item position to change the reasoning demanded.
const mathFixed = (x, digits = 2) => Number(x.toFixed(digits));
const mathSequence = (length, start = 0) => Array.from({ length }, (_, index) => start + index);
const mathGcd = (a, b) => b === 0 ? a : mathGcd(b, a % b);
const mathFraction = (a,b) => { const d=mathGcd(Math.abs(a),b); return (a/d) + "/" + (b/d); };
const mathSigns = x => x < 0 ? "− " + Math.abs(x) : "+ " + x;
const mathPair = (a,b) => "(" + a + ", " + b + ")";
const mathNames = ["Ari","Bea","Cam","Dee","Eli","Flo","Gia","Hugo","Izzy","Jae","Kai","Lou","Mia","Noa","Ora"];

const praxis5003SkillGenerators = {
  "I.A.1": i => {
    const a=2+i%7,b=3+i%5,c=1+i%8, number=a*1000+b*10+c/100;
    return [`A scale shows ${number.toFixed(2)}. Which expansion names each nonzero digit's contribution?`, `${a*1000} + ${b*10} + 0.0${c}`, `The digits count thousands, tens, and hundredths. The zero in the tenths place keeps ${c} in the hundredths place.`, `${a*1000} + ${b*100} + 0.0${c}`,`${a*1000} + ${b*10} + 0.${c}`,`${a*100} + ${b*10} + 0.0${c}`];
  },
  "I.A.2": i => {
    const a=2+i,b=11+i%8,c=i%7;
    return [`A model has ${a} hundreds, ${b} tens, and ${c} ones. How many ones does it represent in total?`,a*100+b*10+c,`Trade each hundred for 100 ones and each ten for 10 ones. Add ${a*100}, ${b*10}, and ${c}.`,a*100+b+c,a*10+b*10+c,a*100+(b-10)*10+c];
  },
  "I.A.3": i => {
    const a=2+i%8,k=i%3, nums=[`${a},08${a}`,`7${a}.${i%10}${a}${i}`,`6${a}4.${a}${i+11}`];
    return [`In ${nums[k]}, what is the value of the rightmost occurrence of the digit ${a}?`,[a,a/100,a/10][k],`Read the rightmost ${a} in the original number. It occupies the ${["ones","hundredths","tenths"][k]} place.`,a*100,a/1000,a*10];
  },
  "I.A.4": i => {
    const units=["ten-thousandths","thousandths","hundredths","tenths","ones","tens","hundreds","thousands","ten-thousands"];
    const low=i%4,jump=2+Math.floor(i/4),a=2+i%7;
    return [`In the ${units[low+jump]} place, how many times the value does digit ${a} have compared with the ${units[low]} place?`,10**jump,`Count ${jump} positions to the left. Each move multiplies the value by 10.`,10**(jump-1),10**(jump+1),10**(-jump)];
  },
  "I.A.5": i => {
    const coefficient=2+i%7,p=i%6;
    return [`Evaluate ${coefficient} × 10^${p}.`,coefficient*10**p,`10^${p} = ${10**p}. The exponent counts factors of 10, and the zero power is 1.`,coefficient*10**(p+1),coefficient*10**(p-1),coefficient+10**p];
  },
  "I.A.6": i => {
    const units=[10,100,1000],u=units[i%3],a=13+i,r= i%2 ? u*0.62:u*0.41,n=a*u+r;
    const answer=(a+(r>=u/2?1:0))*u;
    return [`A counter displays ${n.toLocaleString("en-US")}. What is it rounded to the nearest ${u.toLocaleString("en-US")}?`,answer,`The neighboring multiples are ${a*u} and ${(a+1)*u}. The midpoint is ${a*u+u/2}, and ${n} is closer to ${answer}.`,answer===a*u?(a+1)*u:a*u,n,(a+2)*u];
  },
  "I.A.7": i => {
    const a=3+i,b=2+i%6,n=`${a}.${b}`;
    return [`Four measurements start with ${a}.${b}. Which value is greatest?`,n+"12",`The whole part and tenths match. In the hundredths place, 1 is greater than 0. Compare the first place where the numbers differ.`,n+"098",n+"01",n+"008"];
  },
  "I.B.2": i => {
    const a=3+i,b=4+i%5,total=a*b;
    const contexts=[`share ${total} tiles among ${b} groups`,`pack ${total} tiles into groups of ${b}`,`find how many more tiles ${total} is than ${b}`];
    const mode=i%3;
    const meanings=["Find the number in each group","Find the number of groups","Find the difference between two quantities","Find the total in two combined collections"];
    return [`A learner must ${contexts[mode]}. What quantity is the unknown?`,meanings[mode],`Identify what is given: ${["the total and number of groups","the total and group size","the larger and smaller amounts"][mode]}. That tells you what the answer measures.`,...meanings.filter((_,j)=>j!==mode)];
  },
  "I.B.3": i => {
    const q=4+i,d=6+i%5,r=2+i%3;
    if(i%3===0) return [`A student says ${q+d} − ${d} = ${q}. Which addition checks the claim?`,`${q} + ${d} = ${q+d}`,`Add the difference and subtrahend to recover the original total.`,`${q+d} + ${d} = ${q+2*d}`,`${q} + ${q+d} = ${2*q+d}`,`${d} + ${d} = ${2*d}`];
    return [`A division has divisor ${d}, quotient ${q}, and remainder ${r}. What dividend does the inverse relationship recover?`,d*q+r,`Multiply ${d} × ${q} and add the remaining ${r}. The remainder is smaller than the divisor.`,d*q,d*q-r,q*r+d];
  },
  "I.B.4": i => {
    const d=5+i%5,q=3+i,r=d-2,n=d*q+r;
    const mode=i%3;
    return [`There are ${n} ${["riders","tiles","meters of cable"][mode]}. ${[`Each van holds ${d} riders. What is the fewest vans needed?`,`Each complete kit holds ${d} tiles. How many complete kits can be made?`,`The cable is split evenly among ${d} groups. What length does each get in meters?`][mode]}`,[q+1,q,q+" "+mathFraction(r,d)][mode],`${n} divided by ${d} is ${q} remainder ${r}. ${["All riders require an extra van.","The leftover tiles do not make a complete kit.","Share the remaining meters as a fraction."][mode]}`,...([q+1,q,q+" "+mathFraction(r,d)].filter((_,j)=>j!==mode)),q+2];
  },
  "I.B.5": i => {
    if(i%3===0){const h=3+i,a=7+i%3,b=4+i%4;return [`A student uses ${h} hundreds and ${a} ones, with no tens. Before subtracting ${b} tens, how can this amount be regrouped?`,`${h-1} hundreds, 10 tens, ${a} ones`,`Trade 1 hundred for 10 tens. This keeps the same total and supplies enough tens.`,`${h} hundreds, 10 tens, ${a} ones`,`${h-1} hundreds, 1 ten, ${a} ones`,`${h} hundreds, ${a} tens, 0 ones`];}
    const a=20+10*(i%4),b=3+i%7,c=50,d=2+i%7;
    return [`An area model for (${a} + ${b})(${c} + ${d}) includes ${a*c}, ${b*c}, and ${b*d}. What product is missing?`,a*d,`Every term of one factor multiplies every term of the other. The missing area is ${a} × ${d}.`,(a+b)*d,a*c,a*(c+d)];
  },
  "I.B.6": i => {
    const a=11+i,d=3+i%7;
    return [`For ${a} × 1/${d} and ${a} ÷ 1/${d}, which comparison to ${a} is correct?`,"The product is smaller and the quotient is larger",`Multiplication takes one ${d}th of the quantity. Division counts how many pieces of size 1/${d} fit, giving ${a*d}.`,"Both results are smaller","Both results are larger","The product is larger and the quotient is smaller"];
  },
  "I.B.7": i => {
    const a=4+i%7,b=12+i;
    return [`Which sum represents ${a}/${b} using equal fractional units?`,`1/${b} + ${a-1}/${b}`,`The denominator identifies the size of each unit. Add one and ${a-1} copies of 1/${b}.`,`1/${b} + ${a}/${b}`,`1/${b+1} + ${a-1}/${b+1}`,`1/${b} + ${a-2}/${b}`];
  },
  "I.B.8": i => {
    const a=4+i,b=a+2,c=a+5;
    return [`Three identical ribbons are cut into ${a}, ${b}, and ${c} equal lengths, respectively. Put one piece from each in order from shortest to longest.`,`1/${c}, 1/${b}, 1/${a}`,`With equal wholes, more equal parts give smaller single parts. A larger denominator means a shorter cut.`,`1/${a}, 1/${b}, 1/${c}`,`1/${b}, 1/${a}, 1/${c}`,`1/${c}, 1/${a}, 1/${b}`];
  },
  "I.B.9": i => {
    const a=27+3*i,b=42+4*i;
    return [`Ari uses 2/3 of a ${a}-meter roll. Bo uses 1/2 of a ${b}-meter roll. Who uses more and by how much?`,`Bo, by ${b/2-a*2/3} m`,`Calculate against each original whole. Ari uses ${a*2/3} m and Bo uses ${b/2} m.`,`Ari, by ${b/2-a*2/3} m`,`Bo, by ${b-a} m`,"The lengths are equal"];
  },
  "I.B.10": i => {
    const a=3+i,b=2+i%5,c=4+i%3;
    return [`Evaluate ${a} + ${b} × (${c} − 1)².`,a+b*(c-1)**2,`Evaluate the parentheses, square the result, multiply by ${b}, then add ${a}.`,(a+b)*(c-1)**2,a+b*(c*c-1),a+b*(c-1)*2];
  },
  "I.B.11": i => {
    const a=17+i,b=5+i%6, mode=i%3;
    const options=[`${a} × (${b} + 2) = ${a} × ${b} + ${a} × 2`,`${a} + (${b} + 2) = (${a} + ${b}) + 2`,`${a} × ${b} = ${b} × ${a}`,`${a} + 0 = ${a}`];
    return [`With ${a} and ${b} as starting numbers, which equality illustrates the ${["distributive property","associative property","commutative property"][mode]}?`,options[mode],`${["Distribution multiplies both addends.","Association changes grouping while keeping the order.","Commutation swaps the order of two operands."][mode]}`,...options.filter((_,j)=>j!==mode)];
  },
  "I.B.12": i => {
    const a=3+i%5,b=12+i,c=2+i%3,mode=i%3;
    const options=[`Mark ${a+c} of the ${b} equal cells`,`Mark ${a-c} of the ${b} equal cells`,`Count ${a} groups of size 1/${b}`,`Join ${b} copies of the whole strip`];
    const op=[`${a}/${b} + ${c}/${b}`,`${a}/${b} − ${c}/${b}`,`${a}/${b} ÷ (1/${b})`][mode];
    return [`A unit strip has ${b} equal cells. Which action models ${op}?`,options[mode],`${["Join the counts of the same unit.","Remove cells of the same size from the original marked cells.","Count the number of unit-fraction cells that fit in the marked region."][mode]}`,...options.filter((_,j)=>j!==mode)];
  },
  "I.B.13": i => {
    const a=5+i,b=11+i%7,subtract=i%2===0, answer=-a+(subtract?b:-b);
    return [`A marker starts at −${a}. To model ${subtract?"subtracting":"adding"} −${b}, where does it finish?`,answer,`${subtract?"Subtracting a negative reverses its direction. Move right.":"Adding a negative means move left."} Make ${b} steps from −${a}.`,-a+(subtract?-b:b),-a,answer+b+1];
  },
  "I.B.14": i => {
    const a=2+i%4,b=3+i%3,w=7+i,h=8+i,mode=i%2,p=a*b;
    return [`A unit rectangle is divided into ${w} columns and ${h} rows. An overlap covers ${a} columns and ${b} rows. ${mode?"If width is "+a+"/"+w+", what fractional height can be recovered from the overlap area?":"What fraction of the whole is the overlap?"}`,mode?`${b}/${h}`:p+"/"+(w*h),`The total has ${w*h} cells and the overlap has ${p}. ${mode?`Dividing the overlap area by ${a}/${w} leaves ${b}/${h}.`:"Multiply the selected column and row counts."}`,...(mode?[`${a}/${w}`,`${b}/${w*h}`,`${b+1}/${h}`]:[`${a+b}/${w*h}`,`${p}/${w+h}`,`${p+1}/${w*h}`])];
  },
  "I.B.15": i => {
    const a=2+i,b=a+1;
    return [`Which list puts −${b}.5, −${a}.5, 0, and ${a}.5 in increasing order?`,`−${b}.5, −${a}.5, 0, ${a}.5`,`Both negatives are below zero. The negative with larger absolute value is farther left.`,`−${a}.5, −${b}.5, 0, ${a}.5`,`0, −${b}.5, −${a}.5, ${a}.5`,`−${b}.5, 0, −${a}.5, ${a}.5`];
  },
  "I.B.16": i => {
    const n=7+i,d=20;
    return [`Which pair is equivalent to ${n}/${d}?`,`${n/d} and ${n*5}%`,`Multiply numerator and denominator by 5 to get ${n*5}/100. Divide by 100 for the decimal or read the numerator as percent.`,`${n/d} and ${n}%`,`${n/100} and ${n*5}%`,`${n*5} and ${n}%`];
  },
  "I.B.17": i => {
    const a=3+i,b=a+3+i%4,d=b-a;
    return [`A tunnel descends from elevation −${a} m to −${b} m. Which pair gives signed change and distance traveled?`,`−${d} m and ${d} m`,`Subtract the starting elevation from the final elevation. Distance is the absolute value of the signed change.`,`${d} m and ${d} m`,`−${a+b} m and ${a+b} m`,`−${d} m and −${d} m`];
  },
  "I.B.18": i => {
    const a=2+i,b=a+3,m=2+i%4;
    return [`Which fraction names the same point on the number line as ${a}/${b}?`,`${a*m}/${b*m}`,`Multiply both numerator and denominator by ${m}. This subdivides each original piece into the same number of smaller pieces without changing the total fraction.`,`${a*m}/${b}`,`${a}/${b*m}`,`${a*m+1}/${b*m}`];
  },
  "I.B.19": i => {
    const a=2+i%5,b=a+3,c=2+i%3,d=9+i,mode=i%4;
    const numerators=[a*d+b*c,a*d-b*c,a*c,a*d],denominators=[b*d,b*d,b*d,b*c];
    const n=numerators[mode],z=denominators[mode];
    return [`Evaluate ${a}/${b} ${["+","−","×","÷"][mode]} ${c}/${d}. Which is equivalent to the result?`,`${n}/${z}`,`${[ "Use a common unit before adding numerators.","Use equal-sized units before subtraction.","Multiply the counts and the unit sizes.","Multiply by the reciprocal of the second fraction." ][mode]} The resulting fraction is ${n}/${z}.`,`${n+1}/${z}`,`${n-2}/${z}`,`${n+3}/${z}`];
  },
  "I.B.20": i => {
    const a=12+i,b=2+i%6,mode=i%3;
    const answer=[mathFixed(a/10-b/100),mathFixed(a*b/1000,3),a][mode];
    return [`Calculate ${[a/10+" − "+b/100,a/10+" × "+b/100,mathFixed(a*b/100,3)+" ÷ "+b/100][mode]}.`,answer,`${["Align tenths with tenths and hundredths with hundredths.","Tenths times hundredths produces thousandths.","Multiply both dividend and divisor by 100, then divide the resulting whole numbers."][mode]} This gives ${answer}.`,mathFixed(answer*10,3),mathFixed(answer/10,4),mathFixed(answer+1,3)];
  },
  "I.B.21": i => {
    const a=6+i,b=2+i%4;
    const choices=[`${a} − ${b} ≠ ${b} − ${a}`,`${a} + ${b} = ${b} + ${a}`,`${a} × ${b} = ${b} × ${a}`,`${a} + 0 = ${a}`];
    return [`Consider operations with ${a} and ${b}. Which example shows that reversing operands can change the result?`,choices[0],`${a}−${b} is positive and ${b}−${a} is negative. Subtraction generally does not commute, although addition and multiplication do.`,...choices.slice(1)];
  },
  "I.C.1": i => {
    const a=5+i,b=a+4,m=2+i%4, mode=i%3;
    const choices=[`${a}:${b}`,`${b}:${a}`,`${a}:${a+b}`,`${b}:${a+b}`];
    if(mode===2) return [`A scale pattern uses ${a} red beads for every ${b} blue. How many blue beads fit the same ratio if there are ${a*m} red?`,b*m,`The red count was multiplied by ${m}. Multiply the blue count by that same factor.`,b,a*m,b+(a*m-a)];
    return [`A packet has ${a} brass clips and ${b} steel clips. What is the ratio of brass clips to ${mode?"all clips":"steel clips"}?`,choices[mode?2:0],`Brass is the first quantity. The second quantity is ${mode?"the sum of both counts":"the count of steel clips only"}.`,...choices.filter((_,j)=>j!==(mode?2:0))];
  },
  "I.C.2": i => {
    const p=13+i*3,n=200+i%3*100;
    return [`What is ${p}% of ${n}?`,p*n/100,`Percent means per hundred. Multiply ${p}/100 by the whole ${n}.`,p,n-p,p*n/10];
  },
  "I.C.3": i => {
    const a=4+i,b=8+i%7,kind=i%3;
    const units=["cups per minute","miles per hour","tasks per session"][kind];
    return [`A record shows ${a*b} ${units.split(" per ")[0]} in ${b} ${units.split(" per ")[1]}s at a steady rate. Find the unit rate in ${units}.`,a,`Divide the total ${a*b} by ${b} to get the amount per one unit of time.`,a*b,a*b*b,`1/${a}`];
  },
  "I.C.4": i => {
    const p=40+5*i,d=10+i%3*5,t=6+i%4,net=p*(1-d/100);
    return [`A $${p} item is discounted ${d}%, then taxed at ${t}% of the sale price. What is the final price to the nearest cent?`,mathFixed(net*(1+t/100)).toFixed(2),`Find the sale price $${net.toFixed(2)} first. Apply tax to that price using a factor of ${1+t/100}.`,net.toFixed(2),mathFixed(net+p*t/100).toFixed(2),mathFixed(net*(1-t/100)).toFixed(2)];
  },
  "I.C.5": i => {
    const k=3+i,f=2+i%5;
    return [`A machine uses ${k} mL of ink per card. Its reservoir starts full. Which table shows ink used when the machine also uses ${f} mL at startup, even for zero cards?`,`0, 1, 2 cards → ${f}, ${f+k}, ${f+2*k} mL`,`At zero cards the used amount is the startup amount. Each additional card adds ${k}. The nonzero intercept prevents proportionality.`,`0, 1, 2 cards → 0, ${k}, ${2*k} mL`,`0, 1, 2 cards → ${k}, ${k+f}, ${k+2*f} mL`,`0, 1, 2 cards → ${f}, ${2*f}, ${3*f} mL`];
  },
  "I.C.6": i => {
    const n=60+10*i, increasing=i%2===0,p=20, result=n*(increasing?1.2:.8);
    return [`After a ${p}% ${increasing?"increase":"decrease"}, a program has ${mathFixed(result)} registrations. How many registrations did it have originally?`,n,`The final count equals ${increasing?"1.20":"0.80"} times the starting count. Divide by that multiplier.`,mathFixed(result),mathFixed(result*.2),mathFixed(result*(increasing?.8:1.2))];
  },
  "I.D.1": i => {
    const p=[5,7,11,13,17][i%5],a=2+i%3,x=p*2**a*3;
    return [`Which is the prime factorization of ${x}?`,`2^${a} × 3 × ${p}`,`Divide out ${a} factors of 2. The remaining factors are 3 and ${p}, both prime.`,`2^${a-1} × 3 × ${p}`,`2^${a} × ${3*p}`,`2^${a+1} × 3 × ${p}`];
  },
  "I.D.2": i => {
    const k=4+i,a=3*k,b=5*k,kind=i%2;
    return [`${kind?`Alarms repeat every ${a} and ${b} minutes and start together. When do they next coincide?`:`What is the greatest number of identical kits using all ${a} pens and all ${b} markers?`}`,kind?15*k:k,`Use the ${kind?"least common multiple to match cycle times":"greatest common factor for identical groups without leftovers"}. The shared factor is ${k}, and 3 and 5 are relatively prime.`,kind?k:15*k,8*k,3*k];
  },
  "I.D.3": i => {
    const base=100+9*i,a=9*base+3;
    return [`Which near-${a} whole number is divisible by both 3 and 4?`,a+((12-a%12)%12),`Divisibility by both 3 and 4 requires a multiple of 12. Test the digit sum for 3 and the last two digits for 4.`,a+((12-a%12)%12)+4,a+((12-a%12)%12)+3,a+((12-a%12)%12)+2];
  },
  "I.E.1": i => {
    const a=7+i,b=4+i%6,r=3;
    return [`A crew must move every box. A trip can carry ${b} full boxes. The division for ${a*b+r} boxes gives ${a} remainder ${r}. Which answer is feasible with the fewest trips?`,a+1,`${a} trips leave ${r} boxes unmoved. They fit in just one extra trip.`,a,a+2,`${a} ${r}/${b}`];
  },
  "I.E.2": i => {
    const a=20+10*i,b=6+i%4;
    return [`Which benchmark product best estimates ${a-.3} × ${b+.04}?`,a*b,`Round ${a-.3} to ${a} and ${b+.04} to ${b}. Multiply the compatible values.`,a+b,a*b/10,a*b*10];
  },
  "I.E.3": i => {
    const n=3+i,p=15+i%4,f=7.5;
    return [`An order contains ${n} boxes priced $${p}.90 each plus one $${f.toFixed(2)} service fee. Which expression matches the total?`,`${n} × ${p}.90 + ${f}`,`There are ${n} equal prices and exactly one fee. The subtotal should be near ${n} × ${p+1} dollars before the fee.`,`${n} × (${p}.90 + ${f})`,`${n} + ${p}.90 + ${f}`,`${n} × ${p}.90 − ${f}`];
  },
  "II.A.1": i => {
    const a=4+i,b=2+i%5,c=a+b, forms=[`${a}x + ${b}`,`${a}x + ${b} = ${c}`,`${a}x + ${b} < ${c}`,`${a}x + ${b} ≥ ${c}`],m=i%3;
    return [`In a set of cards starting with ${a}x + ${b}, which card is ${["an expression","an equation","a strict inequality"][m]}?`,forms[m],["An expression represents a value without asserting a relationship.","An equation asserts that two quantities are equal.","A strict inequality uses < or > and excludes the equality case."][m],...forms.filter((_,j)=>j!==m)];
  },
  "II.A.2": i => {
    const a=7+i,b=4+i%4,c=3+i%5,d=2+i%7;
    return [`Simplify (${a}x + ${b}y) − (${c}x − ${d}y).`,`${a-c}x + ${b+d}y`,`Subtract both terms of the second group. The negative y-term becomes positive before combining like terms.`,`${a-c}x ${mathSigns(b-d)}y`,`${a+c}x + ${b+d}y`,`${a-c+b+d}xy`];
  },
  "II.A.3": i => {
    const a=3+i,b=2+i%5,c=4+i%7;
    return [`Which linear expression is equivalent to ${a}(${b}x − ${c})?`,`${a*b}x − ${a*c}`,`Distribute ${a} to the variable term and the constant, preserving the subtraction.`,`${a*b}x − ${c}`,`${b}x − ${a*c}`,`${a*b}x + ${a*c}`];
  },
  "II.A.4": i => {
    const x=2+i,a=2+i%4,b=3+i%6,c=7;
    return [`What is ${a}x² + ${b}x − ${c} when x = −${x}?`,a*x*x-b*x-c,`Substitute (−${x}) in both terms. The square is positive, but the unsquared x term remains negative.`,a*x*x+b*x-c,-a*x*x-b*x-c,a*x*x-b*x+c];
  },
  "II.A.5": i => {
    const a=6+i,b=2+i%4,c=25+i,opts=[String(a),String(-b),String(c),"x"], mode=i%4;
    return [`In ${a}x² − ${b}x + ${c}, identify the ${["leading coefficient","coefficient of x","constant term","variable"][mode]}.`,opts[mode],`${["The highest degree term is the squared term, so use its numerical factor.","The minus sign belongs to the numerical factor of the linear term.","The constant has no variable factor.","The variable is the symbol that can stand for different values."][mode]}`,...opts.filter((_,j)=>j!==mode)];
  },
  "II.A.6": i => {
    const a=2+i,b=4+i%7,c=15+i;
    if(i%3===0) return [`Which statement describes ${a}(x + ${b}) = ${c}?`,`Multiply the sum of x and ${b} by ${a} to get ${c}.`,`The parentheses tell you to add ${b} to x before multiplying.`,`Multiply x by ${a}, then add ${b} to get ${c}.`,`Multiply the difference of x and ${b} by ${a} to get ${c}.`,`Multiply the sum of x and ${a} by ${b} to get ${c}.`];
    return [`Which expression means “${b} fewer than ${a} times a number x”?`,`${a}x − ${b}`,`Find ${a} times x first. The phrase “fewer than” subtracts ${b} from that product.`,`${b} − ${a}x`,`${a}(x − ${b})`,`${a}x + ${b}`];
  },
  "II.A.7": i => {
    const a=3+i,b=4+i%5,mode=i%2;
    return [mode?`A courier uses D = rt. A ${a*b}-mile trip at a constant ${b} mph takes how many hours?`:`A rectangle has perimeter ${2*(a+b)} m and width ${b} m. Find the length.`,a,`${mode?`Solve for t by dividing ${a*b} miles by ${b} miles per hour.`:`Use P = 2(l + w). Halve ${2*(a+b)} and subtract the width ${b}.`}`,a+b,a*b+b,a+2*b];
  },
  "II.A.8": i => {
    const a=5+i,b=8+i%4;
    return [`A shipping service calculates C = ${a}p + ${b}, with p packages chosen by the customer. Which statement describes the variables?`,"p is the input and C is the dependent quantity",`The number of packages is chosen first. Evaluate the formula using p to get cost C.`,"C is the input and p is the dependent quantity",`${a} is the input and C is constant`,`${b} is the dependent variable and p is fixed`];
  },
  "II.A.9": i => {
    const a=2+i,b=3+i%4,c=4+i%7,d=5+i%3;
    return [`Which expression is equivalent to ${d} − ${a}(${b}x − ${c})?`,`−${a*b}x + ${d+a*c}`,`The multiplier is −${a}, so the inner negative constant becomes positive. At x = 0, both expressions give ${d+a*c}.`,`−${a*b}x ${mathSigns(d-a*c)}`,`${a*b}x + ${d+a*c}`,`−${a*b}x + ${a*c}`];
  },
  "II.A.10": i => {
    const x=3+i,a=2+i%4;
    return [`Evaluate ${a}v² + 2v for v = −${x}. Then identify the highest degree.`,`${a*x*x-2*x}, degree 2`,`The squared input is ${x*x}. Add the separate negative linear contribution, −${2*x}. Degree uses the greatest exponent on v.`,`${-a*x*x-2*x}, degree 2`,`${a*x*x-2*x}, degree 1`,`${a*x*x+2*x}, degree 2`];
  },
  "II.B.1": i => {
    const a=2+i%5,x=4+i,b=3+i%4,d=x+a*b;
    return [`Solve ${a}(x + ${b}) = ${a-1}x + ${d}.`,x,`Distribute on the left and subtract ${a-1}x from both sides. Then subtract ${a*b}: x = ${d} − ${a*b}.`,d,d-b,2*x+1];
  },
  "II.B.2": i => {
    const a=2+i%6,b=5+i,x=3+i%5,c=a*x+b;
    return [`Solve −${a}x + ${b} > ${c}.`,`x < −${x}`,`Subtract ${b}. Then divide by −${a} and reverse the inequality. The strict comparison keeps the endpoint excluded.`,`x > −${x}`,`x ≤ −${x}`,`x < ${x}`];
  },
  "II.B.3": i => {
    const a=2+i%5,b=1+i%4,n=4+i,strict=i%2===0;
    const options=[`Open at ${n} and shade right`,`Closed at ${n} and shade right`,`Open at ${n} and shade left`,`Closed at ${n} and shade left`];
    return [`A container starts with ${b} L and gains ${a} L per minute. Which number line shows t when the volume is ${strict?"greater than":"at least"} ${b+a*n} L?`,options[strict?0:1],`Subtract ${b} and divide by ${a} to get t ${strict?">":"≥"} ${n}. ${strict?"The endpoint is excluded.":"The endpoint is included."}`,...options.filter((_,j)=>j!==(strict?0:1))];
  },
  "II.B.4": i => {
    const a=3+i%7,b=5+i,x=3+i%4,y1=a+b,y2=a*x+b;
    return [`A parking charge has a fixed fee plus a constant hourly rate. One hour costs $${y1} and ${x} hours cost $${y2}. Which equation gives the charge C after h hours?`,`C = ${a}h + ${b}`,`Divide the change $(${y2}−${y1}) by the change in hours ${x-1}. The slope is ${a}; at zero hours subtract one hour's charge from ${y1}, leaving ${b}.`,`C = ${a}h + ${y1}`,`C = ${a}h`,`C = ${a+1}h + ${b}`];
  },
  "II.B.5": i => {
    const a=2+i,b=2+i%5,c=a*b,iMode=i%3;
    const rights=[`${a}x + ${c}`,`${a}x + ${c+1}`,`${a+1}x + ${c}`];
    const options=["All real numbers","No solution","Exactly one solution, x = 0","Exactly one solution, x = 1"];
    return [`How many solutions satisfy ${a}(x + ${b}) = ${rights[iMode]}?`,options[iMode],[`Both sides simplify to ${a}x + ${c}.`,`The x-terms cancel and the unequal constants remain.`,`Subtract ${a}x and ${c} from both sides to get x = 0.`][iMode],...options.filter((_,j)=>j!==iMode)];
  },
  "II.B.6": i => {
    const a=2+i%7,b=5+i,x=4+i%3;
    return [`A line passes through ${mathPair(1,a+b)} and ${mathPair(x,a*x+b)}. What are its slope and vertical intercept?`,`${a} and ${b}`,`Divide the vertical change by the horizontal change to get ${a}. Use y − ${a}x at either point to obtain the starting value ${b}.`,`${a*(x-1)} and ${a+b}`,`${a} and ${a+b}`,`1/${a} and ${b}`];
  },
  "II.C.1": i => {
    const a=i+3,b=3+i%5,n=6+i;
    return [`The first three tile designs contain ${a}, ${a+b}, and ${a+2*b} tiles. The same number is added each time. How many tiles are in design ${n}?`,a+(n-1)*b,`Design 1 starts at ${a}. Add ${b} once for every move to the next design, so there are ${n-1} additions.`,a+n*b,a+(n-2)*b,a+b+n];
  },
  "II.C.2": i => {
    const a=7+i,d=3+i%5,n=15+i;
    return [`Which rule gives term n of the arithmetic sequence ${a}, ${a+d}, ${a+2*d}, … starting at n = 1?`,`${a} + ${d}(n−1)`,`Term 1 needs no change from ${a}. The common difference ${d} is added n−1 times. For term ${n}, this gives ${a+d*(n-1)}.`,`${a} + ${d}n`,`${a} + ${d}(n+1)`,`${a}(n−1) + ${d}`];
  },
  "II.C.3": i => {
    const a=2+i%6,b=7+i;
    return [`A linear table sends x = 1, 4, 8 to y = ${a+b}, ${4*a+b}, ${8*a+b}, respectively. Which rule fits?`,`y = ${a}x + ${b}`,`Over the first interval y changes by ${3*a} while x changes by 3. Use slope ${a} and subtract it from the value at x = 1.`,`y = ${3*a}x + ${b}`,`y = ${a}x + ${a+b}`,`y = ${a}x`];
  },
  "II.C.4": i => {
    const a=4+i,r=2+i%4,mode=i%2;
    return [`A sequence begins ${a}, ${a*r}, ${a*r*r}. It keeps the same multiplier. Which ${mode?"recursive":"explicit"} rule fits when the first term is n=1?`,mode?`Start at ${a}; multiply the previous term by ${r}.`:`${a} × ${r}^(n−1)`,`Each quotient of adjacent terms equals ${r}. The first term has zero multiplication steps.`,...(mode?[`Start at ${r}; multiply by ${a}.`,`Start at ${a}; add ${r}.`,`Start at ${a*r}; multiply by ${r}.`]:[`${a} × ${r}^n`,`${a} + ${r}(n−1)`,`${r} × ${a}^n`])];
  },
  "III.A.1": i => {
    const a=4+i,b=2+i%6,mode=i%3;
    const options=["Line segment","Ray","Line","Pair of lines"];
    return [`A mark follows the horizontal path through ${mathPair(0,b)} and ${mathPair(a,b)}. It ${["stops at both of those points","starts at the first point and continues past the second indefinitely","continues indefinitely beyond both points"][mode]}. What is it?`,options[mode],`${["A segment has two endpoints.","A ray has one endpoint and continues indefinitely in one direction.","A line extends indefinitely in two opposite directions."][mode]}`,...options.filter((_,j)=>j!==mode)];
  },
  "III.A.2": i => {
    const mode=i%3,a=[17+3*i,90,101+3*i][mode],options=["Acute","Right","Obtuse","Straight"];
    return [`A designer starts with a straight angle and cuts off ${180-a}°. How do you classify the remaining angle for design ${i+1}?`,options[mode],`Subtract the cut angle from 180°. The remaining ${a}° is ${options[mode].toLowerCase()}.`,...options.filter((_,j)=>j!==mode)];
  },
  "III.A.3": i => {
    const a=9+i,b=8+i%4,c=3+i%4,d=2+i%3;
    return [`A ${a}-by-${b} rectangle and a ${c}-by-${d} rectangle share an overlapping region of ${d} square units. What total area does their union cover?`,a*b+c*d-d,`Add both areas, then subtract the overlap once since it was counted twice.`,a*b+c*d,a*b+c*d+d,a*b-d];
  },
  "III.A.4": i => {
    const s=5+i,mode=i%3;
    const cases=[
      [`A quadrilateral has four sides of length ${s} and four right angles. Which classification must apply?`,"Square","A square has both four equal sides and four right angles.","Nonrectangular rhombus","Nonsquare rectangle","Quadrilateral with one pair of parallel sides"],
      [`A solid has two congruent ${s}-sided polygon bases and rectangular side faces. What kind of solid is it?`,"Right prism","A right prism has two parallel congruent polygonal bases, joined by perpendicular rectangular faces.","Pyramid","Cone","Cylinder"],
      [`A solid has a ${s}-sided polygon base and triangular side faces that meet at a single point. What kind of solid is it?`,"Pyramid","A pyramid has one polygonal base and triangular faces that meet at the apex.","Right prism","Cylinder","Cone"]
    ];
    return cases[mode];
  },
  "III.A.5": i => {
    const x=3+i,y=2+i%3,m=i%4;
    const options=["Translation two units right and one unit up","Reflection across the y-axis","90° counterclockwise rotation about the origin","Dilation by scale factor 2 about the origin"];
    const points=[[x+2,y+1],[-x,y],[-y,x],[2*x,2*y]];
    return [`Which specified transformation sends ${mathPair(x,y)} to ${mathPair(...points[m])}?`,options[m],`${["Both coordinates are shifted by fixed amounts.","Only the sign of x flips.","A 90° counterclockwise rotation sends (x,y) to (−y,x).","Both coordinates and all lengths double while angles stay the same."][m]}`,...options.filter((_,j)=>j!==m)];
  },
  "III.A.6": i => {
    const a=6+i;
    return [`A chord passes through the center of a circle of radius ${a} cm. What is the chord called and how long is it?`,`Diameter, ${2*a} cm`,`A diameter passes through the center from boundary to boundary and contains two radii.`,`Radius, ${a} cm`,`Diameter, ${a} cm`,`Circumference, ${2*a} cm`];
  },
  "III.B.1": i => {
    const a=2+i,b=a+3,c=b+4;
    return [`A box measures ${a} × ${b} × ${c}. Its net includes both ${a} × ${b} faces and both ${a} × ${c} faces. Which two faces are still required?`,`Two ${b} × ${c} faces`,`Each face size occurs in an opposite matching pair. The remaining pair uses the second and third side lengths.`,`One ${b} × ${c} and one ${a} × ${b} face`,`Two ${c} × ${c} faces`,`Two ${a} × ${a} faces`];
  },
  "III.B.2": i => {
    const scale=1+i%4,a=3*scale,b=4*scale,c=5*scale,l=7+i;
    const lateral=(a+b+c)*l,bases=a*b;
    return [`A right triangular prism is ${l} cm long with a ${a}–${b}–${c} right-triangle base. How many square centimeters are in the full net?`,lateral+bases,`The three rectangles total (${a}+${b}+${c})×${l} = ${lateral}. Two right triangles total ${a}×${b} = ${bases}.`,lateral,lateral+bases/2,lateral+2*bases];
  },
  "III.B.3": i => {
    const w=8+i,l=6+i%4,a=2+i%3,b=1.5+i%2, mode=i%2;
    const correct=mode?w*l-a*b:2*(w+l);
    return [`Cut a ${a}-by-${b} m rectangular corner from a ${w}-by-${l} m rectangle. Find the remaining ${mode?"area in square meters":"perimeter in meters"}.`,correct,`${mode?`Subtract the cutout area ${a}×${b} from ${w}×${l}.`:"The cut replaces two exposed lengths by two equal inset lengths, so the original perimeter remains."}`,correct+b,correct-a,correct+a+b];
  },
  "III.B.4": i => {
    const a=5+i,b=3+i%4,c=.5+i%3,v=a*b*c,sa=2*(a*b+a*c+b*c),mode=i%2;
    return [`A closed rectangular box has dimensions ${a}, ${b}, and ${c} cm. What is its ${mode?"surface area in cm²":"volume in cm³"}?`,mode?sa:v,`${mode?`Add ${a*b}, ${a*c}, and ${b*c} and double to count all opposite faces.`:`Multiply ${a}×${b}×${c} to measure the space inside.`}`,mode?sa/2:v+c,mode?sa+c:2*v,mode?sa+2*b:v+b];
  },
  "III.B.5": i => {
    const k=2+i%4,n=7+i,m=i%3,e=m+1,right=n*k**e;
    return [`A model's every linear dimension is multiplied by ${k}. Its original ${["perimeter","surface area","volume"][m]} is ${n}. What is that measure after scaling?`,right,`Use the ${["first","second","third"][m]} power of the linear scale factor for ${["a length","an area","a volume"][m]}. Multiply ${n} by ${k**e}.`,...mathSequence(4).filter(j=>j!==e).map(j=>n*k**j)];
  },
  "III.B.6": i => {
    const r=6+i,mode=i%2;
    return [`A circle has diameter ${2*r} cm. Find its ${mode?"area in cm²":"circumference in cm"} in terms of π.`,`${mode?r*r:2*r}π`,`The radius is ${r}. Use ${mode?"A = πr²":"C = 2πr"} and retain the measurement units.`,`${mode?2*r:r*r}π`,`${r}π`,`${4*r*r}π`];
  },
  "III.C.1": i => {
    const a=4+i,b=3+i%5,m=i%4;
    const points=[[a,b],[-a,b],[-a,-b],[a,-b]],labels=["I","II","III","IV"];
    return [`Which quadrant contains the point ${mathPair(...points[m])}?`,labels[m],`Read x first and y second. The point lies ${m===0||m===3?"right":"left"} of the y-axis and ${m<2?"above":"below"} the x-axis.`,...labels.filter((_,j)=>j!==m)];
  },
  "III.C.2": i => {
    const a=3+i,b=2+i%5,u=i%3,v=b+i+3;
    return [`Three consecutive vertices of an axis-aligned rectangle are ${mathPair(-a,-b)}, ${mathPair(u,-b)}, and ${mathPair(u,v)}. Where should the last point be plotted?`,mathPair(-a,v),`The missing corner shares its x-coordinate with the first point and its y-coordinate with the third, so all sides are horizontal or vertical.`,mathPair(a,v),mathPair(v,-a),mathPair(-a,-b)];
  },
  "III.C.3": i => {
    const a=5+i,b=3+i%5,w=a+3,h=b+4,mode=i%2;
    return [`Opposite corners of an axis-aligned rectangle are ${mathPair(-a,-b)} and (3, 4). Find the ${mode?"perimeter":"area"}.`,mode?2*(w+h):w*h,`The width is 3−(−${a}) = ${w}, and the height is 4−(−${b}) = ${h}. ${mode?"Add and double the lengths.":"Multiply the perpendicular lengths."}`,mode?w+h:w*h+w,mode?2*w:w*h-h,mode?2*(w+h)+2:w*h+1];
  },
  "III.D.1": i => {
    const m=42+i,end=8+i%7,a=13+i,b=6+i%3,mode=i%3;
    if(mode===0) return [`A train departs at 9:${m} a.m. and arrives at 10:${String(end).padStart(2,"0")} a.m. How many minutes is the ride?`,60-m+end,`Count ${60-m} minutes to 10:00 and add ${end} more.`,100-m+end,end,60-m];
    if(mode===1) return [`A shopper pays $${a}.00 for a bill of $${b}.65. How much change is due?`,(a-b-.65).toFixed(2),`Borrow a dollar as 100 cents. The cents difference is 35, and the whole-dollar difference is ${a-b-1}.`,(a-b-.35).toFixed(2),(a-b+.35).toFixed(2),(a-b).toFixed(2)];
    return [`A backpack holds ${a/10} kg plus a ${b*50} g kit. What is the combined mass in grams?`,a*100+b*50,`Convert kilograms to grams by multiplying by 1,000. Only then add the masses.`,a+b*50,a*100-b*50,a*100+b*500];
  },
  "III.D.2": i => {
    const a=3+i/10,b=12+i/2,c=mathFixed(b-a);
    return [`A marker stretches from the ${a}-cm mark to the ${b}-cm mark. How long is it?`,`${c} cm`,`Subtract the starting scale reading from the ending reading. The object did not start at zero.`,`${b} cm`,`${mathFixed(a+b)} cm`,`${c} mm`];
  },
  "III.D.3": i => {
    const a=11+i,m=i%3;
    const opts=[`${a} cm`,`${a} m`,`${a} mm`,`${a} km`];
    const cases=[
      "a closed pencil case","one side of a small school gym","the diameter of a small button",
      "a short notebook","the width of a basketball court","the thickness of a marker cap",
      "a school ruler","the length of a swimming pool","the width of a small drawer knob",
      "an adult hand's span","the width of a community garden","the diameter of a snap fastener",
      "the height of a picture book","the length of a single tennis court","the width of a small binder clip"
    ];
    return [`Which is a reasonable measurement for ${cases[i]}?`,opts[m],`${opts[m]} matches the scale of a typical object in this context. A meter is 100 centimeters, a centimeter is 10 millimeters, and a kilometer is 1,000 meters.`,...opts.filter((_,j)=>j!==m)];
  },
  "III.D.4": i => {
    const a=4+i,m=i%3,from=["yards","kilometers","centimeters"][m],to=["inches","meters","millimeters"][m],k=[36,1000,10][m];
    return [`Convert ${a} ${from} to ${to}.`,a*k,`There are ${k} ${to} per ${from.slice(0,-1)}. Multiply the number of larger units by that many smaller units.`,a*k/2,a/k,a*k*10];
  },
  "III.D.5": i => {
    const n=2.5+i,m=i%3,from=["quarts","pounds","kilograms"][m],to=["cups","ounces","grams"][m],k=[4,16,1000][m];
    return [`Convert ${n} ${from} to ${to}.`,n*k,`Multiply by ${k} ${to} per ${from.slice(0,-1)} to express the same measurement in smaller units.`,n*k/2,n/k,n*k*2];
  },
  "III.D.6": i => {
    const a=15+i,b=350+20*i,m=i%2;
    return [m?`A recipe combines ${a/10} L and ${b} mL. Give the total in mL.`:`A route is ${a/10} km plus ${b} m. Give the total in meters.`,a*100+b,`Multiply the first measurement by 1,000 ${m?"mL per L":"meters per km"} so the original larger unit cancels. Add the two smaller-unit amounts.`,a+b,a*100-b,a*10+b];
  },
  "III.E.1": i => {
    const school=["library","gym","studio","office","lab"][i%5],n=2+i;
    return [`Which question about the ${school} on day ${n} calls for a distribution because the measurements may vary?`,`How many minutes did each visitor spend in the ${school}?`,`This asks for a collection of measurements that can differ across visitors. A single known time or count does not anticipate that variation.`,`What time did the ${school} first open that morning?`,`What is the room number assigned to the ${school}?`,`How many minutes are there in one hour?`];
  },
  "III.E.2": i => {
    const a=4+i,n=[a,a+1,a+1,a+4,a+5,a+7],options=[a+3,a+2.5,a+1,7],m=i%4;
    const distractors=[a+4,a+6,a+8];
    return [`For ${n.join(", ")}, find the ${["mean","median","mode","range"][m]}.`,options[m],[`The excesses over ${a} sum to 18. Divide by 6 and add the result to ${a}.`,`Average the third and fourth ordered values, ${a+1} and ${a+4}.`,`Only ${a+1} occurs twice.`,`Subtract the minimum ${a} from the maximum ${a+7}.`][m],...distractors];
  },
  "III.E.3": i => {
    const a=4+i,b=a+51,m=i%3;
    const options=["Median","Mean","Mode","Range"];
    const goal=["describe a typical time with little effect from the extreme value","represent the total time as an equal share per observation","find the most frequently observed time"][m];
    return [`Wait times are ${a}, ${a+1}, ${a+1}, ${a+3}, and ${b} minutes. Which summary should be used to ${goal}?`,options[m],`${["The median follows rank, so it is resistant to one extremely long wait.","Only the mean is the sum divided by the number of waits.","Mode identifies the exact value appearing most often."][m]}`,...options.filter((_,j)=>j!==m)];
  },
  "III.E.4": i => {
    const a=3+i,b=a+21,m=i%2;
    return [`A list starts ${a}, ${a+2}, ${a+2}, ${a+6}. An observer ${m?`replaces ${a+6} with ${b}`:`adds ${b}`}. What happens to the mean, median, and range?`,"Mean and range rise; the median stays fixed",`The new high value raises the mean and increases maximum minus minimum. The middle value or middle pair still gives ${a+2}.`,"Mean, median, and range all rise","Only the median rises","Mean rises; median and range both fall"];
  },
  "III.E.5": i => {
    const a=4+i,ds=[a,a+1,a+2,a+2,a+4,a+20];
    return [`Measurements are ${ds.join(", ")}. Which description best captures the pattern?`,`A cluster from ${a} to ${a+4} and one isolated high value`,`Five observations fit into a short interval. The gap from ${a+4} to ${a+20} separates the sixth observation.`,"Two equally large clusters","A symmetric set centered at the maximum","All observations fit in an interval of width 4"];
  },
  "III.E.6": i => {
    const n=18+2*i,context=["school lunch","bus schedules","classroom supplies"][i%3];
    return [`A school wants to estimate all students’ preferences about ${context}. A survey collects responses from ${n} students in the same after-school club. Which change best addresses selection bias?`,"Randomly sample students across the school",`The population is all students. A club-only sample can miss students with different schedules or preferences; sampling across the school improves representation.`,"Ask more questions to the same club","Include everyone in the same club","Collect the same survey from the club a second time"];
  },
  "III.E.7": i => {
    const a=3+i,q1=a+2,q3=a+12+i%4,med=a+5,hi=a+24;
    return [`A five-number summary is ${a}, ${q1}, ${med}, ${q3}, ${hi}. What is the interquartile range?`,q3-q1,`Subtract Q1 from Q3. The result ${q3-q1} measures the spread of the middle half.`,hi-a,q3-med,med-q1];
  },
  "III.F.1": i => {
    const a=3+i,b=4+i%6,c=2+i%4,m=i%3;
    if(m===0) return [`A histogram shows ${a}, ${b}, and ${c} counts in the 0–9, 10–19, and 20–29 bins. How many observations are below 20?`,a+b,`The first two intervals are completely below 20. Add their disjoint frequencies.`,a+b+c,a+b-1,a+b+1];
    if(m===1) return [`A dot plot shows ${a} dots above score 4 and ${b} above score 8. How many observations equal 8?`,b,`Each dot in the stack above 8 represents one record equal to 8.`,a+b,b+1,b-1];
    return [`A boxplot labels the minimum as ${a} and median as ${a+b}, with a third quartile at ${a+b+c}. What does the median marker show?`,`The middle ordered value is ${a+b}.`,`The mark inside the box represents the median. The edges of the box represent Q1 and Q3.`,`The highest value is ${a+b}.`,`Q1 equals the maximum ${a+b}.`,`The range is exactly ${a+b}.`];
  },
  "III.F.2": i => {
    const a=6+i,b=2+i%6,m=i%3;
    if(m===0) return [`A circle graph summarizes ${a} music votes and ${3*a} art votes. What angle should be drawn for music?`,"90°",`The music share is ${a} out of ${4*a}, or 1/4. Multiply that share by 360°.`,"25°","45°","270°"];
    if(m===1) return [`Classes A and B contain ${a} and ${b} readers in September, and ${a+3} and ${b+4} in October. Which double-line plot entries are correct?`,`A: ${a}, ${a+3}; B: ${b}, ${b+4}`,`Keep each group in its own ordered series on shared month and count axes.`,`A: ${a}, ${b}; B: ${a+3}, ${b+4}`,`A: ${a+3}, ${a}; B: ${b+4}, ${b}`,`A: ${a}, ${a+3}; B: ${b+4}, ${b}`];
    return [`A histogram of integer scores has bins ${a}–${a+4} and ${a+5}–${a+9}. Bin ${a}, ${a+4}, ${a+5}, ${a+6}, and ${a+6}. What counts should the bars show?`,"2 and 3",`The first two observations are at or below ${a+4}. The other three are in the next bin. Repeated values count separately.`,"3 and 2","2 and 2","1 and 4"];
  },
  "III.F.3": i => {
    const rows=18+i,m=i%4,options=["Bar graph","Line graph","Scatterplot","Histogram"];
    const tasks=["compare counts in four named activity categories","show the monthly change in an established series","study the pairing of exercise time and heart rate","summarize a continuous set of durations in intervals"];
    return [`A record includes ${rows} observations. Which display best supports the goal to ${tasks[m]}?`,options[m],`${["A bar graph compares distinct categories on one scale.","A line graph shows change along the ordered time axis.","A scatterplot keeps the two numerical measurements paired.","A histogram groups quantitative records into disjoint intervals."][m]}`,...options.filter((_,j)=>j!==m)];
  },
  "III.F.4": i => {
    const a=14+i,m=i%3,ys=[[a,a+3,a+6,a+9],[a,a-2,a-4,a-6],[a,a+3,a+8,a+15]][m];
    const options=["Positive and linear","Negative and linear","Positive and nonlinear","No discernible association"];
    return [`A scatterplot shows x = 1, 2, 3, 4 with y = ${ys.join(", ")}. Which describes the association?`,options[m],`${["The points rise at a constant rate.","The points fall at a constant rate.","Every step rises, but the size of the rise changes."][m]}`,...options.filter((_,j)=>j!==m)];
  },
  "III.F.6": i => {
    const a=10+i,b=2*a,mode=i%2;
    if(mode===0) return [`A graph compares ${a} readers out of ${2*a} in group A with ${b} readers out of ${5*a} in group B. Which group has the higher relative frequency?`,"Group A by 10 percentage points",`The proportions are 1/2 = 50% and 2/5 = 40%. The larger raw count does not imply the larger rate.`,"Group B by 10 percentage points","Group B by 50 percentage points","The rates match"];
    return [`Bars of heights ${a} and ${2*a} are drawn on an axis starting at ${a-1}. What effect does that baseline have?`,`It makes the taller bar look ${a+1} times as long instead of twice as long.`,`Displayed lengths are ${a}−${a-1}=1 and ${2*a}−${a-1}=${a+1}. A zero baseline would preserve the ratio of the counts.`,"It preserves the visual ratio of the counts.","It makes the two bars appear equal in length.","It converts counts to relative frequencies."];
  },
  "III.G.1": i => {
    const a=4+i,b=3+i%5,c=2+i%4,total=a+b+c;
    return [`An equally divided spinner has ${a} oak, ${b} pine, and ${c} maple sectors. What is P(pine or maple)?`,`${b+c}/${total}`,`The two colors have disjoint outcomes. Add their sector counts and divide by all ${total} equally likely sectors.`,`${b}/${total}`,`${b+c-1}/${total}`,`${total}/${total}`];
  },
  "III.G.2": i => {
    const hits=10+i,total=46+2*i,mode=i%2;
    return [`In ${total} rolls of a fair die, a six appeared ${hits} times. What is the experimental probability of ${mode?"not getting a six":"getting a six"}?`,`${mode?total-hits:hits}/${total}`,`Experimental probability uses observed counts. ${mode?`There were ${total}−${hits} rolls that were not six.`:`There were ${hits} observed sixes.`}`,`${mode?hits:total-hits}/${total}`,mode?"5/6":"1/6",`${(mode?total-hits:hits)-1}/${total}`];
  }
};

// Related tasks vary the representation or decision within compound skills.
const praxis5003SkillApplications = {
  "I.A.1": i => {
    const a=3+i%5,b=2+i%6,c=4+i%5;
    return [`Write ${a}×10³ + ${b}×10 + ${c}/1000 in standard notation.`,
      (1000*a+10*b+c/1000).toFixed(3), `Use the thousands, tens, and thousandths places. Fill all vacant places with zeros.`,
      (1000*a+100*b+c/1000).toFixed(3),(1000*a+10*b+c/100).toFixed(3),(100*a+10*b+c/1000).toFixed(3)];
  },
  "I.A.2": i => {
    const a=4+i,b=i%7+1;
    return [`How many hundredths are equivalent to ${a} tenths and ${b} hundredths?`,10*a+b,
      `Trade each tenth for ten hundredths and include the original ${b} hundredths.`,a+b,10*a,100*a+b];
  },
  "I.A.6": i => {
    const a=4+i,b=23+i%5;
    const shown=`${a}.${b}5`;
    return [`Round ${shown} to the nearest hundredth using the usual school rule for ties.`,`${a}.${b+1}`,
      `The thousandths digit is 5. This places the number exactly between two hundredths. Select the larger endpoint.`,
      `${a}.${b}`,`${a}.${b+2}`,shown];
  },
  "I.B.2": i => {
    const a=17+i,b=5+i%7;
    return [`Which situation uses ${a+b} − ${a} as a missing-part calculation?`,
      `There are ${a+b} tiles in one bag and ${a} are blue. Find the number that are not blue.`,
      `The total and one part of one set are known. The difference gives the other part.`,
      `One bag contains ${a+b} tiles and another has ${a}. Find the total of both bags.`,
      `There are ${a+b} tiles in one bag. Pack ${a} per smaller bag to find the number of complete bags.`,
      `One tile design has ${a+b} pieces and a second has ${a}. Find how many more the first design has.`];
  },
  "I.B.12": i => {
    const a=2+i%3,b=3+i%4,x=6+i,y=10+i;
    return [`A unit grid has ${y} rows and ${x} columns. Shade ${a}/${x} in one direction and ${b}/${y} in the other. How many cells are in the overlap?`,a*b,
      `In the product model, count only cells in both shadings. Each of the ${b} selected rows contributes ${a} selected cells.`,a*y,x*b,a*b+1];
  },
  "I.B.15": i => {
    const a=4+i,b=3+i%6;
    return [`How should −${a}/${b*(a+1)} be classified?`,"Rational and not an integer",
      `It is a quotient of two integers with a nonzero denominator. Its magnitude is strictly between 0 and 1, so it cannot be an integer.`,
      "Integer and rational","Integer and not rational","Irrational and not an integer"];
  },
  "I.B.16": i => {
    const n=12+i*2+0.5;
    return [`Convert ${n}% to a decimal.`,String(mathFixed(n/100,3)),
      `The rate is ${n} per 100. Divide by 100 and retain the fractional hundredth.`,String(n/10),String(n),String(n*100)];
  },
  "I.C.4": i => {
    const a=3+i%5,b=7+i,m=2+i%3;
    return [`A mixture requires ${a} cups of concentrate per ${b} cups of water. How much concentrate is needed for ${b*m} cups of water?`,a*m,
      `The water quantity is multiplied by ${m}. Multiply the concentrate quantity by the same factor to preserve the ratio.`,a+b*m,a+(b*m-b),b*m];
  },
  "I.C.5": i => {
    const a=3+i%6,b=4+i;
    return [`A rate graph includes (0,0), (1,${a}), and (${b},${a*b}). Which additional point fits the proportional graph?`,mathPair(2,a*2),
      `The constant of proportionality is ${a} units of y per unit of x. At x=2, y must be ${a*2}.`,mathPair(0,a),mathPair(2,2+a),mathPair(2,a*b)];
  },
  "II.C.1": i => {
    const a=4+i,b=[1,2,3,4][i%4],n=4*a+b;
    const shapes=["Circle","Triangle","Square","Star"];
    return [`A border repeats circle, triangle, square, star in that order. Which shape is at position ${n}?`,shapes[b-1],
      `There are ${a} complete sets of four followed by ${b} more places. Use the ${b}th shape of the repeating block.`,...shapes.filter((_,j)=>j!==b-1)];
  },
  "III.A.1": i => {
    const a=3+i,b=4+i%7;
    return [`Which pair of lines is perpendicular and meets at ${mathPair(a,b)}?`,
      `x = ${a} and y = ${b}`,`The first line is vertical and the second is horizontal. Their intersection is a right angle at the given point.`,
      `x = ${a} and x = ${b+20}`,`y = ${b} and y = ${a+20}`,`x = ${a+1} and y = ${b}`];
  },
  "III.A.3": i => {
    const a=7+i,b=4+i%5,h=2,m=a-2;
    return [`A step-shaped solid has a ${a} × ${b} × ${h} lower layer and a ${m} × ${b} × 3 top layer. Find its volume.`,a*b*h+m*b*3,
      `Multiply the three dimensions of each layer separately. The two prisms share only a face, so add both volumes.`,a*b*5,m*b*5,a*b*h];
  },
  "III.B.1": i => {
    const a=2+i,b=a+2,c=a+5;
    return [`A rectangular prism's side strip contains ${a}×${c}, ${b}×${c}, ${a}×${c}, ${b}×${c} faces. Where could two ${a}×${b} end faces go?`,
      `One above and one below a ${b}×${c} face, matching the ${b}-unit edges`,
      `The strip closes around the four sides. One end face must close each end, and the lengths on the joined edges must match.`,
      `Both above adjacent faces, matching any available edges`,`One above the first face with its ${b}-unit edge on that face's ${a}-unit edge`,`Both below separate faces to cap opposite ends`];
  },
  "III.D.1": i => {
    const a=2+i,b=425+i*40;
    return [`A pitcher has ${a} L of water and ${b} mL is poured out. How much remains in milliliters?`,a*1000-b,
      `Convert the starting capacity to milliliters using 1,000 mL per liter. Subtract the amount used in those same units.`,a*1000+b,a*1000,a*100-b];
  },
  "III.E.7": i => {
    const a=2+i,n=a+30;
    return [`Replace the last value in ${a}, ${a+1}, ${a+2}, ${a+3}, ${a+4}, ${a+5}, ${a+6} with ${n}. What happens to the median and mean?`,
      `Median stays at ${a+3}; mean increases`,`The fourth ordered value stays put. The sum rises by ${n-a-6} with the same number of observations, so the mean rises.`,
      `Median stays at ${a+3}; mean decreases`,`Median increases; mean stays unchanged`,`Median and mean both remain unchanged`];
  }
};

// These cases retain the skill's 15 question slots while changing the work
// candidates do across them. Exhibit functions run when a question is shown.
const praxis5003VariedItems = {
  "I.B.1": i => {
    const version = Math.floor(i / 5);
    const a = 12 + 3*version, b = 4 + version, extra = 6 + 2*version;
    switch (i % 5) {
      case 0:
        return [`A school orders ${b} boxes of ${a} pencils. It sets aside ${extra} pencils for the office and splits the rest among two classes. How many pencils does each class get?`,
          (a*b-extra)/2,`First find ${a*b} pencils. Remove ${extra} once from that total, then divide the remaining ${a*b-extra} by two.`,a*b/2-extra,(a*b+extra)/2,a*b-extra];
      case 1:
        return [`A garden path is ${4+version} m long. A crew lays ${3+version} tiles of length 3/4 m end to end. How much length is uncovered?`,
          `${mathFraction(4*(4+version)-3*(3+version),4)} m`,
          `The tiles cover ${3+version} × 3/4 m. Express the whole path in fourths of a meter and subtract the covered length.`,
          `${mathFraction(3*(3+version),4)} m`,`${3+version} m`,`${mathFraction(4*(4+version)-3,4)} m`];
      case 2:
        return [`A pottery studio has $${a*b+2} for materials. Clay costs $${a} per bag and glaze costs $${extra}. Which expression gives the largest number of whole clay bags the studio can buy after paying for glaze?`,
          `Round (${a*b+2} − ${extra}) ÷ ${a} down`,
          "Subtract the fixed glaze cost from the total dollars. Divide by dollars per bag to obtain bags, then round down to stay within budget.",
          `Round (${a*b+2} − ${extra}) ÷ ${a} up`,`Round (${a*b+2} + ${extra}) ÷ ${a} down`,`Round (${a*b+2} ÷ ${a}) − ${extra} down`];
      case 3:
        return [`A coach buys ${b} tickets for $${a} each. A $${extra} group discount applies once to the purchase. A student writes ${b} × (${a} − ${extra}). What does this expression get wrong?`,
          "It subtracts the discount once per ticket.",
          `Multiplying distributes to both terms, so the expression subtracts ${b} × ${extra}. The group discount should be subtracted once from ${b} × ${a}.`,
          "It adds the discount to the payment.","It subtracts only part of the discount.","It treats the ticket count as the ticket price."];
      default: {
        const used = 3.5+version, added = 1.25+version, end = 8+version;
        return [`A container held an unknown amount. After ${used} kg was used and ${added} kg was added, it held ${end} kg. What was the starting amount?`,
          `${end-added+used} kg`,`Work backward. Undo the addition by subtracting ${added}, then undo the removal by adding ${used}.`,
          `${end+added-used} kg`,`${end+added+used} kg`,`${end-added-used} kg`];
      }
    }
  },
  "III.F.5": i => {
    const version = Math.floor(i/5);
    const contexts = ["Minutes to Pack an Order","Heights of Seedlings (cm)","Minutes to Complete a Puzzle"];
    const context = contexts[version];
    const bins = ["0–4","5–9","10–14","15–19","20–24"];
    const left = [2,4+version,3,0,1];
    const right = [0,2,5+version,3,0];
    const pair = () => mathHistogramPair(context,bins,["Group A",left],["Group B",right],7);
    const box = () => mathBoxplots(context,[["Group A",[0,4,8+version,12,20]],["Group B",[2,6,10+version,12,18]]],"");
    switch (i % 5) {
      case 0:
        return [`In the ${context.toLowerCase()} boxplots, which comparison of the middle halves is supported?`,
          "Group A's middle half spans 2 more units.", "A's IQR is 12 − 4 = 8. B's IQR is 12 − 6 = 6. Their difference is 2 units.",
          "Group B's middle half spans 2 more units.","Both middle halves span 8 units.","Both middle halves span 6 units.",box];
      case 1:
        return [`In the ${context.toLowerCase()} histograms, which display gives evidence of an isolated upper-bin observation?`,
          "Group A, because one upper observation follows an empty bin.",
          "Group A has a count of zero in 15–19 and one in 20–24. The gap distinguishes the upper observation from the main cluster.",
          "Group B, because its middle bin is tallest.","Group A, because its first occupied bin is lowest.","Group B, because its highest occupied bin has three records.",pair];
      case 2:
        return [`What can the ${context.toLowerCase()} histograms support about the most frequent interval?`,
          "Group A peaks in 5–9 and Group B peaks in 10–14.",
          "Find the tallest bar in each display. A's tallest is in 5–9 and B's is in 10–14. Neither figure identifies the most frequent exact value.",
          "Group A peaks in 10–14 and Group B peaks in 5–9.","Both groups peak in 10–14.","Both groups peak in 5–9.",pair];
      case 3:
        return [`Using the ${context.toLowerCase()} boxplots, how would you answer a claim that the group with the higher median has the wider overall range?`,
          "Group B has the higher median, while Group A has the wider range.",
          "Compare the median lines for center, then subtract the endpoints for range. A's range is 20. B's range is 18 − 2 = 16.",
          "Group B has both the higher median and the wider range.","Group A has both the higher median and the wider range.","Group A has the higher median, while Group B has the wider range.",box];
      default:
        return [`On the ${context.toLowerCase()} histograms, which claim about both samples can you verify?`,
          "The two samples have equal sizes.",
          `Add all frequencies for each group. Each sample contains ${10+version} observations. Equal sample sizes do not establish equal means or medians.`,
          "The two samples have the same median.","The two samples have the same minimum.","The two samples have the same mean.",pair];
    }
  },
  "II.B.4": i => {
    const rate = 2 + i/5, starting = 4 + 2*i/5;
    const value = hour => starting + rate*hour;
    const exhibit = () => mathChart("Equipment Rental","Time (hours)","Total cost (dollars)",[0,1,2,3,4],
      Array.from({length:value(4)/2+1},(_,index)=>2*index),
      [["Cost",Array.from({length:5},(_,hour)=>[hour,value(hour)]),true]],"The plotted line represents the total rental cost.");
    return [`Use the equipment-rental graph marked Form ${i/5+1} to select a model and the cost for 5 hours.`,
      `C = ${rate}h + ${starting}; $${value(5)}`,
      `The vertical intercept is $${starting}. From zero to two hours the cost rises by $${2*rate}, so the rate is $${rate} per hour. Substitute 5 for h.`,
      `C = ${starting}h + ${rate}; $${5*starting+rate}`,`C = ${rate}h; $${5*rate}`,`C = ${rate}h + ${starting}; $${value(4)}`,exhibit];
  },
  "III.F.1": i => {
    if (i===0) return ["Use the two travel-time boxplots. Which group has the greater range?",
      "Group B by 4 minutes.","Range comes from the whisker endpoints. B spans 0 to 20 and A spans 2 to 18. The boxes measure IQR.",
      "Group A by 4 minutes.","Group B by 2 minutes.","Both span 16 minutes.",
      () => mathBoxplots("Travel Times (Minutes)",[["Group A",[2,4,8,10,18]],["Group B",[0,6,8,14,20]]],"")];
    if (i===5) return ["The bar graph shows students' first choices. What share chose Art or Drama?",
      "7/20","Add 4 and 3 favorable votes. Divide by the total across all four categories: 20.","7/13","4/20","3/7",
      () => mathBarChart("First Choices",["Art","Drama","Music","Sports"],[["Votes",[4,3,5,8]]],"",8,0,false,false)];
    return ["Compare the two graphs. Which statement correctly connects a mark to what it measures?",
      "The scatterplot has two different survey ratings at a wait of 10 minutes.",
      "Two scatterplot marks share x = 10 and have ratings 2 and 4. The connected line tracks counts in sequence, and its middle point represents Day 2.",
      "The scatterplot shows that 10 people gave a rating of 4.","The line graph has two different counts on Day 2.","The line segment represents two different measurements on one visitor.",
      () => `<div class="math-exhibit-pair">${mathChart("Visitor Counts by Day","Day","Count",[1,2,3],[0,2,4,6,8],[["Count",[[1,4],[2,8],[3,6]],true]],"")}
        ${mathChart("Wait and Survey Rating","Wait (minutes)","Rating",[0,5,10,15],[0,1,2,3,4,5],[["Surveys",[[5,3],[10,2],[10,4],[15,1]],false]],"")}</div>`];
  },
  "III.F.2": i => {
    if (i === 3) return ["Which stack heights correctly construct a dot plot of 4, 4, 5, 7, 7, 7?",
      "Two above 4, one above 5, and three above 7.",
      "Each mark represents one observation at its exact value. Repeated observations stack at the same position.",
      "Two above 4, three above 5, and one above 7.", "One above each integer from 4 to 9.", "One above 4, one above 5, and one above 7."];
    if (i === 8) return ["Which set of points preserves the records (1 hour, 8 pages), (2 hours, 11 pages), (2 hours, 14 pages), and (3 hours, 16 pages)?",
      "(1, 8), (2, 11), (2, 14), (3, 16)", "Each record gives one point with hours first and pages second. Both points at 2 hours belong in the plot.",
      "(1, 8), (2, 25), (3, 16)", "(8, 1), (11, 2), (14, 2), (16, 3)", "(1, 8), (2, 11), (3, 14), (4, 16)"];
    if (i === 0) return ["Which ordered set of sector angles correctly represents the three categories in the table?",
      "162°, 126°, 72°", "The counts total 20. Multiply 9/20, 7/20, and 4/20 by 360°. The resulting angles total 360°.",
      "180°, 108°, 72°", "162°, 72°, 126°", "90°, 70°, 40°",
      () => depthTable(["Museum Visits",["Location","Visits"],[["Science","9"],["History","7"],["Art","4"]]])];
    if (i === 5) return ["The dashed position belongs to Library B for Biographies. The source record gives B five biographies. How should you complete the graph?",
      "Add a bar of height 5 beside the other Biographies bar.", "Keep each library's count in its own series. Put B's bar next to A's at the Biographies position on the shared count scale.",
      "Raise A's Biographies bar by 5.", "Add a separate fourth category labeled Biographies B.", "Place a point at 5 and join it to the two library series.",
      () => mathBarChart("Books Displayed by Library",["Fiction","Science","Biographies"],[["Library A",[7,4,3]],["Library B",[5,6,null]]],"",8,0,false,false)];
    return ["Which count belongs in the missing histogram interval? Exactly 15 belongs to the interval beginning at 15.",
      "3 records", "The interval [10, 15) includes 10, 12, and 14. The endpoint 15 goes into [15, 20), so each record counts once.",
      "4 records", "2 records", "5 records",
      () => mathBarChart("Recorded Times: 4, 5, 9, 10, 12, 14, 15, 18 Minutes",["[0, 5)","[5, 10)","[10, 15)","[15, 20)"],[["Frequency",[1,2,null,2]]],"",5,0,true)];
  },
  "III.F.4": i => {
    const kinds = ["negative linear","no discernible association","nonlinear U-shaped"];
    const points = [[[0,9],[1,7],[2,5],[3,3],[4,1]],[[0,2],[0,8],[1,5],[2,2],[2,8],[3,5],[4,2],[4,8]],[[0,9],[1,4],[2,2],[3,4],[4,9]]];
    const version = i/5;
    const options = [...kinds,"positive linear"];
    const contexts = ["Sensor Output","Reading Scores","Distance to a Reference Point"];
    return [`Which association best describes the plotted ${contexts[version].toLowerCase()} data?`,kinds[version],
      ["A straight downward line fits the points. As x increases by one, y falls by two.","High and low observations repeat across the x-range. The cloud lacks a directional or curved pattern.","The points fall toward the middle and then rise. A straight line misses this systematic pattern."][version],
      ...options.filter((_,j)=>j!==version),
      () => mathChart(contexts[version],"Input","Output",[0,1,2,3,4],[0,2,4,6,8,10],[["Measurements",points[version],false]],"")];
  },
  "III.F.6": i => {
    const n = 8+i;
    return [`The square-symbol chart for a ${["food drive","library","science fair"][i/5]} is meant to encode counts by area. Which corrected side preserves the ratio if the smaller side stays at 2 units?`,
      "4 units",`The larger count is four times ${n}. Quadrupling the area requires doubling the side length. The draft's side of 8 produces 16 times the area.`,
      "8 units","6 units","2.5 units",() => mathSymbolComparison("Draft Counts",n,4*n,2,8)];
  }
};

// Target the decisions that repeated calculation variants can miss.
const praxis5003TransferItems = {
  "I.B.1": {
    2: ["Use the inventory table. The usable shells are divided among four trays. Which expression gives the shells per tray?",
      "(3 × 17 + 5 − 8) ÷ 4", "Multiply to find the shells in the three bags. Add the loose shells, remove the unusable shells once, and divide the usable total by four.",
      "3 × (17 + 5 − 8) ÷ 4", "(3 × 17 + 5) ÷ 4 − 8", "(3 × 17 − 5 + 8) ÷ 4",
      () => depthTable(["Shell Inventory",["Record","Count"],[["Bags","3"],["Shells per Bag","17"],["Loose Shells","5"],["Unusable Shells in All","8"]]])],
    7: ["A diver moves down 1.5 meters each minute for four minutes, then rises 2.25 meters. Which expression gives the signed change from the starting point?",
      "4(−1.5) + 2.25", "Use a negative change for descending, multiply by the elapsed time, and then add the one upward change. The diver ends 3.75 meters below the starting point.",
      "4(−1.5 + 2.25)", "4(1.5) − 2.25", "(−1.5 + 2.25) ÷ 4"]
  },
  "II.B.4": {
    2: ["A classmate reads the table and models the remaining paint as P = −3t + 15. Which revision matches the data?",
      "P = −3t + 18", "The paint falls by 3 L per hour. At t = 0, the table gives 18 L. The 15 L observation occurs at hour 1.",
      "P = 3t + 18", "P = −6t + 18", "P = −3t",
      () => depthTable(["Paint Remaining",["Hours","Liters"],[["0","18"],["1","15"],["3","9"]]])],
    7: ["Two straight lines have the same positive slope. Line A begins at 2, and Line B begins at 5. How do their values compare for a shared input?",
      "Line B is 3 units higher at every shared input.", "The initial values differ by 3. Equal slopes mean the lines gain the same amount for each equal input change, so the difference remains 3.",
      "Line B gains 3 more units for each step.", "Line A catches Line B after three steps.", "Line B is always 2.5 times Line A."]
  },
  "III.F.1": {
    2: ["A dot plot and histogram show the same whole-number scores. The 5–9 histogram bar has height 7. Which claim can the dot plot verify directly?",
      "Exactly two observations were 8.", "A stack of two at exactly 8 verifies the count at 8. The 5–9 bar only retains the combined frequency for that interval.",
      "Exactly seven observations were 8.", "The median of the full dataset was 8.", "No observations were below 5.",
      () => mathChart("Dot Plot for Scores 5–9","Score","Stack position",[5,6,7,8,9],[0,1,2],
        [["Records",[[5,1],[6,1],[6,2],[7,1],[8,1],[8,2],[9,1]],false]],"The plot shows only the scores in this interval.")],
    7: ["A circle graph sector covers 90° of a survey with 48 responses. A bar graph shows 10 responses for another category. How many more responses does the circle’s 90° category represent?",
      "2 responses", "90° is one fourth of the whole circle. One fourth of 48 is 12, which is two more than 10.",
      "8 responses", "12 responses", "38 responses"]
  },
  "III.F.2": {
    2: ["Which instruction repairs this double-line graph? At month 2 both classes have data, but the blue series jumps straight from month 1 to month 3.",
      "Plot the missing blue point at (2, 6) and reconnect the blue series through it.", "The source record gives 6 for blue and 4 for gold at month 2. Plot both series at the same month on a common scale and connect points within their own series.",
      "Connect the two blue endpoints through the gold point at month 2.", "Move the gold point to height 6 and leave the blue line unchanged.", "Move the missing blue value to month 3 so its line has two endpoints.",
      () => depthTable(["Monthly Counts",["Month","Blue","Gold"],[["1","3","5"],["2","6","4"],["3","4","7"]]])],
    7: ["A class redraws a circle graph after all three original category counts double. The total also doubles. What should change in the graphic if it represents shares?",
      "Keep each sector angle and update the count labels.", "Each ratio doubles in the numerator and denominator, leaving the proportions and the angles unchanged.",
      "Double each sector angle and update all labels.", "Halve each sector angle to offset the doubled counts.", "Give all three categories equal angles because they grew alike."]
  },
  "III.F.4": {
    2: ["Two scatterplots both trend upward. In the first, points cluster near a straight line. In the second, points are spread widely around an upward tendency. What differs?",
      "The first has a stronger positive linear association.", "Direction is upward in both plots. Strength describes how tightly the points cluster around the trend. It is separate from the sign of the trend.",
      "The first has a negative association because its dots are closer.", "The second must have a larger positive slope.", "The second has no association because its points are spread out."],
    7: ["A scatterplot connects weekly practice time with reading scores. Its upward trend is strong. What conclusion is warranted from the graph alone?",
      "Higher scores tend to occur with more practice time in these observations.", "The graph shows an association in the observed records. Without information about other influences or a suitable experimental design, the plot does not establish cause.",
      "Adding one hour of practice will raise every learner’s score.", "All high-scoring learners practiced longer than every low scorer.", "Higher scores caused students to practice more."]
  },
  "III.F.5": {
    2: ["A school compares two wait-time boxplots. Group A has median 8 and upper quartile 12. Group B has median 10 and upper quartile 11. Can you conclude that every Group B wait exceeds every Group A wait?",
      "No. The quartile information is compatible with overlapping waits.", "Medians compare typical positions. Group A’s upper quartile lies above Group B’s median, so the summaries do not separate the groups.",
      "Yes. Group B has the higher median.", "Yes. Group B has the lower upper quartile.", "No. The groups must have identical ranges.",
      () => mathBoxplots("Wait Times (Minutes)", [["Group A",[3,6,8,12,16]],["Group B",[5,7,10,11,15]]], "")],
    7: ["A teacher wants to compare two sets of observations. One histogram uses 5-minute bins and the other uses 10-minute bins. What should the teacher do before comparing their peaks by bar heights?",
      "Replot both using the same bin boundaries and a common vertical scale.", "Widths and boundaries affect how many records land in each bar. Using common intervals and a common scale makes the peaks directly comparable.",
      "Double each count from the 5-minute histogram.", "Compare just the tallest bars because bin width does not affect peaks.", "Relabel the 10-minute bars without moving any observations.",
      () => `<div class="math-exhibit-pair">${mathBarChart("Group A · Five-Minute Bins",["0–4","5–9","10–14","15–19"],[["Frequency",[2,5,4,1]]],"",10,0,true,false)}
        ${mathBarChart("Group B · Ten-Minute Bins",["0–9","10–19"],[["Frequency",[9,3]]],"",10,0,true,false)}</div>`]
  },
  "III.F.6": {
    2: ["A school uses circle symbols for 25 and 100 votes. The smaller circle has radius 3 mm. Which radius keeps the areas proportional to the counts?",
      "6 mm", "The count ratio is 100/25 = 4. Circle area is proportional to the square of the radius. A radius twice as large gives four times the area.",
      "12 mm", "9 mm", "4 mm"],
    7: ["A chart compares 30 of 50 students in Class A with 42 of 70 in Class B. Which revision lets the reader compare participation fairly?",
      "Plot 60% for both classes on the same percent scale.", "Divide each participating count by its own class total. Both produce 0.6. The class with the greater raw count also has more students.",
      "Plot 30 and 42 on separate axes, each starting at its own minimum.", "Plot 30/70 for A and 42/50 for B.", "Combine the classes and give each class a 72/120 bar."]
  }
};

const praxis5003SkillQuizCache = new Map();

function praxis5003SkillQuiz(id) {
  const varied = praxis5003VariedItems[id];
  const generate = praxis5003SkillGenerators[id] || varied;
  if (!generate) return [];
  if (!praxis5003SkillQuizCache.has(id)) {
    const items = mathSequence(15).map(index => {
      const application = varied || praxis5003SkillApplications[id];
      const usesApplication = index % 5 === 0 || (id === "III.F.2" && (index === 3 || index === 8));
      const transferItem = praxis5003TransferItems[id]?.[index];
      const [prompt, correct, explanation, first, second, third, exhibit] = transferItem ?? (application && usesApplication ? application(index) : generate(index));
      const wrong = [first, second, third];
      return {
        ...praxis5003Choice(id, prompt, correct, explanation, ...wrong.map(option => [option, "Review the worked reasoning for this problem."])),
        exhibit,
        id: "5003-skill-" + id + "-" + (index + 1),
        family: "5003-skill-" + id + "-" + (index % 5)
      };
    });
    praxis5003SkillQuizCache.set(id, items);
  }
  return praxis5003SkillQuizCache.get(id);
}

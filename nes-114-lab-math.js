"use strict";

const nes114MathLabs = {
  groups: {
    title:"Build Equal Groups",
    controls:[nes114LabChoice("Number in the collection",[17,20,23,24,29,32],2),
      nes114LabChoice("Groups or group size",[3,4,5,6,7,8],3),
      nes114LabChoice("Division meaning",[[0,"Pack known-size groups"],[1,"Share among a known number of groups"]])],
    model([total, n, sharing]) {
      const quotient = Math.floor(total/n), extra = total%n;
      const groups = sharing ? n : quotient, size = sharing ? quotient : n;
      const graphic = `<div class="nes114-lab-groups">${Array.from({length:groups},()=>nes114LabCells(size,Array(size).fill("marked"))).join("")}
        ${extra ? `<div><span>Left over</span>${nes114LabCells(extra,Array(extra).fill("contrast"))}</div>` : ""}</div>`;
      const summary = sharing
        ? `Sharing ${total} among ${n} groups gives ${quotient} in each group and ${extra} left over.`
        : `Packing ${total} in groups of ${n} makes ${quotient} full groups with ${extra} left over. If every object needs space, reserve ${quotient + Number(extra>0)} groups.`;
      return {graphic,summary};
    }
  },
  jumps: {
    title:"Break a Number-Line Jump Apart",
    controls:[nes114LabChoice("Starting number",[27,38,46,58,69],1),nes114LabChoice("Amount to add",[7,16,24,32],1),
      nes114LabChoice("Strategy",[[0,"Cross the next ten"],[1,"Add tens first"]])],
    model([start, add, method]) {
      const first = method ? Math.floor(add/10)*10 : Math.min(add,10-(start%10));
      const middle=start+first, last=start+add, second=add-first;
      const summary=`Start at ${start}. Add ${first} to reach ${middle}, then add ${second} to reach ${last}. The two jumps add to ${add}.`;
      return {summary,graphic:nes114LabPath([start,`+${first}`,middle,`+${second}`,last])};
    }
  },
  wholePlace: {
    title:"Build a Place-Value Partition",
    controls:[nes114LabChoice("Starting tens",[2,3,4,5,6,7],3),
      nes114LabChoice("Starting ones",[0,2,5,9],1),
      nes114LabChoice("Exchange",[[0,"Use standard grouping"],[1,"Exchange one ten for ten ones"]])],
    model([tens,ones,trade]) {
      const rods=tens-trade, units=ones+10*trade;
      const graphic=`<div class="nes114-lab-groups">${Array.from({length:rods},()=>nes114LabCells(10,Array(10).fill("marked"))).join("")}</div>
        ${nes114LabCells(10,Array(units).fill("contrast"))}`;
      return {graphic,summary:`${rods} tens and ${units} ones make ${10*tens+ones}. An exchange changes the grouping while keeping the total value.`};
    }
  },
  equivalents: {
    title:"Partition the Same Fraction Bar",
    controls:[nes114LabChoice("Fraction shown",[[0,"1/2"],[1,"2/3"],[2,"3/4"],[3,"4/5"]],1),
      nes114LabChoice("Pieces made from each original section",[1,2,3,4],1)],
    model([selection,factor]) {
      const [num,den]=[[1,2],[2,3],[3,4],[4,5]][selection];
      const fill=(a,b)=>nes114LabCells(b,Array.from({length:b},(_,i)=>i<a?"marked":""));
      return {graphic:`<div class="nes114-lab-compare"><div>Original ${num}/${den}${fill(num,den)}</div>
        <div>Partitioned ${num*factor}/${den*factor}${fill(num*factor,den*factor)}</div></div>`,
        summary:`${num}/${den} = ${num*factor}/${den*factor}. Dividing each original piece into ${factor} equal ${factor===1?"piece":"pieces"} changes the count and unit size but keeps the same shaded endpoint.`};
    }
  },
  decimalGrid: {
    title:"See a Decimal as Hundredths",
    controls:[nes114LabChoice("Tenths",[0,1,2,3,4,5,6,7,8,9],6),
      nes114LabChoice("Extra hundredths",[0,1,2,3,4,5,6,7,8,9],4)],
    model([t,h]) {
      const n=10*t+h;
      return {graphic:nes114LabCells(10,Array.from({length:100},(_,i)=>i<10*t?"marked":i<n?"contrast":"")),
        summary:`${t} tenths and ${h} hundredths make ${n} hundredths: ${(n/100).toFixed(2)} = ${n}/100 = ${n}% of one whole.`};
    }
  },
  fractionArea: {
    title:"Shade Two Fractions and Find Their Overlap",
    controls:[nes114LabChoice("First fraction",[[0,"1/2"],[1,"2/3"],[2,"3/4"]],2),
      nes114LabChoice("Second fraction",[[0,"1/2"],[1,"2/3"],[2,"3/5"]],1)],
    model([a,b]) {
      const [x,w]=[[1,2],[2,3],[3,4]][a], [y,h]=[[1,2],[2,3],[3,5]][b];
      const cells=Array.from({length:w*h},(_,i)=>{
        const left=i%w<x, top=Math.floor(i/w)<y;
        return left && top ? "overlap" : left ? "marked" : top ? "contrast" : "";
      });
      return {graphic:nes114LabCells(w,cells),summary:`Shade ${x} of ${w} columns and ${y} of ${h} rows. The intersection covers ${x*y} of ${w*h} equal cells, so ${x}/${w} × ${y}/${h} = ${x*y}/${w*h}.`};
    }
  },
  commonUnits: {
    title:"Add and Subtract Using the Same Fraction Unit",
    controls:[nes114LabChoice("Operation",[[0,"Add"],[1,"Subtract"]]),
      nes114LabChoice("Second amount",[[0,"1/3"],[1,"1/4"],[2,"1/6"]])],
    model([subtract,choice]) {
      const b=[3,4,6][choice], common=b===3?6:b;
      const x=common/2, y=common/b, result=x+(subtract?-y:y);
      return {graphic:`<div class="nes114-lab-compare">
        ${[[x,"1/2"],[y,`1/${b}`],[result,"Result"]].map(([n,label])=>
          `<div>${html(label)}${nes114LabCells(common,Array.from({length:common},(_,i)=>i<n?"marked":""))}</div>`).join("")}</div>`,
        summary:`Rename 1/2 as ${x}/${common} and 1/${b} as ${y}/${common}. Then ${subtract?"subtract":"add"} the counts of ${common===4?"fourths":"sixths"} to get ${result}/${common}.`};
    }
  },
  batches: {
    title:"Build Equivalent Ratios",
    controls:[nes114LabChoice("Batch size",[[0.5,"Half a batch"],[1,"One batch"],[2,"Two batches"],[3,"Three batches"]],2),
      nes114LabChoice("Recipe",[[0,"2 cups concentrate : 4 cups water"],[1,"4 cups concentrate : 6 cups water"],[2,"4 cups concentrate : 10 cups water"]])],
    model([factor,recipe]) {
      const [a,b]=[[2,4],[4,6],[4,10]][recipe], x=a*factor, y=b*factor;
      return {graphic:nes114LabBars([["Concentrate",x,`${x} cups`],["Water",y,`${y} cups`]],30),
        summary:`Scale both amounts by ${factor}: ${x} cups of concentrate and ${y} cups of water. The rate stays ${nes114LabNumber(a/b)} cup of concentrate per cup of water${recipe===1?" (rounded)":""}.`};
    }
  },
  discounts: {
    title:"Change the Price Base",
    controls:[nes114LabChoice("Starting price",[[40,"$40"],[60,"$60"],[80,"$80"],[100,"$100"]],1),
      nes114LabChoice("Discount",[10,20,25,50],2),
      nes114LabChoice("Tax on the sale price",[0,5,10],1)],
    model([price,discount,tax]) {
      const saved=price*discount/100, sale=price-saved, total=sale*(1+tax/100);
      return {graphic:nes114LabBars([["Starting price",price,`$${price.toFixed(2)}`],["After discount",sale,`$${sale.toFixed(2)}`],
        ["After tax",total,`$${total.toFixed(2)}`]],110),
        summary:`${discount}% of $${price} is $${saved.toFixed(2)} off. Apply ${tax}% to the sale price of $${sale.toFixed(2)}, giving $${total.toFixed(2)}.`};
    }
  },
  signed: {
    title:"Move on a Signed Number Line",
    controls:[nes114LabChoice("Start",[-8,-5,-2,0,2,5,8],2),
      nes114LabChoice("Signed change",[-6,-4,-2,2,4,6],4)],
    model([start,change]) {
      const end=start+change;
      const step=(change<0?"← ":"→ ")+Math.abs(change)+" units";
      return {graphic:nes114LabPath([start,step,end]),
        summary:`Starting at ${start}, move ${Math.abs(change)} units ${change<0?"left":"right"} to ${end}. The direction is set by the signed change; the distance traveled is its absolute value.`};
    }
  },
  power: {
    title:"Change a Power of Ten",
    controls:[nes114LabChoice("Coefficient",[1.2,3.5,6,8.4],1),nes114LabChoice("Exponent",[-3,-2,-1,0,1,2,3,4],5)],
    model([a,p]) {
      const n=nes114LabNumber(a*10**p);
      return {graphic:nes114LabCards([["Coefficient",a],["Power of ten",`10^${p}`],["Standard form",n]]),
        summary:`${a} × 10^${p} = ${n}. ${p===0?"The factor 10 to the zero power is 1.":p>0?`Multiplying by 10 ${p} times makes the quantity larger.`:`Dividing by 10 ${-p} times makes the quantity smaller.`}`};
    }
  },
  factors: {
    title:"Compare Shared Factors and Shared Multiples",
    controls:[nes114LabChoice("First number",[6,8,12,15,18],1),nes114LabChoice("Second number",[10,12,16,20,24],1)],
    model([a,b]) {
      const shared=Array.from({length:Math.min(a,b)},(_,i)=>i+1).filter(n=>a%n===0&&b%n===0);
      const high=shared.at(-1), low=a*b/high;
      return {graphic:nes114LabCards([["Shared positive factors",shared.join(", ")],["Greatest common factor",high],["Least positive common multiple",low]]),
        summary:`${high} is the largest group size that divides both ${a} and ${b}. ${low} is the first positive count reached by skip-counting in both intervals.`};
    }
  },
  pattern: {
    title:"Change a Growing Pattern",
    controls:[nes114LabChoice("Tiles added per stage",[1,2,3,4,5],2),nes114LabChoice("Starting tiles",[0,1,2,3,4,5],2),
      nes114LabChoice("Stage number",[0,1,2,3,4,5],3)],
    model([rate,base,stage]) {
      const seq=Array.from({length:5},(_,i)=>[`Stage ${i}`,base+rate*i]);
      return {graphic:nes114LabBars(seq,25),
        summary:`The rule y = ${rate}n + ${base} gives ${base+rate*stage} tiles at stage ${stage}. The output starts at ${base} when n = 0 and increases by ${rate} per stage.`};
    }
  },
  linear: {
    title:"Compare Function Rules at Equal Input Steps",
    controls:[nes114LabChoice("Rule",[[0,"y = 2x + 1"],[1,"y = x²"],[2,"y = 3x"]]),
      nes114LabChoice("Input x",[0,1,2,3,4],3)],
    model([rule,x]) {
      const f=[n=>2*n+1,n=>n*n,n=>3*n][rule], diffs=[1,2,3,4].map(n=>f(n)-f(n-1));
      return {graphic:nes114LabBars([0,1,2,3,4].map(n=>[`x = ${n}`,f(n),f(n)]),16),
        summary:`When x = ${x}, y = ${f(x)}. The successive output differences are ${diffs.join(", ")}. ${rule===1?"The rate changes, so the relation is nonlinear.":"Equal input steps have the same output change, so this rule is linear."}`};
    }
  },
  equation: {
    title:"Test an Equation or Inequality",
    controls:[nes114LabChoice("Relation",[[0,"2x + 3 = 11"],[1,"2x + 3 ≤ 11"],[2,"2x + 3 ≥ 11"]]),
      nes114LabChoice("Test value of x",[-1,0,1,2,3,4,5,6],4)],
    model([type,x]) {
      const left=2*x+3, symbol=["=","≤","≥"][type], works=[left===11,left<=11,left>=11][type];
      return {graphic:nes114LabCards([["Left side",left],["Relation",symbol],["Right side",11],["Result",works?"True":"False"]]),
        summary:`At x = ${x}, the comparison is ${left} ${symbol} 11, which is ${works?"true":"false"}. ${works?`${x} is a solution.`:`${x} is outside the solution set.`}`};
    }
  }
};

nes114MathLabs.countSet = {
  title:"Count the Set and Find a Position",
  controls:[nes114LabChoice("Counters in the set",[4,5,6,7,8],2),
    nes114LabChoice("Spacing",[[0,"Close together"],[1,"Spread out"]]),
    nes114LabChoice("Position to find",[[0,"First"],[1,"Third"],[2,"Last"]],1)],
  model([total,spacing,position]) {
    const picked = [1,3,total][position];
    const ordinal = ["first","third","last"][position];
    return {graphic:`<div class="nes114-lab-counter-set${spacing ? " is-spaced" : ""}">${Array.from({length:total},(_,i) =>
      `<span class="${i+1===picked ? "picked" : ""}">${i+1}</span>`).join("")}</div>`,
      summary:`Count from left to right. The ${ordinal} counter is in position ${picked}. The total is ${total}. Changing the spacing preserves the total because no counters are added or removed.`};
  }
};

nes114MathLabs.fractionDivide = {
  title:"Fit Fraction-Size Groups Into a Whole Number",
  controls:[nes114LabChoice("Available wholes",[1,2,3],1),
    nes114LabChoice("Size of a group",[[2,"½ of one whole"],[3,"⅓ of one whole"],[4,"¼ of one whole"]],2)],
  model([whole,pieces]) {
    return {graphic:`<div class="nes114-lab-compare">${Array.from({length:whole},(_,i) =>
      `<div>Whole ${i+1}${nes114LabCells(pieces,Array(pieces).fill("marked"))}</div>`).join("")}</div>`,
      summary:`Each whole contains ${pieces} groups of size 1/${pieces}. With ${whole} whole units, ${whole} ÷ 1/${pieces} = ${whole*pieces} groups. The result counts groups of the chosen size.`};
  }
};

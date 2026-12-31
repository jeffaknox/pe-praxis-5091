"use strict";

function praxis5005Question(skill, id, prompt, options, explanation, feedback, exhibit) {
  return {id,topic:praxis5005TopicId(skill),section:praxis5005Section(skill).id,path:praxis5005Path(skill),
    skill:praxis5005Lessons.get(skill).title,prompt,options,explanation,explanations:feedback ?? options.map(()=>explanation),exhibit};
}

const praxis5005QuizCache = new Map();

function praxis5005SkillQuiz(id) {
  if (praxis5005QuizCache.has(id)) return praxis5005QuizCache.get(id);
  const items = id === "III.B.1" ? praxis5005MotionQuiz() :
    id === "I.A.4" ? praxis5005AuroraQuiz() : praxis5005DefinitionQuiz(id);
  praxis5005QuizCache.set(id,items);
  return items;
}

function praxis5005DefinitionQuiz(id) {
  const lesson = praxis5005Lessons.get(id);
  if (!lesson) return [];
  const items = [];
  for (const [index,[term,meaning]] of lesson.cards.entries()) {
    const [neighbor,related] = lesson.cards[(index+1)%5];
    const other = [2,3,4].map(offset=>lesson.cards[(index+offset)%5]);
    const competing = [...other.slice(0,2),[neighbor,related]];
    const why = term + " fits this evidence. " + meaning;
    items.push(praxis5005Question(id,"5005-quiz-"+id+"-"+(index*3+1),
      "Which concept best matches this evidence? "+meaning,[term,...competing.map(card=>card[0])],why,
      [why,...competing.map(([name,definition])=>name+" describes this different evidence: "+definition+" "+why)]));
    items.push(praxis5005Question(id,"5005-quiz-"+id+"-"+(index*3+2),
      "Which observation or definition supports "+term+"?",[meaning,...competing.map(card=>card[1])],why,
      [why,...competing.map(([name])=>"That choice identifies "+name+". Compare it with the target. "+why)]));
    items.push(praxis5005Question(id,"5005-quiz-"+id+"-"+(index*3+3),
      "Which pairing correctly distinguishes "+term+" from "+neighbor+"?",
      [term+" → "+meaning+" "+neighbor+" → "+related,
       term+" → "+related+" "+neighbor+" → "+meaning,
       term+" → "+meaning+" "+neighbor+" → "+other[0][1],
       term+" → "+other[1][1]+" "+neighbor+" → "+related],
      why+" In comparison, "+neighbor+" is supported by different evidence: "+related));
    // The first two questions ask for the same relationship in opposite directions.
    items[items.length - 3].family = id + ":" + index;
    items[items.length - 2].family = id + ":" + index;
  }
  if (id === "III.B.6") {
    items[2] = praxis5005Question(id,items[2].id,"Which segment has the greatest speed on this position–time chart?",
      ["0–2 s","2–4 s","4–6 s","All segments have equal speed."],
      "The slope magnitudes are 4, 0 and 1 m/s. The first segment is steepest.",undefined,()=>scienceCartItemGraph("practice"));
  }
  return items;
}

function scienceCartItemGraph(kind) {
  const points = kind === "test" ? [[0,3],[2,9],[5,3],[6,3]] : [[0,0],[2,8],[4,8],[6,6]];
  return mathChart("Cart Position by Time","Time (s)","Position (m)",[0,1,2,3,4,5,6],[0,2,4,6,8,10],
    [["Cart",points,true]],"Read the time and position coordinates at the ends of each segment.");
}

const praxis5005DiagnosticClusters = [
  ["I.A","Earth Structure",["I.A"]],
  ["I.B","Earth Processes and History",["I.B","I.C"]],
  ["I.D","Space and Earth Cycles",["I.D","I.E"]],
  ["I.G","Earth Science Inquiry and Models",["I.F","I.G","I.H","I.I"]],
  ["II.A","Cells and Body Systems",["II.A"]],
  ["II.B","Heredity and Evolution",["II.B","II.C"]],
  ["II.E","Responses and Classification",["II.D","II.E"]],
  ["II.F","Ecology and Health",["II.F","II.G"]],
  ["II.I","Life Science Inquiry and Models",["II.H","II.I","II.J","II.K"]],
  ["III.A","Properties and Reactions of Matter",["III.A"]],
  ["III.B","Forces and Motion",["III.B"]],
  ["III.C","Energy and Machines",["III.C"]],
  ["III.D","Waves and Electricity",["III.D"]],
  ["III.F","Physical Science Inquiry and Models",["III.E","III.F","III.G","III.H"]]
].map(([id,title,topics])=>({id,title,topics,section:praxis5005Section(id)}));

function praxis5005ReadBank(kind,data) {
  return data.trim().split("\n").map((line,index)=>{
    const [skill,prompt,correct,a,b,c,reason,...distractors] = line.split("|");
    const exhibit = kind === "full" && skill === "III.B.6" ? ()=>scienceCartItemGraph("test") : undefined;
    const question = exhibit ? "From 2 s to 5 s, what is the cart’s velocity on the position–time graph?" : prompt;
    const feedback = distractors.length ? [reason,...distractors] : undefined;
    return praxis5005Question(skill,"5005-"+kind+"-"+(index+1),question,[correct,a,b,c],reason,feedback,exhibit);
  });
}

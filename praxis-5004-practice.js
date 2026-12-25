"use strict";

function praxis5004Question(id, key, prompt, options, explanation, feedback) {
  return {id:key,topic:praxis5004TopicId(id),section:praxis5004Section(id).id,path:praxis5004Path(id),
    skill:praxis5004Lessons.get(id).title,prompt,options,explanation,explanations:feedback ?? options.map((_,i)=>i ?
      "Compare the conditions in each option with what the question asks. " + explanation : explanation)};
}

const praxis5004QuizCache = new Map();
function praxis5004SkillQuiz(id) {
  if (praxis5004QuizCache.has(id)) return praxis5004QuizCache.get(id);
  const lesson = praxis5004Lessons.get(id);
  if (!lesson) return [];
  const { cards } = lesson;
  const items = [];
  for (let mode=0;mode<3;mode++) {
    for (const [index,[name,evidence]] of cards.entries()) {
      const peers = [1,2,3].map(offset=>cards[(index+offset)%cards.length]);
      const other = cards[(index+4)%cards.length];
      const clue = [`Which idea best fits this evidence? ${evidence}`,
        `Which statement would you use as evidence or an example of ${name.toLowerCase()}?`,
        `Which comparison between ${name.toLowerCase()} and ${other[0].toLowerCase()} is accurate?`][mode];
      const prompt = mode ? lesson.title + " · " + clue : clue;
      const choices = mode===0 ? [name,...peers.map(card=>card[0])] :
        mode===1 ? [evidence,...peers.map(card=>card[1])] :
        [`${name}: ${evidence} ${other[0]}: ${other[1]}`,
         `${name}: ${other[1]} ${other[0]}: ${evidence}`,
         `${name}: ${peers[0][1]} ${other[0]}: ${other[1]}`,
         `${name}: ${evidence} ${other[0]}: ${peers[0][1]}`];
      const why = `${name} fits this evidence: ${evidence}` + (mode===2 ? ` In comparison, ${other[0].toLowerCase()} fits this evidence: ${other[1]}` : "");
      const feedback = [why,...peers.map(([peer,meaning])=>mode===0 ? `${peer} fits different evidence: ${meaning} ${why}` :
        mode===1 ? `That example best fits ${peer.toLowerCase()}. ${why}` : why)];
      items.push({...praxis5004Question(id,"5004-skill-"+id+"-"+(items.length+1),prompt,choices,why,feedback),family:id+":"+index});
    }
  }
  const applied = praxis5004Applications.get(id);
  if (applied) items[7] = {...praxis5004Question(id,"5004-skill-"+id+"-8",applied.prompt,applied.options,applied.reason), family:id+":application"};
  praxis5004QuizCache.set(id,items);
  return items;
}

"use strict";

const examCoverageCache = new Map();

function examCoverageRoute(kind) {
  return "exam-coverage/" + kind;
}

function examCoverageWriting(kind, config) {
  if (kind === "full-exam") return config.written.map((item, index) => ({
    title: item.title, route: praxis5205WrittenTopic(index)?.path || config.guide.route + "/assessment-instruction/workshop"
  }));
  if (kind === "nes-890-full-exam") return config.written.map((item, index) => ({
    title: item.title, route: nes890ObjectivePath(index === 0 ? "0010" : "0011")
  }));
  return [];
}

function examCoverageModel(kind) {
  if (examCoverageCache.has(kind)) return examCoverageCache.get(kind);
  const config = Object.hasOwn(readingAssessments, kind) ? readingAssessments[kind] : null;
  let name, overview, inventory, sampled, sources, writing = [];
  if (kind === "praxis-5091") {
    name = "Praxis 5091";
    overview = "exam-practice";
    inventory = topics.map(topic => ({
      id: topic.id, title: topic.title, path: topicRoute(topic), area: categories.find(section => section.id === topic.category)?.title
    }));
    sampled = mock.map(item => ({path: topicById.has(item.lesson) ? topicRoute(topicById.get(item.lesson)) : "", prompt: item.prompt}));
    sources = ({id}) => reviewQuestions(topicById.get(id)).filter(Boolean).map(item => ({...item, options: item.choices}));
  } else if (kind === "nes-516") {
    name = "NES 516";
    overview = "nes/practice";
    inventory = allNesLessons.map(lesson => ({
      id: lesson.id, title: lesson.title, path: "nes/lesson/" + lesson.id,
      area: nesDomains.find(domain => domain.id === nesCompetencies.find(([code]) => code === lesson.code)?.[1])?.title
    }));
    sampled = nesModes.exam.items.map(([,prompt], index) => {
      const lesson = nes516FullExamLesson(index);
      return {path: lesson ? "nes/lesson/" + lesson.id : "", prompt};
    });
    sources = ({id}) => nesLessonQuestions(nesLessonById.get(id)).map(([prompt,options,explanation]) => ({prompt,options,explanation}));
  } else if (config?.route === "full-exam") {
    const entry = literacyExamForAssessment(kind);
    const exam = Object.keys(literacyStudyRoutes).find(key => literacyStudyRoutes[key] === entry);
    name = entry.name;
    overview = readingAssessmentPath(kind);
    writing = examCoverageWriting(kind, config);
    inventory = literacyStudyEntries(exam).filter(topic => {
      if (exam === "praxis-5205") return !topic.id.startsWith("VI.");
      if (exam === "nes-890") return !/^001[01]/.test(topic.id);
      return true;
    }).map(topic => ({...topic, area: topic.section.title}));
    const attempt = {order: config.items.map(() => []), answers: {}, optionRevision: config.optionRevision, writtenCount: config.written.length};
    sampled = fullExamOutcomes(fullExamModel(kind,attempt));
    sources = ({id}) => literacyQuizItems(exam,id);
  } else {
    return null;
  }
  const paths = new Map(inventory.map(topic => [topic.path,{...topic,count:0}]));
  const reserved = new Set(sampled.flatMap(item => [item.prompt,item.previous?.prompt]).filter(Boolean).map(diagnosticPromptKey));
  sampled.forEach(item => {
    const topic = paths.get(item.path);
    if (topic) topic.count++;
  });
  const areas = new Map();
  for (const topic of paths.values()) {
    if (!areas.has(topic.area)) areas.set(topic.area,[]);
    areas.get(topic.area).push(topic);
  }
  const mapped = [...paths.values()].reduce((total,topic) => total + topic.count,0);
  const model = {kind,name,overview,writing,areas,sources,reserved,mapped,total:sampled.length};
  examCoverageCache.set(kind,model);
  return model;
}

function examCoverageQuestions(model, topic, used) {
  const eligible = new Set(used);
  const candidates = model.sources(topic).filter(item => {
    if (!item?.prompt || !item.options?.length || item.numeric !== undefined || item.correct) return false;
    const stem = diagnosticPromptKey(item.prompt);
    if (eligible.has(stem)) return false;
    eligible.add(stem);
    return true;
  });
  const first = candidates.find(item => item.reviewKey?.startsWith("worked-transfer:") || item.exhibit) || candidates[0];
  const second = first && (candidates.find(item => item !== first && (!first.family || item.family !== first.family)) ||
    candidates.find(item => item !== first));
  const selected = [first,second].filter(Boolean);
  selected.forEach(item=>used.add(diagnosticPromptKey(item.prompt)));
  return selected;
}

function examCoverageSets(model, topics) {
  const thin = topics.filter(topic => topic.count < 2).sort((a,b) => a.count - b.count);
  return Array.from({length:Math.ceil(thin.length/4)}, (_, index) => {
    const used = new Set(model.reserved);
    return thin.slice(index*4,index*4+4).map(topic => ({
      topic,questions:examCoverageQuestions(model,topic,used)
    })).filter(row=>row.questions.length);
  }).filter(set=>set.length);
}

function examCoveragePage(kind, area, set) {
  if (!kind) {
    const exams = ["praxis-5091","nes-516",...Object.entries(readingAssessments)
      .filter(([,config])=>config.route==="full-exam").map(([key])=>key)];
    return '<article class="narrow">' + intro("Practice Exam Coverage and Targeted Sets",
      "Choose an exam to see which skills its full-length form samples and practice the skills it samples lightly.") +
      '<ul class="refs">' + exams.map(key => '<li>' +
        diagnosticStudyLink(examCoverageRoute(key),examCoverageModel(key).name) + '</li>').join("") + '</ul></article>';
  }
  const model = examCoverageModel(kind);
  if (!model) return notFound();
  const route = examCoverageRoute(kind);
  const groups = [...model.areas];
  if (area !== undefined) {
    if (!/^\d+$/.test(area) || !/^\d+$/.test(set || "")) return notFound();
    const group = groups[Number(area)];
    const entries = group && examCoverageSets(model,group[1])[Number(set)];
    return entries ? examTargetedSetPage(model,group[0],area,set,entries) : notFound();
  }
  const skills = groups.flatMap(([,topics]) => topics);
  const covered = skills.filter(topic => topic.count).length;
  return `<article class="narrow">
    <nav class="actions" aria-label="Exam coverage navigation">
      <a href="#exam-coverage">All Exam Coverage Maps</a>
      <a href="#${html(model.overview)}">Back to Practice Exam</a>
    </nav>
    ${intro(model.name + " Practice Exam Coverage", covered + " of " + skills.length + " study-guide skills appear in the current full-length form.")}
    ${kind === nes109FullKey ? '<p>The timed form uses 46 questions for competencies 0001–0004 and 34 for competencies 0005–0007. Targeted sets draw on original lesson practice and give immediate feedback after submission.</p>' : ""}
    <p>Counts show the primary lesson mapped to each selected-response question. A zero means this practice form leaves the skill for separate review. Use the targeted sets for skills with zero or one exam question.</p>
    ${!skills.some(topic=>topic.count<2) ? "<p>Every listed skill has at least two questions. Use the lesson links below for more practice.</p>" : ""}
    ${model.mapped !== model.total ? `<p>${model.total - model.mapped} questions have only a broader study-area mapping.</p>` : ""}
    ${depthTable(["Coverage by Study Area",["Study Area","Exam Questions","Skills Sampled","Skills With 0 or 1 Question"],
      groups.map(([title,topics])=>[title,String(topics.reduce((n,topic)=>n+topic.count,0)),topics.filter(topic=>topic.count).length+" of "+topics.length,
        String(topics.filter(topic=>topic.count<2).length)])])}
    ${groups.map(([title,topics],index)=>`<section class="lesson subsection">
      <h2>${html(title)}</h2>
      <div class="actions">${examCoverageSets(model,topics).map((entries,setIndex)=>button(
        "Targeted Set "+(setIndex+1)+" · "+entries.reduce((n,row)=>n+row.questions.length,0)+" Questions",route+"/"+index+"/"+setIndex
      )).join("")}</div>
      <details class="subsection"><summary>Show Skill-by-Skill Coverage</summary>
        <ul class="refs">${topics.map(topic=>`<li><a href="#${html(topic.path)}">${html(topic.title)}</a> · ${topic.count} ${topic.count===1?"question":"questions"}</li>`).join("")}</ul>
      </details>
    </section>`).join("")}
    ${model.writing.length ? `<section class="lesson subsection"><h2>Written Response Coverage</h2><ol class="refs">
      ${model.writing.map(item=>`<li><a href="#${html(item.route)}">${html(item.title)}</a></li>`).join("")}
    </ol></section>` : ""}
  </article>`;
}

function examTargetedSetPage(model,title,area,set,entries) {
  const questions=entries.flatMap(({topic,questions})=>questions.map(item=>({topic,item})));
  return `<article class="narrow">
    <a class="breadcrumb" href="#${examCoverageRoute(model.kind)}">Back to Exam Coverage</a>
    ${intro(model.name+" Targeted Set "+(Number(set)+1), title+" · "+questions.length+" questions from lessons lightly sampled by the full-length form.")}
    <section class="lesson">
      <form data-coverage-kind="${html(model.kind)}" data-coverage-area="${area}" data-coverage-set="${set}" class="concept-check">
        ${questions.map(({item},index)=>`<fieldset><legend>${index+1}. ${html(item.prompt)}</legend>
          ${item.exhibit?.() ?? ""}
          ${shuffled(item.options.map((_,option)=>option)).map(option=>`<label class="choice">
            <input type="radio" name="target-${index}" value="${option}" required> ${html(item.options[option])}</label>`).join("")}
        </fieldset>`).join("")}
        <button type="submit" class="button primary">Review My Answers</button>
      </form>
      <section hidden data-coverage-feedback class="subsection" aria-labelledby="targeted-score"></section>
    </section>
  </article>`;
}

document.addEventListener("submit",event=>{
  const form=event.target.closest("[data-coverage-kind]");
  if (!form) return;
  event.preventDefault();
  const {coverageKind,coverageArea,coverageSet}=form.dataset;
  const model=examCoverageModel(coverageKind);
  const [,topics]=[...model.areas][Number(coverageArea)];
  const entries=examCoverageSets(model,topics)[Number(coverageSet)];
  const items=entries.flatMap(({topic,questions})=>questions.map(item=>({topic,item})));
  const answers=new FormData(form);
  const choices=items.map((_,index)=>answers.get("target-"+index));
  if (choices.some(choice=>choice===null)) return;
  const result=form.parentElement.querySelector("[data-coverage-feedback]");
  result.innerHTML=`<h2 id="targeted-score" tabindex="-1">Result · ${choices.filter(choice=>choice==="0").length} of ${items.length} Correct</h2>
    <ol class="refs">${items.map(({topic,item},index)=>`<li><p>${html(item.prompt)}</p>
      ${literacyAnswerFeedback({...item,path:topic.path,answer:0},Number(choices[index]))}</li>`).join("")}</ol>`;
  result.hidden=false;
  examJumpTo(result.querySelector("h2"));
});

"use strict";

const praxis5005FullKind = "praxis-5005-full-exam";
const fullIssueMemory = new Map();

function fullExamModel(kind, attempt, reviewing = false) {
  if (!attempt) return null;
  if (kind === "praxis-5091") {
    return {kind, attempt, names:"Praxis 5091", overview:"exam-practice", progress:"plan", clock:"clock",
      items:attempt.items || attempt.questions, written:[], answers:attempt.answers || {}, flags:attempt.flags || {},
      save:reviewing ? persist : saveSession, submit:finish};
  }
  if (kind === "nes-516") {
    return {kind, attempt, names:"NES 516", overview:"nes/practice", progress:"nes/progress", clock:"nes-clock",
      items:attempt.order.map(index => {
        const [code, prompt, options, explanation] = nesModes.exam.items[index];
        return {id:"nes516:"+(index+1), code, prompt, options, explanation, path:"nes/competency/"+code,
          skill:nesCompetencies.find(row=>row[0]===code)[2]};
      }), written:[], answers:attempt.answers, flags:attempt.flags || {}, save:persist, submit:()=>finishNesAssessment("exam")};
  }
  const config = readingAssessments[kind];
  const state = readReadingAssessmentState(kind);
  const exam = literacyExamForAssessment(kind);
  const items = readingAssessmentItems(kind, attempt).slice(0, attempt.order.length);
  return {kind, attempt, names:exam.name, overview:readingAssessmentPath(kind), progress:exam.route+"/progress",
    clock:"praxis-reading-clock", items, written:readingAssessmentWriting(kind,attempt), answers:attempt.answers,
    flags:attempt.flags || {}, config, save:()=>saveReadingAssessmentState(kind,{...state,[reviewing?"report":"run"]:attempt}),
    submit:()=>{
      finishReadingAssessment(kind,{...state,run:attempt});
      location.hash = readingAssessmentPath(kind)+"/results";
    }};
}

function fullExamLabel(model,index) {
  return index < model.items.length ? "Question "+(index+1) : "Written Response "+(index-model.items.length+1);
}

function fullExamIdentity(model,review) {
  return review ? String(model.attempt.completedAt) : String(model.attempt.id || model.attempt.deadline);
}

function fullExamQuestionAnswered(model,index) {
  if (index >= model.items.length) return Boolean(model.attempt.responses?.[index-model.items.length]?.trim());
  return model.answers[index] != null;
}

function fullExamNavigationLabel(model,index) {
  return fullExamLabel(model,index)+(fullExamQuestionAnswered(model,index)?", answered":", unanswered")+(model.flags[index]?", flagged":"");
}

function fullExamCount(model) {
  const answered = model.items.filter((_,index)=>fullExamQuestionAnswered(model,index)).length;
  const written = model.written.filter((_,index)=>fullExamQuestionAnswered(model,model.items.length+index)).length;
  return answered+" of "+model.items.length+" answered"+(model.written.length?" · "+written+" of "+model.written.length+" written":"")+
    " · "+Object.values(model.flags).filter(Boolean).length+" flagged";
}

function fullExamFlagText(flagged, review) {
  return flagged ? "Flagged · Edit Note" : review ? "Report a Question Issue" : "Flag for Review";
}

function fullExamFlag(model,index,review=false) {
  const flagged=Boolean(model.flags[index]);
  const label=fullExamFlagText(flagged,review);
  return `<button type="button" class="button science-exam-flag" data-full-flag="${index}" aria-pressed="${flagged}"
    aria-label="${label} · ${fullExamLabel(model,index)}">${flagged?"⚑ ":""}${label}</button>`;
}

const fullExamDialogOpeners = new WeakMap();

function fullExamOpenDialog(dialog, opener, target) {
  fullExamDialogOpeners.set(dialog, opener);
  dialog.showModal();
  target.focus();
}

document.addEventListener("close", event => {
  const opener = fullExamDialogOpeners.get(event.target);
  if (!opener) return;
  fullExamDialogOpeners.delete(event.target);
  if (opener.isConnected) opener.focus({preventScroll:true});
}, true);

function examAnnouncement(message = "") {
  return `<p class="exam-announcement" role="status" aria-atomic="true" data-exam-announcement>${html(message)}</p>`;
}

function examJumpTo(heading) {
  if (!heading) return;
  if (heading.tagName !== "SUMMARY") heading.tabIndex=-1;
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:"start"});
}

function examResultsIntro(title, description) {
  return `<div class="page-intro">
    <h1 data-exam-result-heading tabindex="-1" aria-describedby="exam-results-summary">${html(title)}</h1>
    <p id="exam-results-summary">${html(description)}</p>
  </div>`;
}

function fullExamSubmitDialog() {
  return `<dialog class="panel science-exam-dialog" data-full-submit-dialog aria-labelledby="full-submit-title" aria-describedby="full-submit-summary">
    <h2 id="full-submit-title">Submit Your Exam?</h2>
    <p id="full-submit-summary"></p>
    <div class="actions">
      <button type="button" class="button" data-full-submit-cancel>Keep Reviewing</button>
      <button type="button" class="button primary" data-full-submit-confirm>Submit and View Results</button>
    </div>
  </dialog>`;
}

function fullExamDialog() {
  return `<dialog class="panel science-exam-dialog" data-full-dialog aria-labelledby="full-flag-title">
    <form data-full-note-form>
      <h2 id="full-flag-title">Flag for Review</h2>
      <p>Flag this question to find it later. If you see a problem, describe it below. Leave out names and other personal information.</p>
      <p class="meta">Save your note in this browser or send it privately to the site team when signed in.</p>
      <label for="full-question-note">Question issue (optional)</label>
      <textarea id="full-question-note" name="note" maxlength="1200" rows="4"></textarea>
      <p role="status" data-full-note-status></p>
      <div class="actions">
        <button class="button primary" type="submit">Save Flag</button>
        ${window.PraxisAccountConfig?.questionReports ? '<button class="button" type="button" data-full-send>Send Issue</button>' : ""}
        <button class="button" type="button" data-full-copy>Copy Issue</button>
        <button class="button" type="button" data-full-unflag>Remove Flag</button>
        <button class="button" type="button" data-full-close>Close</button>
      </div>
    </form>
  </dialog>`;
}

function fullExamOptions(model,item,index) {
  const selected=model.answers[index];
  if (item.numeric !== undefined) {
    return `<label for="full-numeric-${index}">Your Numeric Answer</label>
      <input id="full-numeric-${index}" type="text" maxlength="40" autocomplete="off" value="${html(model.attempt.numericDrafts?.[index] ?? selected ?? "")}" data-full-numeric="${index}" aria-describedby="full-numeric-help-${index}">
      <p id="full-numeric-help-${index}" class="meta">Enter a number as an integer, decimal, or fraction using /.</p>`;
  }
  const order = model.kind === "praxis-5091" ? item.options :
    model.kind === "nes-516" ? model.attempt.choices[index] : model.attempt.order[index];
  return order.map(option => {
    const value = model.kind === "praxis-5091" ? option : String(option);
    const label = model.kind === "praxis-5091" ? option : item.options[option];
    const checked = item.correct ? Array.isArray(selected)&&selected.includes(option) : selected!=null&&String(selected)===value;
    return `<label class="choice"><input type="${item.correct?"checkbox":"radio"}" name="full-choice-${index}" value="${html(value)}"
      data-full-answer="${index}" ${checked?"checked":""}><span>${html(label)}</span></label>`;
  }).join("");
}

function fullExamSession(kind,attempt) {
  const model=fullExamModel(kind,attempt);
  const total=model.items.length+model.written.length;
  return `<article class="narrow science-exam" data-full-kind="${kind}" data-full-run="${html(fullExamIdentity(model,false))}">
    <a class="breadcrumb" href="#${model.overview}">Assessment Overview</a>
    ${intro(model.names+" Full-Length Practice Exam","Answer in any order. Flag a question to revisit it before or after submitting.")}
    <div class="quizbar science-exam-bar">
      <span data-full-count aria-live="polite">${fullExamCount(model)}</span>
      <span id="${model.clock}" role="timer" aria-label="Time remaining"></span>
      ${kind === praxis5005FullKind ? praxis5005CalculatorButton() : ""}
      <button type="button" class="button primary" data-full-submit>Submit Exam</button>
    </div>
    <nav class="panel subsection" aria-label="Exam questions"><h2 id="full-exam-question-list" data-exam-start-heading tabindex="-1">Jump to a Question</h2>
      <ol class="reading-jump-list">${Array.from({length:total},(_,index)=>`<li><button type="button"
        class="button reading-jump${fullExamQuestionAnswered(model,index)?" reading-answered":""}" data-full-jump="${index}"
        aria-controls="full-exam-heading-${index}" aria-label="${fullExamNavigationLabel(model,index)}">${index<model.items.length?index+1:"W"+(index-model.items.length+1)}${model.flags[index]?" ⚑":""}</button></li>`).join("")}</ol>
    </nav>
    ${kind === "praxis-5003-full-exam" ? praxis5003Calculator() : ""}
    ${model.items.map((item,index)=>`<section class="lesson subsection science-exam-item" aria-labelledby="full-exam-heading-${index}">
      <div class="science-exam-item-title"><h2 id="full-exam-heading-${index}" tabindex="-1" aria-describedby="full-exam-prompt-${index}">${fullExamLabel(model,index)}</h2>${fullExamFlag(model,index)}</div>
      <fieldset class="literacy-question reading-exam-choices"><legend id="full-exam-prompt-${index}">${html(item.prompt)}</legend>${item.exhibit?.()??""}
        ${fullExamOptions(model,item,index)}</fieldset>
      <div class="actions"><button type="button" class="button" data-full-clear="${index}">Clear Answer</button>
      <button type="button" class="button" data-full-jump="top">Question List</button></div></section>`).join("")}
    ${model.written.map((item,w)=>{
      const index=model.items.length+w;
      return `<section class="lesson subsection" aria-labelledby="full-exam-heading-${index}">
        <div class="science-exam-item-title"><h2 id="full-exam-heading-${index}" tabindex="-1">${fullExamLabel(model,index)}</h2>${fullExamFlag(model,index)}</div>
        <h3>${html(item.title)}</h3>${readingWrittenEvidence(item)}<ol class="refs">${item.tasks.map(task=>`<li>${html(task)}</li>`).join("")}</ol>
        <p class="literacy-note">${html(model.config.guide.responseDirections||"")}</p>
        <label for="full-written-${w}">Your response</label>
        <textarea id="full-written-${w}" class="full-written-draft" data-full-written="${w}" maxlength="16000" rows="12">${html(attempt.responses[w]||"")}</textarea>
        <button type="button" class="button" data-full-jump="top">Question List</button></section>`;
    }).join("")}
    <div class="actions"><button type="button" class="button primary" data-full-submit>Submit Exam</button></div>
    ${examAnnouncement()}${fullExamDialog()}${fullExamSubmitDialog()}</article>`;
}

function fullExamActive(control) {
  const holder=control.closest("[data-full-kind]");
  if (!holder) return null;
  const {fullKind:kind,fullRun,fullReview}=holder.dataset;
  const reviewing=fullReview!==undefined;
  const attempt=kind==="praxis-5091" ? (reviewing ? results||saved.lastAssessmentResult : quiz) :
    kind==="nes-516" ? (reviewing ? nesAssessmentState().results.exam : nesAssessmentState().sessions.exam) :
    readReadingAssessmentState(kind)[reviewing?"report":"run"];
  const model=fullExamModel(kind,attempt,reviewing);
  if (!model || fullExamIdentity(model,reviewing)!==(reviewing?fullReview:fullRun)) return null;
  if (!reviewing && attempt.deadline && Date.now()>=attempt.deadline) { model.submit(); return null; }
  return {model,holder,reviewing};
}

function fullExamUpdate(active,index) {
  const {model,holder,reviewing}=active;
  model.save();
  const count=holder.querySelector("[data-full-count]");
  if (count && count.textContent!==fullExamCount(model)) count.textContent=fullExamCount(model);
  const nav=holder.querySelector(`[data-full-jump="${index}"]`);
  if (nav && !reviewing) {
    nav.classList.toggle("reading-answered",fullExamQuestionAnswered(model,index));
    nav.setAttribute("aria-label",fullExamNavigationLabel(model,index));
    nav.textContent=(index<model.items.length?index+1:"W"+(index-model.items.length+1))+(model.flags[index]?" ⚑":"");
  }
  const flag=holder.querySelector(`[data-full-flag="${index}"]`);
  if (flag) {
    const flagged=Boolean(model.flags[index]);
    const label=fullExamFlagText(flagged,reviewing);
    flag.setAttribute("aria-pressed",String(flagged));
    flag.setAttribute("aria-label",label+" · "+fullExamLabel(model,index));
    flag.textContent=(flagged?"⚑ ":"")+label;
  }
  if (reviewing) {
    const list=holder.querySelector("[data-full-flagged]");
    if (list) list.innerHTML=fullExamFlaggedLinks(model);
    const shortcut=holder.querySelector('[data-full-jump="flagged"]');
    if (shortcut) shortcut.hidden=!Object.values(model.flags).some(Boolean);
  }
}

function fullExamIssueKey(model) {
  return elementaryLocalKey("full-exam-notes:"+model.kind+":"+(model.attempt.id||model.attempt.completedAt||model.attempt.deadline));
}
function fullExamNotes(model,key=fullExamIssueKey(model)) {
  return stored(key)||fullIssueMemory.get(key)||{...model.attempt.notes};
}
function fullExamArchiveKey(kind) { return elementaryLocalKey("full-exam-note-archive:"+kind); }
function fullExamArchive(kind) {
  const key=fullExamArchiveKey(kind);
  return stored(key)||fullIssueMemory.get(key)||{};
}
function fullExamSavedIssues(kind) {
  const older=kind===praxis5005FullKind?Object.values(stored(elementaryLocalKey("praxis-5005-question-issues-v1"))||{}):[];
  const archive=fullExamArchive(kind);
  return [...older.filter(note=>!archive[note.id]).map(note=>{
    const item=readingAssessmentItems(kind)[note.index];
    return item&&{...note,label:"Question "+(note.index+1),ref:item.id,prompt:item.prompt};
  }).filter(Boolean),...Object.values(archive)];
}
function fullExamIssueOverview(kind) {
  const count=fullExamSavedIssues(kind).length;
  return `<div class="subsection" data-full-archive="${kind}" ${count?"":"hidden"}>
    <button class="button" type="button" data-full-copy-archive>Copy Saved Question Issues</button>
    <span role="status" data-full-copy-status></span></div>`;
}
function fullExamStoreNotes(notes,key) {
  fullIssueMemory.set(key,notes);
  try { localStorage.setItem(key,JSON.stringify(notes)); } catch {}
}
function fullExamSetFlag(model,index,value) {
  if (value) model.flags[index]=true;
  else delete model.flags[index];
  model.attempt.flags=model.flags;
}
function fullExamRecordNote(active,dialog) {
  const {model}=active;
  const index=Number(dialog.dataset.index);
  const text=dialog.querySelector("textarea").value.trim();
  const key=fullExamIssueKey(model);
  const notes=fullExamNotes(model,key);
  if (!text) delete notes[index];
  else if (notes[index]?.text!==text) notes[index]={id:crypto.randomUUID(),text,sent:false};
  fullExamStoreNotes(notes,key);
  if (notes[index]) {
    const note=notes[index];
    fullExamStoreNotes({...fullExamArchive(model.kind),[note.id]:{...note,label:fullExamLabel(model,index),ref:fullExamItemRef(model,index),
      prompt:model.items[index]?.prompt||model.written[index-model.items.length]?.title}},fullExamArchiveKey(model.kind));
    const archive=active.holder.querySelector("[data-full-archive]");
    if (archive) archive.hidden=false;
  }
  fullExamSetFlag(model,index,true);
  fullExamUpdate(active,index);
  return notes[index];
}

function fullExamItemRef(model,index) {
  if (index>=model.items.length) return "written:"+(index-model.items.length+1);
  const item=model.items[index];
  return item.id||item.key||"item:"+(index+1);
}

async function fullExamSend(active,dialog,control) {
  const note=fullExamRecordNote(active,dialog);
  const status=dialog.querySelector("[data-full-note-status]");
  if (!note) { status.textContent="Describe the issue before sending it."; return; }
  if (note.sent) { status.textContent="Report received by the site."; return; }
  if (!account?.state().user) { status.textContent="Note saved in this browser. Sign in to send it to the site."; return; }
  const {model}=active;
  const key=fullExamIssueKey(model);
  const index=Number(dialog.dataset.index);
  const examId=model.kind==="full-exam"?"praxis-5205":model.kind.replace(/-full-exam$/,"");
  control.disabled=true;
  status.textContent="Sending issue…";
  try {
    await account.sendFullExamQuestionReport({report_id:note.id,exam_code:examId,item_reference:fullExamItemRef(model,index),
      question_number:index+1,issue_text:note.text});
    const notes=fullExamNotes(model,key);
    if (notes[index]?.id===note.id) fullExamStoreNotes({...notes,[index]:{...note,sent:true}},key);
    if (Number(dialog.dataset.index)===index) status.textContent="Report received by the site.";
  } catch {
    if (Number(dialog.dataset.index)===index) status.textContent="The site could not receive your report. Your note is saved in this browser. Retry or copy the note.";
  } finally { control.disabled=false; }
}

document.addEventListener("click",async event=>{
  const copyArchive=event.target.closest("[data-full-copy-archive]");
  if (copyArchive) {
    const container=copyArchive.closest("[data-full-archive]");
    const kind=container.dataset.fullArchive;
    const name=kind==="praxis-5091"?"Praxis 5091":kind==="nes-516"?"NES 516":literacyExamForAssessment(kind).name;
    const status=container.querySelector("[data-full-copy-status]");
    try {
      await navigator.clipboard.writeText(fullExamSavedIssues(kind).map(note=>`${name} · ${note.label} (${note.ref})\n${note.prompt}\n\nIssue: ${note.text}`).join("\n\n---\n\n"));
      status.textContent="Saved question issues copied.";
    } catch { status.textContent="Clipboard access was unavailable. Open a question to copy its note."; }
    return;
  }
  const control=event.target.closest("[data-full-jump],[data-full-submit],[data-full-submit-confirm],[data-full-submit-cancel],[data-full-clear],[data-full-flag],[data-full-close],[data-full-unflag],[data-full-send],[data-full-copy]");
  if (!control) return;
  const active=fullExamActive(control);
  if (!active) return;
  const {model,holder,reviewing}=active;
  if (control.hasAttribute("data-full-jump")) {
    const target=control.dataset.fullJump;
    const anchors={top:"#full-exam-question-list",study:"#full-study-guide-heading",
      flagged:"[data-full-flagged] h2",answers:"#full-exam-review-heading"};
    const heading=Object.hasOwn(anchors,target)?anchors[target]:"#full-exam-heading-"+Number(target);
    examJumpTo(holder.querySelector(heading));
    return;
  }
  if (control.hasAttribute("data-full-submit")) {
    const remaining=model.items.filter((_,i)=>!fullExamQuestionAnswered(model,i)).length+
      model.written.filter((_,i)=>!fullExamQuestionAnswered(model,model.items.length+i)).length;
    const dialog=holder.querySelector("[data-full-submit-dialog]");
    dialog.querySelector("#full-submit-summary").textContent=remaining ?
      `You have ${remaining} unanswered ${remaining===1?"item":"items"}. You can keep reviewing or submit to see your results.` :
      "All items have answers. Submitting ends the attempt and shows your results.";
    fullExamOpenDialog(dialog,control,dialog.querySelector("[data-full-submit-cancel]"));
    return;
  }
  if (control.hasAttribute("data-full-submit-cancel")) {
    control.closest("dialog").close();
    return;
  }
  if (control.hasAttribute("data-full-submit-confirm")) {
    fullExamDialogOpeners.delete(control.closest("dialog"));
    control.closest("dialog").close();
    model.submit();
    return;
  }
  if (control.hasAttribute("data-full-clear")) {
    const index=Number(control.dataset.fullClear);
    delete model.answers[index];
    if (model.attempt.numericDrafts) delete model.attempt.numericDrafts[index];
    holder.querySelectorAll(`[data-full-answer="${index}"]:checked`).forEach(field=>{field.checked=false;});
    const numeric=holder.querySelector(`[data-full-numeric="${index}"]`);
    if (numeric) { numeric.value=""; numeric.removeAttribute("aria-invalid"); }
    fullExamUpdate(active,index);
    holder.querySelector("[data-exam-announcement]").textContent="Answer cleared for "+fullExamLabel(model,index)+".";
    return;
  }
  const dialog=holder.querySelector("[data-full-dialog]");
  if (control.hasAttribute("data-full-flag")) {
    const index=Number(control.dataset.fullFlag);
    dialog.dataset.index=index;
    holder.querySelector("[data-exam-announcement]").textContent="";
    dialog.querySelector("h2").textContent="Flag for Review · "+fullExamLabel(model,index);
    const note=fullExamNotes(model)[index];
    dialog.querySelector("textarea").value=note?.text||"";
    dialog.querySelector("[data-full-note-status]").textContent=note?.sent?"Report received by the site.":"";
    fullExamOpenDialog(dialog,control,dialog.querySelector("textarea"));
  } else if (control.hasAttribute("data-full-close")) {
    dialog.close();
  } else if (control.hasAttribute("data-full-unflag")) {
    const index=Number(dialog.dataset.index);
    fullExamSetFlag(model,index,false);
    fullExamUpdate(active,index);
    dialog.close();
    holder.querySelector("[data-exam-announcement]").textContent="Flag removed for "+fullExamLabel(model,index)+".";
  } else if (control.hasAttribute("data-full-send")) {
    await fullExamSend(active,dialog,control);
  } else {
    const note=fullExamRecordNote(active,dialog);
    const status=dialog.querySelector("[data-full-note-status]");
    const index=Number(dialog.dataset.index);
    if (!note) { status.textContent="Describe the issue before copying it."; return; }
    try {
      await navigator.clipboard.writeText(`${model.names} · ${fullExamLabel(model,index)} (${fullExamItemRef(model,index)})\n${model.items[index]?.prompt||model.written[index-model.items.length]?.title}\n\nIssue: ${note.text}`);
      status.textContent="Issue copied with the question reference.";
    } catch { dialog.querySelector("textarea").select(); status.textContent="Use your device's Copy command to copy the selected note."; }
  }
});
document.addEventListener("submit",event=>{
  const form=event.target.closest("[data-full-note-form]");
  if (!form) return;
  event.preventDefault();
  const active=fullExamActive(form);
  if (!active) return;
  const dialog=form.closest("dialog");
  const note=fullExamRecordNote(active,dialog);
  dialog.close();
  active.holder.querySelector("[data-exam-announcement]").textContent=
    fullExamLabel(active.model,Number(dialog.dataset.index))+" flagged."+ (note?" Note saved.":"");
});
document.addEventListener("change",event=>{
  const field=event.target.closest("[data-full-answer]");
  if (!field) return;
  const active=fullExamActive(field);
  if (!active) return;
  const {model}=active;
  const index=Number(field.dataset.fullAnswer);
  if (field.type==="checkbox") {
    const selected=[...field.closest("fieldset").querySelectorAll("input:checked")].map(option=>Number(option.value));
    if (selected.length) model.answers[index]=selected;
    else delete model.answers[index];
  } else model.answers[index]=model.kind==="praxis-5091"?field.value:Number(field.value);
  fullExamUpdate(active,index);
});
document.addEventListener("input",event=>{
  const field=event.target.closest("[data-full-written],[data-full-numeric]");
  if (!field) return;
  const active=fullExamActive(field);
  if (!active) return;
  const {model}=active;
  if (field.hasAttribute("data-full-written")) {
    const written=Number(field.dataset.fullWritten);
    model.attempt.responses[written]=field.value;
    fullExamUpdate(active,model.items.length+written);
    return;
  }
  const index=Number(field.dataset.fullNumeric);
  const value=field.value.trim();
  model.attempt.numericDrafts||={};
  model.attempt.numericDrafts[index]=field.value;
  const valid=Number.isFinite(praxis5003NumericValue(value));
  field.setAttribute("aria-invalid",String(Boolean(value&&!valid)));
  if (valid) model.answers[index]=value;
  else delete model.answers[index];
  fullExamUpdate(active,index);
});

function fullExamFlaggedLinks(model) {
  const indices=Object.keys(model.flags).map(Number).filter(index=>model.flags[index]&&index>=0&&index<model.items.length+model.written.length)
    .sort((a,b)=>a-b);
  return indices.length?`<h2>Flagged Questions</h2><ul class="reading-jump-list">${indices.map(index=>
    `<li><button type="button" class="button" data-full-jump="${index}">${fullExamLabel(model,index)}</button></li>`).join("")}</ul>`:"";
}

// The two literacy banks predate lesson IDs. These links follow their published item order.
const fullExamLiteracyTopics = {
  "praxis-5205": [
    "I.A I.A I.A I.B I.B I.B I.C I.C I.D I.D I.E I.F I.F I.C",
    "II.A II.C II.B II.B II.C II.C II.C II.E II.E II.E II.C II.E II.D II.D II.F II.G II.B II.G",
    "III.C III.C III.A III.A III.B III.E III.D III.D III.D III.D III.B III.I III.I III.F III.F III.F III.F III.G III.H III.I III.I",
    "IV.C IV.B IV.D IV.A IV.D IV.E IV.I IV.I IV.J IV.I IV.L IV.L IV.L IV.L IV.M IV.G IV.F IV.M IV.D IV.K IV.K",
    "V.A V.B V.B V.E V.E V.E V.C V.C V.G V.F V.H V.H V.D V.A V.I V.I"
  ].join(" ").split(" "),
  "nes-890": [
    "0001.2 0001.2 0001.2 0001.2 0001.3 0001.3 0001.3 0001.4 0001.5 0001.10 0001.8 0001.6",
    "0002.2 0002.3 0002.3 0002.3 0002.5 0001.7 0002.5 0002.6 0002.8 0002.8",
    "0003.4 0003.4 0003.4 0003.4 0003.1 0003.2 0003.3 0003.5 0003.1 0003.5",
    "0004.2 0004.1 0004.1 0004.7 0004.8 0004.5 0004.4 0004.9 0004.1 0004.10 0004.7 0004.2",
    "0005.5 0005.5 0005.7 0005.7 0005.4 0005.4 0005.4 0005.5 0005.5 0005.2 0005.4 0005.1",
    "0006.2 0006.4 0006.4 0006.4 0006.3 0006.5 0006.5 0006.9 0006.7 0006.7 0006.10",
    "0007.5 0007.5 0007.4 0007.5 0007.6 0007.2 0007.3 0007.6 0007.3 0007.8 0007.10",
    "0008.3 0008.3 0008.3 0008.3 0008.4 0008.1 0008.2 0008.5 0008.9 0008.9 0008.6",
    "0009.6 0008.7 0009.12 0009.8 0009.8 0009.7 0009.9 0009.9 0009.10 0009.12 0009.5"
  ].join(" ").split(" ")
};

function fullExamOutcomes(model) {
  if (model.kind==="praxis-5091") return model.items.map(item=>{
    const lesson=topicById.get(item.lesson);
    return {...item, selected:item.response, right:item.correct, path:lesson?topicRoute(lesson):"study", skill:lesson?.title||"Study Lessons"};
  });
  if (model.kind==="nes-516") return model.items.map((item,index)=>{
    const lesson=nes516FullExamLesson(model.attempt.order[index]);
    return {...item,selected:model.answers[index],right:model.answers[index]===0,
      path:lesson?"nes/lesson/"+lesson.id:item.path,skill:lesson?.title||item.skill};
  });
  const exam=model.kind==="full-exam"?"praxis-5205":model.kind.replace(/-full-exam$/,"");
  return readingAssessmentItemResults(model.kind,model.attempt).map(item=>{
    const topic=literacyTopicByExam[exam].get(item.topic||fullExamLiteracyTopics[exam]?.[item.number-1]);
    const section=model.config.guide.sections.find(section=>section.id===item.section);
    return {...item, path:item.path||topic?.path||model.config.guide.route+"/"+item.section, skill:(item.path && item.skill)||topic?.title||item.skill||section?.title||"Study Lessons"};
  });
}

function nes516FullExamLesson(bankIndex) {
  return nesLessonById.get(nes516FullExamLessons[bankIndex]);
}

function fullExamOptionText(model,item,correct=false) {
  if (model.kind==="praxis-5091") return correct?item.choices[0]:item.selected;
  const choice=correct?(item.numeric!==undefined?undefined:item.correct||0):item.selected;
  return readingAssessmentOptionText(item,choice);
}

function fullExamFeedback(model,item) {
  if (item.selected==null || item.right) return [];
  // These two forms preserve different distractors for attempts from before the wording review.
  const earlierLiteracyForm = (model.kind === "full-exam" || model.kind === "nes-890-full-exam") &&
    model.attempt.optionRevision !== 1;
  const notes = earlierLiteracyForm ? undefined :
    fullExamAnswerNotes[model.kind]?.get(item.id || item.key || String(item.number));
  if (Array.isArray(item.correct)) {
    const extra=item.selected.filter(index=>!item.correct.includes(index)).map(index=>({
      label:"Incorrect selection · "+item.options[index],text:notes?.[index] || item.explanations?.[index]
    }));
    const omitted=item.correct.filter(index=>!item.selected.includes(index)).map(index=>({
      label:"Correct option left out · "+item.options[index],text:notes?.[index] || (item.previous && item.explanations?.[index])
    }));
    return [...extra,...omitted];
  }
  if (item.numeric !== undefined) {
    const matches = Object.entries(item.numericMistakes || praxis5003NumericMistakes[item.id] || {})
      .find(([value]) => praxis5003NumericCorrect(item.selected, Number(value)));
    return [{text:matches?.[1] || notes?.[0] || "Work through the calculation below and check the requested units or form."}];
  }
  const specific=notes?.[item.selected-1] || item.explanations?.[item.selected];
  return specific && specific!==item.explanation ? [{text:specific}]:[];
}

function fullExamStudyGuide(model,outcomes) {
  const byLesson=new Map();
  outcomes.forEach((item,index)=>{
    if (item.right) return;
    if (!byLesson.has(item.path)) byLesson.set(item.path,{title:item.skill,rows:[],wrong:0});
    const group=byLesson.get(item.path);
    if (item.selected!=null) group.wrong++;
    group.rows.push({item,index});
  });
  const priorities=[...byLesson].sort(([,a],[,b])=>b.wrong-a.wrong||b.rows.length-a.rows.length);
  const retry=model.kind==="praxis-5091"?"practice":model.kind==="nes-516"?"nes/missed":model.config.guide.route+"/practice";
  return `<section class="panel subsection" aria-labelledby="full-study-guide-heading">
    <h2 id="full-study-guide-heading">Your Updated ${model.kind===praxis5005FullKind?"Science ":""}Study Guide</h2>
    ${priorities.length?`<p>Start with lessons tied to the most incorrect answers. Then review the topics you skipped and retry the questions without notes.</p>
      <ol class="refs science-study-priorities">${priorities.map(([path,{title,rows,wrong}])=>`<li><h3>${html(title)}</h3>
        <p class="meta">${wrong} incorrect · ${rows.length-wrong} unanswered</p>
        <a href="#${html(path)}">Study ${html(title)}</a>
        <ul>${rows.map(({item,index})=>`<li><button type="button" class="button" data-full-jump="${index}">Question ${index+1}</button> ${html(fullExamFeedback(model,item).map(({label,text})=>text || label).join(" ") || item.explanation)}</li>`).join("")}</ul>
      </li>`).join("")}</ol>`:"<p>You answered every selected-response question correctly.</p>"}
    ${model.written.length?`<h3>Written Response Follow-Up</h3><ul class="refs">${model.written.map((item,index)=>
      `<li><button class="button" type="button" data-full-jump="${model.items.length+index}">Written Response ${index+1}</button>
        ${html(model.attempt.responses[index]?.trim()?"Compare your response with the model, self-score it, then revise one scoring criterion.":"Draft this skipped response, then compare it with the model and scoring criteria.")}
        ${model.kind==="full-exam" && praxis5205WrittenTopic(index) ? `<div><a href="#${html(praxis5205WrittenTopic(index).path)}">Study ${html(praxis5205WrittenTopic(index).title)}</a></div>` : ""}</li>`).join("")}</ul>`:""}
    <div class="actions">${priorities.length?(model.kind==="praxis-5091"?startButton("Retry Missed Questions","missed",true):button("Retry Missed Questions",retry,true)):""}
      ${button("Open My Study Plan",model.progress)}</div>
  </section>`;
}

function fullExamSelectedReview(model,outcomes) {
  return `<section class="lesson subsection"><h2 id="full-exam-review-heading">Review Every Answer</h2>
    ${outcomes.map((item,index)=>{
      const status=item.right?"Correct":item.selected==null?"Unanswered":"Incorrect";
      const feedback=fullExamFeedback(model,item);
      const correct=fullExamOptionText(model,item,true);
      return `<section class="science-exam-result-item">
        <div class="science-exam-item-title"><h3 id="full-exam-heading-${index}" tabindex="-1">Question ${index+1} · ${status}</h3>${fullExamFlag(model,index,true)}</div>
        <p>${html(item.prompt)}</p>${item.exhibit?.()??""}
        <p>Your answer · ${html(item.selected==null?"Unanswered":fullExamOptionText(model,item))}</p>
        ${item.right?"":`<p>${Array.isArray(item.correct)?"Correct answers":"Correct answer"} · ${html(correct)}</p>`}
        ${feedback.length?`<p><strong>What to Revisit</strong></p>${feedback.some(note=>note.label)
          ? `<ul class="refs">${feedback.map(({label,text})=>`<li><strong>${html(label)}</strong>${text?" "+html(text):""}</li>`).join("")}</ul>`
          : feedback.map(({text})=>`<p>${html(text)}</p>`).join("")}`:""}
        ${!item.right&&item.selected!=null?`<p><strong>Why the Correct Answer Works</strong></p>`:""}
        <p>${html(item.explanation)}</p>${item.right?"":`<p><a href="#${html(item.path)}">Review ${html(item.skill)}</a></p>`}</section>`;
    }).join("")}
  </section>`;
}

function fullExamTotals(model,outcomes) {
  const correct=outcomes.filter(item=>item.right).length;
  const wrong=outcomes.filter(item=>!item.right&&item.selected!=null).length;
  return (model.attempt.timedOut?"Time expired. ":"")+correct+" of "+outcomes.length+" correct · "+wrong+" incorrect · "+
    (outcomes.length-correct-wrong)+" unanswered"+(model.written.length?" · Written responses are self-scored":"");
}

function fullExamReviewActions(model) {
  return `<nav class="actions subsection" aria-label="Results actions">
    <button type="button" class="button primary" data-full-jump="study">Open Recommended Study</button>
    <button type="button" class="button" data-full-jump="flagged" ${Object.values(model.flags).some(Boolean)?"":"hidden"}>Review Flagged Questions</button>
    <button type="button" class="button" data-full-jump="answers">Review Every Answer</button>
    ${button("Exam Coverage and Targeted Sets",examCoverageRoute(model.kind))}
  </nav>`;
}

function fullPhysicalExamResults(kind,report) {
  const model=fullExamModel(kind,report,true);
  const outcomes=fullExamOutcomes(model);
  const groups=kind==="praxis-5091"?categories.map(category=>[category.short,item=>item.category===category.id]):
    nesDomains.map(domain=>[domain.title,item=>nesCompetencies.some(([code,id])=>item.code===code&&domain.id===id)]);
  return `<article class="narrow science-exam" data-full-kind="${kind}" data-full-review="${fullExamIdentity(model,true)}">
    <a class="breadcrumb" href="#${model.overview}">Assessment Overview</a>
    ${examResultsIntro(model.names+" Full-Length Practice Exam Results",fullExamTotals(model,outcomes))}
    ${fullExamReviewActions(model)}
    <section class="panel"><h2>Results by Category</h2><ul class="refs">${groups.map(([label,matches])=>{
      const subset=outcomes.filter(matches);
      return `<li>${html(label)} · ${subset.filter(item=>item.right).length} of ${subset.length} correct</li>`;
    }).join("")}</ul></section>
    <nav class="subsection" data-full-flagged aria-label="Flagged exam questions">${fullExamFlaggedLinks(model)}</nav>
    ${fullExamStudyGuide(model,outcomes)}${fullExamSelectedReview(model,outcomes)}
    ${fullExamIssueOverview(kind)}${button("Assessment Overview",model.overview)}${examAnnouncement()}${fullExamDialog()}</article>`;
}

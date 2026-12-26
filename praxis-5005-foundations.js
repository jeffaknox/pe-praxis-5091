"use strict";

const praxis5005Foundations = new Map([praxis5005FoundationsEarth,praxis5005FoundationsLife,praxis5005FoundationsPhysical]
  .flatMap(domain=>domain.trim().split("\n")).map(line=>{
    const [id,title,first,second,prompt,answer]=line.split("|");
    return [id,{title,first,second,prompt,answer}];
  }));

function praxis5005TeachFoundations(id) {
  const entry=praxis5005Foundations.get(id);
  if (!entry) return "";
  const {title,first,second,prompt,answer}=entry;
  return `<section class="lesson subsection science-foundations" aria-labelledby="science-foundation-heading">
    <h2 id="science-foundation-heading">Start With the Basics</h2>
    <h3>${html(title)}</h3><p>${html(first)}</p><p>${html(second)}</p>
    <details class="literacy-reveal"><summary>Check Your First Explanation</summary><p>${html(prompt)}</p><p>${html(answer)}</p></details>
  </section>`;
}

function praxis5005FoundationSupport(id) {
  const lab=praxis5005MediaLabs[id];
  if (lab) return `<section class="panel subsection"><h2>${html(lab[0])}</h2>
    <p>${html(lab[1])}</p>${button("Open the Visual Lab",praxis5005Path(id)+"/visual-lab")}</section>`;
  return (praxis5005FoundationVisuals[id]?.()??"")+praxis5005FoundationImage(id)+praxis5005FoundationMedia(id);
}

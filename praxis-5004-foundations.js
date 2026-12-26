"use strict";

const praxis5004Foundations = new Map([praxis5004FoundationsHistory,praxis5004FoundationsGeography,praxis5004FoundationsWorld]
  .flatMap(domain=>domain.trim().split("\n")).map(line=>{
    const [id,title,first,second,prompt,answer]=line.split("|");
    return [id,{title,first,second,prompt,answer}];
  }));

function praxis5004TeachFoundations(id) {
  const {title,first,second,prompt,answer}=praxis5004Foundations.get(id);
  return `<section class="lesson subsection science-foundations" aria-labelledby="social-foundation-heading">
    <h2 id="social-foundation-heading">Start With the Basics</h2>
    <h3>${html(title)}</h3><p>${html(first)}</p><p>${html(second)}</p>
    <details class="literacy-reveal"><summary>Check Your First Explanation</summary><p>${html(prompt)}</p><p>${html(answer)}</p></details>
  </section>`;
}

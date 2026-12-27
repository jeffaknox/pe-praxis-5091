"use strict";

const praxis5004FoundationImages = {
  "I.C.5": ["Migrant Mother, Nipomo, California, 1936","social-migrant-mother.jpg",721,900,
    "Dorothea Lange’s black-and-white photograph of Florence Owens Thompson with three children.",
    "Start by describing what you can see and identifying the photographer, place and date. Then ask what other evidence you would need to connect this household’s situation with a national pattern or a particular New Deal program.",
    "https://hdl.loc.gov/loc.pnp/fsa.8b29516","Dorothea Lange · Library of Congress · No known restrictions"],
  "I.G.1": ["The First Page of the U.S. Constitution","social-constitution-page-one.jpg",500,605,
    "The first page of the signed U.S. Constitution, beginning with the Preamble and Article I.",
    "The Preamble states purposes. Article I begins the institutional framework by establishing the legislative branch. Use the National Archives transcription to distinguish statements of purpose from grants of power.",
    "https://www.archives.gov/milestone-documents/constitution","National Archives · Public Domain"],
  "III.A.1": ["A Model of Grain Storage and Recordkeeping","social-egyptian-granary.jpg",1000,861,
    "An ancient Egyptian model with figures carrying grain and scribes working in compartments of a granary.",
    "Locate the people handling grain and the people keeping records. Their different jobs suggest why a stored agricultural surplus required both labor and administration. The tomb model shows a representation of work, rather than a literal census of workers.",
    "https://www.metmuseum.org/art/collection/search/545281","The Metropolitan Museum of Art · Public Domain"]
};

function praxis5004FoundationImage(id) {
  const image=praxis5004FoundationImages[id];
  if (!image) return "";
  const [title,file,width,height,alt,focus,url,credit]=image;
  return `<figure class="panel subsection science-foundation-figure"><figcaption>${html(title)}</figcaption>
    <img src="./${file}" width="${width}" height="${height}" alt="${html(alt)}" loading="lazy" decoding="async">
    <p>${html(focus)}</p><p class="meta">${resourceLink(url,html(credit),credit.split(" · ").at(-1)==="Public Domain"?credit.split(" · ")[0]:"Library of Congress")}</p>
  </figure>`;
}

const praxis5004NewMedia = {
  "I.B.2": [["Read","Declaration of Independence Transcription","https://www.archives.gov/founding-docs/declaration-transcript","National Archives",
    "Locate a statement about rights and a grievance. Explain what job each statement performs in the argument."]],
  "I.C.5": [["Video","A Picture of Humanity","https://www.loc.gov/item/myloc17","Library of Congress",
    "Notice that the well-known photograph is part of a series. Compare what the image shows with the context that the curator supplies."]],
  "I.D.4": [["Film","Nine From Little Rock","https://www.youtube.com/watch?v=fPVOO5sugMY","National Archives",
    "Identify a moment in the film that shows a practical barrier beyond the court ruling. Remember that this 1964 documentary was produced after the 1957 crisis."],
    ["Read","Brown v. Board of Education","https://www.archives.gov/milestone-documents/brown-v-board-of-education","National Archives",
    "Find the constitutional issue in the decision. Compare it with the film’s evidence about events at one school."]],
  "I.F.2": [["Video","How Is Power Divided in the United States Government?","https://ed.ted.com/lessons/how-is-power-divided-in-the-united-states-government-belinda-stutzman","TED-Ed",
    "Pause after one example. Name the branch acting, the branch affected, and why the action is a check."]],
  "I.G.1": [["Video","How Is Power Divided in the United States Government?","https://ed.ted.com/lessons/how-is-power-divided-in-the-united-states-government-belinda-stutzman","TED-Ed",
    "As the branches appear, connect each one to the article that establishes it."]],
  "II.A.1": [["Read","What Is Latitude?","https://oceanservice.noaa.gov/facts/latitude.html","NOAA National Ocean Service",
    "Trace a line of latitude east–west, then explain why the number still tells you distance north or south of the equator."]],
  "II.A.2": [["Explore","Learning About Map Projections","https://astrogeology.usgs.gov/docs/concepts/camera-geometry-and-projections/learning-about-map-projections/","U.S. Geological Survey",
    "Read the introduction and name the property you would preserve when comparing land area."]],
  "III.A.1": [["Watch","Daily Life in Egypt: Ancient and Modern, 1925","https://www.metmuseum.org/es/perspectives/from-the-vaults-daily-life-in-egypt","The Metropolitan Museum of Art",
    "Use the dated footage to discuss what the filmmakers observed in the twentieth century. Explain why it cannot directly establish ancient practices."]],
  "III.D.1": [["Video","Scarcity and Opportunity Cost","https://www.youtube.com/watch?v=fSo777le8qo","Federal Reserve Bank of St. Louis",
    "At 01:19, pause and identify the one next-best alternative given up in the example."]],
  "III.D.3": [["Video","Equilibrium","https://www.federalreserveeducation.org/teaching-resources/economics/markets/equilibrium","Federal Reserve Education",
    "Pause where the curves intersect. Identify the equilibrium quantity and why buyers and sellers agree at that price."],
    ["Video","Supply","https://www.youtube.com/watch?v=6Q_XxwqtwxY","Federal Reserve Bank of St. Louis",
    "Listen for the difference between a change in selling price and a change in a production cost."]],
  "III.D.6": [["Video","Production Possibilities: Scarcity and Opportunity Cost","https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/the-production-possibilities-frontier-scarcity-and-opportunity-cost","Federal Reserve Education",
    "Choose one move between points on the frontier. Name the added output and the output given up."]],
  "III.D.7": [["Video","The Production Possibilities Curve","https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/the-production-possibilities-frontier-increasing-opportunity-cost","Federal Reserve Education",
    "Trace one move on the curve and mark what output is sacrificed. Contrast that with gaining the capacity to reach a previously unattainable point." ]],
  "III.F.3": [["Video Series","Economic Lowdown: Fiscal Policy","https://www.federalreserveeducation.org/teaching-resources/economics/series/economic-lowdown-video-series","Federal Reserve Education",
    "Choose the fiscal policy entry. For each policy example, identify the spending or tax decision before describing its possible effect."]]
};

function praxis5004FoundationMedia(id) {
  const items=praxis5004NewMedia[id];
  if (!items) return "";
  return `<section class="panel subsection"><h2>Watch, Read, or Explore</h2><ul class="refs science-foundation-media">
    ${items.map(([kind,title,url,publisher,prompt])=>`<li><p><strong>${html(kind)}</strong> ·
      ${resourceLink(url,html(title+" · "+publisher),publisher)}</p><p>${html(prompt)}</p></li>`).join("")}
  </ul></section>`;
}

function praxis5004CoordinateDiagram() {
  return `<figure class="panel subsection science-foundation-figure"><figcaption>Read Latitude First, Then Longitude</figcaption>
    <svg viewBox="0 0 520 250" role="img" aria-label="Simplified coordinate grid. Site A is 30 degrees north, 60 degrees west. Site B is 30 degrees north, 60 degrees east."
      style="display:block;width:100%;height:auto;margin:.65rem auto;border-radius:.6rem">
      <rect width="520" height="250" rx="14" fill="#edf5f8"/>
      <path d="M90 45V194H460V45ZM90 92h370M90 143h370M151 45v149M275 45v149M399 45v149" fill="none" stroke="#8aabbc" stroke-width="1.5"/>
      <path d="M90 143h370M275 45v149" stroke="#397289" stroke-width="2.5"/>
      <g fill="#17384c" text-anchor="middle" font-family="system-ui,sans-serif" font-size="18">
        <text x="50" y="98">30° N</text><text x="47" y="149">0°</text>
        <text x="151" y="223">60° W</text><text x="275" y="223">0°</text><text x="399" y="223">60° E</text>
        <text x="152" y="75">A</text><text x="398" y="75">B</text>
        <text x="357" y="169">Equator</text>
      </g>
      <g fill="#a64f39"><circle cx="151" cy="92" r="6"/><circle cx="399" cy="92" r="6"/></g>
    </svg>
    <p>Both locations lie on the same horizontal line, 30° north of the equator. Site A is west of the prime meridian and Site B is east. This diagram shows how to read a pair of coordinates.</p>
  </figure>`;
}

const praxis5004StudyLabs = {
  "I.C.5": {
    title:"Read a Photograph From the Great Depression", description:"Use an archival photograph to separate observation, context, and a claim about policy.",
    activity:"Describe two visible details without guessing what a person is thinking. Use the catalog and film to identify the place, date, people, and purpose of the documentation. Now propose a second source you would need to test a claim about whether a specific New Deal program helped families like this one.",
    options:["A program’s records together with household or regional evidence about who received help.","A second reproduction of the same photograph without the caption.","A modern chart of the country’s current population."],
    prompt:"Which pair helps connect one family’s circumstances to a specific government response?",
    reason:"The photo documents a particular moment. Program records establish policy and reach. Other household or regional evidence helps establish who actually received assistance."
  },
  "I.G.1": {
    title:"Compare Founding Documents Side by Side",description:"Practice using chronology, purpose, and the text of a primary source.",
    activity:"Use the timeline to place the Declaration, Articles, Constitution, and Bill of Rights in order. Look at the first page of the Constitution, then use the National Archives transcription to locate the Preamble and the opening of Article I. Compare the purpose described at the top with the power assigned in the first article.",
    options:["The Preamble gives broad purposes, and Article I begins laying out the legislature.","The Preamble is the list of the first ten amendments, and Article I declares independence.","The Preamble grants all powers to one branch, and Article I eliminates Congress."],
    prompt:"Which conclusion follows from comparing the Preamble and the opening of Article I?",
    reason:"The Preamble introduces purposes. Article I assigns legislative powers and describes how Congress is organized."
  },
  "II.A.2": {
    title:"Choose the Right Map for the Task",description:"Compare three kinds of geographic questions and the map properties they require.",
    activity:"Start with the atlas world map and find the continents on either side of the Atlantic. Then imagine using a map to compare land area or to plan a walking route. Explain what would need to change in the projection, scale, and information shown for each new purpose.",
    options:["An equal-area projection with both regions shown at the same scale.","A world map that prioritizes local shapes but greatly enlarges polar areas.","A city street map showing only one region."],
    prompt:"Which display would make a comparison of land area more reliable?",
    reason:"An equal-area projection preserves relative land area. A map that preserves another property may be excellent for another task but can mislead on size."
  },
  "III.D.3": {
    title:"Trace a Price Change in a Market",description:"Distinguish moving along a curve, shifting one curve, and finding the new equilibrium.",
    activity:"Begin with the original demand and supply curves. Mark their intersection. Now imagine more buyers want the product at every price while production conditions stay the same. Follow the new demand curve to its intersection with supply. Compare price and quantity at both points.",
    options:["Demand shifts and the market moves along the unchanged supply curve.","Supply shifts because sellers sell a larger quantity at the new price.","Neither curve shifts because the good remains the same."],
    prompt:"Which statement describes what happens when demand rises and supply conditions stay fixed?",
    reason:"Higher demand moves the demand curve. Suppliers react to the higher equilibrium price through a movement along the original supply curve."
  }
};

function praxis5004FoundationSupport(id) {
  const lab=praxis5004StudyLabs[id];
  if (lab) return `<section class="panel subsection"><h2>${html(lab.title)}</h2><p>${html(lab.description)}</p>
    ${button("Open the Study Lab",praxis5004Path(id)+"/study-lab")}</section>`;
  return (id==="II.A.1"?praxis5004CoordinateDiagram():"")+praxis5004FoundationImage(id)+praxis5004FoundationMedia(id);
}

function praxis5004StudyLab(id) {
  const lab=praxis5004StudyLabs[id];
  const path=praxis5004Path(id);
  const evidence=id==="I.G.1"?praxis5004AtlasTimeline("founding"):
    id==="II.A.2"?praxis5004AtlasMap("world-regions"):id==="III.D.3"?praxis5004MarketChart():"";
  return `<article class="narrow"><a class="breadcrumb" href="#${path}">${html(praxis5004Lessons.get(id).title)}</a>
    ${intro(lab.title,lab.description)}
    ${praxis5004FoundationImage(id)}${evidence}
    <section class="lesson subsection"><h2>Work With the Evidence</h2><p>${html(lab.activity)}</p></section>
    ${praxis5004Case("Check Your Interpretation",lab.prompt,lab.options,0,lab.reason)}
    ${praxis5004FoundationMedia(id)}
    <div class="actions">${button("Return to the Lesson and Skill Quiz",path,true)}</div>
  </article>`;
}

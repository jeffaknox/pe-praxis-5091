"use strict";

const creditsCommons = "https://commons.wikimedia.org/wiki/File:";
const creditsNaturalEarth = "https://www.naturalearthdata.com/about/terms-of-use/";
const creditsCC0 = "https://creativecommons.org/publicdomain/zero/1.0/";
const creditsCCBY = "https://creativecommons.org/licenses/by/3.0/";
const creditsCCBYSA = "https://creativecommons.org/licenses/by-sa/4.0/";
const creditsPEAnatomy = "concept/concept-1-a-5";
const creditsLiteraryMedia = "tennessee/elementary-education/praxis-5002/reading/I.B.4";

const thirdPartyImageCredits = [
  {
    file: "praxis-skeleton-atlas.jpg", title: "701 Axial Skeleton", credit: "OpenStax College, Anatomy & Physiology",
    source: [creditsCommons + "701_Axial_Skeleton-01.jpg", "Wikimedia Commons source record", "Wikimedia Commons"],
    rights: [creditsCCBY, "CC BY 3.0", "Creative Commons"],
    note: "The study guide uses a local copy and presents cropped views with identification markers.",
    path: creditsPEAnatomy
  },
  {
    file: "https://upload.wikimedia.org/wikipedia/commons/1/1d/808_Hip_Bone.jpg", title: "808 Hip Bone",
    credit: "OpenStax College, Anatomy & Physiology",
    source: [creditsCommons + "808_Hip_Bone.jpg", "Wikimedia Commons source record", "Wikimedia Commons"],
    rights: [creditsCCBY, "CC BY 3.0", "Creative Commons"],
    note: "The full diagram is displayed from Wikimedia Commons.",
    path: creditsPEAnatomy
  },
  ...[
    ["c/c4/Anterior_View_of_Muscles.jpg", "Anterior View of Muscles"],
    ["6/69/Posterior_View_of_Muscles.jpg", "Posterior View of Muscles"]
  ].map(([file, title]) => ({
    file: "https://upload.wikimedia.org/wikipedia/commons/" + file, title,
    credit: "CFCF’s crop of an OpenStax College anatomy illustration",
    source: [creditsCommons + file.split("/").pop(), "Wikimedia Commons source record", "Wikimedia Commons"],
    rights: [creditsCCBYSA, "CC BY-SA 4.0", "Creative Commons"],
    note: "The study exercises crop the displayed views and add identification markers. The adapted diagram portions remain under CC BY-SA 4.0.",
    path: creditsPEAnatomy
  })),
  {
    file: "science-usgs-water-cycle.png", title: "Water Cycle Diagram",
    credit: "U.S. Geological Survey Water Data Visualizations Team and Water Science School. H. Corson-Dosch, C. Nell, R. Volentine, A. A. Archer, E. Bechtel, J. L. Bruce, N. Felts, T. A. Gross, D. Lopez-Trujillo, C. E. Riggs, and E. K. Read.",
    source: ["https://www.usgs.gov/media/images/water-cycle-diagram-diagram-only", "USGS image and credits", "U.S. Geological Survey"],
    note: "Public domain per the USGS image record.",
    path: praxis5005Path("I.B.3") + "/visual-lab"
  },
  {
    file: "science-kilauea-lava.jpg", title: "Pahoehoe From Kīlauea Eruption, 1989",
    credit: "Photograph by J. D. Griggs, U.S. Geological Survey",
    source: ["https://www.usgs.gov/media/images/pahoehoe-kilauea-eruption-1989", "USGS photo record", "U.S. Geological Survey"],
    note: "Public domain per the USGS photo record.",
    path: praxis5005Path("I.C.5")
  },
  {
    file: "science-lunar-mosaic.jpg", title: "Moon Mosaic",
    credit: "NASA Scientific Visualization Studio. Visualization by Ernie Wright (USRA), using data from the Lunar Reconnaissance Orbiter.",
    source: ["https://science.nasa.gov/svs/moon-mosaic/", "NASA source and full contributor credits", "NASA"],
    rights: ["https://www.nasa.gov/nasa-brand-center/images-and-media/", "NASA media use guidelines", "NASA"],
    note: "Reproduced for an educational lesson under NASA’s media use guidelines.",
    path: praxis5005Path("I.D.5") + "/visual-lab"
  },
  {
    file: "science-onion-cells.jpg", title: "Living Cells of Onion Epidermis",
    credit: "Berkshire Community College Bioscience Image Library",
    source: [creditsCommons + "Living_cells_of_onion_epidermis_(34062338020).jpg", "Wikimedia Commons source record", "Wikimedia Commons"],
    rights: [creditsCC0, "CC0 1.0 Public Domain Dedication", "Creative Commons"],
    path: praxis5005Path("II.A.2")
  },
  {
    file: "social-migrant-mother.jpg", title: "Migrant Mother, Nipomo, California, 1936",
    credit: "Dorothea Lange, Farm Security Administration/Office of War Information Photograph Collection, Library of Congress, LC-DIG-fsa-8b29516",
    source: ["https://hdl.loc.gov/loc.pnp/fsa.8b29516", "Library of Congress digital negative record", "Library of Congress"],
    rights: ["https://www.loc.gov/rr/print/res/071_fsab.html", "Library of Congress collection rights advisory", "Library of Congress"],
    note: "The Library of Congress identifies no known restrictions for this collection.",
    path: praxis5004Path("I.C.5") + "/study-lab"
  },
  {
    file: "social-constitution-page-one.jpg", title: "First Page of the U.S. Constitution, 1787",
    credit: "United States Constitutional Convention. Digitized and made available by the National Archives.",
    source: ["https://www.archives.gov/milestone-documents/constitution", "National Archives document and image", "National Archives"],
    note: "Public-domain historical document.",
    path: praxis5004Path("I.G.1") + "/study-lab"
  },
  {
    file: "social-egyptian-granary.jpg", title: "Model of a Granary With Scribes",
    credit: "The Metropolitan Museum of Art, object record 545281. Ancient Egyptian maker unidentified.",
    source: ["https://www.metmuseum.org/art/collection/search/545281", "The Met collection record", "The Metropolitan Museum of Art"],
    rights: [creditsCC0, "CC0 1.0 Public Domain Dedication", "Creative Commons"],
    note: "The Met labels the object image public domain under its Open Access program.",
    path: praxis5004Path("III.A.1") + "/study-lab"
  }
];

const teachingMapCredits = [
  ...Object.entries(praxis5004MapData).map(([id, map]) => ({
    file: "praxis-5004-map-" + id + ".webp", title: map.title,
    source: map.source && [map.source[1], map.source[0], externalResourcePublisher(map.source[1])],
    path: praxis5004Route + "/maps-timelines"
  })),
  {
    file: "nes-113-indus-map.webp", title: "The Indus Valley in Northwestern South Asia",
    source: ["https://whc.unesco.org/en/list/138", "Archaeological Ruins at Moenjodaro", "UNESCO World Heritage Centre"],
    path: nes113TopicById.get("0006.3").path
  }
];

const originalVisualCredits = [
  ...Object.entries(praxis5205TeachingImages).map(([key, [title, , code]]) => {
    const category = code.split(".")[0];
    const section = category === "All" ? praxisAcrossCategories : praxisReadingSections.find(item => item.number === category);
    return ["praxis-5205-" + key + ".jpg", title, praxis5205TopicPath(section, code)];
  }),
  ...Object.entries(nes114TeachingPhotos).map(([key, [title]]) => [
    "nes-114-" + key + "-tools.jpg", title, nes114TopicById.get(nes114PhotoLessons[key][0]).path
  ]),
  ["teacher-licensure-exams-logo.webp", "Teacher Licensure Exams Logo", "licensure"],
  ["audit-landing.jpg", "Landing and Teacher Observation", "concept/concept-3-a-11"],
  ["audit-literary.jpg", "Children and a Dog Outside a Bakery", creditsLiteraryMedia],
  ["depth-pe.jpg", "Gym Activity Stations and Teacher Sight Lines", "lesson/routines-active-supervision-and-equitable-practice"],
  ["depth-reading.jpg", "Classroom Reading and Writing Conference", nes890ObjectivePath("0009") + "/0009.2"],
  ["elementary-classroom.jpg", "Elementary Education Classroom", "tennessee/elementary-education"],
  ["nes-113-ad-evidence.jpg", "Fictional Reusable-Bottle Advertisement", nes113TopicById.get("0003.12").path],
  ["nes-113-riverfront.jpg", "Fictional Riverfront and Footbridge", nes113TopicById.get("0007.2").path],
  ["nes-890-station-evidence.jpg", "Ari at the Station", nes890ObjectivePath("0006") + "/0006.6"],
  ["reading-stage-rehearsal.jpg", "Alternate Staging of the Reading Scene", creditsLiteraryMedia],
  ["nes-113-chart-baselines.webp", "Same Numbers, Different Baselines", nes113TopicById.get("0003.12").path],
  ["nes-113-demand-curves.webp", "Movement Along Demand and a Shift in Demand", nes113TopicById.get("0005.12").path],
  ["nes-113-elapsed-timeline.webp", "Project Intervals on a Common Time Scale", nes113TopicById.get("0006.1").path],
  ["nes-113-garden-trends.webp", "Community Gardens by District", nes113TopicById.get("0007.9").path],
  ["nes-113-population-distribution.webp", "Equal Density, Different Settlement Patterns", nes113TopicById.get("0007.5").path],
  ["nes-113-return-sweep.webp", "How to Track Print Across Two Lines", nes113TopicById.get("0001.3").path],
  ["praxis-5003-angle-acute.webp", "Acute Angle Diagram (45°)", praxis5003Path("III.A.2")],
  ["praxis-5003-angle-right.webp", "Right Angle Diagram (90°)", praxis5003Path("III.A.2")],
  ["praxis-5003-angle-obtuse.webp", "Obtuse Angle Diagram (120°)", praxis5003Path("III.A.2")],
  ["praxis-5003-angle-straight.webp", "Straight Angle Diagram (180°)", praxis5003Path("III.A.2")],
  ["praxis-directional-position.svg", "Directional Terms in Anatomical Position", creditsPEAnatomy],
  ["praxis-directional-relationships.svg", "Anatomical Directional Relationships", creditsPEAnatomy],
  ["praxis-landing-phases.svg", "Quadriceps Action Across Landing Phases", creditsPEAnatomy],
  ["praxis-muscle-structure.svg", "Muscle Structure From Whole Muscle to Myofibril", creditsPEAnatomy],
  ["praxis-softball-force.svg", "Softball Force Play and Tag Play", "lesson/softball-force-plays-tactics-and-skill-cues"],
  ["praxis-volleyball-rotation.svg", "Six-Person Volleyball Rotation", "lesson/volleyball-controlled-contacts-rotation-and-team-play"]
];

function creditsSourceLink(record) {
  if (!record) return "";
  const [url, label, publisher] = record;
  return resourceLink(url, html(resourceLinkLabel(label, publisher)), publisher);
}

function contentCredits() {
  const count = publishedResourceCredits.reduce((total, [, records]) => total + records.length, 0);
  return `<article class="narrow">
    ${intro("Content and Media Credits", "Source, creator, and reuse information for the images, maps, videos, documents, and learning resources used across Teacher Licensure Exams.")}
    <nav class="actions" aria-label="Credits sections">
      <a href="#credits" data-credits-jump="image-credits">Images and Diagrams</a>
      <a href="#credits" data-credits-jump="map-credits">Maps and Illustrations</a>
      <a href="#credits" data-credits-jump="publisher-credits">Resource Directory</a>
    </nav>
    <section class="panel subsection" id="image-credits" tabindex="-1">
      <h2>Third-Party Images and Diagrams</h2>
      <ul class="refs credits-assets">${thirdPartyImageCredits.map(item => `<li data-credited-image="${html(item.file)}">
        <strong>${html(item.title)}</strong><p>${sentence(item.credit)}</p>
        ${item.note ? `<p>${html(item.note)}</p>` : ""}
        <p>${[creditsSourceLink(item.source), creditsSourceLink(item.rights), `<a href="#${html(item.path)}">View in the Study Guide</a>`].filter(Boolean).join(" · ")}</p>
      </li>`).join("")}</ul>
    </section>
    <section class="panel subsection" id="map-credits" tabindex="-1">
      <h2>Maps, Charts, and Illustrations</h2>
      <details class="literacy-reveal">
        <summary>Teaching Maps With Natural Earth Basemaps</summary>
        <p>Teacher Licensure Exams prepared the maps and teaching annotations using public-domain land data from
          ${creditsSourceLink([creditsNaturalEarth, "Natural Earth Terms of Use", "Natural Earth"])}.
          The annotations, arrows, routes, and historical labels are instructional additions.</p>
        <ul class="refs credits-assets">${teachingMapCredits.map(({file, title, source, path}) =>
          `<li data-credited-image="${html(file)}"><strong>${html(title)}</strong>
            <p><a href="#${html(path)}">View in the Study Guide</a>${source ? " · " + creditsSourceLink(source) : ""}</p></li>`).join("")}</ul>
      </details>
      <details class="literacy-reveal">
        <summary>Illustrations, Charts, and Diagrams Prepared for the Study Guides</summary>
        <p>Teacher Licensure Exams prepared the following illustrative scenes and teaching figures. The site also prepares its own diagrams, timelines, and fictional practice exhibits within lessons.</p>
        <ul class="refs credits-assets">${originalVisualCredits.map(([file, title, path]) =>
          `<li data-credited-image="${html(file)}"><a href="#${html(path)}">${html(title)}</a></li>`).join("")}</ul>
      </details>
    </section>
    <section class="panel subsection" id="publisher-credits" tabindex="-1">
      <h2>Videos, Documents, and External Resources</h2>
      <p>Exam frameworks, registration details, and publisher samples link to ETS or Pearson. The directory also lists resources from government agencies, museums, universities, educators, and other publishers. Linked resources open at the provider. Some providers require an account or subscription.</p>
      <p>Videos marked “Embedded YouTube player” are by Jeff Knox and play through YouTube’s player. Other videos open at the credited provider. Source and license terms are available at the linked records.</p>
      <label class="credits-filter">Find a resource or publisher
        <input type="search" data-credits-filter maxlength="100" autocomplete="off" placeholder="e.g., NASA or reading fluency">
      </label>
      <p class="meta" role="status" data-credits-count>${count} resources from ${publishedResourceCredits.length} publishers and creators.</p>
      ${publishedResourceCredits.map(([publisher, records]) =>
        `<details class="literacy-reveal credits-publisher" data-credits-publisher="${html(publisher)}">
          <summary>${html(publisher)} · ${records.length}</summary>
          <ul class="refs credits-assets">${records.map(([label, url, guides, embedded]) => `<li data-credits-item>
            ${resourceLink(url, html(label), publisher)}<p class="meta">${embedded ? "Embedded YouTube player · " : ""}${html(guides.join(" · "))}</p>
          </li>`).join("")}</ul>
        </details>`).join("")}
    </section>
  </article>`;
}

document.addEventListener("input", event => {
  if (!event.target.matches("[data-credits-filter]")) return;
  const query = siteSearchWords(event.target.value);
  const directory = event.target.closest("#publisher-credits");
  let entries = 0;
  let publishers = 0;
  for (const group of directory.querySelectorAll("[data-credits-publisher]")) {
    let visible = 0;
    for (const item of group.querySelectorAll("[data-credits-item]")) {
      const label = siteSearchWords(group.dataset.creditsPublisher + " " + item.textContent).join(" ");
      item.hidden = !query.every(word => label.includes(word));
      if (!item.hidden) visible++;
    }
    entries += visible;
    publishers += Number(visible > 0);
    group.hidden = !visible;
    group.open = query.length > 0 && visible > 0;
  }
  directory.querySelector("[data-credits-count]").textContent = entries
    ? `${entries} ${entries === 1 ? "resource" : "resources"} from ${publishers} ${publishers === 1 ? "publisher or creator" : "publishers and creators"}.`
    : "No matching resources.";
});

document.addEventListener("click", event => {
  const link = event.target.closest("[data-credits-jump]");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const target = document.getElementById(link.dataset.creditsJump);
  target.focus();
  target.scrollIntoView({block: "start"});
});

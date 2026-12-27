"use strict";

const praxis5005FoundationImages = {
  "I.B.3": ["Follow Water Through a Real Landscape", "science-usgs-water-cycle.png", 1550, 809,
    "A landscape diagram with ocean, clouds, rivers, soil, and groundwater. Arrows show water moving between these places.",
    "Find a route from water in the ocean to water in a stream. Then find a route that goes through soil before reaching the stream.",
    "https://www.usgs.gov/media/images/water-cycle-diagram-diagram-only","U.S. Geological Survey Water Data Visualizations Team and Water Science School · Public Domain"],
  "I.C.5": ["See New Volcanic Rock Forming at Kīlauea", "science-kilauea-lava.jpg", 733, 1100,
    "A small channel of red lava spreads and cools into dark, ropy rock on Hawaiʻi Island.",
    "The dark surface is cooling lava. This photograph shows how new rock forms at a currently active volcano. The ages and locations of many volcanoes, rather than this image alone, tell us how the plate moved.",
    "https://www.usgs.gov/media/images/pahoehoe-kilauea-eruption-1989","J. D. Griggs · U.S. Geological Survey · Public Domain"],
  "I.D.5": ["The Face of a Full Moon", "science-lunar-mosaic.jpg", 900, 900,
    "A full lunar disk with dark plains and brighter cratered areas across the visible face.",
    "The round outline is the disk we see at full moon. The dark plains inside the disk are darker surface material. They are different from the large unlit portion that produces a crescent.",
    "https://science.nasa.gov/svs/moon-mosaic/","NASA Scientific Visualization Studio, visualization by Ernie Wright (USRA)"],
  "II.A.2": ["Look at Real Onion Epidermis Cells", "science-onion-cells.jpg", 1250, 704,
    "A microscope view of connected rows of elongated onion epidermal cells with visible walls.",
    "Trace the straight edges separating neighboring cells. They show the walls common to these plant cells. The pictured onion tissue is not a green leaf, so avoid expecting a row of prominent green chloroplasts.",
    "https://commons.wikimedia.org/wiki/File:Living_cells_of_onion_epidermis_(34062338020).jpg",
    "Berkshire Community College Bioscience Image Library · CC0 1.0"]
};

function praxis5005FoundationImage(id) {
  const image=praxis5005FoundationImages[id];
  if (!image) return "";
  const [title,file,width,height,alt,focus,url,credit]=image;
  return `<figure class="panel subsection science-foundation-figure"><figcaption>${html(title)}</figcaption>
    <img src="./${file}" width="${width}" height="${height}" alt="${html(alt)}" loading="lazy" decoding="async">
    <p>${html(focus)}</p>
    <p class="meta">${resourceLink(url,html(credit),credit.split(" · ")[0])}</p>
  </figure>`;
}

const praxis5005NewMedia = {
  "I.B.3": [["Video","The USGS Water Cycle Diagram","https://www.usgs.gov/media/videos/new-water-cycle-diagram-revealed","U.S. Geological Survey",
    "Begin at 02:21 for the diagram introduction. Choose one reservoir and find a process that moves water into or out of it."]],
  "I.B.7": [["Video","Plate Tectonics in Action","https://www.usgs.gov/media/videos/pubtalk-72007-plate-tectonics-action","U.S. Geological Survey",
    "Use the maps of earthquakes and volcanoes to compare where the two hazards occur. This is a longer lecture, so use it after learning the three boundary motions."]],
  "I.D.3": [["Video","What Causes Seasons?","https://science.nasa.gov/eclips/videos/what-causes-seasons/","NASA",
    "Watch which hemisphere tilts toward the Sun and explain what changes about daylight hours and Sun angle."]],
  "I.D.5": [["Video","Our World: Moon Phases","https://science.nasa.gov/eclips/videos/moon-phases/","NASA",
    "Pause at one phase and sketch the Sun, Earth, and Moon positions. Shade the part of the Moon’s visible face that receives no direct sunlight."],
    ["Video","Understanding Lunar Eclipses","https://science.nasa.gov/learn/heat/resource/understanding-lunar-eclipses/","NASA",
    "Follow the path of Earth’s shadow. Explain why a normal full moon doesn’t necessarily pass into that shadow."]],
  "I.D.6": [["Explore","Tides and Coastal Water Levels","https://www.noaa.gov/education/resource-collections/ocean-coasts/tides","NOAA",
    "Find an example that distinguishes regular tidal changes from other causes of changes in coastal water level."]],
  "I.E.3": [["Video","What Causes Seasons?","https://science.nasa.gov/eclips/videos/what-causes-seasons/","NASA",
    "Use the example to explain why the two hemispheres have opposite seasons even though they are on the same planet."]],
  "II.A.10": [["Video","Photosynthesis: An Overview","https://www.youtube.com/watch?v=BCIY_xELfaA","HHMI BioInteractive",
    "Track water and carbon dioxide as inputs and identify where the plant stores chemical energy. The first overview is enough for this lesson."]],
  "II.A.11": [["Interact","The Eukaryotic Cell Cycle and Cancer","https://www.biointeractive.org/classroom-resources/eukaryotic-cell-cycle-and-cancer","HHMI BioInteractive",
    "Start with the cell-cycle diagram. Mark when DNA is copied and when the copies are separated, then follow one checkpoint."]],
  "II.G.4": [["Video","Microscope Footage of Normal and Cancer Cells","https://www.youtube.com/watch?v=CszT8SZEuAQ","National Cancer Institute",
    "The footage has no narration. Compare the early normal-cell view with the cancer-cell view after 01:20. Describe what you can observe without assuming the footage alone explains the cause."]],
  "III.D.6": [["Interact","Circuit Construction Kit: DC","https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc","PhET, University of Colorado Boulder",
    "Build one battery and two bulbs on separate branches. Open one branch and see whether the remaining bulb has a closed path."]]
};

function praxis5005FoundationMedia(id) {
  const items=praxis5005NewMedia[id];
  if (!items) return "";
  return `<section class="panel subsection"><h2>Watch or Explore</h2><ul class="refs science-foundation-media">
    ${items.map(([kind,title,url,publisher,prompt])=>`<li><p><strong>${html(kind)}</strong> ·
      ${resourceLink(url,html(title+" · "+publisher),publisher)}</p><p>${html(prompt)}</p></li>`).join("")}
  </ul></section>`;
}

function praxis5005FoundationFigure(title,description,content,notes,height=208) {
  return `<figure class="panel subsection science-foundation-figure"><figcaption>${html(title)}</figcaption>
    <svg viewBox="0 0 540 ${height}" role="img" aria-label="${html(description)}">
      <rect width="540" height="${height}" rx="15" fill="#edf5f8"/>
      <g font-family="system-ui,sans-serif" font-size="20" fill="#17374b" text-anchor="middle">${content}</g>
    </svg><p>${html(notes)}</p></figure>`;
}

const praxis5005FoundationVisuals = {
  "I.A.6":()=>praxis5005FoundationFigure("Which Wave Can Cross the Liquid?",
    "A diagram shows both waves on the left side of a liquid band. The P-wave arrow crosses the band. The S-wave arrow stops before entering it.",
    `<rect x="193" y="18" width="154" height="168" rx="10" fill="#bedfeb"/>
    <text x="270" y="45" font-weight="700">Liquid layer</text>
    <path d="M72 81H459l-16-10m16 10-16 10" fill="none" stroke="#16748b" stroke-width="5" stroke-linejoin="round"/>
    <path d="M72 139H177m0-10v20" fill="none" stroke="#963f34" stroke-width="5"/>
    <text x="86" y="67">P wave</text><text x="86" y="126">S wave</text>
    <text x="414" y="117" fill="#166070">Transmitted</text><text x="270" y="156" fill="#83352b">No direct S wave</text>`,
    "This diagram models a compression wave crossing a liquid and a shear wave stopping at it. It leaves out reflected waves and bending at the boundaries."),
  "I.B.7":()=>praxis5005FoundationFigure("Three Ways Plates Move at a Boundary",
    "From left to right, arrows point away from a boundary, toward a boundary with one plate descending, and past one another alongside a boundary.",
    `<g stroke="#c2d9e2" fill="#fff"><rect x="10" y="12" width="166" height="179" rx="10"/><rect x="187" y="12" width="166" height="179" rx="10"/><rect x="364" y="12" width="166" height="179" rx="10"/></g>
    <g font-weight="700"><text x="93" y="45">Divergent</text><text x="270" y="45">Convergent</text><text x="447" y="45">Transform</text></g>
    <g stroke="#117987" stroke-width="4" fill="none" stroke-linecap="round">
      <path d="M80 106H34l12-10m-12 10 12 10m60-10h46l-12-10m12 10-12 10"/>
      <path d="M209 89h44l-10-8m10 8-10 8m89-8h-44l10-8m-10 8 10 8"/>
      <path d="M424 132V78l-9 12m9-12 9 12m37-12v54l-9-12m9 12 9-12"/>
    </g>
    <path d="M93 82v60m354-68v68" stroke="#6e95a9" stroke-width="3" stroke-dasharray="4 5"/>
    <path d="M205 114H259l44 29m-30-29h59" fill="none" stroke="#aa6237" stroke-width="5"/>
    <g font-size="16"><text x="93" y="174">Move apart</text><text x="270" y="174">One plate can sink</text><text x="447" y="174">Slide past</text></g>`,
    "The first and third panels show motion from above. The middle panel uses a side view to show one possible convergent boundary, where one plate descends beneath the other."),
  "II.B.3":()=>`<figure class="panel subsection science-foundation-figure"><figcaption>Build an Aa × Aa Punnett Square</figcaption>
    ${depthTable(["Possible Allele Combinations",["First Parent ↓ · Second Parent →","A","a"],[["A","AA","Aa"],["a","Aa","aa"]]])}
    <p>Each box pairs one allele from the left with one from above. Count three dominant-phenotype boxes only if the scenario specifies complete dominance.</p></figure>`,
  "II.B.4":()=>praxis5005Flow("Compare the Division Paths",[
    ["Start","DNA is copied before either process."],["Mitosis","One division separates sister chromatids. Two cells keep the original chromosome number."],
    ["Meiosis","Homologous pairs separate first. Sister chromatids separate next. The final products have half as many chromosome sets."]
  ],"Trace each division path separately from the same starting point."),
  "III.A.1":()=>praxis5005FoundationFigure("A Particle View of Melting and Evaporation",
    "Three equal boxes contain nine dots each. In the solid they are in a regular grid, in the liquid they cluster near the bottom, and in the gas they are spread throughout the box.",
    `<g stroke="#c2d9e2" fill="#fff"><rect x="11" y="13" width="160" height="168" rx="10"/><rect x="190" y="13" width="160" height="168" rx="10"/><rect x="369" y="13" width="160" height="168" rx="10"/></g>
    <g font-weight="700"><text x="91" y="41">Solid</text><text x="270" y="41">Liquid</text><text x="449" y="41">Gas</text></g>
    <g fill="#16748b">${[
      [[68,85],[91,85],[114,85],[68,108],[91,108],[114,108],[68,131],[91,131],[114,131]],
      [[239,146],[259,146],[280,146],[301,146],[246,127],[270,127],[291,127],[262,109],[284,106]],
      [[399,63],[468,64],[505,76],[423,94],[460,112],[506,130],[391,142],[434,151],[479,154]]
    ].flat().map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/>`).join("")}</g>`,
    "All three models contain the same number of particles. The dots model arrangement and spacing. Their size and distance are illustrative."),
  "III.D.6":()=>praxis5005FoundationFigure("One Closed Loop and Two Closed Branches",
    "Series diagram at left has two bulbs on a single loop. The parallel diagram at right has one bulb on each of two paths between the same connection points.",
    `<rect x="13" y="12" width="246" height="178" rx="10" fill="#fff"/><rect x="281" y="12" width="246" height="178" rx="10" fill="#fff"/>
    <g font-weight="700"><text x="136" y="42">Series</text><text x="404" y="42">Parallel</text></g>
    <g fill="none" stroke="#16748b" stroke-width="3" stroke-linecap="round">
      <path d="M128 153H48V77h177v76h-81M128 164v-22m16 18v-14"/>
      <path d="M396 169h-80V77h177v92h-81M316 119h177M396 180v-22m16 18v-14"/>
    </g>
    <g fill="#fff2d5" stroke="#895b35" stroke-width="2">${[[105,77],[169,77],[404,77],[404,119]].map(([x,y])=>
      `<circle cx="${x}" cy="${y}" r="12"/><path d="M${x-7} ${y-7}l14 14m0-14-14 14" fill="none"/>`).join("")}</g>
    <g fill="#16748b"><circle cx="316" cy="119" r="4"/><circle cx="493" cy="119" r="4"/></g>`,
    "Circles with crosses represent bulbs. The unequal bars at the bottom represent the battery. Trace each route from one battery terminal to the other.")
};

const praxis5005MediaLabs = {
  "I.B.3": ["Trace the Water Cycle", "Use a real landscape diagram and a short observation exercise.", "Pick one drop of water in the ocean. Trace an ocean-to-stream route through the air, then trace a second route from precipitation through groundwater. In each case, name where the water is stored and what moves it.",
    "If water enters a stream after traveling through a layer of permeable rock, did all the stream water reach it as surface runoff?", "No. Groundwater can move below the surface and discharge into a stream."],
  "I.D.5": ["Model Phases and Eclipses", "Compare a photograph with a model and NASA’s animations.", "Use a stationary lamp as the Sun and a ball as the Moon. Keep the ball above the shadow of your head. Slowly move it around yourself and sketch the lit part you see. Then test an aligned position where a shadow can actually fall on a body.",
    "When you see half of the ball’s disk lit, does that mean sunlight illuminates only one quarter of the ball’s whole surface?", "No. The lamp still illuminates about half of the ball. You see about half of the illuminated side when viewed from a right angle."],
  "III.D.6": ["Build and Test a Parallel Circuit", "Follow a circuit diagram, then build it in an interactive model.", "Build two parallel branches with a bulb in each. Open the wire in the first branch and predict the second bulb’s state before running the model. Then open the shared wire between the battery and the branching point. Compare the two results.",
    "Why does opening the shared wire have a different effect from opening a wire in one branch?", "The shared wire is part of both complete paths. Opening it interrupts both paths, while opening one branch leaves the other path intact."]
};

function praxis5005MediaLab(id) {
  const [title,description,activity,prompt,reason]=praxis5005MediaLabs[id];
  const path=praxis5005Path(id);
  return `<article class="narrow"><a class="breadcrumb" href="#${path}">${html(praxis5005Lessons.get(id).title)}</a>
    ${intro(title,description)}
    ${praxis5005FoundationImage(id)}
    ${praxis5005FoundationVisuals[id]?.()??""}
    <section class="lesson subsection"><h2>Try the Model</h2><p>${html(activity)}</p>
      <p>${html(prompt)}</p><details class="literacy-reveal"><summary>Check Your Reasoning</summary><p>${html(reason)}</p></details>
    </section>
    ${praxis5005FoundationMedia(id)}
    <div class="actions">${button("Return to the Lesson and Skill Quiz",path,true)}</div>
  </article>`;
}

"use strict";

const nes114Teaching = {
  ...nes114MathTeaching, ...nes114ModelTeaching, ...nes114ScienceTeaching, ...nes114ArtsTeaching
};

const nes114TeachingPhotos = {
  numeracy: ["Base-Ten Blocks and Linking Cubes", "Loose cubes, joined rods, and a flat grid on a work surface.",
    "Identify the units, rods, and flat before modeling a number. In the activity, a true ten rod represents ten ones."],
  fractions: ["Fraction Strips and Circular Pieces", "Colored strips of several lengths next to circular sectors.",
    "For any comparison, use kits whose wholes match. Verify that parts of a single denominator are equal before assigning labels."],
  geometry: ["Geoboard, Square Tiles, and Right-Angle Guide", "A pegboard with elastic outlines, a stack of square tiles, and a clear triangular guide.",
    "Compare what each tool reveals: a band traces a boundary, square tiles fill a region, and the corner guide tests an angle."],
  science: ["Materials for a Low-Voltage Circuit", "A small bulb and its socket, insulated clip leads, a covered battery holder, and copper and plastic samples.",
    "Identify the source, load, and connectors. The separated materials form an open circuit until connected in a complete path."],
  ramp: ["Cart, Ramp, and Surface Samples", "A toy cart, low wooden ramp, measuring strip, and smooth and textured surfaces.",
    "Use the ramp to set the release point and the strip to measure. Compare surfaces in a separate trial while keeping the starting height fixed."],
  art: ["Art Tools and Sample Marks", "Brushes, a pencil, and paper with lines, stippling, and a paint wash.",
    "Point to one visible mark, identify a tool that could make it, and describe the action that produces the effect."],
  seedling: ["Seedlings for a Growth Investigation", "Three seedlings of different sizes in individual cups, each with space for a label, beside a ruler.",
    "Give each cup a label. Record height from the same reference point each time. The illustration shows equipment and observations a class could record; it does not establish why one plant is taller."],
  sound: ["Ruler and Tuning Fork for a Vibration Demonstration", "A ruler held at a desk edge by a book, with a tuning fork and soft striker nearby.",
    "Compare the sound from different overhanging lengths of the same ruler. Keep the material and how gently you release it similar. Use the fork as another visible or audible example of a vibrating object."],
  space: ["Lamp, Globe, and Moon Model", "A lamp beside a tilted globe and a small foam ball mounted on a stand.",
    "Use the lamp as the Sun. For Moon phases, move the ball around the observer and track how much of its sunlit half is visible. For seasons, carry the globe around the lamp while keeping its axis pointed in a fixed direction. These sizes and distances are for demonstration."],
  movement: ["Equipment for Movement Practice", "Floor markers, soft balls of different sizes, and scarves arranged on a gym floor.",
    "A scarf falls slowly, a soft ball changes the pace of a catch, and floor markers help learners see boundaries and pathways."]
};

const nes114PhotoLessons = {
  numeracy: ["0001.1","0001.3","0001.6","0001.8","0001.11","0001.12","0002.5","0003.3","0003.4"],
  fractions: ["0002.1","0002.2","0002.3","0002.4","0002.10","0002.12","0002.13"],
  geometry: ["0004.1","0004.3","0004.4","0004.5"],
  science: ["0007.7","0007.8","0007.9"],
  ramp: ["0007.3","0007.4","0007.10","0007.11"],
  art: ["0008.4","0008.5","0008.6"],
  seedling: ["0005.1","0005.4","0005.5","0005.8"],
  sound: ["0007.6"],
  space: ["0006.1","0006.2","0006.7"],
  movement: ["0008.3","0008.10","0008.12","0008.13","0008.14"]
};
const nes114PhotoForLesson = new Map(Object.entries(nes114PhotoLessons)
  .flatMap(([name, ids]) => ids.map(id => [id, name])));

const nes114LearningResources = {
  placeVideo: ["Video","Introduction to Place Value","https://www.youtube.com/watch?v=wx2gI8iwMCA","Khan Academy",
    "Pause when groups of ten appear. Say how many ones a group replaces, then show the same number in a place-value chart."],
  pieces: ["Virtual manipulative","Number Pieces","https://www.mathlearningcenter.org/apps/number-pieces","The Math Learning Center",
    "Build and label the quantity from your lesson. Exchange ten unit pieces for a rod, then explain which value stays the same."],
  line: ["Virtual manipulative","Number Line","https://www.mathlearningcenter.org/apps/number-line","The Math Learning Center",
    "Label the endpoints and units before drawing any jumps. State what the length of each jump represents."],
  fractionLine: ["Video","Fractions on a Number Line","https://www.khanacademy.org/math/get-ready-for-4th-grade/xe731db3f95b84f06%3Aget-ready-for-fractions/xe731db3f95b84f06%3Afractions-on-the-number-line/v/fractions-on-a-number-line","Khan Academy",
    "Pause before a fraction is plotted. Count the equal intervals from zero and predict where the point belongs."],
  fractions: ["Virtual manipulative","Math Apps","https://www.mathlearningcenter.org/apps","The Math Learning Center",
    "Open Fractions. Align bar models with the same whole before building or comparing the fractions from the lesson."],
  fractionDivision: ["Video","Dividing Fractions and Whole Number Word Problems","https://www.khanacademy.org/v/dividing-fractions-and-whole-number-word-problems","Khan Academy",
    "Before each calculation, predict whether the answer counts groups or tells the size of a share."],
  arrayVideo: ["Video","Using Area Model and Properties to Multiply","https://www.khanacademy.org/math/cc-fourth-grade-math/imp-multiplication-and-division-2/imp-multi-digit-multiplication-place-value-and-area-models/v/more-ways-to-think-about-multiplying","Khan Academy",
    "Find the two partial rectangles. Write a multiplication expression under each and explain why both products belong in the total."],
  rates: ["Video","Introduction to Rates","https://www.khanacademy.org/math/pre-algebra/pre-algebra-ratios-rates/pre-algebra-rates/v/introduction-to-rates","Khan Academy",
    "Before comparing the rates, write which unit is named after ‘per’ and predict what changing that denominator would do."],
  geoboard: ["Virtual manipulative","Geoboard","https://www.mathlearningcenter.org/apps/geoboard","The Math Learning Center",
    "Build a four-right-angle figure and move one vertex. Describe which properties change, then compare boundary length and area."],
  perimeter: ["Video","Perimeter: Introduction","https://www.khanacademy.org/math/basic-geo/basic-geo-area-and-perimeter/v/introduction-to-perimeter","Khan Academy",
    "Trace the full boundary once. Predict which lengths need to be added before the solution appears."],
  cubes: ["Video","Measuring Volume With Unit Cubes","https://www.khanacademy.org/v/measuring-volume-with-unit-cubes","Khan Academy",
    "Count the cubes per layer, including any hidden cubes, before multiplying by the number of layers."],
  probability: ["Video","Introduction to Probability","https://en.khanacademy.org/math/statistics-probability/probability-basic/probability-intro/v/introduction-to-probability","Khan Academy",
    "Draw an outcome table before the solution. Mark all equally likely cases and circle those that meet the event."],
  photosynthesis: ["Video","Photosynthesis","https://www.biointeractive.org/classroom-resources/photosynthesis","HHMI BioInteractive",
    "Track water and carbon dioxide into the model and identify where the plant stores chemical energy. Start with the overview."],
  phases: ["Video","STEMonstrations: Moon Phases","https://www.nasa.gov/stem-content/stemonstrations-moon-phases/","NASA",
    "Pause at a quarter Moon. Sketch the lit half of the Moon in space, then draw which portion the observer on Earth sees."],
  seasons: ["Video","Spotlite: What Causes Seasons?","https://science.nasa.gov/eclips/videos/what-causes-seasons/","NASA",
    "Compare both hemispheres in the same drawing. Predict which receives longer daylight and more direct sunlight."],
  water: ["Video","A Tour of the Water Cycle","https://science.nasa.gov/svs/a-tour-of-the-water-cycle/","NASA",
    "Follow one path of water and add a different route that includes soil before runoff reaches a stream."],
  energy: ["Video","STEMonstrations: Kinetic and Potential Energy","https://plus.nasa.gov/video/stemonstrations-kinetic-and-potential-energy/","NASA",
    "Predict the energy changes before the object moves. Then trace which part of the model represents position and which part represents motion."],
  circuit: ["Simulation","Circuit Construction Kit: DC","https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc","PhET, University of Colorado Boulder",
    "Build a circuit with a bulb and switch. Close the path, open it, and name exactly where the conducting route is interrupted."],
  dance: ["Video","Camp TV: Elements Class","https://www.pbs.org/video/elements-class-ommspb/","PBS / Camp TV",
    "Choose two motions and describe their pathway, timing, and energy. Use the movement examples to practice the dance vocabulary."],
  visualArt: ["Teaching resource","The Elements of Art: Line","https://www.nga.gov/educational-resources/elements-art/elements-art-line","National Gallery of Art",
    "Follow one line through an artwork. Point to evidence that it directs your gaze, suggests movement, or creates emphasis."],
  artVideo: ["Video","The Magic of Line: Gustav Klimt’s Artistic Process","https://www.youtube.com/watch?v=Tz4dB8KVdzs","Getty Museum",
    "Pause on a drawing and trace an important line from a safe viewing distance. Identify the effect of direction, weight, or repetition."],
  tides: ["Teaching resource","Tides","https://www.noaa.gov/education/resource-collections/ocean-coasts/tides","NOAA",
    "Use the diagrams to compare daily tidal changes with the longer cycle of stronger and weaker tides as the Moon and Sun align differently."],
  schoolHygiene: ["Teaching resource","Hand Hygiene in Schools","https://www.cdc.gov/clean-hands/prevention/about-hand-hygiene-in-schools-and-early-care-and-education-settings.html","CDC",
    "Identify two times in a school day when learners can practice the routine."],
  additionLineVideo: ["Video","Adding and Subtracting on the Number Line","https://www.khanacademy.org/math/arithmetic-home/addition-subtraction/strategies-for-adding-two-and-three-digit-numbers/v/exercise-for-numberline-addition-and-subtraction","Khan Academy",
    "Pause before each jump. Predict its direction, name the amount it represents, and check the ending point."],
  matcher: ["Simulation","Fraction Matcher","https://phet.colorado.edu/en/simulations/fraction-matcher","PhET, University of Colorado Boulder",
    "Match two fractions represented in different ways. Explain why the representations must use equal wholes and show equal shares."],
  equality: ["Simulation","Equality Explorer: Basics","https://phet.colorado.edu/en/simulations/equality-explorer-basics","PhET, University of Colorado Boulder",
    "Predict the change that will preserve equality after you add or remove an object. Express your model as an equation."],
  solarVideo: ["Video","Our World: What Is a Solar System?","https://science.nasa.gov/eclips/videos/what-is-a-solar-system/","NASA",
    "Pause after an object is identified. Describe its relationship to the Sun and identify one feature that distinguishes it from a different object."],
  moonShadow: ["Video","Spotlite: Moon Phases and Shadows","https://science.nasa.gov/eclips/videos/moon-phases-and-shadows/","NASA",
    "Explain what causes the lit shape to change from Earth’s viewpoint. Compare an ordinary phase with a lunar eclipse."],
  weatherClimate: ["Teaching resource","What’s the Difference Between Weather and Climate?","https://www.ncei.noaa.gov/news/weather-vs-climate","NOAA National Centers for Environmental Information",
    "Compare an example of a day’s weather with a long-term description of the same place. Identify the observation period each requires."],
  matterSim: ["Simulation","States of Matter: Basics","https://phet.colorado.edu/en/simulations/states-of-matter-basics","PhET, University of Colorado Boulder",
    "Compare the arrangement and motion of the particles in two states. Say what the view can represent and what the model leaves out."],
  forcesSim: ["Simulation","Forces and Motion: Basics","https://phet.colorado.edu/en/simulations/forces-and-motion-basics","PhET, University of Colorado Boulder",
    "Start with balanced pulls and change one side. Predict the net force direction before running the simulation."],
  lightSim: ["Simulation","Bending Light","https://phet.colorado.edu/en/simulations/bending-light","PhET, University of Colorado Boulder",
    "Send light from air into another material at an angle. Compare the angles relative to the normal line."],
  wavesSim: ["Simulation","Waves Intro","https://phet.colorado.edu/en/simulations/waves-intro","PhET, University of Colorado Boulder",
    "Select sound. Keep amplitude the same while changing frequency, then reverse which control you change."],
  printVideo: ["Video and teaching resource","Process and Product: Printmaking","https://www.nga.gov/educational-resources/process-and-product/process-and-product-printmaking","National Gallery of Art",
    "Watch the artist demonstrate the process. Identify the image carrier, where the ink goes, and how the image moves to paper."],
  handwashing: ["Video","Fight Germs. Wash Your Hands!","https://archive.cdc.gov/www_cdc_gov/digital-social-media-tools/cdctv/fight-germs-wash-hands/fight-germs-wash-hands.html","CDC",
    "Record the order of the handwashing steps and explain why scrubbing with soap matters more than rinsing quickly."]
};

const nes114MediaLessons = {
  placeVideo:"0001.3 0001.11",
  pieces:"0001.1 0001.2 0001.3 0001.4 0001.5 0001.8 0001.10 0001.11 0001.12 0002.5",
  line:"0001.4 0001.5 0001.9 0002.3 0002.7 0003.1 0003.5",
  fractionLine:"0002.1 0002.2 0002.10 0002.11 0002.13",
  fractions:"0002.1 0002.2 0002.3 0002.4 0002.6 0002.10 0002.11 0002.12 0002.13",
  fractionDivision:"0002.4",
  arrayVideo:"0001.6 0001.8",
  rates:"0002.7 0002.8 0002.9 0002.14 0002.15",
  geoboard:"0004.1 0004.3 0004.4 0004.5 0004.9",
  perimeter:"0004.4 0004.9 0004.10",
  cubes:"0004.4",
  probability:"0004.12",
  photosynthesis:"0005.2",
  phases:"0006.1 0006.2 0006.7",
  seasons:"0006.2 0006.5",
  water:"0006.4 0006.8",
  energy:"0007.3 0007.8 0007.9 0007.11",
  circuit:"0007.7",
  dance:"0008.3 0008.14",
  visualArt:"0008.4 0008.5 0008.6",
  artVideo:"0008.4 0008.5",
  tides:"0006.2",
  handwashing:"0008.8",
  schoolHygiene:"0008.8",
  additionLineVideo:"0001.4 0001.5 0001.12 0003.1",
  matcher:"0002.1 0002.2 0002.10 0002.11 0002.12",
  equality:"0003.5 0003.8 0003.10",
  solarVideo:"0006.1",
  moonShadow:"0006.2 0006.7",
  weatherClimate:"0006.5",
  matterSim:"0007.1 0007.2",
  forcesSim:"0007.3 0007.10",
  lightSim:"0007.5",
  wavesSim:"0007.6",
  printVideo:"0008.5 0008.6"
};

const nes114ResourcesByLesson = new Map();
for (const [key, ids] of Object.entries(nes114MediaLessons)) {
  for (const id of ids.split(" ")) {
    if (!nes114ResourcesByLesson.has(id)) nes114ResourcesByLesson.set(id, []);
    nes114ResourcesByLesson.get(id).push(nes114LearningResources[key]);
  }
}

function nes114MaterialsPhoto(id) {
  const key = nes114PhotoForLesson.get(id);
  if (!key) return "";
  const [title, alt, caption] = nes114TeachingPhotos[key];
  return `<figure class="nes114-tools-photo">
    <img src="./nes-114-${key}-tools.jpg" width="950" height="633" alt="${html(alt)}" loading="lazy" decoding="async">
    <figcaption><strong>${html(title)}</strong><p>${html(caption)}</p></figcaption>
  </figure>`;
}

function nes114ExternalLearning(id) {
  const links = nes114ResourcesByLesson.get(id);
  if (!links) return "";
  return `<section class="panel subsection"><h2>Watch or Explore</h2><ul class="refs nes114-resource-list">
    ${links.map(([kind, title, url, publisher, prompt]) =>
      `<li><span class="meta">${html(kind)}</span> · ${resourceLink(url, html(title + " · " + publisher), publisher)}
      <p>${html(prompt)}</p></li>`).join("")}</ul>
    <a class="button" href="#credits">Content and Media Credits</a>
  </section>`;
}

// Exact data for the switchable models. The picture is supplementary to the named state.
const nes114TeachingModels = {
  count: {
    title:"Count the Same Set Two Ways", label:"How Are the Counters Arranged?",
    options:[["A close row", "Six counters with a small gap between each."],["A spread-out row", "Six counters with larger gaps. Nothing was added or removed."]],
    draw: mode => `<div class="nes114-counter-row${mode ? " spread" : ""}">${"<span></span>".repeat(6)}</div>`
  },
  trade: {
    title:"Trade a Ten", label:"How Should 34 Be Grouped?",
    options:[["3 tens and 4 ones", "30 + 4 = 34. Each long rod contains 10 equal units."],["2 tens and 14 ones", "20 + 14 = 34. One rod became ten individual tiles; the total remains 34."]],
    draw: mode => {
      const rod = '<div class="nes114-ten">' + "<i></i>".repeat(10) + "</div>";
      return `<div class="nes114-tens"><div>${rod.repeat(3-mode)}</div>
      <div class="nes114-loose">${"<i></i>".repeat(4+10*mode)}</div></div>`;
    }
  },
  array: {
    title:"Show the Partial Arrays", label:"How Should the 4-by-6 Array Be Grouped?",
    options:[["One rectangle", "Four rows of six equal 24 tiles."],["Split the six columns after column 4", "Each row has 4 tiles plus 2 tiles. The two areas are 16 and 8, for a total of 24."]],
    draw: mode => `<div class="nes114-gridtiles" style="--columns:6">${Array.from({length:24},(_,i)=>`<i class="${mode && i%6>=4 ? "second" : ""}"></i>`).join("")}</div>`
  },
  fractions: {
    title:"Rename the Same Length", label:"What Size Fraction Unit Should We Use?",
    options:[["Fourths", "Three of four equal intervals are shaded. The length is 3/4 of one whole strip."],["Eighths", "Six of eight equal intervals are shaded. The length is 6/8, and the shaded endpoint has not moved."]],
    draw: mode => `<div class="nes114-fractionbar" style="--pieces:${4*(mode+1)}">${Array.from({length:4*(mode+1)},(_,i)=>`<span class="${i<3*(mode+1) ? "filled" : ""}"></span>`).join("")}</div>
      <div class="nes114-strip-ends"><span>0</span><span>1 whole</span></div>`
  },
  balance: {
    title:"Keep the Equation Balanced", label:"Which Equivalent Step Should We Show?",
    options:[["Start: 2x + 3 = 11","Both sides have the same value. The two boxes represent 2x."],
      ["Subtract 3 from both sides","2x = 8. Three units were removed from each side."],
      ["Split both sides into two equal groups","x = 4. Check: 2 × 4 + 3 = 11."]],
    draw: mode => `<div class="nes114-balance"><div>${"<b>x</b>".repeat(mode===2 ? 1 : 2)}${mode===0?"<i></i>".repeat(3):""}</div>
      <span>=</span><div>${"<i></i>".repeat([11,8,4][mode])}</div></div>`
  },
  perimeter: {
    title:"Compare Boundary and Area", label:"Which Arrangement of Eight Tiles?",
    options:[["2 rows by 4 columns", "Area: 2 × 4 = 8 square units. Perimeter: 2 + 4 + 2 + 4 = 12 units."],
      ["1 row by 8 columns", "Area: 1 × 8 = 8 square units. Perimeter: 1 + 8 + 1 + 8 = 18 units."]],
    draw: mode => `<div class="nes114-gridtiles outlined" style="--columns:${mode ? 8 : 4}">${"<i></i>".repeat(8)}</div>`
  },
  coins: {
    title:"List Every Two-Coin Outcome", label:"Which Event Should Be Highlighted?",
    options:[["Exactly one head", "HT and TH match. Two of four equally likely outcomes gives 1/2."],
      ["At least one head", "HH, HT, and TH match. Three of four equally likely outcomes gives 3/4."],
      ["No heads", "Only TT matches. One of four equally likely outcomes gives 1/4."]],
    draw: mode => `<div class="nes114-cardline">${["HH","HT","TH","TT"].map((outcome,i)=>
      `<span class="${[[1,2],[0,1,2],[3]][mode].includes(i) ? "listed" : ""}">${outcome}</span>`).join("")}</div>`
  },
  circuit: {
    title:"Trace the Circuit Path", label:"What Position Is the Switch In?",
    options:[["Open", "The path stops at the gap in the switch. Current cannot reach the bulb along a complete loop."],
      ["Closed", "The conducting path links both battery terminals through the bulb; the bulb lights."]],
    draw: mode => `<div class="nes114-circuit ${mode ? "closed" : "open"}"><span>Battery</span><span>${mode?"Switch closed":"Switch open"}</span><span>${mode?"Bulb on":"Bulb off"}</span></div>`
  },
  beat: {
    title:"Keep the Pulse Through Rests", label:"Choose a Four-Count Pattern",
    options:[["Clap, rest, clap, clap", "The clap pattern has a rest at beat 2. The steady count still has four beats."],
      ["Rest, clap, clap, rest", "There are rests on beats 1 and 4. The pulse does not change."],
      ["Clap on all four counts", "Every pulse has a clap, so the rhythm matches each beat for this pattern."]],
    draw: mode => `<div class="nes114-cardline">${[1,2,3,4].map(i=>{
      const clap = [[1,3,4],[2,3],[1,2,3,4]][mode].includes(i);
      return `<span class="${clap ? "listed" : ""}">${i}<br>${clap ? "Clap" : "Rest"}</span>`;
    }).join("")}</div>`
  }
};

const nes114ModelsByLesson = {
  "0001.1":"count", "0001.2":"count", "0001.3":"trade", "0001.6":"array", "0001.8":"array", "0001.10":"trade",
  "0001.11":"trade", "0002.1":"fractions", "0002.2":"fractions", "0002.3":"fractions", "0002.11":"fractions",
  "0002.12":"fractions", "0003.5":"balance", "0003.8":"balance", "0003.10":"balance", "0004.4":"perimeter",
  "0004.9":"perimeter", "0004.12":"coins", "0007.7":"circuit", "0008.1":"beat"
};
function nes114ModelView(model, value) {
  return `<div class="nes114-example-picture" aria-hidden="true">${model.draw(value)}</div>
    <p>${html(model.options[value][1])}</p>`;
}

function nes114InteractiveModel(id) {
  const key = nes114ModelsByLesson[id];
  if (!key) return "";
  const model = nes114TeachingModels[key];
  return `<fieldset class="nes114-model">
    <legend>${html(model.title)}</legend>
    <label>${html(model.label)}
      <select data-nes114-model="${key}">
        ${model.options.map(([option], index) => `<option value="${index}">${html(option)}</option>`).join("")}
      </select>
    </label>
    <div data-nes114-model-output role="status" aria-atomic="true">${nes114ModelView(model, 0)}</div>
  </fieldset>`;
}

document.addEventListener("change", event => {
  const field = event.target.closest("[data-nes114-model]");
  if (!field) return;
  const model = nes114TeachingModels[field.dataset.nes114Model];
  field.closest("fieldset").querySelector("[data-nes114-model-output]").innerHTML = nes114ModelView(model, Number(field.value));
});


"use strict";

function praxis5005AuroraDiagram() {
  return `<figure class="panel math-figure subsection">
    <figcaption>Where the Particles Go and Where the Light Comes From</figcaption>
    <svg viewBox="0 0 560 320" role="img" aria-labelledby="aurora-diagram-title aurora-diagram-description" style="display:block;width:100%;height:auto;border-radius:.75rem">
      <title id="aurora-diagram-title">Earth, magnetic field lines, and the northern and southern auroral zones</title>
      <desc id="aurora-diagram-description">Dashed curves show the magnetic field around Earth. Gold arrows show example routes of energetic electrons toward the high-latitude upper atmosphere in both hemispheres. Green curves mark cross-sections of two auroral ovals, where gases emit light. The model shows the arrangement, with distances simplified.</desc>
      <defs>
        <radialGradient id="aurora-earth-shade" cx="35%" cy="30%" r="80%">
          <stop stop-color="#288bc6"/><stop offset="1" stop-color="#12365e"/>
        </radialGradient>
        <marker id="aurora-electron-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0L10 5L0 10Z" fill="#ffd082"/>
        </marker>
      </defs>
      <rect width="560" height="320" fill="#101e33"/>
      <g fill="none" stroke="#86aac9" stroke-width="2" stroke-dasharray="5 6">
        <path d="M280 86C44 23 44 299 280 234M280 86C516 23 516 299 280 234"/>
        <path d="M271 89C121 58 121 267 271 231M289 89C439 58 439 267 289 231"/>
      </g>
      <circle cx="280" cy="160" r="85" fill="#427b9b" fill-opacity=".21" stroke="#7bb1cd" stroke-width="1.4"/>
      <circle cx="280" cy="160" r="68" fill="url(#aurora-earth-shade)" stroke="#94d5f3" stroke-width="1.6"/>
      <g fill="none" stroke="#ffd082" stroke-width="3.5" stroke-linecap="round" marker-end="url(#aurora-electron-arrow)">
        <path d="M113 136Q137 87 221 83"/>
        <path d="M447 186Q422 235 339 237"/>
      </g>
      <g fill="none" stroke="#8bffd0" stroke-width="6" stroke-linecap="round">
        <path d="M236 87Q280 64 324 87M236 233Q280 256 324 233"/>
      </g>
      <g font-family="system-ui,sans-serif" font-size="22" font-weight="650" text-anchor="middle">
        <text x="280" y="168" fill="white">Earth</text>
        <text x="280" y="42" fill="#b9ffe1">Northern Auroral Zone</text>
        <text x="280" y="291" fill="#b9ffe1">Southern Auroral Zone</text>
      </g>
    </svg>
    <ul class="refs">
      <li><strong>Dashed curves</strong> show the shape of the magnetic field. They are lines we draw to model an invisible field.</li>
      <li><strong>Gold arrows</strong> trace examples of electrons moving toward the upper atmosphere, one in each hemisphere. Other paths can also feed each zone.</li>
      <li><strong>Green arcs</strong> mark where the gases glow. Seen from above a pole, each zone is roughly oval. The picture simplifies the distances and field shape.</li>
    </ul>
  </figure>`;
}

function praxis5005TeachAuroras() {
  return `<section class="lesson subsection" aria-labelledby="science-aurora-process">
    <h2>Start With Earth’s Atmosphere</h2>
    <p>The atmosphere is the blanket of gases around Earth. Dry air near the surface is about 78% nitrogen and 21% oxygen. Most familiar clouds form in the lowest layer, the <strong>troposphere</strong>, where most water vapor is found. Higher up, the air gets thinner. There are fewer gas particles in the same volume, but there are still oxygen atoms and nitrogen molecules that can interact with energetic particles. That much higher region is where auroras glow.</p>
    <h2 id="science-aurora-process">How Auroras Form</h2>
    <p>An aurora is a glow high above Earth that can look like a moving curtain, an arc, or a patch of color. The northern lights and southern lights are the same kind of event in opposite hemispheres. To explain what you see, follow the energy from the Sun to Earth’s upper atmosphere.</p>
    <ol class="refs">
      <li><strong>The Sun supplies energy.</strong> The Sun constantly sends a stream of electrically charged particles through space. This is the <strong>solar wind</strong>. An electron is one kind of charged particle. When the solar wind interacts with the region around Earth dominated by our magnetic field, called the <strong>magnetosphere</strong>, it can transfer energy to electrons in that region.</li>
      <li><strong>Earth’s magnetic field guides the moving electrons.</strong> A magnetic field is the region where magnetic forces act. Because electrons carry a charge, they respond to the field and can spiral along its direction. Some energetic electrons travel into the upper atmosphere near the magnetic poles. This concentrates the glow in belts called <strong>auroral ovals</strong>.</li>
      <li><strong>Collisions pass energy to gases.</strong> When an energetic electron strikes an oxygen atom or a nitrogen molecule, the gas can gain energy. Scientists call this temporary higher-energy condition <strong>excitation</strong>.</li>
      <li><strong>The gases give off light.</strong> When an excited atom or molecule returns to a lower-energy condition, it can release that extra energy as light. One collision gives a tiny contribution. Many collisions across a region produce a glow visible from the ground.</li>
    </ol>
    ${praxis5005AuroraDiagram()}
    <h3>Why Color and Location Vary</h3>
    <p>Oxygen often produces green light and can also produce red light higher up. Nitrogen can contribute blue or violet light. The colors depend on which gases receive energy, the altitude, and the conditions there. During strong geomagnetic storms, auroral ovals can expand toward lower latitudes. Auroras can occur in daylight, too, but a dark sky makes their glow easier to see.</p>
    <h3>Worked Example: Explain a Green Curtain</h3>
    <p>An observer at high latitude sees a green curtain above the clouds. Start with <strong>where</strong> it appears. The magnetic field guides many energetic electrons into the upper atmosphere near the magnetic poles. Then explain <strong>what glows</strong>. Collisions transfer energy to gases, and green light is consistent with excited oxygen releasing energy. A diagram of the magnetic field helps explain the location. To explain the color, you need the gas and the way it emits light.</p>
    <h3>Try It: Change One Part of the Model</h3>
    <p>Imagine that Earth’s magnetic field still guides energetic electrons toward the same region, but those electrons never reach a layer containing oxygen or nitrogen. Would you see the same aurora? Explain which step is missing.</p>
    <details class="literacy-reveal"><summary>Check Your Aurora Explanation</summary><p>No. Without collisions that transfer energy to the gases, the gases do not become excited and emit auroral light. The field provides a route for the electrons. The gas provides the light.</p></details>
    <h3>Compare NASA’s Color Diagram</h3>
    <p>Use the color diagram on NASA’s aurora page to find where oxygen emits green and red light. Then compare the path of the electrons with the original diagram above.</p>
    <ul class="refs">
      <li>${resourceLink("https://science.nasa.gov/sun/auroras/","Auroras: Colors, Images, and the Sun’s Role · NASA","NASA")}</li>
      <li>${resourceLink("https://www.spaceweather.gov/phenomena/aurora","Auroral Ovals and How Auroras Form · NOAA Space Weather Prediction Center","NOAA Space Weather Prediction Center")}</li>
    </ul>
  </section>`;
}

const praxis5005AuroraQuizRows = [
  [1,"What does the solar wind contribute to the aurora process?",
    ["Energy that can reach particles near Earth","Visible ribbons that arrive already glowing","Oxygen gas for the upper atmosphere","Water vapor that forms high clouds"],
    "The solar wind can transfer energy to Earth’s magnetosphere. Energetic electrons later pass some of that energy to gases in the atmosphere."],
  [4,"What role does Earth’s magnetic field play when an aurora forms?",
    ["It guides energetic electrons toward the polar upper atmosphere.","It changes nitrogen into oxygen after a collision.","It makes the gases glow without a source of energy.","It reflects green sunlight toward people on the ground."],
    "The field affects the routes of charged particles. Collisions with those particles supply energy to the gases that emit light."],
  [5,"Which sequence correctly explains how an aurora produces light?",
    ["Electrons approach along the field, excite gas in collisions, and the gas emits light.","Gas emits light, which creates a magnetic field that draws in electrons.","The magnetic field lights up, and its rays then excite the solar wind.","Oxygen gives energy to electrons, which form clouds that scatter light."],
    "The electron transfers energy in a collision first. Light is released as the excited gas falls to a lower-energy condition."],
  [7,"Why are auroras observed more often at high magnetic latitudes?",
    ["Many electron paths enter the upper atmosphere near the magnetic poles.","Cold air at high latitudes makes oxygen glow by itself.","The poles are systematically closer to the Sun during every season.","High magnetic latitudes receive most of the atmosphere’s oxygen."],
    "The field guides energetic electrons into belts near both magnetic poles. Their locations are tied to the magnetic field, rather than to cold air or extra oxygen."],
  [8,"Which explanation fits green and red light observed at different heights in the same aurora?",
    ["Excited oxygen can emit green and red light under different upper-atmosphere conditions.","The magnetic field has green and red parts at different heights.","Each color is produced by sunlight passing through a different cloud layer.","Oxygen only emits one color, so each color requires its own new gas."],
    "The same element can emit more than one color. Oxygen can produce green light and red light, with red often occurring at greater altitude."],
  [10,"During a strong geomagnetic storm, people farther from the poles see an aurora. What changed?",
    ["The zone where particles enter the upper atmosphere expanded toward lower latitudes.","The magnetic poles moved to the observers’ towns for the evening.","The main weather layer rose far enough to touch the solar wind.","Bright clouds produced extra oxygen far from the poles."],
    "Strong disturbances can broaden the auroral oval. That lets people at lower latitudes see the glow without requiring large shifts in the magnetic poles."],
  [11,"Suppose energetic electrons follow the field but do not collide with gases in the upper atmosphere. What does the model predict?",
    ["The usual auroral glow would be missing because the gas did not gain energy.","The same glow would occur because following a field line gives off visible light.","The glow would be green because only oxygen would release energy.","The glow would move into rain clouds and keep the same colors."],
    "The model needs both a particle route and an energy-transfer step. Gas cannot emit auroral light through this process if collisions do not excite it."],
  [13,"A class maps a compass needle’s direction at several places around a magnet. What can this model help explain about an aurora?",
    ["A magnetic field has a direction that varies by location.","The magnet creates colored light in the nearby air.","A compass needle copies the path of each electron exactly.","The magnet recreates collisions between electrons and oxygen."],
    "A compass helps map the field’s direction. To explain auroral light, you still need energetic electrons, collisions, and gases releasing light."],
  [15,"A camera detects an aurora on the daylit side of Earth, but an observer there cannot see it. What best explains the difference?",
    ["The aurora can emit light while the bright background makes it hard to see.","The aurora forms in sunlight but begins emitting light at sunset.","The atmosphere loses its oxygen on the daylit side of Earth.","The magnetic field guides charged particles only after dark."],
    "The conditions that make an aurora and the conditions that make it easy to see are different. Daylight can hide the glow from a ground observer even if the gases are emitting light."],
  [16,"A satellite measures green light high above a region where rain clouds are forming. Which explanation distinguishes the two observations?",
    ["The clouds form in the troposphere, while the glow comes from excited gases much higher up.","The clouds rise into the glow and supply most of its excited oxygen.","The green light forms in the troposphere and triggers condensation.","The green light and rain clouds are both signs of convection in the lower atmosphere."],
    "Cloud formation involves water vapor condensing in the lower atmosphere. An aurora is produced much higher up when energetic particles collide with gases and the gases emit light."],
  [17,"On a polar map, the center of an auroral oval is offset from the pole marked by Earth’s axis of rotation. Why does that fit the model?",
    ["Its position is tied to the magnetic pole, which can differ from the geographic pole.","Its position follows the coldest air rather than either kind of pole.","The oval shows where the vertical rays of the Sun reach the atmosphere.","The offset marks the edge of the regular weather layer near the pole."],
    "The geographic pole marks the rotation axis. The auroral oval is approximately centered on a magnetic pole because the field guides the charged particles into that region."],
  [18,"In a model, an electron passes energy to an oxygen atom. When can that atom emit light?",
    ["When it drops from a higher-energy state to a lower-energy state.","Only when it gains all the kinetic energy of the incoming electron.","Only when it changes into a nitrogen molecule after the collision.","When the incoming electron has yet to reach the atom."],
    "A collision can temporarily raise the atom’s energy. As the atom returns to a lower-energy state, it can release the energy difference as a photon, a tiny packet of light."]
];

function praxis5005AuroraQuiz() {
  const id = "I.A.4";
  const quiz = praxis5005DefinitionQuiz(id);
  for (const [index,prompt,options,reason] of praxis5005AuroraQuizRows) {
    const key = "topic:" + id + ":auroras-v1:" + index;
    quiz[index] = { ...praxis5005Question(id,key,prompt,options,reason), reviewKey:key };
  }
  return quiz;
}

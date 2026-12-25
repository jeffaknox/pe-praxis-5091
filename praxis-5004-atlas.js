"use strict";

const praxis5004MapData = {
  "world-regions": {
    width:1440,height:675,
    title:"Continents and Oceans",
    alt:"World map labeling seven continents, five oceans, and Oceania.",
    caption:"Use oceans and neighboring landmasses to orient yourself. The broad Oceania label includes Australia and Pacific islands. Size comparisons are better made on an equal-area map.",
    facts:["The Atlantic lies between the Americas and Europe and Africa.","The Pacific appears on both sides of this map because the map wraps around the globe.","The Indian Ocean lies between Africa, Asia, and Australia. The Arctic and Southern oceans lie toward the poles."],
    check:["Which ocean would you cross sailing west from California to Japan?","The Pacific. The Pacific shown at the right and left edges is one continuous ocean."]
  },
  "latitude-belts": {
    width:1440,height:655,
    title:"Latitude and Physical Landmarks",
    alt:"World map with latitude guides at 60 and 30 degrees north and south and at the equator. The Andes, Sahara, and Himalayas are labeled.",
    caption:"The horizontal guides mark latitude. Compare the landmarks using both position and physical geography. Latitude is one influence on climate along with elevation, oceans, and prevailing winds.",
    facts:["The Andes run along western South America across several latitudes.","The Sahara spans northern Africa, mostly north of the equator and south of the 30° N guide.","The Himalayas lie along the northern margin of the Indian subcontinent, near 30° N."],
    check:["Why might two places near 30° N have very different climates?","Compare elevation, proximity to oceans, and wind or rainfall patterns. A shared latitude does not determine those conditions."]
  },
  "atlantic-exchange": {
    width:1440,height:1052,
    title:"Movements Across the Atlantic After 1492",
    alt:"Three arrows show American crops reaching Europe, livestock and pathogens reaching the Americas, and coerced movement from western Africa to the Americas.",
    caption:"Arrows show sample directions across centuries, with simplified paths. Crops, animals, and disease moved through different processes. Enslaved Africans were forcibly transported to multiple destinations across the Americas.",
    facts:["Maize and potatoes reached Europe from the Americas.","Introduced livestock and diseases traveled from the Eastern Hemisphere to the Americas.","The transatlantic slave trade forcibly moved people primarily from Africa to the Americas. The example arrow shows one broad direction."],
    check:["Which movements can you identify if a source mentions potatoes in Europe and cattle in the Americas?","Potatoes traveled east across the Atlantic. Cattle were brought west. Identify direction and consequence separately."]
  },
  "colonial-regions": {
    width:1440,height:1330,
    title:"Four British Mainland Colonial Regions",
    alt:"Atlantic seaboard locator map showing New England, the Middle colonies, the Chesapeake, and the Lower South from north to south.",
    caption:"Each dot locates an example area. The labels show broad economic regions with overlapping traits and do not draw political or cultural borders.",
    facts:["New England examples cluster farther north near Atlantic fisheries and harbors.","The Middle colonies included ports and grain-producing areas around the mid-Atlantic.","The Chesapeake around Virginia and Maryland was a tobacco region. The Lower South included rice-growing areas farther south."],
    check:["A record describes maritime trade but omits the crops and work arrangements. Can maritime trade alone identify the region?","No. Multiple colonial regions traded at ports. Compare products, labor arrangements, climate, or named places."]
  },
  "revolution-sites": {
    width:1440,height:1324,
    title:"Boston, Philadelphia, and Yorktown",
    alt:"Eastern seaboard map placing Boston to the northeast, Philadelphia farther southwest, and Yorktown near the Chesapeake.",
    caption:"Use the three cities to distinguish resistance, political coordination, and a late military turning point.",
    facts:["Boston was a center of resistance and the location of the 1773 Tea Party.","Philadelphia hosted the Continental Congress and the adoption of the Declaration in 1776.","The British surrender at Yorktown occurred in 1781, before formal peace in 1783."],
    check:["Which site belongs with the Declaration, and which belongs with a late turning point in the fighting?","Philadelphia belongs with the Declaration. Yorktown belongs with the major 1781 military turning point."],
    source:["National Archives · How the Declaration Happened","https://www.archives.gov/founding-docs/declaration/how-did-it-happen"]
  },
  "expansion-locator": {
    width:1440,height:982,
    title:"Selected U.S. Territorial Changes, 1803–1848",
    alt:"North American map locating the Louisiana Purchase, Texas annexation, the Oregon settlement, and Mexican Cession. It also marks New Orleans and Washington.",
    caption:"The dots locate broad regions where U.S. claims changed. They do not define treaty boundaries, possession on the ground, or Native sovereignty. Explore the 1848 archival map for boundaries as documented at the time.",
    facts:["The 1803 Louisiana Purchase expanded U.S. claims in the continent’s interior. New Orleans sits near the mouth of the Mississippi River.","Texas was annexed in 1845. An 1846 treaty with Britain settled the Oregon boundary in the Pacific Northwest.","The 1848 treaty with Mexico transferred claims to a large area in the present-day West and Southwest."],
    check:["Which would best help answer who lived in each region before and after a treaty?","Use population, settlement, and Indigenous nation records alongside the treaty map. Boundaries alone cannot answer that question."],
    source:["National Archives · U.S. Map From 1848","https://www.archives.gov/legislative/features/nm-az-statehood/us-map.html"]
  },
  "great-migration": {
    width:1440,height:805,
    title:"The Great Migration: Selected Destinations",
    alt:"Arrows from the southern United States point to Chicago, Detroit, New York, and Los Angeles.",
    caption:"The arrows illustrate broad examples of migration by Black Americans from the 1910s into about 1970. They do not represent individual journeys, volumes, or exact routes.",
    facts:["New York, Chicago, and Detroit were among northern and midwestern destinations.","Western cities such as Los Angeles became important destinations, especially in the later period.","Racial violence and Jim Crow were push factors. New work and community networks could pull people toward a destination."],
    check:["What would you need to show whether migration to Detroit rose faster than migration to Los Angeles during a given decade?","Use comparable destination records by decade and account for population size. Arrows indicate examples of direction and cannot establish size or growth."],
    source:["National Archives · The Great Migration","https://www.archives.gov/research/african-americans/migrations/great-migration"]
  },
  "ancient-mediterranean": {
    width:1440,height:943,
    title:"Ancient Centers Near the Mediterranean",
    alt:"Rome lies in Italy; Athens and Sparta lie in Greece; Memphis and Thebes follow the Nile; Ur lies in southern Mesopotamia.",
    caption:"Select a place and identify the geographic connection it suggests. Current coastline geometry and simplified rivers serve as geographic reference points. Sites shown were significant in different periods.",
    facts:["Memphis and Thebes lay along the Nile in Egypt.","Ur lay in southern Mesopotamia near the Tigris and Euphrates system.","Athens and Sparta lay in Greece, while Rome lay farther west on the Italian peninsula."],
    check:["Which locations give you a starting point for comparing two river-based societies?","Use the Nile sites in Egypt and Ur in Mesopotamia. Compare water management using evidence from the same dimensions of each case."]
  },
  "early-china": {
    width:1440,height:1330,
    title:"Early Chinese Centers and the Yellow River",
    alt:"Map locates late Shang Anyang and the Xi’an area connected with the Qin and Han, along with the Yellow River and the North China Plain.",
    caption:"The map locates two centers used in the lesson. The blue line traces the general position of the Yellow River today. Rivers and political boundaries shifted over time.",
    facts:["Anyang in the North China Plain was a late Shang center.","The Xi’an area farther southwest was the region of Qin and Western Han capitals.","The Yellow River provided a major geographic reference for agriculture, movement, and settlement."],
    check:["Where should you place an oracle-bone exhibit associated with the late Shang capital?","Locate Anyang first. Use the timeline to distinguish the late Shang evidence from the much later Qin unification."]
  },
  "shipping-passages": {
    width:1440,height:688,
    title:"Three Strategic Shipping Passages",
    alt:"World locator map marking the Panama Canal in Central America, the Suez Canal in Egypt, and the Strait of Malacca in Southeast Asia.",
    caption:"Compare the water bodies and markets linked through each passage. The map identifies locations rather than shipping volumes.",
    facts:["The Panama Canal connects the Atlantic and Pacific routes across Central America.","The Suez Canal links the Mediterranean and Red seas.","The Strait of Malacca is a passage between the Malay Peninsula and Sumatra, connecting the Indian Ocean side of the region with routes into the South China Sea."],
    check:["If a passage closes, which economic effects should a candidate investigate first?","Trace alternative routes, elapsed travel, shipping costs, and which suppliers or buyers depend on the passage."],
    source:["U.S. EIA · Maritime Chokepoint Locations","https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints"]
  }
};

function praxis5004AtlasMap(id) {
  const map = praxis5004MapData[id];
  const url = "./praxis-5004-map-" + id + ".webp";
  return `<figure class="panel subsection social-atlas-map">
    <figcaption>${html(map.title)}</figcaption>
    <a class="social-atlas-image" href="${url}" target="_blank" rel="noopener" aria-label="${html("Open full-size map: " + map.title)}">
      <img src="${url}" loading="lazy" decoding="async" width="${map.width}" height="${map.height}" alt="${html(map.alt)}">
    </a>
    <p>${html(map.caption)}</p>
    <details class="literacy-reveal"><summary>Read the Map as Text</summary><ul class="refs">
      ${map.facts.map(fact => `<li>${html(fact)}</li>`).join("")}
    </ul></details>
    <p class="social-visual-prompt">${html(map.check[0])}</p>
    <details class="literacy-reveal"><summary>Check the Map Interpretation</summary><p>${html(map.check[1])}</p></details>
    <p class="meta">Original teaching map with a ${link("https://www.naturalearthdata.com/about/terms-of-use/","Natural Earth public-domain basemap")}.${map.source ? " " + link(map.source[1],map.source[0]) : ""}</p>
  </figure>`;
}

const praxis5004TimelineData = {
  "expansion": ["Expansion, Removal, and Territorial Claims",[
    ["1803","Louisiana Purchase","France transferred its territorial claims to the United States."],
    ["1830","Indian Removal Act","Federal policy authorized removal agreements and led to coercive displacement."],
    ["1845","Texas Annexation","The United States annexed the Republic of Texas."],
    ["1846","Oregon Treaty","An agreement with Britain set much of the boundary in the Pacific Northwest."],
    ["1848","Treaty of Guadalupe Hidalgo","The treaty ending the U.S.–Mexico War transferred a large area to the United States."]],
    ["Which event on the timeline directly addresses federal removal policy?","The 1830 Indian Removal Act. The other entries identify changes in territorial claims or national boundaries."],
    ["National Archives · Indian Removal","https://www.archives.gov/milestone-documents/jacksons-message-to-congress-on-indian-removal"]],
  "revolution": ["From Colonial Protest to Independence",[
    ["1765","Stamp Act","A tax on printed materials intensifies debates over Parliament’s authority."],
    ["1773","Boston Tea Party","Protesters destroy tea to challenge imperial policy."],
    ["1774","Coercive Acts and Colonial Coordination","Parliament punishes Massachusetts. Delegates meet in Philadelphia."],
    ["1775","Fighting Begins","Lexington and Concord mark the opening armed clashes."],
    ["1776","Declaration of Independence","Congress states a case for separation."],
    ["1783","Treaty of Paris","Britain formally recognizes U.S. independence."]],
    ["What changed between the 1765 and 1776 milestones?","The dispute developed from resistance to imperial policy into a claim of political separation, with collective action and fighting between the two."],
    ["National Archives · First Continental Congress","https://visit.archives.gov/whats-on/explore-exhibits/first-continental-congress"]],
  "founding": ["Three Documents and a New Government",[
    ["1776","Declaration of Independence","Sets out why the colonies claim the right to separate."],
    ["1781","Articles of Confederation Ratified","Organizes a national union with limited central authority."],
    ["1787","Constitution Signed","Proposes a stronger federal framework with three branches."],
    ["1788","Ratification Threshold Reached","The ninth state ratifies the proposed framework."],
    ["1791","Bill of Rights Ratified","Adds explicit protections and limits."]],
    ["Which milestone responds most directly to fears that the new framework inadequately protected liberties?","Ratification of the Bill of Rights. Distinguish protection of liberties from the earlier question of how to structure the government."],
    ["National Archives · U.S. Constitution","https://www.archives.gov/milestone-documents/constitution"]],
  "us-eras": ["U.S. Eras and Turning Points",[
    ["1770s–1790s","Founding and Early Republic","Independence, a new Constitution, and early federal institutions."],
    ["1800s–1850s","Expansion and Sectional Conflict","Territorial growth sharpens disputes over slavery."],
    ["1861–1877","Civil War and Reconstruction","War, abolition, and changes in constitutional protections."],
    ["Late 1800s","Industrialization and Reform","Railroads, urbanization, and changes in work and regulation."],
    ["1930s–1945","Depression, New Deal, and War","Economic crisis, policy change, and wartime mobilization."],
    ["1950s–1960s","Civil Rights and Cold War","Organizing, major decisions and laws, and global rivalry."]],
    ["Where would you place a federal amendment expanding citizenship in 1868?","Civil War and Reconstruction. Then identify the specific protection rather than treating the entire era as one event."],
    ["National Archives · Milestone Documents","https://www.archives.gov/milestone-documents/list"]],
  "reconstruction": ["From Wartime Emancipation to Reconstruction",[
    ["1863","Emancipation Proclamation","Applies to enslaved people in designated areas in rebellion."],
    ["1865","Thirteenth Amendment","Constitutional abolition applies nationally, with its punishment exception."],
    ["1868","Fourteenth Amendment","Defines national citizenship and requires equal protection by states."],
    ["1870","Fifteenth Amendment","Prohibits vote denial based on race, color, or previous condition of servitude."],
    ["1877","End of Reconstruction","Federal troop withdrawals mark retreat from Reconstruction-era enforcement."]],
    ["Which step changed abolition from a narrower wartime measure to a national constitutional rule?","The Thirteenth Amendment. The other amendments address distinct issues of citizenship, equality, and voting."],
    ["Library of Congress · Reconstruction Guide","https://guides.loc.gov/reconstruction"]],
  "sectional": ["Sectional Crisis and the Coming of War",[
    ["1850","Compromise of 1850","Includes stronger enforcement of fugitive slave claims."],
    ["1854","Kansas–Nebraska Act","Lets settlers decide the slavery question in the two territories, disrupting a prior territorial restriction."],
    ["1850s","Bleeding Kansas","Violence demonstrates the limits of letting territorial settlers resolve the dispute."],
    ["1857","Dred Scott Decision","The Court rejects congressional prohibition of slavery in territories."],
    ["1860–1861","Election, Secession, and War","States begin seceding after Lincoln’s election; fighting begins in 1861."]],
    ["Which two entries show a policy choice followed by conflict over how it would work on the ground?","The Kansas–Nebraska Act and Bleeding Kansas. The act changed the decision mechanism, while struggle for control of that decision fueled violence."],
    ["National Archives · Milestone Documents","https://www.archives.gov/milestone-documents/list"]],
  "new-deal": ["The Depression and Selected New Deal Responses",[
    ["1929","Stock Market Crash","An early event in an economic downturn with multiple causes."],
    ["1933","Banking Reform","Federal banking rules and deposit insurance address confidence and stability."],
    ["1933","Civilian Conservation Corps","Federal jobs supply relief while supporting conservation work."],
    ["1935","Social Security Act","Creates lasting programs to address old-age and other economic risks."],
    ["1935","Works Progress Administration","Public projects provide paid work for unemployed people."]],
    ["Compare deposit insurance with a conservation job. How do their mechanisms differ?","Deposit insurance changes banking institutions to reduce a recurring vulnerability. The job gives immediate income and can support recovery."],
    ["National Archives · Social Security Act","https://www.archives.gov/milestone-documents/social-security-act"]],
  "civil-rights": ["Civil Rights: Law, Organizing, and Enforcement",[
    ["1954","Brown v. Board of Education","The Court holds racial segregation in public schools unconstitutional."],
    ["1955–1956","Montgomery Bus Boycott","Local organizing challenges segregated transit."],
    ["1964","Civil Rights Act","Federal law addresses discrimination in settings including public accommodations and employment."],
    ["1965","Voting Rights Act","New federal tools target discriminatory voting barriers."],
    ["1978","Bakke Decision","The Court reviews a specific medical-school admissions set-aside, a different educational issue from Brown."]],
    ["Which two events show different strategies for challenging segregation?","Brown represents litigation and a court ruling. The Montgomery boycott represents grassroots organizing and economic pressure."],
    ["National Archives · Brown Decision","https://www.archives.gov/milestone-documents/brown-v-board-of-education"]],
  "voting": ["Federal Voting Rights Milestones",[
    ["1870","Fifteenth Amendment","Prohibits denial based on race, color, or previous condition of servitude."],
    ["1920","Nineteenth Amendment","Prohibits denial or abridgment on account of sex."],
    ["1964","Twenty-Fourth Amendment","Bars poll taxes in federal elections."],
    ["1965","Voting Rights Act","Strengthens federal enforcement against discriminatory barriers."],
    ["1971","Twenty-Sixth Amendment","Protects the vote for citizens aged 18 or older against age-based denial."]],
    ["Which evidence would show whether an amendment changed voting access in practice?","Check registration, turnout, enforcement, and testimonies from affected people. A legal date establishes a change in the rule."],
    ["National Archives · Voting Rights Act","https://www.archives.gov/milestone-documents/voting-rights-act"]],
  "great-migration": ["Two Broad Phases of the Great Migration",[
    ["1910s–1940","Earlier Phase","Industrial work and existing rail and social networks drew many Black southerners to northern and midwestern cities."],
    ["1940s–c. 1970","Later Phase","Wartime and postwar employment drew more migrants to northern, midwestern, and western cities."],
    ["Across Both","Push and Pull Factors","Jim Crow, racial violence, employment, and family networks shaped choices and options."]],
    ["Which shift would you look for when comparing destinations across the phases?","Compare the prominence of western destinations with northern and midwestern ones. Use destination records rather than assuming every route changed."],
    ["National Archives · The Great Migration","https://www.archives.gov/research/african-americans/migrations/great-migration"]],
  "world-wars": ["Compare the World Wars",[
    ["1914","World War I Begins in Europe","Alliance commitments and military escalation spread the conflict."],
    ["1917","United States Enters World War I","Submarine warfare and diplomatic developments influence entry."],
    ["1918–1919","Armistice and Paris Settlement","The wartime ceasefire and later agreements are distinct steps."],
    ["1937–1939","Regional Wars Expand","Wider war between China and Japan begins in 1937. Germany invades Poland in 1939."],
    ["1941","United States Enters World War II","Japan’s attack on Pearl Harbor precedes U.S. entry."],
    ["1945","World War II Ends and the UN Begins","Postwar institutions develop amid extensive destruction and displacement."]],
    ["Which milestones distinguish U.S. entry from the wider beginning of each war?","U.S. entry is in 1917 and 1941. The conflicts and their regional escalation began earlier."],
    ["U.S. Office of the Historian · Paris Peace Conference","https://history.state.gov/milestones/1914-1920/paris-peace"]],
  "cold-war": ["Cold War Rivalry and Political Change",[
    ["1947","Truman Doctrine","The United States commits aid in cases framed as resisting political coercion."],
    ["1949","NATO Established","States form a collective-defense alliance."],
    ["1955","Bandung Conference","Asian and African governments discuss cooperation as colonial empires recede."],
    ["1962","Cuban Missile Crisis","A confrontation illustrates the dangers of nuclear rivalry."],
    ["1989–1991","European and Soviet Political Change","The Berlin Wall opens in 1989, and the Soviet Union dissolves in 1991."]],
    ["Which milestone best illustrates agency outside a simple U.S.–Soviet alliance comparison?","Bandung. Participating Asian and African governments discussed priorities and cooperation in the context of decolonization."],
    ["U.S. Office of the Historian · NATO Formation","https://history.state.gov/milestones/1945-1952/nato"]],
  "space-age": ["Selected Space Age Milestones",[
    ["1957","Sputnik 1","The Soviet Union launches the first artificial satellite."],
    ["1958","Explorer 1","The first U.S. satellite helps identify Earth’s radiation belts."],
    ["1958","NASA Established","The new agency coordinates civilian space research and exploration."],
    ["1969","Apollo 11","The mission delivers the first crewed Moon landing."]],
    ["Which entries distinguish a research result from an institutional response?","Explorer 1 helped produce a scientific finding. Creating NASA changed how the United States organized space research."],
    ["NASA · Dawn of the Space Age","https://www.nasa.gov/history/dawn-of-the-space-age/"]],
  "classical": ["Selected Ancient and Classical Benchmarks",[
    ["c. 3000 BCE","Cities and States in Egypt and Mesopotamia","River-based agriculture supports complex political institutions in each region."],
    ["c. 500 BCE","Greek City-States and Early Roman Republic","Athens and Sparta vary in political organization. Rome develops republican institutions."],
    ["27 BCE","Augustus and the Roman Empire","An emperor becomes the center of Roman political authority."],
    ["476 CE","Western Imperial Transition","The usual date for the fall of the western Roman Empire. The eastern empire continues."]],
    ["Why should you avoid reading this as one continuous line of replacement?","Societies existed at the same time. The milestones help locate examples and show changes within particular institutions."],
    ["Metropolitan Museum of Art · Mesopotamia Chronology","https://artistproject.metmuseum.org/toah/ht/04/wam.html"]],
  "china": ["Shang, Zhou, Qin, and Han",[
    ["c. 1600–1046 BCE","Shang","Bronzes and inscriptions at late Shang sites provide archaeological evidence."],
    ["c. 1046–256 BCE","Zhou","The Mandate of Heaven provides a framework for dynastic legitimacy."],
    ["221 BCE","Qin Unification","Rulers centralize government and standardize selected practices across the new empire."],
    ["206 BCE–220 CE","Han Dynasty","Imperial administration develops across a long period interrupted by the Xin dynasty."]],
    ["Which evidence belongs to the earlier Shang setting: oracle bones or the Qin standardization program?","Oracle-bone inscriptions. Qin standardization followed centuries later and concerns imperial administration."],
    ["Smithsonian · Anyang and the Shang Dynasty","https://www.si.edu/spotlight/anyang"]]
};

function praxis5004AtlasTimeline(id) {
  const [title,events,check,source] = praxis5004TimelineData[id];
  return `<figure class="panel subsection social-timeline social-atlas-timeline">
    <figcaption>${html(title)}</figcaption><p class="meta">Ordered milestones with equal spacing for reading.</p>
    <ol>${events.map(([date,event,detail]) => `<li>
      <span class="social-timeline-date">${html(date)}</span>
      <div><strong>${html(event)}</strong><p>${html(detail)}</p></div>
    </li>`).join("")}</ol>
    <p class="social-visual-prompt">${html(check[0])}</p>
    <details class="literacy-reveal"><summary>Check the Timeline Interpretation</summary><p>${html(check[1])}</p></details>
    <p class="meta">${link(source[1],source[0])}</p>
  </figure>`;
}

const praxis5004AtlasByLesson = {
  "I.A.2": {maps:["atlantic-exchange"]}, "I.A.3": {maps:["colonial-regions"]},
  "I.A.4": {maps:["expansion-locator"],timelines:["expansion"]},
  "I.A.5": {maps:["colonial-regions"]}, "I.B.1": {maps:["revolution-sites"],timelines:["revolution"]},
  "I.B.3": {timelines:["founding"]}, "I.B.4": {timelines:["founding"]}, "I.B.5": {maps:["revolution-sites"],timelines:["founding"]},
  "I.C": {timelines:["us-eras"]}, "I.C.1": {timelines:["us-eras"]},
  "I.C.2": {timelines:["reconstruction"]}, "I.C.5": {timelines:["new-deal"]}, "I.C.6": {timelines:["civil-rights"]},
  "I.C.7": {timelines:["sectional"]}, "I.C.8": {timelines:["reconstruction"]}, "I.C.9": {timelines:["reconstruction"]},
  "I.C.11": {maps:["expansion-locator"]}, "I.C.12": {timelines:["world-wars"]}, "I.C.13": {timelines:["new-deal"]},
  "I.D.2": {timelines:["world-wars"]}, "I.D.3": {timelines:["space-age"]}, "I.D.4": {timelines:["civil-rights"]},
  "I.E.3": {timelines:["sectional","reconstruction"]}, "I.G.1": {timelines:["founding"]},
  "I.G.3": {timelines:["founding"]}, "I.G.4": {timelines:["reconstruction"]}, "I.H.3": {timelines:["voting"]},
  "II.A.1": {maps:["latitude-belts"]}, "II.A.2": {maps:["world-regions"]}, "II.A.3": {maps:["world-regions","latitude-belts"]},
  "II.A.4": {maps:["world-regions"]}, "II.B.1": {maps:["latitude-belts"]},
  "II.B.5": {maps:["great-migration"],timelines:["great-migration"]},
  "II.C.1": {maps:["expansion-locator"]}, "II.D.4": {maps:["great-migration"],timelines:["great-migration"]},
  "III.A.1": {maps:["ancient-mediterranean"]}, "III.A.2": {maps:["ancient-mediterranean"]},
  "III.A.3": {maps:["ancient-mediterranean"],timelines:["classical"]},
  "III.A.4": {maps:["ancient-mediterranean"],timelines:["classical"]},
  "III.A.5": {maps:["ancient-mediterranean"]}, "III.A.6": {maps:["early-china"],timelines:["china"]},
  "III.B.1": {timelines:["world-wars","cold-war"]}, "III.B.2": {maps:["shipping-passages"]},
  "III.B.3": {maps:["shipping-passages"]}, "III.B.4": {timelines:["world-wars"]}, "III.B.5": {timelines:["cold-war"]},
  "III.C.1": {maps:["ancient-mediterranean"],timelines:["classical"]},
  "III.E.1": {maps:["shipping-passages"]}, "III.E.2": {maps:["shipping-passages"]}
};

function praxis5004AtlasExhibits(id) {
  const { maps = [], timelines = [] } = praxis5004AtlasByLesson[id] || {};
  return maps.map(praxis5004AtlasMap).join("") + timelines.map(praxis5004AtlasTimeline).join("");
}

function praxis5004AtlasIndex() {
  const list = (kind, heading, entries) => `<section class="panel subsection"><h2>${heading}</h2><ul class="refs">
    ${entries.map(([key,title]) => {
      const ids = Object.entries(praxis5004AtlasByLesson)
        .filter(([id,value]) => praxis5004Lessons.has(id) && value[kind]?.includes(key)).map(([id]) => id);
      return `<li>${html(title)}<ul>${ids.map(id => `<li><a href="#${praxis5004Path(id)}">${html(praxis5004Lessons.get(id).title)}</a></li>`).join("")}</ul></li>`;
    }).join("")}</ul></section>`;
  return `<article class="narrow"><a class="breadcrumb" href="#${praxis5004Route}/topics">Praxis 5004 Study Topics</a>
    ${intro("Maps and Timelines","Find the lessons where each map or timeline is used, then practice interpreting the visual evidence.")}
    ${list("maps","Maps",Object.entries(praxis5004MapData).map(([key,map])=>[key,map.title]))}
    ${list("timelines","Timelines",Object.entries(praxis5004TimelineData).map(([key,timeline])=>[key,timeline[0]]))}
  </article>`;
}

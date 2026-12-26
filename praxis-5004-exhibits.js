"use strict";

function praxis5004Case(title, prompt, options, key, explanation, picture = "") {
  return `<section class="panel subsection social-case" aria-label="${html(title)}"><h2>${html(title)}</h2>
    ${picture}<fieldset><legend>${html(prompt)}</legend>
    ${options.map((option,i)=>`<button type="button" class="choice concept-answer" data-social-case-answer="${i===key}" data-social-case-reason="${html(explanation)}">${html(option)}</button>`).join("")}
    </fieldset><p role="status" aria-atomic="true" data-social-case-feedback></p></section>`;
}

document.addEventListener("click", event => {
  const choice = event.target.closest("[data-social-case-answer]");
  if (!choice) return;
  const activity = choice.closest(".social-case");
  const correct = activity.querySelector('[data-social-case-answer="true"]');
  activity.querySelector("[data-social-case-feedback]").textContent = (choice===correct ? "Correct. " :
    "Try again. The strongest answer is “"+correct.textContent.trim().replace(/[.!?]$/, "")+".” ") + choice.dataset.socialCaseReason;
});

function praxis5004Map(title, landmarks, note, facts) {
  return `<figure class="panel subsection social-map"><figcaption>${html(title)}</figcaption>
    <div class="social-map-grid" aria-hidden="true"><span class="social-north">↑ N</span>
    ${landmarks.map(([label,x,y])=>`<span class="social-map-point" style="--map-x:${x}%;--map-y:${y}%">${html(label)}</span>`).join("")}
    </div><p>${html(note)}</p><details class="literacy-reveal"><summary>Read the Map as Text</summary>
    <ul>${facts.map(text=>`<li>${html(text)}</li>`).join("")}</ul></details></figure>`;
}

function praxis5004MarketChart() {
  return mathChart("One Market After Demand Increases","Quantity (units)","Price (dollars)",[0,2,4,6,8,10],[0,2,4,6,8,10],
    [["Supply",[[0,0],[10,10]],true],["Original demand",[[0,8],[8,0]],true],["New demand",[[2,10],[10,2]],true]],
    "The supply curve slopes upward and stays in the same place. The original demand curve intersects it at quantity 4 and price $4. The new demand curve intersects it at quantity 6 and price $6. Demand shifts, while the market moves along the unchanged supply curve.");
}

const praxis5004Exhibits = {
  "I.A.1": ()=>praxis5004Case("Trace Exchange From Material Evidence","Archaeologists identify coastal shell in a securely dated inland site from before European contact. What can they conclude from the dated find and material identification?",["Shell material reached the inland settlement.","Residents of the inland site traveled directly to the coast.","The coastal and inland communities shared a government."],0,
    "Identify the claim shared by both kinds of evidence. Dating places the object before contact and material sourcing connects it to the coast. Traded material could pass through several communities. Look for route evidence before deciding who traveled."),
  "I.E.2": ()=>praxis5004Case("Test an Explanation Against a Comparison","A town’s population grew after its port expanded. A nearby town grew just as fast with no port expansion. What should a historian do next?",["Attribute both increases to the port’s expansion.","Check whether another development increased jobs in both towns.","Treat both increases as evidence that the port had no effect."],1,
    "The comparison weakens a port-only explanation. Regional growth could affect both towns. Use local hiring and migration records to check for a specific port effect as well as shared causes."),
  "I.F.4": ()=>praxis5004Case("Distinguish Authority From Location","Federal rules cover a freight trip between two states. A city separately marks a loading zone on a city street under authority granted by the state. Which explanation fits both?",["Both choices exercise federal commerce power.","Both choices exercise power reserved directly to cities.","The freight rule concerns interstate commerce and the loading zone uses local authority."],2,
    "Classify the two acts separately. Interstate freight can fall within Congress’s commerce power. A city’s street rules commonly rest on state law. A single shipment may be subject to both kinds of rule."),
  "II.A.4": ()=>praxis5004Case("Compare Two Maps of Southeast Asia","A physical map shows mainland river valleys and island chains. A second map shows major shipping routes linking mainland and island ports. What conclusion can these maps support together?",["Water separates land areas and connects communities through shipping.","Mainland communities and island communities share one language.","Countries with port access have the same trade policies."],0,
    "The first map shows the physical barriers, while the second shows transport connections. Use separate language or policy evidence to study cultural or political patterns."),
  "III.A.5": ()=>praxis5004Case("Compare Evidence of Early Institutions","A fictional archive contains grain rations from a storage office and a clay tablet recording a canal repair roster. What interpretation could both records help support?",["The same king directly managed all settlements.","Local institutions organized the movement of goods and labor.","Each farm received the same amount of irrigation water."],1,
    "The records illustrate two forms of coordination: officials tracking supplies and recording labor. An inscription naming a ruler or a survey of canals would answer different questions about political reach and distribution."),
  "III.F.2": ()=>praxis5004Case("Evaluate a Policy During a Downturn","A county starts road repairs during a downturn. Payroll rose after work began, and neighboring counties show the same general rebound. Which evidence would best isolate the program’s effect?",["Count all jobs in the county after the announcement.","Compare county payroll in the first and last month of construction.","Compare changes with similar counties and check which jobs the contracts funded."],2,
    "Use a credible comparison and verify the policy mechanism. A regional rebound can raise payrolls on its own. Contract records help distinguish jobs directly funded by the program from other gains."),
  "I.A.2": ()=> depthTable(["Transatlantic Exchange",["From the Americas","To the Americas","Consequence to Investigate"],
    [["Maize and potatoes","Horses and cattle","Changes in food, farming, and mobility"],["American crops","Smallpox and other pathogens","Population and community disruption"]]]),
  "I.C.13": ()=>praxis5004Case("Sort a New Deal Response","A program insures qualifying bank deposits to reduce future runs. What is its primary mechanism?",["Emergency household relief","Institutional reform","Work-sharing recovery"],1,"The program revises how the banking system handles risk, so reform is the most direct classification."),
  "I.D.4": ()=>depthTable(["Different Questions About Education",["Case","Institutional Practice","What to Compare"],
    [["Brown (1954)","State-imposed segregation in public schools","Equal protection and separate public education"],["Bakke (1978)","A medical-school admissions set-aside","Historical limits on the particular admissions program"]]]),
  "I.F.2": ()=>praxis5004Case("Follow the Decision","Congress passes a bill, the president vetoes it, and Congress then overrides the veto. Which detail shows a check by Congress?",
    ["Passing the bill before the president receives it","Disagreeing publicly with the president","Overriding the presidential veto"],2,
    "The override limits the executive veto under the constitutional procedure.",
    depthTable(["A Route From Bill to Law",["Step","Institution","Action"],[["1","Congress","Passes bill"],["2","President","Vetoes bill"],["3","Congress","Overrides by the required votes"]]])),
  "I.F.3": ()=>depthTable(["A Law Through Three Institutions",["Institution","Example Action","Constitutional Function"],[["Congress","Passes a statute","Legislates"],["Executive Agency","Carries out its requirements","Executes"],["Court","Resolves a challenge to its application","Adjudicates"]]]),
  "I.G.3": ()=>depthTable(["Compare Two Original Paraphrases",["Document","Institutional Evidence","Inference"],
    [["Articles of Confederation","States provide funds in response to a congressional request.","Revenue depends on state action."],["U.S. Constitution","Congress has authority to impose taxes within constitutional limits.","The national legislature has an independent revenue tool."]]]),
  "II.A.1": ()=>praxis5004Case("Read an Original Community Map","Which site is east of the river and north of the school?",["Library","Clinic","Trailhead"],0,
    "North is up and east is right. Only the library lies on the east side of the river and vertically above the school.",
    praxis5004Map("Fictional Community Map",[["Trailhead",18,28],["River",49,52],["Library",75,27],["School",74,54],["Clinic",75,76]],
      "The river divides the map near the midpoint. Use the north arrow and each landmark’s position.",
      ["The trailhead is west of the river.","Library, school, and clinic are east of the river, in that order from north to south."])),
  "II.A.2": ()=>depthTable(["Choose a Map for the Task",["Task","Preferred Property","What Can Change"],
    [["Compare national land area","Equal area","Continental shapes"],["Read a local angle","Conformality","Relative sizes of widely separated regions"],["Measure a specified route","A suitable local scale or geodesic tool","Distances elsewhere on a global projection"]]]),
  "II.A.5": ()=>mathBarChart("Fictional Population Density Comparison",["Harbor","Upland","Valley"],
    [["Residents per km²",[8,2,5]]],"One bar represents concentration per square kilometer. The chart does not show total population without the areas.",8),
  "II.C.2": ()=>praxis5004Case("Locate a Bus-Accessible Clinic","Which site provides the most direct bus access while avoiding the flood zone?",["Riverside","Market","Hilltop"],1,
    "Market combines a bus stop within 200 meters with a location outside the mapped flood zone.",
    depthTable(["Fictional Site Survey",["Candidate","Nearest Stop","Flood Zone"],[["Riverside","100 m","Inside"],["Market","150 m","Outside"],["Hilltop","900 m","Outside"]]])),
  "III.A.7": ()=>depthTable(["Use an Artifact in Context",["Evidence","Supported Claim","Evidence Still Needed"],[["Shell bead found far inland","Material or object moved inland","Route and exact parties"],["Inscribed ration tablet","An office recorded allocations","How consistently people received them"],["Heavily worn stone tool","Repeated contact or use","Tool function and which people used it"]]]),
  "III.C.2": ()=>praxis5004Case("Read Two Original Historical Scenarios","Which statement can both sources support?",["All new taxes helped every resident.","Revenues rose while at least one household faced higher costs.","All of the city’s trade disappeared."],1,
     "The official report concerns total revenue. The family account records an individual burden. Both can hold at once.",
     depthTable(["Two Fictional Source Excerpts",["Speaker","Contemporary Account"],[["Treasurer","Collections rose during the first three months after the market levy."],["Shopkeeper","My weekly fee increased after the levy, so I reduced stall hours."]]])),
  "III.D.3": praxis5004MarketChart,
  "III.D.7": praxis5004MarketChart,
  "III.D.6": ()=>praxis5004Case("Read a Production Frontier","What is the opportunity cost of moving from 2 tools to 4 tools along this frontier?",["1 food unit","2 food units","5 food units"],1,
    "At 2 tools the economy produces 7 food units, and at 4 tools it produces 5. Two food units are forgone.",
    mathChart("Fictional Production Possibilities","Tools","Food units",[0,2,4,6,8],[0,2,4,6,8],
      [["Frontier",[[0,8],[2,7],[4,5],[6,3],[8,0]],true]],"Each point lies on the frontier and shows an efficient combination under the model’s assumptions.")),
  "III.E.2": ()=>depthTable(["Compare Opportunity Costs",["Producer","Meals per Hour","Baskets per Hour","Cost of One Basket"],[["A","8","2","4 meals"],["B","6","3","2 meals"]]]),
  "III.E.3": ()=>mathChart("A Simplified Business Cycle","Quarter","Real output index",[1,2,3,4,5,6],[90,95,100,105,110],
    [["Output",[[1,95],[2,100],[3,105],[4,100],[5,95],[6,100]],true]],"Quarter 3 marks the peak before contraction. Quarter 5 marks the trough before a new expansion."),
  "III.F.3": ()=>depthTable(["Compare Stabilization Tools",["Decision Maker","Instrument","Likely Channel"],[["Legislature","Taxes or government spending","Disposable income, public purchases, and incentives"],["Central Bank","Policy rate or other financial tools","Borrowing costs, credit conditions, and spending"]]])
};

const praxis5004SourceActivities = {
  "I.A.2": ["A Map From 1507","https://www.loc.gov/resource/g3200.ct000725/","Library of Congress · Waldseemüller World Map",
    "Find an example of a place the mapmaker depicts differently from a current atlas. Describe what the map shows and what it cannot establish about the people living there."],
  "I.C.5": ["Read a Depression-Era Photograph","https://www.loc.gov/pictures/item/2018664510/","Library of Congress · Migrant Mother, Dorothea Lange",
    "Identify two things visible in the photo. Then distinguish what you can infer from what would require employment, wage, or migration records."],
  "I.G.2": ["Hear and Read the Gettysburg Address","https://www.loc.gov/item/2021689291/","Library of Congress · Video and Transcript",
    "Compare the occasion described by the presenter with the address’s appeal to the founding. Identify evidence for commemoration and for an argument about the nation’s future."],
  "II.C.1": ["Read an Archival Map","https://www.loc.gov/classroom-materials/waldseemullers-map-world-1507/","Library of Congress · Historical Map Analysis",
    "Locate the map’s geographic focus and date. Choose one contemporary map that could corroborate a feature and one modern map that would help compare projections or boundaries."]
};

function praxis5004Exhibit(id) {
  const exhibit = (praxis5004Exhibits[id]?.() ?? "") + praxis5004AtlasExhibits(id);
  const source = praxis5004SourceActivities[id];
  if (!source) return exhibit;
  const [title,url,label,prompt] = source;
  return exhibit + `<section class="panel subsection"><h2>${html(title)}</h2><p>${html(prompt)}</p>${link(url,label)}</section>`;
}

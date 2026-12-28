"use strict";

const nes114Labs = {
  ...nes114MathLabs, ...nes114GeometryLabs, ...nes114ScienceLabs, ...nes114PhysicalLabs, ...nes114ArtsLabs
};

// Each prompt connects a shared model to the lesson’s particular teaching goal.
const nes114LabAssignments = {
  "0001.1":["countSet","Arrange the same counters in two ways. Count each group and explain why the last number still gives the total."],
  "0001.2":["countSet","Compare the total with the position of the highlighted counter. Use the words ‘how many’ and ‘which one’."],
  "0001.3":["wholePlace","Build a number with zero ones. Explain what that zero shows, then exchange one ten for ten ones."],
  "0001.4":["jumps","Treat the starting number as the smaller quantity. Find how many more are in the ending quantity."],
  "0001.5":["jumps","Predict the next multiple of ten and split the jump there. Compare your parts with the total distance."],
  "0001.6":["area","Set layers to 1. Compare three rows of four with four rows of three and name what stays the same."],
  "0001.7":["groups","Try a total that cannot fill every group. Explain what the complete groups and the leftovers represent."],
  "0001.8":["area","Set layers to 1 and split the columns into two parts. Find the two products that make the full array."],
  "0001.9":["groups","Imagine one vehicle for every group. Does the remainder need an extra vehicle? Compare with a case where the remainder is zero."],
  "0001.10":["wholePlace","Hold the tens digit fixed and change one other place. Explain how that choice affects the number’s value."],
  "0001.11":["wholePlace","Describe one displayed rod as ten ones, then say which part of the written number tells you how many rods to build."],
  "0001.12":["jumps","Use a jump that crosses a ten. Compare the size of each jump with steps in a written strategy."],
  "0001.13":["groups","Choose what happens to the leftovers in a classroom story. Give a reason based on what the objects represent."],
  "0001.14":["wholePlace","Point to one example of each place. Say how a unit changes when you bundle ten of it."],
  "0002.1":["equivalents","Explain what the shaded part and the total number of equal pieces each represent."],
  "0002.2":["equivalents","Change the scale factor. Explain why the same fraction still covers the same length."],
  "0002.3":["commonUnits","Predict which fraction is larger. Then compare equal-sized pieces and check your prediction."],
  "0002.4":["fractionArea","Read the overlap as a fraction of the whole.","fractionDivide","Predict how many quarter-unit groups fit into two whole units. Compare with third-unit groups."],
  "0002.5":["decimalGrid","Name the same region using tenths and hundredths. Keep track of which grid counts as one whole."],
  "0002.6":["decimalGrid","Hold the tenths fixed and vary the hundredths. Explain why the place values matter more than the number of digits."],
  "0002.7":["batches","Scale up a batch and identify the quantity for one batch. Explain why the ratio stays fixed."],
  "0002.8":["discounts","Predict the amount saved before changing the percent. Distinguish the discount from the sale price."],
  "0002.9":["discounts","Compare the same percent on two starting prices. Say which number represents 100 percent in each case."],
  "0002.10":["equivalents","Choose a strip and describe a decimal or percent that represents the same share of one whole."],
  "0002.11":["commonUnits","Compare the two fractions to one-half first. Use the common denominator to check if your benchmark was enough."],
  "0002.12":["equivalents","Predict what happens when every original piece is split into smaller pieces of equal size."],
  "0002.13":["fractionArea","Predict whether the overlap can be larger than either starting fraction. Check two examples."],
  "0002.14":["batches","Compare one, two, and three batches. Explain how you would build the same pattern with counters."],
  "0002.15":["discounts","Adjust the starting price and find the amount that corresponds to one percent before explaining the full discount."],
  "0003.1":["signed","Predict the final position from the direction and size of the move. Try crossing zero."],
  "0003.2":["power","Use one base with two exponents. Describe the repeated factors in each expression."],
  "0003.3":["factors","Search for a rectangle with whole-number side lengths. Use a factor pair to identify a composite number."],
  "0003.4":["pattern","Compare two starting values with the same step. Explain how to determine the next term and a distant term."],
  "0003.5":["equation","Find a value that makes the two sides equal. Explain how you could test it using substitution."],
  "0003.6":["pattern","Hold the starting value fixed. Change the step and compare how the two sequences grow."],
  "0003.7":["linear","Change the starting amount while keeping the rate fixed. Identify each quantity in the displayed relationship."],
  "0003.8":["equation","Predict what to undo first to isolate the unknown. Check your answer in the original equation."],
  "0003.9":["pattern","Make a table from the generated terms. Use position and value to describe a rule that predicts later terms."],
  "0003.10":["equation","Write a different classroom story for one equation. Check that the same value solves your story."],
  "0004.1":["angle","Hold the opening fixed while changing ray lengths. Explain which measurement determines the angle class."],
  "0004.2":["prisms","Compare two bases and account for each new face, edge, and vertex."],
  "0004.3":["scale","Change both directions by the same factor, then by different factors. Compare shape and size."],
  "0004.4":["area","Use one rectangle to explain the difference between linear, square, and cubic units."],
  "0004.5":["coordinates","Predict both image coordinates. Reflect the same point across each axis and compare the sign changes."],
  "0004.6":["measures","Start away from zero. Explain why the final ruler mark alone gives the wrong length."],
  "0004.7":["center","Move only the highest value and explain why the mean changes while the median stays fixed in this sample."],
  "0004.8":["convert","Compare a length conversion with an area conversion. Explain why square units require the factor twice."],
  "0004.9":["area","Compare a 6-by-2 rectangle with a 4-by-3 rectangle. Identify the shared area and the changed boundary length."],
  "0004.10":["area","Change only the number of layers. Explain what changes about volume and what stays fixed about the base."],
  "0004.11":["chart","Compare category and time displays. Decide when ordering matters and when a line would imply the wrong relationship."],
  "0004.12":["sample","Predict the proportion of marked counters. Run the same setup twice and compare variability with the expected chance."],
  "0005.1":["living","Contrast a dormant seed with a nonliving object that moves. Identify stronger evidence than motion alone."],
  "0005.2":["plantEnergy","Trace inputs and products. Explain why light is an energy source while water is matter."],
  "0005.3":["fieldKey","Compare two animals that move in similar ways. Select shared traits and identify evidence that supports placing them in different groups."],
  "0005.4":["lifeStages","Compare the stages of two organisms. Identify a transition that a student could document over time."],
  "0005.5":["inheritance","Compare inherited variation and the effect of an environment. State what additional evidence would help separate them."],
  "0005.6":["foodWeb","Change one population and trace effects through more than one feeding relationship."],
  "0005.7":["foodWeb","Predict one effect of a habitat change that affects a food source. Explain why the direction of change is easier to predict than its size."],
  "0005.8":["investigation","Identify what would be measured and what should stay the same to test one cause fairly."],
  "0005.9":["foodWeb","Trace how an ecosystem change might affect producers and consumers. Distinguish a prediction from a measured result."],
  "0006.1":["solar","Compare Earth, its Moon, and a comet. Explain what each orbits and which object supplies light."],
  "0006.2":["moon","Compare a quarter Moon and a full Moon. Explain why the Sun still lights about half of the Moon in both cases.","seasons","Use the same month in two hemispheres. Identify why opposite seasonal patterns occur at the same time."],
  "0006.3":["sediment","Follow a piece of sediment through movement and settling. Name the evidence that would distinguish erosion from deposition."],
  "0006.4":["waterCycle","Follow water through the displayed steps. Identify where water changes state and where it moves without doing so."],
  "0006.5":["climate","Decide when a statement uses a short-term observation and when it summarizes conditions over many years."],
  "0006.6":["stock","Compare two use and replenishment rates. Identify when the available quantity begins to fall."],
  "0006.7":["seasons","Keep the location fixed and compare the seasonal settings. Explain what a model could help predict about shadows at the same local solar time."],
  "0006.8":["waterCycle","Name one part of the system this model represents and one process it leaves out that could change the route for real water."],
  "0007.1":["particles","Compare spacing and motion in each state. Explain what stays the same about the particles."],
  "0007.2":["change","Choose two changes. Look for evidence about whether a new substance forms."],
  "0007.3":["force","Predict what changes when forces balance or when the net force changes direction."],
  "0007.4":["ramp","Change one factor at a time. Describe the measurements you would collect to test the model’s prediction."],
  "0007.5":["light","Compare what happens when light reaches different materials. Identify whether it is redirected, absorbed, or transmitted."],
  "0007.6":["sound","Change only frequency, then only amplitude. Compare the waveform and optionally play each setting."],
  "0007.7":["branches","Open one path in both circuit arrangements and explain why a second bulb responds differently."],
  "0007.8":["energy","Follow a transfer from input to output and name an energy form that may be less useful for the task."],
  "0007.9":["energy","For one device, distinguish the form of energy entering the system from the output produced by a component."],
  "0007.10":["ramp","Choose a setting for a comparison. Name one variable to change, one to hold steady, and one result to measure."],
  "0007.11":["energy","Trace an energy change and name what you could observe to support that interpretation."],
  "0008.1":["beat","Keep a steady count and change where the accents fall. Compare the beat with a repeated rhythm pattern."],
  "0008.2":["drama","Read the same line with two deliveries. Explain which choice changes the character interpretation."],
  "0008.3":["dance","Build a movement phrase and change only one of pathway, level, or duration."],
  "0008.4":["contrast","Change only value first. Explain how the change affects emphasis and where your eye goes."],
  "0008.5":["print","Follow the steps of relief printing. Predict where ink will appear on the paper and explain why the design reverses."],
  "0008.6":["contrast","Compare two designs for a poster. Describe a specific visual change and explain the effect on the viewer."],
  "0008.7":["systems","Follow oxygen as it enters the lungs, travels in blood, and is used by working muscle cells."],
  "0008.8":["prevention","Identify one step children often miss and give an observable cue that helps them perform it."],
  "0008.9":["support","Compare a disagreement and repeated targeting. Decide when to seek adult help and explain why."],
  "0008.10":["support","Choose a scenario and rehearse a short response that protects a learner and brings in an adult when needed."],
  "0008.11":["fitness","Compare repeated effort and a single high-force effort. Classify their main fitness demands."],
  "0008.12":["practice","Adjust the setup for one learner while keeping the same skill goal. Explain what successful practice still looks like."],
  "0008.13":["movement","Choose between traveling, moving in place, and controlling an object. Use observable evidence to name the skill."],
  "0008.14":["dance","Keep the pathway the same and adjust time or level. Describe the movement in one teaching cue."],
  "0008.15":["nutrition","Choose a classroom example and match the nutrition idea to the evidence given."],
  "0008.16":["dataMoves","Read the fictional graph and use a comparison to recommend one change to a class activity."
  ]
};

function nes114RenderLab(key, prompt) {
  const lab = nes114Labs[key];
  const output = lab.model(lab.controls.map(control => control.options[control.initial][0]));
  return `<details class="literacy-reveal nes114-lab" data-nes114-lab="${key}">
    <summary>Interactive Lab · ${html(lab.title)}</summary>
    <div class="nes114-lab-body">
      <p>${html(prompt)}</p>
      <div class="nes114-lab-controls">${lab.controls.map(control =>
        `<label>${html(control.label)}<select data-nes114-lab-choice>${control.options.map(([,label], i) =>
          `<option value="${i}"${i===control.initial ? " selected" : ""}>${html(label)}</option>`).join("")}</select></label>`).join("")}</div>
      ${lab.action ? `<button type="button" class="button" data-nes114-lab-action>${html(lab.action)}</button>` : ""}
      <div class="nes114-lab-graphic" aria-hidden="true">${output.graphic}</div>
      <p class="nes114-lab-result" role="status" aria-live="polite" aria-atomic="true">${html(output.summary)}</p>
      ${lab.play ? '<p class="nes114-lab-audio" role="status"></p>' : ""}
    </div>
  </details>`;
}

function nes114LessonLabs(id) {
  const choices = nes114LabAssignments[id];
  if (!choices) return "";
  const [key, prompt, otherKey, otherPrompt] = choices;
  return nes114RenderLab(key,prompt) + (otherKey ? nes114RenderLab(otherKey,otherPrompt) : "");
}

function nes114ReadLab(lab, root) {
  return Array.from(root.querySelectorAll("[data-nes114-lab-choice]"), (input,index) =>
    lab.controls[index].options[Number(input.value)][0]);
}

function nes114UpdateLab(lab, root, values, sample) {
  const output = lab.model(values,sample);
  root.querySelector(".nes114-lab-graphic").innerHTML = output.graphic;
  root.querySelector(".nes114-lab-result").textContent = output.summary;
}

document.addEventListener("change", event => {
  if (!event.target.matches("[data-nes114-lab-choice]")) return;
  const root = event.target.closest("[data-nes114-lab]");
  const lab = nes114Labs[root.dataset.nes114Lab];
  nes114UpdateLab(lab, root, nes114ReadLab(lab,root));
});

document.addEventListener("click", async event => {
  const button = event.target.closest("[data-nes114-lab-action]");
  if (!button) return;
  const root = button.closest("[data-nes114-lab]");
  const lab = nes114Labs[root.dataset.nes114Lab];
  const values = nes114ReadLab(lab,root);
  if (lab.run) nes114UpdateLab(lab,root,values,lab.run(values));
  if (lab.play && button.getAttribute("aria-disabled") !== "true") {
    const status = root.querySelector(".nes114-lab-audio");
    button.setAttribute("aria-disabled","true");
    status.textContent = "";
    try {
      await lab.play(values);
      status.textContent = "Tone played. Compare the waveform when you change another setting.";
    } catch {
      status.textContent = "Audio is unavailable. You can still compare the waveform and the written results.";
    } finally {
      button.removeAttribute("aria-disabled");
    }
  }
});

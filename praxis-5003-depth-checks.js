"use strict";

const praxis5003GraphChecks = {
  "linear-model": {
    fields: [
      ["Initial volume (L)", 24, "Read the water level where time equals zero."],
      ["Rate of change (L per minute)", -4, "Use final volume minus initial volume over an elapsed time. Keep the negative sign because the tank is draining."],
      ["Predicted volume at minute 5 (L)", 4, "Start with the intercept and apply the rate five times. Do not read the last plotted point as the prediction."]
    ]
  },
  "boxplot-reading": {
    fields: [
      ["Group A first quartile (minutes)", 4, "Read the left edge of Group A’s box. The left whisker ends at the minimum."],
      ["Group A median (minutes)", 8, "Read the marked line inside Group A’s box."],
      ["Group A third quartile (minutes)", 12, "Read the right edge of Group A’s box."],
      ["Group B interquartile range (minutes)", 4, "Subtract Group B’s first quartile from its third quartile. Use the edges of the box."],
      ["Group B overall range (minutes)", 16, "Subtract the minimum from the maximum using the ends of the two whiskers."]
    ]
  },
  "categorical-share": {
    fields: [
      ["Difference between apple and pear votes", 2, "Read both bar heights, then subtract the smaller count from the larger."],
      ["Share choosing pears or plums (fraction or decimal)", 0.5, "Add the two matching categories. Divide by all fruit votes, including apples."]
    ]
  },
  "time-and-pairs": {
    fields: [
      ["Average rate from hour 1 to hour 3 (L per hour)", 6, "Subtract the readings at the two endpoints and divide by two hours."],
      ["Number of page counts at 10 minutes", 2, "Find 10 on the horizontal axis of the scatterplot and count the distinct dots directly above it."]
    ]
  },
  "draw-sectors": {
    fields: [
      ["Robotics angle (degrees)", 180, "Robotics received half of the votes. Find half of 360°."],
      ["Drama angle (degrees)", 108, "Drama received 6 of 20 votes. Multiply that share by 360°."],
      ["Cooking angle (degrees)", 72, "Cooking received 4 of 20 votes. Multiply that share by 360°."]
    ],
    preview(values, complete) {
      const colors = ["#1d697b","#c27b2e","#3b7750"];
      const names = ["Robotics","Drama","Cooking"];
      const total = values.reduce((sum,value) => sum + value,0);
      if (values.some(value => value < 0) || total > 360) {
        return '<p>The sectors must have nonnegative angles that add to no more than 360°. Revise the entries to draw the circle.</p>';
      }
      if (complete) return mathCircleChart("Your Completed Circle Graph", [["Robotics",10],["Drama",6],["Cooking",4]]);
      let end = 0;
      const slices = values.map((value,index) => {
        const start = end;
        end += value;
        return `${colors[index]} ${start}deg ${end}deg`;
      });
      const gap = total < 360 ? `,#e4eceb ${total}deg 360deg` : "";
      return `<figure class="math-figure"><figcaption>Your Circle Graph Draft</figcaption>
        <div class="math-circle-chart" aria-hidden="true" style="background:conic-gradient(${slices.join(",")}${gap})"></div>
        <ul class="math-legend">${names.map((name,index) => `<li style="--plot-color:${colors[index]}">${name}: ${values[index]}°</li>`).join("")}</ul>
        <p>Your sectors cover ${total}° of the 360° circle.</p>
      </figure>`;
    }
  },
  "draw-double-bars": {
    fields: [
      ["Paper · Team A", 3, "Find the Paper row and the Team A column."],
      ["Paper · Team B", 7, "Read Team B’s Paper count on the same row as Team A’s count."],
      ["Tape · Team A", 6, "Read the Tape row. Keep Team A as the first bar in the pair."],
      ["Tape · Team B", 4, "Read Team B’s Tape count. Use the same vertical scale as Team A."],
      ["Markers · Team A", 5, "Read the Markers row and the Team A column."],
      ["Markers · Team B", 8, "Read Team B’s Markers count. Place this bar beside Team A’s Markers bar."]
    ],
    preview(values) {
      if (values.some(value => !Number.isInteger(value) || value < 0 || value > 8)) {
        return '<p>Use whole-number counts from 0 to 8 to draw bars on this scale.</p>';
      }
      return mathBarChart("Your Double-Bar Graph", ["Paper","Tape","Markers"],
        [["Team A",[values[0],values[2],values[4]]],["Team B",[values[1],values[3],values[5]]]],
        "Read the vertical scale as number of items. Each pair shares one supply label on the horizontal axis.", 8);
    }
  },
  "complete-histogram": {
    fields: [
      ["Interval containing exactly 10 minutes", ["[0, 5)","[5, 10)","[10, 15)","[15, 20)"], "A square bracket includes its endpoint and a parenthesis excludes its endpoint.", 2],
      ["Frequency of the missing bar", 3, "List values at least 10 and less than 15, including repeats. Check that the four bars account for all eight readings."]
    ],
    preview([, frequency]) {
      if (!Number.isInteger(frequency) || frequency < 0 || frequency > 5) {
        return '<p>Enter a whole-number frequency from 0 to 5 to draw the bar on this scale.</p>';
      }
      return mathBarChart("Your Duration Histogram", ["[0, 5)","[5, 10)","[10, 15)","[15, 20)"],
        [["Frequency",[2,2,frequency,1]]], `Your graph represents ${5+frequency} readings. Compare that total with the size of the dataset.`,5,0,true);
    }
  },
  "scatterplot-form": {
    fields: [
      ["Direction", ["Positive","Negative","No clear direction"], "Compare typical signal strength at small and large distances.", 1],
      ["Form", ["Linear","Nonlinear","No visible pattern"], "Compare the steep drop near zero with the flatter pattern farther to the right.", 1],
      ["Strength", ["Fairly strong","Weak"], "Judge whether the dots cluster near a common path. A curved path can still represent a strong association.", 0]
    ]
  },
  "histogram-comparison": {
    fields: [
      ["Group A’s most frequent interval", ["0–4","5–9","10–14","15–19","20–24"], "Find the tallest bar in Group A’s plot.", 1],
      ["Group B’s most frequent interval", ["0–4","5–9","10–14","15–19","20–24"], "Find the tallest bar in Group B’s plot on the matching axis.", 3],
      ["Group with an isolated upper observation", ["Group A","Group B","Both groups"], "Look for a far-right occupied bin with an empty interval separating it from the rest.", 0],
      ["Evidence for that observation", ["Its exact value","Its interval only"], "A histogram stacks observations by interval. It does not retain the exact values inside each bar.", 1]
    ]
  },
  "symbol-scale": {
    fields: [
      ["Larger-to-smaller ratio of the original counts", 2.25, "Divide 45 records by 20 records."],
      ["Larger-to-smaller ratio of the draft square areas", 5.0625, "Square each drawn side length to find each area, then divide the larger area by the smaller area."],
      ["Corrected side of the larger square (units)", 3, "Take the square root of the count ratio to find the side-length multiplier. Multiply the smaller side by that factor."]
    ],
    preview([,,side]) {
      if (!(side > 0)) return '<p>The side length of a square must be positive.</p>';
      return mathSymbolComparison("Your Proposed Square-Symbol Chart",20,45,2,side);
    }
  }
};

function praxis5003GraphCheckForm(key) {
  if (!key) return "";
  const check = praxis5003GraphChecks[key];
  return `<form class="math-graph-check" data-math-graph-check="${key}">
    <fieldset><legend>Check Your Work</legend>
      <div class="math-graph-inputs">${check.fields.map(([label, answer],index) => {
        const id = key + "-" + index;
        return `<div><label for="${id}">${html(label)}</label>${Array.isArray(answer)
          ? `<select id="${id}" name="${index}" required aria-describedby="${id}-feedback"><option value="">Choose an answer</option>
              ${answer.map((choice, position) => `<option value="${position}">${html(choice)}</option>`).join("")}</select>`
          : `<input id="${id}" name="${index}" type="text" maxlength="30" required aria-describedby="${id}-feedback">`}
          <p id="${id}-feedback" data-graph-field-feedback hidden></p></div>`;
      }).join("")}</div>
      <div class="actions"><button type="submit" class="button primary">${check.preview ? "Draw and Check" : "Check Answers"}</button>
        <button type="reset" class="button">Reset</button></div>
    </fieldset>
    <p data-graph-check-result role="status" aria-atomic="true"></p>
    ${check.preview ? '<div data-graph-check-preview></div>' : ""}
  </form>`;
}

document.addEventListener("submit", event => {
  const form = event.target.closest("[data-math-graph-check]");
  if (!form) return;
  event.preventDefault();
  const check = praxis5003GraphChecks[form.dataset.mathGraphCheck];
  const values = [];
  const retry = [];
  const feedback = form.querySelectorAll("[data-graph-field-feedback]");
  check.fields.forEach(([label, answer, hint, correctChoice], index) => {
    const field = form.elements.namedItem(String(index));
    const choice = Array.isArray(answer);
    const value = field.value.trim();
    const parsed = choice ? Number(value) : praxis5003NumericValue(value);
    const correct = value !== "" && (choice ? parsed === correctChoice : praxis5003NumericCorrect(value, answer));
    values.push(parsed);
    if (!correct) retry.push(label + ". " + hint);
    field.setAttribute("aria-invalid", String(!correct));
    feedback[index].textContent = correct ? "Correct." : hint;
    feedback[index].hidden = false;
  });
  const complete = retry.length === 0;
  form.querySelector("[data-graph-check-result]").textContent = complete
    ? "All answers correct. Explain how each answer relates to the graph."
    : "Check these responses. " + retry.join(" ");
  if (check.preview) {
    form.querySelector("[data-graph-check-preview]").innerHTML = values.every(Number.isFinite)
      ? check.preview(values, complete) : "";
  }
});

document.addEventListener("reset", event => {
  const form = event.target.closest("[data-math-graph-check]");
  if (!form) return;
  for (const control of form.querySelectorAll("[aria-invalid]")) control.removeAttribute("aria-invalid");
  for (const feedback of form.querySelectorAll("[data-graph-field-feedback]")) feedback.hidden = true;
  form.querySelector("[data-graph-check-result]").textContent = "";
  const preview = form.querySelector("[data-graph-check-preview]");
  if (preview) preview.replaceChildren();
});

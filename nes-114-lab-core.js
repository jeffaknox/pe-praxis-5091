"use strict";

function nes114LabChoice(label, options, initial = 0) {
  return {label, options:options.map(value => Array.isArray(value) ? value : [value,String(value)]), initial};
}

function nes114LabCards(items) {
  return `<div class="nes114-lab-cards">${items.map(([label, value]) =>
    `<div><span>${html(label)}</span><strong>${html(value)}</strong></div>`).join("")}</div>`;
}

function nes114LabCells(columns, cells) {
  return `<div class="nes114-lab-cells" style="--lab-columns:${columns}">${cells.map(mark =>
    `<span class="cell-${mark || "empty"}"></span>`).join("")}</div>`;
}

function nes114LabBars(rows, max) {
  return `<div class="nes114-lab-bars">${rows.map(([label, value, shown=value]) =>
    `<div><span>${html(label)}</span><div class="nes114-lab-bar-track"><i style="inline-size:${Math.min(100,100*value/max)}%"></i></div><strong>${html(shown)}</strong></div>`).join("")}</div>`;
}

function nes114LabPath(nodes) {
  return `<div class="nes114-lab-path">${nodes.map(node=>`<span>${html(node)}</span>`).join("")}</div>`;
}

function nes114LabNumber(value) {
  return Number(value.toFixed(3)).toString();
}

function nes114LabStage(title, steps, description) {
  return {title, controls:[nes114LabChoice("Stage to inspect", steps.map(([label],i)=>[i,label]))],
    model([index]) {
      const [label, summary, detail] = steps[index];
      return {summary, graphic:nes114LabCards([[description,label],[detail[0],detail[1]]])};
    }};
}

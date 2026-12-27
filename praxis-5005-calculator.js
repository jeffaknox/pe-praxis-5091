"use strict";

function praxis5005CalculatorButton() {
  return '<button type="button" class="button" data-science-calculator-open aria-haspopup="dialog" aria-controls="science-calculator">Scientific Calculator</button>';
}

function initPraxis5005Calculator() {
  const dialog = document.getElementById("science-calculator");
  if (!dialog) return;
  const display = dialog.querySelector("input");
  const result = dialog.querySelector("output");
  let answer = NaN;

  document.addEventListener("click", event => {
    if (event.target.closest("[data-science-calculator-open]") && !dialog.open) dialog.showModal();
  });
  dialog.querySelector("[data-calculator-close]").addEventListener("click", () => dialog.close());
  dialog.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();
    const evaluated = praxis5003Calculate(display.value, answer);
    if (Number.isFinite(evaluated)) {
      answer = evaluated;
      result.textContent = String(Number(evaluated.toPrecision(12)));
    } else {
      result.textContent = "Check the expression. It must have a finite result.";
    }
  });
  dialog.querySelector("[data-calculator-keys]").addEventListener("click", event => {
    const key = event.target.closest("[data-calculator-key]");
    if (!key) return;
    const value = key.dataset.calculatorKey;
    const start = display.selectionStart;
    const end = display.selectionEnd;
    if (value === "clear") {
      display.value = "";
      answer = NaN;
    } else if (value === "backspace") {
      const deletionStart = start === end ? Math.max(0, start - 1) : start;
      display.setRangeText("", deletionStart, end, "end");
    } else {
      if (display.value.length - (end - start) + value.length > display.maxLength) return;
      display.setRangeText(value, start, end, "end");
    }
    result.textContent = "";
  });
  display.addEventListener("input", () => { result.textContent = ""; });
  window.addEventListener("hashchange", () => { if (dialog.open) dialog.close(); });
}

initPraxis5005Calculator();

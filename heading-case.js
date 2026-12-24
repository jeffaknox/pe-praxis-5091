"use strict";

const headingSmallWords = new Set([
  "a", "an", "the", "and", "but", "for", "nor", "or", "so", "yet",
  "as", "at", "by", "in", "of", "off", "on", "out", "per", "to", "up", "via", "with", "vs",
  "from", "into", "onto", "over", "under", "within", "without", "upon", "between", "through", "across"
]);

function titleCaseHeading(text) {
  // Quoted examples, phoneme notation, and isolated spelling suffixes retain their teaching form.
  const token = /“[^”]+”|‘[^’]+’|"[^"]+"|\/[^\s/]{1,16}\/|(?<![\p{L}\p{N}])-(?:s|es|ed|ing|er|est|le|ful|less|ness)\b|[\p{L}\p{N}]+(?:[’'][\p{L}]+)*/gu;
  const matches = [...text.matchAll(token)];
  let index = 0;
  return text.replace(token, (word, offset) => {
    const position = index++;
    if (!/^\p{L}/u.test(word) || /\p{Lu}/u.test(word.slice(1))) return word;
    const previous = matches[position - 1];
    const separator = previous ? text.slice(previous.index + previous[0].length, offset) : "";
    const edge = position === 0 || position === matches.length - 1 || /[:.!?;·|–]/.test(separator);
    const lower = word.toLowerCase();
    const revised = !edge && headingSmallWords.has(lower) ? lower : word[0].toUpperCase() + word.slice(1);
    return revised.length === word.length ? revised : word;
  });
}

function formatStudyHeadings(root) {
  for (const heading of root.querySelectorAll("h1, h2, h3, h4, h5, h6, [role=heading], summary, caption")) {
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) nodes.push(node);
    // Keep existing text-node boundaries so links and inline markup stay intact.
    const source = nodes.map(item => item.data).join("");
    const formatted = titleCaseHeading(source);
    let offset = 0;
    for (const item of nodes) {
      const end = offset + item.data.length;
      const text = formatted.slice(offset, end);
      if (text !== item.data) item.data = text;
      offset = end;
    }
  }
}

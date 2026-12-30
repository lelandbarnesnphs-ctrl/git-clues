"use strict";

const $ = selector => document.querySelector(selector);
const input = $("#input");
const filters = $("#filters");
const categories = ["All", ...new Set(clues.map(c => c.category))];
let category = "All";
let sample = 0;

for (const name of categories) {
  const button = document.createElement("button");
  button.textContent = name;
  button.addEventListener("click", () => {
    category = name;
    render();
  });
  filters.append(button);
}

function createRow(clue, open) {
  const row = $("#row").content.firstElementChild.cloneNode(true);
  row.open = open;
  row.dataset.category = clue.category;
  row.querySelector(".tag").textContent = clue.category;
  row.querySelector("strong").textContent = clue.title;
  row.querySelector(".caption code").textContent = clue.example;
  row.querySelector(".why").textContent = clue.why;
  row.querySelector(".next").textContent = clue.next;
  row.querySelector("a").href = clue.docs;
  const code = row.querySelector(".command code");
  code.textContent = clue.check;
  const copy = row.querySelector(".copy");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(clue.check);
      copy.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = "Selected";
    }
    setTimeout(() => { copy.textContent = "Copy"; }, 2000);
  });
  return row;
}

function render() {
  const result = findClues(clues, input.value);
  const browsing = result.kind === "browse";
  filters.hidden = !browsing;
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.textContent === category));
  }
  const items = result.items.filter(c => !browsing || category === "All" || c.category === category);
  const titles = { browse: "Error library", search: "Search results", match: items.length === 1 ? "Matching clue" : "Matching clues" };
  $("#heading").textContent = titles[result.kind];
  $("#count").textContent = items.length;
  $("#clear").hidden = !input.value;
  $("#empty").hidden = items.length > 0;
  $("#list").replaceChildren(...items.map((c, i) =>
    createRow(c, i === 0 && (result.kind === "match" || (!browsing && items.length === 1)))
  ));
}

function reset() {
  input.value = "";
  category = "All";
  render();
  input.focus();
}

input.addEventListener("input", render);
input.addEventListener("keydown", event => {
  if (event.key === "Escape") reset();
});
$("#clear").addEventListener("click", reset);
$("#browse").addEventListener("click", reset);
$("#example").addEventListener("click", () => {
  input.value = clues[sample].example;
  sample = (sample + 1) % clues.length;
  render();
});
$("#contribute").addEventListener("click", () => $("dialog").showModal());
$("#close").addEventListener("click", () => $("dialog").close());
render();

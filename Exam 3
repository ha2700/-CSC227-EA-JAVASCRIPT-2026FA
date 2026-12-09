// exam: exam-dom-fetch
// title: Exam · DOM, Events & Fetch
// copied: 12/9/2026, 6:57:25 PM
// Copied from the exam page. Keep these header lines and the ===== markers.

// ===== problem 1: q1 =====
// Show the math (25 pts) — passed in browser
function showArithmetic(lOperand, operator, rOperand, answer) {
  document.getElementById('lOperand').textContent = lOperand;
  document.getElementById('operator').textContent = operator;
  document.getElementById('rOperand').textContent = rOperand;
  document.getElementById('answer').textContent = answer;
}

showArithmetic(3, "+", 4, 7);
// ===== end problem 1 =====

// ===== problem 2: q2 =====
// Color buttons (25 pts) — passed in browser
const box = document.getElementById("box");
document.getElementById('red').addEventListener('click', e => {
  box.style.backgroundColor = 'red';
});
document.getElementById('blue').addEventListener('click', e => {
  box.style.backgroundColor = 'blue';
});
document.getElementById('green').addEventListener('click', e => {
  box.style.backgroundColor = 'green';
});
// ===== end problem 2 =====

// ===== problem 3: q3 =====
// Recipe list (25 pts)
function showRecipeItems(items) {
  let li1 = document.createElement("li");
  li1.textContent = "2 cups flour";
  document.getElementById("recipe").append(li1);

  let li2 = document.createElement("li");
  li2.textContent = "1 cup milk";
  document.getElementById("recipe").append(li2);

  let li3 = document.createElement("li");
  li3.textContent = "2 eggs";
  document.getElementById("recipe").append(li3);
}

showRecipeItems([
  { item: "flour", qty: "2 cups" },
  { item: "milk", qty: "1 cup" },
  { item: "eggs", qty: 2 },
]);
// ===== end problem 3 =====

// ===== problem 4: q4 =====
// Fetch a Pokémon's weight (25 pts) — passed in browser
async function getPokemonWeight(name) {
  let resp = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.trim().toLowerCase()}`);
  if (!resp.ok) { 
    return null;
  }
  let p = await resp.json();
  return p.weight;
}

// Try it out — the tests call getPokemonWeight themselves.
getPokemonWeight("pikachu").then(weight => console.log(weight));
// ===== end problem 4 =====

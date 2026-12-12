// lab: lab-14
// title: The DOM II
// Copied from the lab page. Keep these header lines and the ===== markers.

// ===== problem 1: simple =====
// Add items (10 pts) — passed in browser
function addItems(listId, items) {
  const list = document.getElementById(listId);
  for (const item of items) {
    const li = document.createElement("li");
    li.textContent = item;
    list.append(li);
  }
  return list.children.length;
}
// ===== end problem 1 =====

// ===== problem 2: moderate =====
// Product cards (10 pts) — passed in browser
function renderCards(products) {
  const grid = document.getElementById("grid");
  grid.replaceChildren();

  if (products.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No products";
    grid.append(empty);
  } else {
    for (const product of products) {
      const card = document.createElement("div");
      card.className = "card";

      const h3 = document.createElement("h3");
      h3.textContent = product.name;

      const price = document.createElement("p");
      price.className = "price";
      price.textContent = "$" + product.price.toFixed(2);

      card.append(h3, price);
      grid.append(card);
    }
  }
}
// ===== end problem 2 =====

// ===== problem 3: complex =====
// Table of contents (10 pts) — passed in browser
function buildToc() {
  const toc = document.getElementById("toc");
  toc.replaceChildren();

  let count = 0;
  let currentLi = null;
  let subList = null;

  for (const heading of document.querySelectorAll("#article h2, #article h3")) {
    if (heading.tagName === "H2") {
      currentLi = document.createElement("li");
      currentLi.textContent = heading.textContent;
      toc.append(currentLi);
      subList = null;
      count++;
    } else if (currentLi !== null) {
      if (subList === null) {
        subList = document.createElement("ul");
        currentLi.append(subList);
      }
      const li = document.createElement("li");
      li.textContent = heading.textContent;
      subList.append(li);
      count++;
    }
  }

  return count;
}
// ===== end problem 3 =====

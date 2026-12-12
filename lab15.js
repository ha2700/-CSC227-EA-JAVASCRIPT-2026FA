// lab: lab-13
// title: The DOM I
// Copied from the lab page. Keep these header lines and the ===== markers.

// ===== problem 1: simple =====
// Status message (10 pts) — passed in browser
function setStatus(text, ok) {
  const status = document.getElementById("status");
  status.textContent = text;
  if (ok) {
    status.classList.add("ok");
    status.classList.remove("error");
  } else {
    status.classList.add("error");
    status.classList.remove("ok");
  }
}
// ===== end problem 1 =====

// ===== problem 2: moderate =====
// Highlighter (10 pts) — passed in browser
function highlight(selector, cls) {
  const found = document.querySelectorAll(selector);
  for (const el of found) {
    el.classList.add(cls);
  }
  return found.length;
}

function clearHighlight(cls) {
  const found = document.querySelectorAll("." + cls);
  for (const el of found) {
    el.classList.remove(cls);
  }
  return found.length;
}
// ===== end problem 2 =====

// ===== problem 3: complex =====
// Read and validate an order form (10 pts) — passed in browser
function readOrder() {
  const f = document.getElementById("order").elements;
  const order = {
    name: f.name.value.trim(),
    size: f.size.value,
    crust: f.crust.value,
    toppings: [...document.querySelectorAll("input[name=topping]:checked")].map(c => c.value),
    delivery: f.delivery.checked,
    address: f.address.value.trim(),
    errors: [],
  };

  if (order.name === "") {
    order.errors.push("name is required");
  }
  if (order.toppings.length === 0) {
    order.errors.push("choose at least one topping");
  }
  if (order.delivery && order.address === "") {
    order.errors.push("address is required for delivery");
  }

  const list = document.getElementById("errors");
  list.innerHTML = "";
  for (const message of order.errors) {
    const li = document.createElement("li");
    li.textContent = message;
    list.append(li);
  }

  return order;
}
// ===== end problem 3 =====

// ===== problem 4: challenge =====
// Price table from data attributes (10 pts) — passed in browser
function updateTotals(taxRate) {
  let subtotal = 0;
  for (const row of document.querySelectorAll("#cart tbody tr")) {
    const line = Number(row.dataset.price) * Number(row.dataset.qty);
    subtotal += line;
    row.querySelector("td.line").textContent = "$" + line.toFixed(2);
    row.dataset.line = line.toFixed(2);
    row.classList.toggle("big", line >= 10);
  }

  const tax = subtotal * taxRate;
  const total = subtotal + tax;
  document.getElementById("subtotal").textContent = "$" + subtotal.toFixed(2);
  document.getElementById("tax").textContent = "$" + tax.toFixed(2);
  document.getElementById("total").textContent = "$" + total.toFixed(2);

  return Math.round(total * 100) / 100;
}
// ===== end problem 4 =====

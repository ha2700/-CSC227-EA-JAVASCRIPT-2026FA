// lab: lab-15
// title: Events
// Copied from the lab page. Keep these header lines and the ===== markers.

// ===== problem 1: simple =====
// Counter buttons (10 pts) — passed in browser
let count = 0;

// your code here
function render() {
  document.getElementById("count").textContent = count;
  document.getElementById("dec").disabled = count === 0;
}

document.getElementById("inc").addEventListener("click", () => {
  count++;
  render();
});

document.getElementById("dec").addEventListener("click", () => {
  if (count > 0) {
    count--;
  }
  render();
});

document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  render();
});

render();
// ===== end problem 1 =====

// ===== problem 2: moderate =====
// Star rating (10 pts) — passed in browser
document.getElementById("stars").addEventListener("click", e => {
  const star = e.target.closest(".star");
  if (star) {
    const value = Number(star.dataset.value);
    for (const s of document.querySelectorAll(".star")) {
      if (Number(s.dataset.value) <= value) {
        s.classList.add("on");
      } else {
        s.classList.remove("on");
      }
    }
    document.getElementById("rating").textContent = value + " / 5";
  }
});
// ===== end problem 2 =====

// ===== problem 3: complex =====
// Tag input (10 pts) — passed in browser
function updateCount() {
  document.getElementById("count").textContent = document.querySelectorAll("#tags .tag").length;
}

document.getElementById("tag").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === ",") {
    if (e.key === ",") {
      e.preventDefault();
    }
    const text = e.target.value.trim().toLowerCase();

    let duplicate = false;
    for (const tag of document.querySelectorAll("#tags .tag")) {
      if (tag.firstChild.textContent.trim() === text) {
        duplicate = true;
      }
    }

    if (text !== "" && !duplicate) {
      const span = document.createElement("span");
      span.className = "tag";
      const button = document.createElement("button");
      button.className = "x";
      button.textContent = "×";
      span.append(text + " ", button);
      document.getElementById("tags").append(span);
    }

    e.target.value = "";
    updateCount();
  }
});

document.getElementById("tags").addEventListener("click", e => {
  const x = e.target.closest(".x");
  if (x) {
    x.closest(".tag").remove();
    updateCount();
  }
});
// ===== end problem 3 =====

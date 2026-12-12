// Karel submission — do not remove the header or the function wrappers.
// assignment: lesson-15
//
// Each problem below is wrapped in an outer function that returns its
// main(k), so your instructor's grader can run and grade every one.

// ──────────────────────────────────────────────────────────
// Problem 1: simple (Simple)
// ──────────────────────────────────────────────────────────
function problem_1() {
function main(k) {
  const map = new Map([["a", 3]]);
  for (let i = 0; i < map.get("a"); i++) {
    k.putBeeper();
  }
}
  return main;
}

// ──────────────────────────────────────────────────────────
// Problem 2: moderate (Moderate)
// ──────────────────────────────────────────────────────────
function problem_2() {
function main(k) {
  const counts = new Map([[1, 2], [2, 0], [3, 3]]);
  for (let i = 1; i <= 3; i++) {
    for (let b = 0; b < counts.get(i); b++) {
      k.putBeeper();
    }
    if (k.frontIsClear()) {
      k.move();
    }
  }
}
  return main;
}

// ──────────────────────────────────────────────────────────
// Problem 3: complex (Complex)
// ──────────────────────────────────────────────────────────
function problem_3() {
function main(k) {
  const palette = new Map([[1, "Red"], [2, "Green"], [3, "Blue"]]);
  const keys = [2, 3, 1];
  for (let i = 0; i < keys.length; i++) {
    k.paintCorner(palette.get(keys[i]));
    if (k.frontIsClear()) {
      k.move();
    }
  }
}
  return main;
}

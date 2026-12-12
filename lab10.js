// Karel submission — do not remove the header or the function wrappers.
// assignment: lesson-10
//
// Each problem below is wrapped in an outer function that returns its
// main(k), so your instructor's grader can run and grade every one.

// ──────────────────────────────────────────────────────────
// Problem 1: simple (Simple)
// ──────────────────────────────────────────────────────────
function problem_1() {
function plantRow(k) {
  while (k.frontIsClear()) {
    k.putBeeper();
    k.move();
  }
  k.putBeeper();
}

function main(k) {
  plantRow(k);
}
  return main;
}

// ──────────────────────────────────────────────────────────
// Problem 2: moderate (Moderate)
// ──────────────────────────────────────────────────────────
function problem_2() {
function turnRight(k) {
  k.turnLeft();
  k.turnLeft();
  k.turnLeft();
}

function plantRow(k) {
  while (k.frontIsClear()) {
    k.putBeeper();
    k.move();
  }
  k.putBeeper();
}

function main(k) {
  let facingEast = true;
  for (let row = 0; row < 3; row++) {
    plantRow(k);
    if (row < 2) {
      if (facingEast) {
        k.turnLeft();
        k.move();
        k.turnLeft();
      } else {
        turnRight(k);
        k.move();
        turnRight(k);
      }
      facingEast = !facingEast;
    }
  }
}
  return main;
}

// ──────────────────────────────────────────────────────────
// Problem 3: complex (Complex)
// ──────────────────────────────────────────────────────────
function problem_3() {
function turnRight(k) {
  k.turnLeft();
  k.turnLeft();
  k.turnLeft();
}

function main(k) {
  for (let i = 0; i < 4; i++) {
    k.putBeeper();
    if (i < 3) {
      k.move();
      k.turnLeft();
      k.move();
      turnRight(k);
    }
  }
}
  return main;
}

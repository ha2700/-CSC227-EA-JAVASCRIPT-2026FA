// Karel submission — do not remove the header or the function wrappers.
// assignment: lesson-11
//
// Each problem below is wrapped in an outer function that returns its
// main(k), so your instructor's grader can run and grade every one.

// ──────────────────────────────────────────────────────────
// Problem 1: simple (Simple)
// ──────────────────────────────────────────────────────────
function problem_1() {
function turnRight(k) {
  k.turnLeft();
  k.turnLeft();
  k.turnLeft();
}

function turnAround(k) {
  k.turnLeft();
  k.turnLeft();
}

function countHere(k) {
  let count = 0;
  while (k.beepersPresent()) {
    k.pickBeeper();
    count++;
  }
  for (let i = 0; i < count; i++) {
    k.putBeeper();
  }
  return count;
}

function main(k) {
  for (let street = 0; street < 4; street++) {
    let left = 0;
    let right = 0;

    for (let i = 0; i < 3; i++) {
      left = left + countHere(k);
      k.move();
    }
    k.move();

    for (let i = 0; i < 3; i++) {
      right = right + countHere(k);
      k.move();
    }
    k.move();

    let total = left + right;
    for (let i = 0; i < total; i++) {
      k.putBeeper();
      if (k.frontIsClear()) {
        k.move();
      }
    }

    if (street < 3) {
      turnAround(k);
      while (k.frontIsClear()) {
        k.move();
      }
      turnRight(k);
      k.move();
      turnRight(k);
    }
  }
}
  return main;
}

// ──────────────────────────────────────────────────────────
// Problem 2: moderate (Moderate)
// ──────────────────────────────────────────────────────────
function problem_2() {
function main(k) {
  let total = 17;
  let boxSize = 5;
  let boxes = Math.floor(total / boxSize);
  let leftover = total % boxSize;

  for (let i = 0; i < boxes; i++) {
    for (let j = 0; j < boxSize; j++) {
      k.putBeeper();
    }
    k.move();
  }

  for (let i = 0; i < leftover; i++) {
    k.putBeeper();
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

function turnAround(k) {
  k.turnLeft();
  k.turnLeft();
}

function main(k) {
  for (let street = 1; street <= 6; street++) {
    for (let avenue = 1; avenue <= 7; avenue++) {
      let count = (avenue * street) % 5;
      for (let i = 0; i < count; i++) {
        k.putBeeper();
      }
      if (k.frontIsClear()) {
        k.move();
      }
    }
    if (street < 6) {
      turnAround(k);
      while (k.frontIsClear()) {
        k.move();
      }
      turnRight(k);
      k.move();
      turnRight(k);
    }
  }
}
  return main;
}

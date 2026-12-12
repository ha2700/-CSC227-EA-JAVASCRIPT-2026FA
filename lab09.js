// Karel submission — do not remove the header or the function wrappers.
// assignment: lesson-09
//
// Each problem below is wrapped in an outer function that returns its
// main(k), so your instructor's grader can run and grade every one.

// ──────────────────────────────────────────────────────────
// Problem 1: simple (Simple)
// ──────────────────────────────────────────────────────────
function problem_1() {
function isTreasure(k) {
  return k.cornerColorIs("Blue") && k.beepersPresent();
}

function turnRight(k) {
  k.turnLeft();
  k.turnLeft();
  k.turnLeft();
}

function sweepRow(k) {
  if (isTreasure(k)) {
    k.pickBeeper();
  }
  while (k.frontIsClear()) {
    k.move();
    if (isTreasure(k)) {
      k.pickBeeper();
    }
  }
}

function main(k) {
  for (let row = 0; row < 4; row++) {
    sweepRow(k);
    k.turnLeft();
    k.move();
    k.turnLeft();
    sweepRow(k);
    if (row < 3) {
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
function turnRight(k) {
  k.turnLeft();
  k.turnLeft();
  k.turnLeft();
}

function countGreen(k) {
  let count = 0;

  if (k.cornerColorIs("Green")) count++;
  for (let i = 0; i < 3; i++) {
    k.move();
    if (k.cornerColorIs("Green")) count++;
  }

  k.turnLeft();
  k.move();
  k.turnLeft();
  if (k.cornerColorIs("Green")) count++;
  for (let i = 0; i < 3; i++) {
    k.move();
    if (k.cornerColorIs("Green")) count++;
  }

  turnRight(k);
  k.move();
  turnRight(k);
  if (k.cornerColorIs("Green")) count++;
  for (let i = 0; i < 3; i++) {
    k.move();
    if (k.cornerColorIs("Green")) count++;
  }

  return count;
}

function main(k) {
  const total = countGreen(k);
  for (let i = 0; i < total; i++) {
    k.putBeeper();
  }
}
  return main;
}

// ──────────────────────────────────────────────────────────
// Problem 3: complex (Complex)
// ──────────────────────────────────────────────────────────
function problem_3() {
function beepersInLargerPile(k) {
  let leftCount = 0;
  let rightCount = 0;

  while (k.beepersPresent()) {
    k.pickBeeper();
    leftCount++;
  }

  k.move();

  while (k.beepersPresent()) {
    k.pickBeeper();
    rightCount++;
  }

  turnAround(k);
  k.move();
  turnAround(k);

  if (rightCount > leftCount) {
    return "right";
  } else {
    return "left";
  }
}

function markWinner(k, winner) {
  if (winner === "right") {
    k.move();
    k.paintCorner("Red");
    turnAround(k);
    k.move();
    turnAround(k);
  } else {
    k.paintCorner("Red");
  }
}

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
  k.move();
  markWinner(k, beepersInLargerPile(k));

  for (let i = 0; i < 3; i++) k.move();
  k.turnLeft();
  k.move();
  k.move();
  turnRight(k);
  markWinner(k, beepersInLargerPile(k));

  k.turnLeft();
  k.move();
  k.move();
  k.turnLeft();
  for (let i = 0; i < 4; i++) k.move();
  turnRight(k);
  turnRight(k);
  markWinner(k, beepersInLargerPile(k));

  k.turnLeft();
  k.move();
  k.move();
  turnRight(k);
  for (let i = 0; i < 5; i++) k.move();
  markWinner(k, beepersInLargerPile(k));
}
  return main;
}

// ──────────────────────────────────────────────────────────
// Problem 4: complex2 (Complex II)
// ──────────────────────────────────────────────────────────
function problem_4() {
function isMarked(k) {
  return k.beepersPresent() && k.cornerColorIs("Orange");
}

function turnRight(k) {
  k.turnLeft();
  k.turnLeft();
  k.turnLeft();
}

function collectMarked(k) {
  let count = 0;
  if (isMarked(k)) {
    k.pickBeeper();
    count++;
  }
  while (k.frontIsClear()) {
    k.move();
    if (isMarked(k)) {
      k.pickBeeper();
      count++;
    }
  }
  return count;
}

function main(k) {
  let total = 0;
  for (let row = 0; row < 4; row++) {
    total = total + collectMarked(k);
    k.turnLeft();
    k.move();
    k.turnLeft();
    total = total + collectMarked(k);
    if (row < 3) {
      turnRight(k);
      k.move();
      turnRight(k);
    }
  }
  for (let i = 0; i < total; i++) {
    k.putBeeper();
  }
}
  return main;
}

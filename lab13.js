// Karel submission — do not remove the header or the function wrappers.
// assignment: lesson-13
//
// Each problem below is wrapped in an outer function that returns its
// main(k), so your instructor's grader can run and grade every one.

// ──────────────────────────────────────────────────────────
// Problem 1: simple (Simple)
// ──────────────────────────────────────────────────────────
function problem_1() {
function main(k) {
  let heights = [2, 4, 1, 3, 2];
  let colors = ["Red", "Orange", "Yellow", "Green", "Blue"];
  for (let i = 0; i < heights.length; i++) {
    k.turnLeft();
    for (let j = 0; j < heights[i]; j++) {
      k.paintCorner(colors[i]);
      if (k.frontIsClear()) {
        k.move();
      }
    }
    k.turnLeft();
    k.turnLeft();
    while (k.frontIsClear()) {
      k.move();
    }
    k.turnLeft();
    if (k.frontIsClear()) {
      k.move();
    }
  }
}
  return main;
}

// ──────────────────────────────────────────────────────────
// Problem 2: moderate (Moderate)
// ──────────────────────────────────────────────────────────
function problem_2() {
function takePile(k) {
  let n = 0;
  while (k.beepersPresent()) {
    k.pickBeeper();
    n++;
  }
  return n;
}

function turnAround(k) {
  k.turnLeft();
  k.turnLeft();
}

function turnRight(k) {
  k.turnLeft();
  k.turnLeft();
  k.turnLeft();
}

function startNextRow(k) {
  turnAround(k);
  while (k.frontIsClear()) {
    k.move();
  }
  turnRight(k);
  if (k.frontIsClear()) {
    k.move();
  }
  turnRight(k);
}

function main(k) {
  let totals = new Array(5).fill(0);

  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      totals[col] = totals[col] + takePile(k);
      if (col < 4) {
        k.move();
      }
    }
    startNextRow(k);
  }

  turnRight(k);
  while (k.frontIsClear()) {
    k.move();
  }
  k.turnLeft();

  for (let col = 0; col < 5; col++) {
    for (let b = 0; b < totals[col]; b++) {
      k.putBeeper();
    }
    if (col < 4) {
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
function takePile(k) {
  let n = 0;
  while (k.beepersPresent()) {
    k.pickBeeper();
    n++;
  }
  return n;
}

function turnAround(k) {
  k.turnLeft();
  k.turnLeft();
}

function turnRight(k) {
  k.turnLeft();
  k.turnLeft();
  k.turnLeft();
}

function main(k) {
  let more = true;
  while (more) {
    let word = [];
    while (k.beepersPresent()) {
      word.push(takePile(k));
      if (k.frontIsClear()) {
        k.move();
      }
    }

    while (k.frontIsClear()) {
      k.move();
    }
    turnAround(k);

    while (word.length > 0) {
      let n = word.pop();
      for (let b = 0; b < n; b++) {
        k.putBeeper();
      }
      if (word.length > 0) {
        k.move();
      }
    }

    while (k.frontIsClear()) {
      k.move();
    }
    turnRight(k);
    if (k.frontIsClear()) {
      k.move();
      turnRight(k);
    } else {
      more = false;
    }
  }
}
  return main;
}

// ──────────────────────────────────────────────────────────
// Problem 4: complex2 (Complex II)
// ──────────────────────────────────────────────────────────
function problem_4() {
function takePile(k) {
  let n = 0;
  while (k.beepersPresent()) {
    k.pickBeeper();
    n++;
  }
  return n;
}

function turnAround(k) {
  k.turnLeft();
  k.turnLeft();
}

function turnRight(k) {
  k.turnLeft();
  k.turnLeft();
  k.turnLeft();
}

function startNextRow(k) {
  turnAround(k);
  while (k.frontIsClear()) {
    k.move();
  }
  turnRight(k);
  if (k.frontIsClear()) {
    k.move();
  }
  turnRight(k);
}

function main(k) {
  let n = 1;
  while (k.frontIsClear()) {
    k.move();
    n++;
  }
  turnAround(k);
  while (k.frontIsClear()) {
    k.move();
  }
  turnAround(k);

  let grid = [];
  for (let r = 0; r < n; r++) {
    let row = [];
    for (let c = 0; c < n; c++) {
      row.push(takePile(k));
      if (c < n - 1) {
        k.move();
      }
    }
    grid.push(row);
    startNextRow(k);
  }

  turnRight(k);
  while (k.frontIsClear()) {
    k.move();
  }
  k.turnLeft();

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      let pile = grid[c][n - 1 - r];
      for (let b = 0; b < pile; b++) {
        k.putBeeper();
      }
      if (c < n - 1) {
        k.move();
      }
    }
    startNextRow(k);
  }
}
  return main;
}

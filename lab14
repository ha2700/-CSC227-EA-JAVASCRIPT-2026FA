// Karel submission — do not remove the header or the function wrappers.
// assignment: lesson-14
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

function goTo(k, spot) {
  for (let i = 1; i < spot.avenue; i++) {
    k.move();
  }
  k.turnLeft();
  for (let i = 1; i < spot.street; i++) {
    k.move();
  }
  turnRight(k);
}

function goHome(k) {
  while (!k.facingWest()) {
    k.turnLeft();
  }
  while (k.frontIsClear()) {
    k.move();
  }
  k.turnLeft();
  while (k.frontIsClear()) {
    k.move();
  }
  k.turnLeft();
}

function plant(k, flag) {
  goTo(k, { avenue: flag.avenue, street: 1 });
  k.turnLeft();
  for (let i = 0; i < flag.height; i++) {
    k.paintCorner(flag.color);
    if (i < flag.height - 1) {
      k.move();
    }
  }
  goHome(k);
}

function main(k) {
  let flags = [
    { avenue: 1, height: 2, color: "Red" },
    { avenue: 3, height: 4, color: "Blue" },
    { avenue: 4, height: 1, color: "Yellow" },
    { avenue: 6, height: 3, color: "Green" },
  ];
  for (let flag of flags) {
    plant(k, flag);
  }
}
  return main;
}

// ──────────────────────────────────────────────────────────
// Problem 2: moderate (Moderate)
// ──────────────────────────────────────────────────────────
function problem_2() {
function countPile(k) {
  let n = 0;
  while (k.beepersPresent()) {
    k.pickBeeper();
    n++;
  }
  for (let i = 0; i < n; i++) {
    k.putBeeper();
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

function goTo(k, spot) {
  for (let i = 1; i < spot.avenue; i++) {
    k.move();
  }
  k.turnLeft();
  for (let i = 1; i < spot.street; i++) {
    k.move();
  }
  turnRight(k);
}

function goHome(k) {
  while (!k.facingWest()) {
    k.turnLeft();
  }
  while (k.frontIsClear()) {
    k.move();
  }
  k.turnLeft();
  while (k.frontIsClear()) {
    k.move();
  }
  k.turnLeft();
}

function main(k) {
  let best = { street: 0, total: -1 };

  for (let street = 1; street <= 5; street++) {
    let total = 0;
    for (let c = 0; c < 5; c++) {
      total = total + countPile(k);
      if (c < 4) {
        k.move();
      }
    }
    if (total > best.total) {
      best = { street: street, total: total };
    }
    if (street < 5) {
      turnAround(k);
      while (k.frontIsClear()) {
        k.move();
      }
      turnRight(k);
      k.move();
      turnRight(k);
    }
  }

  goHome(k);
  goTo(k, { avenue: 1, street: best.street });
  for (let c = 0; c < 5; c++) {
    k.paintCorner("Yellow");
    if (c < 4) {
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
function turnRight(k) {
  k.turnLeft();
  k.turnLeft();
  k.turnLeft();
}

function step(k, pos) {
  k.move();
  if (k.facingEast()) pos.avenue++;
  if (k.facingWest()) pos.avenue--;
  if (k.facingNorth()) pos.street++;
  if (k.facingSouth()) pos.street--;
}

function checkCorner(k, pos, box) {
  if (k.beepersPresent()) {
    if (pos.avenue < box.west) box.west = pos.avenue;
    if (pos.avenue > box.east) box.east = pos.avenue;
    if (pos.street < box.south) box.south = pos.street;
    if (pos.street > box.north) box.north = pos.street;
  }
}

function goTo(k, pos, spot) {
  for (let i = 1; i < spot.avenue; i++) {
    step(k, pos);
  }
  k.turnLeft();
  for (let i = 1; i < spot.street; i++) {
    step(k, pos);
  }
  turnRight(k);
}

function goHome(k, pos) {
  while (!k.facingWest()) {
    k.turnLeft();
  }
  while (k.frontIsClear()) {
    step(k, pos);
  }
  k.turnLeft();
  while (k.frontIsClear()) {
    step(k, pos);
  }
  k.turnLeft();
}

function main(k) {
  let pos = { avenue: 1, street: 1 };
  let box = { west: 100, east: 0, south: 100, north: 0 };

  let more = true;
  while (more) {
    checkCorner(k, pos, box);
    while (k.frontIsClear()) {
      step(k, pos);
      checkCorner(k, pos, box);
    }
    if (k.facingEast()) {
      k.turnLeft();
      if (k.frontIsClear()) {
        step(k, pos);
        k.turnLeft();
      } else {
        more = false;
      }
    } else {
      turnRight(k);
      if (k.frontIsClear()) {
        step(k, pos);
        turnRight(k);
      } else {
        more = false;
      }
    }
  }

  goHome(k, pos);
  goTo(k, pos, { avenue: box.west, street: box.south });

  k.paintCorner("Yellow");
  for (let i = 0; i < box.east - box.west; i++) {
    step(k, pos);
    k.paintCorner("Yellow");
  }
  k.turnLeft();
  for (let i = 0; i < box.north - box.south; i++) {
    step(k, pos);
    k.paintCorner("Yellow");
  }
  k.turnLeft();
  for (let i = 0; i < box.east - box.west; i++) {
    step(k, pos);
    k.paintCorner("Yellow");
  }
  k.turnLeft();
  for (let i = 0; i < box.north - box.south; i++) {
    step(k, pos);
    k.paintCorner("Yellow");
  }
}
  return main;
}

// ──────────────────────────────────────────────────────────
// Problem 4: complex2 (Complex II)
// ──────────────────────────────────────────────────────────
function problem_4() {
// Return the name of this corner's color.
function readColor(k) {
  let candidates = ["Red", "Orange", "Yellow", "Green", "Blue", "Cyan", "Magenta", "Pink"];
  for (let i = 0; i < candidates.length; i++) {
    if (k.cornerColorIs(candidates[i])) {
      return candidates[i];
    }
  }
  return "";
}

// Pick up the whole pile on this corner and return its size.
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

function main(k) {
  let records = [];
  while (k.frontIsClear()) {
    k.move();
    records.push({ color: readColor(k), size: takePile(k) });
  }

  let biggest = 0;
  for (let record of records) {
    if (record.size > biggest) {
      biggest = record.size;
    }
  }

  turnAround(k);
  while (k.frontIsClear()) {
    k.move();
  }
  turnAround(k);

  for (let size = 0; size <= biggest; size++) {
    for (let record of records) {
      if (record.size === size) {
        k.move();
        k.paintCorner(record.color);
        for (let i = 0; i < record.size; i++) {
          k.putBeeper();
        }
      }
    }
  }
}
  return main;
}

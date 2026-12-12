// lab: lab-18
// title: Ajax
// Copied from the lab page. Keep these header lines and the ===== markers.

// ===== problem 1: simple =====
// Who owns this to-do? (10 pts) — passed in browser
function getUserId(todoId, callback) {
  const req = new XMLHttpRequest();
  req.addEventListener("load", function (e) {
    if (e.target.status >= 400) {
      callback(null);
    } else {
      const todo = JSON.parse(e.target.responseText);
      callback(todo.userId);
    }
  });
  req.open("GET", "https://jsonplaceholder.typicode.com/todos/" + todoId, true);
  req.send();
}
// ===== end problem 1 =====

// ===== problem 2: moderate =====
// Several requests, results in order (10 pts) — passed in browser
function getTitles(ids, callback) {
  if (ids.length === 0) {
    callback([]);
    return;
  }

  const titles = [];
  let done = 0;

  for (let i = 0; i < ids.length; i++) {
    const req = new XMLHttpRequest();
    req.addEventListener("load", function (e) {
      titles[i] = JSON.parse(e.target.responseText).title;
      done++;
      if (done === ids.length) {
        callback(titles);
      }
    });
    req.open("GET", "https://jsonplaceholder.typicode.com/todos/" + ids[i], true);
    req.send();
  }
}
// ===== end problem 2 =====

// ===== problem 3: complex =====
// The weather page, complete (10 pts) — passed in browser
document.getElementById("getWeatherBtn").addEventListener("click", () => {
  const req = new XMLHttpRequest();
  req.addEventListener("load", function (e) {
    if (e.target.status >= 400) {
      document.getElementById("error").textContent = `error: status = ${e.target.status}`;
      document.getElementById("curTemp").textContent = "";
      return;
    }
    const res = JSON.parse(e.target.responseText);
    const curTemp = res.hourly.temperature_2m.at(-1);
    document.getElementById("curTemp").textContent = `Current temp is ${curTemp} C`;
    document.getElementById("error").textContent = "";
  });
  req.addEventListener("error", function (e) {
    document.getElementById("error").textContent = e.type;
    document.getElementById("curTemp").textContent = "";
  });
  req.addEventListener("timeout", function (e) {
    document.getElementById("error").textContent = e.type;
    document.getElementById("curTemp").textContent = "";
  });
  const long = document.getElementById("long").value;
  const lat = document.getElementById("lat").value;
  const timeout = Number(document.getElementById("timeout").value);
  const reqUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&hourly=temperature_2m`;
  req.timeout = timeout;
  req.open("GET", reqUrl, true);
  req.send();
});
// ===== end problem 3 =====

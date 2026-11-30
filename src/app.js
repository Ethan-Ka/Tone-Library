/*

  SONGS.JSON

  "songs": [
    {
      "title": "Be Quiet and Drive (Far Away)",
      "artist": "Deftones",
      "chain": [
        { "name": "Wah", "on": false, "knobs": {} },
        { "name": "Compressor", "on": false, "knobs": {} },
        { "name": "DS-1", "on": true, "knobs": { "Tone": 11, "Level": 2, "Dist": 1 } },
        { "name": "Flamma", "on": true, "mode": "Chorus", "knobs": { "Ctrl": 3, "Speed": 11, "Depth": 12 } },
        { "name": "Levitate", "on": false, "knobs": {} },
        { "name": "Amp", "on": true, "mode": "Clean", "knobs": {} }
      ]
    }, 


    OTHER AI NOTES:

    I had a basic outline of functions given to me by AI for a starting point of the structure of this file. This is why there is the obvious AI tell of listing before functions 2 and 3.
    I had to do the implementation myself :)

    --- AI GENERATED CHEAT SHEET --
Purpose: the JavaScript concepts you need to build app.js:
load songs.json, list the songs, and show one song's pedal chain.
Examples use unrelated data (a class roster) on purpose. Writing
the Tone Library code is your job.

-------------------------------------------------------------------
1. LOADING DATA: fetch + async/await
-------------------------------------------------------------------
  async function loadRoster() {
    let res  = await fetch("roster.json");   // gives back a Response
    let data = await res.json();             // turns the body into a JS object
  }
  - "await" only works inside an "async" function.
  - fetch() does NOT throw on a 404. It only throws on network
    failure. Check res.ok to detect "file not found".
  - Opening index.html by double-clicking (file://) usually blocks
    fetch. Use a local server (e.g. VS Code Live Server).
  Docs: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch

-------------------------------------------------------------------
2. ERROR HANDLING: try / catch
-------------------------------------------------------------------
  try { riskyThing(); }
  catch (err) { console.error(err); }   // (err) is optional
  - Code in "catch" runs only if something in "try" throws.
  - "return" inside catch stops the rest of the function.
  Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch

-------------------------------------------------------------------
3. FINDING + BUILDING ELEMENTS (the DOM)
-------------------------------------------------------------------
  document.getElementById("roster")    // one element by id
  parent.querySelector("li")           // FIRST match (CSS selector)
  parent.querySelectorAll("li")        // ALL matches (loopable list)
  let li = document.createElement("li"); // exists only in memory...
  ul.append(li);                         // ...until you attach it
  - appendChild(node) = one node only. append(...) = nodes or text.
  Docs: https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction

-------------------------------------------------------------------
4. textContent vs innerHTML
-------------------------------------------------------------------
  el.textContent = "<b>Hi</b>";   // shows the literal characters <b>Hi</b>
  el.innerHTML   = "<b>Hi</b>";   // shows bold "Hi" (parsed as HTML)
  el.innerHTML   = "";            // common way to clear children
  - innerHTML + data you don't control = security risk (XSS).
  Docs: https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML

-------------------------------------------------------------------
5. CSS CLASSES FROM JS
-------------------------------------------------------------------
  el.className = "card";           // REPLACES every class
  el.classList.add("active");      // adds one, keeps the others
  el.classList.remove("active");
  el.classList.toggle("active");   // add if missing, remove if present
  Docs: https://developer.mozilla.org/en-US/docs/Web/API/Element/classList

-------------------------------------------------------------------
6. EVENTS
-------------------------------------------------------------------
  button.addEventListener("click", (e) => {
    e.preventDefault();   // stop the browser's default action
  });
  document.addEventListener("DOMContentLoaded", setup);
  - Pass the function NAME (setup), not a call (setup()).
  - <script defer> already waits for the HTML to be parsed.
  Docs: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener

-------------------------------------------------------------------
7. LOOPS OVER ARRAYS AND OBJECTS
-------------------------------------------------------------------
  let names = ["Ana", "Ben"];
  for (let n of names) { ... }               // array VALUES

  let grades = { Ana: 92, Ben: 85 };
  Object.entries(grades)  // [["Ana", 92], ["Ben", 85]]
  for (let [name, score] of Object.entries(grades)) { ... }
  - [name, score] is "destructuring": it unpacks each pair.
  - Object.entries({}) is [], so the loop runs zero times.
  Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries

-------------------------------------------------------------------
8. TRUTHY / FALSY (for if-checks)
-------------------------------------------------------------------
  Falsy: false, 0, "", null, undefined, NaN. Everything else is truthy.
  if (student.nickname) { ... }   // runs only if the property exists and isn't ""
  - A missing property is undefined, which is falsy.
  Docs: https://developer.mozilla.org/en-US/docs/Glossary/Falsy

-------------------------------------------------------------------
9. SVG BASICS
-------------------------------------------------------------------
  <svg width="100" height="100">
    <circle cx="50" cy="50" r="40" />                 // center, radius
    <line x1="50" y1="50" x2="50" y2="10"
          transform="rotate(45 50 50)" />            // degrees, pivot x y
  </svg>
  Docs: https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial

-------------------------------------------------------------------
DEBUGGING HABITS
-------------------------------------------------------------------
  - console.log(thing) right before the line that breaks.
  - DevTools (Cmd+Opt+I): Console = errors, Network = did fetch work?,
    Elements = what did my JS actually build?
  - "Cannot read properties of undefined" = something to the LEFT
    of the dot is undefined. Find out why.


    */




let list = document.getElementById("song-list");
let title = document.getElementById("song-title");
let artist = document.getElementById("song-artist");
let chain = document.getElementById("chain");
let divisions = document.getElementById("divisions");

// the do everything function
// load json data and build the song list (by calling the showSong function) 
// add click listeners to each song for switching songs

async function start() {
  let data;
  try {
    let response = await fetch("songs.json");
    data = await response.json();
  }
  catch {
    title.textContent = "Could not load songs.json.";
    return;
  }

  for (let song of data.songs) {
    let link = document.createElement("a");
    link.href = "#";
    link.textContent = song.title;
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showSong(song, link);
    });
    let item = document.createElement("li");
    item.appendChild(link);
    list.appendChild(item);
  }
  showSong(data.songs[0], list.querySelector("a"));
}

// 2. Show one song

// add the song's title and artist (from songs.json) to the list element using very cool for each's 

function showSong(song, link) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  markSelected(list.querySelectorAll("a"), link);

  divisions.innerHTML = "";

  if (song.chain) {
    showChain(song.chain);

  } 
  // checks if divisions exists and has content
  else if (song.divisions && Object.keys(song.divisions).length > 0) {
    for (let name of Object.keys(song.divisions)) {
      // the button is declared to let so that we can access the button in the click handler
      let button = document.createElement("button"); // button with javascript handler so we don't have to go through a links
      button.textContent = name;
      button.addEventListener("click", (e) => {
        markSelected(divisions.querySelectorAll("button"), button);
        showChain(song.divisions[name]);
      });
      divisions.appendChild(button);
    }
    divisions.querySelector("button").click(); // automatically click the first button to show the first division
  } else {
    chain.innerHTML = "";
    let item = document.createElement("li");
    item.textContent = "No settings saved for this song.";
    chain.append(item);
  }

}

function showChain(pedals) {
  chain.innerHTML = "";
  for (let pedal of pedals) {
    chain.append(makePedal(pedal));
  }
}




function markSelected(group, active) {
  for (let el of group) {
    el.classList.remove("selected");
  }
  active.classList.add("selected");
}

// 3. Make one pedal box

// add a DIV with the pedal name, state, etc etc from songs.json
// draw the knobs with the makeKnob function below
// SVGs and stuff


function makePedal(pedal) {
  let box = document.createElement("li");
  box.classList.add("pedal");

  if (!(pedal.on)) {
    box.classList.add("off");
  }
  // pedal name
  let heading = document.createElement("h2");
  heading.textContent = pedal.name;
  box.append(heading);

  // pedal on / off
  let state = document.createElement("p");
  state.className = "state";
  if (pedal.on) {
    state.textContent = "On";
  } else {
    state.textContent = "Off";
  }
  box.append(state);

  // if there is a pedal mode, add the field for it
  if (pedal.mode) {
    state.className = "mode";
    state.textContent = state.textContent + " | " + pedal.mode;
  }

  if (pedal.pickup) {
    let pickup = document.createElement("p");
    pickup.className = "pickup";
    pickup.textContent = "Pickup: " + pedal.pickup;
    box.append(pickup); 
  }
  // create a row for the knobs
  let row = document.createElement("div");
  row.className = "knobs";
  for (let [label, number] of Object.entries(pedal.knobs || {})) {
    row.append(makeKnob(label, number));
  }
  box.append(row);

  return box;
}


// thank you w3schools
function makeKnob(label, number) {
  let figure = document.createElement("figure");
  figure.className = "knob";
  figure.innerHTML =
    '<svg width="48" height="48">' +
      '<circle cx="24" cy="24" r="20" />' +
      '<line x1="24" y1="24" x2="24" y2="6" transform="rotate(' + number * 30 + ' 24 24)" />' + // multiply the knob number by 30 to get degress because clock turning goes from 0- 12 and 12 * 30 is 360 YAY
    '</svg>' +
    '<figcaption>' + label + ' ' + number + '</figcaption>';

  return figure;
}


// run on page load
document.addEventListener("DOMContentLoaded", start);

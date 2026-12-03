/* =========================================================
   Oumer Tech Community - Phase 2 Progress Tracker
   Your name: Markos Abebe   Group: Dev A3
   ---------------------------------------------------------
   RULES: only Phase 2 JavaScript. Use let/const (no var),
   === and !== (not == and !=), addEventListener (no inline
   onclick), no libraries.
   Work through the milestones in order. Test each one with
   console.log before moving on.
   Each TODO says which class note to open, e.g. (note 03, 3.6).
   ========================================================= */
communityAverage

/* =========================================================
   MILESTONE 1 - Logic in the console (Days 1-2)
   Notes: 02 operators, 03 functions & conditionals, 04 pseudocode, 05 loops
   ========================================================= */

// Step 1: write your PSEUDOCODE for calculateAverage here, as comments,
// BEFORE you write any code (note 04, step 4).
//
// function calculateAverage
//   creat a variable to store total
//  for each score in the array
//    add the score to total
//  return total divided by the number of scores


// Returns the average of an array of 4 scores.
// Use a for loop and += to add the scores (note 05, 5.1 / note 02, 2.3).
// Do not use reduce.

function calculateAverage(scores) {
  let total = 0;
  for (let i = 0; i < scores.length; i += 1) {
    total += scores[i];
  }
  return total / scores.length;
}
// console.log(calculateAverage([80, 90, 70, 60])); // 75

// Returns the level text for an average.
// 90+ "Excellent", 75+ "Very good", 60+ "Good", 50+ "Fair", below 50 "Needs support"
// Use switch (true) (note 03, 3.10).

function getLevel(average) {
  switch (true) {
    case average >= 90:
      return "Excellent";
    case average >= 75:
      return "Very good";
    case average >= 60:
      return "Good";
    case average >= 50:
      return "Fair";
    default:
      return "Needs support";
  }
}

// Returns "On track" if average >= 50, otherwise "Needs support".
// Write it as an ARROW FUNCTION that uses the TERNARY operator
// (note 03, 3.6 and 3.9). Replace the line below.
const getStatus = (average) => average >= 50 ? "On track" : "Needs support";

// Quick tests - uncomment, check the console, then comment again.
// console.log(calculateAverage([80, 90, 70, 60])); // 75
// console.log(getLevel(82));                       // "Very good"
// console.log(getStatus(49.9));                    // "Needs support"

// Type coercion check (note 02, 2.4 and 2.6).
// Write the result AND explain WHY in a comment:
// "80" + 5    -> ?
console.log("80" + 5);
// the result is "805" because the + operator concatenates the string "80" with the number 5, converting 5 to a string in the process.
// "80" - 5    -> ?
console.log("80" - 5);
// the result is 75 because the - operator converts the string "80" to a number and then subtracts 5.
// "80" == 80  -> ?
console.log("80" == 80);
// the result is true because == performs type coercion, converting the string "80" to a number before comparing.
// "80" === 80 -> ?
console.log("80" === 80);
// the result is false because === does not perform type coercion, so the string "80" is not equal to the number 80.
// So which one should you use in this project, == or ===? Why?
// i should use === in this project because it provides stricter equality checking without type coercion, which helps prevent unexpected behavior.

/* =========================================================
   MILESTONE 2 - Strings and the Member object (Day 3)
   Note: 06 object-oriented programming
   ========================================================= */

// Step 1: OBJECT LITERAL first (note 06, 6.2).
// Create ONE member as an object literal with keys name, group, scores.
// Then log member.name (dot notation) and member["group"] (bracket notation).
const member = {
  name: "Abebe Kebede",
  group: "Dev A1",
  scores: [80, 90, 70, 60]
};
console.log(member.name);
console.log(member["group"]);


// Step 2: imagine typing 50 members as object literals. That is why we use
// a CONSTRUCTOR FUNCTION: one blueprint, many objects (note 06, 6.3).
// new Member("Abebe Kebede", "Dev A2", [80, 90, 70, 60])
// Store name, group and scores with "this".
// Add methods average(), level() and status() that use the
// Milestone 1 functions with this.scores.
function Member(name, group, scores) {
  this.name = name;
  this.group = group;
  this.scores = scores;
  this.average = function () {
    return calculateAverage(this.scores);
  };
  this.level = function () {
    return getLevel(this.average());
  };
  this.status = function () {
    return getStatus(this.average());
  };
}

// Formats a name: "  abebe   KEBEDE " -> "Abebe Kebede"
// Use string methods trim, split, toUpperCase, toLowerCase, slice
// (note 06, 6.4) and a loop over the words.
// Tip: split(" ") on "abebe   KEBEDE" gives empty strings "" for the extra
// spaces. Skip them with an if.
function formatName(text) {
  const words = text.trim().split(" ");
  let formattedName = "";

  for (let i = 0; i < words.length; i++) {
    if (words[i] !== "") {
      const word = words[i].toLowerCase();
      const capitalizedWord = word.slice(0, 1).toUpperCase() + word.slice(1);
      formattedName += (formattedName === "" ? "" : " ") + capitalizedWord;
    }
  }

  return formattedName;
}
console.log(formatName("  abebe   KEBEDE ")); // "Abebe Kebede"

// One array holds every member. It is the single source of truth:
// add to it, delete from it, then re-render the page from it.
const members = [];

members.push(
  new Member("Abebe Kebede", "Dev A1", [80, 90, 70, 60]),
  new Member("Mekdes Alemu", "Dev A2", [75, 85, 80, 90]),
  new Member("Dawit Tesfaye", "Dev A3", [60, 70, 65, 75])
);
console.log(members);


/* =========================================================
   MILESTONE 3 - Show it on the page (Days 4-5)
   Notes: 08 DOM manipulation, 06 Math object
   ========================================================= */

const membersBody = document.getElementById("membersBody");
const totalMembers = document.getElementById("totalMembers");
const communityAverage = document.getElementById("communityAverage");
const onTrackRate = document.getElementById("onTrackRate");
const topMember = document.getElementById("topMember");
const emptyMessage = document.getElementById("emptyMessage");
const memberForm = document.getElementById("memberForm");
const formError = document.getElementById("formError");
const nameInput = document.getElementById("nameInput");
const groupInput = document.getElementById("groupInput");


// Returns the CSS class for a group tag: "group-a1", "group-a2" or "group-a3".
// Use a CLASSIC switch with case and break (note 03, 3.10):
//   switch (group) { case "Dev A1": ... break; ... default: ... }
function getGroupClass(group) {
  let groupClass = "";

  switch (group) {
    case "Dev A1":
      groupClass = "group-a1";
      break;
    case "Dev A2":
      groupClass = "group-a2";
      break;
    case "Dev A3":
      groupClass = "group-a3";
      break;
    default:
      groupClass = "";
      break;
  }

  return groupClass;
}

// Clears the tbody and builds one <tr> per member.
// Use createElement + textContent + appendChild (note 08, 8.10),
// not one big innerHTML string.
// Row cells: name | group tag | 4 scores | average | level | status badge | Delete button
//   - group cell:  <span class="group-tag group-a1">Dev A1</span>  (use getGroupClass)
//   - score and average cells: add class "num"
//   - status cell: <span class="badge on-track"> or <span class="badge needs-support">
//     add the classes with classList.add (note 08, 8.11)
//   - delete cell: <button class="delete-btn">Delete</button>
//     and give it an aria-label like "Delete Abebe Kebede" with setAttribute
//     (note 08, 8.11). Screen readers use this label.
// Round to 1 decimal: Math.round(avg * 10) / 10  (note 06, 6.6)
// (75 shows as "75". If you want "75.0" you may use avg.toFixed(1); optional.)
// Hide #emptyMessage when there are members, show it when there are none
// (style.display, note 08, 8.12).
function renderTable() {
  membersBody.textContent = "";

  for (let i = 0; i < members.length; i += 1) {
    const currentMember = members[i];
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = currentMember.name;
    row.appendChild(nameCell);

    const groupCell = document.createElement("td");
    const groupTag = document.createElement("span");
    groupTag.classList.add("group-tag");
    const groupClass = getGroupClass(currentMember.group);
    if (groupClass !== "") {
      groupTag.classList.add(groupClass);
    }
    groupTag.textContent = currentMember.group;
    groupCell.appendChild(groupTag);
    row.appendChild(groupCell);

    for (let j = 0; j < currentMember.scores.length; j += 1) {
      const scoreCell = document.createElement("td");
      scoreCell.classList.add("num");
      scoreCell.textContent = currentMember.scores[j];
      row.appendChild(scoreCell);
    }

    const average = Math.round(currentMember.average() * 10) / 10;
    const averageCell = document.createElement("td");
    averageCell.classList.add("num");
    averageCell.textContent = average;
    row.appendChild(averageCell);

    const levelCell = document.createElement("td");
    levelCell.textContent = currentMember.level();
    row.appendChild(levelCell);

    const statusCell = document.createElement("td");
    const statusBadge = document.createElement("span");
    statusBadge.classList.add("badge");
    statusBadge.classList.add(currentMember.status() === "On track" ? "on-track" : "needs-support");
    statusBadge.textContent = currentMember.status();
    statusCell.appendChild(statusBadge);
    row.appendChild(statusCell);

    const deleteCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-btn");
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${currentMember.name}`);
    deleteCell.appendChild(deleteButton);
    row.appendChild(deleteCell);

    membersBody.appendChild(row);
  }

  emptyMessage.style.display = members.length === 0 ? "block" : "none";
}

// Fills the 4 values in the header:
//   total members
//   community average (1 decimal)
//   % on track (whole number + "%")
//   top member: "Name (Dev A1)". Start with let best = 0 and in your loop do
//   best = Math.max(best, member.average())  (note 06, 6.6).
//   Then find which member has that average.
// When there are 0 members show 0, 0, 0% and "-" (do not divide by zero).
function renderSummary() {
  if (members.length === 0) {
    totalMembers.textContent = 0;
    communityAverage.textContent = 0;
    onTrackRate.textContent = "0%";
    topMember.textContent = "-";
    return;
  }

  let totalAverage = 0;
  let onTrackCount = 0;
  let best = 0;

  for (let i = 0; i < members.length; i += 1) {
    const currentAverage = members[i].average();
    totalAverage += currentAverage;
    if (members[i].status() === "On track") {
      onTrackCount += 1;
    }
    best = Math.max(best, currentAverage);
  }

  let bestMember = members[0];
  for (let i = 0; i < members.length; i += 1) {
    if (members[i].average() === best) {
      bestMember = members[i];
      break;
    }
  }

  totalMembers.textContent = members.length;
  communityAverage.textContent = Math.round((totalAverage / members.length) * 10) / 10;
  onTrackRate.textContent = `${Math.round((onTrackCount / members.length) * 100)}%`;
  topMember.textContent = `${bestMember.name} (${bestMember.group})`;
}

// Calls renderTable() and renderSummary() together.
function render() {
  renderTable();
  renderSummary();
}


/* =========================================================
   MILESTONE 4 - Events (Day 6)
   Notes: 09 JavaScript events, 08 querySelectorAll, 05 break / while
   ========================================================= */

const scoreInputs = document.querySelectorAll(".score");


// Reads the 4 score inputs and returns an array of 4 numbers.
// Loop over the NodeList with forEach (note 06, 6.5) and push Number(input.value).
// Remember: input.value is ALWAYS a string (note 02, 2.6).
function readScores() {
  const scores = [];
  scoreInputs.forEach(function (input) {
    scores.push(Number(input.value));
  });
  return scores;
}

// Returns an error message (string) if the form data is wrong,
// or an empty string "" if everything is valid.
// Rules: name not empty, a group chosen, each score a number from 0 to 100.
// Check the scores with a for loop and use BREAK to stop at the first
// invalid score (note 05, 5.1). Tip: isNaN(score) is true for "abc".
// Bonus thinking: why does an empty box become 0 after Number("")?
// How will you catch an empty score? (note 02, 2.4)
function validate(name, group, scores) {
  if (name === "") {
    return "Please enter a name";
  }
  if (group === "") {
    return "Please choose a group";
  }

  let error = "";
  for (let i = 0; i < scores.length; i += 1) {
    if (scoreInputs[i].value.trim() === "" || isNaN(scores[i]) || scores[i] < 0 || scores[i] > 100) {
      error = "Scores must be numbers from 0 to 100";
      break;
    }
  }
  return error;
}

memberForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = formatName(nameInput.value);
  const group = groupInput.value;
  const scores = readScores();
  const error = validate(name, group, scores);
  if (error !== "") {
    formError.textContent = error;
    return;
  }

  members.push(new Member(name, group, scores));
  render();
  formError.textContent = "";
  memberForm.reset();
});


memberForm.addEventListener("input", function () {
  formError.textContent = "";
});

scoreInputs.forEach(function (input) {
  input.addEventListener("blur", function () {
    const value = input.value.trim();
    const score = Number(value);
    if (value === "" || isNaN(score) || score < 0 || score > 100) {
      formError.textContent = "Scores must be from 0 to 100";
    }
  });
});

membersBody.addEventListener("click", function (event) {
  if (!event.target.classList.contains("delete-btn")) {
    return;
  }

  const row = event.target.closest("tr");
  let position = 0;
  while (position < membersBody.children.length && membersBody.children[position] !== row) {
    position += 1;
  }
  if (position < members.length) {
    members.splice(position, 1);
    render();
  }
});

// Draw the page once at start.
render();




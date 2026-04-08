let entries = JSON.parse(localStorage.getItem("entries")) || [];

/* DISPLAY ALL */
function displayEntries() {
  const container = document.getElementById("entries");
  container.innerHTML = "";

  entries.forEach((entry, index) => {
    const div = document.createElement("div");
    div.className = "entry";

    div.innerHTML = `
      <h3>Day ${index + 1} — ${entry.date}</h3>

      <p><strong>Challenges:</strong> ${entry.challenge}</p>
      <p><strong>Overcame:</strong> ${entry.overcome}</p>
      <p><strong>Learned about love:</strong> ${entry.love}</p>
      <p><strong>Moment:</strong> ${entry.moment}</p>

      <div class="soft-note">
        ${entry.wish}
      </div>
    `;

    container.appendChild(div);
  });
}

/* ADD ENTRY */
function addEntry() {
  const entry = {
    date: document.getElementById("date").value,
    challenge: document.getElementById("challenge").value,
    overcome: document.getElementById("overcome").value,
    love: document.getElementById("love").value,
    moment: document.getElementById("moment").value,
    wish: document.getElementById("wish").value
  };

  entries.push(entry);

  localStorage.setItem("entries", JSON.stringify(entries));

  displayEntries();

  document.querySelectorAll("textarea").forEach(t => t.value = "");
}

/* RANDOM DAY */
function showRandom() {
  if (entries.length === 0) {
    alert("No entries yet 💜");
    return;
  }

  const random = entries[Math.floor(Math.random() * entries.length)];

  alert(
    `📅 ${random.date}\n\n` +
    `💭 ${random.challenge}\n\n` +
    `💌 ${random.wish}`
  );
}

/* INITIAL LOAD */
displayEntries();
function checkPassword() {
  const correctPassword = "ilovemyself"; // CHANGE THIS

  const input = document.getElementById("password").value;

  if (input === correctPassword) {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("main-content").style.display = "block";
  } else {
    alert("not quite 💜");
  }
}
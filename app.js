
const STORAGE_KEY = "astrocade_tracker_v1";

const DEFAULT_CREATORS = [
  { name: "David Feng", username: "fengsandclaws", url: "https://www.astrocade.com/profile/fengsandclaws" },
  { name: "NK", username: "nkstacks", url: "https://www.astrocade.com/profile/nkstacks" },
  { name: "Calvin Wood", username: "calvini", url: "https://www.astrocade.com/profile/calvini" },
  { name: "Jason", username: "jasoncreates.mp4", url: "https://www.astrocade.com/profile/jasoncreates.mp4" },
  { name: "Spencer", username: "Spencer_fencer", url: "https://www.astrocade.com/profile/Spencer_fencer" },
  { name: "Nujai Lee", username: "nujai", url: "https://www.astrocade.com/profile/nujai" },
  { name: "Sai", username: "Sykeen", url: "https://www.astrocade.com/profile/Sykeen" },
  { name: "Blackwidowinc", username: "blackwidowink", url: "https://www.astrocade.com/profile/blackwidowink" },
  { name: "Allison", username: "burntyam", url: "https://www.astrocade.com/profile/burntyam" },
  { name: "Verlisify", username: "Verlisify", url: "https://www.astrocade.com/profile/Verlisify" },
  { name: "Melinda Yan", username: "", url: "" },
  { name: "Naomi Hoang", username: "hapbird", url: "https://www.astrocade.com/profile/hapbird" },
  { name: "Molly McPhaul", username: "mollsthebuilder", url: "https://www.astrocade.com/profile/mollsthebuilder" },
  { name: "Kaleb Denning", username: "kalebdenning", url: "https://www.astrocade.com/profile/kalebdenning" },
  { name: "Haley", username: "haleylam", url: "https://www.astrocade.com/profile/haleylam" },
  { name: "Zuriel", username: "Zuriel", url: "https://www.astrocade.com/profile/Zuriel" },
  { name: "Gene", username: "ayanok0ji", url: "https://www.astrocade.com/profile/ayanok0ji" },
  { name: "Jusklife", username: "jusklife", url: "https://www.astrocade.com/profile/jusklife" },
  { name: "Jerome", username: "", url: "" },
  { name: "Dom", username: "dominicgoo", url: "https://www.astrocade.com/profile/dominicgoo" },
  { name: "Tiffany", username: "tiffminzee", url: "https://www.astrocade.com/profile/tiffminzee" },
  { name: "Elliot Baek", username: "ebk.qoo", url: "https://www.astrocade.com/profile/ebk.qoo" },
  { name: "Leonidas Chang", username: "leonidaschang", url: "https://www.astrocade.com/profile/leonidaschang" },
  { name: "VibeCreAI", username: "VibeCreAI", url: "https://www.astrocade.com/profile/VibeCreAI" },
  { name: "Lina Giang", username: "linakkiu", url: "https://www.astrocade.com/profile/linakkiu" }
];

let creators = [];
let activities = [];

const $ = (id) => document.getElementById(id);

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (saved && Array.isArray(saved.creators) && Array.isArray(saved.activities)) {
      creators = DEFAULT_CREATORS.map((defaultCreator) => {
        const previous = saved.creators.find(
          (item) => item.name === defaultCreator.name
        );

        return {
          ...defaultCreator,
          plays: Number(previous?.plays) || 0,
          views: Number(previous?.views) || 0
        };
      });

      activities = saved.activities;
      return;
    }
  } catch (error) {
    console.warn("Could not load saved tracker data:", error);
  }

  creators = DEFAULT_CREATORS.map((creator) => ({
    ...creator,
    plays: 0,
    views: 0
  }));

  activities = [];
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    creators,
    activities
  }));
}

function formatNumber(number) {
  return Number(number || 0).toLocaleString("en-US");
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getSocialLinks(creator) {
  const searchName = encodeURIComponent(creator.name);
  const username = encodeURIComponent(creator.username || creator.name);

  return [
    {
      label: "TikTok",
      url: `https://www.tiktok.com/search?q=${searchName}`
    },
    {
      label: "Instagram",
      url: `https://www.google.com/search?q=site%3Ainstagram.com+${searchName}`
    },
    {
      label: "YouTube",
      url: `https://www.youtube.com/results?search_query=${searchName}`
    },
    {
      label: "X",
      url: `https://x.com/search?q=${searchName}`
    }
  ].map((item) => `
    <a href="${item.url}" target="_blank" rel="noopener noreferrer">
      ${item.label} ↗
    </a>
  `).join("");
}

function renderCreators() {
  const grid = $("creator-grid");
  const search = $("creator-search").value.trim().toLowerCase();
  const sort = $("sort-select").value;

  let filtered = creators.filter((creator) => {
    return creator.name.toLowerCase().includes(search) ||
      creator.username.toLowerCase().includes(search);
  });

  filtered.sort((a, b) => {
    if (sort === "plays") return b.plays - a.plays;
    if (sort === "views") return b.views - a.views;
    if (sort === "total") {
      return (b.plays + b.views) - (a.plays + a.views);
    }

    return a.name.localeCompare(b.name);
  });

  $("visible-count").textContent =
    `${filtered.length} CREATOR${filtered.length === 1 ? "" : "S"}`;

  $("empty-state").hidden = filtered.length !== 0;

  grid.innerHTML = filtered.map((creator) => {
    const profile = creator.url
      ? `<a class="profile-link" href="${creator.url}" target="_blank" rel="noopener noreferrer">Astrocade ↗</a>`
      : `<span class="profile-link">No profile link</span>`;

    return `
      <article class="creator-card">
        <div class="creator-top">
          <div class="creator-avatar">${escapeHTML(getInitials(creator.name))}</div>

          <div class="creator-info">
            <h3>${escapeHTML(creator.name)}</h3>
            <p>${creator.username ? `@${escapeHTML(creator.username)}` : "Username unavailable"}</p>
          </div>

          ${profile}
        </div>

        <div class="creator-numbers">
          <div>
            <strong>${formatNumber(creator.plays)}</strong>
            <span>Plays</span>
          </div>

          <div>
            <strong>${formatNumber(creator.views)}</strong>
            <span>Views</span>
          </div>
        </div>

        <div class="social-links">
          ${getSocialLinks(creator)}
        </div>
      </article>
    `;
  }).join("");
}

function renderLeaderboard() {
  const body = $("leaderboard-body");

  const ranked = [...creators].sort((a, b) => {
    return (b.plays + b.views) - (a.plays + a.views);
  });

  body.innerHTML = ranked.map((creator, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${escapeHTML(creator.name)}</td>
      <td>${formatNumber(creator.plays)}</td>
      <td>${formatNumber(creator.views)}</td>
      <td>${formatNumber(creator.plays + creator.views)}</td>
    </tr>
  `).join("");
}

function renderActivity() {
  const list = $("activity-list");

  if (activities.length === 0) {
    list.innerHTML = `<p class="empty-cell">Your activity log is empty.</p>`;
    return;
  }

  list.innerHTML = activities.map((activity) => {
    const date = new Date(activity.date);
    const dateText = Number.isNaN(date.getTime())
      ? "Unknown date"
      : date.toLocaleString();

    return `
      <article class="activity-item">
        <div>
          <strong>${escapeHTML(activity.creator)}</strong>
          <p>
            ${escapeHTML(activity.metric)} · ${dateText}
            ${activity.note ? ` · ${escapeHTML(activity.note)}` : ""}
          </p>
        </div>

        <div class="activity-right">
          <span class="activity-value">
            +${formatNumber(activity.amount)}
          </span>

          <button
            class="delete-entry"
            type="button"
            data-delete="${escapeHTML(activity.id)}"
            aria-label="Delete activity entry">
            ×
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function renderStats() {
  const totalPlays = creators.reduce((sum, creator) => sum + creator.plays, 0);
  const totalViews = creators.reduce((sum, creator) => sum + creator.views, 0);

  $("creator-count").textContent = creators.length;
  $("total-plays").textContent = formatNumber(totalPlays);
  $("total-views").textContent = formatNumber(totalViews);
  $("activity-count").textContent = formatNumber(activities.length);
}

function renderCreatorOptions() {
  $("entry-creator").innerHTML = creators.map((creator) => `
    <option value="${escapeHTML(creator.name)}">
      ${escapeHTML(creator.name)}
    </option>
  `).join("");
}

function renderAll() {
  renderCreators();
  renderLeaderboard();
  renderActivity();
  renderStats();
}

$("creator-search").addEventListener("input", renderCreators);
$("sort-select").addEventListener("change", renderCreators);

$("activity-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const creatorName = $("entry-creator").value;
  const metric = $("entry-metric").value;
  const amount = Number($("entry-amount").value);
  const note = $("entry-note").value.trim();

  if (!Number.isSafeInteger(amount) || amount <= 0) {
    alert("Please enter a valid positive whole number.");
    return;
  }

  const creator = creators.find((item) => item.name === creatorName);

  if (!creator || !["plays", "views"].includes(metric)) {
    alert("Please select a valid creator and metric.");
    return;
  }

  if (!Number.isSafeInteger(creator[metric] + amount)) {
    alert("That amount is too large.");
    return;
  }

  creator[metric] += amount;

  activities.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    creator: creatorName,
    metric,
    amount,
    note,
    date: new Date().toISOString()
  });

  saveData();
  renderAll();

  $("entry-amount").value = "";
  $("entry-note").value = "";
});

$("activity-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete]");

  if (!button) return;

  const id = button.dataset.delete;
  const index = activities.findIndex((item) => item.id === id);

  if (index === -1) return;

  const activity = activities[index];
  const creator = creators.find((item) => item.name === activity.creator);

  if (creator) {
    creator[activity.metric] = Math.max(
      0,
      creator[activity.metric] - activity.amount
    );
  }

  activities.splice(index, 1);

  saveData();
  renderAll();
});

$("export-button").addEventListener("click", () => {
  const backup = {
    version: 1,
    exportedAt: new Date().toISOString(),
    creators,
    activities
  };

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "astrocade-tracker-backup.json";
  link.click();

  URL.revokeObjectURL(url);
});

$("import-file").addEventListener("change", async (event) => {
  const file = event.target.files[0];

  if (!file) return;

  try {
    const imported = JSON.parse(await file.text());

    if (
      !imported ||
      !Array.isArray(imported.creators) ||
      !Array.isArray(imported.activities)
    ) {
      throw new Error("Invalid backup format.");
    }

    const importedCreators = DEFAULT_CREATORS.map((defaultCreator) => {
      const match = imported.creators.find(
        (item) => item.name === defaultCreator.name
      );

      return {
        ...defaultCreator,
        plays: Math.max(0, Number(match?.plays) || 0),
        views: Math.max(0, Number(match?.views) || 0)
      };
    });

    const validMetrics = ["plays", "views"];

    const importedActivities = imported.activities
      .filter((item) =>
        item &&
        typeof item.creator === "string" &&
        DEFAULT_CREATORS.some((creator) => creator.name === item.creator) &&
        validMetrics.includes(item.metric) &&
        Number.isSafeInteger(item.amount) &&
        item.amount > 0
      )
      .map((item) => ({
        id: String(item.id || `${Date.now()}-${Math.random()}`),
        creator: item.creator,
        metric: item.metric,
        amount: item.amount,
        note: String(item.note || "").slice(0, 160),
        date: item.date || new Date().toISOString()
      }));

    creators = importedCreators;
    activities = importedActivities;

    saveData();
    renderAll();

    alert("Backup imported successfully.");
  } catch (error) {
    alert("Could not import this backup. Please select a valid tracker JSON file.");
    console.error(error);
  }

  event.target.value = "";
});

// Start the tracker.
loadData();
renderCreatorOptions();
renderAll();

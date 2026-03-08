// Format number with commas
function formatNumber(num) {
  if (num === null || num === undefined) return "N/A";
  return Number(num).toLocaleString();
}

// Format TPS (keep decimals)
function formatTps(num) {
  if (num === null || num === undefined) return "N/A";
  return Number(num).toFixed(2);
}

// Format timestamp to "HH:MM UTC"
function formatTimestamp(isoString) {
  if (!isoString) return null;
  const date = new Date(isoString);
  const hours = date.getUTCHours().toString().padStart(2, "0");
  const minutes = date.getUTCMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes} UTC`;
}

// Map source names to DOM elements
const SOURCE_MAP = {
  "Orange Metrics": {
    imgTestId: "img-orange-metrics",
    metaTestId: "meta-orange-metrics",
    linkTestId: "link-orange-metrics",
  },
  "Orange Play": {
    imgTestId: "img-orange-play",
    metaTestId: "meta-orange-play",
    linkTestId: "link-orange-play",
  },
  "Vibe Coding List": {
    imgTestId: "img-vibe-coding",
    metaTestId: "meta-vibe-coding",
    linkTestId: "link-vibe-coding",
  },
  "Orange Mainnet": {
    imgTestId: "img-orange-mainnet",
    metaTestId: "meta-orange-mainnet",
    linkTestId: "link-orange-mainnet",
  },
  "Orange Decoder": {
    imgTestId: "img-orange-decoder",
    metaTestId: "meta-orange-decoder",
    linkTestId: "link-orange-decoder",
  },
};

// Update screenshot images from snapshot data
function updateScreenshots(screenshots) {
  if (!screenshots || !Array.isArray(screenshots)) return;

  screenshots.forEach((screenshot) => {
    const mapping = SOURCE_MAP[screenshot.source];
    if (!mapping) return;

    // Use storage endpoint for persistent images with cache-busting
    const cacheBust = screenshot.capturedAt
      ? `?t=${new Date(screenshot.capturedAt).getTime()}`
      : `?t=${Date.now()}`;
    const storagePath = `/storage/${screenshot.filename}${cacheBust}`;

    // Update image source - use storage endpoint for persistent images
    const img = document.querySelector(`[data-testid="${mapping.imgTestId}"]`);
    if (img && screenshot.filename) {
      img.src = storagePath;
      // Fallback to local file if storage fails
      img.onerror = function () {
        this.src = screenshot.filename + cacheBust;
        this.onerror = null;
      };
    }

    // Update link to open image in new tab (for full-size viewing)
    const link = document.querySelector(
      `[data-testid="${mapping.linkTestId}"]`,
    );
    if (link && screenshot.filename) {
      link.href = storagePath;
    }

    // Show capture timestamp
    const meta = document.querySelector(
      `[data-testid="${mapping.metaTestId}"]`,
    );
    if (meta && screenshot.capturedAt) {
      const time = formatTimestamp(screenshot.capturedAt);
      meta.innerText = `Captured at ${time}`;
    }
  });
}

// Load snapshot data from JSON file (try storage first, fallback to local)
async function loadSnapshot() {
  try {
    // Add cache-busting to always get fresh data
    const cacheBust = `?t=${Date.now()}`;
    let response = await fetch("/storage/snapshot.json" + cacheBust);

    // Fallback to local file if storage fails
    if (!response.ok) {
      response = await fetch("/snapshot.json" + cacheBust);
    }

    const data = await response.json();

    // Store timestamp for "last updated" display
    lastUpdateTimestamp = data.timestamp;
    updateCountdown(); // Update the display immediately

    // Display timestamp
    const timestampEl = document.getElementById("snapshot-timestamp");
    const formattedTime = formatTimestamp(data.timestamp);
    if (formattedTime) {
      timestampEl.innerText = `Snapshot taken at ${formattedTime}`;
    } else {
      timestampEl.style.display = "none";
    }

    // Update screenshots from metadata
    updateScreenshots(data.screenshots);
  } catch (error) {
    console.error("Error loading snapshot:", error);
  }
}

// Pool of bullish phrases for Orange Pulse section
const PULSE_PHRASES = [
  // Network activity
  "Network activity showing strong momentum",
  "Transaction volume continues to climb",
  "Active addresses trending upward",
  "Mainnet performance remains solid",
  // VibeCodingList
  "VibeCodingList community growing steadily",
  "New projects joining the ecosystem",
  "Developer engagement on the rise",
  // Games & apps
  "Orange Play tournaments gaining traction",
  "Gaming activity shows healthy growth",
  // Partners & ecosystem
  "Partner integrations expanding",
  "Ecosystem development accelerating",
  "Builder momentum continues strong",
  // General positive
  "Positive signals across all metrics",
  "Community sentiment remains bullish",
  "Infrastructure scaling smoothly",
];

// Select random phrases for the pulse summary
function loadPulseSummary() {
  const shuffled = [...PULSE_PHRASES].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 3);

  const ul = document.getElementById("pulse-summary");
  ul.innerHTML = selected.map((phrase) => `<li>${phrase}</li>`).join("");
}

// Store the last update timestamp (will be set when snapshot loads)
let lastUpdateTimestamp = null;

// Calculate time since last update
function getTimeSinceLastUpdate() {
  if (!lastUpdateTimestamp) return 0;
  return Date.now() - new Date(lastUpdateTimestamp).getTime();
}

// Format milliseconds to HH:MM:SS ago format
function formatTimeAgo(ms) {
  if (ms <= 0) return "00:00:00 ago";

  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")} ago`;
}

// Update countdown timer (now shows time since last update)
function updateCountdown() {
  const ms = getTimeSinceLastUpdate();
  const countdownEl = document.getElementById("countdown-time");
  if (countdownEl) {
    countdownEl.textContent = formatTimeAgo(ms);
  }
}

// Initialize countdown timer
function startCountdown() {
  updateCountdown();
  setInterval(updateCountdown, 1000); // Update every second
}

// ===== Weekly Pulse Overlay =====
const weeklyOverlay = document.getElementById("weekly-overlay");
const weeklyBackdrop = document.getElementById("weekly-backdrop");
const weeklyCloseBtn = document.getElementById("weekly-close");
const weeklyPulseLink = document.querySelector(
  '[data-testid="link-weekly-pulse"]',
);

function openWeeklyPulse(e) {
  if (e) e.preventDefault();
  weeklyOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeWeeklyPulse() {
  weeklyOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

if (weeklyPulseLink) weeklyPulseLink.addEventListener("click", openWeeklyPulse);
if (weeklyCloseBtn) weeklyCloseBtn.addEventListener("click", closeWeeklyPulse);
if (weeklyBackdrop) weeklyBackdrop.addEventListener("click", closeWeeklyPulse);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    if (weeklyOverlay.classList.contains("active")) closeWeeklyPulse();
  }
});

// Parse abbreviated values like "21.51k", "1.12M", "88.51B" into raw numbers
function parseAbbreviated(val) {
  if (typeof val === "number") return val;
  if (typeof val !== "string") return NaN;
  var str = val.trim().replace(/,/g, "");
  var multipliers = { k: 1e3, K: 1e3, m: 1e6, M: 1e6, b: 1e9, B: 1e9 };
  var lastChar = str.charAt(str.length - 1);
  if (multipliers[lastChar]) {
    return parseFloat(str.slice(0, -1)) * multipliers[lastChar];
  }
  return parseFloat(str);
}

// Get trend arrow HTML based on previous vs current
function trendArrow(prev, curr) {
  var p = parseAbbreviated(prev);
  var c = parseAbbreviated(curr);
  if (isNaN(p) || isNaN(c) || p === c) return "";
  if (c > p) return '<span class="weekly-trend up">▲</span>';
  return '<span class="weekly-trend down">▼</span>';
}

// Render weekly metrics into the overlay
function renderWeeklyMetrics(data) {
  const container = document.getElementById("weekly-metrics");
  const periodEl = document.getElementById("weekly-period");
  if (!container) return;

  if (data.period) {
    periodEl.textContent = "Reporting period: " + data.period;
  }

  if (!data.sections || data.sections.length === 0) {
    container.innerHTML =
      '<p class="weekly-empty">No data yet. Paste your weekly metrics to populate this report.</p>';
    return;
  }

  var html = "";
  data.sections.forEach(function (section) {
    html +=
      '<div class="weekly-section" data-testid="section-' +
      section.title.toLowerCase().replace(/\s+/g, "-") +
      '">';
    html += '<h3 class="weekly-section-title">' + section.title + "</h3>";
    html += '<div class="weekly-table">';
    html += '<div class="weekly-table-header">';
    html += '<span class="weekly-col-name">Metric</span>';
    html += '<span class="weekly-col-value">Previous</span>';
    html += '<span class="weekly-col-value">Current</span>';
    html += "</div>";
    section.metrics.forEach(function (m) {
      var prevDisplay =
        m.previous === null || m.previous === undefined
          ? "—"
          : typeof m.previous === "number"
            ? m.previous.toLocaleString()
            : m.previous;
      var currDisplay =
        m.current === null || m.current === undefined
          ? "—"
          : typeof m.current === "number"
            ? m.current.toLocaleString()
            : m.current;
      html +=
        '<div class="weekly-table-row" data-testid="metric-row-' +
        m.name.toLowerCase().replace(/\s+/g, "-") +
        '">';
      html += '<span class="weekly-col-name">' + m.name + "</span>";
      html += '<span class="weekly-col-value">' + prevDisplay + "</span>";
      html +=
        '<span class="weekly-col-value weekly-col-current">' +
        currDisplay +
        "</span>";
      html += "</div>";
    });
    html += "</div>";
    html += "</div>";
  });

  container.innerHTML = html;
}

// Load weekly pulse data from JSON
async function loadWeeklyData() {
  try {
    const cacheBust = "?t=" + Date.now();
    const response = await fetch("/weekly-data.json" + cacheBust);
    if (response.ok) {
      const data = await response.json();
      renderWeeklyMetrics(data);
    }
  } catch (error) {
    console.error("Error loading weekly data:", error);
  }
}

// ===== Web3 Library Gallery =====
const galleryOverlay = document.getElementById("gallery-overlay");
const galleryBackdrop = document.getElementById("gallery-backdrop");
const galleryCloseBtn = document.getElementById("gallery-close");
const galleryLink = document.querySelector('[data-testid="link-web3-library"]');
const galleryLightbox = document.getElementById("gallery-lightbox");
const galleryLightboxBackdrop = document.getElementById("gallery-lightbox-backdrop");
const galleryLightboxCloseBtn = document.getElementById("gallery-lightbox-close");
const galleryLightboxImg = document.getElementById("gallery-lightbox-img");
const galleryLightboxTitle = document.getElementById("gallery-lightbox-title");

function openGallery(e) {
  if (e) e.preventDefault();
  galleryOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeGallery() {
  galleryOverlay.classList.remove("active");
  if (!galleryLightbox.classList.contains("active")) {
    document.body.style.overflow = "";
  }
}

function openLightbox(imageSrc, title) {
  galleryLightboxImg.src = imageSrc;
  galleryLightboxImg.alt = title;
  galleryLightboxTitle.textContent = title;
  galleryLightbox.classList.add("active");
}

function closeLightbox() {
  galleryLightbox.classList.remove("active");
  galleryLightboxImg.src = "";
}

if (galleryLink) galleryLink.addEventListener("click", openGallery);
if (galleryCloseBtn) galleryCloseBtn.addEventListener("click", closeGallery);
if (galleryBackdrop) galleryBackdrop.addEventListener("click", closeGallery);
if (galleryLightboxCloseBtn) galleryLightboxCloseBtn.addEventListener("click", closeLightbox);
if (galleryLightboxBackdrop) galleryLightboxBackdrop.addEventListener("click", closeLightbox);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    if (galleryLightbox.classList.contains("active")) {
      closeLightbox();
    } else if (galleryOverlay.classList.contains("active")) {
      closeGallery();
    }
  }
});

function renderGallery(items) {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  if (!items || items.length === 0) {
    grid.innerHTML = '<p class="gallery-empty">No images yet.</p>';
    return;
  }

  var html = "";
  items.forEach(function (item) {
    html +=
      '<div class="gallery-item" data-testid="gallery-item-' +
      item.id +
      '" data-image="' +
      item.image +
      '" data-title="' +
      item.title.replace(/"/g, "&quot;") +
      '">';
    html +=
      '<img class="gallery-item-thumb" src="' +
      item.image +
      '" alt="' +
      item.title.replace(/"/g, "&quot;") +
      '" loading="lazy" />';
    html += '<span class="gallery-item-title">' + item.title + "</span>";
    html += "</div>";
  });

  grid.innerHTML = html;

  grid.querySelectorAll(".gallery-item").forEach(function (el) {
    el.addEventListener("click", function () {
      openLightbox(el.dataset.image, el.dataset.title);
    });
  });
}

async function loadGalleryData() {
  try {
    var cacheBust = "?t=" + Date.now();
    var response = await fetch("/gallery-data.json" + cacheBust);
    if (response.ok) {
      var data = await response.json();
      renderGallery(data);
    }
  } catch (error) {
    console.error("Error loading gallery data:", error);
  }
}

// Initialize on page load
loadSnapshot();
loadPulseSummary();
startCountdown();
loadWeeklyData();
loadGalleryData();

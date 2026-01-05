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
  const hours = date.getUTCHours().toString().padStart(2, '0');
  const minutes = date.getUTCMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes} UTC`;
}

// Map source names to DOM elements
const SOURCE_MAP = {
  'Orange Metrics': {
    imgTestId: 'img-orange-metrics',
    metaTestId: 'meta-orange-metrics',
    linkTestId: 'link-orange-metrics'
  },
  'Orange Play': {
    imgTestId: 'img-orange-play',
    metaTestId: 'meta-orange-play',
    linkTestId: 'link-orange-play'
  },
  'Vibe Coding List': {
    imgTestId: 'img-vibe-coding',
    metaTestId: 'meta-vibe-coding',
    linkTestId: 'link-vibe-coding'
  },
  'Orange Mainnet': {
    imgTestId: 'img-orange-mainnet',
    metaTestId: 'meta-orange-mainnet',
    linkTestId: 'link-orange-mainnet'
  },
  'Orange Decoder': {
    imgTestId: 'img-orange-decoder',
    metaTestId: 'meta-orange-decoder',
    linkTestId: 'link-orange-decoder'
  }
};

// Update screenshot images from snapshot data
function updateScreenshots(screenshots) {
  if (!screenshots || !Array.isArray(screenshots)) return;
  
  screenshots.forEach(screenshot => {
    const mapping = SOURCE_MAP[screenshot.source];
    if (!mapping) return;
    
    // Update image source (allows API to provide different URLs later)
    const img = document.querySelector(`[data-testid="${mapping.imgTestId}"]`);
    if (img && screenshot.filename) {
      img.src = screenshot.filename;
    }
    
    // Update link to open image in new tab (for full-size viewing)
    const link = document.querySelector(`[data-testid="${mapping.linkTestId}"]`);
    if (link && screenshot.filename) {
      link.href = screenshot.filename;
    }
    
    // Show capture timestamp
    const meta = document.querySelector(`[data-testid="${mapping.metaTestId}"]`);
    if (meta && screenshot.capturedAt) {
      const time = formatTimestamp(screenshot.capturedAt);
      meta.innerText = `Captured at ${time}`;
    }
  });
}

// Load snapshot data from JSON file
async function loadSnapshot() {
  try {
    const response = await fetch("/snapshot.json");
    const data = await response.json();

    document.getElementById("totalTransactions").innerText = formatNumber(data.totalTransactions);
    document.getElementById("tps").innerText = formatTps(data.tps24hAvg);
    document.getElementById("activeAddresses").innerText = formatNumber(data.activeAddresses);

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
    document.getElementById("totalTransactions").innerText = "N/A";
    document.getElementById("tps").innerText = "N/A";
    document.getElementById("activeAddresses").innerText = "N/A";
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
  "Infrastructure scaling smoothly"
];

// Select random phrases for the pulse summary
function loadPulseSummary() {
  const shuffled = [...PULSE_PHRASES].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 3);
  
  const ul = document.getElementById("pulse-summary");
  ul.innerHTML = selected.map(phrase => `<li>${phrase}</li>`).join('');
}

// Initialize on page load
loadSnapshot();
loadPulseSummary();

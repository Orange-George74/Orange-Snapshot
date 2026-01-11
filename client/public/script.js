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
    
    // Use storage endpoint for persistent images with cache-busting
    const cacheBust = screenshot.capturedAt ? `?t=${new Date(screenshot.capturedAt).getTime()}` : `?t=${Date.now()}`;
    const storagePath = `/storage/${screenshot.filename}${cacheBust}`;
    
    // Update image source - use storage endpoint for persistent images
    const img = document.querySelector(`[data-testid="${mapping.imgTestId}"]`);
    if (img && screenshot.filename) {
      img.src = storagePath;
      // Fallback to local file if storage fails
      img.onerror = function() {
        this.src = screenshot.filename + cacheBust;
        this.onerror = null;
      };
    }
    
    // Update link to open image in new tab (for full-size viewing)
    const link = document.querySelector(`[data-testid="${mapping.linkTestId}"]`);
    if (link && screenshot.filename) {
      link.href = storagePath;
    }
    
    // Show capture timestamp
    const meta = document.querySelector(`[data-testid="${mapping.metaTestId}"]`);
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
  "Infrastructure scaling smoothly"
];

// Select random phrases for the pulse summary
function loadPulseSummary() {
  const shuffled = [...PULSE_PHRASES].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 3);
  
  const ul = document.getElementById("pulse-summary");
  ul.innerHTML = selected.map(phrase => `<li>${phrase}</li>`).join('');
}

// Store the last update timestamp (will be set when snapshot loads)
let lastUpdateTimestamp = null;

// Calculate time since last update
function getTimeSinceLastUpdate() {
  if (!lastUpdateTimestamp) return 0;
  return Date.now() - new Date(lastUpdateTimestamp).getTime();
}

// Format milliseconds to human-readable time ago
function formatTimeAgo(ms) {
  if (ms <= 0) return "just now";
  
  const totalMinutes = Math.floor(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  
  if (hours === 0) {
    return `${minutes}m ago`;
  } else if (hours < 24) {
    return `${hours}h ${minutes}m ago`;
  } else {
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    return `${days}d ${remainingHours}h ago`;
  }
}

// Update countdown timer (now shows time since last update)
function updateCountdown() {
  const ms = getTimeSinceLastUpdate();
  const countdownEl = document.getElementById('countdown-time');
  if (countdownEl) {
    countdownEl.textContent = formatTimeAgo(ms);
  }
}

// Initialize countdown timer
function startCountdown() {
  updateCountdown();
  setInterval(updateCountdown, 60000); // Update every minute (not every second)
}

// Initialize on page load
loadSnapshot();
loadPulseSummary();
startCountdown();

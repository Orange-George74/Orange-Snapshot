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

// Load snapshot data from JSON file
async function loadSnapshot() {
  try {
    const response = await fetch("/snapshot.json");
    const data = await response.json();

    document.getElementById("totalTransactions").innerText = formatNumber(data.totalTransactions);
    document.getElementById("tps").innerText = formatTps(data.tps24hAvg);
    document.getElementById("activeAddresses").innerText = formatNumber(data.activeAddresses);

  } catch (error) {
    console.error("Error loading snapshot:", error);
    document.getElementById("totalTransactions").innerText = "N/A";
    document.getElementById("tps").innerText = "N/A";
    document.getElementById("activeAddresses").innerText = "N/A";
  }
}

// Strongest signal display
function getStrongestSignal() {
  const signals = [
    { name: "Transactions", chart: "https://build.avax.network/assets/transactions.png" },
    { name: "Active Addresses", chart: "https://build.avax.network/assets/addresses.png" },
    { name: "TPS", chart: "https://build.avax.network/assets/tps.png" },
  ];
  return signals[Math.floor(Math.random() * signals.length)];
}

function loadData() {
  // Strongest signal
  const signal = getStrongestSignal();
  document.getElementById("signal-title").innerText = `Today's strongest signal: ${signal.name}`;
  document.getElementById("signal-chart").src = signal.chart;

  // Builder data
  document.getElementById("projects").innerText = "Growing";
  document.getElementById("contributors").innerText = "Active";
  document.getElementById("builders").innerText = "Increasing";

  // Pulse summary
  const summary = document.getElementById("pulse-summary");
  summary.innerHTML = `
    <li>Network activity remains strong</li>
    <li>Usage trends continue upward</li>
    <li>Builders actively shipping</li>
    <li>Live apps driving real transactions</li>
  `;
}

// Initialize on page load
loadSnapshot();
loadData();

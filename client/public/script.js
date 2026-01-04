// --- MOCKED DATA FETCHING (SAFE MVP) ---
// Later you can replace these with real API calls if needed.

function getStrongestSignal() {
  const signals = [
    {
      name: "Transactions",
      chart: "https://build.avax.network/assets/transactions.png",
    },
    {
      name: "Active Addresses",
      chart: "https://build.avax.network/assets/addresses.png",
    },
    {
      name: "TPS",
      chart: "https://build.avax.network/assets/tps.png",
    },
  ];

  return signals[Math.floor(Math.random() * signals.length)];
}

function loadData() {
  // Strongest signal
  const signal = getStrongestSignal();
  document.getElementById("signal-title").innerText =
    `Today’s strongest signal: ${signal.name}`;
  document.getElementById("signal-chart").src = signal.chart;

  // Network snapshot (static placeholders for now)
  document.getElementById("total-tx").innerText = "9.5M+";
  document.getElementById("tps").innerText = "High & stable";
  document.getElementById("addresses").innerText = "1.2M+";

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

loadData();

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
  async function loadNetworkStats() {
    try {
      const res = await fetch("https://subnets.avax.network/api/subnet/orange");
      const data = await res.json();

      document.getElementById("total-tx").innerText =
        data.totalTransactions?.toLocaleString() || "—";

      document.getElementById("tps").innerText = data.tps?.toFixed(2) || "—";

      document.getElementById("addresses").innerText =
        data.totalAddresses?.toLocaleString() || "—";
    } catch (e) {
      console.log("Network stats unavailable");
    }
  }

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
async function loadNetworkStats() {
  try {
    const res = await fetch(
      "https://metrics-api.avax.network/v2/networks/orange/summary",
    );
    const data = await res.json();

    document.getElementById("total-tx").innerText =
      data.transactions?.toLocaleString() || "—";

    document.getElementById("tps").innerText = data.tps
      ? data.tps.toFixed(2)
      : "—";

    document.getElementById("addresses").innerText =
      data.addresses?.toLocaleString() || "—";
  } catch (e) {
    console.log("Metrics API unavailable", e);
  }
}
loadNetworkStats();

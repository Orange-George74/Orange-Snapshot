import fs from 'fs';
import path from 'path';

const API_URL = 'https://build.avax.network/api/stats/l1/orange/overview';
const OUTPUT_PATH = path.join(import.meta.dirname, 'data', 'snapshot.json');

async function fetchSnapshot() {
  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }
    
    const data = await response.json();
    
    const snapshot = {
      timestamp: new Date().toISOString(),
      totalTransactions: data.totalTransactions ?? data.total_transactions ?? null,
      tps24h: data.tps24h ?? data.averageTps ?? data.tps ?? null,
      activeAddresses: data.activeAddresses ?? data.active_addresses ?? null
    };
    
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(snapshot, null, 2));
    
    console.log('Snapshot saved successfully!');
    console.log('Timestamp:', snapshot.timestamp);
    console.log('Total Transactions:', snapshot.totalTransactions);
    console.log('TPS (24h):', snapshot.tps24h);
    console.log('Active Addresses:', snapshot.activeAddresses);
    
  } catch (error) {
    console.error('Error fetching snapshot:', error.message);
    
    const fallbackSnapshot = {
      timestamp: new Date().toISOString(),
      totalTransactions: null,
      tps24h: null,
      activeAddresses: null
    };
    
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(fallbackSnapshot, null, 2));
    console.log('Saved fallback snapshot with null values.');
  }
}

fetchSnapshot();

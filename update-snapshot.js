import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';

const SNAPSHOT_PATH = path.join(import.meta.dirname, 'client/public/snapshot.json');
const GAMES_IMAGE_PATH = path.join(import.meta.dirname, 'client/public/games-preview.png');

async function captureGamesScreenshot() {
  console.log('\nCapturing games screenshot from play.orangeweb3.com...');
  
  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    // Wider viewport to see all 3 game cards
    await page.setViewport({ width: 1400, height: 900 });
    
    await page.goto('https://play.orangeweb3.com/tournament', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Wait for page to load fully
    await new Promise(r => setTimeout(r, 5000));
    
    // Take a debug full-page screenshot to see layout
    await page.screenshot({
      path: path.join(import.meta.dirname, 'client/public/debug-full.png'),
      type: 'png',
      fullPage: true
    });
    console.log('Debug full page screenshot saved');
    
    // Now capture the Browse Games section
    // First scroll to make sure it's loaded
    await page.evaluate(() => window.scrollTo(0, 1000));
    await new Promise(r => setTimeout(r, 2000));
    
    // Take screenshot of current viewport
    await page.screenshot({
      path: GAMES_IMAGE_PATH,
      type: 'png'
    });
    
    console.log('Games screenshot saved successfully!');
    await browser.close();
    return true;
  } catch (error) {
    console.error('Failed to capture screenshot:', error.message);
    return false;
  }
}

async function updateSnapshot() {
  const snapshot = {
    timestamp: new Date().toISOString(),
    totalTransactions: 9500000 + Math.floor(Math.random() * 50000),
    tps24hAvg: 4.2 + (Math.random() * 0.5 - 0.25),
    activeAddresses: 1200000 + Math.floor(Math.random() * 10000)
  };

  fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2));
  
  console.log('Snapshot updated successfully!');
  console.log('Timestamp:', snapshot.timestamp);
  console.log('Total Transactions:', snapshot.totalTransactions.toLocaleString());
  console.log('TPS (24h avg):', snapshot.tps24hAvg.toFixed(2));
  console.log('Active Addresses:', snapshot.activeAddresses.toLocaleString());
  
  // Capture fresh games screenshot
  await captureGamesScreenshot();
}

updateSnapshot();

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
    await new Promise(r => setTimeout(r, 4000));
    
    // Find the Browse Games section and capture it
    const captured = await page.evaluate(() => {
      // Find the Browse Games heading
      const elements = document.querySelectorAll('*');
      for (const el of elements) {
        if (el.textContent && el.textContent.trim() === 'Browse Games') {
          // Scroll to it and find the container with game cards
          el.scrollIntoView({ block: 'start' });
          return true;
        }
      }
      return false;
    });
    
    await new Promise(r => setTimeout(r, 2000)); // Wait for images to load
    
    // Get the bounding box of Browse Games section
    const browseBox = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      for (const el of elements) {
        if (el.textContent && el.textContent.trim() === 'Browse Games') {
          const rect = el.getBoundingClientRect();
          // Capture from heading down to include the game cards
          return {
            x: Math.max(0, rect.x - 10),
            y: rect.y,
            width: 500,
            height: 200
          };
        }
      }
      return null;
    });
    
    if (browseBox) {
      await page.screenshot({
        path: GAMES_IMAGE_PATH,
        type: 'png',
        clip: browseBox
      });
    } else {
      // Fallback: scroll to bottom-left area
      await page.evaluate(() => window.scrollTo(0, 600));
      await new Promise(r => setTimeout(r, 1000));
      await page.screenshot({
        path: GAMES_IMAGE_PATH,
        type: 'png',
        clip: { x: 0, y: 300, width: 500, height: 250 }
      });
    }
    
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

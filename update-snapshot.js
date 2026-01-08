import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'client/public');
const SNAPSHOT_PATH = path.join(PUBLIC_DIR, 'snapshot.json');

const SCREENSHOT_SOURCES = [
  {
    name: 'Orange Metrics',
    url: 'https://build.avax.network/stats/l1/orange#overview',
    filename: 'metrics-preview.png',
    clipHeight: 800
  },
  {
    name: 'Vibe Coding List',
    url: 'https://vibecodinglist.com',
    filename: 'vibecodinglist-preview.png',
    clipHeight: 750
  },
  {
    name: 'Orange Mainnet',
    url: 'https://subnets.avax.network/orange',
    filename: 'mainnet-preview.png',
    clipHeight: 750
  }
];

function getChromiumPath() {
  // First check environment variable
  if (process.env.PUPPETEER_EXECUTABLE_PATH && fs.existsSync(process.env.PUPPETEER_EXECUTABLE_PATH)) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }
  
  // Try to find chromium using 'which' command
  try {
    const chromiumPath = execSync('which chromium 2>/dev/null || which chromium-browser 2>/dev/null || which google-chrome 2>/dev/null', { encoding: 'utf8' }).trim();
    if (chromiumPath && fs.existsSync(chromiumPath)) {
      return chromiumPath;
    }
  } catch (e) {
    // which command failed, try fallback paths
  }
  
  // Fallback to common paths
  const possiblePaths = [
    '/nix/store/zi4f80l169xlmivz8vja8wlphq74qqk0-chromium-125.0.6422.141/bin/chromium',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome'
  ];
  
  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      return p;
    }
  }
  
  console.log('Warning: No Chromium found, will try using bundled Puppeteer browser');
  return null;
}

async function captureScreenshot(source) {
  console.log(`\nCapturing screenshot from ${source.name}...`);
  
  try {
    const executablePath = getChromiumPath();
    const launchOptions = {
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--disable-dev-shm-usage']
    };
    
    if (executablePath) {
      launchOptions.executablePath = executablePath;
      console.log(`Using Chromium at: ${executablePath}`);
    }
    
    const browser = await puppeteer.launch(launchOptions);
    
    const page = await browser.newPage();
    await page.setViewport({ width: 1400, height: 900 });
    
    await page.goto(source.url, {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    // Wait for page to load fully
    await new Promise(r => setTimeout(r, 5000));
    
    const imagePath = path.join(PUBLIC_DIR, source.filename);
    
    // Take screenshot (full page or clipped based on source config)
    if (source.clipHeight) {
      await page.screenshot({
        path: imagePath,
        type: 'png',
        clip: { x: 0, y: 0, width: 1400, height: source.clipHeight }
      });
    } else {
      await page.screenshot({
        path: imagePath,
        type: 'png',
        fullPage: true
      });
    }
    
    await browser.close();
    
    console.log(`${source.name} screenshot saved successfully!`);
    return {
      source: source.name,
      url: source.url,
      filename: source.filename,
      capturedAt: new Date().toISOString(),
      success: true
    };
  } catch (error) {
    console.error(`Failed to capture ${source.name}:`, error.message);
    return {
      source: source.name,
      url: source.url,
      filename: source.filename,
      capturedAt: new Date().toISOString(),
      success: false,
      error: error.message
    };
  }
}

async function updateSnapshot() {
  const timestamp = new Date().toISOString();
  
  // Network data (placeholder - can be replaced with real API calls)
  const snapshot = {
    timestamp,
    totalTransactions: 9500000 + Math.floor(Math.random() * 50000),
    tps24hAvg: 4.2 + (Math.random() * 0.5 - 0.25),
    activeAddresses: 1200000 + Math.floor(Math.random() * 10000),
    screenshots: []
  };

  console.log('Snapshot updated successfully!');
  console.log('Timestamp:', snapshot.timestamp);
  console.log('Total Transactions:', snapshot.totalTransactions.toLocaleString());
  console.log('TPS (24h avg):', snapshot.tps24hAvg.toFixed(2));
  console.log('Active Addresses:', snapshot.activeAddresses.toLocaleString());
  
  // Capture screenshots from all sources
  console.log('\n--- Capturing Visual Snapshots ---');
  for (const source of SCREENSHOT_SOURCES) {
    const result = await captureScreenshot(source);
    snapshot.screenshots.push(result);
  }
  
  // Save snapshot with metadata
  fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2));
  
  console.log('\n--- Summary ---');
  console.log(`Total screenshots: ${snapshot.screenshots.length}`);
  console.log(`Successful: ${snapshot.screenshots.filter(s => s.success).length}`);
  console.log(`Failed: ${snapshot.screenshots.filter(s => !s.success).length}`);
}

updateSnapshot();

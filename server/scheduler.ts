import { spawn } from 'child_process';
import path from 'path';

const isProduction = process.env.NODE_ENV === 'production';

function runUpdate() {
  // In production, Chromium/Puppeteer is not available
  // Screenshots are captured in development and read from Object Storage
  if (isProduction) {
    console.log(`[${new Date().toISOString()}] Production mode: Skipping screenshot capture (reads from Object Storage)`);
    return;
  }
  
  console.log(`[${new Date().toISOString()}] Running snapshot update...`);
  
  const updateProcess = spawn('node', [path.resolve(process.cwd(), 'update-snapshot.js')], { 
    stdio: 'inherit',
    cwd: process.cwd()
  });
  
  updateProcess.on('close', (code) => {
    if (code === 0) {
      console.log(`[${new Date().toISOString()}] Update completed successfully.`);
    } else {
      console.error(`[${new Date().toISOString()}] Update failed with code ${code}`);
    }
  });
}

function getMillisecondsUntilNextRun() {
  const now = new Date();
  const currentHour = now.getUTCHours();
  
  const next = new Date(now);
  if (currentHour < 12) {
    next.setUTCHours(12, 0, 0, 0);
  } else {
    next.setUTCDate(next.getUTCDate() + 1);
    next.setUTCHours(0, 0, 0, 0);
  }
  return { ms: next.getTime() - now.getTime(), nextTime: next };
}

export function startScheduler() {
  console.log('Snapshot Scheduler Started (every 12 hours at 00:00 and 12:00 UTC)');
  console.log('====================================================================');
  
  runUpdate();
  
  const { ms, nextTime } = getMillisecondsUntilNextRun();
  const hoursUntil = (ms / 1000 / 60 / 60).toFixed(2);
  const nextTimeStr = nextTime.toISOString().slice(11, 16);
  console.log(`Next update scheduled in ${hoursUntil} hours (at ${nextTimeStr} UTC)`);
  
  setTimeout(() => {
    runUpdate();
    setInterval(runUpdate, 12 * 60 * 60 * 1000);
  }, ms);
}

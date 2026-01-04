import { spawn } from 'child_process';

function runUpdate() {
  console.log(`[${new Date().toISOString()}] Running daily snapshot update...`);
  
  const process = spawn('node', ['update-snapshot.js'], { stdio: 'inherit' });
  
  process.on('close', (code) => {
    if (code === 0) {
      console.log(`[${new Date().toISOString()}] Update completed successfully.`);
    } else {
      console.error(`[${new Date().toISOString()}] Update failed with code ${code}`);
    }
  });
}

function getMillisecondsUntilMidnightUTC() {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  tomorrow.setUTCHours(0, 0, 0, 0);
  return tomorrow.getTime() - now.getTime();
}

function scheduleDaily() {
  // Run immediately on start
  runUpdate();
  
  // Calculate time until next midnight UTC
  const msUntilMidnight = getMillisecondsUntilMidnightUTC();
  const hoursUntil = (msUntilMidnight / 1000 / 60 / 60).toFixed(2);
  console.log(`Next update scheduled in ${hoursUntil} hours (at 00:00 UTC)`);
  
  // Schedule first run at midnight UTC
  setTimeout(() => {
    runUpdate();
    // Then run every 24 hours
    setInterval(runUpdate, 24 * 60 * 60 * 1000);
  }, msUntilMidnight);
}

console.log('Daily Snapshot Scheduler Started');
console.log('================================');
scheduleDaily();

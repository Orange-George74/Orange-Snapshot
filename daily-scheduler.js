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

function scheduleTwiceDaily() {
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

console.log('Snapshot Scheduler Started (every 12 hours)');
console.log('============================================');
scheduleTwiceDaily();

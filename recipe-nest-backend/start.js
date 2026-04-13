// Simple keep-alive wrapper for the backend
const { spawn } = require('child_process');

function start() {
  const proc = spawn('node', ['src/server.js'], { stdio: 'inherit', cwd: __dirname });
  proc.on('exit', (code) => {
    console.log(`Server exited with code ${code}. Restarting in 1s...`);
    setTimeout(start, 1000);
  });
}

start();

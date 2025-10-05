// const {fork} = require('child_process');
// const {Worker} = require('worker_threads');

// console.log('Main process started. PID:', process.pid);

// const systemChild = fork('./systemChild.js');
// systemChild.on('message', (msg) => {
//     console.log('System Info from child process:', msg);
// });

// const worker = new Worker('./workerTask.js');
// worker.on('message', (msg) => {
//     console.log('Message from worker thread:', msg);
// });

// systemChild.send('get-sys-info');
// worker.postMessage(100000);
const { fork } = require('child_process');
const { Worker } = require('worker_threads');
const readline = require('readline');

// Setup CLI input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '🧩 Command> '
});

// Fork child process for system info
const systemChild = fork('./systemChild.js');
systemChild.on('message', (msg) => {
  console.log('📡 System Info:', msg);
  rl.prompt();
});

// Function to run a worker thread task
function runWorker(limit) {
  const worker = new Worker('./workerTask.js');
  worker.postMessage(limit);

  worker.on('message', (msg) => {
    console.log('🧠 Worker Result:', msg);
    rl.prompt();
  });

  worker.on('error', (err) => {
    console.error('❌ Worker Error:', err);
  });
}

// CLI Commands
console.log('Welcome to the Interactive Task Manager CLI!');
console.log('Commands: stats | calculate | exit');
rl.prompt();

rl.on('line', (input) => {
  const command = input.trim().toLowerCase();

  switch (command) {
    case 'stats':
      systemChild.send('get-system-info');
      break;

    case 'calculate':
      rl.question('Enter limit for prime calculation: ', (limit) => {
        const num = parseInt(limit, 10);
        if (isNaN(num) || num <= 1) {
          console.log('⚠️ Please enter a valid number greater than 1.');
          rl.prompt();
        } else {
          runWorker(num);
        }
      });
      break;

    case 'exit':
      console.log('👋 Exiting...');
      systemChild.kill();
      rl.close();
      process.exit(0);

    default:
      console.log('❓ Unknown command. Try: stats | calculate | exit');
      rl.prompt();
  }
});

// const os = require('os');
// const { uptime } = require('process');

// process.on('message', (msg) => {
//     if(msg === 'get-sys-info') {
//         const info = {
//             uptime: process.uptime(),
//             freeMemory: os.freemem(),
//             totalMemory: os.totalmem(),
//             cpuCount: os.cpus().length,
//         }
//         process.send(info);
//     }
// });

const os = require('os');

process.on('message', (msg) => {
  if (msg === 'get-system-info') {
    const info = {
      uptime: os.uptime(),
      freeMemoryMB: (os.freemem() / 1024 / 1024).toFixed(2),
      totalMemoryMB: (os.totalmem() / 1024 / 1024).toFixed(2),
      cpuCount: os.cpus().length
    };
    process.send(info);
  }
});

// const {parentPort} = require('worker_threads');

// function findPrimes(limit) {
//     const primes = [];
//     for(let num = 2; num <= limit; num++) {
//         let isPrime = true;
//         for(let factor = 2; factor <= Math.sqrt(num); factor++) {
//             if(num % factor === 0) {
//                 isPrime = false;
//                 break;
//             }
//         }
//         if(isPrime) primes.push(num);
//     }
//     return primes;
// }

// parentPort.on('message', (limit) => {
//     const primes = findPrimes(limit);
//     parentPort.postMessage(`Found ${primes.length} prime numbers`);
// });

const { parentPort } = require('worker_threads');

function findPrimes(limit) {
  const primes = [];
  for (let num = 2; num <= limit; num++) {
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) primes.push(num);
  }
  return primes;
}

parentPort.on('message', (limit) => {
  const result = findPrimes(limit);
  parentPort.postMessage(`Found ${result.length} primes up to ${limit}`);
});

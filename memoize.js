const calculate = (n) => {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

const memoize = (func) => {
  const cache = {};
  return function (...args) {
    const n = args[0];

    if (n in cache) {
      console.log("Getting from cache");
      return cache[n];
    }

    console.log("Calculating first time...");
    const result = func(n);
    cache[n] = result;
    return result;
  };
};

const efficientSum = memoize(calculate);

console.time();
console.log(efficientSum(5));
console.timeEnd();

console.time();
console.log(efficientSum(5));
console.timeEnd();

console.time();
console.log(efficientSum(5));
console.timeEnd();

console.time();
console.log(efficientSum(5));
console.timeEnd();

console.time();
console.log(efficientSum(10));
console.timeEnd();

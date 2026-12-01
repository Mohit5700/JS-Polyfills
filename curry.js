const sum = (a, b, c, d) => a + b + c + d;

function curry(func) {
  return function curriedFn(...args) {
    if (args.length >= func.length) {
      return func(...args);
    } else {
      return function (...next) {
        return curriedFn(...args, ...next);
      };
    }
  };
}

const totalSum = curry(sum);
console.log(totalSum(1)(2)(3)(4));
console.log(totalSum(1, 2)(3)(4));
console.log(totalSum(1)(2, 3)(4));
console.log(totalSum(1, 2, 3, 4));

const obj = {
  name: "Mohit",
  location: {
    city: "Delhi",
  },
};

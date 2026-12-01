const car = {
  name: "Ferrari",
  color: "Red",
};

function purchaseCar(currency, price) {
  console.log(
    `I purcahsed a ${this.color} ${this.name} for ${currency}${price}`,
  );
}

Function.prototype.myApply = function (context = {}, args = []) {
  if (typeof this !== "function") {
    throw new Error(this + "It's not callable");
  }

  if (!Array.isArray(args)) {
    throw new TypeError("Please provide an array");
  }

  context = context || globalThis;
  const fnSymbol = Symbol();
  context[fnSymbol] = this;
  const result = context[fnSymbol](...args);
  delete context[fnSymbol];
  return result;
};

purchaseCar.apply(car, ["$", 2000]);

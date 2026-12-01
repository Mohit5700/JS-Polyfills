const car = {
  name: "Ferrari",
  color: "Red",
};

function purchaseCar(currency, price) {
  console.log(
    `I purcahsed a ${this.color} ${this.name} for ${currency}${price}`,
  );
}

Function.prototype.myCall = function (context = {}, ...args) {
  if (typeof this !== "function") {
    throw new Error(this + "It's not callable");
  }
  context = context || globalThis;
  const fnSymbol = Symbol();
  context[fnSymbol] = this;
  const result = context[fnSymbol](...args);
  delete context[fnSymbol];
  return result;
};

purchaseCar.myCall(car, "$", 5000);

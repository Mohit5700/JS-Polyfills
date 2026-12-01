const car = {
  name: "Ferrari",
  color: "Red",
};

function purchaseCar(currency, price) {
  console.log(
    `I purcahsed a ${this.color} ${this.name} for ${currency}${price}`,
  );
}

Function.prototype.myBind = function (context = {}, ...args) {
  if (typeof this !== "function") {
    throw new Error(this + "It's not callable");
  }
  context = context || globalThis;
  const fnSymbol = Symbol();
  context[fnSymbol] = this;
  return function (...nextArgs) {
    const result = context[fnSymbol](...args, ...nextArgs);
    delete context[fnSymbol];
    return result;
  };
};

purchaseCar.myBind(car)("$", 1000);
purchaseCar.myBind(car, "$")(2000);
purchaseCar.myBind(car, "$", 3000)();

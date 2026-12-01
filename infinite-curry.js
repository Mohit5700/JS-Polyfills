function add(a) {
  return function (b) {
    if (b !== undefined) {
      return add(a + b);
    }
    return a;
  };
}

console.log(add(5)(6)(1)(2)());
console.log(add(5)(6)(0)(2)());

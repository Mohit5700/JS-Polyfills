Array.prototype.myMap = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(cb(this[i], i, this));
  }
  return result;
};

const nums = [1, 2, 3, 4, 5];
console.log(nums.myMap((num) => num * 2));

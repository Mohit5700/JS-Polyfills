function customFlat(arr, depth = 1) {
  const result = [];
  for (const element of arr) {
    if (Array.isArray(element) && depth > 0) {
      result.push(...customFlat(element, depth - 1));
    } else {
      result.push(element);
    }
  }
  return result;
}

const arr = [1, [2, 3], [3, [4, 5]], 6];
console.log(customFlat(arr));
console.log(customFlat(arr, 2));

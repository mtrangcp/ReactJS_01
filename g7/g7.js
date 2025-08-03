const sumArr = (...arrays) => {
  return arrays.map((arr) => arr.reduce((sum, value) => sum + value, 0));
};

const result = sumArr([1, 2], [6, 7, 8], [12, 8]);
console.log(result);

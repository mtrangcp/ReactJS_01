const mergeArr = (arr1, arr2) => {
  let arr = [...arr1, ...arr2];
  arr.sort();
  return arr;
};

let arr1 = [1, 2, 3, 5, 9];
let arr2 = [4, 6, 7, 8];
console.log(mergeArr(arr1, arr2));

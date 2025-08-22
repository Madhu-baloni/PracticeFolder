// Given an nested array of integers, find and return the maximum number and minimum number.
const arr = [1, 12, [5], [6, 19, [10, 11], 3, 4]];
let max = -Infinity;
let min = Infinity;
const flatArrMaxMin = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      const elem = flatArrMaxMin(arr[i]);
      if (elem > max) {
        max = elem;
      }
      if (elem < min) {
        min = elem;
      }
    } else {
      if (max < arr[i]) {
        max = arr[i];
      }
      if (min > arr[i]) {
        min = arr[i];
      }
    }
  }
  return { max, min };
};
console.log(flatArrMaxMin(arr));

// Find the Maximum Element

// Given an array of integers, find and return the maximum number and minimum number.

// Example: [1, 4, 2, 10, 3] → 10

const arr = [1, 4, 2, 10, 3];
const maxElem = (arr) => {
  let max = -Infinity;
  let min = Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (max < arr[i]) {
      max = arr[i];
    }
    if (min > arr[i]) {
      min = arr[i];
    }
  }
  return { max, min };
};

console.log(maxElem(arr));

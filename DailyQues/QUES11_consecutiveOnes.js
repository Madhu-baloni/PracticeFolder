// const arr = [1, 1, 0, 1, 1, 1];
const consecutiveOne = (arr) => {
  let count = 0;
  let maxCount = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == 1) {
      count++;
      if (maxCount < count) {
        maxCount = count;
      }
    } else {
      count = 0;
    }
  }
  return maxCount;
};
console.log(consecutiveOne([1, 1, 0, 1, 1, 1]));
console.log(consecutiveOne([1, 1, 1, 1, 0, 1, 1, 1]));
console.log(consecutiveOne([1, 1, 0]));
console.log(consecutiveOne([1, 1, 0, 1, 0, 1, 1]));

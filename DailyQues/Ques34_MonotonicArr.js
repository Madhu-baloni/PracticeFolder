const checkMonotonicArr = (arr) => {
  let increase = false;
  let decrease = false;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i + 1] > arr[i]) {
      increase = true;
    } else if (arr[i + 1] < arr[i]) {
      decrease = true;
    } else if (increase === true && decrease === true) {
      return false;
    }
  }
  return true;
};
console.log(checkMonotonicArr([1, 3, 5, 7, 8]));
console.log(checkMonotonicArr([9, 8, 7, 6, 5]));
console.log(checkMonotonicArr([1, 3, 2, 7, 8]));

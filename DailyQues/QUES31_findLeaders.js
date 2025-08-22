// Input: arr = [16, 17, 4, 3, 5, 2]Output: [17, 5, 2]Explanation: Note that there is nothing greater on the right side of 17, 5 and, 2.
const arr = [16, 17, 4, 3, 5, 2];
const findLeaders = (arr) => {
  let newArr = [];
  let j;
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    for (j = i + 1; j < arr.length; j++) {
      if (arr[i] <= arr[j]) {
        break;
      }
      sum = sum + arr[j];
    }
    if (sum <= arr[i] && j == arr.length) {
      newArr.push(arr[i]);
    }
    sum = 0;
  }
  return newArr;
};
console.log(findLeaders(arr));

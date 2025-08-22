//frute force
// const arr = [2, 0, 2, 1, 1, 0];
// const sortArr = (arr) => {
//   let zero = 0;
//   let one = 0;
//   let two = 0;
//   let newArr = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] == 0) {
//       zero++;
//     } else if (arr[i] == 1) {
//       one++;
//     } else {
//       two++;
//     }
//   }
//   for (let i = 0; i < zero; i++) {
//     newArr.push(0);
//   }
//   for (let i = 0; i < one; i++) {
//     newArr.push(1);
//   }
//   for (let i = 0; i < two; i++) {
//     newArr.push(2);
//   }
//   return newArr;
// };

// console.log(sortArr(arr));
//Method - Dutch natinal flag algorithm
// const arr = [2, 0, 2, 1, 1, 0];
const arr = [1, 0, 1, 2, 2, 0, 1];
const sortArr = (arr) => {
  let low = 0;
  let mid = 0;
  let high = arr.length - 1;
  while (mid <= high) {
    if (arr[mid] == 0) {
      [arr[mid], arr[low]] = [arr[low], arr[mid]];
      low++;
      mid++;
    } else if (arr[mid] == 1) {
      mid++;
    } else {
      [arr[high], arr[mid]] = [arr[mid], arr[high]];
      high--;
    }
  }
  return arr;
};
console.log(sortArr(arr));

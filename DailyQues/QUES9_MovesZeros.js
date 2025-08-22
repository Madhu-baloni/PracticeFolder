//brute force
// const arr = [0, 1, 0, 2, 0, 0, 3, 0, 4];
// const movesZero = (arr) => {
//   let count = 0;
//   let newArr = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === 0) {
//       count++;
//     } else {
//       newArr.push(arr[i]);
//     }
//   }
//   console.log(count);
//   for (let i = 0; i < count; i++) {
//     newArr.push(0);
//   }
//   return newArr;
// };
// console.log(movesZero(arr));

const arr = [0, 1, 0, 2, 0, 0, 3, 0, 4];
const movesZero = (arr) => {
  let l = 0;
  let m = 0;
  let r = arr.length - 1;
  while (m <= r) {
    if (arr[m] !== 0) {
      [arr[l], arr[m]] = [arr[m], arr[l]];
      m++;
      l++;
    } else {
      m++;
    }
  }
  return arr;
};
console.log(movesZero(arr));

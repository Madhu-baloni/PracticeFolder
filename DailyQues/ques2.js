//reverse arr
// const arr = [1,2,3,4,5];
// let newArr = [];
// const reverseArr = (arr) => {
//   for(let i = arr.length-1; i >= 0; i--) {
//       newArr.push(arr[i]);
//   }
//   return newArr;
// }
console.log(reverseArr(arr));
const arr = [1, 2, 3, 4, 5];
let end = arr.length - 1;
let start = 0;
const reverseArr = (arr) => {
  while (start < end) {
    [arr[start], arr[end]] = [arr[end], arr[start]];
    start++;
    end--;
  }
  return arr;
};
console.log(reverseArr(arr));

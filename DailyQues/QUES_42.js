const subArr = (arr) => {
  let sum = 0;
  let subSum = 0;
  if (arr.length === 0) return true;
  for (const elem of arr) {
    sum = sum + elem;
  }
  subSum = sum / 2;
  if (sum % 2 === 0) {
    for (let i = 0; i < arr.length; i++) {
      let checkSum = arr[i];
      for (let j = 0; j < arr.length; j++) {
        if (checkSum > subSum) {
          checkSum = checkSum - arr[j];
        } else {
          checkSum = checkSum + arr[j];
        }
        if (checkSum === subSum) return true;
      }
    }
  }
  return false;
};
console.log(subArr([1, 5, 11, 5, 1, 1, 2]));
console.log(subArr([1, 5, 11, 5, 1, 1, 2, 1]));

//   let sum = 0;
//   for (x of arr) {
//     sum += x;
//   }
//   if (sum % 2 === 0) {
//     let subArrsum = sum / 2;
//     for (let i = 0; i < arr.length; i++) {
//       let total = arr[i];
//       for (let j = 0; j < arr.length; j++) {
//         if (i !== j) {
//           total += arr[j];
//         }
//         if (total > subArrsum) {
//           total -= arr[j];
//         }
//         if (total === subArrsum) {
//           return true;
//         }
//       }
//     }
//     return false;
//   }
//   return false;
// }
// console.log(isSubArrExist([1, 5, 11, 5, 1, 1]));

// const a = [1, 2, 3, 4, 4, 5];
// const b = [3, 4, 6, 7, 8];
// const unionOfTwo = (a, b) => {
//   let newArr = [];
//   let obj = {};
//   let obj1 = {};
//   let obj2 = {};
//   let result = [];
//   for (const elem of a) {
//     obj1[elem] = (obj1[elem] || 0) + 1;
//     if (obj1[elem] == 1) {
//       newArr.push(elem);
//     }
//   }
//   for (const elem of b) {
//     obj2[elem] = (obj2[elem] || 0) + 1;
//     if (obj2[elem] == 1) {
//       newArr.push(elem);
//     }
//   }
//   for (const elem of newArr) {
//     obj[elem] = (obj[elem] || 0) + 1;
//     if (obj[elem] == 1) {
//       result.push(elem);
//     }
//   }
//   return result;
// };
// console.log(unionOfTwo(a, b));

const a = [1, 2, 3, 4, 4, 5];
const b = [3, 4, 6, 7, 8];
const unionOfTwo = (a, b) => {
  let mergeArr = [...a, ...b];
  let obj = {};
  let resultArr = [];
  for (const elem of mergeArr) {
    obj[elem] = (obj[elem] || 0) + 1;
    if (obj[elem] == 1) resultArr.push(elem);
  }
  return resultArr;
};
console.log(unionOfTwo(a, b));

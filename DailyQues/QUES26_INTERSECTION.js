const a = [1, 2, 3, 4, 5];
const b = [4, 5, 6, 7];

// const intersection = (a, b) => {
//   let newArr = [];
//   for (let i = 0; i < a.length; i++) {
//     for (let j = 0; j < b.length; j++) {
//       if (a[i] === b[j]) {
//         newArr.push(a[i]);
//       }
//     }
//   }
//   return newArr;
// };
// console.log(intersection(a, b));

const intersection = (a, b) => {
  let obj = {};
  let arr = [];
  for (const elem of a) {
    obj[elem] = (obj[elem] || 0) + 1;
  }
  for (const elem of b) {
    if (obj[elem]) {
      arr.push(elem);
    }
  }
  return arr;
};
console.log(intersection(a, b));

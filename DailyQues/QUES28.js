// const nums = [4, 6, 10, 9, 13, 21, 3, 5, 6];
// const toBeDeleted = [4, 6, 9];
// const newArr = (nums, toBeDeleted) => {
//   let arr = [];
//   for (let i = 0; i < nums.length; i++) {
//     let flag = true;
//     for (j = 0; j < toBeDeleted.length; j++) {
//       if (nums[i] === toBeDeleted[j]) {
//         flag = false;
//         break;
//       }
//     }
//     if (flag) {
//       arr.push(nums[i]);
//     }
//   }
//   return arr;
// };
// console.log(newArr(nums, toBeDeleted));

const nums = [4, 6, 10, 9, 13, 21, 3, 5, 6];
const toBeDeleted = [4, 6, 9];
const newArr = (nums, toBeDeleted) => {
  let arr = [];
  let obj = {};
  for (const elem of toBeDeleted) {
    obj[elem] = (obj[elem] || 0) + 1;
  }
  console.log(obj);
  for (const elem of nums) {
    if (!obj[elem]) {
      arr.push(elem);
    }
  }
  return arr;
};
console.log(newArr(nums, toBeDeleted));

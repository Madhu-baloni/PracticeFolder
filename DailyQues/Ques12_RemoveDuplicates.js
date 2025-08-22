const arr = [2, 2, 5, 7, 9, 3, 4, 4];
const removeDuplicates = (arr) => {
  let obj = {};
  let Newarr = [];
  for (const elem of arr) {
    if (obj[elem]) {
      obj[elem]++;
    } else {
      obj[elem] = 1;
      Newarr.push(elem);
    }
  }
  return Newarr;
};
console.log(removeDuplicates(arr));

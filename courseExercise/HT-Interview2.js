function itemInCommon(array1, array2) {
  let obj = {};
  for (const elem of array1) {
    obj[arr1[elem]] = true;
  }
  console.log(obj);
  for (const elem in array2) {
    if (obj[array2[elem]]) return true;
  }
  return false;
}

let array1 = [1, 3, 5];
let array2 = [2, 4, 5];

console.log(itemInCommon(array1, array2));

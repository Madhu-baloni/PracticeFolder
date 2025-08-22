function itemInCommon(array1, array2) {
  for (let i = 0; i < array1.length; i++) {
    for (let j = 0; j < array2.length; j++) {
      if (array1[i] === array2[j]) return true;
    }
  }
  return false;
}

let array1 = [1, 3, 5];
let array2 = [2, 4, 5];

console.log(itemInCommon(array1, array2));

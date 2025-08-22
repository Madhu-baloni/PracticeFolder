const a = [1, 3, 7, 8];
const b = [2, 4, 5, 6];
const mergeTwo = (arr) => {
  let newArr = [];
  let i = 0;
  let j = 0;
  let n1 = a.length;
  let n2 = b.length;
  while (i < n1 && j < n2) {
    if (a[i] < b[j]) {
      newArr.push(a[i]);
      i++;
    } else {
      newArr.push(b[j]);
      j++;
    }
  }
  while (i < n1) {
    newArr.push(a[i]);
    i++;
  }
  while (j < n2) {
    newArr.push(b[j]);
    j++;
  }

  return newArr;
};
console.log(mergeTwo(a, b));

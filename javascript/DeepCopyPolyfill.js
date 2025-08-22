const recurFunc = (arr) => {
  const temp = [];
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      temp.push(recurFunc(arr[i]));
    } else {
      temp.push(arr[i]);
    }
  }
  return temp;
};

const arr = [1, 2, 3, 4, [5, 6, 7], 8];
const arr2 = recurFunc(arr);
arr2[4].push(20);
console.log(arr);
console.log(arr2);

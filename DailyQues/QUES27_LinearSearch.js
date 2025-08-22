const arr = [3, 2, 1, 6, 9, 10, 4];
const LinearSearch = (arr, targetElem) => {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === targetElem) {
      return true;
    }
  }
  return false;
};
console.log(LinearSearch(arr, -1));

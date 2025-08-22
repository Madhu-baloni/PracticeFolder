const arr = [1, 2, { type: "key" }, [3, [4, 5], 6], 7];
const newArr = [];
const flattenArr = (arr, newArr) => {
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      flattenArr(arr[i], newArr);
    } else {
      newArr.push(arr[i]);
    }
  }
  return newArr;
};
console.log(flattenArr(arr, newArr));

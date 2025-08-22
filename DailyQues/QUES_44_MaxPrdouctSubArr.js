const maxProductSubArr = (arr) => {
  if (arr.length === 0) return [0, 0];
  let maxProd = arr[0];
  let minProd = arr[0];
  let result = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < 0) {
      [maxProd, minProd] = [minProd, maxProd];
    }
    maxProd = Math.max(arr[i], maxProd * arr[i]);
    minProd = Math.min(arr[i], minProd * arr[i]);

    result = Math.max(result, maxProd);
  }
  return [minProd, result];
};
console.log(maxProductSubArr([-2, 6, -3, -10, 0, 2]));
console.log(maxProductSubArr([]));

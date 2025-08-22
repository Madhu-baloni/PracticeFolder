const ProductArr = (arr) => {
  let productArr = [];
  let productVal;
  let resVal = 1;
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (i === j) {
        continue;
      } else {
        productVal = arr[j];
        resVal = resVal * productVal;
      }
    }
    productArr.push(resVal);
    resVal = 1;
  }
  return productArr;
};
console.log(ProductArr([10, 3, 5, 6, 2]));
console.log(ProductArr([-2, 6, -3, -10, 0, 2]));

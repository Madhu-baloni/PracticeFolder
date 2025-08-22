const findThreeDistinct = (arr) => {
  let FirstMax = -Infinity;
  let SecondMax = -Infinity;
  let ThirdMax = -Infinity;
  let resultArr = [];
  if (arr.length === 0) return [];
  for (let i = 0; i < arr.length; i++) {
    if (FirstMax < arr[i]) {
      ThirdMax = SecondMax;
      SecondMax = FirstMax;
      FirstMax = arr[i];
    } else if (FirstMax > SecondMax && SecondMax < arr[i]) {
      ThirdMax = SecondMax;
      SecondMax = arr[i];
    } else if (SecondMax > ThirdMax && ThirdMax < arr[i]) {
      ThirdMax = arr[i];
    }
  }
  resultArr.push(FirstMax);
  if (FirstMax !== SecondMax && SecondMax !== -Infinity) {
    resultArr.push(SecondMax);
  }
  if (SecondMax !== ThirdMax && ThirdMax !== -Infinity) {
    resultArr.push(ThirdMax);
  }
  return resultArr;
};
console.log(findThreeDistinct([10, 4, 3, 50, 23, 90]));
console.log(findThreeDistinct([10, 9, 9]));
console.log(findThreeDistinct([10, 10, 10]));
console.log(findThreeDistinct([]));

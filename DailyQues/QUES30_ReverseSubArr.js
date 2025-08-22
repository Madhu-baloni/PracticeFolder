// Input: arr[] = [1, 2, 3, 4, 5], k = 3Output: [3, 2, 1, 5, 4]Explanation: First group consists of elements 1, 2, 3. Second group consists of 4,5.
const arr = [1, 2, 3, 4, 5];
const reverseSubArr = (arr, k) => {
  for (let i = 0; i < arr.length; i += k) {
    let start = i;
    let end = Math.min(i + k - 1, arr.length - 1);
    while (start < end) {
      [arr[start], arr[end]] = [arr[end], arr[start]];
      start++;
      end--;
    }
  }
  return arr;
};
console.log(reverseSubArr(arr, 3));

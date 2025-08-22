const arr = [1, 2, 3, 4, 5, 6, 7, 8];
const binarySearch = (arr, target) => {
  let start = 0;
  let end = arr.length - 1;
  while (start <= end) {
    let mid = Math.floor((start + end) / 2);
    if (target === arr[mid]) return mid;
    if (arr[mid] < target) {
      start = mid + 1;
    } else {
      end = mid;
    }
  }
  return -1;
};
console.log(binarySearch(arr, 11));

const arr = [5, 2, 4, 7, 1, 3, 2, 6];
const merge = (arr, start, mid, end) => {
  let temp = [];
  let i = start;
  let j = mid + 1;
  while (i <= mid && j <= end) {
    if (arr[i] <= arr[j]) {
      temp.push(arr[i]);
      i++;
    } else {
      temp.push(arr[j]);
      j++;
    }
  }
  while (i <= mid) {
    temp.push(arr[i]);
    i++;
  }
  while (j <= end) {
    temp.push(arr[j]);
    j++;
  }
  for (let k = 0; k < temp.length; k++) {
    arr[start + k] = temp[k];
  }
};

const mergeSort = (arr, start, end) => {
  if (start < end) {
    let mid = Math.floor((start + end) / 2);
    mergeSort(arr, start, mid);
    mergeSort(arr, mid + 1, end);
    merge(arr, start, mid, end);
  }
  return arr;
};
console.log(mergeSort(arr, 0, arr.length - 1));

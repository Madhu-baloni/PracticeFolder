function swap(array, firstIdx, secondIdx) {
  [array[firstIdx], array[secondIdx]] = [array[secondIdx], array[firstIdx]];
}
function pivot(array, pivotIdx = 0, endIdx = arr.length - 1) {
  let swapIdx = pivotIdx;
  for (let i = pivotIdx + 1; i <= endIdx; i++) {
    if (array[i] < array[pivotIdx]) {
      swapIdx++;
      swap(array, swapIdx, i);
    }
    swap(array, pivotIdx, swapIdx);
  }
  return swapIdx;
}
function quickSort(array, left = 0, right = array.length - 1) {
  if (left < right) {
    let pivotIdx = pivot(array, left, right);
    quickSort(array, left, pivotIdx);
    quickSort(array, pivotIdx + 1, right);
  }
  return array;
}

function test() {
  let myArray = [4, 6, 1, 7, 3, 2, 5];
  quickSort(myArray);
  console.log(myArray);
}

test();

/*
    EXPECTED OUTPUT:
    ----------------
    [ 1, 2, 3, 4, 5, 6 ]

*/

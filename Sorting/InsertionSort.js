const arr = [4, 2, 6, 5, 1, 3];
const insertionSort = (arr) => {
  for (let i = 1; i < arr.length; i++) {
    let j = i - 1;
    let curr = arr[i];
    while (j >= 0 && arr[j] > curr) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = curr;
  }
  //   let temp;
  //   for (let i = 1; i < arr.length; i++) {
  //     temp = arr[i];
  //     let j;
  //     for (j = i - 1; arr[j] > temp; j--) {
  //       arr[j + 1] = arr[j];
  //     }
  //     arr[j + 1] = temp;
  //   }
  return arr;
};

console.log(insertionSort(arr));

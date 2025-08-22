const arr = [1, 2, 3, 4, 5];
Array.prototype.print = function (arr) {
  let str = "";
  for (let i = 0; i < this.length; i++) {
    if (i == this.length - 1) {
      str += this[i];
    } else {
      str += this[i] + ",";
    }
  }
  return str;
};
console.log(arr.print());

// const arr = [1, 2, 3, 4, 5];
// Array.prototype.print = function() {
//     let str = "";
//     for (let i = this.length - 1; i >= 0; i--) {
//         str = this[i] + (i !== this.length - 1 ? ',' + str : str);  // Pre-concatenate
//     }
//     return str;
// }

// console.log(arr.print());  // Output: 1,2,3,4,5

//     *
//    * *
//   * * *
//  * * * *
// * * * * *
// * * * * *
//  * * * *
//   * * *
//    * *
//     *
const n = 5;
const patternPrint = (n) => {
  let str = "";
  for (let i = 1; i <= n; i++) {
    for (let j = n; j > i; j--) {
      str += " ";
    }
    for (let k = 1; k <= i; k++) {
      str += "*" + " ";
    }
    str += "\n";
  }
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j < i; j++) {
      str += " ";
    }
    for (let k = n; k >= i; k--) {
      str += "*" + " ";
    }

    str += "\n";
  }
  return str;
};
console.log(patternPrint(n));

//      *****
//     *****
//    *****
//   *****
//  *****

const n = 5;
const pattern = (n) => {
  let str = "";
  for (let i = 1; i <= n; i++) {
    for (let j = n; j >= i; j--) {
      str += " ";
    }
    for (let k = 1; k <= n; k++) {
      str += "*";
    }
    str += "\n";
  }
  return str;
};
console.log(pattern(n));

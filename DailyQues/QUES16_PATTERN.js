//     1
//    2 2
//   3 3 3
//  4 4 4 4
// 5 5 5 5 5
//  Number Triangle Pattern
const n = 5;
const Numtriangle = (n) => {
  let str = "";
  for (let i = 1; i <= n; i++) {
    for (let j = n; j > i; j--) {
      str += " ";
    }
    for (let k = 1; k <= i; k++) {
      str += i + " ";
    }
    str += "\n";
  }
  return str;
};
console.log(Numtriangle(n));

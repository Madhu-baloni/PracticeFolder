// * * * *
// * * *
// * *
// *
// * *
// * * *
// * * * *
const n = 4;
const pattern = (n) => {
  let str = "";
  for (let i = 1; i <= n; i++) {
    for (let j = n; j >= i; j--) {
      str += "*" + " ";
    }
    str += "\n";
  }
  for (let i = 2; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
      str += "*" + " ";
    }
    str += "\n";
  }
  return str;
};
console.log(pattern(n));

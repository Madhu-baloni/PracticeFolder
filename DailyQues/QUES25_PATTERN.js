const n = 4;
const patternPrint = (n) => {
  let str = "";
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= (n * 2); j++) {
      if (j == ((n * 2 - i) - i)) {
        str += " ";
      } else {
        str += j;
      }
    }
    str += "\n";
  }
  return str;
};
console.log(patternPrint(n));

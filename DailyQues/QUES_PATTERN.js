let str = "";
const printpattern = (n) => {
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      if (i == 1 || i == n || j == i || j == n || j == 1 || j == n - i + 1) {
        str += "*";
      } else {
        str += " ";
      }
    }
    str += "\n";
  }
  return str;
};
console.log(printpattern(5));

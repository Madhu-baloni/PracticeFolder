let str = "";
const partten = (n) => {
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j < n * 2; j++) {
      if (j == 1 || j == n * 2 - 1 || i == n) {
        str += "*";
      }
    }
    str += "\n";
  }
  return str;
};
console.log(partten(4));

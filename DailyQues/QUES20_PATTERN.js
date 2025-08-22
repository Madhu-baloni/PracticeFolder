// Square Fill Pattern
// * * * * *
// * * * * *
// * * * * *
// * * * * *

const n = 5;
const Numtriangle = (n) => {
  let str = "";
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      str += "*" + " ";
    }
    str += "\n";
  }

  return str;
};
console.log(Numtriangle(n));

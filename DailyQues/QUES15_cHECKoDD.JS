// Write a function that returns true if a given number is odd but without using any conditional statements (if, ?:, switch, &&, ||) or arithmetic operators like % (modulus) or / (division).
const oddCheck = (num) => {
  let flag = true;
  for (let i = 0; i <= num; i++) {
    flag = !flag;
  }
  return flag;
};
console.log(oddCheck(59));

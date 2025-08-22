//Normal function
// const factorail = (num) => {
//   let fact = 1;
//   if (num == 1 || num == 0) return 1;
//   for (let i = 2; i <= num; i++) {
//     fact = fact * i;
//   }
//   return fact;
// };
// console.log(factorail(5));

//Recurrsive functioin
const factorial = (n) => {
  if (n == 1 || n == 0) {
    return 1;
  }
  let fact = n * factorial(n - 1);
  return fact;
};
console.log(factorial(5));

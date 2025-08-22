//noraml function
// const fibSeries = (num) => {
//   let arr = [0, 1];
//   for (let i = 2; i < num; i++) {
//     let res = arr[i - 2] + arr[i - 1];
//     arr.push(res);
//   }
//   return arr;
// };
// console.log(fibSeries(6));

//recurssive function
const fibSeries = (num) => {
  if (num == 0) return 0;
  if (num === 1) return 1;
  let fibNum = fibSeries(num - 1) + fibSeries(num - 2);
  return fibNum;
};
console.log(fibSeries(6));

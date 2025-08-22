const str = "MaDhU";
const CountCapital = (str) => {
  let s = /[A-Z]/;
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i].match(s)) {
      count++;
    }
  }
  return count;
};
console.log(CountCapital(str));

//Count spaces
// const str = "Hello madhu how are you ";
// const CountCapital = (str : string) : number => {
//     let count = 0;
//     for(let i = 0; i < str.length; i++) {
//         if(str[i] == ' ') {
//             count++;
//         }
//     }
//     return count;
// }
// console.log(CountCapital(str));

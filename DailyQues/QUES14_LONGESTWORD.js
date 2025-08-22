const longestWord = (str) => {
  let str1 = "";
  let str2 = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      str1 += str[i];
    } else {
      if (str1.length > str2.length) {
        str2 = str1;
        str1 = "";
      } else {
        str1 = "";
      }
    }
  }
  if (str1.length >= str2.length) return str1;
  return str2;
};
console.log(longestWord("I Love program in javascript"));
console.log(longestWord("apple bat mango pear"));
console.log(longestWord("sky is blue"));
console.log(longestWord("hello"));

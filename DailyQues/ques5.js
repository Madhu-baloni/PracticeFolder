//Count Vowels
const str = "hello madhu how are you";
const v = "aeiouAEIOU";
const countVowels = (str) => {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    for (let j = 0; j < v.length; j++) {
      if (str[i] === v[j]) {
        count++;
      }
    }
  }
  return count;
};
console.log(countVowels(str));

const str = "Hello how are you?";
// Output: "you? are how Hello"
const reverseStr = (str) => {
  let word = "";
  let arr = [];
  for (let i = 0; i < str.length; i++) {
    if (str[i] == " ") {
      arr.push(word);
      word = "";
    } else {
      word += str[i];
    }
  }
  if (word.length > 0) {
    arr.push(word);
  }
  let end = arr.length - 1;
  let start = 0;
  while (start < end) {
    [arr[start], arr[end]] = [arr[end], arr[start]];
    start++;
    end--;
  }
  return arr.join(" ");
};
console.log(reverseStr(str));

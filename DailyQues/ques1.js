const str = "madhu";
const reversestr = (str) => {
  let s = str.split("");
  let start = 0;
  let end = s.length - 1;
  while (start < end) {
    [s[start], s[end]] = [s[end], s[start]];
    start++;
    end--;
  }
  return s.join("");
};
console.log(reversestr(str));

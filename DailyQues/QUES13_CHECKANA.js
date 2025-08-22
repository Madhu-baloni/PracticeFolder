const checkAnagram = (a, b) => {
  if (a.length !== b.length) return false;
  let obj = {};
  for (const char of a) {
    obj[char] = (obj[char] || 0) + 1;
  }
  for (const char of b) {
    if (!obj[char]) return false;
    obj[char]--;
  }
  return true;
};
console.log(checkAnagram("madam", "mdaam"));
console.log(checkAnagram("listen", "silent"));
console.log(checkAnagram("hello", "elho"));

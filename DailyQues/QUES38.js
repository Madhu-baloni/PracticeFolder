const longestStr = (arr) => {
  let a = "";
  let b = "";
  let len = 0;
  let maxLen = 0;
  for (let i = 0; i < arr.length; i++) {
    len = arr[i].length;
    a += arr[i];
    if (len > maxLen) {
      maxLen = len;
      len = 0;
      b = a;
      a = "";
    }
  }
  return b;
};
console.log(longestStr(["short", "longer", "longest"]));
console.log(longestStr(["hi", "size", "honey"]));
console.log(
  longestStr(["hello", "goodbye", "supercalifragilisticexpialidocious"])
);
console.log(longestStr(["same", "size", "test"]));

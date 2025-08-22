// Check Palindrome

const checkPalindrome = (str) => {
  if (str.length === 0) return false;
  let start = 0;
  let end = str.length - 1;
  while (start < end) {
    if (str[start] === str[end]) {
      start++;
      end--;
    } else {
      return false;
    }
  }
  return true;
};
console.log(checkPalindrome("madhu"));
console.log(checkPalindrome("madam"));

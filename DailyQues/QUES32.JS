// Given a string containing ‘(‘, ‘)’, ‘{‘, ‘}’, ‘[‘ and ‘]’, determine if the input string is valid.
const validParaenthsis = (str) => {
  const obj = {
    "{": "}",
    "[": "]",
    "(": ")",
  };
  let stack = [];
  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (char == "{" || char == "[" || char == "(") {
      stack.push(char);
    } else if (char == "}" || char == "]" || char == ")") {
      if (stack.length === 0 || obj[stack.pop()] !== char) {
        return false;
      }
    }
  }
  console.log(stack);
  return stack.length == 0;
};
console.log(validParaenthsis("{}[]()"));
console.log(validParaenthsis(""));

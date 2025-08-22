const cache = {};
const memoizedFunc = (fn) => {
  return function (...args) {
    const key = args.join("_");
    if (cache[key] !== undefined) {
      console.log("Fetching from cache:", key);
      return cache[key];
    }
    let result = fn(...args);
    cache[key] = result;
    return result;
  };
};

const add = (a, b) => a + b;
const memoizedAdd = memoizedFunc(add);
console.log(memoizedAdd(1, 2));
console.log(memoizedAdd(1, 2));

// pipe
function double(num) {
  return num * 2;
}
function addOne(num) {
  return num + 1;
}
function pipe(...funs) {
  return (x) => funs.reduce((result, nextFun) => nextFun(result), x);
}

console.log(pipe(double, addOne)(5)); // 11
console.log(pipe(double, addOne)(10)); // 21
console.log(pipe(double, addOne)(3)); // 7

// compose
function compose(...funs) {
  return (x) => funs.reduceRight((result, nextFun) => nextFun(result), x);
}

console.log(compose(double, addOne)(5)); // 12
console.log(compose(double, addOne)(10)); // 22
console.log(compose(double, addOne)(3)); // 8

// currying
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      return function (...args2) {
        return curried.apply(this, args.concat(args2));
      };
    }
  };
}

let curriedSum = curry((a, b, c) => a + b + c);

console.log(curriedSum(1)(2)(3)); // 6
console.log(curriedSum(10)(5)(1)); // 16
console.log(curriedSum(3)(3)(3)); // 9

// partial
function partial(fn, ...presetArgs) {
  return function (...args) {
    return fn.apply(this, [...presetArgs, ...args]);
  };
}

let partialSum = partial((a, b, c) => a + b + c, 10);
console.log(partialSum(10, 20)); // 40
console.log(partialSum(5, 5)); // 20

let partialSum2 = partial((a, b, c) => a + b + c, 10, 20);
console.log(partialSum2(1)); // 31

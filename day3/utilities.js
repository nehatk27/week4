// ============== chunk ==============
function chunk(array, size) {
  if (size <= 0) {
    throw new Error('Size must be greater than 0');
  }

  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

// const data = [1, 2, 3, 4, 5, 6, 7, 8];
// console.log('Original array: ', data);
// console.log('Chunked array:', chunk(data, 3));

// ============== zip ==============
function zip(...arrays) {
  for (const arr of arrays) {
    if (!Array.isArray(arr)) {
      throw new Error('All arguments must be arrays');
    }
  }
  const minLength = Math.min(...arrays.map((arr) => arr.length));
  return Array.from({ length: minLength }, (_, i) => arrays.map((arr) => arr[i]));
}

// const names = ['Alice', 'Bob', 'Charlie'];
// const scores = [85, 92, 78, 45];
// console.log('Zipping: ', zip(names, scores));

// ============== groupBy ==============
function groupBy(arr, keyFn) {
  if (!Array.isArray(arr)) {
    throw new Error('First argument must be an array');
  }

  if (typeof keyFn !== 'function') {
    throw new Error('Second argument must be a function');
  }

  const result = {};
  for (const item of arr) {
    const key = keyFn(item);
    if (!result[key]) result[key] = [];
    result[key].push(item);
  }
  return result;
}

// const words = ['apple', 'bat', 'banana', 'cat', 'dog'];
// const groupedByLength = groupBy(words, (word) => word.length);
// console.log(groupedByLength);

// ============== pipe ==============
function pipe(...funs) {
  if (funs.length === 0) {
    throw new Error('pipe requires at least one function');
  }

  for (const fn of funs) {
    if (typeof fn !== 'function') {
      throw new Error('All arguments passed to pipe must be a function.');
    }
  }
  return (x) => funs.reduce((result, nextFun) => nextFun(result), x);
}

// const double = (num) => num * 2;
// const addOne = (num) => num + 1;
// console.log(pipe(double, addOne)(5)); // 11
// console.log(pipe(double, addOne)(10)); // 21
// console.log(pipe(double, addOne)(3)); // 7

// ============== compose ==============
function compose(...funs) {
  if (funs.length === 0) {
    throw new Error('compose requires atleast one function');
  }

  for (const fn of funs) {
    if (typeof fn !== 'function') {
      throw new Error('All arguments must be functions');
    }
  }

  return (x) => funs.reduceRight((result, nextFun) => nextFun(result), x);
}

// console.log(compose(double, addOne)(5)); // 12
// console.log(compose(double, addOne)(10)); // 22
// console.log(compose(double, addOne)(3)); // 8

// ============== currying ==============
function curry(fn) {
  if (typeof fn !== 'function') {
    throw new Error('Target must be a function');
  }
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

// let curriedSum = curry((a, b, c) => a + b + c);

// console.log(curriedSum(1)(2)(3)); // 6
// console.log(curriedSum(10)(5)(1)); // 16
// console.log(curriedSum(3)(3)(3)); // 9

// ============== partial ==============
function partial(fn, ...presetArgs) {
  if (typeof fn !== 'function') {
    throw new Error('First argument must be a function');
  }
  return function (...args) {
    return fn.apply(this, [...presetArgs, ...args]);
  };
}

// let partialSum = partial((a, b, c) => a + b + c, 10);
// console.log(partialSum(10, 20)); // 40
// console.log(partialSum(5, 5)); // 20

// let partialSum2 = partial((a, b, c) => a + b + c, 10, 20);
// console.log(partialSum2(1)); // 31

module.exports = { chunk, zip, groupBy, pipe, compose, curry, partial };

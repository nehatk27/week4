const { chunk, zip, groupBy, pipe, compose, curry, partial } = require('./utilities');

describe('chunk', () => {
  test('happy path: should split an array into even chunks of the specified size', () => {
    const result = chunk([1, 2, 3, 4, 5, 6, 7, 8], 3);
    expect(result).toEqual([
      [1, 2, 3],
      [4, 5, 6],
      [7, 8],
    ]);
    expect(result).toHaveLength(3);
  });

  test('edge case: should return an empty array when given an empty array', () => {
    const result = chunk([], 3);
    expect(result).toEqual([]);
  });

  test('error case: should gracefully handle or guard against a chunk size of 0', () => {
    expect(() => chunk([1, 2, 3], 0)).toThrow('Size must be greater than 0');
  });
});

describe('zip', () => {
  test('happy path: should compine multiple arrays of equal length into pairs', () => {
    const names = ['Alice', 'Bob', 'Charlie'];
    const scores = [85, 92, 78];
    const result = zip(names, scores);
    expect(result).toEqual([
      ['Alice', 85],
      ['Bob', 92],
      ['Charlie', 78],
    ]);
    expect(names).toContain('Charlie');
  });

  test('edge case: should handle arrays of mismatched lengths by truncation', () => {
    const names = ['Alice', 'Bob', 'Charlie'];
    const scores = [85, 92];
    const result = zip(names, scores);
    expect(result).toEqual([
      ['Alice', 85],
      ['Bob', 92],
    ]);
  });

  test('error case: should throw an error if inputs are not arrays', () => {
    expect(() => zip('hello', 123)).toThrow('All arguments must be arrays');
  });
});

describe('groubBy', () => {
  test('happy path: should group elements by the result of the key function', () => {
    const words = ['apple', 'bat', 'banana', 'cat', 'dog'];
    const groupedByLength = groupBy(words, (word) => word.length);
    expect(groupedByLength).toEqual({
      3: ['bat', 'cat', 'dog'],
      5: ['apple'],
      6: ['banana'],
    });
  });

  test('edge case: should return an empty object when given an empty array', () => {
    const result = groupBy([], (word) => word.length);
    expect(result).toEqual({});
  });

  test('error case: should throw an error if the first argument is not an array', () => {
    expect(() => groupBy('apple', (word) => word.length)).toThrow(
      'First argument must be an array'
    );
  });

  test('error case2: should throw an error if the second argument is not a function', () => {
    expect(() => groupBy(['apple'], null)).toThrow('Second argument must be a function');
  });
});

const double = (num) => num * 2;
const addOne = (num) => num + 1;
const addFloat = (num) => num + 0.1;

describe('pipe', () => {
  test('happy path: should pass a value through functions from left to right', () => {
    const result = pipe(double, addOne)(5);
    expect(result).toBe(11);
  });

  test('edge case: should accurately handle floating point numbers using toBeCloseTo', () => {
    const result = pipe(addFloat)(0.2);
    expect(result).toBeCloseTo(0.3, 5);
  });

  test('error case: should throw an error if there are no functions', () => {
    expect(() => pipe()(5)).toThrow('pipe requires at least one function');
  });

  test('error case2: should throw an error if an argument is not a function', () => {
    expect(() => pipe(double, 'not a fn')(5)).toThrow(
      'All arguments passed to pipe must be a function'
    );
  });
});

describe('compose', () => {
  test('happy path: should pass a value through functions from right to left', () => {
    const result = compose(double, addOne)(5);
    expect(result).toBe(12);
  });

  test('edge case: should accurately handle floating point numbers using toBeCloseTo', () => {
    const result = compose(addFloat)(0.2);
    expect(result).toBeCloseTo(0.3, 5);
  });

  test('error case: should throw an error if there are no functions', () => {
    expect(() => compose()()).toThrow('compose requires atleast one function');
  });

  test('error case2: should throw an error if an argument is not a function', () => {
    expect(() => compose(double, 'not a fn')(5)).toThrow('All arguments must be functions');
  });
});

describe('curry', () => {
  const sumThree = (a, b, c) => a + b + c;
  const isEven = (num) => num % 2 === 0;

  test('happy path: should correctly curry a function and accept arguments sequentially', () => {
    const curriedSum = curry(sumThree);
    expect(curriedSum(1)(2)(3)).toBe(6);
    expect(curriedSum(10)(5)(1)).toBe(16);
  });

  test('edge case: should evaluate to truthy or falsy values upon execution completed', () => {
    const curriedEven = curry(isEven);
    expect(curriedEven(4)).toBeTruthy();
    expect(curriedEven(5)).toBeFalsy();
  });

  test('error case: should throw an error if input target is not a function', () => {
    expect(() => curry(null)).toThrow('Target must be a function');
  });
});

describe('partial', () => {
  const sumThree = (a, b, c) => a + b + c;

  test('happy path: should partially apply arguments to a function', () => {
    const partialSum = partial(sumThree, 10);
    expect(partialSum(10, 20)).toBe(40);

    const partialSum2 = partial(sumThree, 10, 20);
    expect(partialSum2(1)).toBe(31);
  });

  test('edge case: should execute cleanly even if no preset arguments are provided', () => {
    const partialWithNoPresets = partial(sumThree);
    expect(partialWithNoPresets(1, 2, 3)).toBe(6);
  });

  test('error case: should throw an error if first argument is not a function', () => {
    expect(() => partial('not a function', 10)).toThrow('First argument must be a function');
  });
});

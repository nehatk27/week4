const {
  fetchJSON,
  HttpError,
  debounce,
  memoize,
  fetchWithTimeout,
} = require('./asyncTest-and-timerMocks');

describe('fetchJSON with jest.spyOn()', () => {
  let fetchSpy;

  beforeEach(() => {
    fetchSpy = jest.spyOn(global, 'fetch');
  });

  afterEach(() => {
    fetchSpy.mockRestore();
  });

  test('success path: should return parsed json data when response is ok', async () => {
    const fakeData = { id: 1, name: 'Neha' };
    fetchSpy.mockResolvedValue({
      ok: true,
      json: async () => fakeData,
    });

    const result = await fetchJSON('https://jsonplaceholder.typicode.com/posts');
    expect(result).toEqual(fakeData);
    expect(fetchSpy).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/posts');
  });

  test('HTTP error path: should throw HttpError if response.ok is false', async () => {
    fetchSpy.mockResolvedValue({
      ok: false,
    });

    await expect(fetchJSON('https://jsonplaceholder.typicode.com/posts')).rejects.toThrow(
      'http error.'
    );
  });
});

// =========== useFakeTimers() on debounce =====================
describe('debounce with jest.useFakeTimers()', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers(); // Restores original behavior
  });

  test('should fire once after delay', async () => {
    const mockFn = jest.fn();
    const debouncedSearch = debounce(mockFn, 500);
    for (let i = 0; i < 10; i++) {
      debouncedSearch();
    }

    expect(mockFn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(500);
    expect(mockFn).toHaveBeenCalledTimes(1);
  });
});

// ============== memoize ==============
describe('memoize', () => {
  test('should cache repeated inputs', async () => {
    const mockFn = jest.fn((x) => x * 2);
    const memoizedFn = memoize(mockFn);

    memoizedFn(3);
    memoizedFn(3);
    memoizedFn(3);
    memoizedFn(3);
    expect(mockFn).toHaveBeenCalledTimes(1);

    memoize(mockFn(8));
    expect(mockFn).toHaveBeenCalledTimes(2);
  });
});

// ================= abort controller ==================
describe('abortcontroller', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers(); // Restores original behavior
  });

  test('should.. ', () => {
    const abortSpy = jest.spyOn(AbortController.prototype, 'abort');
    fetchWithTimeout('https://jsonplaceholder.typicode.com/posts', 3000);
    expect(abortSpy).not.toHaveBeenCalled();

    jest.advanceTimersByTime(3000);
    expect(abortSpy).toHaveBeenCalledTimes(1);
    abortSpy.mockRestore();
  });
});

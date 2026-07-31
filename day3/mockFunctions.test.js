const { describe, mock, expectFailure } = require('node:test');
const { EventEmitter, fetchJSON, HttpError, executeWithRetry } = require('./mockFunctions');

describe('EventEmitter tests', () => {
  // testing on() and emit()
  test('should trigger the listener with correct arguments when an event is emitted', () => {
    const emitter = new EventEmitter();
    const mockListener = jest.fn();
    emitter.on('greet', mockListener);
    emitter.emit('greet', 'hello', 'world');

    expect(mockListener).toHaveBeenCalled();
    expect(mockListener).toHaveBeenCalledTimes(1);
    expect(mockListener).toHaveBeenCalledWith('hello', 'world');
  });

  // testing off()
  test('should not trigger the listener after it has been removed with off() ', () => {
    const emitter = new EventEmitter();
    const mockListener = jest.fn();

    emitter.on('ping', mockListener);
    emitter.off('ping', mockListener);
    emitter.emit('ping');

    expect(mockListener).not.toHaveBeenCalled();
  });

  // testing once()
  test('should only trigger the listener one time even if emitted multiple times', () => {
    const emitter = new EventEmitter();
    const mockListener = jest.fn();

    emitter.once('click', mockListener);
    emitter.emit('click', 'first');
    emitter.emit('click', 'second');
    emitter.emit('click', 'third');

    expect(mockListener).toHaveBeenCalledTimes(1);
    expect(mockListener).toHaveBeenCalledWith('first');
    expect(mockListener).not.toHaveBeenCalledWith('second');
  });
});

// =============== fetch JSON ===================

describe('fetchJSON with jest.spyOn()', () => {
  let fetchSpy;

  beforeEach(() => {
    fetchSpy = jest.spyOn(global, 'fetch'); // Attach a spy to global.fetch
  });

  afterEach(() => {
    fetchSpy.mockRestore(); // Remove the mock and restore the real global.fetch so other files/tests aren't affected by our fakes.
  });

  test('success path: should return parsed json data when response is ok', async () => {
    const fakeData = { id: 1, name: 'Neha' };
    fetchSpy.mockResolvedValue({
      ok: true,
      json: async () => fakeData, // nested async function returning our data
    });

    const result = await fetchJSON('https://jsonplaceholder.typicode.com/posts');
    expect(result).toEqual(fakeData);
    expect(fetchSpy).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/posts');
  });

  // HTTP Error (ok = false)
  test('HTTP error path: should throw HttpError if response.ok is false', async () => {
    fetchSpy.mockResolvedValue({
      ok: false,
    });

    await expect(fetchJSON('https://jsonplaceholder.typicode.com/posts')).rejects.toThrow(
      'http error.'
    );
    await expect(fetchJSON('https://jsonplaceholder.typicode.com/posts')).rejects.toBeInstanceOf(
      HttpError // Optional extra check: Verify it is an instance of the custom HttpError class
    );
  });

  // Network Failure (Rejects completely)
  test('network failure path: should crash/reject if fetch fails completely', async () => {
    fetchSpy.mockRejectedValue(new Error('Failed to fetch'));

    await expect(fetchJSON('https://jsonplaceholder.typicode.com/posts')).rejects.toThrow(
      'Failed to fetch'
    );
  });
});

describe('Retry logic with mockImplementationOnce()', () => {
  test('shoud retry the action if the first call fails and succeed on the second call', async () => {
    const mockAction = jest.fn();
    mockAction.mockImplementationOnce(() => {
      throw new Error('network timeout error');
    });
    mockAction.mockImplementationOnce(() => {
      return 'Success Data';
    });

    const result = await executeWithRetry(mockAction);
    expect(result).toBe('Success Data');
    expect(mockAction).toHaveBeenCalledTimes(2);
  });
});

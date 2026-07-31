class HttpError extends Error {
  constructor(message) {
    super(message);
  }
}

async function fetchJSON(url, options) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new HttpError('http error.');
  }
  return await response.json();
}

// =============== debounce ==================
function debounce(func, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// ======================= memoize =======================
function memoize(fn) {
  const cache = new Map();

  return function (input) {
    if (cache.has(input)) {
      return cache.get(input);
    }

    const result = fn(input);
    cache.set(input, result);
    return result;
  };
}

//  ================ abortcontroller ===================

async function fetchWithTimeout(url, duration) {
  const controller = new AbortController();
  const signal = controller.signal;

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, duration);

  try {
    const response = await fetch(url, signal);
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}
module.exports = { fetchJSON, HttpError, debounce, memoize, fetchWithTimeout };

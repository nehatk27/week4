class EventEmitter {
  constructor() {
    this.events = {};
  }

  //  Save a listener function under an event name
  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
  }

  // Loop through and execute all stored listeners for an event
  emit(event, ...args) {
    if (!this.events[event]) return;
    [...this.events[event]].forEach((listener) => listener(...args));
  }

  // Remove a specific listener from the array
  off(event, listener) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter((l) => l !== listener);
  }

  once(event, listener) {
    const wrapper = (...args) => {
      this.off(event, wrapper); // remove after first execution
      listener(...args);
    };

    this.on(event, wrapper);
  }
}

//  ====== fetchJSON ======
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

// retry logic:
async function executeWithRetry(actionFn) {
  try {
    return await actionFn();
  } catch (error) {
    console.log('First attempt failed . Retrying once..');
    return await actionFn();
  }
}

module.exports = { EventEmitter, fetchJSON, HttpError, executeWithRetry };

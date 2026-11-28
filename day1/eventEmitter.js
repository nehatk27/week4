class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
  }

  emit(event, ...args) {
    if (!this.events[event]) return;
    [...this.events[event]].forEach((listener) => listener(...args)); // Fire specific event listeners

    if (event !== "*" && this.events["*"]) // Wildcard: Fire on every event
    {
      [...this.events["*"]].forEach((listener) => listener(event, ...args));
    }
  }

  off(event, listener) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(
      (l) => l !== listener && l.originalListener !== listener,
    );
  }

  once(event, listener) {
    const wrapper = (...args) => {
      this.off(event, wrapper); // remove after first execution
      listener(...args);
    };

    wrapper.originalListener = listener;
    this.on(event, wrapper);
  }
}

class UserStore extends EventEmitter {
  constructor() {
    super();
    this.users = [];
  }

  addUser(user) {
    this.users.push(user);
    this.emit("userAdded", user);
  }

  removeUser(id) {
    this.users = this.users.filter((u) => u.id !== id);
    this.emit("userRemoved", id);
  }

  updateUser(id, updateData) {
    this.users = this.users.map((u) =>
      u.id === id ? { ...u, ...updateData } : u,
    );
    this.emit("userUpdated", id, updateData);
  }
}

const store = new UserStore();

// Test Wildcard Tracker
store.on("*", (eventName, ...args) => {
  console.log(`[WILDCARD LOG] Event "${eventName}" fired with data:`, args);
});

// Test Standard 'on' Listener
store.on("userAdded", (user) => {
  console.log(`Notification: Welcome ${user.name}!`);
});

// Test 'once' Listener
store.once("userUpdated", (id, data) => {
  console.log(`Alert: First profile update detected for ID ${id}!`);
});

//  --- Triggering Events ---
store.addUser({ id: 1, name: "Alice" });
store.updateUser(1, { name: "Alicia" });
store.updateUser(1, { name: "Ally" });
store.removeUser(1);

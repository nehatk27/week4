function storageManager() {
  function get(key) {
    const sessionData = sessionStorage.getItem(key);
    if (!sessionData) return null;

    try {
      const parsedData = JSON.parse(sessionData);
      if (parsedData.expiry && Date.now() > parsedData.expiry) {
        deleteKey(key);
        return null;
      }
      return parsedData.value;
    } catch (e) {
      return sessionData;
    }
  }

  function set(key, value, ttl) {
    const expiry = ttl ? Date.now() + ttl : null;
    const item = {
      value: value,
      expiry: expiry,
    };
    sessionStorage.setItem(key, JSON.stringify(item));
  }

  function deleteKey(key) {
    sessionStorage.removeItem(key);
  }

  function clear() {
    sessionStorage.clear();
  }

  return { get, set, deleteKey, clear };
}

let s1 = storageManager();

// localStorage
localStorage.setItem("myData", "Local storage item");
const item = localStorage.getItem("myData");

if (item) {
  console.log("Local Storage Value:", item);
}

// sessionStorage

const existingSessionData = sessionStorage.getItem("mySessionData");

if (existingSessionData) {
  console.log(
    "Session Storage item already exists in this tab:",
    existingSessionData,
  );
} else {
  const userInput = prompt(
    "Enter a unique secret for this specific browser tab:",
  );
  sessionStorage.setItem("mySessionData", userInput);
  console.log("Saved new session item for this tab:", userInput);
}
// sessionStorage.clear();

// ttl
s1.set("myToken", "SuperSecret123", 2000);
console.log("TTL Immediate read:", s1.get("myToken"));

setTimeout(() => {
  console.log("TTL Read after 3 seconds:", s1.get("myToken"));
}, 3000);

// IndexedDB
let openRequest = indexedDB.open("UserDB", 1);

openRequest.onupgradeneeded = function () {
  console.log("database initialized or upgraded.");
  let db = openRequest.result;
  if (!db.objectStoreNames.contains("users")) {
    db.createObjectStore("users", { keyPath: "id", autoIncrement: true });
  }
};

openRequest.onerror = () => {
  console.error("Error opening database", openRequest.error);
};

openRequest.onsuccess = () => {
  console.log("Database opened successfully");

  let db = openRequest.result;
  const transaction = db.transaction("users", "readwrite");
  const store = transaction.objectStore("users");

  const addRequest = store.add({ name: "Neha", email: "neha@gmail.com" });

  addRequest.onsuccess = (event) => {
    console.log("Record added successfully");

    const generatedId = event.target.result;
    console.log("Generated Auto-Increment ID is:", generatedId);

    const getRequest = store.get(generatedId);
    getRequest.onsuccess = () => {
      console.log("Record retrieved:", getRequest.result);
    };
  };

  transaction.oncomplete = () => {
    console.log("Transaction fully finished. Closing DB link.");
    db.close();
  };
};

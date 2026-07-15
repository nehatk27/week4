const registerServiceWorker = async () => {
  if ("serviceWorker" in navigator) {
    try {
      const registration = await navigator.serviceWorker.register("sw.js");
      console.log(
        "service worker successfully registered with scope:",
        registration.scope,
      );
    } catch (err) {
      console.error("Service worker registration failed:", err);
    }
  }
};

registerServiceWorker();

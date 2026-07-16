let deferredPrompt;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return; 

  deferredPrompt.prompt();

  const outcome = await deferredPrompt.userChoice;
  console.log(`User response to install: ${outcome}`);
  
  deferredPrompt = null; 
  installBtn.hidden = true;
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js")
    .then(() => console.log("Service Worker Registered"))
    .catch((err) => console.error("Service Worker Failed", err));
}

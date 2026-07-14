// =========== clipboard ==========
const text = document.getElementById("text");
const copyBtn = document.getElementById("copyBtn");
const pasteBtn = document.getElementById("pasteBtn");

copyBtn.addEventListener("click", () => {
  navigator.clipboard
    .writeText(text.innerText)
    .then(() => (copyBtn.innerText = "text copied!"))
    .catch((err) => console.log(err));
});

pasteBtn.addEventListener("click", () => {
  navigator.clipboard
    .readText()
    .then((result) => alert(result))
    .catch((err) => console.log(err));
});

// =========== Request Permission for desktop notifications =========
const notifyBtn = document.getElementById("notifyBtn");
const submitBtn = document.getElementById("submitBtn");
const inputText = document.getElementById("inputText");

function notifyMsg() {
  if (!window.Notification) {
    console.log("Browser does not support notifications!");
  } else {
    if (Notification.permission === "granted") {
      let notify = new Notification("Hii there!", {
        body: "How are you doing?",
      });
    } else {
      Notification.requestPermission()
        .then(function (p) {
          if (p === "granted") {
            let notify = new Notification("Hii there!", {
              body: `Name: ${inputText.value}`,
            });
          } else {
            console.log("User blocked notifications.");
          }
        })
        .catch((err) => console.log(err));
    }
  }
}

function submitFormNotify() {
  if (!window.Notification) {
    console.log("Browser does not support notifications!");
  } else {
    if (Notification.permission === "granted") {
      let notify = new Notification("From submitted", {
        body: `Name: ${inputText.value}`,
      });
    } else {
      Notification.requestPermission()
        .then(function (p) {
          if (p === "granted") {
            let notify = new Notification("From submitted", {
              body: "How are you doing?",
            });
          } else {
            console.log("User blocked notifications.");
          }
        })
        .catch((err) => console.log(err));
    }
  }
}

notifyBtn.addEventListener("click", notifyMsg);
submitBtn.addEventListener("click", submitFormNotify);

// ============== Geolocation  ===================
const detectLocationBtn = document.getElementById("detectLocationBtn");

async function detectCity() {
  const cityInput = document.getElementById("city");

  if (!navigator.geolocation) {
    cityInput.placeholder = "Geolocation not supported!";
    return;
  }

  cityInput.placeholder = "Locating...";

  navigator.geolocation.getCurrentPosition(async (position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    try {
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}`,
      );

      if (response.status == 200) {
        const data = await response.json();
        console.log(data.city);
        cityInput.value = data.city;
      } else {
        cityInput.placeholder = "Error fetching city";
      }
    } catch (e) {
      console.error("Geolocatioon error:", e);
      cityInput.placeholder = "Location access denied";
    }
  });
}

detectLocationBtn.addEventListener("click", detectCity);

// ======= share button ======

const shareBtn = document.querySelector("#shareBtn");

shareBtn.addEventListener("click", async () => {
  const shareData = {
    title: document.title,
    text: "Checkout this page",
    url: window.location.href, // grabs the current url
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (err) {
      if (err.name !== "AbortError") {
        console.log("Error sharing:", err);
      }
    }
  } else {
    try {
      await navigator.clipboard.writeText(shareData.url);

      const originalText = shareBtn.textContent;
      shareBtn.textContent = "Link copied!";

      setTimeout(() => {
        shareBtn.textContent = originalText;
      }, 2000);
    } catch (err) {
      console.log("Could not copy text to clipboard: ", err);
      alert(
        "Sharing not suppported on this browser. Please copy the URL manually!",
      );
    }
  }
});

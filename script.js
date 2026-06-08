// Set this to the date and time the trip departs.
const DEPARTURE_DATE = new Date("2026-07-15T08:00:00");

function updateCountdown() {
  const now = new Date();
  const diff = DEPARTURE_DATE - now;

  const els = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds"),
  };

  if (diff <= 0) {
    els.days.textContent = "00";
    els.hours.textContent = "00";
    els.minutes.textContent = "00";
    els.seconds.textContent = "00";
    document.querySelector(".eyebrow").textContent = "They're off! Bon voyage 🎉";
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  els.days.textContent = String(days).padStart(2, "0");
  els.hours.textContent = String(hours).padStart(2, "0");
  els.minutes.textContent = String(minutes).padStart(2, "0");
  els.seconds.textContent = String(seconds).padStart(2, "0");
}

function renderGallery() {
  const gallery = document.getElementById("gallery");

  if (!GALLERY_IMAGES.length) {
    gallery.innerHTML = '<p class="gallery-empty">No photos added yet — drop some into the images/ folder and list them in messages.js.</p>';
    return;
  }

  gallery.innerHTML = GALLERY_IMAGES.map(
    (src) => `<img src="${src}" alt="A travel memory" loading="lazy" />`
  ).join("");
}

function renderMessages() {
  const wall = document.getElementById("messageWall");
  wall.innerHTML = "";

  FAREWELL_MESSAGES.forEach((entry) => {
    const card = document.createElement("div");
    card.className = "message-card";

    const text = document.createElement("p");
    text.textContent = entry.text;

    const signature = document.createElement("span");
    signature.className = "signature";
    signature.textContent = `— ${entry.name}`;

    card.appendChild(text);
    card.appendChild(signature);
    wall.appendChild(card);
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);
renderGallery();
renderMessages();

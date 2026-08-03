const config = window.invitationConfig || {};

function formatDate(date) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatWeekday(date) {
  return new Intl.DateTimeFormat("en", {
    weekday: "long",
  }).format(date);
}

function formatTime(date) {
  return new Intl.DateTimeFormat("en", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

function renderPage() {
  const eventDate = new Date(config.eventDate || "2026-07-03T20:34");
  const location = config.location || "Secunderabad";
  const countdownHeading =
    config.countdownHeading || "The Big Day is Almost Here";

  document.getElementById("heroSubtitle").textContent =
    config.heroSubtitle || "You are warmly invited to celebrate";
  document.getElementById("heroTitle").textContent =
    config.heroTitle || config.coupleNames || "Ravi & Ananya";
  document.getElementById("heroDate").textContent =
    config.heroDateLabel ||
    `${formatWeekday(eventDate)} • ${formatDate(eventDate)} • ${location}`;
  document.getElementById("heroMessage").textContent =
    config.heroMessage ||
    "With hearts full of joy, we invite you to join us as we begin this beautiful chapter together.";

  document.getElementById("haldiTitle").textContent =
    config.haldiTitle || "Haldhi";
  document.getElementById("haldiDate").textContent =
    config.haldiTime || `${formatDate(eventDate)} • 9:00 AM`;
  document.getElementById("haldiLocation").textContent =
    config.locations?.haldi || location;
  document.getElementById("haldiMapLink").href =
    config.mapLinks?.haldi ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  document.getElementById("oduguTitle").textContent =
    config.oduguTitle || "Odugu";
  document.getElementById("oduguDate").textContent =
    config.oduguTime || `${formatDate(eventDate)} • 6:00 PM`;
  document.getElementById("oduguLocation").textContent =
    config.locations?.odugu || location;
  document.getElementById("oduguMapLink").href =
    config.mapLinks?.odugu ||
    config.mapLinks?.wedding ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  document.getElementById("weddingTitle").textContent =
    config.weddingTitle || "Wedding";
  document.getElementById("weddingDate").textContent =
    config.weddingTime ||
    `${formatDate(eventDate)} • Muhurtham ${formatTime(eventDate)}`;
  document.getElementById("weddingLocation").textContent =
    config.locations?.wedding || location;
  document.getElementById("weddingMapLink").href =
    config.mapLinks?.wedding ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  const receptionDate = new Date(eventDate);
  receptionDate.setDate(receptionDate.getDate() + 2);
  receptionDate.setHours(19, 0, 0, 0);
  document.getElementById("receptionTitle").textContent =
    config.receptionTitle || "Reception";
  document.getElementById("receptionDate").textContent =
    config.receptionTime ||
    `${formatDate(receptionDate)} • ${formatTime(receptionDate)}`;
  document.getElementById("receptionLocation").textContent =
    config.locations?.reception || location;
  document.getElementById("receptionMapLink").href =
    config.mapLinks?.reception ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  document.getElementById("countdownHeading").textContent = countdownHeading;
  document.getElementById("livestreamLink").href =
    config.livestreamUrl || "https://www.youtube.com/";
}

function updateCountdown() {
  const now = new Date();
  const difference = new Date(config.eventDate || "2026-07-03T20:34") - now;

  if (difference <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(
    2,
    "0",
  );
  document.getElementById("seconds").textContent = String(seconds).padStart(
    2,
    "0",
  );
}

renderPage();
updateCountdown();
setInterval(updateCountdown, 1000);

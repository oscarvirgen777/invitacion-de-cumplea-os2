
// ==================================
// CONFIGURACIÓN DE LA INVITACIÓN
// ==================================

const CONFIG = {
  birthday: new Date(2027, 5, 14, 0, 0, 0),
  whatsapp: "526441037442" // Agrega el número de Ale con código de país
};

// ==================================
// PANTALLA DE BIENVENIDA
// ==================================

const loader = document.getElementById("loader");
const enterButton = document.getElementById("enterButton");

enterButton.addEventListener("click", async () => {
  loader.classList.add("hidden");

  const audio = document.getElementById("bgAudio");
  const musicToggle = document.getElementById("musicToggle");

  try {
    await audio.play();

    musicToggle.textContent = "♫";
    musicToggle.setAttribute("aria-label", "Pausar música");
  } catch (error) {
    console.log("No se pudo iniciar la música:", error);
  }
});
// ==================================
// MENÚ DE NAVEGACIÓN
// ==================================

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// ==================================
// CONTADOR REGRESIVO
// ==================================

function updateCountdown() {
  const now = new Date();
  const difference = CONFIG.birthday - now;

  if (difference <= 0) {
    document.getElementById("countdown").innerHTML =
      "<h3>🎂 ¡HOY ES MI CUMPLEAÑOS! 🐶</h3>";
    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference / 3600000) % 24);
  const mins = Math.floor((difference / 60000) % 60);
  const secs = Math.floor((difference / 1000) % 60);

  document.getElementById("cd-days").textContent = days;
  document.getElementById("cd-hours").textContent =
    String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent =
    String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent =
    String(secs).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ==================================
// MÚSICA
// ==================================

const audio = document.getElementById("bgAudio");
const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;

// Intentar reproducir música automáticamente
async function playMusic() {
  try {
    await audio.play();

    musicPlaying = true;
    musicToggle.textContent = "♫";
    musicToggle.setAttribute("aria-label", "Pausar música");

  } catch (error) {
    console.log("El navegador requiere interacción para reproducir música.");
  }
}

// Intentar al abrir la invitación
playMusic();

// Reproducir o pausar al pulsar el botón
musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    await playMusic();
  } else {
    audio.pause();
    musicPlaying = false;
    musicToggle.textContent = "▶";
    musicToggle.setAttribute("aria-label", "Reproducir música");
  }
});
// ==================================
// CONFIRMACIÓN DE ASISTENCIA
// ==================================

const rsvpForm = document.getElementById("rsvpForm");
const rsvpStatus = document.getElementById("rsvpStatus");

rsvpForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const answer = document.getElementById("guestAnswer").value;
  const message = document.getElementById("guestMessage").value.trim();

  if (!name || !answer) {
    rsvpStatus.textContent = "Completa tu nombre y respuesta.";
    return;
  }

  const text =
    `¡Hola! Confirmación para el cumpleaños de Pufy 🐶🎂\n\n` +
    `Nombre: ${name}\n` +
    `Respuesta: ${answer}\n` +
    `Mensaje: ${message || "Sin mensaje"}`;

  if (CONFIG.whatsapp.trim()) {
    const phone = CONFIG.whatsapp.replace(/\D/g, "");
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank", "noopener,noreferrer");
    rsvpStatus.textContent = "¡Abriendo WhatsApp para enviar tu respuesta!";
  } else {
    rsvpStatus.textContent =
      "¡Gracias! Tu respuesta está lista, pero falta configurar el WhatsApp de Ale.";
    console.log(text);
  }
});

// ==================================
// ENLACE DE CONTACTO
// ==================================

const contactLink = document.getElementById("contactLink");

if (CONFIG.whatsapp.trim()) {
  const phone = CONFIG.whatsapp.replace(/\D/g, "");
  contactLink.href = `https://wa.me/${phone}`;
} else {
  contactLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Falta configurar el número de WhatsApp de Ale.");
  });
}

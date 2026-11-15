/**
 * ==========================================================================
 * COUNTDOWN.JS - CUENTA REGRESIVA EN VIVO
 * INVITACIÓN INFANTIL SOFÍA - ¡MI PRIMER AÑITO!
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const configDate =
    window.INVITATION_CONFIG?.fecha?.fechaHoraISO || "2026-05-23T16:00:00";
  const targetDate = new Date(configDate);

  const daysEl =
    document.getElementById("countdown-days") || document.getElementById("days");
  const hoursEl =
    document.getElementById("countdown-hours") || document.getElementById("hours");
  const secondsEl =
    document.getElementById("countdown-seconds") || document.getElementById("seconds");

  function updateCountdown() {
    const now = new Date();
    let diff = targetDate.getTime() - now.getTime();

    // Si la fecha ya pasó respecto al reloj del sistema, proyectar hacia adelante
    // para mantener el efecto demostrativo en vivo de los números
    if (diff <= 0) {
      const nextTarget = new Date(now.getFullYear(), 4, 23, 16, 0, 0);
      if (nextTarget <= now) {
        nextTarget.setFullYear(now.getFullYear() + 1);
      }
      diff = nextTarget.getTime() - now.getTime();
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const pad = (n) => String(n).padStart(2, "0");

    if (daysEl) daysEl.textContent = pad(days);
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (secondsEl) secondsEl.textContent = pad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
});

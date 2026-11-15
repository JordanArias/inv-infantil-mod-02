/**
 * ==========================================================================
 * RSVP.JS - CONFIRMACIÓN DE ASISTENCIA INTEGRADA CON WHATSAPP
 * INVITACIÓN INFANTIL SOFÍA - ¡MI PRIMER AÑITO!
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const formEl = document.getElementById("rsvp-form");
  const whatsappBtn = document.getElementById("whatsapp-rsvp-btn");
  const attendSelect = document.getElementById("guest-attending");
  const nameInput = document.getElementById("guest-name");
  const messageInput = document.getElementById("guest-message");
  const toast = document.getElementById("copy-toast");

  function sendWhatsAppConfirmation(e) {
    if (e) e.preventDefault();

    const config = window.INVITATION_CONFIG || {};
    const phone = config.whatsapp?.telefono || "";
    const kidName = config.festejada?.nombre || "Sofía";

    const guestName = nameInput ? nameInput.value.trim() : "";
    const attendVal = attendSelect ? attendSelect.value : "";
    const customMsg = messageInput ? messageInput.value.trim() : "";

    let fullMessage = "";

    if (!guestName && !attendVal && !customMsg) {
      fullMessage =
        config.whatsapp?.mensajePredefinido ||
        `¡Hola! Confirmo mi asistencia al cumpleaños de ${kidName} 🎉💖`;
    } else {
      const attendingText =
        attendVal === "no"
          ? "Lo siento, no podré asistir 😢"
          : "¡Sí, ahí estaré! 🎉";

      fullMessage = `🎂 *CONFIRMACIÓN - 1ER AÑITO DE ${kidName.toUpperCase()}* 💖\n\n`;
      if (guestName) {
        fullMessage += `👤 *Nombre:* ${guestName}\n`;
      }
      fullMessage += `✨ *¿Asistirás?:* ${attendingText}\n`;
      if (customMsg) {
        fullMessage += `💌 *Mensaje:* ${customMsg}\n`;
      }
    }

    if ("vibrate" in navigator) {
      try {
        navigator.vibrate(30);
      } catch (_) { }
    }

    if (toast) {
      toast.textContent = "✨ ¡Abriendo WhatsApp para confirmar!";
      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
      }, 2800);
    }

    const baseWa = phone ? `https://wa.me/${phone}` : "https://wa.me/";
    const url = `${baseWa}?text=${encodeURIComponent(fullMessage)}`;

    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
    }, 350);
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", sendWhatsAppConfirmation);
  }

  if (formEl) {
    formEl.addEventListener("submit", sendWhatsAppConfirmation);
  }
});

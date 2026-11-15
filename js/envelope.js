/**
 * ==========================================================================
 * ENVELOPE.JS - APERTURA LENTA, SUAVE Y CINEMÁTICA DEL SOBRE DE BIENVENIDA
 * INVITACIÓN INFANTIL SOFÍA - ¡MI PRIMER AÑITO!
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const envelopeScreen = document.getElementById("envelope-screen");
  const openBtn = document.getElementById("open-envelope-btn");
  const waxSeal = document.getElementById("wax-seal-action");
  const envelopeVisual = document.getElementById("envelope-visual");

  let isOpened = false;

  const handleOpen = (e) => {
    if (e) e.stopPropagation();
    if (isOpened) return;
    isOpened = true;

    // Vibración sutil en dispositivos móviles compatibles
    if ("vibrate" in navigator) {
      try {
        navigator.vibrate(35);
      } catch (_) {}
    }

    if (envelopeScreen) {
      // 1. Iniciar la apertura lenta de la solapa y la salida de la tarjeta interior
      envelopeScreen.classList.add("is-opening");
      envelopeScreen.style.pointerEvents = "none";

      // 2. Tras apreciar cómo se abre el sobre y emerge la carta, fundir suavemente a la página
      setTimeout(() => {
        envelopeScreen.style.transition =
          "opacity 2.1s cubic-bezier(0.16, 1, 0.3, 1), transform 2.1s cubic-bezier(0.16, 1, 0.3, 1), filter 2.1s cubic-bezier(0.16, 1, 0.3, 1)";
        envelopeScreen.style.filter = "blur(14px)";
        envelopeScreen.style.opacity = "0";
        envelopeScreen.style.transform = "scale(1.045)";

        window.dispatchEvent(new CustomEvent("envelopeOpened"));
      }, 1250);

      // 3. Ocultar el contenedor una vez completada la transición lenta
      setTimeout(() => {
        envelopeScreen.classList.add("hidden");
      }, 3350);
    }

    // Disparar reproducción de música con el gesto del usuario
    const audio = document.getElementById("wedding-music");
    const musicBtn = document.getElementById("floating-music-btn");
    if (audio) {
      audio
        .play()
        .then(() => {
          if (musicBtn) {
            musicBtn.classList.remove("is-paused");
            musicBtn.classList.add("is-playing");
            musicBtn.setAttribute("title", "Pausar música");
          }
        })
        .catch((err) => {
          console.log("Audio en espera de interacción adicional:", err);
        });
    }
  };

  if (openBtn) {
    openBtn.addEventListener("click", handleOpen);
  }

  if (waxSeal) {
    waxSeal.addEventListener("click", handleOpen);
  }

  if (envelopeVisual) {
    envelopeVisual.addEventListener("click", handleOpen);
    envelopeVisual.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleOpen(e);
      }
    });
  }
});

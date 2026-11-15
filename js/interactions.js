/**
 * ==========================================================================
 * INTERACTIONS.JS - ENLACES DE UBICACIÓN Y MAPA
 * INVITACIÓN INFANTIL SOFÍA - ¡MI PRIMER AÑITO!
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const config = window.INVITATION_CONFIG;
  if (!config) return;

  const venueLink = document.getElementById("venue-map-card");
  if (venueLink && config.lugar?.mapsUrl) {
    venueLink.href = config.lugar.mapsUrl;
  }
});

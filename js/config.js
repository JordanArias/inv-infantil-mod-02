/**
 * ==========================================================================
 * CONFIGURACIÓN CENTRALIZADA - INVITACIÓN INFANTIL SOFÍA (1ER AÑITO)
 * ==========================================================================
 * Este archivo centraliza todos los datos editables de la invitación.
 * Puedes actualizar nombre, fecha, hora, salón, papás, WhatsApp y música
 * directamente desde aquí.
 */

const INVITATION_CONFIG = {
  festejada: {
    nombre: "Sofía",
    edadTexto: "¡Mi primer añito!",
    subtituloInvitacion: "¡Acompáñanos a celebrar!",
    monograma: "S",
    fechaCorta: "24.11.2026"
  },
  fecha: {
    diaSemana: "Martes",
    diaNumero: 24,
    mesNombre: "Noviembre",
    mesNumero: 11,
    anio: 2026,
    fechaTexto: "24 de Noviembre de 2026",
    horaTexto: "5:00 p.m.",
    // Fecha y hora en formato ISO para la cuenta regresiva en vivo
    fechaHoraISO: "2026-11-24T17:00:00",
    fechaFinISO: "2026-11-24T22:00:00"
  },
  lugar: {
    titulo: "Lugar",
    nombreSalon: "Salón de Eventos Pequeños Estrellas",
    direccion: "Av. Principal 123, Salón Pequeños Estrellas",
    mapsUrl: "https://maps.google.com/?q=Salon+de+Eventos+Pequenos+Estrellas"
  },
  papas: {
    etiqueta: "Mis papás:",
    nombres: "Carla Morales y Diego Vargas"
  },
  whatsapp: {
    telefono: "", // Coloca aquí el número con código de país (ej. "59170000000" o "5215512345678")
    mensajePredefinido: "¡Hola! Confirmo con mucha alegría mi asistencia al primer añito de Sofía 🎉💖"
  },
  musica: {
    archivo: "music/cancion_boda.mp3",
    titulo: "Música de Cumpleaños - Sofía"
  }
};

if (typeof window !== "undefined") {
  window.INVITATION_CONFIG = INVITATION_CONFIG;
  // Compatibilidad con scripts heredados
  window.WEDDING_CONFIG = INVITATION_CONFIG;
}

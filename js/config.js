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
    fechaCorta: "23.05.2026"
  },
  fecha: {
    diaSemana: "Sábado",
    diaNumero: 23,
    mesNombre: "Mayo",
    mesNumero: 5,
    anio: 2026,
    fechaTexto: "23 de Mayo de 2026",
    horaTexto: "4:00 p.m.",
    // Fecha y hora en formato ISO para la cuenta regresiva en vivo
    fechaHoraISO: "2026-05-23T16:00:00",
    fechaFinISO: "2026-05-23T21:00:00"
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

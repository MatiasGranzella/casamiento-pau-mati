/* ============================================================
   CONFIGURACIÓN DE LA WEB · Pau & Mati
   Este es el único archivo que hace falta tocar.
   Todo lo que dice "A CONFIRMAR" está pendiente de completar.
   ============================================================ */
window.BODA = {
  novios: 'Pau & Mati',

  // Fecha y hora en horario de Argentina (-03:00)
  fecha: '2027-04-03T17:30:00-03:00',
  fechaTexto: 'Sábado 3 de abril de 2027',
  horaTexto: '17:30',
  duracionHoras: 9, // para el evento del calendario

  lugar: {
    nombre: 'Espacio Mendoza – El Vivero',
    direccion: 'Mendoza 139-299, Ingeniero Maschwitz, Buenos Aires',
    // Si dejás vacío, se busca el nombre del lugar en Google Maps
    mapsUrl: 'https://maps.app.goo.gl/cJ6kcye6mSxcPEzc9',
    wazeUrl: 'https://waze.com/ul?ll=-34.3783729,-58.7449712&navigate=yes',
    detalle: 'Ceremonia y fiesta, todo en el mismo lugar.',
  },

  dressCode: {
    titulo: 'Formal',
    regla: 'Una sola regla: el blanco es de la novia.',
  },

  rsvp: {
    fechaLimite: '', // A CONFIRMAR · ej: '1 de marzo'
    // URL del Web App de Google Apps Script (ver README.md). Vacío = modo prueba (no guarda nada).
    endpoint: '',
  },

  // Cuentas para regalos: dos cuentas de los dos, una en pesos y otra en dólares.
  // Mientras diga A CONFIRMAR, el botón de copiar no aparece.
  cuentas: [
    { moneda: 'Pesos', titular: 'A CONFIRMAR', banco: 'A CONFIRMAR', cbu: 'A CONFIRMAR', alias: 'A CONFIRMAR' },
    { moneda: 'Dólares', titular: 'A CONFIRMAR', banco: 'A CONFIRMAR', cbu: 'A CONFIRMAR', alias: 'A CONFIRMAR' },
  ],

};

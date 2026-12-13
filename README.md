# Web del casamiento · Pau & Mati

Es una página estática: HTML, CSS y JS, sin instalar nada. Todos los datos están en **`config.js`**.

## 1. Completar los datos pendientes (`config.js`)

Lo que dice `A CONFIRMAR`:
- `lugar.direccion`: la dirección exacta del Espacio Mendoza – El Vivero. Opcionalmente, `mapsUrl` y `wazeUrl` con los links exactos.
- `rsvp.fechaLimite`: hasta cuándo se puede confirmar (ej: `'1 de marzo'`).
- `cuentas`: las dos cuentas compartidas (pesos y dólares): titular, banco, CBU y alias. El botón **Copiar** aparece solo cuando hay un dato real.
- `dressCode`: el título (Formal) y la "regla" del blanco, que es una propuesta: cambiala o borrala.

## 2. Un solo link para todos

La invitación es la misma para todos: se comparte un único link. Al confirmar, cada invitado escribe su **nombre y apellido** en el chat (la web no deja seguir sin apellido).

## 3. Conectar la planilla de Google (confirmaciones)

1. Creá una Google Sheet nueva.
2. Andá a **Extensiones → Apps Script**, borrá lo que haya y pegá el contenido de `apps-script.gs`. Guardá.
3. Andá a **Implementar → Nueva implementación**. Tipo: **Aplicación web**. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier persona**. Implementá y autorizá.
4. Copiá la URL que termina en `/exec` y pegala en `config.js` → `rsvp.endpoint`.

Cada confirmación agrega una fila a la hoja "Confirmaciones" (fecha, nombre y apellido, asiste, restricciones, canción, mensaje). Mientras `endpoint` esté vacío, la web funciona en **modo prueba**: el chat responde "¡Listo!" pero no guarda nada.

## 4. Publicar

Está publicada con GitHub Pages: cada `git push` a `main` actualiza https://matiasgranzella.github.io/casamiento-pau-mati/ en uno o dos minutos.
Si algún día cambia el dominio, actualizá `og:image` y `og:url` en `index.html` (así WhatsApp muestra la imagen al compartir el link).

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | la página |
| `styles.css` | estilos |
| `app.js` | saludo personal, chat, cuenta regresiva, confirmación, copiar CBU |
| `config.js` | **los datos** |
| `apps-script.gs` | código para la planilla de Google |
| `img/` | fotos (sin metadatos de ubicación) |
| `fonts/` | Sprat, Ronzino (Collletttivo) y Monsieur La Doulaise, todas libres. Fraunces, Gloock y Reenie Beanie vienen de Google Fonts |
| `og.jpg` | imagen para compartir |

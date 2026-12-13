/**
 * Google Apps Script · recibe las confirmaciones de la web y las guarda en la planilla.
 * Cómo instalarlo: ver README.md (paso "Conectar la planilla").
 */
const HOJA = 'Confirmaciones';
const COLUMNAS = ['Fecha', 'Nombre y apellido', 'Asiste', 'Restricciones', 'Canción', 'Mensaje'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);
    if (hoja.getLastRow() === 0) hoja.appendRow(COLUMNAS);
    const d = JSON.parse(e.postData.contents);
    const limpio = (v) => String(v || '').slice(0, 1000);
    hoja.appendRow([new Date(), limpio(d.nombre), limpio(d.asiste), limpio(d.dieta), limpio(d.cancion), limpio(d.mensaje)]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/* Ponte tra l'app Palestra e il foglio "Diario palestra", letto dal widget.
   Va incollato in un progetto su script.google.com. Istruzioni in LEGGIMI.md. */
const FOGLIO = 'ID_DEL_FOGLIO';   // la parte tra /d/ e /edit nell'indirizzo del foglio

function doPost(e) {
  const MOMENTI = ['Mattina', 'Pomeriggio', 'Sera'];
  const rispondi = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  const blocco = LockService.getScriptLock();
  try {
    blocco.waitLock(10000);
    const scrivi = JSON.parse(e.postData.contents).scrivi || {};
    const foglio = SpreadsheetApp.openById(FOGLIO).getSheets()[0];
    const leggi = () => foglio.getRange(1, 1, foglio.getLastRow(), 4).getDisplayValues();
    const righe = leggi();
    if (righe[0][0] !== 'Data') return rispondi({ ok: false, errore: 'foglio' });

    const riga = {};
    righe.forEach((r, i) => { riga[r[0]] = i + 1; });
    Object.keys(scrivi).slice(0, 2000).forEach(k => {
      if (!/^\d{4}-\d\d-\d\d$/.test(k) || !riga[k]) return;
      const x = scrivi[k];
      const g = x && [1, 2, 3].includes(x.g) ? x.g : '', m = x && MOMENTI.includes(x.m) ? x.m : '';
      foglio.getRange(riga[k], 2, 1, 3).setValues([x ? ['Sì', g, m] : ['', '', '']]);
    });
    SpreadsheetApp.flush();

    const giorni = {};
    leggi().slice(1).forEach(r => { if (r[1].trim()) giorni[r[0]] = { g: Number(r[2]) || null, m: r[3] || null }; });
    return rispondi({ ok: true, giorni, date: [righe[1][0], righe[righe.length - 1][0]] });
  } catch (err) {
    return rispondi({ ok: false, errore: 'script' });
  } finally {
    blocco.releaseLock();
  }
}

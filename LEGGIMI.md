# Palestra

App web per iPhone: scheda total body, diario delle presenze e progressi. Non usa librerie esterne e non va compilata.

## Provarla sul PC con Visual Studio Code

1. Estrai lo zip, poi in VS Code scegli **File > Apri cartella** e seleziona `palestra`.
2. Installa l'estensione **Live Server** (autore: Ritwick Dey).
3. Clic destro su `index.html`, poi **Open with Live Server**.
4. Per vederla in formato telefono premi `F12` e poi `Ctrl+Shift+M`.

Dopo una modifica salva il file e premi `F5` nel browser.

## Metterla sull'iPhone

Serve un indirizzo `https`. Con GitHub Pages è gratis:

1. Su github.com crea un repository **pubblico**, per esempio `palestra`.
2. Carica il contenuto di questa cartella: `index.html` deve stare al primo livello.
3. In **Settings > Pages** scegli **Deploy from a branch**, ramo `main`, cartella `/ (root)`, poi **Save**.
4. Dopo qualche minuto apri l'indirizzo indicato in Safari, tocca **Condividi** e poi **Aggiungi alla schermata Home**.
5. Apri l'app dalla Home e solo lì importa i dati: **Diario > I tuoi dati > Importa**.

Non caricare mai su GitHub il file con i tuoi dati.

## File

| File | Contenuto |
| --- | --- |
| `index.html` | struttura delle tre sezioni |
| `app.css` | colori e impaginazione |
| `app.js` | comportamento dell'app |
| `dati.js` | salvataggio, importazione e copie |
| `esercizi.js` | esercizi, animazioni e scheda di partenza |
| `sw.js` | uso senza rete |
| `manifest.webmanifest`, `icone/`, `font/` | nome, icone e caratteri |

Quando pubblichi una modifica, cambia anche `VERSIONE` in `sw.js` (per esempio `palestra-2`), altrimenti il telefono continua a usare la versione vecchia.

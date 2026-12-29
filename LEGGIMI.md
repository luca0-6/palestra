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

## Collegare il widget

Il widget legge un foglio Google. L'app può aggiornarlo da sola:

1. Scegli l'account Google che ospiterà lo script. Se non è il proprietario del foglio, condividi il foglio con quell'account come **Editor**.
2. Con quell'account apri `https://script.google.com/create`, cancella ciò che c'è e incolla `ponte-google.gs`. Al posto di `ID_DEL_FOGLIO` metti l'ID del foglio, poi salva.
3. **Esegui il deployment > Nuovo deployment**, tipo **App web**. Esegui come: **Me**. Chi ha accesso: **Chiunque**.
4. Autorizza, copia l'indirizzo che finisce con `/exec` e incollalo nell'app: **Diario > I tuoi dati**.

L'indirizzo permette di leggere e modificare le presenze del foglio: non pubblicarlo.

## Dati di Fitness

Una pagina web non può leggere Salute, quindi lo fa un comando rapido, che copia un testo da incollare in **Diario > Incolla da Fitness**:

1. **Trova campioni di dati sanitari**, tipo **Battito cardiaco**, ultimi 7 giorni.
2. Un'altra **Trova campioni di dati sanitari**, tipo **Dispendio calorie attive**, ultimi 7 giorni.
3. **Testo**, con una riga per ogni voce: `BATTITO`, *Valore* della prima ricerca, `ORE`, *Data di inizio* della prima, `CALORIE`, *Valore* della seconda, `ORE`, *Data di inizio* della seconda.
4. **Copia negli appunti**.

## Avviare Fitness

Il pulsante **Avvia Fitness** (sezione Allenamento, visibile solo su iPhone) lancia il comando rapido **Allenamento Muscoli**, che apre Fitness con l'azione **Apri vista > Anelli di Attività**; da lì si tocca **Allenamento**. L'azione che inizia direttamente l'allenamento dà errore su iPhone senza Apple Watch. Il nome deve restare identico: se rinomini il comando, cambia anche il link `fit-go` in `index.html`.

## Video degli esercizi e foto dei macchinari

1. Metti il file in `media/`, con il codice dell'esercizio come nome: `media/chest-press.mp4` o `media/chest-press.jpg`. Video MP4 H.264, 960x720, senza audio, circa 1 MB.
2. Aggiungi la riga in `media.js`, per esempio `'chest-press': { video: 1 }`. Se sostituisci un file, aumenta il numero.

Il repository è pubblico: niente altre persone riconoscibili e niente posizione nei file.

## File

| File | Contenuto |
| --- | --- |
| `index.html` | struttura delle tre sezioni |
| `app.css` | colori e impaginazione |
| `app.js` | comportamento dell'app |
| `dati.js` | salvataggio, importazione e copie |
| `esercizi.js` | esercizi, animazioni e scheda di partenza |
| `media.js`, `media/` | video 3D degli esercizi e foto dei macchinari |
| `fitness.js` | lettura dei dati copiati da Salute |
| `ponte.js`, `ponte-google.gs` | collegamento facoltativo con il widget |
| `sw.js` | uso senza rete |
| `manifest.webmanifest`, `icone/`, `font/` | nome, icone e caratteri |

Quando pubblichi una modifica, cambia anche `VERSIONE` in `sw.js` (per esempio `palestra-14`), altrimenti il telefono continua a usare la versione vecchia.

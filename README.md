# Bolognina Dischi — Landing Page Statica

Sito web statico pronto per **GitHub Pages**, senza build tool né dipendenze esterne. Tutti i percorsi sono relativi (`./...`), quindi funziona sia aprendo direttamente il file localmente sia su sottocartelle tipo `https://<utente>.github.io/<repo>/`.

## Struttura dei file

- `index.html` — Struttura della landing page e modale scheda artista
- `styles.css` — Stile editoriale e layout responsive
- `data.js` — **File principale da modificare**: testi, news, artisti, uscite e contatti
- `app.js` — Rendering dinamico dei contenuti da `data.js`, modale artista, copia email e menu mobile
- `assets/logo.svg` — Logo grande dell'hero (puoi sostituirlo con il tuo)
- `assets/favicon.svg` — Icona del browser
- `assets/artists/` — Immagini quadrate del roster artistico
- `.nojekyll` — File vuoto per servire i file statici su GitHub Pages senza elaborazioni Jekyll

## 1. Provare il sito in locale

Hai due modi rapidissimi:

- **Opzione A (immediata):** fai doppio clic su `index.html` per aprirlo nel browser.
- **Opzione B (consigliata, con server locale):** apri il terminale nella cartella del progetto e lancia:

```bash
python3 -m http.server 8000
```

Poi apri nel browser: `http://localhost:8000`

## 2. Come personalizzare i contenuti

1. Apri `data.js` con qualsiasi editor di testo.
2. Modifica `label`, aggiungi o aggiorna le voci in `news`, aggiungi i tuoi progetti musicali in `roster` e aggiorna gli indirizzi in `contact`.
3. Per sostituire il logo, rimpiazza `assets/logo.svg` con il tuo file (o cambia `label.logoSrc` in `data.js`).
4. Per le foto degli artisti, metti le immagini dentro `assets/artists/` e aggiorna il campo `image` di ogni artista in `data.js`.

## 3. Pubblicare gratis su GitHub Pages

1. Crea un nuovo repository pubblico su GitHub (es. `bolognina-dischi`).
2. Carica i file dal terminale nella cartella del progetto:

```bash
git init
git add .
git commit -m "Prima versione landing page Bolognina Dischi"
git branch -M main
git remote add origin https://github.com/<TUO-UTENTE>/<TUO-REPO>.git
git push -u origin main
```

3. Su GitHub, vai in **Settings → Pages**.
4. Sotto **Build and deployment → Source**, scegli **Deploy from a branch**.
5. Seleziona il branch `main` e la cartella `/ (root)`, poi clicca **Save**.
6. Dopo ~1 minuto il sito sarà online su `https://<TUO-UTENTE>.github.io/<TUO-REPO>/`.

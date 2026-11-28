<p align="center"><img src="build/icons/128x128.png" width="96" alt=""></p>
<h1 align="center">Mnemo</h1>
<p align="center">Studio con flashcard, quiz, esercizi ed esami simulati. Per Windows, Linux e browser.</p>
<p align="center"><a href="https://officialmatteopiras.github.io/Mnemo/"><b>Sito e download</b></a> · <a href="https://officialmatteopiras.github.io/Mnemo/app/">Versione web</a> · <a href="https://github.com/OfficialMatteoPiras/Mnemo/releases/latest">Ultima release</a></p>

![Mnemo](img/home-light.webp)

## Cosa c'è in questa repo
| Cartella | Contenuto |
|---|---|
| `app/index.html` | Mnemo, tutto in un file (la stessa app del browser) |
| `main.js`, `package.json`, `build/` | App desktop Electron per Windows e Linux |
| `index.html`, `img/`, `fonts/` | Pagina web pubblicata su GitHub Pages (dal branch `main`, cartella principale) |
| `.github/workflows/build.yml` | Costruisce e pubblica le release |

## Pubblicare una nuova versione
1. Sostituisci `app/index.html` con la nuova versione di Mnemo.
2. Alza `version` in `package.json` (es. `1.0.1`).
3. Fai commit e push: quando cambia la versione in `package.json`, GitHub costruisce e pubblica la release da solo.
   ```
   git commit -am "Mnemo 1.0.1" && git push
   ```
GitHub Actions costruisce installer Windows, portable, AppImage e .deb e li allega alla release. Il sito (e la versione web su `/app/`) si aggiorna da solo a ogni push e i pulsanti di download puntano sempre all'ultima release.

## Costruire sul proprio computer
```
npm install
npm start            # prova senza installare
npm run dist:win     # su Windows
npm run dist:linux   # su Linux
```

## Dove sono i dati
Windows `%APPDATA%\Mnemo` · Linux `~/.config/Mnemo` · Web: nel browser. Backup e ripristino da **Impostazioni**.

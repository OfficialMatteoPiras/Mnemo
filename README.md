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

## Segnalare un problema o proporre una modifica
Mnemo è mantenuto da [@OfficialMatteoPiras](https://github.com/OfficialMatteoPiras): le nuove versioni le pubblica solo lui. Tutti possono però contribuire:

- **Hai trovato un errore?** Apri una [segnalazione di problema](https://github.com/OfficialMatteoPiras/Mnemo/issues/new?template=problema.yml).
- **Hai un'idea o vuoi una funzione?** Apri una [proposta](https://github.com/OfficialMatteoPiras/Mnemo/issues/new?template=proposta.yml).
- **Vuoi proporre direttamente del codice?** Fai un fork e apri una pull request: viene letta e, se va bene, unita e pubblicata nella versione successiva.

Le istruzioni complete sono in [CONTRIBUTING.md](CONTRIBUTING.md).

## Provare Mnemo dal codice
```
npm install
npm start            # apre l'app desktop senza installarla
```
La versione web è il solo file `app/index.html`: si apre con un doppio clic.

## Dove sono i dati
Windows `%APPDATA%\Mnemo` · Linux `~/.config/Mnemo` · Web: nel browser. Backup e ripristino da **Impostazioni**.

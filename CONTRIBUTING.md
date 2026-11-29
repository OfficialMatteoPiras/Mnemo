# Contribuire a Mnemo

Grazie per voler migliorare Mnemo. Il progetto è mantenuto da [@OfficialMatteoPiras](https://github.com/OfficialMatteoPiras), che decide cosa entra e quando esce una nuova versione.

## Segnalare un problema
Apri una [segnalazione](https://github.com/OfficialMatteoPiras/Mnemo/issues/new?template=problema.yml) e indica:
- dove usi Mnemo (Windows, Linux, browser) e quale versione (Impostazioni → in fondo, o la pagina di download);
- cosa hai fatto, cosa ti aspettavi e cosa è successo invece;
- se puoi, uno screenshot.

Non allegare il tuo backup se contiene appunti personali.

## Proporre una funzione o una modifica
Apri una [proposta](https://github.com/OfficialMatteoPiras/Mnemo/issues/new?template=proposta.yml): spiega il problema che risolve e come la useresti. Se ne parla lì prima di scrivere codice.

## Proporre del codice (pull request)
1. Fai un fork della repository e crea un ramo per la modifica.
2. L'app è tutta in `app/index.html`; la parte desktop è in `main.js` e `preload.js`; il sito è `index.html` nella cartella principale.
3. Provala: `npm install` e `npm start` per l'app desktop, oppure apri `app/index.html` nel browser.
4. **Non cambiare `version` in `package.json`**: la numerazione e le release le gestisce il maintainer.
5. Apri la pull request descrivendo cosa cambia, con uno screenshot se tocca l'interfaccia.

Le pull request non pubblicano nulla: le release partono solo quando il maintainer aggiorna la versione sul ramo `main`.

## Per il maintainer: pubblicare una versione
1. Sostituisci `app/index.html` con la nuova versione di Mnemo.
2. Alza `version` in `package.json`.
3. Commit e push su `main`: GitHub Actions costruisce installer Windows, portable, AppImage e .deb e crea la release. Il sito si aggiorna a ogni push.

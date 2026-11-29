<p align="center"><img src="build/icons/128x128.png" width="96" alt=""></p>
<h1 align="center">Mnemo</h1>
<p align="center">A study app with flashcards, quizzes, exercises and mock exams, plus a plan that counts down to your exam date. For Windows, Linux and the browser.</p>
<p align="center"><a href="https://officialmatteopiras.github.io/Mnemo/"><b>Website and downloads</b></a> · <a href="https://officialmatteopiras.github.io/Mnemo/app/">Web version</a> · <a href="https://github.com/OfficialMatteoPiras/Mnemo/releases/latest">Latest release</a></p>

![Mnemo](img/home-light-en.webp)

## Features
- **Spaced repetition** with the FSRS algorithm; intervals shorten as the exam gets closer.
- **Six question types**: question and answer, multiple choice, true/false, fill in the blanks, written answers, exercises with step-by-step solutions.
- **Mock exams** with a time limit, penalties and a score out of 30.
- **Exam planner** that spreads your cards over the days left.
- **Focus timer** (Pomodoro) and **Total Focus**: full screen, only one subject, and you leave when the timer ends or by answering a question correctly.
- **Notes**: import and export Obsidian Markdown, LaTeX formulas, images and PDF notes searched next to each answer.
- **GitHub repositories** browsed without downloading them, and a ready-made AI prompt to turn notes into questions.
- Light and dark theme, Italian and English. Your data stays on your computer.

## What's in this repository
| Path | Contents |
|---|---|
| `app/index.html` | Mnemo in a single file (the same app runs in the browser and on the desktop) |
| `app/sw.js`, `app/manifest.webmanifest` | Offline cache and install support for the web version |
| `main.js`, `preload.js`, `package.json`, `build/` | Electron desktop app for Windows and Linux |
| `index.html`, `img/`, `fonts/` | Website published with GitHub Pages |
| `.github/workflows/build.yml` | Builds the installers and publishes the release |

## Report a problem or suggest a change
Mnemo is maintained by [@OfficialMatteoPiras](https://github.com/OfficialMatteoPiras), who is the only one publishing new versions. Everyone is welcome to help:

- **Found a bug?** Open a [bug report](https://github.com/OfficialMatteoPiras/Mnemo/issues/new?template=bug_report.yml).
- **Have an idea?** Open a [feature request](https://github.com/OfficialMatteoPiras/Mnemo/issues/new?template=feature_request.yml).
- **Want to propose code?** Fork the repository and open a pull request. It will be reviewed and, if accepted, shipped in the next version.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the details.

## Run Mnemo from source
```
npm install
npm start            # opens the desktop app without installing it
```
The web version is just `app/index.html`: open it with a double click.

## Where your data lives
Windows `%APPDATA%\Mnemo` · Linux `~/.config/Mnemo` · Web: in your browser. Back up and restore from **Settings**.

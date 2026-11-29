# Contributing to Mnemo

Thanks for helping improve Mnemo. The project is maintained by [@OfficialMatteoPiras](https://github.com/OfficialMatteoPiras), who decides what gets merged and when a new version is released.

## Reporting a problem
Open a [bug report](https://github.com/OfficialMatteoPiras/Mnemo/issues/new?template=bug_report.yml) and include:
- where you use Mnemo (Windows, Linux, browser) and which version;
- what you did, what you expected and what happened instead;
- a screenshot, if you can.

Please don't attach your backup if it contains personal notes.

## Suggesting a feature or a change
Open a [feature request](https://github.com/OfficialMatteoPiras/Mnemo/issues/new?template=feature_request.yml): describe the problem it solves and how you would use it. We discuss it there before any code is written.

## Proposing code (pull requests)
1. Fork the repository and create a branch for your change.
2. The app lives in `app/index.html`; the desktop part is `main.js` and `preload.js`; the website is `index.html` in the root folder.
3. Test it: `npm install` and `npm start` for the desktop app, or open `app/index.html` in a browser.
4. **Don't change `version` in `package.json`**: version numbers and releases are handled by the maintainer.
5. Open the pull request describing what changes, with a screenshot if it touches the interface.

Pull requests never publish anything: releases only start when the maintainer bumps the version on `main`.

## For the maintainer: publishing a version
1. Replace `app/index.html` with the new build of Mnemo.
2. Bump `version` in `package.json`.
3. Commit and push to `main`. GitHub Actions builds the Windows installer, the portable version, the AppImage and the .deb, and creates the release. The website updates on every push.

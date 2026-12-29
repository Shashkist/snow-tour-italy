# Snow Tour

Static tour site on GitHub Pages: https://shashkist.github.io/snow-tour-france/

- `index.html` (Russian) and `he/index.html` (Hebrew) are the current tour: Snow Tour Italy Edition, 14–19 March 2027. Photos are in `img/`.
- `france-2026/` is the archive of the France tour, linked from «Прошлые туры».
- Styles and scripts shared by all pages live in `assets/`.
- `python tools/check.py` checks the site: missing files, broken anchors, equal prices in both languages, image sizes.
- Edits come from a Telegram bot: request → AI edit on a branch → preview link → approve → merge to `main`.
- How to edit (for people and for the agent): see [AGENTS.md](AGENTS.md).

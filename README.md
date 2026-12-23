# Eunsung Lim — Academic Homepage

Source for [eunsung-lim.github.io](https://eunsung-lim.github.io/), migrated from Google Sites.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Structure

- `index.html` — Home (`/`)
- `research/index.html` — Research & Publications (`/research`)
- `events/index.html` — Upcoming Events, Talks & Conferences Attended (`/events`)
- `cv/index.html` — CV & PDF Preview/Download (`/cv`)
- `cv-src/` — LaTeX + BibTeX CV source (`make` rebuilds `assets/cv/Eunsung_Lim_CV.pdf`)
- `assets/` — Stylesheet, JS, profile photo, favicon, compiled CV PDF
- `.nojekyll` — Serves static files directly on GitHub Pages

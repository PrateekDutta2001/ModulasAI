# Modulas.AI

A static AI use case catalog with implementation blueprints. **HTML + CSS + JS only** — deploy straight to GitHub Pages.

📄 **Full business & feature documentation:** [docs/APPLICATION.md](docs/APPLICATION.md)

## Deploy to GitHub Pages

1. Push this repo to GitHub
2. **Settings → Pages →** source: `main` branch, folder `/ (root)`
3. Live at `https://<username>.github.io/<repo>/`

No build step. No Node. No server.

## Files

```
index.html
css/styles.css
js/data.js        ← all use case data
js/config.js
js/dataLoader.js
js/state.js
js/search.js
js/render.js
js/app.js
```

## Add or edit use cases

Edit `js/data.js` — the `window.AppData` object contains domains, index, glossary, paths, and full use case records under `usecases`.

Push to GitHub and you're done.

## Run locally

Open `index.html` in any browser.

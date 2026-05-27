# 🌐 API Explorer

A zero-dependency static site that calls free public APIs and renders the results in a clean, responsive UI. Built to be hosted free on **GitHub Pages**.

## Features

| Tab | API | What it does |
|---|---|---|
| ☁️ Weather | [Open-Meteo](https://open-meteo.com) | Current conditions for any city |
| 🐙 GitHub | [GitHub REST](https://docs.github.com/rest) | Public profile info |
| 🎮 Pokémon | [PokéAPI](https://pokeapi.co) | Stats + official artwork |
| 💰 Crypto | [CoinGecko](https://coingecko.com/api) | Live prices, 24h change, market cap |
| 🐶 Dog Pics | [Dog CEO](https://dog.ceo/dog-api) | Random dog photo |
| 🧠 Trivia | [OpenTDB](https://opentdb.com) | Random multiple-choice trivia |

No API keys, no build step, no backend. Each tab includes example chips so visitors can try queries with one click.

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Deploy to GitHub Pages

1. Push this folder to a GitHub repo.
2. Settings → Pages → Source: `Deploy from a branch` → `main` / `root`.
3. Your site will be live at `https://<user>.github.io/<repo>/`.

## Files

- `index.html` — markup and tabs
- `styles.css` — gradient theme, cards, responsive layout
- `app.js` — fetch logic for each API

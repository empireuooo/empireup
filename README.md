# EmpireUp — Random Joke Generator

This is a minimal static site that fetches and displays a random joke from the JokeAPI (https://v2.jokeapi.dev).

Files added:
- `index.html` — main page
- `script.js` — client-side fetching and UI logic
- `styles.css` — simple styles
- `vercel.json` — Vercel static config

How to run locally:
1. Open `index.html` in your browser (no server required), or run a simple static server:
   - `npx serve .` or `python3 -m http.server 3000`
2. Click "Get Joke" to fetch a random joke.

Deploying to Vercel:
1. Go to https://vercel.com and import the repository `empireuooo/empireup`.
2. Vercel will detect a static site. Use default settings and deploy.

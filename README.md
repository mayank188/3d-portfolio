# Mayank Soam Portfolio

A React and Vite portfolio using the supplied ThreeUI Eclipse scene as its animated space backdrop.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To verify the production build and source lint:

```sh
npm run build
npm run lint
```

## Content and scene

- Portfolio facts and links are maintained in `src/data/portfolio.js`.
- The Eclipse document and its registered scripts, styles, and artwork are served locally from `public/landing-pages/`.
- The portfolio scroll position is relayed to the existing Eclipse scene so it continues animating between sections.
- ThreeUI license and asset notices are included alongside the scene files.

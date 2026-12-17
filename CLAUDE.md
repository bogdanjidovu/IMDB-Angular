# CLAUDE.md

Movie Rater: a personal portfolio project for a CV, not a product launch. Keep it simple.

Frontend-only Angular 22 movie app (in `frontend/`). There is no backend: movies come from JSON files in `frontend/src/assets/data`.

## Git rules

- Never push, and never open or merge a pull request. The owner does this.
- Commit only when asked to.
- Do not turn on GitHub Pages or deploy anything without being asked.

## Plan

- Hosting: GitHub Pages, at `/IMDB-Angular/` (so keep asset and data URLs relative). `.github/workflows/deploy.yml` tests, builds and deploys on every push to `master`, once the owner sets Settings > Pages > Source to "GitHub Actions".
- The app was renamed from IMDb to Movie Rater. Do not use the IMDb name or logo in the interface.
- Waiting on the owner: the logo and favicon. Retake the README screenshots (`frontend/src/assets/images/readme1-3.jpg`) after adding them.
- Possible next step: real movie data from the TMDB API, which needs a key from the owner. The key would be visible in the site's code on GitHub Pages.

## Code

- Standalone components, `inject()`, `@if` / `@for` and signals. There is no zone.js, so anything the screen shows must be a signal, or it will not update.
- `services/movie.service.ts` loads the movies. Movie ids are unique across the four JSON files. In `more-movies.json` (ids 23-100) the covers are Wikipedia poster URLs, and the ratings are Metacritic scores from Wikidata divided by 20.
- `services/storage.ts` wraps localStorage. Always go through it: GitHub Pages projects of one account share localStorage, so keys need its prefix.
- Profile, watchlist and review services hold the visitor's own data. There are no accounts and no login, so never add a password field.
- Hearts mean ratings, and the bookmark means watchlist.

## Design

- Minimal and modern, with purple as the main colour: a plain background (white or near black) and one solid purple block per page.
- Light and dark mode: `data-bs-theme` on `<html>` switches the tokens and Bootstrap's own controls. A script in `index.html` sets it before the first paint, and `ThemeService` changes it. Give every new colour token a dark value and check its contrast in both.
- Keep `inlineCritical` off in `angular.json`. It drops the dark tokens from the first paint, which makes dark mode flash white.
- Use the colour, spacing and focus tokens in `frontend/src/styles.scss`. Do not put raw hex colours in components.
- One typeface (Figtree). SVG icons, no emoji.
- Ratings are hearts, shown by `app-star-rating`.
- Keep it working at 375px wide, by keyboard and with reduced motion.

## Running it

- From `frontend/` in WSL: `npx ng serve --port 4300 --poll 1500`. Without `--poll`, changes under `/mnt/d` are not picked up.
- Run `npm install` on the same system that runs the app. A `node_modules` installed on Windows does not work in WSL, and the other way round, because `esbuild` and others ship a binary per system.
- Angular 22 needs Node 22.22.3+, 24.15+ or 26+.
- All unit tests should pass: `npx ng test --watch=false --browsers=ChromeHeadless`, with `CHROME_BIN` set to a Chrome or Chromium binary.
- Files here use CRLF line endings but are committed with LF, so `git status` in WSL lists almost every file. Use `git diff --ignore-space-at-eol` to see real changes.

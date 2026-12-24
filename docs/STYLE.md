# Code Style

How code in this repository is written. The goal: anyone reading it should
see the work of a careful engineer, with names and structure that explain themselves.

1. **Plain-English names.** `renderTimeline()`, `createExperienceCard()`, `resume.entries`.
   No ticket numbers, request IDs, or abbreviations a stranger would have to decode.
2. **One job per file.** Each JavaScript module does one thing (`router.js` routes,
   `timeline.js` builds the timeline). If a file needs "and" to describe it, split it.
3. **Comments explain why, not what.** Every file starts with a short header block:
   purpose, author (JeQa Powe), license. Inline comments only where the reason isn't obvious.
4. **No inline styles.** Visual rules live in `css/site.css` and use CSS variables
   (`--accent-1`, `--lane-academic`). JavaScript toggles classes and data attributes.
5. **Content in data, markup in HTML, behavior in JS.** Resume facts and projects live in
   `data/*.json`. Change the JSON to update the site; don't hard-code facts in scripts.
6. **Text goes in as text.** Build elements with `createElement()` from `js/dom.js`;
   never assemble HTML strings from data.
7. **Mobile first.** Base styles target a 390px phone. One breakpoint: `min-width: 860px`.
   Touch targets are at least 44px.
8. **No CDNs.** Fonts, icons, images, and sounds are self-hosted under `assets/` and credited in `CREDITS.md`.
9. **Formatting.** Prettier (settings in `.prettierrc.json`: 2 spaces, double quotes, semicolons, 120-column lines) for HTML, CSS, JS, and JSON.
   Other languages: `cargo fmt` + `clippy` (Rust), `black` + `ruff` (Python), `styler` (R).
10. **Commit messages** are plain past tense and describe the change: "Added lane filters to the timeline."
11. **Releases** bump `version` and `releaseDate` in `data/site.json` and add a `CHANGELOG.md` entry.

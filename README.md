# Tenken73.github.io

Portfolio site for JeQa Powe: https://tenken73.github.io/

A static site with no build step. Open it through any local web server
(for example `python -m http.server`) so the JSON data files can load.

## Layout

| Path | What it holds |
| --- | --- |
| `index.html` | Page markup: Home, Academic, Professional, Business, Projects, Timeline, About, Contact |
| `css/site.css` | All styles, mobile first, city themes |
| `js/` | One module per job (routing, themes, timeline, projects, contact, easter eggs) |
| `data/resume.json` | Every school, job, and business stop; drives the Experience list, Education grid, and Timeline |
| `data/projects.json` | Every app and research project on the Projects page |
| `data/site.json` | Version, release date, quotes, home stats, contact form endpoint |
| `assets/` | Self-hosted fonts, icons, logos, memes, and sounds (no CDNs) |
| `resume.html`, `Files/PoweJeQa_Resume-26.pdf` | Current resume |
| `Bebop-Protocol.html`, `TradeNetWork.html` | App dashboards |
| `docs/` | `STYLE.md` (code rules) and `ROADMAP.md` (what's next) |

See `CHANGELOG.md` for releases and `CREDITS.md` for third-party assets.

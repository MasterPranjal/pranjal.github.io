# pranjal-jain-hci.github.io

Personal academic website for **Pranjal Jain** - PhD researcher at the Computational Foundry, Swansea University.

**Live site:** [pranjal-jain-hci.github.io](https://pranjal-jain-hci.github.io/)

This README explains how the site is put together and how to manage it.

---

## The idea: two layers

The site is built as two layers that sit on the same theme.

- **The professional record** - who I am and what I have done: the homepage bio, publications, CV, the journey timeline, work projects, repositories, people I work with, and the PhD trackers.
- **The reflective layer** - how it has actually felt: _Adjacent_ (the lives I did not enter, drawn as cosmic visualisations), _Padyatra_ (research travel and community-building, drawn as a map of "the long walk"), the blog, and a hidden "Facets" game that reveals different sides of me as a visitor explores.

Most interactive pieces are **self-contained HTML files** in `assets/html/`, embedded into their page with an `<iframe>`. Each one has a plain-English **HOW TO EDIT** note at the top telling you which list to change.

---

## Editing cheat sheet (start here)

Almost everything is plain text. Open the file, edit it, save.

| I want to change...                   | Open this file                                                      |
| ------------------------------------- | ------------------------------------------------------------------- |
| Homepage bio / intro                  | `_pages/about.md`                                                   |
| CV content (education, jobs, grants)  | `_data/cv.yml`                                                      |
| CV / cover-letter PDFs                | `assets/pdf/` + the links in `_pages/cv.md`                         |
| The "career streams" chart on the CV  | `assets/html/cv-viz.html`                                           |
| A person on the People page           | `_pages/about_<name>.md`                                            |
| Who appears on People (+ order)       | `_pages/profiles.md`                                                |
| Dashboard / Daily / Progress trackers | `assets/html/dashboard.html` · `daily.html` · `progress.html`       |
| Journey timeline (education + work)   | `assets/html/journey.html`                                          |
| A Padyatra travel / community entry   | `_projects/*.md` with `category: padyatra` (copy `chiwork-2024.md`) |
| A work project                        | `_projects/*.md` with `category: work`                              |
| Padyatra intro + the city map         | `_pages/projects.md` (intro) + `assets/html/journey-map.html` (map) |
| The Adjacent page (parallel lives)    | `_pages/adjacent.md` + `assets/html/spacetime.html` + `forks.html`  |
| A blog post                           | add `_posts/YYYY-MM-DD-title.md`                                    |
| The hidden "Facets" game              | `assets/js/lenses.js`                                               |
| The favicon (ħ)                       | `assets/img/favicon.*` + `icon:` in `_config.yml`                   |
| Publications                          | `_bibliography/papers.bib` (`selected={true}` features it on home)  |
| Social / contact links                | `_data/socials.yml`                                                 |
| The navigation menu                   | see "Navigation" below                                              |
| Site-wide settings                    | `_config.yml` (careful - see "Config warning")                      |

---

## How to make a change and see it live

1. Edit the file on GitHub (click it, then the pencil) or locally.
2. Commit it.
3. GitHub rebuilds the site automatically (about 2 minutes).
4. Refresh. If nothing changed, hard-refresh (**Ctrl+Shift+R**, or a private window) - the browser caches the old version. Favicons cache hardest of all.

No build commands needed. GitHub Actions does it.

---

## Navigation (the menu)

The top menu is built from the pages in `_pages/`. Each page's front matter controls it:

```yaml
nav: true # true = show in the menu
nav_order: 4 # lower = further left
```

Three tabs are **dropdowns**, each defined by a small stub page with `dropdown: true` and a `children:` list:

- **Projects ▾** (`_pages/projects_dropdown.md`): `work` → `/projects/#work`, `padyatra` → `/projects/#padyatra`. The actual page is `_pages/projects.md` (kept at `/projects/`, with `nav: false`).
- **CV ▾** (`_pages/cv_dropdown.md`): `cv`, `journey`.
- **PhD ▾** (`_pages/dropdown.md`): `dashboard`, `daily`, `progress`, `handover`, `training`.

To add a page under a dropdown, add a line to that `children:` list. To make a page its own top-level tab instead, set `nav: true` on the page and remove it from the list.

---

## Site structure

| Menu                | Page                  | File(s)                                    | What it is                                            |
| ------------------- | --------------------- | ------------------------------------------ | ----------------------------------------------------- |
| About               | `/`                   | `_pages/about.md`                          | Landing: bio, selected papers, news                   |
| Blog                | `/blog/`              | `_posts/`                                  | Writing and reflections                               |
| Publications        | `/publications/`      | `_pages/publications.md`                   | Papers, from BibTeX                                   |
| Projects ▾ work     | `/projects/#work`     | `_pages/projects.md` + `_projects/`        | Research and community projects                       |
| Projects ▾ padyatra | `/projects/#padyatra` | `_projects/*.md` (`category: padyatra`)    | "The long walk": conference travel + community, + map |
| CV ▾ cv             | `/cv/`                | `_pages/cv.md` + `_data/cv.yml`            | Academic CV + PDFs + career chart                     |
| CV ▾ journey        | `/journey/`           | `assets/html/journey.html`                 | Timeline of education and work (filterable)           |
| Repositories        | `/repositories/`      | `_pages/repositories.md`                   | GitHub activity                                       |
| PhD ▾ dashboard     | `/dashboard/`         | `assets/html/dashboard.html`               | Goals / journey tracker                               |
| PhD ▾ daily         | `/daily/`             | `assets/html/daily.html`                   | Daily momentum and streak                             |
| PhD ▾ progress      | `/progress/`          | `assets/html/progress.html`                | Chapters, milestones, countdown                       |
| PhD ▾ handover      | `/handover/`          | `_pages/handover.md`                       | Supervisory handover checklist + research briefing    |
| PhD ▾ training      | `/training/`          | `_pages/training.md`                       | Training and development                              |
| People              | `/people/`            | `_pages/profiles.md` + `_pages/about_*.md` | Collaborators and colleagues                          |
| Adjacent            | `/adjacent/`          | `_pages/adjacent.md` + two visualisations  | The universes I did not enter (see below)             |

---

## Padyatra and the map

_Padyatra_ (a journey on foot) is a section under **Projects** for the conferences and communities my research has carried me through, framed as one long walk. Each stop is a file in `_projects/` with `category: padyatra` (for example `chiwork-2024.md`, `asian-chi-2021.md`, `ecscw-2025.md`). The intro and the embedded city map live in `_pages/projects.md`.

The city map is `assets/html/journey-map.html` - a self-contained map (real country outlines) that traces the cities from Delhi to Swansea and plays through time. It is a **generated** file: the cities and the ordered walk are defined in its data block. Changing a pin's note or year is a quick edit in that file; adding a brand-new city needs the map regenerated (the coordinates are projected), so that one is easiest to hand off.

The same conference and community entries also appear on the **journey timeline** (`assets/html/journey.html`) under the "Conferences" filter.

---

## Adjacent (the reflective page)

`/adjacent/` is the personal counterpart to the CV: the exams, roles and chances that did not become my life. It holds two self-contained visualisations in `assets/html/`:

- `spacetime.html` - a world-line through spacetime (the one life I lived, with the roads not taken branching off).
- `forks.html` - "the garden of forking paths", drawn as a tree growing upward from Ghaziabad (the root, my family) into a crown of leaves at now.

Both use a deep-space style, kept separate from the clean professional look so the site has two clear voices.

---

## The "Facets" game (hidden)

`assets/js/lenses.js` is a small, self-contained script loaded site-wide (via `_includes/scripts.liquid`). It hides a clue on seven different pages; finding each one reveals a facet of me, and finding all seven unlocks a "work with me" invite. Progress is saved in the visitor's own browser. The seven facets, their copy, and which page each clue sits on are all defined at the top of that file.

---

## The favicon (ħ)

The site icon is **ħ**, the reduced Planck constant - chosen for its meaning (see the blog post "Why my favicon is ħ"). It is flat and solid, built on a grid, and it flips between black-on-white and white-on-black for dark browser tabs.

- Source and sizes: `assets/img/favicon.svg` (adaptive), `favicon.ico`, `favicon-16/32`, `apple-touch-icon.png`, `android-chrome-192/512`.
- Wired via `icon:` in `_config.yml` plus the link tags in `_includes/head.liquid`.
- The footer carries a one-line note that links the icon to its explainer post.

---

## Cloud saving for the trackers

The dashboard, daily and progress trackers can save entries **to the cloud** so they sync privately across devices (only your Google account can read or write them), using a free Firebase database.

- Not set up? The trackers still work - they save in your browser only.
- To turn it on, follow **`FIREBASE_SETUP.md`** (one-time), then fill in your keys in `assets/js/firebase-config.js`.
- The pill at the bottom-left of each tracker shows the state and the Sign in / Sign out button.

---

## Config warning

`_config.yml` controls the whole site. The `third_party_libraries` block loads jQuery and other libraries that the dropdowns and CV tables depend on. **Do not delete it** - if the dropdowns stop opening or the CV tables go blank, that block is usually why. The site is a **root user site**, so `baseurl` is empty (`""`); links use root-relative paths like `/projects/`.

---

## Research context

My PhD investigates how tacit knowledge - the expertise that lives in people's hands and intuition rather than in manuals - emerges in community electronics repair settings like repair cafes. I use ethnographic methods, systematic reviews and participatory design to understand how repair knowledge can be captured, shared and supported through technology.

This sits at the intersection of Human-Computer Interaction (HCI), Computer-Supported Cooperative Work (CSCW), and responsible innovation. The work is funded by the EPSRC Centre for Doctoral Training and supported by BT.

---

## Technical notes

- Built with [Jekyll](https://jekyllrb.com/) using the [al-folio](https://github.com/alshedivat/al-folio) theme.
- Deployed via GitHub Actions to GitHub Pages.
- Publications rendered from BibTeX via [jekyll-scholar](https://github.com/inukshuk/jekyll-scholar).
- Interactive pieces (trackers, journey timeline, city map, Adjacent visualisations) are standalone HTML embedded with an `<iframe>`.
- Formatting is checked by Prettier in CI. If a change fails the "Prettier" check, it just needs reformatting, not a content fix.

---

## Contact

- **Email:** pranjal.jain@swansea.ac.uk
- **LinkedIn:** [linkedin.com/in/pranjaljain1](https://www.linkedin.com/in/pranjaljain1/)
- **Google Scholar:** [scholar.google.com](https://scholar.google.com/citations?user=jlLRqUEAAAAJ&hl=en)
- **ORCID:** [0000-0003-0204-0092](https://orcid.org/0000-0003-0204-0092)
- **Medium:** [@jain-pranjal](https://medium.com/@jain-pranjal)
- **GitHub:** [pranjal-jain-hci](https://github.com/pranjal-jain-hci)

---

## License

The al-folio theme is available under the [MIT License](LICENSE). Site content (text, publications, images) is my own.

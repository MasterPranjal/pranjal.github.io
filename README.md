# pranjal.github.io

Personal academic website for **Pranjal Jain** - PhD researcher at the Computational Foundry, Swansea University.

**Live site:** [masterpranjal.github.io/pranjal.github.io](https://masterpranjal.github.io/pranjal.github.io/)

---

## Editing cheat sheet (start here)

Everything on the site is plain text. To change something, open the file listed below, edit it, and save. Here is where each thing lives:

| I want to change...                      | Open this file                 | What to do                                                                           |
| ---------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------ |
| My homepage bio / intro                  | `_pages/about.md`              | Edit the text below the `---` block                                                  |
| My CV content (education, jobs, grants)  | `_data/cv.yml`                 | Each section is a labelled list - copy an existing entry and change the values       |
| The downloadable CV / cover letter PDFs  | `assets/pdf/` + `_pages/cv.md` | Drop a new PDF in `assets/pdf/`, then update the matching link in `_pages/cv.md`     |
| The "career streams" chart on the CV     | `assets/html/cv-viz.html`      | Edit the `BLOCKS` list near the top (see the HOW TO EDIT note inside)                |
| A person on the People page              | `_pages/about_<name>.md`       | Edit their bio paragraph and links                                                   |
| Who appears on the People page (+ order) | `_pages/profiles.md`           | Each person is a block - reorder, add, or remove them                                |
| The interactive dashboard (goals)        | `assets/html/dashboard.html`   | Edit the goals list near the top (see the HOW TO EDIT note inside)                   |
| The Daily tracker                        | `assets/html/daily.html`       | Edit the `HABITS` list (see the HOW TO EDIT note inside)                             |
| The Research Progress tracker            | `assets/html/progress.html`    | Edit the `CHAPTERS`, `METRICS`, `MILESTONES` lists (see the HOW TO EDIT note inside) |
| The Journey map / timeline               | `assets/html/journey.html`     | Edit the places/timeline data near the top                                           |
| The navigation menu (tabs + dropdowns)   | see "Navigation" below         | Each page's `nav:` and `nav_order:` control this                                     |
| Publications                             | `_bibliography/papers.bib`     | Add a BibTeX entry; add `selected={true}` to feature it on the homepage              |
| Social / contact links (icons)           | `_data/socials.yml`            | Edit email, GitHub, LinkedIn, Scholar, ORCID                                         |
| Projects                                 | `_projects/*.md`               | One file per project; copy `1_project.md` as a template                              |
| Training entries                         | `_pages/training.md`           | Edit the text below the `---` block                                                  |
| Site-wide settings (title, description)  | `_config.yml`                  | Careful here - see "Config warning" below                                            |

---

## How to make a change and see it live

1. Open the file on GitHub (click it, then the pencil icon) or edit it locally.
2. Make your change and commit it (on GitHub: "Commit changes").
3. GitHub rebuilds the site automatically. Wait about 2 minutes.
4. Refresh the live site. If you do not see the change, do a hard refresh (**Ctrl+Shift+R**, or open a private/incognito window) - your browser caches the old version.

That is the whole workflow. No build commands needed - GitHub does it for you.

---

## Cloud saving for the dashboards

The dashboard, daily and progress trackers can save your entries **to the cloud**
so they persist and sync across all your devices, privately (only your Google
account can read or write them). This uses a free Firebase database.

- Not set up yet? The trackers still work - they just save in your browser only.
- To turn on cloud saving, follow **`FIREBASE_SETUP.md`** (one-time, ~10 minutes),
  then fill in your keys in `assets/js/firebase-config.js`.
- The small pill at the bottom-left of each tracker shows the current state
  ("Saved on this device" vs "Synced to cloud") and has the Sign in / Sign out button.

---

## Navigation (the menu)

The top menu is built from the pages in `_pages/`. Each page's front matter (the block between the `---` lines at the top) controls whether and where it appears:

```yaml
nav: true # true = show in the menu, false = hide
nav_order: 4 # lower numbers appear further left
```

Two menus are **dropdowns** (a tab that opens a list):

- **CV dropdown** is defined in `_pages/cv_dropdown.md` - its `children:` list holds `cv` and `journey`.
- **PhD dropdown** is defined in `_pages/dropdown.md` - its `children:` list holds `dashboard`, `daily`, `progress`, `training`.

To add a page under a dropdown, add a line to that `children:` list:

```yaml
children:
  - title: dashboard
    permalink: /dashboard/
  - title: my new page # <- add like this
    permalink: /my-new-page/
```

To move a page out of a dropdown and make it its own top-level tab, remove it from the `children:` list and set `nav: true` on its own page file.

---

## Site structure

| Menu            | Page             | File                                       | What it is                                      |
| --------------- | ---------------- | ------------------------------------------ | ----------------------------------------------- |
| About           | `/`              | `_pages/about.md`                          | Landing page: bio, selected papers, news        |
| Publications    | `/publications/` | `_pages/publications.md`                   | Papers, auto-generated from BibTeX              |
| Projects        | `/projects/`     | `_pages/projects.md` + `_projects/`        | Research and community projects                 |
| CV ▾ cv         | `/cv/`           | `_pages/cv.md` + `_data/cv.yml`            | Academic CV + downloadable PDFs + career chart  |
| CV ▾ journey    | `/journey/`      | `assets/html/journey.html`                 | Interactive map + timeline across India and UK  |
| PhD ▾ dashboard | `/dashboard/`    | `assets/html/dashboard.html`               | Interactive goals / journey tracker             |
| PhD ▾ daily     | `/daily/`        | `assets/html/daily.html`                   | Daily momentum: priorities, rhythm, streak      |
| PhD ▾ progress  | `/progress/`     | `assets/html/progress.html`                | Weekly/monthly: chapters, milestones, countdown |
| PhD ▾ training  | `/training/`     | `_pages/training.md`                       | Training and professional development           |
| People          | `/people/`       | `_pages/profiles.md` + `_pages/about_*.md` | Collaborators and colleagues                    |
| Blog            | `/blog/`         | `_posts/`                                  | Writing                                         |
| Repositories    | `/repositories/` | `_pages/repositories.md`                   | GitHub activity                                 |

The four dashboards are **self-contained HTML files** in `assets/html/`. Each one keeps your edits (checkboxes, sliders, notes) in your own browser only - nothing is saved to the site or shared. At the top of each file there is a plain-English **HOW TO EDIT** note telling you exactly which list to change.

---

## Config warning

`_config.yml` controls the whole site. One block in particular, `third_party_libraries`, loads jQuery and other libraries that the navigation dropdowns and CV tables depend on. **Do not delete it** - if the dropdowns stop opening or the CV tables go blank, that block is usually the cause.

---

## Research context

My PhD investigates how tacit knowledge - the kind of expertise that lives in people's hands and intuition rather than in manuals - emerges in community electronics repair settings like repair cafes. I use ethnographic methods, systematic reviews and participatory design to understand how repair knowledge can be captured, shared and supported through technology.

This sits at the intersection of Human-Computer Interaction (HCI), Computer-Supported Cooperative Work (CSCW), and responsible innovation. The work is funded by the EPSRC Centre for Doctoral Training and supported by BT Labs.

---

## Technical notes

- Built with [Jekyll](https://jekyllrb.com/) using the [al-folio](https://github.com/alshedivat/al-folio) theme
- Deployed via GitHub Actions to GitHub Pages (`.github/workflows/deploy.yml`)
- Publications rendered from BibTeX via [jekyll-scholar](https://github.com/inukshuk/jekyll-scholar)
- The dashboards and journey map are standalone HTML (no Jekyll layout), embedded into their pages with an `<iframe>`
- Formatting is checked by Prettier in CI - if a change fails the "Prettier" check, it just needs reformatting, not a content fix

---

## Contact

- **Email:** pranjal.jain@swansea.ac.uk
- **LinkedIn:** [linkedin.com/in/pranjaljain1](https://www.linkedin.com/in/pranjaljain1/)
- **Google Scholar:** [scholar.google.com](https://scholar.google.com/citations?user=jlLRqUEAAAAJ&hl=en)
- **ORCID:** [0000-0003-0204-0092](https://orcid.org/0000-0003-0204-0092)
- **GitHub:** [MasterPranjal](https://github.com/MasterPranjal)

---

## License

The al-folio theme is available under the [MIT License](LICENSE). Site content (text, publications, images) is my own.

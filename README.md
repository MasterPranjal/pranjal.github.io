# pranjal.github.io

Personal academic website for **Pranjal Jain** - PhD researcher at the Computational Foundry, Swansea University.

**Live site:** [masterpranjal.github.io/pranjal.github.io](https://masterpranjal.github.io/pranjal.github.io/)

---

## What this is

This is my public-facing academic profile. It started as a fork of the [al-folio](https://github.com/alshedivat/al-folio) Jekyll theme and has grown into something that reflects how I actually work and think - across disciplines, across borders, and always with people at the centre.

I am building this site to do a few things:

- **Make my research findable.** Papers, talks and ongoing PhD work in one place, linked to Google Scholar and ORCID.
- **Show the journey, not just the destination.** An interactive map of everywhere I have studied and worked - from Vellore to Swansea - because the path matters as much as the CV line items.
- **Track progress openly.** A live PhD dashboard where I log milestones, deadlines and submission targets. This keeps me accountable and gives collaborators a quick view of where things stand.
- **Connect communities.** My work has always been about bridging - South Asia and Europe, design and engineering, academia and practice. The site reflects that.

---

## Site structure

| Page                                | What it does                                                                   |
| ----------------------------------- | ------------------------------------------------------------------------------ |
| **About** (`/`)                     | Landing page with bio, selected papers and news                                |
| **Publications** (`/publications/`) | Full list of papers, auto-generated from BibTeX                                |
| **CV** (`/cv/`)                     | Academic CV - education, experience, grants, service                           |
| **Journey** (`/journey/`)           | Interactive SVG map and timeline of education and work across India and the UK |
| **Dashboard** (`/progress/`)        | PhD progress tracker with milestones, submission targets and reading lists     |
| **Blog** (`/blog/`)                 | Writing (when I get round to it)                                               |
| **Projects** (`/projects/`)         | Research and side projects                                                     |
| **Repositories** (`/repositories/`) | GitHub activity                                                                |

---

## Key files to know

If you are me coming back to this after a break, or someone helping me maintain it:

- `_data/cv.yml` - All CV content lives here. Edit this to update education, experience, grants or service entries.
- `_bibliography/papers.bib` - BibTeX file for publications. Add `selected={true}` to show a paper on the homepage.
- `_data/socials.yml` - Social links (email, GitHub, LinkedIn, Google Scholar, ORCID). These render as icons on the site.
- `_config.yml` - Site-wide settings. The `jekyll_get_json` block is commented out so the CV uses `_data/cv.yml` instead of the JSON resume format.
- `_pages/about.md` - Homepage content and bio text.
- `journey.html` - Self-contained interactive map page (HTML/CSS/JS/SVG, no layout dependency).
- `progress-dashboard.html` - PhD dashboard (also self-contained).
- `.github/workflows/deploy.yml` - GitHub Actions deployment workflow.

---

## How I think about this site

I am not a web developer. I am an HCI researcher who cares about how information is structured and presented. This site is a design project as much as it is a professional necessity.

A few principles I follow:

**Show, don't just list.** The journey map exists because a bullet list of institutions does not capture what it means to move across six cities and two countries over fifteen years. The dashboard exists because "PhD in progress" tells you nothing useful.

**Keep it honest.** The CV pulls from real data - ORCID, Google Scholar, actual publication DOIs. I would rather have fewer entries that are correct than a padded list.

**Build in public.** This repo is public. The dashboard is public. I believe in open research practice and that includes being transparent about where I am in the process.

**Iterate, don't perfect.** Some pages are rough. The blog is mostly empty. That is fine. This site grows with me.

---

## Research context

My PhD investigates how tacit knowledge - the kind of expertise that lives in people's hands and intuition rather than in manuals - emerges in community electronics repair settings like repair cafes. I use ethnographic methods, systematic reviews and participatory design to understand how repair knowledge can be captured, shared and supported through technology.

This sits at the intersection of Human-Computer Interaction (HCI), Computer-Supported Cooperative Work (CSCW), and responsible innovation. The work is funded by the EPSRC Centre for Doctoral Training and supported by BT Labs.

---

## Technical notes

- Built with [Jekyll](https://jekyllrb.com/) using the [al-folio](https://github.com/alshedivat/al-folio) theme
- Deployed via GitHub Actions to GitHub Pages
- Publications rendered from BibTeX via [jekyll-scholar](https://github.com/inukshuk/jekyll-scholar)
- Ruby 3.3, deployed on ubuntu-latest
- Interactive pages (journey map, dashboard) are standalone HTML with no Jekyll layout dependency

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

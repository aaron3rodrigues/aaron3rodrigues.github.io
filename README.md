# aaron3rodrigues.github.io

Portfolio of Aaron Rodrigues. Static site built with [Astro](https://astro.build), deployed to GitHub Pages by GitHub Actions.

## Run it
```sh
npm ci
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
```
Needs Node 22.23.4 or newer (Astro 7).

## Add a project
Add one file, `src/content/projects/<slug>.mdx`. The frontmatter schema lives in `src/content.config.ts`:
`title, slug, date, date_label, tags[], headline_metric, headline_label, summary, featured, order, cover, cover_alt, links{live, report, repo, workbook}`.
The project gets its own page at `/projects/<slug>/`, a card on `/projects/`, and a place on the home page.

## Where things live
- `src/styles/tokens.css`: colors and type, matched to the Storm Atlas app. Retheme from here.
- `src/data/site.ts`: name, contact details, positioning line, skills.
- `public/resume.pdf`: the résumé. Replace this file to update it.

## Deploy
`.github/workflows/deploy.yml` runs on every push to `main`. It takes effect once **Settings → Pages → Source** is set to **GitHub Actions**. Until then Pages serves `main` from the branch root.

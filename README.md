# Portfolio — Muhammad Andi Alfiansyah

Personal portfolio site built with **Astro 7** and **Tailwind CSS 4**. Fully static, bilingual (English / Indonesian), dark theme.

## Quick start

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in ./dist
npm run preview  # preview the production build
```

## Editing content

Everything the page shows lives in one file:

```
src/data/content.ts
```

- `profile` — name, email, phone, WhatsApp, location, CV path
- `stackPool` — skill chips shared by both languages
- `copy.en` / `copy.id` — all texts, projects, experience, education, contact

Add a project: append an item to `copy.en.projects.items` **and** `copy.id.projects.items`
(keep the same order — the two arrays are rendered side by side).

## Replacing the CV

Drop the new PDF at:

```
public/cv/Resume_Muhammad_Andi_Alfiansyah.pdf
```

The header and hero "Download CV" buttons point to `profile.cv`.

## Language

- Default language: English (`<html data-lang="en">`)
- Toggle button in the header switches to Indonesian instantly and remembers the choice in `localStorage`.
- Deep link: `/?lang=id` opens the page in Indonesian.

## Structure

```
src/
  components/   Header, Hero, About, Projects, Experience, Skills, Education, Contact, Footer
  data/         content.ts (all copy + data)
  layouts/      Layout.astro (head, fonts, theme, language boot script)
  pages/        index.astro
  styles/       global.css (Tailwind theme tokens + component styles)
public/
  cv/           downloadable CV
  favicon.svg
```

## Deployment

The build is plain static HTML, so any static host works:

- **Vercel / Netlify** — build command `npm run build`, output directory `dist`
- **GitHub Pages** — push `dist` (or use an action); add `site` and `base` in `astro.config.mjs` if hosted on a subpath.

# rethinasukumar.github.io

Personal engineering portfolio and technical notes for **Rethina Kumar Sukumar**, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Local Development

Requires **Node.js 20+** (LTS recommended).

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Content

- **Profile, Experience, Skills & Certifications:** Edit `src/data/profile.ts`
- **Projects & Case Studies:** Add or edit Markdown files in `src/content/projects/`
- **Technical Notes (Blog):** Add or edit Markdown files in `src/content/notes/`
- **Profile Photo:** Drop your headshot at `public/avatar.jpg` and swap the monogram block in `src/components/AuthorSidebar.astro`

## Deploying to GitHub Pages

1. Create a public repository named `rethinasukumar.github.io` under your GitHub account.
2. Push this repository to `main`.
3. In GitHub repo settings → **Pages** → set **Source** to **GitHub Actions**.
4. Every push to `main` automatically builds and deploys via `.github/workflows/deploy.yml`.

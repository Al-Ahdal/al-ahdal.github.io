# Ahmed Al Ahdal — Professional Portfolio

React + TypeScript + Vite. Arabic/English portfolio for GitHub Pages, with a persistent language and appearance preference, project filtering and product links, career history, selected research, CV download and email-draft contact form.

## Run locally

Use Node.js 22 (current supported version for the included Vite release).

```bash
npm ci
npm run dev
```

Production validation:

```bash
npx tsc --noEmit -p tsconfig.app.json
npm run build
npm run preview
```

## Project links and artwork

The entries in `src/lib/portfolio.ts` use local artwork in `public/projects/`. Eight linked projects show public website captures. CareTech uses its original illustrated product cover because the page requires verification. The five projects with no public URL each use a distinct illustrative dashboard. Their charts are fictional and the blur is baked into the JPEG files.

The interactive hero uses WebGL with a static fallback. It responds to the system reduced-motion preference and pauses offscreen.

The branch includes a development URL for Al-Kathiry. Confirm its suitability for public sharing before publishing. EazyCare links to Smart Mind’s public product description.

## GitHub Pages

The target is `Al-Ahdal/al-ahdal.github.io` with the site served at the domain root. The workflow builds from the lock file and deploys the contents of `dist` on pushes to `main` or manual dispatch. The contact form opens an email draft. The local development server does not send email.

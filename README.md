# vlasovapolina.com

Portfolio of Polina Vlasova. Next.js, no UI libraries.

- `lib/content.ts`: all texts, images, tags and filter categories (to be replaced by the CMS)
- `components/home`: home page and project popup; `behaviour.js` holds the interactions
- `app/globals.css`: tokens from Figma and all styles
- `app/home/[slug]`: direct links to projects, e.g. `/home/project-6`

`npm run dev` starts it locally. `main` is the live site; work goes to branches, and Vercel builds a preview of each.

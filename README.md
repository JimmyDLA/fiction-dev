# Fiction Dev

> **"Making Imagination Reality."**

Marketing site for Fiction Development, a small software studio. Built with Vite, React, TypeScript, and Tailwind, and deployed to GitHub Pages at [https://jimmydla.github.io/fiction-dev/](https://jimmydla.github.io/fiction-dev/).

## Fill these in before launch

All contact details live in [`src/config/site.ts`](src/config/site.ts):

| Placeholder | What to replace |
| --- | --- |
| `YOUR_EMAIL@example.com` | The studio inbox |
| `https://formspree.io/f/YOUR_FORM_ID` | A Formspree (or similar) form endpoint |
| `phone` | Optional phone number, or leave empty |
| `bookingUrl` | Optional booking link, or leave empty |

You can also set `VITE_FORM_ENDPOINT` at build time.

Portfolio and testimonials are data files with labeled placeholders:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)
- [`src/data/testimonials.ts`](src/data/testimonials.ts)

Until the form endpoint is set, the contact form falls back to `mailto:`.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:8080](http://localhost:8080).

## Production build

GitHub Pages needs the `/fiction-dev/` base path:

```bash
BASE_PATH=/fiction-dev/ npm run build
```

The GitHub Actions workflow in `.github/workflows/deploy.yml` does this automatically on pushes to `master` and `dev`.

## Scripts

- `npm run dev` — local server
- `npm run build` — typecheck and production build
- `npm run preview` — preview the production build
- `npm run lint` — ESLint

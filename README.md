# Portfolio

Source of [aditya-mittal.adityamittal529.workers.dev](https://aditya-mittal.adityamittal529.workers.dev): internships, projects, side builds and failed ideas on one static page.

Next.js (static export), TypeScript and CSS Modules. No server and no tracking.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # writes the static site to out/
```

## Where things are

| Path | What it holds |
|---|---|
| `src/lib/content.ts` | Every fact on the page: roles, projects, lab, failed ideas, stack |
| `src/lib/profile.ts` | Contact details and the site address |
| `src/components/` | One component and one stylesheet per section |
| `src/app/globals.css` | Colour, type and spacing tokens for both themes |
| `public/og.png` | Picture shown when the link is shared |
| `DESIGN.md`, `PRODUCT.md` | Design rules, and who the page is for |

To add a failed idea, append an entry to `FAILED_IDEAS`. The section, its count and the console (press `/`) update themselves.

## Deploy

Cloudflare builds and publishes every push to `main` (see `wrangler.jsonc`).

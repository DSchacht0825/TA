# TA Handyman — Marketing Site

Static React + Vite landing page for TA Handyman (Dublin / Greater Columbus,
OH), built to be sent by text/SMS link.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this repo to GitHub (not connected to a remote yet — add one with
   `git remote add origin <your-repo-url>` then `git push -u origin main`).
2. In Vercel, "Add New Project" → import the GitHub repo.
3. Framework preset: **Vite**. Build command `npm run build`, output
   directory `dist` (Vercel usually auto-detects these).
4. Deploy.

## Important: after your first deploy, update the link-preview image URL

`index.html` currently points `og:image` / `twitter:image` at the relative
path `/og-image.png`. That works for most SMS/iMessage link previews, but
for maximum compatibility, once you know your live Vercel domain (e.g.
`https://ta-handyman.vercel.app`), update these two lines in `index.html`
to the **absolute** URL:

```html
<meta property="og:image" content="https://YOUR-DOMAIN.vercel.app/og-image.png" />
<meta name="twitter:image" content="https://YOUR-DOMAIN.vercel.app/og-image.png" />
```

Then redeploy. You can test how the link preview will look by pasting the
URL into the [OpenGraph.xyz](https://www.opengraph.xyz/) checker or by
texting the link to yourself.

## Editing business info

All business details (phone, address, hours, services, reviews) live in
`src/data/business.js` — edit that file to update content across the whole
site.

## Assets

- `public/logo.jpg` — the real TA Handyman logo (provided by the client).
  Used directly in the header/footer and composited into the OG preview
  image.
- `public/og-image.png` — generated via `scripts/gen_og_image.py` (requires
  Python + Pillow). Re-run after editing the script if you want to tweak
  the preview image.
- `public/favicon-48.png`, `public/apple-touch-icon.png` — resized from the
  real logo.

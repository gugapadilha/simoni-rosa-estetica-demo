# Dra. Simoni Rosa — demo site

Unofficial preview built by Heroic Spirits to show Dra. Simoni Rosa
(Reabilitação Oral e Estética, Torres and Osório, RS) what her site could look
like in place of the free Wix site. It is **not** her official site:

- every page sends `noindex, nofollow` (meta tag + `X-Robots-Tag` header) and
  `robots.txt` disallows everything;
- a visible banner and the footer say it is an unofficial demo;
- anything not confirmed shows a dashed **"a confirmar"** tag (see
  `CONTENT-TODO.md`).

It is a health service page, so the copy follows what she already publishes
(Wix site and Instagram) and makes no promises: no prices, no before/after
photos, no testimonials, no "guaranteed" or "best" wording. A unit test checks
the treatment texts for that.

The site lives under the path **`/simoni-rosa-estetica-demo`** (Next.js
`basePath`), so it can be served at
`https://www.heroicspiritsfate.com/simoni-rosa-estetica-demo` through a rewrite
in the Heroic Spirits project.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript (strict)
- CSS Modules + design tokens in `src/app/globals.css` (plum, orchid, lilac
  mist and a thin gold, taken from her Instagram arts)
- Self-hosted fonts (Cormorant Garamond, Manrope — SIL OFL) via `next/font/local`
- Pre-optimised WebP photos in `public/img` (320–1080 px) served through a
  custom `next/image` loader, so no image optimisation service is needed
- Light and dark themes: follows the system setting until the visitor picks
  one with the moon/sun button in the header (saved in `localStorage` under
  `simoni-theme`; the inline script in `src/lib/theme.ts` sets it before paint)
- WhatsApp buttons open `wa.me` with a short greeting already typed
- No environment variables, no backend, no tracking

```
src/
  app/            layout, page, robots, not-found, global styles
  components/     shared UI (buttons, tags, icons, petal mark) and layout
  content/        business facts, photos and treatment texts (single source of content)
  features/       hero, about, rinomodelação, treatments, locations, closing call
  lib/            site config, links, image loader, theme, structured data
scripts/          build-static.mjs, optimize_images.py
source-images/    cropped originals used to generate public/img
tests/            node:test unit tests (contact data, copy rules, theme script)
```

## Run locally (Windows PowerShell)

Needs Node.js 22.6 or newer.

```powershell
npm ci
npm run dev
```

Open http://localhost:3000/simoni-rosa-estetica-demo

Checks:

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

## Deploy (Vercel, separate project)

1. Create an empty GitHub repository named `simoni-rosa-estetica-demo` and
   push this folder as its root:

   ```powershell
   cd simoni-rosa-estetica-site
   git init
   git add .
   git commit -m "Dra. Simoni Rosa demo site"
   git branch -M main
   git remote add origin https://github.com/<your-user>/simoni-rosa-estetica-demo.git
   git push -u origin main
   ```

2. In Vercel: **Add New → Project → Import** that repository.
   - Framework preset: **Next.js** (auto-detected)
   - Root directory: `./`
   - Build command / output: defaults
   - Environment variables: none
3. Deploy. Check `https://<project>.vercel.app/simoni-rosa-estetica-demo`
   (the bare `https://<project>.vercel.app/` redirects there).
4. In the **Heroic Spirits** Vercel project, set `SIMONI_DEMO_ORIGIN` to the
   demo's Vercel URL (for example `https://simoni-rosa-estetica-demo.vercel.app`,
   no path), for Production, merge the PR that adds the rewrite and redeploy.

The rewrite forwards the **whole path, prefix included**, because every page
and asset of this demo lives under `/simoni-rosa-estetica-demo`:

```
/simoni-rosa-estetica-demo          -> ${SIMONI_DEMO_ORIGIN}/simoni-rosa-estetica-demo
/simoni-rosa-estetica-demo/:path*   -> ${SIMONI_DEMO_ORIGIN}/simoni-rosa-estetica-demo/:path*
```

No DNS change is needed: the domain already points at the Heroic Spirits
project, which proxies this path to the demo project.

## Other hosts

`npm run build:static` writes a plain static export to `out/`. Because of the
`basePath`, upload the contents of `out/` into a folder named
`simoni-rosa-estetica-demo` on the host. The static export cannot send the
`X-Robots-Tag` header, so add it in the host's config (the meta tag and
`robots.txt` are still there).

## Updating content

- Facts (CRO, WhatsApp, e-mail, Instagram, addresses, hours):
  `src/content/business.ts`. Each fact has a `status`; set it to
  `"confirmed"` with its source once she confirms it, and remove the matching
  `ConfirmTag` in the component.
- Treatment texts and the rinomodelação points: `src/content/treatments.ts`.
- Photos: put new originals in `source-images/`, list them in
  `src/content/photos.ts`, then run `python scripts/optimize_images.py`
  (needs Pillow).
- Logo: `src/components/ui/PetalMark.tsx` and `public/icon.svg` are stand-ins;
  replace them with her SVG.
# simoni-rosa-estetica-demo

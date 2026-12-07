# Md. Ashraful Islam — Portfolio (React + Vite)

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build
```bash
npm run build      # outputs the deployable site to ./dist
npm run preview    # test the production build locally
```

## Deploy (pick one)
- **Netlify** – drag the `dist/` folder onto app.netlify.com/drop, or connect the repo
  (build command `npm run build`, publish directory `dist`).
- **Vercel** – import the repo; framework preset "Vite" is detected automatically.
- **Cloudflare Pages** – build command `npm run build`, output directory `dist`.
- **GitHub Pages** – push the contents of `dist/` to the `gh-pages` branch (the build uses
  relative paths, so it works in a sub-folder too).

## Edit your content
All text lives in **`src/data.js`**:
- `PROJECTS` – the work section. Order in the array = order on the page
  (Audit Pulse → Vote Matrix → VatXpert → OTMS → Skillshoper → Ayana Décor & Design → Marexis CRM → Quality Fashion BD → Sufif).
  To add a project, add one object (copy an existing one).
- `PROFILE.projectsDelivered` – the “projects delivered” number shown in the hero (currently `10+`).
- `EXPERIENCE`, `EXPERTISE`, `EDUCATION`, `CERTS`, `PROFILE` (email, phones, links).

Other files:
- `src/styles.css` – colours/fonts at the top (`:root` and `[data-theme="light"]`).
- `public/assets/` – photo, CV PDF, favicon, social image. Replace the CV PDF with the same file name.
- `index.html` – page title, meta description, social tags.

After you have a domain, change `og:image` / `twitter:image` in `index.html` to absolute URLs
(e.g. `https://yourdomain.com/assets/og-image.png`) so link previews work on LinkedIn/Facebook.

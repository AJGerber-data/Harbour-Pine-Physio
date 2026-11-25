# Harbour & Pine Physio

Concept website for a fictional Brisbane physiotherapy clinic. Portfolio piece only — **not a real business**.

Built with **Astro** and **Tailwind CSS**, static output, ready for **Cloudflare Pages**.

## Local development

Requirements: Node.js 22+.

```bash
cd harbour-pine-physio
npm install
npm run dev
```

Open the URL printed in the terminal (typically `http://localhost:4321`).

### Production build

```bash
npm run build
npm run preview
```

Static files are written to `dist/`.

## Cloudflare Pages deploy

1. Push this project to a Git repository (GitHub/GitLab) — see commands below.
2. In the Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → connect the repo.
3. Build settings (confirm these exactly):
   - **Framework preset:** Astro (or None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** 22 (set `NODE_VERSION=22` in environment variables if needed)
4. Deploy. Cloudflare will serve the static `dist` output.

### Add your GitHub remote and push

From the project root (`harbour-pine-physio`):

```bash
# Create an empty repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin cursor/harbour-pine-physio-57c8

# Optional: also publish as main
# git checkout -b main
# git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub account and repository name.

### Direct upload (no Git)

```bash
npm run build
npx wrangler pages deploy dist --project-name=harbour-pine-physio
```

## Site map

| Path | Page |
|------|------|
| `/` | Home |
| `/services` | Services |
| `/team` | Team |
| `/book` | Demo booking form |
| `/contact` | Contact + map placeholder |

The booking form does **not** send or store data. On submit it shows: *“This is a concept site – no booking was made.”*

## Brand notes

- Colours: deep teal, warm sand, off-white, charcoal
- Fonts: Fraunces (headings), Source Sans 3 (body)
- Australian English throughout
- Footer on every page: *Concept site by Elite Client – not a real clinic.*

## Licence

Concept / portfolio demo. Not affiliated with any real clinic.

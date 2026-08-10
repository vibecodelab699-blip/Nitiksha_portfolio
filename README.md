# Nitiksha Sharma — Graphic Designer Portfolio

A fast, animated, single-page portfolio built with **plain HTML, CSS and
JavaScript** — no framework, no build step. Just static files you can host
anywhere, including **GitHub Pages** for free.

**Dark editorial studio look** — charcoal base with pink / orange / violet
accents and an animated pen-nib motif, derived from the original portfolio deck.
The three case studies, the six tools and the Inalsa role are the deck's real
content; everything the deck didn't confirm (client, year, outcome, contact
links, start date) is left as a clearly marked placeholder for you to fill in.

---

## What's inside

```
nitiksha-portfolio/
├── index.html            ← the page (structure + content)
├── style.css             ← all styling + responsive rules
├── script.js             ← animations, project data, modal, filters
├── robots.txt            ← SEO
├── sitemap.xml           ← SEO
├── .gitignore
├── .github/
│   └── workflows/
│       └── deploy.yml    ← optional auto-deploy to GitHub Pages
└── assets/
    ├── favicon.svg       ← browser tab icon
    ├── og-image.svg      ← social-share preview image
    ├── resume.pdf        ← PLACEHOLDER — replace with your real resume
    ├── profile.webp      ← add your portrait here
    └── projects/         ← case-study images go here
```

---

## Run it locally

It's just files — open `index.html` in a browser and it works.

For the cleanest experience (so relative paths behave exactly like they will
online), serve the folder with any tiny static server, e.g.:

```bash
# Python (already on most machines)
python3 -m http.server 8080
# then open http://localhost:8080
```

---

## Host it on GitHub Pages

You have two options. **Option A is the simplest** and works because this site
needs no build step.

### Option A — deploy straight from the branch (recommended)

1. **Create the repo & push**

   ```bash
   cd nitiksha-portfolio
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

2. **Turn on Pages**
   On GitHub: **Settings → Pages → Build and deployment**
   - **Source:** *Deploy from a branch*
   - **Branch:** `main`  ·  **Folder:** `/ (root)`
   - **Save**

3. Wait ~1 minute. Your site is live at
   `https://<your-username>.github.io/<your-repo>/`

> If you use Option A, you can delete the `.github/` folder — you don't need it.

### Option B — auto-deploy with GitHub Actions

Use this if you'd rather have every push deploy automatically via the included
workflow (`.github/workflows/deploy.yml`).

1. Push the repo (same as step 1 above).
2. **Settings → Pages → Source:** choose **GitHub Actions**.
3. Every push to `main` now builds and deploys automatically. Watch progress
   under the **Actions** tab.

---

## ⚠️ One required setting: the URL path

GitHub Pages serves project sites from a sub-path
(`/<your-repo>/`). The site uses **relative paths** (`style.css`, `assets/...`)
so it already works under a sub-path — no config needed. 👍

The only things to update are the **absolute URLs** used for SEO and social
previews. Open `index.html`, `robots.txt` and `sitemap.xml` and replace every

```
https://your-username.github.io/nitiksha-portfolio/
```

with your real URL. (Search-and-replace across the three files.)

Using a **custom domain** instead? Point it in **Settings → Pages**, add a
`CNAME` file with your domain, and use `https://yourdomain.com/` in those URLs.

---

## Make it yours — quick edit guide

Everything you'll want to change lives in two places.

### 1. Text on the page → `index.html`
Search for `todo` (they're styled orange on the site) to find every placeholder:

- **Contact links** — email, LinkedIn, Behance, Instagram (Contact section)
- **Inalsa start year** (Experience section)
- **"years / clients" stat** (About section)

Update the `href="mailto:"` / `href="#"` links in the Contact section with your
real email and profile URLs at the same time.

### 2. Projects, tools & proficiency → `script.js`
Near the top you'll find two data blocks:

- **`PROJECTS`** — edit the three case studies or copy the shape to add more.
  Fill in `client`, `year` and `outcome` (currently `null`, shown as
  "to be confirmed"). Set `image` to e.g. `'assets/projects/project-01.webp'`
  once you add the file.
- **`TOOLS`** — the proficiency bars are *indicative*. Adjust each `level`
  (0–100) and `label` to your real skill level.

### Adding your photo
1. Drop `profile.webp` into `assets/`.
2. In `index.html`, find the `portrait` block (the `About` section) and replace
   the placeholder `<div class="ph">…</div>` with:
   ```html
   <img src="assets/profile.webp" alt="Portrait of Nitiksha Sharma" />
   ```

### Replace the resume
Swap `assets/resume.pdf` with your real PDF — **keep the file name** and the
Download / View Resume buttons keep working.

---

## Accessibility & performance

Built in, not bolted on:

- Responsive down to mobile (hamburger menu)
- Visible keyboard focus; modal closes on **Esc**
- `prefers-reduced-motion` respected — animations and the cursor glow switch off
- Semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`)
- Full SEO: title, meta description, Open Graph + Twitter cards, canonical,
  `robots.txt`, `sitemap.xml`, and JSON-LD `Person` structured data

---

## License

Personal portfolio for Nitiksha Sharma. The code is yours to use and adapt.

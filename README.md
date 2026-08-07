# Talha Mukhtar — Research Portfolio

A true multi-page static site (HTML/CSS/vanilla JS, no build step) built for
GitHub Pages. This README is written for someone who is not a professional
web developer.

---

## 1. File structure

```
/
├── index.html              Home
├── research.html           Research Experience (4 placements)
├── scholarly-work.html     Manuscript, proposals, posters, review, conferences
├── about.html               Bio, education, skills, honours, leadership
├── contact.html             Contact details
│
├── assets/
│   ├── css/style.css        ONE shared stylesheet for every page
│   └── js/main.js           ONE shared script (nav, image fallbacks, lightbox)
│
├── documents/
│   └── Talha-Mukhtar-CV.pdf The CV — linked from every page's "View CV" button
│
├── images/
│   ├── home/                 Hero photograph
│   ├── research/
│   │   ├── thesis/            Bachelor's thesis images
│   │   ├── reu/                REU-4 / Ohio State project images
│   │   ├── colistin/           Colistin resistance project images
│   │   └── nanoparticle/       Nanoparticle project images
│   ├── scholarly-work/         Poster / presentation scans
│   ├── events/                 Conference & workshop photos
│   └── about/                  Portrait / secondary photos
│
└── README.md                 This file
```

Every page loads the same `assets/css/style.css` and `assets/js/main.js` —
edit either file once and the change applies to the whole site.

---

## 2. How to add or replace images

Every image on the site is referenced by a plain file path, e.g.:

```html
<img src="images/home/reu-presentation.jpg" ...>
```

**To add a real photo:** save your file with the *exact* name and folder
shown in the path, and drop it into that folder. That's it — no code
changes needed. The moment a real file exists at that path, it will load
automatically.

**If you haven't added a photo yet:** nothing looks broken. Every image on
the site has a graceful placeholder built in — a soft bordered card that
names the exact file it's waiting for. This is handled automatically by
`assets/js/main.js` (it watches every image marked `data-fallback` and
swaps in the placeholder only if the real file is missing). Once the real
file is added at the right path, the placeholder disappears on its own —
you don't need to edit any code.

**Recommended aspect ratios** are noted in an HTML comment just above each
`<figure>` tag in the source — e.g. "landscape, roughly 3:2" for the hero
photo, "4:5" for portraits, "4:3" for instrument photos. You don't have to
match it exactly (the containers crop to fit), but matching it closely
means less of the photo gets cropped away.

**Clickable / enlargeable images:** any `<figure class="fig fig-click">`
opens in a lightbox (a full-screen enlarged view) when clicked. This
happens automatically — you don't need to do anything extra.

---

## 3. Where to put your CV

The CV lives at `documents/Talha-Mukhtar-CV.pdf`. To update it, replace that
file with your new PDF **using the exact same filename** — every "View CV" /
"Download CV" button on the site points to that one path, so nothing else
needs to change. If you want to use a different filename, you'll need to
update the `href="documents/Talha-Mukhtar-CV.pdf"` in each of the 5 HTML
files (a find-and-replace across all files works well here).

---

## 4. How to add another research project

Open `research.html` and copy one entire `<section>...</section>` block for
an existing project (e.g. the colistin resistance section is the shortest
template to copy). Paste it as a new section and edit:

1. The `id="..."` on the `<section>` tag — give it a unique short id.
2. The `story-label`, page title (`sec-title`/`h2`), and supervisor line.
3. The `pull-question`, and the Approach / Result / Contribution paragraphs.
4. The `.method-row` chips — one `<span class="method-tag">` per technique.
5. The `.res-row` links — point each to the right Google Drive URL, and
   make sure every external link keeps `target="_blank" rel="noopener noreferrer"`.
6. The image path(s) in the `<figure>` — pick a new folder under
   `images/research/` for that project's photos.

If you want it to also appear as a "Featured" project on the home page,
copy the `.feature-card` block in `index.html` and adjust similarly.

---

## 5. How to change a Google Drive link

Every external resource link (thesis, dissertation, certificates, posters,
proposals) is a plain `<a href="https://drive.google.com/...">` tag. Find
the text of the link (e.g. "Read Thesis", "View Certificate") in the
relevant HTML file and replace the URL inside `href="..."` with your new
link. Keep `target="_blank" rel="noopener noreferrer"` on every external
link — this makes it open in a new tab and is a basic security practice.

To make a Google Drive file viewable by visitors, make sure its sharing
setting is "Anyone with the link can view" — otherwise visitors will hit a
sign-in wall.

---

## 6. How to run / test locally

No build tools or installs are required. Two easy options:

**Option A — just open it:**
Double-click `index.html` and it will open in your browser. Internal links
between pages work fine this way. (A couple of very minor things, like
`fetch`-based features, would need a local server — but this site doesn't
use any, so plain double-click works.)

**Option B — a tiny local server (optional, closer to how GitHub Pages
serves it):**
If you have Python installed, open a terminal in this folder and run:

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

---

## 7. How to deploy / update on GitHub Pages

1. Create a GitHub repository (e.g. `talhamukhtar.github.io` for a
   user-level site, or any repo name for a project site).
2. Copy every file in this folder into the repository, preserving the
   folder structure exactly (the `assets/`, `images/`, `documents/`
   folders and all 5 HTML files at the repository root).
3. Commit and push to the `main` branch.
4. In the repository, go to **Settings → Pages**, set the source to the
   `main` branch and the root (`/`) folder, and save.
5. GitHub will publish the site at `https://<username>.github.io/<repo>/`
   (or `https://<username>.github.io/` if you used the special
   `<username>.github.io` repo name). It usually takes a minute or two
   after each push for changes to appear.

To update the live site later: edit files locally, commit, and push again —
GitHub Pages rebuilds automatically. There's no build step to run.

---

## Notes on what's already wired up

- **Accessibility**: semantic headings (one `<h1>` per page), visible
  keyboard focus outlines, alt text on every image, a "skip to content"
  link, and `prefers-reduced-motion` support are already in place — no
  action needed unless you add new content that skips a heading level.
- **Mobile nav**: the ☰ button and menu behaviour work automatically; you
  don't need to touch `main.js` unless you're adding a new page (see
  below).
- **Adding a whole new page**: copy `about.html` as a starting template
  (it has the simplest structure), rename it, update its `<title>`, and
  add a new `<a href="yourpage.html" data-nav="yourpage.html">Label</a>`
  line inside `<nav class="nav-links">` **in all 5 existing HTML files**
  (there's no shared header file in a plain static site, so the nav is
  duplicated on purpose — update it everywhere at once).

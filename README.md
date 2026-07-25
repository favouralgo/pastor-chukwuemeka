# Pastor Chukwuemeka Ezuka — Official Website

A fast, dependency-free static website. No build step, no framework, no loader
screens — just HTML, one CSS file, and vanilla JavaScript.

```
pastor-ezuka/
├── index.html            ← page structure (rarely touched)
├── css/styles.css        ← all styling, design tokens at the top
├── js/main.js            ← rendering & interactions (never touched for updates)
├── content/content.js    ← ★ THE ONLY FILE YOU EDIT FOR UPDATES ★
├── assets/favicon.svg    ← rounded favicon
└── README.md
```

## Updating content (no code changes)

Open `content/content.js` in any text editor:

- **New weekly sermon** → copy one block inside `sermons`, paste it at the top,
  change the title, date, scripture and link. Save. *Or* skip this file
  entirely and manage sermons from a Google Sheet — see "Adding news &
  sermons without editing any file" below.
- **Announcement / ministerial news** → same pattern inside `news`
  (`category: "announcement"` or `"ministerial"`), *or* skip this file
  entirely and manage news from a Google Sheet — see below.
- **Gallery photos** → add a line inside `gallery`.
- **Giving details / contact info** → edit the `giving` and `contact` sections.

If the site is hosted on Netlify or GitHub Pages, saving + committing the file
publishes the update automatically.

## Adding news & sermons without editing any file

News and sermons can each be managed from their own Google Sheet, so whoever
posts weekly updates never opens `content.js` at all. Set up either or both —
they work independently.

**News:**

1. Create a new Google Sheet. In row 1, add these exact column headers:
   `category | title | date | excerpt | body | image | link`
2. Fill in one row per news item:
   - **category** — `announcement` or `ministerial`.
   - **title** — the headline.
   - **date** — `YYYY-MM-DD` (e.g. `2026-08-14`). Format the column as
     **Plain text** first, or Sheets may "helpfully" reformat it.
   - **excerpt** — the one-line teaser shown on the card.
   - **body** — the full article. Press **Alt+Enter** (Windows) or
     **Option+Enter** (Mac) inside the cell to start a new paragraph.
   - **image** — a direct image URL (e.g. from Cloudinary, or any public
     image link).
   - **link** — optional; a URL for "read original source" (leave blank to
     hide it).
3. In the Sheet: **File → Share → Publish to web**, choose the sheet/tab,
   set format to **CSV**, click **Publish**, and copy the URL it gives you.
4. Paste that URL into `NEWS_SHEET_CSV_URL` in `content/content.js` (one time
   only — a developer step).

**Sermons:**

1. Create a new Google Sheet (separate from the news one). Row 1 headers:
   `title | date | scripture | duration | series | link`
   - **date** — `YYYY-MM-DD`, formatted as **Plain text** (same reason as
     above). Sermons are shown newest-first automatically, sorted by this
     date — no need to keep rows in order.
   - **link** — the audio/video URL for "Listen".
2. **File → Share → Publish to web** → CSV → **Publish** → copy the URL.
3. Paste it into `SERMONS_SHEET_CSV_URL` in `content/content.js` (one time,
   developer step).

After setup, adding, editing or deleting a row in either Sheet updates that
section on the next page load — usually within a few minutes, since that's
how quickly Google refreshes the published copy. No file changes, no commits,
no redeploying. If a sheet is ever unreachable, the site quietly falls back
to the sample content already written in `content.js`.

For gallery photos and giving details — which change less often — editing
`content.js` directly remains the simplest option. A fully visual dashboard
for *all* content (not just news/sermons) is possible later via **Decap
CMS**, but it needs a GitHub repo and a login/auth step, so it's more setup
than most sites this size need.

## One-time setup

1. **Photos (Cloudinary).** Create a free account at cloudinary.com, upload his
   photos, set `CLOUDINARY_CLOUD_NAME` in `content/content.js`, then reference
   images as `"cld:folder/image-id"`. The site automatically requests
   `f_auto,q_auto,dpr_auto` — visitors get WebP/AVIF at the right size, so
   photos stay crisp and pages stay fast. The current Unsplash images are
   placeholders — replace them with his real photographs.
2. **Contact form (Formspree).** Create a free form at formspree.io and paste
   the endpoint into `FORM_ENDPOINT`. Until then, the form gracefully opens the
   visitor's email app so no message is ever lost.
3. **Copy check.** The About text was drafted from publicly available
   biographical information — please review and correct it with the Pastor's
   team before launch. The sermons, news, and giving details in `content.js`
   are illustrative placeholders.

## Deploying

Any static host works. Easiest paths:

- **Netlify**: drag the folder onto app.netlify.com/drop — live in seconds.
- **GitHub Pages**: push the folder to a repo, enable Pages.
- **Vercel**: `vercel deploy` from the folder.

Then point his domain (e.g. `pastorezuka.org`) at the host.

## Built-in quality

- Sticky, translucent navbar; fully responsive from 320px phones to desktops.
- No spinner/loader, standard mouse cursor throughout.
- Lazy-loaded images, `fetchpriority` on the hero, preconnected fonts.
- Accessible: keyboard-navigable lightbox and menu, focus states,
  `prefers-reduced-motion` respected, semantic HTML.
- Rounded SVG favicon (crisp at every size).
# pastor-chukwuemeka

# Pastor Chukwuemeka Ezuka — Official Website

A fast, dependency-free static website. No build step, no framework, no loader
screens — just HTML, one CSS file, and vanilla JavaScript.

```pastor-ezuka/
├── index.html            - page structure (not to be touched)
├── css/styles.css        - all styling, design tokens at the top
├── js/main.js            - rendering & interactions (not to be touched for updates)
├── content/content.js    - THE ONLY FILE TO BE EDITED FOR UPDATES 
├── assets/favicon.svg    - rounded favicon
└── README.md
```

## Updating content (no code changes)

Open `content/content.js` in any text editor:

- **New weekly sermon** - copy one block inside `sermons`, paste it at the top,
  change the title, date, scripture and link. Save. *Or* skip this file
  entirely and manage sermons from a Google Sheet — see "Adding news &
  sermons without editing any file" below.
- **Announcement / ministerial news** - same pattern inside `news`
  (`category: "announcement"` or `"ministerial"`), *Or* skip this file
  entirely and manage news from a Google Sheet — see below.
- **Gallery photos** - add a line inside `gallery`.
- **Giving details / contact info** - edit the `giving` and `contact` sections.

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
3. In the Sheet: **File - Share - Publish to web**, choose the sheet/tab,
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
2. **File - Share - Publish to web** - CSV - **Publish** - copy the URL.
3. Paste it into `SERMONS_SHEET_CSV_URL` in `content/content.js` (one time,
   developer step).

After setup, adding, editing or deleting a row in either Sheet updates that
section on the next page load — usually within a few minutes, since that's
how quickly Google refreshes the published copy. No file changes, no commits,
no redeploying. If a sheet is ever unreachable, the site quietly falls back
to the sample content already written in `content.js`.

For gallery photos and giving details — which change less often — editing
`content.js` directly remains the simplest option. A fully visual dashboard
for *all* content (not just news/sermons) is possible later via **Decap CMS** (in the works)

## Deployment

Live at `https://www.chukwuemekaezuka.com`.

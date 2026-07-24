/* =============================================================================
   CONTENT FILE — EDIT THIS FILE ONLY
   =============================================================================
   Everything that changes week to week lives here: sermons, news, gallery
   images, giving details and contact info. You never need to touch the HTML,
   CSS or main.js to publish an update.

   IMAGES — two options per image field:
     1) A full URL:            "https://res.cloudinary.com/.../photo.jpg"
     2) A Cloudinary public ID: "cld:pastors/ezuka-portrait"
        (requires CLOUDINARY_CLOUD_NAME below). The site automatically adds
        f_auto,q_auto so every visitor gets the best format & quality.

   TO ADD A NEW SERMON: copy one block in `sermons`, paste it at the TOP of the
   list, edit the text. Same pattern for news and gallery. Save. Done.
============================================================================= */

window.SITE_CONTENT = {

  /* ---- Cloudinary ---- */
  // Create a free account at cloudinary.com, then put your cloud name here.
  CLOUDINARY_CLOUD_NAME: "YOUR_CLOUD_NAME",

  /* ---- Contact form ---- */
  // Create a free form at formspree.io, then paste the endpoint here, e.g.
  // "https://formspree.io/f/abcdwxyz". Until it is set, the form opens the
  // visitor's email app instead (so it always works).
  FORM_ENDPOINT: "",

  /* ---- News, editable from a Google Sheet (no file editing required) ----
     Leave this blank to use the sample `news` list below as-is.

     To let someone add news from a spreadsheet instead:
       1. Make a Google Sheet with these column headers in row 1:
          category | title | date | excerpt | body | image | link
       2. File → Share → Publish to web → choose the sheet/tab → CSV → Publish.
       3. Paste the resulting URL below (looks like
          "https://docs.google.com/spreadsheets/d/e/…/pub?output=csv").
     From then on, adding a row to the sheet adds a news item to the site —
     no code, no login to this project, nothing to redeploy. See README.md
     for the full column-by-column guide.
  ---- */
  NEWS_SHEET_CSV_URL: "",

  /* ---- Sermons, editable from a Google Sheet (no file editing required) ----
     Same idea as NEWS_SHEET_CSV_URL above, for the weekly sermons list.
       1. Google Sheet with column headers: title | date | scripture | duration | series | link
       2. File → Share → Publish to web → CSV → Publish → copy the URL.
       3. Paste it below. See README.md for the full guide.
     Leave blank to use the sample `sermons` list below as-is.
  ---- */
  SERMONS_SHEET_CSV_URL: "",

  /* ---- Hero & about photos (replace with his real photos) ---- */
  photos: {
    hero:   "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&q=80&w=900",
    about1: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&q=80&w=700",
    about2: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&q=80&w=700",
    preachingSince: "2004"
  },

  /* ---- Weekly sermons (newest first) ----
     Used only while SERMONS_SHEET_CSV_URL above is blank, or if the sheet is
     unreachable. Once the sheet is set up, its rows replace this list.
  ---- */
  sermons: [
    {
      title: "The Fire That Never Goes Out",
      date: "2026-07-19",
      scripture: "Leviticus 6:13",
      duration: "58 min",
      series: "Altars of Devotion",
      link: "https://example.com/sermons/fire-that-never-goes-out.mp3"
    },
    {
      title: "Men Who Turned the World Upside Down",
      date: "2026-07-12",
      scripture: "Acts 17:6",
      duration: "1 hr 04 min",
      series: "The Acts Pattern",
      link: "https://example.com/sermons/world-upside-down.mp3"
    },
    {
      title: "Grace for the Journey",
      date: "2026-07-05",
      scripture: "2 Corinthians 12:9",
      duration: "47 min",
      series: "Sunday Service",
      link: "https://example.com/sermons/grace-for-the-journey.mp3"
    },
    {
      title: "Praying Through: The Ministry of Travail",
      date: "2026-06-28",
      scripture: "Galatians 4:19",
      duration: "1 hr 12 min",
      series: "School of Prayer",
      link: "https://example.com/sermons/praying-through.mp3"
    }
  ],

  /* ---- News (category: "ministry" or "education") ----
     Used only while NEWS_SHEET_CSV_URL above is blank, or if the sheet is
     unreachable. Once the sheet is set up, its rows replace this list.

     Each item needs: category, title, date, excerpt, image.
     Optional:
       body — the full article, shown in the pop-up when a card is clicked.
              Write it as several short paragraphs (one string per
              paragraph) so it reads well in the modal. If you leave this
              out, the pop-up just shows the excerpt.
       link — a URL to an original source / registration page / press
              release. If set, a "Read original source" link appears at
              the bottom of the pop-up. Leave as "" to hide it.
  ---- */
  news: [
    {
      category: "ministry",
      title: "August Revival Nights announced",
      date: "2026-07-15",
      excerpt: "Three evenings of prayer and the Word in Enugu, August 14–16. Doors open 5pm daily; attendance is free.",
      image: "https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&q=80&w=700",
      body: [
        "The August Revival Nights will hold across three evenings in Enugu, August 14–16, as a dedicated season of prayer and the ministry of the Word.",
        "Doors open 5pm daily, with the service beginning shortly after. Attendance is completely free, and all are welcome — come expectant for a fresh encounter with God.",
        "Volunteers are needed for ushering, prayer teams and hospitality. Anyone interested in serving during the nights should reach out through the contact section of this site."
      ],
      link: ""
    },
    {
      category: "ministry",
      title: "Campus outreach reaches three universities",
      date: "2026-06-30",
      excerpt: "The team ministered at UNN, ESUT and IMT this June, with hundreds of students responding to the Gospel.",
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&q=80&w=700",
      body: [
        "This June, the ministry team carried the Gospel to three campuses — the University of Nigeria Nsukka (UNN), Enugu State University of Science and Technology (ESUT), and the Institute of Management and Technology (IMT).",
        "Hundreds of students responded to the message of salvation across the outreaches, with many more staying behind for prayer and counsel.",
        "Follow-up fellowship groups have since been set up on each campus to help new believers grow in the faith."
      ],
      link: ""
    },
    {
      category: "education",
      title: "Scholarship applications now open",
      date: "2026-07-10",
      excerpt: "Indigent students in Okigwe and Enugu can now apply for the annual education support grant. Deadline: 30 August.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&q=80&w=700",
      body: [
        "Applications are now open for this year's education support grant, aimed at indigent students in Okigwe and Enugu who are pursuing secondary or tertiary education.",
        "The grant covers a portion of tuition and provides basic learning materials for the academic year. Selection is based on demonstrated need and academic commitment.",
        "Interested applicants and guardians should submit their details through the contact section of this site before the deadline of 30 August."
      ],
      link: ""
    },
    {
      category: "education",
      title: "Back-to-school supplies distribution",
      date: "2026-06-20",
      excerpt: "Over 400 pupils received books, bags and writing materials ahead of the new term.",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&q=80&w=700",
      body: [
        "Ahead of the new school term, over 400 pupils across local primary schools received books, bags and writing materials at no cost.",
        "The distribution is part of an ongoing commitment to remove barriers to education for children from underserved households.",
        "Well-wishers who would like to support future distributions can find giving details in the Giving section of this site."
      ],
      link: ""
    }
  ],

  /* ---- Gallery ---- */
  gallery: [
    {
      title: "Sunday worship",
      cover: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&q=80&w=900",
      alt: "Congregation in worship",
      images: [
        "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&q=80&w=1400",
        "https://images.unsplash.com/photo-1445445290350-18a3b86e0b5a?auto=format&q=80&w=1400"
      ]
    },
    {
      title: "Evening outreach",
      cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&q=80&w=900",
      alt: "Ministering in song",
      images: [
        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&q=80&w=1400",
        "https://images.unsplash.com/photo-1519491050282-cf00c82424b4?auto=format&q=80&w=1400"
      ]
    },
    {
      title: "Conference moments",
      cover: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&q=80&w=900",
      alt: "Open Bible during study",
      images: [
        "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&q=80&w=1400",
        "https://images.unsplash.com/photo-1490122417551-6ee9691429d0?auto=format&q=80&w=1400"
      ]
    },
    {
      title: "Prayer gatherings",
      cover: "https://images.unsplash.com/photo-1508963493744-76fce69379c0?auto=format&q=80&w=900",
      alt: "Hands lifted in prayer",
      images: [
        "https://images.unsplash.com/photo-1508963493744-76fce69379c0?auto=format&q=80&w=1400",
        "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&q=80&w=1400"
      ]
    }
  ],

  /* ---- Giving details ---- */
  giving: [
    {
      label: "Naira account",
      lines: [
        { name: "Account number", value: "0123456789", copyable: true },
        { name: "Account name", value: "Chukwuemeka Samuel Ezuka" },
        { name: "Bank", value: "Access Bank" }
      ]
    },
    {
      label: "Dollar account",
      lines: [
        { name: "Account number", value: "9876543210", copyable: true },
        { name: "Account name", value: "Chukwuemeka Samuel Ezuka" },
        { name: "Bank", value: "Access Bank" },
        { name: "Swift code", value: "ABNGNGLA", copyable: true }
      ]
    },
    {
      label: "International",
      lines: [
        { name: "PayPal", value: "give@example.com", copyable: true },
        { name: "CashApp", value: "$PastorEzuka", copyable: true }
      ]
    }
  ],

  /* ---- Contact ---- */
  contact: {
    email: "hello@pastorezuka.org",
    phone: "+234 800 000 0000",
    address: "Enugu, Nigeria",
    socials: [
      { name: "Facebook",  url: "https://www.facebook.com/chukwuemekasamuel.ezuka" },
      { name: "YouTube",   url: "https://youtube.com/@pastorezuka" },
      { name: "Instagram", url: "https://instagram.com/pastorezuka" },
      { name: "Telegram",  url: "https://t.me/pastorezuka" }
    ]
  }
};

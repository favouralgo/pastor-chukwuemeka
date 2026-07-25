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

  /* ---- Hero & about photos ---- */
  photos: {
    hero:   "assets/pst_ezuka.jpeg",
    about1: "assets/pst_ezuka2.png",
    about2: "assets/pst_ezuka3.png",
    // Small round mark in the navbar/footer, and the source photo the
    // browser-tab favicon is auto-cropped from. Defaults to the hero photo;
    // point it at a different image if a tighter head-and-shoulders crop
    // looks better at small sizes.
    logo: "assets/pst_ezuka.jpeg",
    preachingSince: "2004"
  },

  /* ---- Weekly sermons (newest first) ----
     Used only while SERMONS_SHEET_CSV_URL above is blank, or if the sheet is
     unreachable. Once the sheet is set up, its rows replace this list.
  ---- */
  sermons: [
    {
      title: "Biblical Giving",
      date: "2026-07-22",
      scripture: "2 Corinthias 3:18",
      duration: "47 min",
      series: "Fellowship Service",
      link: "https://www.youtube.com/live/J6JIKm6Ddk8?si=B_w6OvsqzS4vl8PB"
    },
    {
      title: "The God Class",
      date: "2026-06-15",
      scripture: "Genesis 1:25",
      duration: "2 hr 25 mins",
      series: "Sunday Service",
      link: "https://www.youtube.com/live/6mKzvDkmLD4?si=zoZGL-_-jF4E0eAN"
    },
    {
      title: "Such As I Have",
      date: "2026-07-05",
      scripture: "John 5:33",
      duration: "1hr 58 mins",
      series: "Birthday Celebration Ceremony",
      link: "https://www.youtube.com/live/SaicwYuYEEg?si=p-FlYSVYhTuw5mAw"
    },
    {
      title: "God's Family",
      date: "2026-06-12",
      scripture: "Luke 22:31-32",
      duration: "41 mins",
      series: "Sunday Service",
      link: "https://www.youtube.com/watch?v=OKQdl-nebBI"
    }
  ],

  /* ---- News (category: "announcement" or "ministerial") ----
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
      category: "announcement",
      title: "Pastoral Birthday Celebration & PhD Convocation Thanksgiving",
      date: "2026-07-26",
      excerpt: "Join Shekinah Assembly, Nnewi, this Sunday as we honour Daddy's PhD convocation and birthday in a service of thanksgiving.",
      image: "assets/ministerial_news_1.jpeg",
      body: [
        "This Sunday, 26th July, Shekinah Assembly International Churches, Nnewi, joins in honouring and celebrating our Daddy, Rev. Dr. Chukwuemeka Samuel Ezuka, on the joint occasion of his PhD convocation and birthday — a Pastoral Birthday Celebration and Honour Service themed \"Behold, I Will Do a New Thing\" (Isaiah 43:19).",
        "It has pleased the Lord that His servant, who has spent himself blessing this house, will himself be blessed as the church gathers in fellowship, gratitude and thanksgiving for the grace so evident upon his life and ministry.",
        "The service holds by 6:30am at #61 Old Onitsha Road, Ibeto Junction, by Teaching Hospital, Nnewi. All are warmly welcome to come and partake in the new thing the Lord is set to do."
      ],
      link: ""
    },
    {
      category: "announcement",
      title: "Happy birthday, Rev. Dr. Chukwuemeka Samuel Ezuka!",
      date: "2026-07-15",
      excerpt: "Pastor Ezuka joyfully marked another year of grace, glad to share the day with the Shekinah Assembly family and in prayer for the year ahead.",
      image: "assets/ministerial_news_birthday.jpg",
      body: [
        "On the 15th of July, Rev. Dr. Chukwuemeka Samuel Ezuka joyfully welcomed another year of grace, glad to share the day with the Shekinah Assembly family, who celebrated him as father, leader, mentor and teacher.",
        "In the quiet of the day, he turned his own heart toward heaven — giving thanks for the Lord's faithfulness across the years, and asking for fresh grace to carry the mantle placed on his life.",
        "His prayer for the new year: greater wisdom to shepherd the flock, strength to keep pace with the demands of ministry, and a heart that remains soft and yielded to the Spirit — that in all things, God alone would be glorified."
      ],
      link: ""
    },
    {
      category: "ministerial",
      title: "Pastor Ezuka conferred with his PhD at UNN's 55th Convocation",
      date: "2026-07-25",
      excerpt: "Rev. Dr. Chukwuemeka Samuel Ezuka was honoured as a participating celebrant at the University of Nigeria's 55th Convocation Ceremony.",
      image: "assets/ministerial_news_phd.jpg",
      body: [
        "Pastor Ezuka was conferred with his PhD as a participating celebrant at the 55th Convocation Ceremony of the University of Nigeria, held from Wednesday 22nd to Saturday 25th July 2026 at the Margaret Ekpo Convocation Hall.",
        "The moment crowns years of diligent study carried alongside his labour in ministry — a testimony that grace is sufficient for every calling the Lord lays on a life, academic and spiritual alike.",
        "The Shekinah Assembly family rejoices with Rev. Dr. Chukwuemeka Samuel Ezuka, PhD, giving God all the glory for this well-deserved honour, and celebrating a shepherd who has shown that excellence in learning and excellence in ministry walk hand in hand."
      ],
      link: ""
    },
    {
      category: "ministerial",
      title: "Nnewi Prayer Meeting — every Friday, 9pm",
      date: "2026-07-24",
      excerpt: "Every Friday at 9pm, the Nnewi Prayer Meeting gathers the saints to press deeper into God's presence together.",
      image: "assets/ministerial_news_2.jpeg",
      body: [
        "The Nnewi Prayer Meeting continues to gather the saints in fervent, united prayer, holding fast to the word: \"We go from strength to strength, each one appearing before God in Zion\" (Psalm 84:7).",
        "Led by Rev. Chukwuemeka Samuel, the meeting holds every Friday by 9pm at #61 Old Onitsha Road, Ibeto Junction, by Teaching Hospital, Nnewi, and is also streamed live for those unable to attend in person.",
        "Come expectant — as we gather, we grow; as we pray together, the Lord strengthens us to press further into His presence."
      ],
      link: ""
    },
    {
      category: "ministerial",
      title: "Shekinah Assembly, Enugu, celebrates Pastor Ezuka's birthday",
      date: "2026-07-18",
      excerpt: "The Shekinah Assembly family in Enugu gathered in joy to celebrate Pastor Ezuka's birthday with cake, gifts and heartfelt tributes.",
      image: "assets/ministerial_news_birthceleb1.jpg",
      body: [
        "The Shekinah Assembly family at Enugu came together in celebration of Pastor Chukwuemeka Samuel Ezuka's birthday, honouring a shepherd whose life and labour continue to shape the church.",
        "The gathering was filled with joy, gratitude and laughter, as members cut cake, presented gifts and shared warm tributes in appreciation of his years of faithful service.",
        "The Enugu family joins the wider Shekinah Assembly in thanking God for the gift of his life, praying for continued strength, wisdom and grace as he goes from glory to glory."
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
      label: "Personal Naira account",
      lines: [
        { name: "Account number", value: "0127362758", copyable: true },
        { name: "Account name", value: "Ezuka Chukwuemeka Samuel" },
        { name: "Bank", value: "Guaranty Trust Bank" },
        { name: "Swift code", value: "GTBINGLA", copyable: true }
        
      ]
    },
    {
      label: "Shekinah Assb. Naira account",
      lines: [
        { name: "Account number", value: "5345777595", copyable: true },
        { name: "Account name", value: "Shekinah Assembly Mission Nnewi" },
        { name: "Bank", value: "Moniepoint" },
      ]
    },
    {
      label: "International",
      lines: [
        { name: "PayPal", value: "xxxxxxxx", copyable: true },
        { name: "CashApp", value: "$xxxxxxx", copyable: true }
      ]
    }
  ],

  /* ---- Contact ---- */
  contact: {
    email: "pastoremyandoge@gmail.com",
    phones: ["+234 813 968 8443","/ +234 902 775 8319"],
    address: "No 4 Ogui Rd, SUMEC Building Enugu, Nigeria",
    socials: [
      { name: "Facebook",  url: "https://www.facebook.com/chukwuemekasamuel.ezuka" },
      { name: "YouTube",   url: "https://www.youtube.com/@pstchukwuemekaezuka" },
      { name: "Instagram", url: "http://instagram.com/chukwuemekaezuka/" },
      { name: "Telegram",  url: "https://t.me/s/Pastor_Chukwuemeka_Ezuka" }
    ]
  }
};

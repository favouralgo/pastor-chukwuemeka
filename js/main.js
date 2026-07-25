/* 
 */
(function () {
  "use strict";

  var C = window.SITE_CONTENT || {};

  /* ---------- Utilities ---------- */

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === "text") node.textContent = attrs[key];
      else if (key === "html") node.innerHTML = attrs[key];
      else node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) { node.appendChild(child); });
    return node;
  }

  /**
   * Resolve an image reference from content.js.
   * "cld:folder/id" → optimised Cloudinary URL (f_auto,q_auto,dpr_auto).
   * An images.unsplash.com URL, when a fill crop is requested, gets
   * server-side cropped to that exact box (Unsplash's own crop API) instead
   * of relying only on CSS object-fit — otherwise a source photo shaped
   * nothing like the target box (e.g. a portrait shot placed in a wide 16:9
   * card) ends up looking like an oddly cropped rectangle jammed into
   * place rather than a deliberately composed photo.
   * Anything else is used as-is.
   */
  function imageUrl(ref, width, height, cropMode) {
    if (typeof ref !== "string") return "";
    if (ref.indexOf("cld:") === 0) {
      var id = ref.slice(4);
      var w = width || 800;
      var transforms = ["f_auto", "q_auto", "dpr_auto"];
      if (cropMode === "fill" && height) {
        transforms.push("c_fill", "w_" + w, "h_" + height, "g_auto");
      } else {
        transforms.push("c_limit", "w_" + w);
      }
      return "https://res.cloudinary.com/" + C.CLOUDINARY_CLOUD_NAME +
             "/image/upload/" + transforms.join(",") + "/" + id;
    }
    if (cropMode === "fill" && height && ref.indexOf("images.unsplash.com") !== -1) {
      try {
        var url = new URL(ref);
        url.searchParams.set("auto", "format");
        url.searchParams.set("fit", "crop");
        url.searchParams.set("crop", "entropy");
        url.searchParams.set("w", String(width || 800));
        url.searchParams.set("h", String(height));
        return url.toString();
      } catch (e) { /* malformed URL — fall through and use it as-is */ }
    }
    return ref;
  }

  function formatDate(iso) {
    var date = new Date(iso + "T00:00:00");
    if (isNaN(date)) return iso;
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }

  /* ---------- Header: sticky shadow + mobile menu ---------- */

  var header = $("#site-header");
  var nav = $("#site-nav");
  var toggle = $("#nav-toggle");

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Static photos ---------- */

  var photos = C.photos || {};
  var heroPhoto = $("#hero-photo");
  if (heroPhoto) heroPhoto.src = imageUrl(photos.hero, 900);
  var about1 = $("#about-photo-1");
  if (about1) about1.src = imageUrl(photos.about1, 700);
  var about2 = $("#about-photo-2");
  if (about2) about2.src = imageUrl(photos.about2, 700);
  var since = $("#hero-since");
  if (since && photos.preachingSince) since.textContent = photos.preachingSince;

  var logoRef = photos.logo || photos.hero;
  if (logoRef) {
    var logoUrl = imageUrl(logoRef, 400, 400, "fill");
    $all(".brand-mark").forEach(function (mark) { mark.src = logoUrl; });
    setFaviconFromPhoto(logoUrl);
  }

  /**
   * Crops a circle out of the middle of the photo (biased slightly upward,
   * since head-and-shoulders portraits usually have empty space below the
   * chin) and uses it as the browser-tab favicon. Runs entirely in the
   * browser via <canvas> — no image-editing step, no build tool. If the
   * photo can't be drawn to canvas (e.g. a cross-origin host without CORS
   * headers), the favicon in index.html is left as it is.
   */
  function setFaviconFromPhoto(src) {
    var img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function () {
      var side = Math.min(img.naturalWidth, img.naturalHeight);
      var sx = (img.naturalWidth - side) / 2;
      var sy = Math.max(0, (img.naturalHeight - side) / 2 - side * 0.08);

      var size = 128;
      var canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      var ctx = canvas.getContext("2d");
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);

      var dataUrl;
      try {
        dataUrl = canvas.toDataURL("image/png");
      } catch (e) {
        return; // tainted canvas (cross-origin without CORS) — keep the default favicon
      }

      ["icon", "apple-touch-icon"].forEach(function (rel) {
        var link = document.querySelector('link[rel="' + rel + '"]');
        if (!link) {
          link = document.createElement("link");
          link.rel = rel;
          document.head.appendChild(link);
        }
        link.type = "image/png";
        link.href = dataUrl;
      });
    };
    img.src = src;
  }

  /* ---------- Sermons ---------- */

  function renderSermons() {
    var list = $("#sermon-list");
    if (!list) return;
    list.textContent = "";

    (C.sermons || []).forEach(function (sermon) {
      var date = new Date(sermon.date + "T00:00:00");
      var day = isNaN(date) ? "" : String(date.getDate());
      var month = isNaN(date) ? "" : date.toLocaleDateString("en-GB", { month: "short" });

      var card = el("article", { class: "sermon-card", role: "listitem" }, [
        el("div", { class: "sermon-date" }, [
          el("strong", { text: day }),
          el("span", { text: month })
        ]),
        el("div", { class: "sermon-meta" }, [
          el("h3", { text: sermon.title }),
          el("p", {
            html:
              escapeHtml(sermon.scripture) +
              '<span class="sep">&middot;</span>' + escapeHtml(sermon.series || "") +
              '<span class="sep">&middot;</span>' + escapeHtml(sermon.duration || "")
          })
        ]),
        el("a", {
          class: "sermon-link",
          href: sermon.link || "#",
          target: "_blank",
          rel: "noopener",
          text: "Listen"
        })
      ]);
      list.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function loadSermonsFromSheet() {
    var url = C.SERMONS_SHEET_CSV_URL;
    if (!url) return;

    fetch(url)
      .then(function (response) {
        if (!response.ok) throw new Error("Sheet fetch failed");
        return response.text();
      })
      .then(function (text) {
        var rows = parseCSV(text);
        if (rows.length < 2) return;

        var headers = rows[0].map(function (h) { return h.trim().toLowerCase(); });
        var sermons = rows.slice(1)
          .map(function (cells) {
            var record = {};
            headers.forEach(function (key, index) { record[key] = (cells[index] || "").trim(); });
            return record;
          })
          .filter(function (record) { return record.title; })
          .map(function (record) {
            return {
              title: record.title,
              date: record.date || "",
              scripture: record.scripture || "",
              duration: record.duration || "",
              series: record.series || "",
              link: record.link || ""
            };
          });

        sermons.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });

        if (sermons.length) {
          C.sermons = sermons;
          renderSermons();
        }
      })
      .catch(function () { /* keep the placeholder sermons already rendered from content.js */ });
  }

  /* ---------- News: optional Google Sheet source ----------
     Parses a published-to-web CSV export (RFC4180-ish: quoted fields may
     contain commas/newlines, "" is an escaped quote). Used to let news be
     added from a spreadsheet instead of editing content.js. */

  function parseCSV(text) {
    var rows = [];
    var row = [];
    var field = "";
    var inQuotes = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else { inQuotes = false; }
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field); field = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && text[i + 1] === "\n") i++;
        row.push(field); field = "";
        rows.push(row); row = [];
      } else {
        field += ch;
      }
    }
    if (field !== "" || row.length) { row.push(field); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (cell) { return cell !== ""; }); });
  }

  function loadNewsFromSheet() {
    var url = C.NEWS_SHEET_CSV_URL;
    if (!url) return;

    fetch(url)
      .then(function (response) {
        if (!response.ok) throw new Error("Sheet fetch failed");
        return response.text();
      })
      .then(function (text) {
        var rows = parseCSV(text);
        if (rows.length < 2) return;

        var headers = rows[0].map(function (h) { return h.trim().toLowerCase(); });
        var items = rows.slice(1)
          .map(function (cells) {
            var record = {};
            headers.forEach(function (key, index) { record[key] = (cells[index] || "").trim(); });
            return record;
          })
          .filter(function (record) { return record.title; })
          .map(function (record) {
            return {
              category: record.category.toLowerCase() === "ministerial" ? "ministerial" : "announcement",
              title: record.title,
              date: record.date || "",
              excerpt: record.excerpt || "",
              body: record.body ? record.body.split(/\r?\n/).map(function (p) { return p.trim(); }).filter(Boolean) : undefined,
              image: record.image || "",
              link: record.link || ""
            };
          });

        items.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });

        if (items.length) {
          C.news = items;
          renderNews();
        }
      })
      .catch(function () { /* keep the placeholder news already rendered from content.js */ });
  }

  /* ---------- News tabs ---------- */

  var activeTab = "announcement";

  function renderNews() {
    var grid = $("#news-grid");
    if (!grid) return;
    grid.textContent = "";

    (C.news || [])
      .filter(function (item) { return item.category === activeTab; })
      .forEach(function (item) {
        var body = el("div", { class: "news-body" }, [
          el("span", { class: "news-kicker", text: item.category === "ministerial" ? "Ministerial" : "Announcement" }),
          el("h3", { text: item.title }),
          el("time", { datetime: item.date, text: formatDate(item.date) }),
          el("p", { text: item.excerpt })
        ]);

        var children = [];
        if (item.image) {
          children.push(el("div", { class: "news-thumb" }, [
            el("img", {
              src: imageUrl(item.image, 700, 394, "fill"),
              alt: item.title || item.category + " news image",
              loading: "lazy",
              width: "700",
              height: "394"
            })
          ]));
        }
        children.push(body);

        var card = el("button", {
          class: "news-card",
          type: "button",
          "aria-label": "View full news: " + item.title
        }, children);

        card.addEventListener("click", function () {
          openNewsModal(item);
        });

        grid.appendChild(card);
      });
  }

  $all(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      activeTab = tab.getAttribute("data-tab");
      $all(".tab").forEach(function (other) {
        var selected = other === tab;
        other.classList.toggle("is-active", selected);
        other.setAttribute("aria-selected", String(selected));
      });
      renderNews();
    });
  });

  /* ---------- News modal ---------- */

  var newsModal = $("#news-modal");
  var newsModalImg = $("#news-modal-img");
  var newsModalKicker = $("#news-modal-kicker");
  var newsModalTitle = $("#news-modal-title");
  var newsModalDate = $("#news-modal-date");
  var newsModalContent = $("#news-modal-content");
  var newsModalLink = $("#news-modal-link");
  var newsModalLastFocused = null;

  function openNewsModal(item) {
    newsModalKicker.textContent = item.category === "ministerial" ? "Ministerial" : "Announcement";
    newsModalTitle.textContent = item.title || "";
    newsModalDate.setAttribute("datetime", item.date || "");
    newsModalDate.textContent = item.date ? formatDate(item.date) : "";

    if (item.image) {
      newsModalImg.src = imageUrl(item.image, 900, 506, "fill");
      newsModalImg.alt = item.title || "";
      newsModalImg.hidden = false;
    } else {
      newsModalImg.hidden = true;
      newsModalImg.src = "";
    }

    newsModalContent.textContent = "";
    var paragraphs = Array.isArray(item.body) ? item.body : (item.body ? [item.body] : [item.excerpt]);
    paragraphs.filter(Boolean).forEach(function (para) {
      newsModalContent.appendChild(el("p", { text: para }));
    });

    if (item.link) {
      newsModalLink.href = item.link;
      newsModalLink.hidden = false;
    } else {
      newsModalLink.hidden = true;
      newsModalLink.href = "";
    }

    newsModalLastFocused = document.activeElement;
    newsModal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#news-modal-close").focus();
  }

  function closeNewsModal() {
    newsModal.hidden = true;
    document.body.style.overflow = "";
    if (newsModalLastFocused) newsModalLastFocused.focus();
  }

  $("#news-modal-close").addEventListener("click", closeNewsModal);
  $("#news-modal-overlay").addEventListener("click", closeNewsModal);
  document.addEventListener("keydown", function (event) {
    if (newsModal.hidden) return;
    if (event.key === "Escape") closeNewsModal();
  });

  /* ---------- Gallery + lightbox ---------- */

  var galleryAlbums = [];
  var lightboxAlbumIndex = 0;
  var lightboxPhotoIndex = 0;

  function renderGallery() {
    var grid = $("#gallery-grid");
    if (!grid) return;
    grid.textContent = "";
    galleryAlbums = (C.gallery || []).map(function (item) {
      var albumAlt = item.alt || item.title || "Gallery album";
      // Each entry in `images` can be a plain string ref, or a
      // { src, alt } object for a photo-specific caption/alt text.
      var images = (item.images || [item.src]).map(function (entry) {
        var isObject = entry && typeof entry === "object";
        var src = isObject ? entry.src : entry;
        var alt = (isObject && entry.alt) || albumAlt;
        return { full: imageUrl(src, 1400), thumb: imageUrl(src, 900, 600, "fill"), alt: alt };
      });
      return {
        title: item.title || item.alt || "Album",
        alt: albumAlt,
        cover: imageUrl(item.cover || item.src || (images[0] && images[0].thumb), 900, 600, "fill"),
        images: images
      };
    });

    galleryAlbums.forEach(function (album, index) {
      var button = el("button", {
        class: "gallery-item",
        type: "button",
        "aria-label": "Open album: " + album.title
      }, [
        el("img", { src: album.cover, alt: album.alt, loading: "lazy" }),
        el("div", { class: "gallery-meta" }, [
          el("strong", { text: album.title }),
          el("span", { text: album.images.length + " photos" })
        ])
      ]);
      button.addEventListener("click", function () { openLightbox(index, 0); });
      grid.appendChild(button);
    });
  }

  var lightbox = $("#lightbox");
  var lightboxImg = $("#lightbox-img");
  var lightboxCaption = $("#lightbox-caption");
  var lastFocused = null;

  function openLightbox(albumIndex, photoIndex) {
    lightboxAlbumIndex = albumIndex;
    lightboxPhotoIndex = typeof photoIndex === "number" ? photoIndex : 0;
    lastFocused = document.activeElement;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  function updateLightbox() {
    var album = galleryAlbums[lightboxAlbumIndex];
    if (!album || !album.images || !album.images.length) return;
    var photo = album.images[lightboxPhotoIndex];
    if (!photo) return;
    lightboxImg.src = photo.full;
    lightboxImg.alt = photo.alt || album.alt;
    lightboxCaption.textContent = album.title + " — " + (lightboxPhotoIndex + 1) + " of " + album.images.length;
  }

  function stepLightbox(delta) {
    var album = galleryAlbums[lightboxAlbumIndex];
    if (!album || !album.images || !album.images.length) return;
    lightboxPhotoIndex = (lightboxPhotoIndex + delta + album.images.length) % album.images.length;
    updateLightbox();
  }

  $("#lightbox-close").addEventListener("click", closeLightbox);
  $("#lightbox-prev").addEventListener("click", function () { stepLightbox(-1); });
  $("#lightbox-next").addEventListener("click", function () { stepLightbox(1); });
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (event) {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });

  /* ---------- Giving ---------- */

  function renderGiving() {
    var grid = $("#giving-grid");
    if (!grid) return;
    grid.textContent = "";

    (C.giving || []).forEach(function (block) {
      var dl = el("dl", {});
      (block.lines || []).forEach(function (line) {
        var dd = el("dd", { text: line.value });
        if (line.copyable) {
          var copy = el("button", { class: "copy-btn", type: "button", text: "Copy" });
          copy.addEventListener("click", function () {
            navigator.clipboard.writeText(line.value).then(function () {
              copy.textContent = "Copied";
              setTimeout(function () { copy.textContent = "Copy"; }, 1600);
            });
          });
          dd.appendChild(copy);
        }
        dl.appendChild(el("div", { class: "giving-line" }, [
          el("dt", { text: line.name }), dd
        ]));
      });
      grid.appendChild(el("article", { class: "giving-card reveal is-visible" }, [
        el("h3", { text: block.label }), dl
      ]));
    });
  }

  /* ---------- Contact details ---------- */

  // Simple line-art icons (Feather-style), one per known platform, so the
  // social row reads at a glance instead of as a list of link labels.
  var SOCIAL_ICONS = {
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>' +
      '<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>' +
      '<line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4" ry="4"></rect>' +
      '<polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none"></polygon>',
    telegram: '<line x1="22" y1="2" x2="11" y2="13"></line>' +
      '<polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>'
  };
  var SOCIAL_ICON_FALLBACK = '<circle cx="12" cy="12" r="10"></circle>' +
    '<line x1="2" y1="12" x2="22" y2="12"></line>' +
    '<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>';

  function socialIconSvg(name) {
    var key = String(name || "").trim().toLowerCase().replace(/[^a-z]/g, "");
    var inner = SOCIAL_ICONS[key] || SOCIAL_ICON_FALLBACK;
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }

  function renderContact() {
    var contact = C.contact || {};
    var email = $("#contact-email");
    if (email) { email.textContent = contact.email || ""; email.href = "mailto:" + contact.email; }
    var phone = $("#contact-phone");
    if (phone) {
      phone.textContent = "";
      var phones = Array.isArray(contact.phones) ? contact.phones : (contact.phone ? [contact.phone] : []);
      phones.filter(Boolean).forEach(function (number) {
        phone.appendChild(el("a", {
          href: "tel:" + String(number).replace(/\s/g, ""),
          text: number
        }));
      });
    }
    var address = $("#contact-address");
    if (address) address.textContent = contact.address || "";

    var socials = $("#socials");
    if (socials) {
      socials.textContent = "";
      (contact.socials || []).forEach(function (social) {
        socials.appendChild(el("li", {}, [
          el("a", {
            href: social.url,
            target: "_blank",
            rel: "noopener",
            "aria-label": social.name,
            title: social.name,
            html: socialIconSvg(social.name)
          })
        ]));
      });
    }
  }

  /* ---------- Contact form ---------- */

  var form = $("#contact-form");
  var status = $("#form-status");
  var submitBtn = $("#cf-submit");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.className = "form-status";
    status.textContent = "";

    if (!form.checkValidity()) {
      status.classList.add("is-error");
      status.textContent = "Please fill in your name, a valid email and a message.";
      return;
    }

    var payload = {
      name: $("#cf-name").value.trim(),
      email: $("#cf-email").value.trim(),
      subject: $("#cf-subject").value,
      message: $("#cf-message").value.trim()
    };

    // No endpoint configured yet → fall back to the visitor's email app.
    if (!C.FORM_ENDPOINT) {
      var mailto = "mailto:" + (C.contact && C.contact.email || "") +
        "?subject=" + encodeURIComponent(payload.subject + " — " + payload.name) +
        "&body=" + encodeURIComponent(payload.message + "\n\nFrom: " + payload.name + " <" + payload.email + ">");
      window.location.href = mailto;
      status.classList.add("is-ok");
      status.textContent = "Opening your email app to send the message…";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";

    fetch(C.FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (response) {
        if (!response.ok) throw new Error("Request failed");
        form.reset();
        status.classList.add("is-ok");
        status.textContent = "Message sent. Thank you — the team will be in touch.";
      })
      .catch(function () {
        status.classList.add("is-error");
        status.textContent = "The message could not be sent. Please try again, or email us directly.";
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send message";
      });
  });

  /* ---------- Scroll reveal ---------- */

  function initReveal() {
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var targets = $all(".reveal");
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach(function (target) { target.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (target) { observer.observe(target); });
  }

  /* ---------- Boot ---------- */

  renderSermons();
  loadSermonsFromSheet();
  renderNews();
  loadNewsFromSheet();
  renderGallery();
  renderGiving();
  renderContact();
  initReveal();

  var year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

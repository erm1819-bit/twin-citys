(function () {
  var D = window.IDOLMAKER;
  var base = document.documentElement.getAttribute("data-base") || "../";
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var HD = window.IDOLMAKER_HD || {};
  function meta(src) { return HD[src] || D.images[src]; }
  function url(src, w) { return base + (HD[src] ? src.replace("img/", "img/hd/") : src) + "-" + w + ".webp"; }
  function srcset(src) {
    var m = meta(src);
    return m.widths.map(function (w) { return url(src, w) + " " + w + "w"; }).join(", ");
  }
  function img(src, o) {
    o = o || {};
    var m = meta(src);
    if (!m) return "";
    var mid = m.widths[Math.min(1, m.widths.length - 1)];
    return '<img src="' + url(src, mid) + '" srcset="' + srcset(src) + '" sizes="' + (o.sizes || "100vw") +
      '" width="' + m.w + '" height="' + m.h + '" alt="' + esc(o.alt || "") + '"' +
      (o.cls ? ' class="' + o.cls + '"' : "") +
      (o.eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"') +
      (o.style ? ' style="' + o.style + '"' : "") + ">";
  }

  function t12(hm) {
    var p = hm.split(":"), h = +p[0], m = p[1];
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + m + " " + ap;
  }
  function hours() {
    return D.facts.hours.map(function (d) {
      return { day: d.day, short: d.short, text: d.open ? t12(d.open) + " – " + t12(d.close) : "Closed", open: !!d.open };
    });
  }
  function hoursGrouped() {
    var rows = hours(), out = [];
    rows.forEach(function (r) {
      var last = out[out.length - 1];
      if (last && last.text === r.text && last.open === r.open) { last.to = r.short; last.days.push(r.short); }
      else out.push({ from: r.short, to: null, text: r.text, open: r.open, days: [r.short] });
    });
    return out.map(function (g) { return { label: g.to ? g.from + "–" + g.to : g.from, text: g.text, open: g.open }; });
  }

  var P = {
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    nav: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>'
  };
  function icon(name, size) {
    var s = size || 20;
    return '<svg class="ic" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[name] || "") + "</svg>";
  }

  function programsByCategory() {
    var cats = D.categories.slice().sort(function (a, b) { return a.sortOrder - b.sortOrder; });
    return cats.map(function (c) {
      return { cat: c, items: D.programs.filter(function (p) { return p.category === c.id && p.available; }).sort(function (a, b) { return a.sortOrder - b.sortOrder; }) };
    });
  }
  function price(p) { return p.price ? p.price : "Pricing on request"; }

  function structuredData() {
    var f = D.facts;
    var days = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };
    var spec = f.hours.filter(function (h) { return h.open; }).map(function (h) {
      return { "@type": "OpeningHoursSpecification", dayOfWeek: "https://schema.org/" + days[h.short], opens: h.open, closes: h.close };
    });
    var ld = {
      "@context": "https://schema.org",
      "@type": ["SportsActivityLocation", "LocalBusiness"],
      name: f.name,
      alternateName: [f.lockup, "Idolmaker Physique and Performance"],
      telephone: "+1-305-401-6926",
      address: { "@type": "PostalAddress", streetAddress: f.street, addressLocality: f.city, addressRegion: f.region, postalCode: f.postal, addressCountry: "US" },
      geo: { "@type": "GeoCoordinates", latitude: f.geo.lat, longitude: f.geo.lng },
      openingHoursSpecification: spec,
      sameAs: f.socials.map(function (s) { return s.url; })
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  var saveData = navigator.connection && navigator.connection.saveData;
  var weak = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) || (navigator.deviceMemory && navigator.deviceMemory <= 2);

  function reveal(selector, opts) {
    var els = document.querySelectorAll(selector);
    if (!("IntersectionObserver" in window) || mq.matches) {
      els.forEach(function (e) { e.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }

  window.IM = {
    data: D, f: D.facts, esc: esc, img: img, url: url, srcset: srcset, meta: meta,
    hours: hours, hoursGrouped: hoursGrouped, icon: icon, programsByCategory: programsByCategory, price: price,
    structuredData: structuredData, reveal: reveal,
    get reduced() { return mq.matches; },
    lowPower: !!(saveData || weak),
    mq: mq,
    year: new Date().getFullYear()
  };
})();

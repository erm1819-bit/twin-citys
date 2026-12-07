(function () {
  var D = IM.data, f = IM.f, $ = function (s, r) { return (r || document).querySelector(s); };
  var e = IM.esc, ic = IM.icon;

  document.querySelectorAll("[data-primary]").forEach(function (a) {
    a.href = f.primary.href; a.setAttribute("aria-label", f.primary.aria);
    a.innerHTML = ic("phone", 18) + "<span>" + e(f.primary.label) + "</span>";
  });

  var hrs = IM.hoursGrouped();
  var hoursLine = hrs.filter(function (h) { return h.open; }).map(function (h) { return h.label + " " + h.text; }).join(" · ");

  $("#hero").innerHTML =
    '<div class="wrap hero-in">' +
      '<div class="hero-copy">' +
        '<p class="label">Miami strength &amp; performance</p>' +
        '<h1>' + e(f.name) + '</h1>' +
        '<p class="promise">' + e(f.promise) + '</p>' +
        '<p class="lede">Strength, speed and power coaching for middle school, high school, college and adult athletes, measured rep by rep.</p>' +
        '<div class="ctas"><a class="btn btn-p" href="' + f.primary.href + '" aria-label="' + e(f.primary.aria) + '">' + ic("phone", 18) + '<span>' + e(f.primary.label) + '</span></a>' +
        '<a class="btn btn-s" href="' + f.secondary.href + '" target="_blank" rel="noopener">' + ic("nav", 18) + '<span>' + e(f.secondary.label) + '</span></a></div>' +
        '<p class="hero-facts">' + ic("clock", 16) + '<span>' + e(hoursLine) + '</span></p>' +
      '</div>' +
      '<figure class="hero-photo">' + IM.img("img/turf-lunge", { alt: "Lifter in a number 19 shirt doing a barbell lunge down the Idolmaker turf lane", sizes: "(min-width: 900px) 40vw, 100vw", eager: true }) +
        '<figcaption><span>The lane</span> Every athlete works the same turf.</figcaption></figure>' +
    '</div>';

  var res = D.results.slice(0, 8);
  $("#results").innerHTML =
    '<div class="wrap">' +
      '<div class="sec-head"><p class="label">On the board</p><h2 id="results-h">Results parents can check</h2>' +
      '<p class="sec-sub">' + e(f.taglines.outperform) + ' Every line below was posted by the gym with the athlete\'s school and grad class.</p></div>' +
      '<div class="res-grid">' +
        '<figure class="res-photo rv">' + IM.img("img/wrestle-tussle", { alt: "Referee raising the arm of a wrestler in a purple TN singlet after a match", sizes: "(min-width: 900px) 34vw, 100vw" }) + '<figcaption>Tiger Tussle, Clewiston FL</figcaption></figure>' +
        '<ol class="board">' + res.map(function (r, i) {
          return '<li class="rv" style="--i:' + (i % 4) + '"><p class="stat">' + e(r.headline) + '</p><p class="who"><strong>' + e(r.athlete) + '</strong> ' +
            (r.classOf ? '<span>C/O ' + r.classOf + '</span> ' : '') + '<span>' + e(r.school) + '</span> <span>' + e(r.sport) + '</span></p><p class="det">' + e(r.detail) + '</p></li>';
        }).join("") + '</ol>' +
      '</div>' +
    '</div>';

  var groups = IM.programsByCategory();
  $("#programs").innerHTML =
    '<div class="wrap">' +
      '<div class="sec-head"><p class="label">Programs</p><h2 id="programs-h">Pick the lane your athlete runs</h2>' +
      '<p class="sec-sub">Every program is coached in the same building with the same standard. Pricing on request; one call sorts out fit and schedule.</p></div>' +
      groups.map(function (g) {
        return '<div class="cat"><div class="cat-head"><h3>' + e(g.cat.name) + '</h3><p>' + e(g.cat.line) + '</p></div><ul class="cards">' +
          g.items.map(function (p, i) {
            var media = p.imageUrl ? IM.img(p.imageUrl, { alt: p.alt, sizes: "(min-width: 1100px) 22vw, (min-width: 640px) 45vw, 100vw" })
              : '<div class="tile" role="img" aria-label="' + e(p.name) + '"><span>' + e(p.name) + '</span></div>';
            return '<li class="card rv" style="--i:' + (i % 4) + '"><div class="card-media">' + media + '</div><h4>' + e(p.name) + '</h4><p>' + e(p.description) + '</p>' +
              '<a class="price" href="' + f.primary.href + '" aria-label="' + e(IM.price(p)) + ' for ' + e(p.name) + ', call ' + e(f.phoneDisplay) + '">' + e(IM.price(p)) + ic("arrow", 16) + '</a></li>';
          }).join("") + '</ul></div>';
      }).join("") +
    '</div>';

  $("#method").innerHTML =
    '<div class="wrap method-in">' +
      '<div class="method-copy">' +
        '<p class="label">The method</p><h2 id="method-h">' + e(f.taglines.motto) + '</h2>' +
        '<ol class="drills">' + D.method.map(function (m, i) {
          return '<li class="rv" style="--i:' + i + '"><span class="num" aria-hidden="true">' + (i + 1) + '</span><div><h3>' + e(m.name) + '</h3><p>' + e(m.text) + '</p></div></li>';
        }).join("") + '</ol>' +
        '<div class="coach rv"><p class="label">Who coaches</p><h3>' + e(f.coach.name) + '</h3><p class="coach-role">' + e(f.coach.role) + '</p><ul>' +
          f.coach.lines.map(function (l) { return '<li>' + e(l) + '</li>'; }).join("") + '</ul></div>' +
      '</div>' +
      '<figure class="method-photo">' + IM.img("img/gym-lane", { alt: "Long view down the Idolmaker gym: green turf lane, red racks and college banners along the walls", sizes: "(min-width: 900px) 40vw, 100vw" }) + '</figure>' +
    '</div>';

  var gal = ["img/gym-floor", "img/mural-lineman", "img/cable-row", "img/gym-floor-wide", "img/mural-portrait"];
  var galAlt = {}; D.gallery.forEach(function (g) { galAlt[g.src] = g.alt; });
  var cols = [[gal[0], gal[3]], [gal[1]], [gal[2], gal[4]]];
  $("#gallery").innerHTML =
    '<div class="wrap"><div class="sec-head"><p class="label">Inside</p><h2 id="gallery-h">A warehouse built for work</h2>' +
    '<p class="sec-sub">Racks, chains, bands, a turf lane and the red mural. No mirrors-and-music commercial gym.</p></div>' +
    '<div class="pgal">' + cols.map(function (c, ci) {
      return '<div class="pcol" data-speed="' + [0.06, -0.05, 0.09][ci] + '">' + c.map(function (src) {
        return '<figure>' + IM.img(src, { alt: galAlt[src], sizes: "(min-width: 900px) 30vw, 100vw" }) + '</figure>';
      }).join("") + '</div>';
    }).join("") + '</div></div>';

  var rv = D.reviews[0];
  $("#trust").innerHTML =
    '<div class="wrap trust-in">' +
      '<h2 id="trust-h" class="label">What people say</h2>' +
      '<p class="rating"><a href="' + f.rating.url + '" target="_blank" rel="noopener"><strong>' + e(f.rating.text) + '</strong> on ' + e(f.rating.source) + ' · ' + f.rating.count + ' reviews</a></p>' +
      (rv ? '<blockquote class="quote"><p>“' + e(rv.quote) + (rv.excerpt ? ' …' : '') + '”</p><footer><strong>' + e(rv.name) + '</strong> · ' + e(rv.date) + ' · ' + e(rv.source) +
        ' · <a href="' + rv.url + '" target="_blank" rel="noopener">Read the full review</a></footer></blockquote>' : '') +
    '</div>';

  $("#visit").innerHTML =
    '<div class="wrap visit-in">' +
      '<div class="visit-copy">' +
        '<p class="label">Visit</p><h2 id="visit-h">12281 SW 130th St</h2>' +
        '<p class="addr">' + e(f.city) + ', ' + e(f.region) + ' ' + e(f.postal) + '</p>' +
        '<table class="hours"><caption>Training hours</caption><tbody>' +
          IM.hours().map(function (h) { return '<tr' + (h.open ? '' : ' class="closed"') + '><th scope="row">' + h.day + '</th><td>' + h.text + '</td></tr>'; }).join("") +
        '</tbody></table><p class="note">' + e(f.hoursNote) + '</p>' +
        '<div class="ctas"><a class="btn btn-s" href="' + f.mapUrl + '" target="_blank" rel="noopener">' + ic("pin", 18) + '<span>Open in Maps</span></a>' +
        '<a class="btn btn-s" href="' + f.call.href + '">' + ic("phone", 18) + '<span>' + e(f.phoneDisplay) + '</span></a></div>' +
      '</div>' +
      '<figure class="visit-photo">' + IM.img("img/exterior", { alt: "White Idolmaker Athletics building with the street number 12281 by the door", sizes: "(min-width: 900px) 36vw, 100vw" }) + '<figcaption>Look for the Idolmaker Athletics sign.</figcaption></figure>' +
    '</div>';

  $("#final").innerHTML =
    '<div class="wrap final-in"><h2 id="final-h">The first rep is a phone call.</h2>' +
    '<p>Tell us your athlete\'s sport, grad year and goals. We\'ll tell you how we\'d start.</p>' +
    '<div class="ctas"><a class="btn btn-p" href="' + f.primary.href + '" aria-label="' + e(f.primary.aria) + '">' + ic("phone", 18) + '<span>' + e(f.primary.label) + '</span></a>' +
    '<a class="btn btn-s" href="' + f.secondary.href + '" target="_blank" rel="noopener">' + ic("nav", 18) + '<span>' + e(f.secondary.label) + '</span></a></div></div>';

  $("#footer").innerHTML =
    '<div class="wrap foot-in">' +
      '<img src="../img/logo.png" width="640" height="158" alt="Idolmaker Physique &amp; Performance logo" class="foot-logo" loading="lazy">' +
      '<address>' + e(f.street) + '<br>' + e(f.city) + ', ' + e(f.region) + ' ' + e(f.postal) + '<br><a href="' + f.call.href + '">' + e(f.phoneDisplay) + '</a></address>' +
      '<ul class="soc">' + f.socials.map(function (s) {
        var nm = s.name.toLowerCase(); var i = nm === "instagram" ? "instagram" : nm === "facebook" ? "facebook" : "external";
        return '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + ic(i, 18) + '<span>' + e(s.name) + '</span></a></li>';
      }).join("") + '</ul>' +
      '<p class="credit">© ' + IM.year + ' ' + e(f.name) + ' · <a href="' + f.credit.url + '">' + e(f.credit.label) + '</a></p>' +
    '</div>';

  IM.structuredData();
  IM.reveal(".rv");
  var secs = [].slice.call(document.querySelectorAll("main > section"));
  var marks = $(".rail-marks");
  marks.innerHTML = secs.map(function (s) { return '<li>' + s.getAttribute("data-yard") + '</li>'; }).join("");
  var markEls = [].slice.call(marks.children);
  var sled = $(".rail-sled");
  function setActive() {
    var mid = window.innerHeight * 0.4, idx = 0;
    secs.forEach(function (s, i) { if (s.getBoundingClientRect().top < mid) idx = i; });
    markEls.forEach(function (m, i) { m.classList.toggle("on", i === idx); });
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      setActive();
      if (!IM.reduced && !IM.lowPower) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var p = max > 0 ? window.scrollY / max : 0;
        var track = marks.getBoundingClientRect().height - 14;
        sled.style.transform = "translate3d(0," + (p * track).toFixed(1) + "px,0)";
        parallax();
      }
    });
  }
  var pcols = [].slice.call(document.querySelectorAll(".pcol"));
  var pg = $(".pgal"), pgVisible = false;
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { pgVisible = en[0].isIntersecting; }).observe(pg);
  function parallax() {
    if (!pgVisible || window.innerWidth < 900) { pcols.forEach(function (c) { c.style.transform = ""; }); return; }
    var r = pg.getBoundingClientRect(), c = r.top + r.height / 2 - window.innerHeight / 2;
    pcols.forEach(function (col) { col.style.transform = "translate3d(0," + (c * parseFloat(col.dataset.speed)).toFixed(1) + "px,0)"; });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  IM.mq.addEventListener && IM.mq.addEventListener("change", function () { sled.style.transform = ""; pcols.forEach(function (c) { c.style.transform = ""; }); onScroll(); });
  onScroll();
})();

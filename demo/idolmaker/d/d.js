(function () {
  var D = IM.data, f = IM.f, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var e = IM.esc, ic = IM.icon;
  var calm = function () { return IM.reduced || IM.lowPower; };
  if (IM.lowPower) document.documentElement.classList.add("calm");
  var P = function (extra) { return '<a class="pill pill-p' + (extra || "") + '" href="' + f.primary.href + '" aria-label="' + e(f.primary.aria) + '">' + ic("phone", 18) + '<span>' + e(f.primary.label) + '</span></a>'; };
  var S = function (extra) { return '<a class="pill pill-s' + (extra || "") + '" href="' + f.secondary.href + '" target="_blank" rel="noopener">' + ic("nav", 18) + '<span>' + e(f.secondary.label) + '</span></a>'; };
  $$("[data-primary]").forEach(function (a) { a.href = f.primary.href; a.setAttribute("aria-label", f.primary.aria); a.innerHTML = ic("phone", 18) + "<span>" + e(f.primary.label) + "</span>"; });
  var words = f.name.split(" ");
  $("#hero").innerHTML =
    '<div class="hero-media" aria-hidden="false"><picture>' +
      '<source media="(max-width: 700px)" srcset="' + IM.srcset("img/gym-lane") + '" sizes="100vw">' +
      IM.img("img/gym-floor-wide", { alt: "Idolmaker weight room: squat racks, benches and athletes training under college banners", sizes: "100vw", eager: true, cls: "kb" }) +
    '</picture></div>' +
    '<div class="hero-shade" aria-hidden="true"></div>' +
    '<canvas id="dots" class="dots" data-logo="../img/logo.svg" aria-hidden="true"></canvas>' +
    '<div class="wrap hero-in">' +
      '<h1 class="hl"><span class="sr">' + e(f.name) + ': </span>' + f.taglines.purpose.split(" ").map(function (w, i) { return '<span class="w" style="--i:' + i + '">' + e(w) + '</span>'; }).join(" ") + '</h1>' +
      '<p class="promise">' + e(f.promise) + '</p>' +
      '<div class="ctas hero-ctas">' + P() + '</div>' +
      '<p class="touch" aria-hidden="true">Go ahead, touch it.</p>' +
    '</div>';
  var proof = D.results.filter(function (r) { return ["r1", "r5", "r7", "r8"].indexOf(r.id) > -1; });
  $("#proof").innerHTML =
    '<div class="wrap">' +
      '<div class="head rv-g"><p class="label rv" style="--i:0">Proof</p><h2 id="proof-h" class="rv" style="--i:1">' + e(f.taglines.outperform) + '</h2>' +
      '<p class="sub rv" style="--i:2">A few of the results the gym has posted this season, with the athlete\'s school and grad class.</p></div>' +
      '<ul class="proof-row">' + proof.map(function (r, i) {
        return '<li class="pcard lift rv" style="--i:' + i + '"><span class="chip ' + (r.sport === "Wrestling" ? "chip-b" : "chip-g") + '">' + e(r.sport) + '</span><p class="p-stat">' + e(r.headline) + '</p><p class="p-who">' + e(r.athlete) + '</p><p class="p-meta">C/O ' + r.classOf + ' · ' + e(r.school) + '</p></li>';
      }).join("") + '</ul>' +
    '</div>';
  var groups = IM.programsByCategory();
  var catName = {}; D.categories.forEach(function (c) { catName[c.id] = c.name; });
  var feat = D.programs.filter(function (p) { return p.imageUrl; }).slice(0, 6);
  $("#offer").innerHTML =
    '<div class="wrap">' +
      '<div class="head"><p class="label rv" style="--i:0">Programs</p><h2 id="offer-h" class="rv" style="--i:1">Every segment of your physique and performance</h2>' +
      '<p class="sub rv" style="--i:2">Six featured programs, then the full program book. Pricing on request.</p></div>' +
    '</div>' +
    '<div class="fan" aria-roledescription="carousel" aria-label="Featured programs">' +
      '<div class="fan-band" aria-hidden="true"></div>' +
      '<div class="fan-stage" tabindex="0">' + feat.map(function (p, i) {
        return '<article class="fcard" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + feat.length + ': ' + e(p.name) + '" data-i="' + i + '">' +
          '<div class="f-img">' + IM.img(p.imageUrl, { alt: p.alt, sizes: "(min-width: 900px) 320px, 70vw" }) + '</div>' +
          '<div class="f-body"><span class="chip ' + (i % 2 ? "chip-b" : "chip-g") + '">' + e(catName[p.category]) + '</span><h3>' + e(p.name) + '</h3></div></article>';
      }).join("") + '</div>' +
      '<div class="fan-ctl"><button type="button" class="round f-prev" aria-label="Previous program">' + ic("left", 20) + '</button>' +
        '<p class="f-count" aria-live="polite"></p>' +
        '<button type="button" class="round f-next" aria-label="Next program">' + ic("right", 20) + '</button></div>' +
      '<div class="f-dots" role="group" aria-label="Choose a program">' + feat.map(function (p, i) { return '<button type="button" aria-label="Show ' + e(p.name) + '" data-i="' + i + '"></button>'; }).join("") + '</div>' +
    '</div>' +
    '<div class="wrap">' +
      '<div class="book-tabs" role="tablist" aria-label="Program book chapters">' + groups.map(function (g, i) {
        return '<button type="button" role="tab" id="tab-' + g.cat.id + '" aria-controls="book" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + e(g.cat.name) + '</button>';
      }).join("") + '</div>' +
      '<div class="book" id="book" role="tabpanel" aria-live="polite">' +
        '<div class="spreads">' + groups.map(function (g, i) {
          return '<div class="spread" data-i="' + i + '" aria-labelledby="tab-' + g.cat.id + '">' +
            '<div class="page page-l"><p class="label">Chapter ' + (i + 1) + ' of ' + groups.length + '</p><h3>' + e(g.cat.name) + '</h3><p class="line">' + e(g.cat.line) + '</p>' +
              '<p class="folio">' + (i * 2 + 1) + '</p></div>' +
            '<div class="page page-r"><ul class="items">' + g.items.map(function (p) {
              var thumb = p.imageUrl ? IM.img(p.imageUrl, { alt: "", sizes: "96px" }) : '<span class="t-tile">' + e(p.name.split(" ")[0]) + '</span>';
              return '<li class="item"><div class="thumb">' + thumb + '</div><div class="i-txt"><h4 class="i-name" tabindex="-1" data-img="' + (p.imageUrl || "") + '">' + e(p.name) + '</h4><p>' + e(p.description) + '</p><p class="i-price">' + e(IM.price(p)) + '</p></div></li>';
            }).join("") + '</ul><p class="folio">' + (i * 2 + 2) + '</p></div>' +
          '</div>';
        }).join("") + '</div>' +
        '<div class="leaf" aria-hidden="true"><div class="leaf-front"></div><div class="leaf-back"></div></div>' +
        '<figure class="peek" aria-hidden="true"><img alt="" width="640" height="800"></figure>' +
      '</div>' +
      '<div class="book-ctl"><button type="button" class="round b-prev" aria-label="Previous chapter">' + ic("left", 20) + '</button><p class="b-count"></p><button type="button" class="round b-next" aria-label="Next chapter">' + ic("right", 20) + '</button></div>' +
      '<div class="ctas center">' + P() + '</div>' +
    '</div>';
  var story = [
    { img: "img/gym-floor", alt: "Idolmaker training floor with a turf sprint lane between rows of red and black strength machines", cap: "Preparation.", sub: "Parents bring a target weight and a 40-yard dash time. Body fat and lean body mass show the progress." },
    { img: "img/gym-lane", alt: "Long view down the Idolmaker gym: green turf lane, red racks and college banners along the walls", cap: "Discipline.", sub: "Every set, every repetition, and every adjustment has a reason behind it." },
    { img: "img/belt-seahorse", alt: "Wrestler seated on the top step of a podium wearing a Seahorse Open championship belt", cap: "Execution.", sub: "Titles, rankings and stat lines, posted by the gym on Instagram." }
  ];
  $("#story").innerHTML =
    '<div class="wrap"><div class="head"><p class="label rv" style="--i:0">The story</p><h2 id="story-h" class="rv" style="--i:1">' + e(f.taglines.motto) + '</h2></div></div>' +
    '<div class="stack">' + story.map(function (s, i) {
      return '<figure class="scard" style="--n:' + i + '">' + IM.img(s.img, { alt: s.alt, sizes: "100vw" }) + '<figcaption><span class="q" aria-hidden="true">“</span><strong>' + e(s.cap) + '</strong><span>' + e(s.sub) + '</span></figcaption></figure>';
    }).join("") + '</div>';
  var gal = [
    { src: "img/cable-row", alt: "Black and white photo of an athlete working a cable machine" },
    { src: "img/turf-lunge", alt: "Lifter in a number 19 shirt doing a barbell lunge down the turf lane" },
    { src: "img/wrestle-tussle", alt: "Referee raising the arm of a wrestler in a purple TN singlet after a match" },
    { src: "img/mural-portrait", alt: "Athlete in navy standing on turf in front of the red idolmaker mural" }
  ];
  $("#gallery").innerHTML = '<div class="gal">' + gal.map(function (g) { return '<figure class="gi"><div class="gi-in">' + IM.img(g.src, { alt: g.alt, sizes: "(min-width: 900px) 25vw, 50vw" }) + '</div></figure>'; }).join("") + '</div>';
  var gColors = ["#4285F4", "#EA4335", "#FBBC05", "#34A853"], li = 0;
  var heading = "Real Reviews".split("").map(function (ch) { if (ch === " ") return " "; var c = gColors[li++ % 4]; return '<span style="color:' + c + '">' + ch + '</span>'; }).join("");
  var G = '<svg class="g" viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
  var stars = '<span class="stars" aria-label="5 out of 5 stars">' + [0, 1, 2, 3, 4].map(function () { return ic("star", 16); }).join("") + '</span>';
  var cards = D.reviews.map(function (r) {
    return '<a class="rcard" href="' + r.url + '" target="_blank" rel="noopener">' + stars + '<blockquote>' + e(r.quote) + (r.excerpt ? ' …' : '') + '</blockquote><p class="r-name">' + e(r.name) + '</p><p class="r-date">' + e(r.date) + ' · ' + e(r.source) + '</p></a>';
  }).join("");
  var useMarquee = D.reviews.length >= 3;
  $("#trust").innerHTML =
    '<div class="band"><div class="wrap"><p class="rating-line"><a href="' + f.rating.url + '" target="_blank" rel="noopener"><strong>' + e(f.rating.text) + '</strong> on ' + e(f.rating.source) + ' · ' + f.rating.count + ' reviews</a></p></div></div>' +
    '<div class="wrap reviews">' +
      '<h2 id="reviews-h" class="rr-h" aria-label="Real Reviews">' + heading + '</h2>' +
      '<a class="gbtn" href="' + f.googleReviewsUrl + '" target="_blank" rel="noopener"><span class="gcirc">' + G + '</span><span>Read reviews on Google</span></a>' +
      (useMarquee
        ? '<div class="marquee"><div class="mq-track">' + cards + cards + '</div></div><div class="mq-links"><a href="' + D.reviews[0].url + '" target="_blank" rel="noopener">Read the full reviews</a><button type="button" class="mq-pause">Pause carousel</button></div>'
        : '<div class="rstatic">' + cards + '</div><div class="mq-links"><a href="' + (D.reviews[0] ? D.reviews[0].url : f.googleReviewsUrl) + '" target="_blank" rel="noopener">Read the full reviews</a></div>') +
    '</div>';
  $("#visit").innerHTML =
    '<div class="wrap visit-in">' +
      '<div class="v-left"><h2 id="visit-h">Make your next stop ' + e(f.name) + '</h2><p>Monday, Tuesday, Thursday and Friday evenings, plus Saturday mornings, in southwest Miami.</p>' +
        '<div class="ctas">' + P() + '<a class="pill pill-s" href="' + f.mapUrl + '" target="_blank" rel="noopener">' + ic("nav", 18) + '<span>Get directions</span></a><a class="pill pill-s" href="' + f.call.href + '">' + ic("phone", 18) + '<span>Call</span></a></div></div>' +
      '<div class="vcard lift">' +
        '<div class="v-img">' + IM.img("img/exterior", { alt: "White Idolmaker Athletics building with the street number 12281 by the door", sizes: "(min-width: 900px) 420px, 100vw" }) +
          '<a class="pill pill-w show-map" href="' + f.mapUrl + '" target="_blank" rel="noopener">' + ic("pin", 16) + '<span>Show map</span></a></div>' +
        '<div class="v-body"><h3>' + e(f.name) + '</h3><p>' + e(f.street) + ', ' + e(f.city) + ', ' + e(f.region) + ' ' + e(f.postal) + '</p>' +
          '<ul class="v-hours">' + IM.hoursGrouped().map(function (h) { return '<li><span>' + e(h.label) + '</span><span>' + e(h.text) + '</span></li>'; }).join("") + '</ul>' +
          '<p><a class="v-phone" href="' + f.call.href + '">' + e(f.phoneDisplay) + '</a></p>' +
          '<div class="v-soc">' + f.socials.map(function (s) { var k = s.name.toLowerCase(); return '<a class="pill pill-s pill-sm" href="' + s.url + '" target="_blank" rel="noopener">' + ic(k === "instagram" || k === "facebook" ? k : "external", 16) + '<span>' + e(s.name) + '</span></a>'; }).join("") + '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

  $("#final").innerHTML = '<div class="wrap final-in"><p class="label rv" style="--i:0">' + e(f.taglines.build) + '</p><h2 id="final-h" class="rv" style="--i:1">Your athlete\'s first rep starts with a call.</h2><div class="ctas center rv" style="--i:2">' + P() + S() + '</div></div>';

  $("#footer").innerHTML =
    '<div class="wrap foot-in">' +
      '<img class="f-logo" src="../img/logo.svg" width="656" height="163" alt="Idolmaker Physique &amp; Performance logo" loading="lazy">' +
      '<address>' + e(f.street) + ', ' + e(f.city) + ', ' + e(f.region) + ' ' + e(f.postal) + '<br><a href="' + f.call.href + '">' + e(f.phoneDisplay) + '</a></address>' +
      '<ul class="f-links"><li><a href="#proof">Results</a></li><li><a href="#offer">Programs</a></li><li><a href="#story">Story</a></li><li><a href="#visit">Visit</a></li>' +
        f.socials.map(function (s) { return '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + e(s.name) + '</a></li>'; }).join("") +
        '<li><button type="button" class="replay">Replay entrance</button></li></ul>' +
      '<p class="credit">© ' + IM.year + ' ' + e(f.name) + ' · <a href="' + f.credit.url + '">' + e(f.credit.label) + '</a></p>' +
    '</div>';

  IM.structuredData();
  IM.reveal(".rv, .scard figcaption");
  var root = document.documentElement;
  function entrance() {
    if (calm()) return;
    root.classList.remove("intro", "intro-go");
    void root.offsetWidth;
    root.classList.add("intro");
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("intro-go"); }); });
    setTimeout(function () { root.classList.remove("intro", "intro-go"); }, 2300);
  }
  entrance();
  $(".replay").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: calm() ? "auto" : "smooth" }); setTimeout(entrance, calm() ? 0 : 400); });
  var vis = new WeakMap();
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (en) { en.forEach(function (x) { vis.set(x.target, x.isIntersecting); }); }) : null;
  function watch(el) { if (io) io.observe(el); else vis.set(el, true); }
  function seen(el) { return vis.get(el) !== false; }
  var hero = $("#hero"), heroImg = $(".hero-media");
  watch(hero);
  var gis = $$(".gi"); gis.forEach(watch);
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      if (calm() || window.innerWidth < 700) { heroImg.style.transform = ""; gis.forEach(function (g) { g.firstChild.style.transform = ""; }); return; }
      if (seen(hero)) heroImg.style.transform = "translate3d(0," + (window.scrollY * 0.3).toFixed(1) + "px,0)";
      var vh = window.innerHeight;
      gis.forEach(function (g) {
        if (!seen(g)) return;
        var r = g.getBoundingClientRect(), c = r.top + r.height / 2 - vh / 2;
        g.firstChild.style.transform = "translate3d(0," + (c * -0.2).toFixed(1) + "px,0)";
      });
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  document.addEventListener("visibilitychange", function () { root.classList.toggle("tab-hidden", document.hidden); });
  if (io) new IntersectionObserver(function (en) { root.classList.toggle("hero-off", !en[0].isIntersecting); }).observe(hero);
  onScroll();
  var fan = $(".fan"), stage = $(".fan-stage"), fcards = $$(".fcard"), dots = $$(".f-dots button"), cur = 0, held = false, timer;
  watch(fan);
  function layout() {
    var N = fcards.length;
    fcards.forEach(function (c, i) {
      var off = i - cur; if (off > N / 2) off -= N; if (off < -N / 2) off += N;
      var a = Math.abs(off);
      c.style.setProperty("--off", off);
      c.style.setProperty("--abs", a);
      c.style.zIndex = 10 - a;
      c.classList.toggle("is-center", off === 0);
      c.setAttribute("aria-hidden", off === 0 ? "false" : "true");
      c.style.visibility = a > 2 ? "hidden" : "visible";
    });
    dots.forEach(function (d, i) { d.setAttribute("aria-current", i === cur ? "true" : "false"); });
    $(".f-count").textContent = (cur + 1) + " of " + N + " · " + fcards[cur].querySelector("h3").textContent;
  }
  function to(i) { cur = (i + fcards.length) % fcards.length; layout(); }
  $(".f-prev").addEventListener("click", function () { to(cur - 1); });
  $(".f-next").addEventListener("click", function () { to(cur + 1); });
  dots.forEach(function (d) { d.addEventListener("click", function () { to(+d.dataset.i); }); });
  fcards.forEach(function (c) { c.addEventListener("click", function () { var i = +c.dataset.i; if (i !== cur) to(i); }); });
  stage.addEventListener("keydown", function (ev) { if (ev.key === "ArrowRight") { ev.preventDefault(); to(cur + 1); } if (ev.key === "ArrowLeft") { ev.preventDefault(); to(cur - 1); } });
  ["mouseenter", "focusin", "touchstart"].forEach(function (ev) { fan.addEventListener(ev, function () { held = true; }, { passive: true }); });
  ["mouseleave", "focusout"].forEach(function (ev) { fan.addEventListener(ev, function () { held = false; }); });
  fan.addEventListener("touchend", function () { setTimeout(function () { held = false; }, 4000); });
  var sx = null;
  stage.addEventListener("pointerdown", function (ev) { sx = ev.clientX; });
  stage.addEventListener("pointerup", function (ev) { if (sx === null) return; var dx = ev.clientX - sx; sx = null; if (Math.abs(dx) > 40) to(cur + (dx < 0 ? 1 : -1)); });
  stage.addEventListener("pointercancel", function () { sx = null; });
  timer = setInterval(function () { if (!calm() && !held && seen(fan) && !document.hidden) to(cur + 1); }, 5000);
  layout();
  var book = $(".book"), spreads = $$(".spread"), tabs = $$(".book-tabs button"), leaf = $(".leaf"), page = 0, turning = false;
  function showSpread(i) {
    spreads.forEach(function (s, k) { s.classList.toggle("on", k === i); });
    tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
    $(".b-count").textContent = "Chapter " + (i + 1) + " of " + spreads.length + " · " + tabs[i].textContent;
    if (window.innerWidth < 900) { var sp = $(".spreads"); sp.scrollTo({ left: spreads[i].offsetLeft, behavior: calm() ? "auto" : "smooth" }); }
  }
  function turn(i) {
    i = (i + spreads.length) % spreads.length;
    if (i === page || turning) return;
    var fwd = i > page;
    if (calm() || window.innerWidth < 900) { page = i; showSpread(i); return; }
    turning = true;
    var from = spreads[page].querySelector(fwd ? ".page-r" : ".page-l").innerHTML;
    var toHtml = spreads[i].querySelector(fwd ? ".page-l" : ".page-r").innerHTML;
    leaf.querySelector(".leaf-front").innerHTML = from;
    leaf.querySelector(".leaf-back").innerHTML = toHtml;
    leaf.className = "leaf go " + (fwd ? "fwd" : "back");
    var under = spreads[i];
    under.classList.add("under", fwd ? "under-r" : "under-l");
    setTimeout(function () {
      page = i; showSpread(i);
      under.classList.remove("under", "under-r", "under-l");
      leaf.className = "leaf"; turning = false;
    }, 620);
  }
  tabs.forEach(function (t, k) {
    t.addEventListener("click", function () { turn(k); });
    t.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") { ev.preventDefault(); var n = (k + (ev.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length; tabs[n].focus(); turn(n); }
    });
  });
  $(".b-prev").addEventListener("click", function () { turn(page - 1); });
  $(".b-next").addEventListener("click", function () { turn(page + 1); });
  var sp = $(".spreads"), spt;
  sp.addEventListener("scroll", function () {
    if (window.innerWidth >= 900) return;
    clearTimeout(spt); spt = setTimeout(function () {
      var k = Math.round(sp.scrollLeft / sp.clientWidth);
      if (k !== page && spreads[k]) { page = k; tabs.forEach(function (t, j) { t.setAttribute("aria-selected", j === k ? "true" : "false"); }); $(".b-count").textContent = "Chapter " + (k + 1) + " of " + spreads.length + " · " + tabs[k].textContent; }
    }, 90);
  }, { passive: true });
  showSpread(0);
  var peek = $(".peek"), peekImg = peek.querySelector("img"), hoverOk = window.matchMedia("(hover: hover) and (pointer: fine)");
  $$(".i-name").forEach(function (n) {
    n.addEventListener("mouseenter", function () {
      var src = n.getAttribute("data-img");
      if (!hoverOk.matches || !src) return;
      peekImg.src = IM.url(src, 480); peekImg.srcset = IM.srcset(src); peekImg.sizes = "260px";
      var r = n.getBoundingClientRect(), br = book.getBoundingClientRect();
      peek.style.top = Math.max(0, r.top - br.top - 40) + "px";
      peek.classList.add("show");
    });
    n.addEventListener("mouseleave", function () { peek.classList.remove("show"); });
  });
  var mq = $(".marquee"), mqBtn = $(".mq-pause");
  if (mq && mqBtn) {
    watch(mq);
    mqBtn.addEventListener("click", function () { var p = mq.classList.toggle("paused"); mqBtn.textContent = p ? "Play carousel" : "Pause carousel"; });
  }
})();

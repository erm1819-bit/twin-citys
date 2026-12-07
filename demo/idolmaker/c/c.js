(function () {
  var D = IM.data, f = IM.f, $ = function (s, r) { return (r || document).querySelector(s); };
  var e = IM.esc, ic = IM.icon;
  var P = function () { return '<a class="btn btn-p" href="' + f.primary.href + '" aria-label="' + e(f.primary.aria) + '">' + ic("phone", 18) + '<span>' + e(f.primary.label) + '</span></a>'; };
  var S = function () { return '<a class="btn btn-s" href="' + f.secondary.href + '" target="_blank" rel="noopener">' + ic("nav", 18) + '<span>' + e(f.secondary.label) + '</span></a>'; };
  document.querySelectorAll("[data-primary]").forEach(function (a) {
    a.href = f.primary.href; a.setAttribute("aria-label", f.primary.aria);
    a.innerHTML = ic("phone", 18) + "<span>" + e(f.primary.label) + "</span>";
  });
  var hrs = IM.hoursGrouped().filter(function (h) { return h.open; });

  $("#hero").innerHTML =
    '<div class="wrap hero-in">' +
      '<div class="hero-copy">' +
        '<p class="kicker">Subject: strength &amp; performance training · Miami, FL</p>' +
        '<h1>' + e(f.name) + '</h1>' +
        '<p class="promise">' + e(f.promise) + '</p>' +
        '<p class="lede">' + e(f.bio) + '</p>' +
        '<div class="ctas">' + P() + S() + '</div>' +
      '</div>' +
      '<aside class="profile" aria-label="Gym profile">' +
        '<div class="profile-img">' + IM.img("img/gym-floor", { alt: "Idolmaker training floor with a turf sprint lane between rows of red and black strength machines", sizes: "(min-width: 960px) 38vw, 100vw", eager: true }) + '</div>' +
        '<table class="spec"><tbody>' +
          '<tr><th scope="row">Athletes</th><td>Middle school to college, plus adults</td></tr>' +
          '<tr><th scope="row">Sports</th><td>Football, wrestling, kickers, baseball, soccer, basketball, lacrosse</td></tr>' +
          '<tr><th scope="row">Coach</th><td>' + e(f.coach.name) + ', nearly 40 years of experience</td></tr>' +
          '<tr><th scope="row">Hours</th><td>' + hrs.map(function (h) { return e(h.label) + ' ' + e(h.text); }).join('<br>') + '</td></tr>' +
          '<tr><th scope="row">Rating</th><td><a href="' + f.rating.url + '" target="_blank" rel="noopener">' + e(f.rating.text) + ' on ' + e(f.rating.source) + ' (' + f.rating.count + ')</a></td></tr>' +
        '</tbody></table>' +
      '</aside>' +
    '</div>';
  var years = [];
  D.results.forEach(function (r) { if (r.classOf && years.indexOf(r.classOf) < 0) years.push(r.classOf); });
  years.sort();
  $("#results").innerHTML =
    '<div class="wrap">' +
      '<header class="sec-head"><p class="sec-no">01</p><div><h2 id="results-h">Results by grad year</h2><p>' + e(f.taglines.outperform) + ' Each entry was posted publicly by the gym. Filter by class to see athletes your child\'s age.</p></div></header>' +
      '<div class="filters" role="group" aria-label="Filter results by grad year">' +
        '<button type="button" aria-pressed="true" data-y="all">All</button>' +
        years.map(function (y) { return '<button type="button" aria-pressed="false" data-y="' + y + '">C/O ' + y + '</button>'; }).join("") +
      '</div>' +
      '<p class="count" aria-live="polite"></p>' +
      '<ul class="rlist">' + D.results.map(function (r) {
        return '<li class="rrow" data-y="' + (r.classOf || "") + '">' +
          '<span class="r-class">' + (r.classOf ? "C/O " + r.classOf : "Alumni") + '</span>' +
          '<span class="r-head">' + e(r.headline) + '</span>' +
          '<span class="r-who"><strong>' + e(r.athlete) + '</strong><br>' + e(r.school) + '</span>' +
          '<span class="r-sport">' + e(r.sport) + '</span>' +
          '<span class="r-det">' + e(r.detail) + '</span></li>';
      }).join("") + '</ul>' +
    '</div>';

  var list = $(".rlist"), count = $(".count");
  function filter(y) {
    var n = 0;
    [].forEach.call(list.children, function (li) {
      var show = y === "all" || li.getAttribute("data-y") === y;
      li.hidden = !show; if (show) { n++; li.classList.remove("pop"); void li.offsetWidth; if (!IM.reduced) li.classList.add("pop"); }
    });
    count.textContent = n + (n === 1 ? " result" : " results") + (y === "all" ? "" : " for the class of " + y);
  }
  [].forEach.call(document.querySelectorAll(".filters button"), function (b) {
    b.addEventListener("click", function () {
      [].forEach.call(document.querySelectorAll(".filters button"), function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      filter(b.getAttribute("data-y"));
    });
  });
  filter("all");

  var groups = IM.programsByCategory(), n = 0;
  $("#programs").innerHTML =
    '<div class="wrap">' +
      '<header class="sec-head"><p class="sec-no">02</p><div><h2 id="programs-h">Program index</h2><p>Ten programs in three groups. Prices are not published; every program is quoted after a call.</p></div></header>' +
      groups.map(function (g) {
        return '<div class="pgroup"><h3>' + e(g.cat.name) + '<span>' + e(g.cat.line) + '</span></h3><ul class="pgrid">' +
          g.items.map(function (p) {
            n++;
            var media = p.imageUrl ? IM.img(p.imageUrl, { alt: p.alt, sizes: "(min-width: 1000px) 30vw, (min-width: 640px) 46vw, 100vw" })
              : '<div class="tile" role="img" aria-label="' + e(p.name) + '"><span class="t-no">' + (n < 10 ? "0" + n : n) + '</span><span class="t-name">' + e(p.name) + '</span></div>';
            return '<li class="pcard rv"><p class="p-bar"><span>Program ' + (n < 10 ? "0" + n : n) + '</span><span>' + e(g.cat.name) + '</span></p><div class="p-img">' + media + '</div>' +
              '<h4>' + e(p.name) + '</h4><p class="p-desc">' + e(p.description) + '</p>' +
              '<p class="p-price"><span>Price</span><a href="' + f.primary.href + '">' + e(IM.price(p)) + '</a></p></li>';
          }).join("") + '</ul></div>';
      }).join("") +
    '</div>';

  $("#method").innerHTML =
    '<div class="wrap">' +
      '<header class="sec-head"><p class="sec-no">03</p><div><h2 id="method-h">Method notes</h2><p>' + e(f.taglines.motto) + ' What that looks like on a training day.</p></div></header>' +
      '<div class="m-grid"><ol class="notes">' + D.method.map(function (m, i) {
        return '<li class="rv"><span class="n-no">' + (i + 1) + '</span><h3>' + e(m.name) + '</h3><p>' + e(m.text) + '</p></li>';
      }).join("") + '</ol>' +
      '<div class="coach rv"><p class="c-label">Head coach</p><h3>' + e(f.coach.name) + '</h3><ul>' + f.coach.lines.map(function (l) { return '<li>' + e(l) + '</li>'; }).join("") + '</ul>' +
      '</div></div>' +
    '</div>';
  var film = [
    { src: "img/belt-155", alt: "Wrestler in a Patriot singlet holding a championship belt on a blue mat", cap: "Girls 155 lb. title, Let Freedom Ring Tournament" },
    { src: "img/turf-lunge", alt: "Lifter in a number 19 shirt doing a barbell lunge down the turf lane", cap: "Walking lunge drop set on the turf lane" },
    { src: "img/wrestle-tussle", alt: "Referee raising the arm of a wrestler in a purple TN singlet after a match", cap: "5-0 at the 2026 Tiger Tussle" },
    { src: "img/mural-lineman", alt: "Athlete standing on turf in front of the red idolmaker wall mural and a rack of resistance bands", cap: "Athlete spotlight in front of the mural" },
    { src: "img/cable-row", alt: "Black and white photo of an athlete working a cable machine", cap: "Accessory work on the cable stack" },
    { src: "img/gym-lane", alt: "Long view down the Idolmaker gym: green turf lane, red racks and college banners along the walls", cap: "The floor, end to end" }
  ];
  $("#film").innerHTML =
    '<div class="wrap">' +
      '<header class="sec-head"><p class="sec-no">04</p><div><h2 id="film-h">Film room</h2><p>Photos from the gym\'s own Instagram.</p></div></header>' +
      '<div class="car" aria-roledescription="carousel" aria-label="Gym photos">' +
        '<div class="car-track" tabindex="0">' + film.map(function (s, i) {
          return '<figure class="slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + film.length + '">' + IM.img(s.src, { alt: s.alt, sizes: "(min-width: 960px) 40vw, 85vw" }) + '<figcaption><span>' + (i + 1 < 10 ? "0" + (i + 1) : i + 1) + '</span>' + e(s.cap) + '</figcaption></figure>';
        }).join("") + '</div>' +
        '<div class="car-ctl"><button type="button" class="c-prev" aria-label="Previous photo">' + ic("left", 20) + '</button><p class="c-count" aria-live="polite">1 of ' + film.length + '</p>' +
        '<button type="button" class="c-next" aria-label="Next photo">' + ic("right", 20) + '</button><button type="button" class="c-play" aria-label="Pause slideshow">' + ic("pause", 18) + '</button></div>' +
      '</div>' +
    '</div>';

  var faq = [
    ["Who will train my child?", f.coach.name + ", who created Idolmaker and has nearly 40 years of coaching experience."],
    ["What ages and levels do you work with?", "Posts show athletes from the class of 2031 (middle school) through high school seniors, college players, transfer-portal athletes and adults."],
    ["Is it safe and well coached?", "Training is individualized and progressions are planned: the gym says every set, every repetition and every adjustment has a reason behind it. Ask the coach about supervision and ratios on your first call."],
    ["How is progress tracked?", "Key performance indicators such as standing broad jump, 40-yard dash and exit velocity, plus body fat and lean body mass for athletes who need close monitoring."],
    ["When is the gym open?", IM.hoursGrouped().map(function (h) { return h.label + " " + h.text; }).join(", ") + ". " + f.hoursNote],
    ["How do we get started?", "Call " + f.phoneDisplay + " and tell the coach your athlete's sport, grad year and goals. Pricing is shared on request."]
  ];
  $("#faq").innerHTML =
    '<div class="wrap"><header class="sec-head"><p class="sec-no">05</p><div><h2 id="faq-h">Parent questions</h2><p>Answers come from what the gym has published. Anything else, ask on the call.</p></div></header>' +
    '<div class="acc">' + faq.map(function (q, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary><span>' + e(q[0]) + '</span>' + ic("right", 20) + '</summary><p>' + e(q[1]) + '</p></details>'; }).join("") + '</div></div>';

  var rv = D.reviews[0];
  $("#trust").innerHTML =
    '<div class="wrap trust-in"><header class="sec-head"><p class="sec-no">06</p><div><h2 id="trust-h">Verified feedback</h2></div></header>' +
    '<div class="t-grid"><p class="t-rate"><a href="' + f.rating.url + '" target="_blank" rel="noopener"><span class="big">' + e(f.rating.text) + '</span><span>on ' + e(f.rating.source) + ' · ' + f.rating.count + ' reviews</span></a></p>' +
    (rv ? '<blockquote><p>“' + e(rv.quote) + (rv.excerpt ? ' …' : '') + '”</p><footer><strong>' + e(rv.name) + '</strong> · ' + e(rv.date) + ' · ' + e(rv.source) + ' · <a href="' + rv.url + '" target="_blank" rel="noopener">Read the full review</a></footer></blockquote>' : '') +
    '</div></div>';

  $("#visit").innerHTML =
    '<div class="wrap"><header class="sec-head"><p class="sec-no">07</p><div><h2 id="visit-h">Location &amp; hours</h2></div></header>' +
    '<div class="v-grid">' +
      '<div class="v-card"><p class="v-addr">' + e(f.street) + '<br>' + e(f.city) + ', ' + e(f.region) + ' ' + e(f.postal) + '</p>' +
        '<table class="hours"><caption class="sr">Hours</caption><tbody>' + IM.hours().map(function (h) { return '<tr' + (h.open ? '' : ' class="closed"') + '><th scope="row">' + h.day + '</th><td>' + h.text + '</td></tr>'; }).join("") + '</tbody></table>' +
        '<p class="v-note">' + e(f.hoursNote) + '</p>' +
        '<div class="ctas"><a class="btn btn-s" href="' + f.mapUrl + '" target="_blank" rel="noopener">' + ic("pin", 18) + '<span>Open in Maps</span></a><a class="btn btn-s" href="' + f.call.href + '">' + ic("phone", 18) + '<span>' + e(f.phoneDisplay) + '</span></a></div></div>' +
      '<figure class="v-img">' + IM.img("img/exterior", { alt: "White Idolmaker Athletics building with the street number 12281 by the door", sizes: "(min-width: 960px) 40vw, 100vw" }) + '<figcaption>Building sign: Idolmaker Athletics.</figcaption></figure>' +
    '</div></div>';

  $("#final").innerHTML = '<div class="wrap final-in"><p class="sec-no">08</p><h2 id="final-h">Start your athlete\'s file.</h2><p>One call: sport, grad year, goals. The coach takes it from there.</p><div class="ctas">' + P() + S() + '</div></div>';

  $("#footer").innerHTML =
    '<div class="wrap foot-in"><img class="f-logo" src="../img/logo.png" width="640" height="158" alt="Idolmaker Physique &amp; Performance logo" loading="lazy">' +
    '<address>' + e(f.name) + '<br>' + e(f.street) + ', ' + e(f.city) + ', ' + e(f.region) + ' ' + e(f.postal) + '<br><a href="' + f.call.href + '">' + e(f.phoneDisplay) + '</a></address>' +
    '<ul class="soc">' + f.socials.map(function (s) { var k = s.name.toLowerCase(); return '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + ic(k === "instagram" || k === "facebook" ? k : "external", 18) + '<span>' + e(s.name) + '</span></a></li>'; }).join("") + '</ul>' +
    '<p class="credit">© ' + IM.year + ' ' + e(f.name) + ' · <a href="' + f.credit.url + '">' + e(f.credit.label) + '</a></p></div>';

  IM.structuredData();
  IM.reveal(".rv");
  var track = $(".car-track"), slides = [].slice.call(track.children), idx = 0, timer = null, paused = IM.reduced || IM.lowPower, hover = false, visible = true;
  var playBtn = $(".c-play"), cnt = $(".c-count");
  function go(i, smooth) {
    idx = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[idx].offsetLeft - track.offsetLeft, behavior: smooth === false || IM.reduced ? "auto" : "smooth" });
    cnt.textContent = (idx + 1) + " of " + slides.length;
  }
  function setPlay() {
    playBtn.innerHTML = paused ? ic("play", 18) : ic("pause", 18);
    playBtn.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
  }
  function loop() {
    clearInterval(timer);
    timer = setInterval(function () { if (!paused && !hover && visible && !document.hidden) go(idx + 1); }, 5000);
  }
  $(".c-prev").addEventListener("click", function () { go(idx - 1); });
  $(".c-next").addEventListener("click", function () { go(idx + 1); });
  playBtn.addEventListener("click", function () { paused = !paused; setPlay(); });
  ["mouseenter", "focusin", "touchstart"].forEach(function (ev) { $(".car").addEventListener(ev, function () { hover = true; }, { passive: true }); });
  ["mouseleave", "focusout"].forEach(function (ev) { $(".car").addEventListener(ev, function () { hover = false; }); });
  track.addEventListener("keydown", function (ev) { if (ev.key === "ArrowRight") { ev.preventDefault(); go(idx + 1); } if (ev.key === "ArrowLeft") { ev.preventDefault(); go(idx - 1); } });
  var st;
  track.addEventListener("scroll", function () {
    clearTimeout(st); st = setTimeout(function () {
      var best = 0, bd = Infinity;
      slides.forEach(function (s, i) { var d = Math.abs(s.offsetLeft - track.offsetLeft - track.scrollLeft); if (d < bd) { bd = d; best = i; } });
      idx = best; cnt.textContent = (idx + 1) + " of " + slides.length;
    }, 80);
  }, { passive: true });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(track);
  setPlay(); loop();
  IM.mq.addEventListener && IM.mq.addEventListener("change", function () { if (IM.reduced) { paused = true; setPlay(); } });
})();

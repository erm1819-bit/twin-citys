(function () {
  var D = IM.data, f = IM.f, $ = function (s, r) { return (r || document).querySelector(s); };
  var e = IM.esc, ic = IM.icon;
  var P = function (cls) { return '<a class="btn btn-p' + (cls ? " " + cls : "") + '" href="' + f.primary.href + '" aria-label="' + e(f.primary.aria) + '">' + ic("phone", 18) + '<span>' + e(f.primary.label) + '</span></a>'; };
  var S = function (cls) { return '<a class="btn btn-s' + (cls ? " " + cls : "") + '" href="' + f.secondary.href + '" target="_blank" rel="noopener">' + ic("nav", 18) + '<span>' + e(f.secondary.label) + '</span></a>'; };

  document.querySelectorAll("[data-primary]").forEach(function (a) {
    a.href = f.primary.href; a.setAttribute("aria-label", f.primary.aria);
    a.innerHTML = ic("phone", 18) + "<span>" + e(f.primary.label) + "</span>";
  });

  var hrs = IM.hoursGrouped();
  $("#hero").innerHTML =
    '<div class="wrap">' +
      '<div class="hero-top">' +
        '<p class="tag">Miami · physique &amp; performance</p>' +
        '<h1><span class="stripes" aria-hidden="true"><i></i><i></i><i></i></span>idolmaker<br>athletics</h1>' +
      '</div>' +
      '<div class="hero-row">' +
        '<div class="hero-copy"><p class="promise">' + e(f.promise) + '</p>' +
          '<p class="lede">Strength, speed and power coaching for middle school, high school, college and adult athletes. Football, wrestling, baseball, soccer and more.</p>' +
          '<div class="ctas">' + P() + S() + '</div></div>' +
        '<dl class="hero-card"><div><dt>Where</dt><dd>' + e(f.street) + ', ' + e(f.city) + '</dd></div>' +
          '<div><dt>When</dt><dd>' + hrs.filter(function (h) { return h.open; }).map(function (h) { return e(h.label) + ' ' + e(h.text); }).join('<br>') + '</dd></div>' +
          '<div><dt>Call</dt><dd><a href="' + f.call.href + '">' + e(f.phoneDisplay) + '</a></dd></div></dl>' +
      '</div>' +
    '</div>' +
    '<figure class="hero-band">' + IM.img("img/gym-floor-wide", { alt: "Weight room with squat racks and benches while athletes train in the background", sizes: "100vw", eager: true }) + '</figure>';

  var res = D.results.filter(function (r) { return r.id !== "r3" && r.id !== "r4"; }).slice(0, 8);
  $("#results").innerHTML =
    '<div class="wrap">' +
      '<div class="sec-head"><h2 id="results-h">the banner wall</h2><p>' + e(f.taglines.outperform) + ' Results the gym has posted, with the school and grad class it posted them under.</p></div>' +
      '<ul class="banners">' + res.map(function (r, i) {
        return '<li class="banner rv" style="--i:' + (i % 4) + '"><p class="b-sport">' + e(r.sport) + (r.classOf ? ' · C/O ' + r.classOf : '') + '</p><p class="b-head">' + e(r.headline) + '</p>' +
          '<p class="b-who">' + e(r.athlete) + '</p><p class="b-school">' + e(r.school) + '</p></li>';
      }).join("") + '</ul>' +
    '</div>';

  var groups = IM.programsByCategory(), n = 0;
  $("#programs").innerHTML =
    '<div class="wrap">' +
      '<div class="sec-head"><h2 id="programs-h">programs</h2><p>Ten ways in, one standard. Pricing on request.</p></div>' +
      groups.map(function (g) {
        return '<div class="pcat"><h3 class="pcat-h"><span>' + e(g.cat.name) + '</span></h3><p class="pcat-line">' + e(g.cat.line) + '</p><ol class="plist">' +
          g.items.map(function (p) {
            n++;
            var media = p.imageUrl ? IM.img(p.imageUrl, { alt: p.alt, sizes: "(min-width: 900px) 42vw, 100vw" })
              : '<div class="tile" role="img" aria-label="' + e(p.name) + '"><span>' + e(p.name.toLowerCase()) + '</span></div>';
            return '<li class="prow rv"><div class="pimg">' + media + '</div><div class="ptext"><span class="pnum" aria-hidden="true">' + (n < 10 ? "0" + n : n) + '</span><h4>' + e(p.name) + '</h4><p>' + e(p.description) + '</p>' +
              '<p class="pprice">' + e(IM.price(p)) + ' · <a href="' + f.primary.href + '">Call ' + e(f.phoneDisplay) + '</a></p></div></li>';
          }).join("") + '</ol></div>';
      }).join("") +
    '</div>';

  var story = [
    { word: "preparation.", img: "img/gym-lane", alt: "Long view down the Idolmaker gym: green turf lane, red racks and college banners along the walls", text: "Parents usually arrive with a target weight and a 40-yard dash time. The plan covers nutrition, training and recovery, with body fat and lean body mass checked along the way." },
    { word: "discipline.", img: "img/cable-row", alt: "Black and white photo of an athlete working a cable machine", text: "A meter on the bar tracks speed. Chains and bands add load where it counts. " + D.method[3].text },
    { word: "execution.", img: "img/belt-seahorse", alt: "Wrestler seated on the top step of a podium wearing a Seahorse Open championship belt", text: "It shows up on Friday nights and tournament Saturdays: titles, rankings and stat lines the gym posts on Instagram." }
  ];
  $("#story").innerHTML =
    '<div class="wrap"><div class="sec-head"><h2 id="story-h">how it works</h2><p>Three words on the wall, three stages of the work.</p></div></div>' +
    '<div class="stack">' + story.map(function (s, i) {
      return '<article class="sc" style="--n:' + i + '"><div class="sc-in"><div class="sc-img">' + IM.img(s.img, { alt: s.alt, sizes: "(min-width: 900px) 50vw, 100vw" }) + '</div>' +
        '<div class="sc-text"><p class="sc-step">Step ' + (i + 1) + ' of 3</p><h3>' + e(s.word) + '</h3><p>' + e(s.text) + '</p></div></div></article>';
    }).join("") + '</div>';

  var faq = [
    ["Who coaches my athlete?", f.coach.name + " created Idolmaker and has nearly 40 years of coaching experience. Facebook lists the gym as Westside Barbell certified."],
    ["What ages do you train?", "The gym's posts show athletes from middle school (class of 2031) through high school, college, the transfer portal and adults."],
    ["Which sports?", "Mostly football and wrestling, plus kickers and long snappers, baseball, soccer, basketball and lacrosse."],
    ["How do you know it's working?", "Key performance indicators like broad jump, 40-yard dash and exit velocity are tested and re-tested, and body fat and lean body mass are checked for athletes who need close monitoring."],
    ["When can we come?", IM.hoursGrouped().map(function (h) { return h.label + " " + h.text; }).join(", ") + "."],
    ["How do we start, and what does it cost?", "Call " + f.phoneDisplay + ". Pricing is shared on request, once the coach knows your athlete's sport, age and goals."]
  ];
  $("#parents").innerHTML =
    '<div class="wrap parents-in"><div class="sec-head"><h2 id="parents-h">for parents</h2><p>The questions parents ask before the first session, answered from what the gym has published.</p></div>' +
    '<dl class="faq">' + faq.map(function (q, i) { return '<div class="rv" style="--i:' + (i % 2) + '"><dt>' + e(q[0]) + '</dt><dd>' + e(q[1]) + '</dd></div>'; }).join("") + '</dl></div>';

  var galAlt = {}; D.gallery.forEach(function (g) { galAlt[g.src] = g.alt; });
  var gal = ["img/gym-floor", "img/mural-lineman", "img/turf-lunge", "img/mural-portrait"];
  galAlt["img/turf-lunge"] = "Lifter in a number 19 shirt doing a barbell lunge down the turf lane";
  $("#gallery").innerHTML =
    '<div class="wrap"><div class="sec-head"><h2 id="gallery-h">the wall, the turf, the racks</h2></div>' +
    '<div class="mosaic">' + gal.map(function (g, i) { return '<figure class="m' + i + '">' + IM.img(g, { alt: galAlt[g], sizes: "(min-width: 900px) 40vw, 100vw" }) + '</figure>'; }).join("") + '</div></div>';

  var rv = D.reviews[0];
  $("#trust").innerHTML =
    '<div class="wrap trust-in"><h2 id="trust-h" class="tag">reviews</h2>' +
    '<p class="rating"><a href="' + f.rating.url + '" target="_blank" rel="noopener">' + e(f.rating.text) + ' on ' + e(f.rating.source) + ' (' + f.rating.count + ' reviews)</a></p>' +
    (rv ? '<blockquote><p>“' + e(rv.quote) + (rv.excerpt ? ' …' : '') + '”</p><footer>' + e(rv.name) + ', ' + e(rv.date) + ', ' + e(rv.source) + ' · <a href="' + rv.url + '" target="_blank" rel="noopener">Full review</a></footer></blockquote>' : '') +
    '</div>';

  $("#visit").innerHTML =
    '<div class="wrap visit-in">' +
      '<figure class="v-photo">' + IM.img("img/exterior", { alt: "White Idolmaker Athletics building with the street number 12281 by the door", sizes: "(min-width: 900px) 40vw, 100vw" }) + '</figure>' +
      '<div class="v-copy"><h2 id="visit-h">find the gym</h2><p class="v-addr">' + e(f.street) + '<br>' + e(f.city) + ', ' + e(f.region) + ' ' + e(f.postal) + '</p>' +
        '<ul class="v-hours">' + IM.hours().map(function (h) { return '<li' + (h.open ? '' : ' class="closed"') + '><span>' + h.day + '</span><span>' + h.text + '</span></li>'; }).join("") + '</ul>' +
        '<p class="v-note">' + e(f.hoursNote) + '</p>' +
        '<div class="ctas"><a class="btn btn-s" href="' + f.mapUrl + '" target="_blank" rel="noopener">' + ic("pin", 18) + '<span>Open in Maps</span></a><a class="btn btn-s" href="' + f.call.href + '">' + ic("phone", 18) + '<span>' + e(f.call.label) + '</span></a></div></div>' +
    '</div>';

  $("#final").innerHTML =
    '<div class="wrap final-in"><h2 id="final-h">make them recognize.</h2><p>That line is on the gym\'s own Facebook page. The work behind it starts with one call.</p><div class="ctas">' + P() + S() + '</div></div>';

  $("#footer").innerHTML =
    '<div class="wrap foot-in"><img class="f-logo" src="../img/logo.png" width="640" height="158" alt="Idolmaker Physique &amp; Performance logo" loading="lazy">' +
    '<address>' + e(f.street) + ', ' + e(f.city) + ', ' + e(f.region) + ' ' + e(f.postal) + '<br><a href="' + f.call.href + '">' + e(f.phoneDisplay) + '</a></address>' +
    '<ul class="soc">' + f.socials.map(function (s) { var n = s.name.toLowerCase(); return '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + ic(n === "instagram" || n === "facebook" ? n : "external", 18) + '<span>' + e(s.name) + '</span></a></li>'; }).join("") + '</ul>' +
    '<p class="credit">© ' + IM.year + ' ' + e(f.name) + ' · <a href="' + f.credit.url + '">' + e(f.credit.label) + '</a></p></div>';

  IM.structuredData();
  IM.reveal(".rv");
  var root = document.documentElement;
  if (!IM.reduced && !IM.lowPower) {
    root.classList.add("enter");
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("entered"); }); });
  }
  var cards = [].slice.call(document.querySelectorAll(".sc"));
  var tick = false;
  function stack() {
    tick = false;
    if (IM.reduced || window.innerWidth < 900) { cards.forEach(function (c) { c.style.removeProperty("--k"); }); return; }
    cards.forEach(function (c, i) {
      var next = cards[i + 1]; if (!next) return;
      var r = next.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.min(1, Math.max(0, 1 - (r.top - 96) / (vh - 96)));
      c.style.setProperty("--k", p.toFixed(3));
    });
  }
  window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(stack); } }, { passive: true });
  window.addEventListener("resize", stack);
  stack();
})();

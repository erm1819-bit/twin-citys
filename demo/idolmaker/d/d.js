(function () {
  var D = IM.data, f = IM.f, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var e = IM.esc, ic = IM.icon;
  if (IM.lowPower) document.documentElement.classList.add("calm");
  var P = function (extra) { return '<a class="btn btn-p' + (extra || "") + '" href="' + f.primary.href + '" aria-label="' + e(f.primary.aria) + '">' + ic("phone", 18) + '<span>' + e(f.primary.label) + '</span></a>'; };
  var S = function (extra) { return '<a class="btn btn-s' + (extra || "") + '" href="' + f.secondary.href + '" target="_blank" rel="noopener">' + ic("nav", 18) + '<span>' + e(f.secondary.label) + '</span></a>'; };
  $$("[data-primary]").forEach(function (a) { a.href = f.primary.href; a.setAttribute("aria-label", f.primary.aria); a.innerHTML = ic("phone", 18) + "<span>" + e(f.primary.label) + "</span>"; });
  var head = function (label, id, h, sub) { return '<div class="head"><p class="label rv" style="--i:0">' + label + '</p><h2 id="' + id + '" class="rv" style="--i:1">' + h + '</h2>' + (sub ? '<p class="sub rv" style="--i:2">' + sub + '</p>' : '') + '</div>'; };

  $("#hero").innerHTML =
    '<div class="hero-photo">' + IM.img("img/rack-lunge", { alt: "Lifter doing a heavy barbell split squat inside a red squat rack, college banners on the wall", sizes: "(min-width: 900px) 55vw, 100vw", eager: true }) + '</div>' +
    '<div class="hero-copy"><div class="hero-in">' +
      '<p class="label">Strength &amp; performance · Southwest Miami</p>' +
      '<h1><span class="sr">' + e(f.name) + ': </span>' + e(f.taglines.purpose) + '</h1>' +
      '<p class="promise">' + e(f.promise) + '</p>' +
      '<div class="ctas">' + P() + '</div>' +
    '</div></div>';

  var proof = D.results.filter(function (r) { return ["r1", "r5", "r7", "r8"].indexOf(r.id) > -1; });
  $("#proof").innerHTML =
    '<div class="wrap">' + head("Proof", "proof-h", e(f.taglines.outperform), "A few of the results the gym has posted this season, with the athlete's school and grad class.") +
      '<ul class="proof-row">' + proof.map(function (r, i) {
        return '<li class="pcard rv" style="--i:' + i + '"><p class="p-sport">' + e(r.sport) + '</p><p class="p-stat">' + e(r.headline) + '</p><p class="p-who">' + e(r.athlete) + '</p><p class="p-meta">C/O ' + r.classOf + ' · ' + e(r.school) + '</p></li>';
      }).join("") + '</ul>' +
    '</div>';

  var groups = IM.programsByCategory(), n = 0;
  $("#offer").innerHTML =
    '<div class="wrap">' + head("Programs", "offer-h", "Every segment of your physique and performance", "Pricing on request. Every program starts with an evaluation.") +
      groups.map(function (g) {
        return '<div class="pgroup"><div class="pg-head rv"><h3>' + e(g.cat.name) + '</h3><p>' + e(g.cat.line) + '</p></div>' +
          '<ul class="pgrid">' + g.items.map(function (p) {
            n++;
            var media = p.imageUrl ? IM.img(p.imageUrl, { alt: p.alt, sizes: "(min-width: 1000px) 360px, (min-width: 640px) 45vw, 100vw" }) : '<span class="pnum" aria-hidden="true">' + (n < 10 ? "0" : "") + n + '</span>';
            return '<li class="prog rv' + (p.imageUrl ? '' : ' prog-txt') + '"><div class="prog-media">' + media + '</div><div class="prog-body"><h4>' + e(p.name) + '</h4><p>' + e(p.description) + '</p><p class="price">' + e(IM.price(p)) + '</p></div></li>';
          }).join("") + '</ul></div>';
      }).join("") +
      '<div class="ctas center">' + P() + '</div>' +
    '</div>';

  var story = [
    { img: "img/gym-floor", alt: "Idolmaker training floor with a turf sprint lane between rows of red and black strength machines", cap: "Preparation.", sub: "Parents bring a target weight and a 40-yard dash time. Body fat and lean body mass show the progress." },
    { img: "img/gym-lane", alt: "Long view down the Idolmaker gym: green turf lane, red racks and college banners along the walls", cap: "Discipline.", sub: "Every set, every repetition, and every adjustment has a reason behind it." },
    { img: "img/belt-seahorse", alt: "Wrestler seated on the top step of a podium wearing a Seahorse Open championship belt", cap: "Execution.", sub: "Titles, rankings and stat lines, posted by the gym on Instagram." }
  ];
  $("#story").innerHTML =
    '<div class="wrap">' + head("The story", "story-h", e(f.taglines.motto)) +
      '<div class="steps">' + story.map(function (s, i) {
        return '<figure class="step rv" style="--i:' + i + '"><div class="step-img">' + IM.img(s.img, { alt: s.alt, sizes: "(min-width: 900px) 380px, 100vw" }) + '</div><figcaption><span class="step-n">0' + (i + 1) + '</span><strong>' + e(s.cap) + '</strong><span>' + e(s.sub) + '</span></figcaption></figure>';
      }).join("") + '</div>' +
    '</div>';

  var gal = [
    { src: "img/turf-lunge", alt: "Lifter in a number 19 shirt doing a barbell lunge down the turf lane" },
    { src: "img/cable-row", alt: "Black and white photo of an athlete working a cable machine" },
    { src: "img/mural-portrait", alt: "Athlete in navy standing on turf in front of the red idolmaker mural" },
    { src: "img/wrestle-tussle", alt: "Referee raising the arm of a wrestler in a purple TN singlet after a match" }
  ];
  $("#gallery").innerHTML = '<div class="wrap"><h2 class="sr">Inside the gym</h2><div class="gal">' + gal.map(function (g, i) { return '<figure class="gi rv" style="--i:' + i + '">' + IM.img(g.src, { alt: g.alt, sizes: "(min-width: 900px) 290px, 50vw" }) + '</figure>'; }).join("") + '</div></div>';

  var r0 = D.reviews[0];
  $("#trust").innerHTML =
    '<div class="wrap trust-grid"><div class="t-img rv">' + IM.img("img/platform", { alt: "Loaded barbell resting on the Idolmaker lifting platform, the gym name stenciled on the wood", sizes: "(min-width: 900px) 520px, 100vw" }) + '</div>' +
    '<div class="trust-in">' +
      '<p class="label rv" style="--i:0">Reviews</p><h2 id="reviews-h" class="sr">Reviews</h2>' +
      (r0 ? '<figure class="quote rv" style="--i:1"><blockquote>“' + e(r0.quote) + (r0.excerpt ? ' …' : '') + '”</blockquote><figcaption>' + e(r0.name) + ' · ' + e(r0.source) + ' · ' + e(r0.date) + '</figcaption></figure>' : '') +
      '<p class="rating rv" style="--i:2"><strong>' + e(f.rating.text) + '</strong> on ' + e(f.rating.source) + ' from ' + f.rating.count + ' reviews</p>' +
      '<ul class="r-links rv" style="--i:3">' +
        (r0 ? '<li><a href="' + r0.url + '" target="_blank" rel="noopener">Read it on ' + e(r0.source) + ' ' + ic("external", 16) + '</a></li>' : '') +
        '<li><a href="' + f.rating.url + '" target="_blank" rel="noopener">Facebook reviews ' + ic("external", 16) + '</a></li>' +
        '<li><a href="' + f.googleReviewsUrl + '" target="_blank" rel="noopener">Google reviews ' + ic("external", 16) + '</a></li>' +
      '</ul>' +
    '</div></div>';

  $("#visit").innerHTML =
    '<div class="wrap visit-in">' +
      '<div class="v-left">' + head("Visit", "visit-h", "Make your next stop " + e(f.name)) +
        '<p class="v-lead">Monday, Tuesday, Thursday and Friday evenings, plus Saturday mornings, in southwest Miami.</p>' +
        '<ul class="v-hours">' + IM.hoursGrouped().map(function (h) { return '<li><span>' + e(h.label) + '</span><span>' + e(h.text) + '</span></li>'; }).join("") + '</ul>' +
        '<p class="v-addr">' + e(f.street) + ', ' + e(f.city) + ', ' + e(f.region) + ' ' + e(f.postal) + '<br><a href="' + f.call.href + '">' + e(f.phoneDisplay) + '</a></p>' +
        '<div class="ctas">' + P() + S() + '</div>' +
      '</div>' +
      '<div class="v-img">' + IM.img("img/exterior", { alt: "White Idolmaker Athletics building with the street number 12281 by the door", sizes: "(min-width: 900px) 460px, 100vw" }) + '</div>' +
    '</div>';

  $("#final").innerHTML = '<div class="wrap final-in"><p class="label">' + e(f.taglines.build) + '</p><h2 id="final-h">Your athlete\'s first rep starts with a call.</h2><div class="ctas center">' + P(" btn-inv") + S(" btn-line") + '</div></div>';

  $("#footer").innerHTML =
    '<div class="wrap foot-in">' +
      '<img class="f-logo" src="../img/logo.svg" width="656" height="163" alt="Idolmaker Physique &amp; Performance logo" loading="lazy">' +
      '<address>' + e(f.street) + ', ' + e(f.city) + ', ' + e(f.region) + ' ' + e(f.postal) + '<br><a href="' + f.call.href + '">' + e(f.phoneDisplay) + '</a></address>' +
      '<ul class="f-links"><li><a href="#proof">Results</a></li><li><a href="#offer">Programs</a></li><li><a href="#story">Story</a></li><li><a href="#visit">Visit</a></li>' +
        f.socials.map(function (s) { return '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + e(s.name) + '</a></li>'; }).join("") + '</ul>' +
      '<p class="credit">© ' + IM.year + ' ' + e(f.name) + ' · <a href="' + f.credit.url + '">' + e(f.credit.label) + '</a></p>' +
    '</div>';

  IM.structuredData();
  IM.reveal(".rv");
})();

// Shared by the unlisted engine previews: smooth wheel scrolling (Lenis) tied to GSAP, and a small "stand-in art" note.
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.LAB = { reduce: reduce };
  if (!reduce && window.Lenis && window.gsap && window.ScrollTrigger) {
    var lenis = new Lenis({ lerp: 0.11 });           // touch screens keep their own native scrolling
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    window.LAB.lenis = lenis;
  }
  if (location.search.indexOf('clean') < 0) {
    var n = document.createElement('p'); n.textContent = document.currentScript.getAttribute('data-note') || 'Engine preview · stand-in art · not public';
    n.style.cssText = 'position:fixed;z-index:60;left:max(12px,env(safe-area-inset-left,0px));top:calc(62px + env(safe-area-inset-top,0px));max-width:calc(100% - 24px);margin:0;padding:6px 10px;border-radius:8px;background:rgba(0,0,0,.72);color:#fff;font:500 11px/1.2 system-ui,sans-serif;letter-spacing:.04em;pointer-events:none';
    document.body.appendChild(n);
  }
})();

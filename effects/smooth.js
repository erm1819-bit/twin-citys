// Smooth wheel scrolling (Lenis) tied to GSAP ScrollTrigger. Touch screens keep their own native scrolling.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.Lenis || !window.gsap || !window.ScrollTrigger) return;
  var lenis = new Lenis({ lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
  gsap.ticker.lagSmoothing(0);
})();

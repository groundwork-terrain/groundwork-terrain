// Boucles de l'accueil (lot M6) : chargées seulement quand elles approchent de l'écran, lues tant qu'elles sont visibles.
// Sans JavaScript, ou si le visiteur préfère moins d'animations, l'affiche reste et les commandes du lecteur s'affichent.
(function () {
  var boucles = document.querySelectorAll('video.boucle[data-src]');
  if (!boucles.length) return;
  var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function charger(v) { if (!v.src) { v.src = v.getAttribute('data-src'); } }
  if (calme || !('IntersectionObserver' in window)) {
    boucles.forEach(function (v) { v.controls = true; v.preload = 'none'; v.addEventListener('play', function () { charger(v); }, { once: true }); charger(v); });
    return;
  }
  var obs = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { charger(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }, { threshold: 0.35 });
  boucles.forEach(function (v) { obs.observe(v); });
})();

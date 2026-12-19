// Bouton de thème du site (clair / sombre). Le thème est posé avant l'affichage par le petit script de l'en-tête de
// chaque page ; ce choix est gardé dans le navigateur (clé gw-theme), jamais envoyé. Sans choix enregistré, le site est sombre.
(function () {
  var racine = document.documentElement;
  var boutons = document.querySelectorAll('.bouton-theme');
  function maj() {
    var sombre = racine.getAttribute('data-theme') === 'sombre';
    boutons.forEach(function (b) { b.setAttribute('aria-pressed', sombre ? 'true' : 'false'); });
  }
  boutons.forEach(function (b) {
    b.addEventListener('click', function () {
      var t = racine.getAttribute('data-theme') === 'sombre' ? 'clair' : 'sombre';
      racine.setAttribute('data-theme', t);
      try { localStorage.setItem('gw-theme', t); } catch (e) {}
      maj();
    });
  });
  maj();
})();

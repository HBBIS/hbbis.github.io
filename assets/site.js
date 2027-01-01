(function () {
  var haut = document.getElementById('haut'), nav = document.getElementById('nav'), menu = document.querySelector('.menu');
  function ombre() { haut.classList.toggle('bouge', window.scrollY > 10); }
  addEventListener('scroll', ombre, { passive: true }); ombre();
  function ouvrir(oui) { nav.classList.toggle('ouvert', oui); menu.setAttribute('aria-expanded', oui); menu.textContent = oui ? 'Fermer' : 'Menu'; }
  menu.addEventListener('click', function () { ouvrir(!nav.classList.contains('ouvert')); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') ouvrir(false); });

  document.querySelectorAll('[data-calc]').forEach(function (f) {
    function calcul() {
      var n = Number(f.elements.tarif.value) * Number(f.elements.jours.value);
      if (f.dataset.calc === 'net') n = n * (1 - 0.256);
      f.querySelector('output').textContent = n > 0 ? Math.round(n).toLocaleString('fr-FR') + ' €' : 'Vérifiez les chiffres';
    }
    f.addEventListener('input', calcul);
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    calcul();
  });

  document.querySelectorAll('.sommaire').forEach(function (som) {
    var titres = som.parentNode.querySelectorAll('.texte > h2'), liste = som.querySelector('ol'), liens = [];
    titres.forEach(function (t, i) {
      if (!t.id) t.id = 'partie-' + (i + 1);
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#' + t.id; a.textContent = t.textContent.replace(/^\d+\.\s*/, '');
      li.appendChild(a); liste.appendChild(li); liens.push(a);
    });
    function suivre() {
      var ici = -1;
      titres.forEach(function (t, i) { if (t.getBoundingClientRect().top < 160) ici = i; });
      liens.forEach(function (a, i) { a.classList.toggle('ici', i === ici); });
    }
    addEventListener('scroll', suivre, { passive: true }); suivre();
  });

  // apparition des blocs quand on descend
  var blocs = document.querySelectorAll('.section > h2, .deux > *, .trois > *, .bandeau, .paris, .duo > *, .mots > *, details, .suite > *');
  var barres = document.querySelectorAll('.barres');
  if ('IntersectionObserver' in window) {
    var oeil = new IntersectionObserver(function (vus) {
      vus.forEach(function (v) { if (v.isIntersecting) { v.target.classList.add('vu'); oeil.unobserve(v.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    blocs.forEach(function (b) {
      var rang = Array.prototype.indexOf.call(b.parentNode.children, b);
      b.style.setProperty('--d', (rang % 3) * 0.09 + 's');
      b.classList.add('arrive'); oeil.observe(b);
    });
    barres.forEach(function (b) { oeil.observe(b); });
  } else { barres.forEach(function (b) { b.classList.add('vu'); }); }

  document.querySelectorAll('[data-copier]').forEach(function (b) {
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(b.dataset.copier).then(function () { b.textContent = 'Lien copié'; }, function () { b.textContent = b.dataset.copier; });
    });
  });
})();

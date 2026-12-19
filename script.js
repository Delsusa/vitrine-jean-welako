// Jean WELAKO · deux comportements seulement : menu mobile et formulaire non branché
(function () {
  var en = document.documentElement.lang === 'en';

  // 1. Menu mobile (bouton rond visible sous 768 px)
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? (en ? 'Close menu' : 'Fermer le menu') : (en ? 'Open menu' : 'Ouvrir le menu'));
    };
    toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  // 2. Formulaire : vérifie les champs, ignore le honeypot, et tant que data-pending est présent
  //    (voir le commentaire dans index.html) affiche un message au lieu d'envoyer.
  var form = document.querySelector('.form');
  if (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      var firstInvalid = null;
      form.querySelectorAll('[required]').forEach(function (f) {
        var ok = f.checkValidity();
        f.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !firstInvalid) firstInvalid = f;
      });
      if (firstInvalid) {
        e.preventDefault();
        status.textContent = en
          ? 'Please fill in your name, a valid e-mail, the type of request and your message.'
          : 'Merci de renseigner votre nom, un e-mail valide, le type de besoin et votre message.';
        firstInvalid.focus();
        return;
      }
      if (form.elements.site_web.value) { e.preventDefault(); return; } // honeypot rempli : envoi ignoré
      if (!form.hasAttribute('data-pending')) return;
      e.preventDefault();
      status.textContent = en
        ? 'Thank you. This form is not connected yet: to reach me now, please write to g.welako@gmail.com.'
        : 'Merci. Ce formulaire n\u2019est pas encore relié à une messagerie : pour me joindre dès maintenant, écrivez à g.welako@gmail.com.';
    });
    form.addEventListener('input', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true' && e.target.checkValidity()) e.target.setAttribute('aria-invalid', 'false');
    });
  }
})();

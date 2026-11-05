/* Alice landing — interacciones y capa de vida. Sin dependencias.
   Todo lo decorativo vive dentro de contenedores aria-hidden y se construye
   desde aquí: si el script falla, la página se lee igual y nada queda oculto.
   Regla de la capa de vida: solo transform y opacity; el titileo de las
   estrellas es CSS puro, así el hilo principal solo mueve tres capas. */
(function () {
  'use strict';

  var reduceQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var narrowQ = window.matchMedia('(max-width: 880px)');
  var fineQ = window.matchMedia('(hover: hover) and (pointer: fine)');
  var root = document.documentElement;

  function prefersReduced() { return reduceQ.matches; }
  function isNarrow() { return narrowQ.matches; }
  function rand(min, max) { return min + Math.random() * (max - min); }

  /* ============ Nav: fondo al hacer scroll ============ */
  var nav = document.getElementById('nav');
  var stuck = false;
  var onScrollNav = function () {
    var next = window.scrollY > 24;
    if (next === stuck) return;
    stuck = next;
    nav.classList.toggle('is-stuck', next);
  };
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  /* ============ Menú móvil ============
     El estado vive en `.is-open` y aria-expanded: el atributo `hidden`
     tiene más peso que cualquier clase y dejaba el menú imposible de abrir. */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    var setMenu = function (open) {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    toggle.addEventListener('click', function () {
      setMenu(!menu.classList.contains('is-open'));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* ============ Estado de Alice en el hero ============ */
  var dot = document.querySelector('[data-dot]');
  var statusText = document.querySelector('[data-status-text]');
  if (dot && statusText) {
    var states = [
      { key: 'idle', label: 'en reposo' },
      { key: 'think', label: 'pensando' },
      { key: 'talk', label: 'respondiendo' }
    ];
    var stateIndex = 0;
    setInterval(function () {
      // Con movimiento reducido o la pestaña de fondo no se cicla nada.
      if (prefersReduced() || document.hidden) return;
      stateIndex = (stateIndex + 1) % states.length;
      dot.setAttribute('data-state', states[stateIndex].key);
      statusText.textContent = states[stateIndex].label;
    }, 3800);
  }

  /* ============ Reveal on scroll ============
     La clase .reveal la pone JS: sin JS, o si algo falla, el contenido
     nunca queda invisible. */
  var targets = document.querySelectorAll(
    '.card, .state, .steps li, .priv__item, .plan, .expr-grid figure, .limits li, ' +
    '.ticks li, .faq__list details, ' +
    '.section .eyebrow, .section__title, .section__lede, .cta-final__head > *, .cta-final__foot > *'
  );
  if ('IntersectionObserver' in window && !prefersReduced()) {
    var seen = 0;
    targets.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      seen += entries.length;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.slice.call(el.parentElement.children);
        var idx = siblings.indexOf(el);
        el.style.setProperty('--d', Math.min(idx * 55, 280) + 'ms');
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { io.observe(el); });

    /* Red de seguridad: solo si el observer no disparó nunca (navegador raro,
       captura, error previo). Antes forzaba TODO a los 3 s y se comía el
       reveal de lo que estaba más abajo. */
    setTimeout(function () {
      if (seen > 0) return;
      targets.forEach(function (el) {
        var op = parseFloat(getComputedStyle(el).opacity);
        if (op < 0.9) { el.style.setProperty('--d', '0ms'); el.classList.add('is-in'); }
      });
    }, 2500);
  }

  /* ============ Google Form ============ */
  var FORM_URL = 'https://forms.gle/yybP9qGFWTq8ATK27'; // Google Form de la beta
  document.querySelectorAll('[data-form]').forEach(function (a) {
    if (FORM_URL) {
      a.href = FORM_URL;
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        a.textContent = 'Formulario próximamente';
      });
    }
  });

  /* ==========================================================
     CAPA DE VIDA — cielo nocturno habitado
     Se construye, se pausa y se destruye: si el visitante cambia
     «reducir movimiento» a mitad de sesión, se apaga sin recargar.
     ========================================================== */
  var life = (function () {
    var hero = document.querySelector('.hero');
    var heroStars = document.querySelector('[data-stars]');
    var motesLayer = document.querySelector('[data-motes]');
    var driftLayer = document.querySelector('[data-drift]');
    var shootLayer = document.querySelector('[data-shoot]');
    var footStars = document.querySelector('[data-foot-stars]');
    var footMotes = document.querySelector('[data-foot-motes]');
    var footDrift = document.querySelector('[data-foot-drift]');
    var heroCopy = document.querySelector('.hero__copy');
    var heroArt = document.querySelector('.hero__art');

    var built = false;
    var layers = [];        // capas de estrellas con su profundidad
    var created = [];       // nodos inyectados (para poder retirarlos)
    var raf = 0;
    var shootTimer = 0;
    var observers = [];
    var px = 0, py = 0, sx = 0, sy = 0;
    var tracking = false;
    var pointerFine = false;

    function make(tag, cls) {
      var el = document.createElement(tag);
      if (cls) el.className = cls;
      created.push(el);
      return el;
    }

    /* --- Estrellas en tres profundidades ---
       Cerca = más grande, más brillante y se mueve más con el puntero.
       Así el cielo tiene volumen sin que nada se mueva rápido. */
    function buildStars(host, tiers) {
      tiers.forEach(function (tier) {
        var field = make('div', 'starfield');
        field.style.willChange = 'transform';
        var n = tier.count;
        for (var i = 0; i < n; i++) {
          var star = document.createElement('i');
          var size = rand(tier.size[0], tier.size[1]).toFixed(1);
          var left = rand(0, 100);
          // Sesgo hacia la franja alta: abajo el aire en calma se lee mejor.
          var top = Math.pow(Math.random(), 2) * tier.band;
          var cls = 'star';
          if (Math.random() < tier.gold) cls += ' star--gold';
          // Del lado del copy se atenúan: legibilidad primero.
          if (left < 46) cls += ' star--quiet';
          if (tier.glow) cls += ' star--glow';
          star.className = cls;
          star.style.cssText =
            'left:' + left.toFixed(2) + '%;top:' + top.toFixed(2) + '%;' +
            'width:' + size + 'px;height:' + size + 'px;' +
            '--o:' + rand(tier.opacity[0], tier.opacity[1]).toFixed(2) + ';' +
            // Ritmos distintos por estrella: nunca titilan a coro.
            '--tw:' + rand(tier.tw[0], tier.tw[1]).toFixed(2) + 's;' +
            '--td:-' + rand(0, 9).toFixed(2) + 's';
          field.appendChild(star);
        }
        host.appendChild(field);
        layers.push({ el: field, depth: tier.depth });
      });
    }

    /* --- Motas: polvo dorado que sube muy despacio --- */
    function buildMotes(host, count, opts) {
      if (!host) return;
      for (var i = 0; i < count; i++) {
        var m = document.createElement('i');
        m.className = 'mote';
        var size = rand(opts.size[0], opts.size[1]).toFixed(1);
        m.style.cssText =
          'left:' + rand(opts.x[0], opts.x[1]).toFixed(2) + '%;' +
          'bottom:' + rand(-8, 20).toFixed(1) + '%;' +
          'width:' + size + 'px;height:' + size + 'px;' +
          '--dur:' + rand(opts.dur[0], opts.dur[1]).toFixed(1) + 's;' +
          '--delay:-' + rand(0, opts.dur[1]).toFixed(1) + 's;' +
          '--dx:' + rand(-22, 22).toFixed(0) + 'px;' +
          '--peak:' + rand(0.28, 0.62).toFixed(2);
        host.appendChild(m);
      }
    }

    /* --- Mariposa: una sola, lenta, en la mitad del arte --- */
    function butterfly(cls) {
      var d = make('div', 'drifter');
      d.innerHTML =
        '<svg viewBox="0 0 24 24">' +
        '<path class="wing" d="M12 12c-1.2-4.4-4-6.6-6.6-6C2.9 6.6 2.9 11 6.6 11.6c-2.9.6-3.2 4.3-.7 5 1.7.5 4-.9 6.1-4.6Z"/>' +
        '<path class="wing" d="M12 12c1.2-4.4 4-6.6 6.6-6 2.5.6 2.5 5-1.2 5.6 2.9.6 3.2 4.3.7 5-1.7.5-4-.9-6.1-4.6Z"/>' +
        '<path d="M12 9.5v6" opacity=".7"/>' +
        '</svg>';
      d.style.cssText = cls;
      return d;
    }

    /* --- Destello esporádico: cada 6-10 s, nunca constante --- */
    function scheduleShoot() {
      clearTimeout(shootTimer);
      shootTimer = setTimeout(function () {
        if (!shootLayer || document.hidden || root.classList.contains('hero-away')) {
          scheduleShoot();
          return;
        }
        var beam = document.createElement('i');
        beam.style.cssText =
          'left:' + rand(28, 72).toFixed(1) + '%;top:' + rand(6, 46).toFixed(1) + '%;' +
          '--dx:' + rand(140, 240).toFixed(0) + 'px;' +
          '--dy:' + rand(80, 130).toFixed(0) + 'px;' +
          '--ang:' + rand(-34, -22).toFixed(0) + 'deg';
        shootLayer.appendChild(beam);
        requestAnimationFrame(function () { beam.classList.add('is-falling'); });
        setTimeout(function () {
          if (beam.parentNode) beam.parentNode.removeChild(beam);
        }, 1600);
        scheduleShoot();
      }, rand(6000, 10000));
    }

    /* --- Parallax con inercia: 2-4 px, apenas perceptible --- */
    function frame() {
      raf = 0;
      var busy = false;
      var dx = px - sx;
      var dy = py - sy;
      if (Math.abs(dx) > 0.0004 || Math.abs(dy) > 0.0004) {
        sx += dx * 0.09;
        sy += dy * 0.09;
        busy = true;
      } else if (sx !== px || sy !== py) {
        sx = px; sy = py;
        busy = true;
      }
      if (!busy) return;

      for (var i = 0; i < layers.length; i++) {
        var L = layers[i];
        L.el.style.transform =
          'translate3d(' + (sx * L.depth).toFixed(2) + 'px,' +
          (sy * L.depth * 0.7).toFixed(2) + 'px,0)';
      }
      // La copia y el arte se separan un poco: da profundidad sin mover nada de sitio.
      if (heroCopy) heroCopy.style.transform = 'translate3d(' + (sx * -2.2).toFixed(2) + 'px,' + (sy * -1.6).toFixed(2) + 'px,0)';
      if (heroArt) heroArt.style.transform = 'translate3d(' + (sx * 3.4).toFixed(2) + 'px,' + (sy * 2.2).toFixed(2) + 'px,0)';

      raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }

    function onPointerMove(e) {
      if (!hero) return;
      var r = hero.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - 0.5) * 2;
      py = ((e.clientY - r.top) / r.height - 0.5) * 2;
      kick();
    }
    function onPointerEnter() {
      tracking = true;
      if (hero) hero.classList.add('is-tracking');
    }
    function onPointerLeave() {
      tracking = false;
      px = 0; py = 0;
      if (hero) hero.classList.remove('is-tracking');
      kick();
    }

    /* --- Scroll: el hero se apaga al alejarse y cada cielo se pausa --- */
    var fadeQueued = false;
    function onScroll() {
      if (fadeQueued) return;
      fadeQueued = true;
      requestAnimationFrame(function () {
        fadeQueued = false;
        if (!hero) return;
        var r = hero.getBoundingClientRect();
        var fade = Math.min(Math.max(-r.top / (r.height * 0.75), 0), 1);
        hero.style.setProperty('--fade', fade.toFixed(3));
      });
    }

    function build() {
      if (built) return;
      built = true;
      var narrow = isNarrow();

      if (heroStars) {
        buildStars(heroStars, narrow ? [
          { count: 14, size: [0.7, 1.1], opacity: [0.16, 0.34], band: 82, gold: 0.10, depth: 0.6, tw: [5, 11], glow: false },
          { count: 12, size: [1.2, 1.9], opacity: [0.28, 0.55], band: 78, gold: 0.22, depth: 1.4, tw: [4, 9], glow: false },
          { count: 6,  size: [2.0, 2.8], opacity: [0.42, 0.72], band: 72, gold: 0.34, depth: 2.4, tw: [3.5, 7], glow: true }
        ] : [
          { count: 30, size: [0.7, 1.1], opacity: [0.16, 0.34], band: 84, gold: 0.10, depth: 0.6, tw: [5, 13], glow: false },
          { count: 30, size: [1.2, 1.9], opacity: [0.28, 0.55], band: 80, gold: 0.22, depth: 1.4, tw: [4, 10], glow: false },
          { count: 16, size: [2.0, 3.0], opacity: [0.42, 0.78], band: 74, gold: 0.34, depth: 2.4, tw: [3.5, 8], glow: true }
        ]);
      }

      // Las motas viven en la mitad del arte: sobre el copy competirían.
      buildMotes(motesLayer, narrow ? 5 : 12, { size: [2, 3.6], x: [52, 96], dur: [18, 34] });

      if (footStars) {
        buildStars(footStars, [
          { count: narrow ? 10 : 22, size: [0.8, 1.6], opacity: [0.16, 0.38], band: 100, gold: 0.16, depth: 0, tw: [5, 12], glow: false }
        ]);
        // La capa del footer no participa del parallax del hero.
        layers = layers.filter(function (L) { return L.el.parentNode !== footStars; });
      }
      buildMotes(footMotes, narrow ? 4 : 8, { size: [1.8, 3], x: [10, 92], dur: [20, 36] });

      if (driftLayer) driftLayer.appendChild(butterfly('left:62%;top:38%;width:22px;height:22px;--dur:28s'));
      if (footDrift) footDrift.appendChild(butterfly('left:80%;top:34%;width:15px;height:15px;--dur:34s;--delay:-6s'));

      pointerFine = fineQ.matches && !!heroCopy && !!heroArt;
      if (pointerFine && hero) {
        hero.addEventListener('mouseenter', onPointerEnter);
        hero.addEventListener('mousemove', onPointerMove, { passive: true });
        hero.addEventListener('mouseleave', onPointerLeave);
      }

      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      scheduleShoot();

      /* Pausa por visibilidad: el cielo que no se ve no se anima. */
      if ('IntersectionObserver' in window) {
        var watch = function (el, cls) {
          if (!el) return;
          var o = new IntersectionObserver(function (entries) {
            root.classList.toggle(cls, !entries[0].isIntersecting);
          }, { threshold: 0 });
          o.observe(el);
          observers.push(o);
        };
        watch(hero, 'hero-away');
        watch(document.querySelector('.foot'), 'foot-away');
      }
    }

    function destroy() {
      if (!built) return;
      built = false;
      clearTimeout(shootTimer);
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      observers.forEach(function (o) { o.disconnect(); });
      observers = [];
      window.removeEventListener('scroll', onScroll);
      if (hero) {
        hero.removeEventListener('mouseenter', onPointerEnter);
        hero.removeEventListener('mousemove', onPointerMove);
        hero.removeEventListener('mouseleave', onPointerLeave);
        hero.classList.remove('is-tracking');
        hero.style.removeProperty('--fade');
        if (heroCopy) heroCopy.style.transform = '';
        if (heroArt) heroArt.style.transform = '';
      }
      created.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
      created = [];
      layers = [];
      sx = px = 0; sy = py = 0;
      root.classList.remove('hero-away', 'foot-away');
    }

    return {
      start: function () { if (!prefersReduced()) build(); },
      stop: destroy
    };
  })();

  /* La preferencia se puede cambiar en vivo: se apaga y se enciende sin recargar. */
  if (reduceQ.addEventListener) {
    reduceQ.addEventListener('change', function (e) {
      if (e.matches) life.stop(); else life.start();
    });
  }
  document.addEventListener('visibilitychange', function () {
    root.classList.toggle('page-hidden', document.hidden);
  });
  life.start();
})();

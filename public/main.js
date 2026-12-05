/* Alice landing — interacciones mínimas sin dependencias.
   Todo el contenido existe en HTML sin JS. */
(function () {
  'use strict';

  var FORM_URL = 'https://forms.gle/yybP9qGFWTq8ATK27';
  var reduceQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var root = document.documentElement;

  /* 1. Enlace al Google Form (fallback honesto si está vacío) */
  document.querySelectorAll('[data-form]').forEach(function (link) {
    if (FORM_URL) {
      link.href = FORM_URL;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        link.textContent = 'Formulario próximamente';
      });
    }
  });

  /* 2. Menú móvil accesible por teclado */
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
      if (e.target && e.target.tagName === 'A') setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* 3. Nav adaptativo: transparente en el top o sobre cualquier sección con imagen;
        papel día o tinta noche en el resto de las secciones */
  var nav = document.getElementById('nav');
  var themedSections = Array.prototype.slice.call(document.querySelectorAll('[data-nav-theme]'));
  var ticking = false;

  function updateScroll() {
    ticking = false;
    if (!nav) return;
    var y = window.scrollY;
    var theme = 'transparent';

    if (y > 16) {
      theme = 'night';
      for (var i = 0; i < themedSections.length; i++) {
        var rect = themedSections[i].getBoundingClientRect();
        if (rect.top <= 36 && rect.bottom > 36) {
          theme = themedSections[i].getAttribute('data-nav-theme') || 'night';
          break;
        }
      }
    }

    var state = theme === 'transparent' ? 'is-hero' : (theme === 'day' ? 'is-day' : 'is-night');
    if (!nav.classList.contains(state)) {
      nav.classList.remove('is-hero', 'is-day', 'is-night');
      nav.classList.add(state);
    }
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateScroll);
  }

  updateScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  /* 4. Marquesina infinita de "Lo que hace" (sin flechas): se clona el grupo
     para que el bucle no tenga costura y la velocidad se ajusta al ancho real */
  var marquee = document.querySelector('[data-marquee]');
  if (marquee) {
    var mTrack = marquee.querySelector('[data-marquee-track]');
    var mGroup = marquee.querySelector('[data-marquee-group]');

    if (mTrack && mGroup) {
      var mClone = mGroup.cloneNode(true);
      mClone.setAttribute('aria-hidden', 'true');
      mClone.removeAttribute('data-marquee-group');
      Array.prototype.forEach.call(mClone.querySelectorAll('[tabindex]'), function (el) {
        el.removeAttribute('tabindex');
      });
      mTrack.appendChild(mClone);
      mTrack.classList.add('is-marquee');

      var setMarqueeSpeed = function () {
        var w = mGroup.getBoundingClientRect().width;
        if (!w) return;
        /* 42 px por segundo: se lee sin sentirse detenido */
        mTrack.style.setProperty('--marquee-dur', (w / 42).toFixed(1) + 's');
      };
      setMarqueeSpeed();
      window.addEventListener('resize', setMarqueeSpeed, { passive: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(setMarqueeSpeed);
      }

      /* Fuera de vista no se anima: es una tira en movimiento permanente */
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          mTrack.classList.toggle('is-paused', !entries[0].isIntersecting);
        }, { rootMargin: '120px' }).observe(marquee);
      }
    }
  }

  /* 5. Pausar deriva de nubes cuando el hero sale de vista o la pestaña se oculta */
  var hero = document.querySelector('.hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      root.classList.toggle('hero-away', !entries[0].isIntersecting);
    }, { threshold: 0 }).observe(hero);
  }
  document.addEventListener('visibilitychange', function () {
    root.classList.toggle('page-hidden', document.hidden);
  });

  /* 6. Entrada sutil (opacity + translateY 12px, escalonado de 60 ms) */
  var revealNodes = document.querySelectorAll('[data-reveal]');
  if (revealNodes.length && 'IntersectionObserver' in window && !reduceQ.matches) {
    var revealed = 0;
    revealNodes.forEach(function (el) { el.classList.add('js-reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        revealed += 1;
        var el = entry.target;
        var siblings = Array.prototype.slice.call(el.parentElement.children).filter(function (c) {
          return c.hasAttribute('data-reveal');
        });
        var idx = Math.max(siblings.indexOf(el), 0);
        el.style.setProperty('--delay', Math.min(idx * 60, 240) + 'ms');
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -16px 0px' });
    revealNodes.forEach(function (el) { io.observe(el); });

    setTimeout(function () {
      if (revealed > 0) return;
      revealNodes.forEach(function (el) {
        el.style.setProperty('--delay', '0ms');
        el.classList.add('is-in');
      });
    }, 2200);
  }
})();

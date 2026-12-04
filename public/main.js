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

  /* 3. Nav adaptativo (hero -> papel día en #como-es -> tinta noche desde #capacidades) y cross-fade */
  var nav = document.getElementById('nav');
  var hero = document.querySelector('.hero');
  var dusk = document.querySelector('[data-dusk]');
  var firstNight = document.getElementById('capacidades');
  var ticking = false;

  function updateScroll() {
    ticking = false;
    var y = window.scrollY;

    if (nav && hero) {
      var heroEnd = hero.offsetHeight - 88;
      var nightStart = firstNight ? firstNight.offsetTop - 72 : Infinity;
      var state = y < heroEnd ? 'is-hero' : (y >= nightStart ? 'is-night' : 'is-day');
      if (!nav.classList.contains(state)) {
        nav.classList.remove('is-hero', 'is-day', 'is-night');
        nav.classList.add(state);
      }
    }

    if (dusk && !reduceQ.matches) {
      var r = dusk.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      var progress = (vh - r.top) / (vh + r.height);
      var clamped = Math.min(Math.max((progress - 0.15) / 0.7, 0), 1);
      dusk.style.setProperty('--night-mix', clamped.toFixed(3));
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

  /* 4. Carrusel nativo de "Lo que hace" (scroll-snap, teclado, sin autoplay, sin blur al moverse) */
  var carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    var track = carousel.querySelector('[data-carousel-track]');
    var cards = Array.prototype.slice.call(carousel.querySelectorAll('[data-carousel-card]'));
    var dots = Array.prototype.slice.call(carousel.querySelectorAll('[data-carousel-dots] button'));
    var prevBtn = carousel.querySelector('[data-carousel-prev]');
    var nextBtn = carousel.querySelector('[data-carousel-next]');
    var activeIndex = Math.max(cards.findIndex(function (c) { return c.hasAttribute('data-initial'); }), 0);
    var scrollEndTimer = 0;

    function setActive(idx) {
      activeIndex = idx;
      cards.forEach(function (card, i) {
        card.classList.toggle('is-active', i === idx);
      });
      dots.forEach(function (dot, i) {
        dot.setAttribute('aria-current', i === idx ? 'true' : 'false');
      });
    }

    function scrollToCard(idx, instant) {
      var target = (idx + cards.length) % cards.length;
      setActive(target);
      var card = cards[target];
      if (!card || !track) return;
      var behavior = (instant || reduceQ.matches) ? 'auto' : 'smooth';
      var left = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
      track.scrollTo({ left: Math.max(left, 0), behavior: behavior });
    }

    function nearestIndex() {
      var center = track.scrollLeft + track.clientWidth / 2;
      var best = activeIndex;
      var bestDist = Infinity;
      cards.forEach(function (card, i) {
        var cCenter = card.offsetLeft + card.clientWidth / 2;
        var dist = Math.abs(cCenter - center);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      return best;
    }

    if (track && cards.length) {
      /* Posiciona la tarjeta central inicial sin mover el scroll vertical de la página */
      scrollToCard(activeIndex, true);
      window.addEventListener('resize', function () { scrollToCard(activeIndex, true); }, { passive: true });

      track.addEventListener('scroll', function () {
        track.classList.add('is-scrolling');
        clearTimeout(scrollEndTimer);
        var idx = nearestIndex();
        if (idx !== activeIndex) setActive(idx);
        scrollEndTimer = setTimeout(function () {
          track.classList.remove('is-scrolling');
        }, 160);
      }, { passive: true });

      cards.forEach(function (card, i) {
        card.addEventListener('click', function () {
          if (i !== activeIndex) scrollToCard(i, false);
        });
        card.addEventListener('focus', function () {
          if (i !== activeIndex) scrollToCard(i, false);
        });
      });

      dots.forEach(function (dot, i) {
        dot.addEventListener('click', function () { scrollToCard(i, false); });
      });

      if (prevBtn) prevBtn.addEventListener('click', function () { scrollToCard(activeIndex - 1, false); });
      if (nextBtn) nextBtn.addEventListener('click', function () { scrollToCard(activeIndex + 1, false); });

      carousel.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          var prev = (activeIndex - 1 + cards.length) % cards.length;
          scrollToCard(prev, false);
          cards[prev].focus({ preventScroll: true });
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          var next = (activeIndex + 1) % cards.length;
          scrollToCard(next, false);
          cards[next].focus({ preventScroll: true });
        }
      });
    }
  }

  /* 5. Pausar deriva de nubes cuando el hero sale de vista o la pestaña se oculta */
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

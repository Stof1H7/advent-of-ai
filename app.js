/**
 * ADVENT OF AI - landing
 * - Loading screen: two logo parts appear one by one, then a glowing pop.
 * - Simple nav (mobile toggle + active state).
 */
(function () {
  'use strict';

  function runLoader() {
    var loader = document.getElementById('loader');
    if (!loader) return;

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var logoWrap = document.getElementById('loader-logo');
    var top = document.getElementById('lp-top');
    var bottom = document.getElementById('lp-bottom');

    document.body.classList.add('loading');

    function reveal(el) {
      if (el) el.classList.add('show');
    }

    function hideLoader() {
      loader.classList.add('is-hidden');
      document.body.classList.remove('loading');
      window.setTimeout(function () {
        if (loader && loader.parentNode) {
          loader.style.display = 'none';
        }
      }, 900);
    }

    if (reduce) {
      reveal(top);
      reveal(bottom);
      if (logoWrap) logoWrap.classList.add('pop');
      window.setTimeout(hideLoader, 250);
      return;
    }

    // Sequence: top -> bottom -> glowing pop -> fade out
    window.setTimeout(function () { reveal(top); }, 300);
    window.setTimeout(function () { reveal(bottom); }, 1100);
    window.setTimeout(function () {
      if (logoWrap) logoWrap.classList.add('pop');
    }, 2000);
    window.setTimeout(function () {
      if (logoWrap) logoWrap.classList.remove('pop');
    }, 2900);
    window.setTimeout(hideLoader, 3300);
  }

  function initNav() {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('site-nav');
    var links = document.querySelectorAll('.nav-link[href^="#"]');

    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Zavřít menu' : 'Otevřít menu');
      });
    }

    function setActive(hash) {
      for (var i = 0; i < links.length; i++) {
        var link = links[i];
        var match = link.getAttribute('href') === hash;
        link.classList.toggle('is-active', match);
      }
    }

    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (href && href.charAt(0) === '#') {
          setActive(href);
        }
        if (nav) nav.classList.remove('is-open');
        if (toggle) {
          toggle.setAttribute('aria-expanded', 'false');
          toggle.setAttribute('aria-label', 'Otevřít menu');
        }
      });
    }

    // Set initial active based on hash
    if (window.location.hash === '#advent') {
      setActive('#advent');
    } else {
      setActive('#domov');
    }

    // Update active section on scroll (simple)
    var sections = [
      { id: 'advent', hash: '#advent' },
      { id: 'domov', hash: '#domov' }
    ];

    function onScroll() {
      var current = '#domov';
      var advent = document.getElementById('advent');
      if (advent) {
        var rect = advent.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.45) {
          current = '#advent';
        }
      }
      setActive(current);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function init() {
    runLoader();
    initNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

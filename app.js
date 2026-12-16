/**
 * ADVENT OF AI - landing
 * - Loading screen: two logo parts appear one by one, then a glowing pop.
 * - Simple nav (mobile toggle + active state).
 */
(function () {
  'use strict';

  function runLoader() {
    var loader = document.getElementById('loader');
    if (!loader) {
      document.body.classList.remove('loading');
      return;
    }

    var seenKey = 'advent-of-ai-loader-seen';
    var alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(seenKey) === '1';
    } catch (e) {
      alreadySeen = false;
    }

    // Show loader only on first open in this tab/session.
    if (alreadySeen) {
      loader.classList.add('is-hidden');
      loader.style.display = 'none';
      document.body.classList.remove('loading');
      return;
    }

    try {
      sessionStorage.setItem(seenKey, '1');
    } catch (e) {
      // ignore storage errors
    }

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

    // Sequence: top -> bottom -> pop -> fade out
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
    var links = document.querySelectorAll('.site-nav .nav-link');

    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Zavřít menu' : 'Otevřít menu');
      });
    }

    function setActiveByHref(href) {
      for (var i = 0; i < links.length; i++) {
        links[i].classList.toggle('is-active', links[i].getAttribute('href') === href);
      }
    }

    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        var href = this.getAttribute('href') || '';
        if (href.charAt(0) === '#') {
          setActiveByHref(href);
        }
        if (nav) nav.classList.remove('is-open');
        if (toggle) {
          toggle.setAttribute('aria-expanded', 'false');
          toggle.setAttribute('aria-label', 'Otevřít menu');
        }
      });
    }

    // Only force hash-based active state on pages that use in-page hash navigation.
    var hasHashLinks = false;
    for (var j = 0; j < links.length; j++) {
      var h = links[j].getAttribute('href') || '';
      if (h.charAt(0) === '#') { hasHashLinks = true; break; }
    }
    if (hasHashLinks) {
      if (window.location.hash === '#advent') {
        setActiveByHref('#advent');
      } else {
        setActiveByHref('#domov');
      }
    }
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

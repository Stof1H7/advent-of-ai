/**
 * ADVENT OF AI - landing
 * - Loading screen: two logo parts appear one by one, then a subtle pop.
 * - Smooth paper-curtain transition between Home and Advent.
 */
(function () {
  'use strict';

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function startEnter() {
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        document.body.classList.remove('is-entering');
      });
    });
  }

  function runLoader() {
    var loader = document.getElementById('loader');
    if (!loader) {
      startEnter();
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
      startEnter();
      return;
    }

    try {
      sessionStorage.setItem(seenKey, '1');
    } catch (e) {
      // ignore storage errors
    }

    var reduce = prefersReducedMotion();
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
      startEnter();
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

  function initPageTransitions() {
    var links = document.querySelectorAll('.bottom-nav-item[href]');
    var current = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var leaving = false;

    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

        var href = this.getAttribute('href') || '';
        if (!href || href.toLowerCase() === current || leaving) return;

        e.preventDefault();
        if (prefersReducedMotion()) {
          window.location.assign(href);
          return;
        }

        leaving = true;
        document.body.classList.add('is-leaving');
        window.setTimeout(function () {
          window.location.assign(href);
        }, 480);
      });
    }
  }

  function init() {
    runLoader();
    initPageTransitions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

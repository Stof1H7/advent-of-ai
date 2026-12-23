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

  function init() {
    runLoader();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

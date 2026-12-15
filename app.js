/**
 * ADVENT OF AI - landing
 * - Loading screen: logo parts appear one by one, then the whole logo pops, then fades out.
 */
(function () {
  'use strict';

  function runLoader() {
    var loader = document.getElementById('loader');
    if (!loader) return;

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var logoWrap = document.getElementById('loader-logo');
    var p1 = document.getElementById('lp1');
    var p2 = document.getElementById('lp2');
    var p3 = document.getElementById('lp3');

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
      reveal(p1);
      reveal(p2);
      reveal(p3);
      window.setTimeout(hideLoader, 150);
      return;
    }

    // Sequence: part 1 -> part 2 -> part 3 -> pop -> fade out
    window.setTimeout(function () { reveal(p1); }, 250);
    window.setTimeout(function () { reveal(p2); }, 900);
    window.setTimeout(function () { reveal(p3); }, 1500);
    window.setTimeout(function () {
      if (logoWrap) logoWrap.classList.add('pop');
    }, 2300);
    window.setTimeout(function () {
      if (logoWrap) logoWrap.classList.remove('pop');
    }, 3100);
    window.setTimeout(hideLoader, 3500);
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

/**
 * ADVENT OF AI - landing
 * - Loading screen: two logo parts appear one by one, then a subtle pop.
 * - Smooth curtain transition between Home and Advent.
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

  function initPhasePanel() {
    var panel = document.getElementById('phase-panel');
    if (!panel || !window.AdventProgress) return;

    var progress = window.AdventProgress;
    var current = progress.get();
    var total = progress.PHASES.length;
    var fill = (current - 1) / (total - 1) * 100;

    var rail = document.getElementById('phase-rail');
    var nameEl = document.getElementById('phase-name');
    var countEl = document.getElementById('phase-count');
    var continueEl = document.getElementById('phase-continue');
    var steps = Array.prototype.slice.call(panel.querySelectorAll('.phase-step'));

    if (rail) rail.style.setProperty('--phase-fill', fill + '%');
    if (nameEl) nameEl.textContent = progress.PHASES[current - 1].title;
    if (countEl) countEl.textContent = 'Fáze ' + current + ' ze ' + total;
    if (continueEl) continueEl.href = 'advent.html?level=' + current;

    for (var i = 0; i < steps.length; i++) {
      var level = parseInt(steps[i].getAttribute('data-level'), 10) || (i + 1);
      var isActive = level === current;
      steps[i].classList.toggle('is-active', isActive);
      steps[i].classList.toggle('is-done', level < current);
      if (isActive) {
        steps[i].setAttribute('aria-current', 'step');
      } else {
        steps[i].removeAttribute('aria-current');
      }
      steps[i].addEventListener('click', function (e) {
        var target = e.currentTarget.getAttribute('data-level');
        if (target) window.location.assign('advent.html?level=' + target);
      });
    }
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
    initPhasePanel();
    initPageTransitions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

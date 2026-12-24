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

    var cornerLogo = document.querySelector('.corner-logo');

    // Show loader only on first open in this tab/session.
    if (alreadySeen) {
      if (cornerLogo) cornerLogo.classList.remove('is-pending');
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

    function finishLoader() {
      if (cornerLogo) cornerLogo.classList.remove('is-pending');
      loader.classList.add('is-hidden');
      document.body.classList.remove('loading');
      startEnter();
      window.setTimeout(function () {
        if (loader && loader.parentNode) {
          loader.style.display = 'none';
        }
      }, 900);
    }

    // The loader's white panel (with the assembled logo) glides into the
    // top-right corner badge; page content reveals at the same moment.
    function flyLogoToCorner() {
      var panel = document.querySelector('.loader-inner');
      if (reduce || !panel || !cornerLogo) {
        finishLoader();
        return;
      }

      var start = panel.getBoundingClientRect();
      var target = cornerLogo.getBoundingClientRect();
      if (!start.width || !target.width) {
        finishLoader();
        return;
      }

      var scale = target.width / start.width;
      var dx = (target.left + target.width / 2) - (start.left + start.width * scale / 2);
      var dy = (target.top + target.height / 2) - (start.top + start.height * scale / 2);
      var cornerRadius = parseFloat(window.getComputedStyle(cornerLogo).borderTopLeftRadius) || 22;
      var endRadius = cornerRadius / scale;

      var flight = panel.cloneNode(true);
      flight.id = 'logo-flight';
      flight.className = 'loader-inner logo-flight';
      flight.removeAttribute('aria-label');
      flight.setAttribute('aria-hidden', 'true');
      flight.style.left = start.left + 'px';
      flight.style.top = start.top + 'px';
      flight.style.width = start.width + 'px';
      document.body.appendChild(flight);

      // Hide the original panel immediately, fade the dark loader backdrop,
      // and reveal page content together with the flight.
      loader.classList.add('is-hidden', 'is-flying');
      document.body.classList.remove('loading');
      startEnter();

      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          flight.style.transform = 'translate(' + dx + 'px, ' + dy + 'px) scale(' + scale + ')';
          flight.style.borderRadius = endRadius + 'px';
        });
      });

      window.setTimeout(function () {
        flight.classList.add('is-landing');
      }, 780);

      window.setTimeout(function () {
        if (cornerLogo) cornerLogo.classList.remove('is-pending');
        flight.style.opacity = '0';
      }, 960);

      window.setTimeout(function () {
        if (flight && flight.parentNode) flight.parentNode.removeChild(flight);
        if (loader && loader.parentNode) loader.style.display = 'none';
      }, 1220);
    }

    if (reduce) {
      reveal(top);
      reveal(bottom);
      if (logoWrap) logoWrap.classList.add('pop');
      window.setTimeout(finishLoader, 250);
      return;
    }

    // Sequence: top -> bottom -> pop -> fly into the corner + reveal content
    window.setTimeout(function () { reveal(top); }, 300);
    window.setTimeout(function () { reveal(bottom); }, 1100);
    window.setTimeout(function () {
      if (logoWrap) logoWrap.classList.add('pop');
    }, 2000);
    window.setTimeout(function () {
      if (logoWrap) logoWrap.classList.remove('pop');
    }, 2900);
    window.setTimeout(flyLogoToCorner, 3300);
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
    var steps = Array.prototype.slice.call(panel.querySelectorAll('.phase-step'));

    if (rail) rail.style.setProperty('--phase-fill', fill + '%');
    if (nameEl) nameEl.textContent = progress.PHASES[current - 1].title;
    if (countEl) countEl.textContent = 'Fáze ' + current + ' ze ' + total;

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
    }
  }

  function initPageTransitions() {
    var links = document.querySelectorAll('.bottom-nav-item[href], .corner-logo[href]');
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

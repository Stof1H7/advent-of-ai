/**
 * ADVENT OF AI - landing
 * - Loading screen: two logo parts appear one by one, then a subtle pop.
 * - The white loader badge itself flies into the top-right corner (one element,
 *   no crossfade), revealing page content at the same moment.
 * - Home <-> Advent switch happens inside one document so the Particles
 *   background keeps running continuously and never resets.
 */
(function () {
  'use strict';

  var SWAP_MS = 640;
  var swapping = false;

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

  function isAdventPath() {
    return /(^|\/)advent\.html$/i.test(window.location.pathname || '');
  }

  function getViews() {
    return {
      home: document.getElementById('domov'),
      advent: document.getElementById('advent')
    };
  }

  function currentView(views) {
    views = views || getViews();
    if (views.advent && !views.advent.hidden) return 'advent';
    if (views.home && !views.home.hidden) return 'home';
    return null;
  }

  function syncNav(view) {
    var items = document.querySelectorAll('.bottom-nav-item[href]');
    for (var i = 0; i < items.length; i++) {
      var href = (items[i].getAttribute('href') || '').toLowerCase();
      var active = (view === 'advent' && href === 'advent.html') ||
        (view === 'home' && href === 'index.html');
      items[i].classList.toggle('is-active', active);
      if (active) {
        items[i].setAttribute('aria-current', 'page');
      } else {
        items[i].removeAttribute('aria-current');
      }
    }
  }

  function setViewImmediate(view) {
    var views = getViews();
    if (views.home) views.home.hidden = view !== 'home';
    if (views.advent) views.advent.hidden = view !== 'advent';
    syncNav(view);
  }

  function setUrlForView(view) {
    try {
      var url = view === 'advent' ? 'advent.html' : 'index.html';
      if (window.history && window.history.pushState) {
        window.history.pushState({ view: view }, '', url);
      }
    } catch (e) {
      // file:// origins disallow pushState to a sibling file; view still switches
    }
  }

  function switchView(view, pushHistory) {
    var views = getViews();
    var from = currentView(views);
    if (!from || from === view || swapping) return;

    var incoming = views[view];
    var outgoing = views[from];
    if (!incoming || !outgoing) return;

    if (prefersReducedMotion()) {
      setViewImmediate(view);
      if (view === 'home') initPhasePanel();
      if (pushHistory !== false) setUrlForView(view);
      return;
    }

    swapping = true;
    var toAdvent = view === 'advent';
    var enterClass = toAdvent ? 'view-from-right' : 'view-from-left';
    var exitClass = toAdvent ? 'view-exit-left' : 'view-exit-right';

    incoming.hidden = false;
    incoming.classList.add(enterClass);
    outgoing.classList.add(exitClass);
    // Flush the initial off-screen state before starting the transition.
    void incoming.offsetWidth;

    window.requestAnimationFrame(function () {
      incoming.classList.remove(enterClass);
    });

    if (pushHistory !== false) setUrlForView(view);
    syncNav(view);

    window.setTimeout(function () {
      outgoing.hidden = true;
      outgoing.classList.remove(exitClass);
      incoming.classList.remove(enterClass);
      swapping = false;
      if (view === 'home') initPhasePanel();
    }, SWAP_MS);
  }

  function mountSecondaryView() {
    var mount = document.getElementById('view-mount');
    if (!mount || !window.AdventViews) return;

    var primaryIsAdvent = isAdventPath();
    var hasLevel = /(?:^|[?&])level=\d+/.exec(window.location.search || '');
    var startOnAdvent = primaryIsAdvent || !!hasLevel;

    // Always mount the view that is NOT already in this document's HTML.
    mount.innerHTML = primaryIsAdvent ? window.AdventViews.home : window.AdventViews.advent;
    mount.removeAttribute('aria-hidden');

    setViewImmediate(startOnAdvent ? 'advent' : 'home');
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

    // The corner badge itself takes over the loader's exact white panel geometry,
    // then glides to its resting place. One single element => no double image,
    // no crossfade, no flicker.
    function flyBadgeToCorner() {
      var panel = document.querySelector('.loader-inner');
      if (reduce || !panel || !cornerLogo) {
        finishLoader();
        return;
      }

      var start = panel.getBoundingClientRect();
      var startRight = window.innerWidth - start.right;

      cornerLogo.classList.add('is-no-transition');
      cornerLogo.classList.remove('is-pending');
      cornerLogo.style.top = start.top + 'px';
      cornerLogo.style.right = startRight + 'px';
      cornerLogo.style.width = start.width + 'px';
      cornerLogo.style.padding = '38px 32px';
      cornerLogo.style.borderRadius = '30px';
      cornerLogo.style.boxShadow = window.getComputedStyle(panel).boxShadow;
      void cornerLogo.offsetWidth;

      // The badge now covers the loader panel pixel for pixel; drop the loader
      // and reveal the page content while the badge glides into the corner.
      loader.style.display = 'none';
      document.body.classList.remove('loading');
      startEnter();

      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          cornerLogo.classList.remove('is-no-transition');
          cornerLogo.style.top = '';
          cornerLogo.style.right = '';
          cornerLogo.style.width = '';
          cornerLogo.style.padding = '';
          cornerLogo.style.borderRadius = '';
          cornerLogo.style.boxShadow = '';
        });
      });
    }

    if (reduce) {
      reveal(top);
      reveal(bottom);
      if (logoWrap) logoWrap.classList.add('pop');
      window.setTimeout(finishLoader, 250);
      return;
    }

    // Sequence: top -> bottom -> pop -> badge flies into the corner + content reveals
    window.setTimeout(function () { reveal(top); }, 300);
    window.setTimeout(function () { reveal(bottom); }, 1100);
    window.setTimeout(function () {
      if (logoWrap) logoWrap.classList.add('pop');
    }, 2000);
    window.setTimeout(function () {
      if (logoWrap) logoWrap.classList.remove('pop');
    }, 2900);
    window.setTimeout(flyBadgeToCorner, 3300);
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

  function initNavigation() {
    var links = document.querySelectorAll('.bottom-nav-item[href], .corner-logo[href]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var href = (this.getAttribute('href') || '').toLowerCase();
        var target = null;
        if (href === 'advent.html') target = 'advent';
        else if (href === 'index.html') target = 'home';
        if (!target || currentView() === target) return;
        e.preventDefault();
        switchView(target);
      });
    }

    window.addEventListener('popstate', function () {
      switchView(isAdventPath() ? 'advent' : 'home', false);
    });
  }

  function init() {
    mountSecondaryView();
    runLoader();
    initPhasePanel();
    initNavigation();
    window.AdventRefreshPhase = initPhasePanel;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

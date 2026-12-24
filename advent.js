/**
 * Advent page - level slider
 * - No manual page scrolling; navigation via arrows / dots.
 * - Both arrows are always visible; unavailable direction is disabled (greyed out).
 */
(function (global) {
  'use strict';

  function init() {
  var track = document.getElementById('level-track');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.level-slide'));
  var prev = document.getElementById('level-prev');
  var next = document.getElementById('level-next');
  var dots = Array.prototype.slice.call(document.querySelectorAll('.level-dot'));
  if (!track || !slides.length) return;

  var progress = global.AdventProgress;
  var requested = 1;
  var forcedLevel = false;
  if (progress) {
    var match = /(?:^|[?&])level=(\d+)/.exec(global.location.search || '');
    forcedLevel = !!match;
    requested = match ? parseInt(match[1], 10) : progress.get();
  }

  var current = Math.max(0, Math.min(slides.length - 1, requested - 1));
  var total = slides.length;

  function clamp(index) {
    return Math.max(0, Math.min(total - 1, index));
  }

  function adventVisible() {
    var main = document.getElementById('advent');
    return !main || !main.hidden;
  }

  function update(saveProgress) {
    track.style.transform = 'translateX(-' + (current * 100) + '%)';

    var main = document.getElementById('advent');
    if (main) main.setAttribute('data-theme', String(current + 1));

    for (var i = 0; i < slides.length; i++) {
      var active = i === current;
      slides[i].classList.toggle('is-active', active);
      slides[i].setAttribute('aria-hidden', active ? 'false' : 'true');
    }

    for (var d = 0; d < dots.length; d++) {
      var on = d === current;
      dots[d].classList.toggle('is-active', on);
      if (on) {
        dots[d].setAttribute('aria-current', 'true');
      } else {
        dots[d].removeAttribute('aria-current');
      }
    }

    if (prev) prev.disabled = current === 0;
    if (next) next.disabled = current === total - 1;

    if (progress && saveProgress) progress.set(current + 1);
  }

  function goTo(index) {
    current = clamp(index);
    update(true);
  }

  if (prev) {
    prev.addEventListener('click', function () {
      goTo(current - 1);
    });
  }

  if (next) {
    next.addEventListener('click', function () {
      goTo(current + 1);
    });
  }

  for (var i = 0; i < dots.length; i++) {
    (function (dot, index) {
      dot.addEventListener('click', function () {
        goTo(index);
      });
    })(dots[i], i);
  }

  document.addEventListener('keydown', function (e) {
    if (!adventVisible()) return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target.isContentEditable) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(current - 1);
    }
  });

  // Touch swipe
  var startX = null;
  var deltaX = 0;
  var viewport = document.getElementById('level-viewport');

  if (viewport) {
    viewport.addEventListener('touchstart', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      startX = e.changedTouches[0].clientX;
      deltaX = 0;
    }, { passive: true });

    viewport.addEventListener('touchmove', function (e) {
      if (startX === null || !e.changedTouches || !e.changedTouches.length) return;
      deltaX = e.changedTouches[0].clientX - startX;
    }, { passive: true });

    viewport.addEventListener('touchend', function () {
      if (startX === null || !adventVisible()) return;
      if (Math.abs(deltaX) > 50) {
        if (deltaX < 0) goTo(current + 1);
        else goTo(current - 1);
      }
      startX = null;
      deltaX = 0;
    }, { passive: true });
  }

  update(forcedLevel);
  if (global.AdventRefreshPhase) global.AdventRefreshPhase();
  }

  // Run after app.js has mounted the secondary view (both listen to DOMContentLoaded
  // in script order, so the slider always finds #level-track on either page).
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);

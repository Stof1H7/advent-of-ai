/**
 * Advent page - level slider
 * - No manual page scrolling; navigation via arrows / dots.
 * - Right arrow is shown for testing (normally it would appear after completing a level).
 */
(function () {
  'use strict';

  var track = document.getElementById('level-track');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.level-slide'));
  var prev = document.getElementById('level-prev');
  var next = document.getElementById('level-next');
  var dots = Array.prototype.slice.call(document.querySelectorAll('.level-dot'));
  if (!track || !slides.length) return;

  var current = 0;
  var total = slides.length;

  function clamp(index) {
    return Math.max(0, Math.min(total - 1, index));
  }

  function update() {
    track.style.transform = 'translateX(-' + (current * 100) + '%)';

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

    if (prev) prev.classList.toggle('is-hidden', current === 0);
    if (next) next.classList.toggle('is-hidden', current === total - 1);
  }

  function goTo(index) {
    current = clamp(index);
    update();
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
      if (startX === null) return;
      if (Math.abs(deltaX) > 50) {
        if (deltaX < 0) goTo(current + 1);
        else goTo(current - 1);
      }
      startX = null;
      deltaX = 0;
    }, { passive: true });
  }

  update();
})();

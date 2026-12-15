/**
 * ADVENT OF AI - interactions
 * - Loading screen: words appear one by one, rule fills, logo pops, then fades out
 * - Task checkboxes: toggle completion and persist in localStorage
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'advent-of-ai-progress-v1';

  /* -------------------- LOADER -------------------- */
  function runLoader() {
    var loader = document.getElementById('loader');
    if (!loader) return;

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var eyebrow = document.querySelector('.loader-eyebrow');
    var advent = document.getElementById('lw-advent');
    var ofWord = document.getElementById('lw-of');
    var ai = document.getElementById('lw-ai');
    var rule = document.getElementById('loader-rule');
    var tag = document.querySelector('.loader-tag');
    var logoWrap = document.getElementById('loader-logo');

    document.body.classList.add('loading');

    function reveal(el) {
      if (el) el.classList.add('show');
    }

    function hideLoader() {
      loader.classList.add('is-hidden');
      document.body.classList.remove('loading');
      // remove from flow after transition
      window.setTimeout(function () {
        if (loader && loader.parentNode) {
          loader.style.display = 'none';
        }
      }, 800);
    }

    if (reduce) {
      reveal(eyebrow);
      reveal(advent);
      reveal(ofWord);
      reveal(ai);
      if (rule) { rule.classList.add('show', 'fill'); }
      reveal(tag);
      window.setTimeout(hideLoader, 200);
      return;
    }

    // Sequence: eyebrow -> Advent -> of -> AI -> rule fills -> tag -> pop -> fade out
    window.setTimeout(function () { reveal(eyebrow); }, 150);
    window.setTimeout(function () { reveal(advent); }, 550);
    window.setTimeout(function () { reveal(ofWord); }, 1050);
    window.setTimeout(function () { reveal(ai); }, 1500);
    window.setTimeout(function () {
      if (rule) rule.classList.add('show');
    }, 1900);
    window.setTimeout(function () {
      if (rule) rule.classList.add('fill');
    }, 2000);
    window.setTimeout(function () { reveal(tag); }, 2400);
    window.setTimeout(function () {
      if (logoWrap) logoWrap.classList.add('pop');
    }, 2850);
    window.setTimeout(function () {
      if (logoWrap) logoWrap.classList.remove('pop');
    }, 3450);
    window.setTimeout(hideLoader, 3800);
  }

  /* -------------------- PROGRESS -------------------- */
  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage errors (private mode etc.)
    }
  }

  function taskKey(level, index) {
    return 'l' + level + '-t' + index;
  }

  function applyTaskState(item, btn, done) {
    item.classList.toggle('is-done', done);
    btn.classList.toggle('is-done', done);
    btn.setAttribute('aria-pressed', done ? 'true' : 'false');

    var label = btn.getAttribute('aria-label') || '';
    // update label text to reflect state
    if (done) {
      btn.setAttribute('data-label-base', label.replace(/^Označit /, 'Odznačit ').replace(/ jako splněný$/, ' jako nesplněný'));
    }
  }

  function refreshLevelProgress(card) {
    var pips = card.querySelectorAll('.progress-pip');
    var items = card.querySelectorAll('.task-item');
    for (var i = 0; i < pips.length; i++) {
      var done = items[i] && items[i].classList.contains('is-done');
      pips[i].classList.toggle('is-done', !!done);
    }
  }

  function initTasks() {
    var state = loadProgress();
    var cards = document.querySelectorAll('.level-card[data-level]');

    for (var c = 0; c < cards.length; c++) {
      (function (card) {
        var level = card.getAttribute('data-level');
        var items = card.querySelectorAll('.task-item');

        for (var i = 0; i < items.length; i++) {
          (function (item, index) {
            var btn = item.querySelector('.task-check');
            if (!btn) return;

            var key = taskKey(level, index);
            var done = !!state[key];

            // set initial state
            item.classList.toggle('is-done', done);
            btn.classList.toggle('is-done', done);
            btn.setAttribute('aria-pressed', done ? 'true' : 'false');

            btn.addEventListener('click', function () {
              var nowDone = !btn.classList.contains('is-done');
              item.classList.toggle('is-done', nowDone);
              btn.classList.toggle('is-done', nowDone);
              btn.setAttribute('aria-pressed', nowDone ? 'true' : 'false');

              state[key] = nowDone;
              saveProgress(state);
              refreshLevelProgress(card);
            });
          })(items[i], i);
        }

        refreshLevelProgress(card);
      })(cards[c]);
    }
  }

  /* -------------------- INIT -------------------- */
  function init() {
    runLoader();
    initTasks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

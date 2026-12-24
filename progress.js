/**
 * Shared progress state between Home and Advent.
 * Phase = the Advent level the user is currently on (1..4), persisted locally.
 */
(function (global) {
  'use strict';

  var KEY = 'advent-of-ai-phase';
  var PHASES = [
    { title: 'První krůčky', hint: 'začínáš objevovat AI' },
    { title: 'Jasná zadání', hint: 'učíš se dávat přesné instrukce' },
    { title: 'Tvoje materiály', hint: 'pracuješ s vlastními podklady' },
    { title: 'Vlastní styl', hint: 'dolaďuješ výsledky podle sebe' }
  ];

  function clamp(value) {
    return Math.max(1, Math.min(PHASES.length, value));
  }

  function get() {
    try {
      var raw = global.localStorage.getItem(KEY);
      var parsed = parseInt(raw, 10);
      if (!isNaN(parsed)) return clamp(parsed);
    } catch (e) {
      // storage unavailable
    }
    return 1;
  }

  function set(level) {
    var next = clamp(Math.round(Number(level) || 1));
    try {
      global.localStorage.setItem(KEY, String(next));
    } catch (e) {
      // storage unavailable
    }
    return next;
  }

  global.AdventProgress = { KEY: KEY, PHASES: PHASES, get: get, set: set };
})(window);

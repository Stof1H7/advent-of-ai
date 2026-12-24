/**
 * Secondary view markup shared by index.html and advent.html.
 * Kept as a script (not fetch) so it also works when opened directly via file://.
 * Allows switching Home <-> Advent inside one document: the Particles canvas
 * keeps running smoothly and never resets.
 */
(function (global) {
  'use strict';

  global.AdventViews = {
    home: `<main id="domov" class="page-main">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-inner">
        <h1 class="hero-title" id="hero-title">
          <span class="hero-title-line">Objev, co ti</span>
          <span class="hero-title-line accent-line">AI může ušetřit.</span>
        </h1>

        <p class="hero-lead">
          Advent of AI je sada malých kroků, které ti ukážou, jak využít umělou inteligenci
          při tvorbě pracovních listů, materiálů a nápadů do výuky &mdash; jednoduše a vlastním tempem.
        </p>

        <section class="phase-panel" id="phase-panel" aria-label="Průběh tvého adventu">
          <div class="phase-head">
            <div class="phase-head-left">
              <span class="phase-eyebrow"><span class="phase-eyebrow-dot" aria-hidden="true"></span>Tvá cesta</span>
              <p class="phase-current">Právě jsi v <em id="phase-name">První krůčky</em></p>
            </div>
            <div class="phase-head-right">
              <span class="phase-count" id="phase-count">Fáze 1 ze 4</span>
            </div>
          </div>

          <div class="phase-rail" id="phase-rail" style="--phase-fill: 0%">
            <div class="phase-rail-line" aria-hidden="true"><div class="phase-rail-fill"></div></div>
            <div class="phase-steps">
              <div class="phase-step is-active" data-level="1" aria-current="step">
                <span class="phase-node"><span class="phase-node-num">1</span></span>
                <span class="phase-label">První krůčky</span>
              </div>
              <div class="phase-step" data-level="2">
                <span class="phase-node"><span class="phase-node-num">2</span></span>
                <span class="phase-label">Jasná zadání</span>
              </div>
              <div class="phase-step" data-level="3">
                <span class="phase-node"><span class="phase-node-num">3</span></span>
                <span class="phase-label">Tvoje materiály</span>
              </div>
              <div class="phase-step" data-level="4">
                <span class="phase-node"><span class="phase-node-num">4</span></span>
                <span class="phase-label">Vlastní styl</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  </main>`,
    advent: `<main id="advent" class="advent-main" aria-label="Adventní úrovně">
    <div class="level-viewport" id="level-viewport">
      <div class="level-track" id="level-track">

        <!-- LEVEL 1 -->
        <section class="level-slide theme-1 is-active" data-level="1" aria-label="Úroveň 1: První krůčky">
          <div class="level-inner">
            <div class="level-head">
              <p class="level-kicker">
                <span class="level-kicker-line"></span>
                <span class="level-kicker-text">Úroveň 1</span>
              </p>
              <h1 class="level-title">První <em>krůčky</em></h1>
              <p class="level-desc">Poznej AI a zkus první jednoduché zadání. Stačí pár vět a dobrá chuť zkoušet nové věci.</p>
            </div>

            <div class="tasks-grid" aria-label="Úkoly úrovně 1">
              <button class="task-card" type="button">
                <span class="task-card-num">01</span>
                <span class="task-card-name">Úkol 1</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">02</span>
                <span class="task-card-name">Úkol 2</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">03</span>
                <span class="task-card-name">Úkol 3</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">04</span>
                <span class="task-card-name">Úkol 4</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">05</span>
                <span class="task-card-name">Úkol 5</span>
              </button>
            </div>
          </div>
        </section>

        <!-- LEVEL 2 -->
        <section class="level-slide theme-2" data-level="2" aria-label="Úroveň 2: Jasná zadání">
          <div class="level-inner">
            <div class="level-head">
              <p class="level-kicker">
                <span class="level-kicker-line"></span>
                <span class="level-kicker-text">Úroveň 2</span>
              </p>
              <h1 class="level-title">Jasná <em>zadání</em></h1>
              <p class="level-desc">Nauč se dávat AI přesnější instrukce, aby výsledky víc seděly tomu, co opravdu potřebuješ.</p>
            </div>

            <div class="tasks-grid" aria-label="Úkoly úrovně 2">
              <button class="task-card" type="button">
                <span class="task-card-num">01</span>
                <span class="task-card-name">Úkol 1</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">02</span>
                <span class="task-card-name">Úkol 2</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">03</span>
                <span class="task-card-name">Úkol 3</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">04</span>
                <span class="task-card-name">Úkol 4</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">05</span>
                <span class="task-card-name">Úkol 5</span>
              </button>
            </div>
          </div>
        </section>

        <!-- LEVEL 3 -->
        <section class="level-slide theme-3" data-level="3" aria-label="Úroveň 3: Tvoje materiály">
          <div class="level-inner">
            <div class="level-head">
              <p class="level-kicker">
                <span class="level-kicker-line"></span>
                <span class="level-kicker-text">Úroveň 3</span>
              </p>
              <h1 class="level-title">Tvoje <em>materiály</em></h1>
              <p class="level-desc">Využij to, co už máš. AI ti pomůže předělat, rozšířit nebo upravit tvoje vlastní podklady.</p>
            </div>

            <div class="tasks-grid" aria-label="Úkoly úrovně 3">
              <button class="task-card" type="button">
                <span class="task-card-num">01</span>
                <span class="task-card-name">Úkol 1</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">02</span>
                <span class="task-card-name">Úkol 2</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">03</span>
                <span class="task-card-name">Úkol 3</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">04</span>
                <span class="task-card-name">Úkol 4</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">05</span>
                <span class="task-card-name">Úkol 5</span>
              </button>
            </div>
          </div>
        </section>

        <!-- LEVEL 4 -->
        <section class="level-slide theme-4" data-level="4" aria-label="Úroveň 4: Vlastní styl">
          <div class="level-inner">
            <div class="level-head">
              <p class="level-kicker">
                <span class="level-kicker-line"></span>
                <span class="level-kicker-text">Úroveň 4</span>
              </p>
              <h1 class="level-title">Vlastní <em>styl</em></h1>
              <p class="level-desc">Dolaď výsledky tak, aby zněly a vypadaly jako tvoje práce. Styl, tón i forma budou sedět.</p>
            </div>

            <div class="tasks-grid" aria-label="Úkoly úrovně 4">
              <button class="task-card" type="button">
                <span class="task-card-num">01</span>
                <span class="task-card-name">Úkol 1</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">02</span>
                <span class="task-card-name">Úkol 2</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">03</span>
                <span class="task-card-name">Úkol 3</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">04</span>
                <span class="task-card-name">Úkol 4</span>
              </button>
              <button class="task-card" type="button">
                <span class="task-card-num">05</span>
                <span class="task-card-name">Úkol 5</span>
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>

    <div class="level-controls" role="group" aria-label="Přepínání úrovní">
      <button class="level-nav level-nav-prev" id="level-prev" aria-label="Předchozí úroveň" type="button">
        <span class="level-nav-arrow" aria-hidden="true">&#8592;</span>
      </button>
      <button class="level-nav level-nav-next" id="level-next" aria-label="Další úroveň" type="button">
        <span class="level-nav-arrow" aria-hidden="true">&#8594;</span>
      </button>
    </div>

    <div class="level-dots" id="level-dots" aria-label="Přehled úrovní">
      <button class="level-dot is-active" data-slide="0" aria-label="Úroveň 1" aria-current="true" type="button"></button>
      <button class="level-dot" data-slide="1" aria-label="Úroveň 2" type="button"></button>
      <button class="level-dot" data-slide="2" aria-label="Úroveň 3" type="button"></button>
      <button class="level-dot" data-slide="3" aria-label="Úroveň 4" type="button"></button>
    </div>
  </main>`
  };
})(window);

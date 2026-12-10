import { t } from '../scripts/i18n.js';
import { add, placeValue } from '../scripts/math.js';
import { stageCSS, buttonCSS } from '../scripts/component-styles.js';
import { ActivityElement } from './base-elements.js';

/**
 * Per material: how a ten and a unit look, and the i18n keys of the captions.
 * graphic = blue line (as tall as 10 dots) and green dot (lesson 11);
 * stamps = blue stamp "10" and green stamp "1" (lesson 15).
 */
const MATERIALS = {
  graphic: { ten: 'introTen', become: 'introBecome', move: 'introMove' },
  stamps: { ten: 'introTenStamps', become: 'introBecomeStamps', move: 'introMoveStamps' },
};

/** Steps of the animation: 0 start · 1 units join · 2 ten circled · 3 it becomes a ten · 4 it moves. */
const LAST_PHASE = 4;
const STEP_MS = 1600;

/**
 * @element carry-intro
 * @description Intro to carrying (watch, no task): the units of a and b join, ten of
 *   them are circled, they become one ten (ten dots → one line as tall as them, or ten
 *   stamps "1" → one stamp "10") and it moves to the tens. "▶ Pokaži" plays it step by
 *   step with a caption per step; it can be replayed. Fires 'solved' after the first play.
 * @attr {number} a - First number (10–89); the units of a + b must give 10 or more.
 * @attr {number} b - Second number; a + b ≤ 99.
 * @attr {string} material - 'graphic' (lines and dots, default) · 'stamps'.
 * @example <carry-intro a="14" b="48"></carry-intro>
 */
class CarryIntro extends ActivityElement {
  _init() {
    this._a = this._intAttr('a', 1, 98, 14);
    this._b = this._intAttr('b', 1, 99 - this._a, 1);
    this._s = add(this._a, this._b);
    this._materialName = this.getAttribute('material') === 'stamps' ? 'stamps' : 'graphic';
    this._material = MATERIALS[this._materialName];
    this._phase = 0;
    this._played = false;
    this._timers = [];
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._stop();
  }

  _stop() {
    this._timers.forEach(clearTimeout);
    this._timers = [];
  }

  // ── Actions ────────────────────────────────────────────────────────────

  /** Plays the steps from the start; each step waits STEP_MS. */
  _play() {
    this._stop();
    this._setPhase(0);
    for (let phase = 1; phase <= LAST_PHASE; phase++) {
      this._timers.push(setTimeout(() => this._setPhase(phase), phase * STEP_MS));
    }
    this._timers.push(setTimeout(() => this._finish(), LAST_PHASE * STEP_MS + 400));
  }

  _finish() {
    this._played = true;
    this._markSolved(); // the sequencer shows "Sledeći"; the replay button stays
  }

  // ── Geometry ───────────────────────────────────────────────────────────

  /**
   * Where every piece stands in a phase, in "cells": x = column, y = row from the
   * bottom (lines and dots stand on the bottom like in the workbook) or from the top
   * (stamps hang in columns from the top). CSS turns cells into pixels.
   */
  _layout(phase) {
    const ua = placeValue(this._a).units;
    const ub = placeValue(this._b).units;
    const tens = placeValue(this._a).tens + placeValue(this._b).tens;
    const stamps = this._materialName === 'stamps';
    // Tens area: lines side by side (graphic) or one column of stamps
    const tenSpot = (i) => (stamps ? { x: 0, y: i } : { x: i, y: 0 });
    const unitsX = stamps ? 2 : tens + 2; // first units column (a gap after the tens)
    const units = Array.from({ length: ua + ub }, (_, k) => {
      if (phase === 0) {
        // two separate groups: a's units, then b's units two columns further
        return k < ua ? { x: unitsX, y: k } : { x: unitsX + 2, y: k - ua };
      }
      const left = k - 10; // units that are left over after the ten
      if (k < 10) return { x: unitsX, y: k, gone: phase >= 3 };
      return phase >= 4 ? { x: unitsX, y: left } : { x: unitsX + 1, y: left };
    });
    return {
      tens: Array.from({ length: tens }, (_, i) => tenSpot(i)),
      units,
      newTen: phase >= 4 ? tenSpot(tens) : { x: unitsX, y: 0 },
      unitsX,
      width: unitsX + 3,
    };
  }

  /** Moves every piece to its place in `phase` (CSS transitions animate the change). */
  _setPhase(phase) {
    this._phase = phase;
    const root = this.shadowRoot;
    const scene = root.querySelector('.scene');
    const layout = this._layout(phase);
    const place = (el, { x, y }) => {
      el.style.setProperty('--x', x);
      el.style.setProperty('--y', y);
    };
    scene.dataset.phase = String(phase);
    root.querySelectorAll('.unit').forEach((el, k) => {
      place(el, layout.units[k]);
      el.classList.toggle('unit--gone', Boolean(layout.units[k].gone));
    });
    place(root.querySelector('.new-ten'), layout.newTen);
    place(root.querySelector('.ring'), { x: layout.unitsX, y: 0 });
    root.querySelector('.caption').textContent = this._caption(phase);
    root.querySelector('.eq__sum').textContent = phase >= LAST_PHASE ? String(this._s) : '?';
  }

  _caption(phase) {
    const str = t();
    const ua = placeValue(this._a).units;
    const ub = placeValue(this._b).units;
    if (phase === 0) return str.introStart(ua, ub);
    if (phase === 1) return str.introJoin(ua, ub, ua + ub);
    if (phase === 2) return str[this._material.ten];
    if (phase === 3) return str[this._material.become];
    return str[this._material.move](this._a, this._b, this._s);
  }

  // ── View ───────────────────────────────────────────────────────────────

  _render() {
    const str = t();
    const layout = this._layout(this._phase);
    const piece = (cls, text = '') => `<span class="piece ${cls}">${text}</span>`;
    const stamps = this._materialName === 'stamps';
    const ten = stamps ? '10' : '';
    const one = stamps ? '1' : '';
    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${buttonCSS}

        /*
         * The scene is a grid of cells (--cell-w × --cell-h). Every piece is placed
         * with --x / --y (set from JS) and glides there with a transition.
         * Lines and dots stand on the bottom edge; stamps hang from the top.
         */
        .board {
          --cell-w: 1.75rem;
          --cell-h: 1.375rem;
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }
        .board--stamps { --cell-w: 3.25rem; --cell-h: 1.75rem; }
        .scene {
          position: relative;
          width: calc(var(--cols) * var(--cell-w));
          height: calc(10 * var(--cell-h));
        }
        .piece {
          position: absolute;
          left: calc(var(--x) * var(--cell-w));
          bottom: calc(var(--y) * var(--cell-h));
          display: flex;
          align-items: center;
          justify-content: center;
          width: var(--cell-w);
          height: var(--cell-h);
          transition: left var(--duration-slow) var(--ease-out),
            bottom var(--duration-slow) var(--ease-out),
            top var(--duration-slow) var(--ease-out),
            opacity var(--duration-slow) var(--ease-out),
            transform var(--duration-slow) var(--ease-out);
        }
        .scene--stamps .piece { bottom: auto; top: calc(var(--y) * var(--cell-h)); }

        /* Lines and dots */
        .scene--graphic .unit::before {
          content: '';
          width: 1rem;
          height: 1rem;
          border-radius: 50%;
          background: var(--pv-unit);
        }
        .scene--graphic .ten { height: calc(10 * var(--cell-h)); }
        .scene--graphic .ten::before {
          content: '';
          width: 6px;
          height: calc(100% - var(--space-2));
          border-radius: 3px;
          background: var(--pv-ten);
        }

        /* Stamps "10" and "1" (same look as the stamp tasks) */
        .scene--stamps .piece:not(.ring) {
          box-sizing: border-box;
          width: calc(var(--cell-w) - 4px);
          height: calc(var(--cell-h) - 4px);
          border-radius: var(--radius-sm);
          color: var(--color-on-primary);
          font-weight: 800;
          font-size: 1rem;
        }
        .scene--stamps .unit { background: var(--pv-unit); }
        .scene--stamps .ten { background: var(--pv-ten); }

        /* Step 2: a ring around the ten units */
        .ring {
          box-sizing: border-box;
          height: calc(10 * var(--cell-h));
          border: 3px solid var(--color-text);
          border-radius: var(--radius-pill);
          opacity: 0;
          transform: scale(1.3);
        }
        .scene--stamps .ring { width: calc(var(--cell-w) + 4px); }
        .scene[data-phase='2'] .ring { opacity: 1; transform: none; }

        /* Step 3: the ten units shrink away, one ten grows in their place */
        .unit--gone { opacity: 0; transform: scale(0.3); }
        .new-ten { opacity: 0; transform: scaleY(0); transform-origin: bottom; }
        .scene--stamps .new-ten { transform: scale(0); transform-origin: center; }
        .scene[data-phase='3'] .new-ten,
        .scene[data-phase='4'] .new-ten { opacity: 1; transform: none; }
        /* Step 1: the "+" between the two groups goes away when they join */
        .plus {
          font-size: var(--font-size-instr);
          font-weight: 800;
          color: var(--color-text-muted);
        }
        .scene:not([data-phase='0']) .plus { opacity: 0; }

        /* "Desetice" over the tens, "Jedinice" over the units */
        .heads {
          display: grid;
          grid-template-columns: calc(var(--units-x) * var(--cell-w)) auto;
          margin: 0;
          font-weight: 700;
        }
        .heads__ten { color: var(--pv-ten); }
        .heads__unit { color: var(--pv-unit); }
        .eq {
          margin: 0;
          font-size: var(--font-size-title);
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }
        .caption {
          margin: 0;
          min-height: 2.5em;
          max-width: 32ch;
          text-align: center;
          font-size: var(--font-size-instr);
          font-weight: 700;
        }

        @media (prefers-reduced-motion: reduce) {
          .piece { transition: none; }
        }
      </style>

      <div class="stage">
        <p class="eq">${this._a} + ${this._b} = <span class="eq__sum">?</span></p>
        <div class="board board--${this._materialName}" aria-hidden="true">
        <p class="heads">
          <span class="heads__ten">${str.pvTensHead}</span>
          <span class="heads__unit">${str.pvUnitsHead}</span>
        </p>
        <div class="scene scene--${this._materialName}">
          ${layout.tens.map(() => piece('ten', ten)).join('')}
          ${layout.units.map(() => piece('unit', one)).join('')}
          ${piece('plus', '+')}
          ${piece('ring')}
          ${piece('ten new-ten', ten)}
        </div>
        </div>
        <p class="caption" aria-live="polite"></p>
        <button type="button" class="btn-check btn-play">${this._played ? str.replay : str.introPlay}</button>
      </div>
    `;
    const root = this.shadowRoot;
    const board = root.querySelector('.board');
    board.style.setProperty('--cols', layout.width);
    board.style.setProperty('--units-x', layout.unitsX);
    root.querySelectorAll('.scene > .ten:not(.new-ten)').forEach((el, i) => {
      el.style.setProperty('--x', layout.tens[i].x);
      el.style.setProperty('--y', layout.tens[i].y);
    });
    // The "+" stands between a's units and b's units at the start
    const plus = root.querySelector('.plus');
    plus.style.setProperty('--x', layout.unitsX + 1);
    plus.style.setProperty('--y', 0);
    this._setPhase(this._phase);
    root.querySelector('.btn-play').addEventListener('click', () => this._play());
  }
}

customElements.define('carry-intro', CarryIntro);

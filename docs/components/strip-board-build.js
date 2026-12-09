import { t } from '../scripts/i18n.js';
import { add } from '../scripts/math.js';
import { stageCSS, buttonCSS, numberInputCSS, feedbackCSS, srOnlyCSS } from '../scripts/component-styles.js';
import { ActivityElement } from './base-elements.js';
import { mountStripBoard } from './strip-board.js';

/**
 * @element strip-board-build
 * @description Activity (workbook "oboj trake"): the child builds a blue strip
 *   (first addend) and a red strip (second addend) on the strip board with
 *   +/− buttons — each step animates on the board — and then writes the sum.
 *   Dispatches CustomEvent('solved') when both strips and the sum are correct.
 *
 * @attr {number}  a      - First addend = length of the blue strip (1–9).
 * @attr {number}  b      - Second addend = length of the red strip (1–9).
 * @attr {boolean} preset - Strips are already placed (worked example from the workbook).
 *
 * @example
 * <strip-board-build a="3" b="9"></strip-board-build>
 */
class StripBoardBuild extends ActivityElement {
  _init() {
    this._a   = this._intAttr('a', 1, 9, 1);
    this._b   = this._intAttr('b', 1, 9, 1);
    this._sum = add(this._a, this._b);
    this._preset = this.hasAttribute('preset');
    this._resetStrips();
  }

  _resetStrips() {
    this._blue  = this._preset ? this._a : 0;
    this._red   = this._preset ? this._b : 0;
    this._typed = '';
  }

  // ── Actions ────────────────────────────────────────────────────────────

  /** @param {'blue'|'red'} color  @param {1|-1} delta */
  _changeStrip(color, delta) {
    if (this._locked) return;
    const key = color === 'blue' ? '_blue' : '_red';
    this[key] = Math.min(9, Math.max(0, this[key] + delta));
    this._clearFeedback();
    this._updateControls();   // no full re-render: the board animates the change
  }

  _check() {
    if (this._blue !== this._a) {
      this._setFeedback('retry', 'stripBlueMsg', this._a);
    } else if (this._red !== this._b) {
      this._setFeedback('retry', 'stripRedMsg', this._b);
    } else {
      const value = parseInt(this._typed, 10);
      if (Number.isNaN(value)) {
        this._setFeedback('retry', 'emptyMsg');
      } else if (value === this._sum) {
        this._setFeedback('success', 'addCorrectMsg', this._a, this._b);
        this._markSolved();
        return;
      } else {
        this._setFeedback('retry', 'retryMsg');
      }
    }
    this._render();
  }

  _reset() {
    this._locked = false;
    this._resetStrips();
    this._clearFeedback();
    this._render();
  }

  // ── View ───────────────────────────────────────────────────────────────

  /** Syncs board, +/− buttons and the feedback line with the state. */
  _updateControls() {
    const root = this.shadowRoot;
    this._board.setAttribute('blue', this._blue);
    this._board.setAttribute('red', this._red);
    this._board.toggleAttribute('highlight', this._locked); // locked = solved: light up the sum
    const set = (sel, disabled) => { root.querySelector(sel).disabled = this._locked || disabled; };
    set('[data-strip="blue"][data-delta="-1"]', this._blue === 0);
    set('[data-strip="blue"][data-delta="1"]',  this._blue === 9);
    set('[data-strip="red"][data-delta="-1"]',  this._red === 0);
    set('[data-strip="red"][data-delta="1"]',   this._red === 9);
    const fb = root.querySelector('.feedback');
    fb.className = `feedback feedback--${this._msgType}`;
    fb.innerHTML = this._feedbackHTML();
  }

  _stepper(color, label, addLabel, removeLabel) {
    return `
      <div class="stepper" role="group" aria-label="${label}">
        <button type="button" class="btn-step" data-strip="${color}" data-delta="-1"
                aria-label="${removeLabel}">−</button>
        <span class="swatch swatch--${color}" aria-hidden="true"></span>
        <span class="sr-only">${label}</span>
        <button type="button" class="btn-step" data-strip="${color}" data-delta="1"
                aria-label="${addLabel}">+</button>
      </div>`;
  }

  _render() {
    const { _a: a, _b: b, _locked: locked, _msgType: msgType } = this;
    const str      = t();
    const previous = this.shadowRoot.querySelector('strip-board');

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${buttonCSS}
        ${numberInputCSS}
        ${feedbackCSS}
        ${srOnlyCSS}

        .equation {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: clamp(1.75rem, 5vw, 2.5rem);
          font-weight: 800;
          font-variant-numeric: tabular-nums;
          color: var(--color-text);
        }
        input[type="number"] { width: 5rem; }

        .steppers {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: var(--space-3) var(--space-5);
        }
        .stepper { display: flex; align-items: center; gap: var(--space-2); }
        /* A short piece of strip shows which color the buttons change (no text) */
        .swatch {
          width: 3.5rem;
          height: 1.75rem;
          border-radius: var(--radius-sm);
          box-sizing: border-box;
          box-shadow: inset 0 -3px 0 rgb(0 0 0 / 0.08);
        }
        .swatch--blue { background: var(--strip-blue); border: 2px solid var(--strip-blue-edge); }
        .swatch--red  { background: var(--strip-red);  border: 2px solid var(--strip-red-edge); }

        .btn-step {
          width: var(--touch-target);
          height: var(--touch-target);
          font-size: 1.75rem;
          background: var(--color-surface);
          border: 2px solid var(--color-border);
          color: var(--color-text);
        }
        .btn-step:hover:not(:disabled) { background: var(--color-primary-soft); border-color: var(--color-primary); }

        .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); }
      </style>

      <form class="stage" novalidate>
        <div class="equation">
          <span aria-hidden="true">${a} + ${b} =</span>
          <label>
            <span class="sr-only">${str.addInputLabel(a, b)}</span>
            <input type="number" inputmode="numeric" min="1" max="18"
                   value="${this._typed}" ${locked ? 'disabled' : ''}>
          </label>
        </div>

        <span class="board-slot"></span>

        <div class="steppers">
          ${this._stepper('blue', str.blueStrip, str.addBlue, str.removeBlue)}
          ${this._stepper('red', str.redStrip, str.addRed, str.removeRed)}
        </div>

        <div class="actions">
          <button type="submit" class="btn-check" ${locked ? 'disabled' : ''}>${str.check}</button>
          ${locked ? '' : `<button type="button" class="btn-reset">${str.tryAgain}</button>`}
        </div>

        <div class="feedback feedback--${msgType}" role="status" aria-live="polite"></div>
      </form>
    `;

    const root = this.shadowRoot;
    this._board = mountStripBoard(root.querySelector('.board-slot'), previous);
    this._updateControls();

    const form  = root.querySelector('form');
    const input = root.querySelector('input');
    input.addEventListener('input', () => { this._typed = input.value; });
    form.addEventListener('submit', (e) => { e.preventDefault(); this._check(); });
    root.querySelectorAll('.btn-step').forEach((btn) => {
      btn.addEventListener('click', () => this._changeStrip(btn.dataset.strip, Number(btn.dataset.delta)));
    });
    root.querySelector('.btn-reset')?.addEventListener('click', () => this._reset());
  }
}

customElements.define('strip-board-build', StripBoardBuild);

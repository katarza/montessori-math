import { t } from '../scripts/i18n.js';
import { add, subtract, parseNumber } from '../scripts/math.js';
import {
  stageCSS,
  buttonCSS,
  numberInputCSS,
  feedbackCSS,
  srOnlyCSS,
} from '../scripts/component-styles.js';
import { ActivityElement } from './base-elements.js';
import { mountStripBoard } from './strip-board.js';

/** Number of fields on the board. */
const FIELDS = 18;

/**
 * Addition: blue strip (a) + red strip (b).
 * Subtraction (workbook p. 31): the board has a fields, the blue strip (b) lies at
 * its end. `strips` = the strips the child builds, in order.
 */
const OPERATIONS = {
  plus: {
    sign: '+',
    strips: ['blue', 'red'],
    calc: add,
    correctKey: 'addCorrectMsg',
    labelKey: 'addInputLabel',
  },
  minus: {
    sign: '−',
    strips: ['blue'],
    calc: subtract,
    correctKey: 'subCorrectMsg',
    labelKey: 'subInputLabel',
  },
};

/** i18n keys for each strip's stepper and its "wrong length" message. */
const STRIP_KEYS = {
  blue: { label: 'blueStrip', add: 'addBlue', remove: 'removeBlue', msg: 'stripBlueMsg' },
  red: { label: 'redStrip', add: 'addRed', remove: 'removeRed', msg: 'stripRedMsg' },
};

/** Longest strip. */
const MAX_STRIP = 9;

/**
 * @element strip-board-build
 * @description Activity (workbook "oboj trake"): the child builds a blue strip
 *   (first addend) and a red strip (second addend) on the strip board with
 *   +/− buttons — each step animates on the board — and then writes the sum.
 *   With op="minus": the board shows exactly the minuend (a fields); the child
 *   builds the blue strip of the subtrahend at its end and writes the result
 *   (the last free number).
 *   Dispatches CustomEvent('solved') when both strips and the result are correct.
 *
 * @attr {number}  a      - First addend = blue strip (1–9); with op="minus": minuend (1–18).
 * @attr {number}  b      - Second addend = red strip (1–9); with op="minus": subtrahend = blue strip (1–9, ≤ a).
 * @attr {string}  op     - 'minus' for subtraction; addition otherwise.
 * @attr {boolean} preset - Strips are already placed (worked example from the workbook).
 *
 * @example
 * <strip-board-build a="3" b="9"></strip-board-build>
 * <strip-board-build a="17" b="4" op="minus" preset></strip-board-build>
 */
class StripBoardBuild extends ActivityElement {
  _init() {
    const op = this.getAttribute('op') ?? '';
    this._op = Object.hasOwn(OPERATIONS, op) ? OPERATIONS[op] : OPERATIONS.plus;
    this._minus = this._op === OPERATIONS.minus;
    this._a = this._intAttr('a', 1, this._minus ? FIELDS : 9, 1);
    this._b = this._intAttr('b', 1, this._minus ? Math.min(9, this._a) : 9, 1);
    this._result = this._op.calc(this._a, this._b);
    // Correct length of each strip
    this._target = this._minus ? { blue: this._b } : { blue: this._a, red: this._b };
    this._preset = this.hasAttribute('preset');
    this._resetStrips();
  }

  _resetStrips() {
    this._strips = Object.fromEntries(
      this._op.strips.map((color) => [color, this._preset ? this._target[color] : 0]),
    );
    this._typed = '';
  }

  /** Longest blue strip: 9, and on a subtraction board never longer than the board. */
  _maxLength(color) {
    return color === 'blue' && this._minus ? Math.min(MAX_STRIP, this._a) : MAX_STRIP;
  }

  // ── Actions ────────────────────────────────────────────────────────────

  /** @param {'blue'|'red'} color  @param {1|-1} delta */
  _changeStrip(color, delta) {
    if (this._locked) return;
    const next = this._strips[color] + delta;
    this._strips[color] = Math.min(this._maxLength(color), Math.max(0, next));
    this._clearFeedback();
    this._updateControls(); // no full re-render: the board animates the change
  }

  _check() {
    const wrongStrip = this._op.strips.find((c) => this._strips[c] !== this._target[c]);
    if (wrongStrip) {
      this._setFeedback('retry', STRIP_KEYS[wrongStrip].msg, this._target[wrongStrip]);
    } else {
      const value = parseNumber(this._typed);
      if (value === null) {
        this._setFeedback('retry', 'emptyMsg');
      } else if (value === this._result) {
        this._setFeedback('success', this._op.correctKey, this._a, this._b, this._result);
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
    const { blue, red } = this._strips;
    this._board.setAttribute('blue', blue);
    if (this._minus) {
      this._board.setAttribute('op', 'minus');
      this._board.setAttribute('total', this._a); // the board shows exactly the minuend
    } else {
      this._board.setAttribute('red', red);
    }
    this._board.toggleAttribute('highlight', this._locked); // locked = solved: light up the result
    root.querySelectorAll('.btn-step').forEach((btn) => {
      const color = btn.dataset.strip;
      const length = this._strips[color];
      const atEnd = btn.dataset.delta === '1' ? length === this._maxLength(color) : length === 0;
      btn.disabled = this._locked || atEnd;
    });
    this._updateFeedback();
  }

  _stepper(color, str) {
    const keys = STRIP_KEYS[color];
    return `
      <div class="stepper" role="group" aria-label="${str[keys.label]}">
        <button type="button" class="btn-step" data-strip="${color}" data-delta="-1"
                aria-label="${str[keys.remove]}">−</button>
        <span class="swatch swatch--${color}" aria-hidden="true"></span>
        <span class="sr-only">${str[keys.label]}</span>
        <button type="button" class="btn-step" data-strip="${color}" data-delta="1"
                aria-label="${str[keys.add]}">+</button>
      </div>`;
  }

  _render() {
    const { _a: a, _b: b, _locked: locked, _op: op } = this;
    const str = t();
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

        .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); }
      </style>

      <form class="stage" novalidate>
        <div class="equation">
          <span aria-hidden="true">${a} ${op.sign} ${b} =</span>
          <label>
            <span class="sr-only">${str[op.labelKey](a, b)}</span>
            <input type="number" inputmode="numeric" min="0" max="${FIELDS}"
                   value="${this._typed}" ${locked ? 'disabled' : ''}>
          </label>
        </div>

        <span class="board-slot"></span>

        <div class="steppers">
          ${op.strips.map((color) => this._stepper(color, str)).join('')}
        </div>

        <div class="actions">
          <button type="submit" class="btn-check" ${locked ? 'disabled' : ''}>${str.check}</button>
          ${locked ? '' : `<button type="button" class="btn-reset">${str.tryAgain}</button>`}
        </div>

        ${this._feedbackRegion()}
      </form>
    `;

    const root = this.shadowRoot;
    this._board = mountStripBoard(root.querySelector('.board-slot'), previous);
    this._updateControls();

    const form = root.querySelector('form');
    const input = root.querySelector('input');
    input.addEventListener('input', () => {
      this._typed = input.value;
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this._check();
    });
    root.querySelectorAll('.btn-step').forEach((btn) => {
      btn.addEventListener('click', () =>
        this._changeStrip(btn.dataset.strip, Number(btn.dataset.delta)),
      );
    });
    root.querySelector('.btn-reset')?.addEventListener('click', () => this._reset());
  }
}

customElements.define('strip-board-build', StripBoardBuild);

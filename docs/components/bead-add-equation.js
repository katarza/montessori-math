import './bead-bar.js';
import { t } from '../scripts/i18n.js';
import { add, subtract, parseNumber } from '../scripts/math.js';
import {
  stageCSS,
  buttonCSS,
  numberInputCSS,
  feedbackCSS,
  srOnlyCSS,
  operatorCSS,
} from '../scripts/component-styles.js';
import { ActivityElement } from './base-elements.js';

/** Supported operations: sign shown, how the result is computed, which messages to use. */
const OPERATIONS = {
  plus: { sign: '+', calc: add, correctKey: 'addCorrectMsg', resultLabelKey: 'addInputLabel' },
  minus: {
    sign: '−',
    calc: subtract,
    correctKey: 'subCorrectMsg',
    resultLabelKey: 'subInputLabel',
  },
};

/**
 * @element bead-add-equation
 * @description Activity: shows two bead bars; child writes the number below each
 *              bar and the result (sum, or difference with op="minus").
 *              Dispatches CustomEvent('solved') on success.
 *
 *              Layout (kept on one row when space allows):
 *                [bead-bar a]  +  [bead-bar b]  =
 *                [  input a ] +  [  input b  ] = [input sum]
 *
 * @attr {number} a  - First number (1–9).
 * @attr {number} b  - Second number (1–9; with op="minus" at most a).
 * @attr {string} op - "plus" (default) or "minus".
 *
 * @example
 * <bead-add-equation a="4" b="3"></bead-add-equation>
 * <bead-add-equation a="7" b="6" op="minus"></bead-add-equation>
 */
class BeadAddEquation extends ActivityElement {
  /**
   * Wider card on big screens (read by the sequencer): the beads grow with the screen
   * (`--bead-size` in vw), so in a 560px card a bar of 9 beads would wrap onto two rows.
   */
  static wide = true;

  _init() {
    this._a = this._intAttr('a', 1, 9, 1);
    const op = this.getAttribute('op');
    this._op = Object.hasOwn(OPERATIONS, op ?? '') ? OPERATIONS[op] : OPERATIONS.plus;
    // A first-grade difference is never negative: b is capped at a.
    this._b = this._intAttr('b', 1, this._op === OPERATIONS.minus ? this._a : 9, 1);
    this._result = this._op.calc(this._a, this._b);
  }

  // ── Actions ────────────────────────────────────────────────────────────

  /**
   * @param {{ va: HTMLInputElement, vb: HTMLInputElement, vs: HTMLInputElement }} inputs
   */
  _check(inputs) {
    const expected = { va: this._a, vb: this._b, vs: this._result };
    const fields = Object.keys(expected);
    const values = Object.fromEntries(fields.map((f) => [f, parseNumber(inputs[f].value)]));

    if (fields.some((f) => values[f] === null)) {
      this._setFeedback('retry', 'emptyMsg');
      this._updateFeedback();
      return;
    }

    const firstWrong = fields.find((f) => values[f] !== expected[f]);
    if (!firstWrong) {
      this._setFeedback('success', this._op.correctKey, this._a, this._b, this._result);
      this._markSolved(); // full re-render disables the inputs
      return;
    }

    // Keep what the child typed – only refresh the message and focus the first wrong field.
    this._setFeedback('retry', 'retryMsg');
    this._updateFeedback();
    inputs[firstWrong].focus();
  }

  // ── View ───────────────────────────────────────────────────────────────

  _render() {
    const { _a: a, _b: b, _locked: locked } = this;
    const sign = this._op.sign;
    const str = t();

    // Keep typed values when the script toggle re-renders the component.
    const typed = {};
    this.shadowRoot.querySelectorAll('input').forEach((i) => {
      typed[i.name] = i.value;
    });

    const field = (name, max, label) => `
      <label>
        <span class="sr-only">${label}</span>
        <input type="number" inputmode="numeric" name="${name}" min="1" max="${max}"
               value="${typed[name] ?? ''}" ${locked ? 'disabled' : ''}>
      </label>`;

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${operatorCSS}
        ${buttonCSS}
        ${numberInputCSS}
        ${feedbackCSS}
        ${srOnlyCSS}

        /*
         * Two-row equation kept in columns:
         *   Row 1 (beads): [bar a]  +  [bar b]  =
         *   Row 2 (inputs): [in a]  +  [in b]   = [in sum]
         *
         * A 5-column grid keeps each addend under its bar.
         * overflow-x: auto keeps it on one screen-width on tiny phones.
         */
        .equation {
          display: grid;
          grid-template-columns: repeat(5, auto);
          align-items: center;
          gap: var(--space-3) var(--space-1);
          justify-content: center;
          overflow-x: auto;
          padding: var(--space-2); /* room for the focus outline inside the scroll box */
          /* Small beads on phones so a bar stays on one row (a wrapped bar would look like dice) */
          --bead-size: clamp(0.5rem, 2.4vw, 1.5rem);
          --bead-bar-padding: var(--space-1);
          --bead-bar-gap: 2px;
        }
        /* Less side padding on phones = more room for the equation */
        .stage { padding-inline: var(--space-2); }
        /* Full width, so the grid can give each bead bar its natural one-row width */
        form { align-self: stretch; }


        .bar-cell { display: flex; justify-content: center; }

        /* Narrower on phones so all three fields fit on one row */
        input[type="number"] { width: clamp(3rem, 13vw, 4.5rem); }

        .btn-row {
          display: flex;
          justify-content: center;
          margin-top: var(--space-4);
        }
      </style>

      <div class="stage">
        <form novalidate>
          <div class="equation">
            <!-- Row 1: bead bars -->
            <div class="bar-cell"><bead-bar count="${a}"></bead-bar></div>
            <span class="op" aria-hidden="true">${sign}</span>
            <div class="bar-cell"><bead-bar count="${b}"></bead-bar></div>
            <span class="op" aria-hidden="true">=</span>
            <span></span><!-- placeholder so grid stays 5 columns -->

            <!-- Row 2: inputs aligned under their bars -->
            ${field('va', 9, str.howMany)}
            <span class="op" aria-hidden="true">${sign}</span>
            ${field('vb', 9, str.howMany)}
            <span class="op" aria-hidden="true">=</span>
            ${field('vs', 19, str[this._op.resultLabelKey](a, b))}
          </div>

          ${
            locked
              ? ''
              : `
          <div class="btn-row">
            <button type="submit" class="btn-check">${str.check}</button>
          </div>`
          }
        </form>

        ${this._feedbackRegion()}
      </div>
    `;

    const form = this.shadowRoot.querySelector('form');
    const inputs = {
      va: form.querySelector('[name="va"]'),
      vb: form.querySelector('[name="vb"]'),
      vs: form.querySelector('[name="vs"]'),
    };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this._check(inputs);
    });
  }
}

customElements.define('bead-add-equation', BeadAddEquation);

import './bead-bar.js';
import { t } from '../scripts/i18n.js';
import { add } from '../scripts/math.js';
import { stageCSS, buttonCSS, numberInputCSS, feedbackCSS, srOnlyCSS } from '../scripts/component-styles.js';
import { ActivityElement } from './base-elements.js';

/**
 * @element bead-add-input
 * @description Activity: shows two bead bars with a + sign between them; child
 *              types the sum and clicks Proveri to check.
 *              Dispatches CustomEvent('solved') when the correct sum is confirmed.
 *
 * @attr {number} a - First addend (1–9).
 * @attr {number} b - Second addend (1–9).
 *
 * @example
 * <bead-add-input a="3" b="5"></bead-add-input>
 */
class BeadAddInput extends ActivityElement {
  _init() {
    this._a   = this._intAttr('a', 1, 9, 1);
    this._b   = this._intAttr('b', 1, 9, 1);
    this._sum = add(this._a, this._b);
  }

  // ── Actions ────────────────────────────────────────────────────────────

  _check(rawValue) {
    const value = parseInt(rawValue, 10);
    if (Number.isNaN(value)) {
      this._setFeedback('retry', 'emptyMsg');
    } else if (value === this._sum) {
      this._setFeedback('success', 'addCorrectMsg', this._a, this._b);
      this._markSolved();
      return;
    } else {
      this._setFeedback('retry', 'retryMsg');
    }
    this._render();
    this.shadowRoot.querySelector('input')?.focus();
  }

  // ── View ───────────────────────────────────────────────────────────────

  _render() {
    const { _a: a, _b: b, _locked: locked, _msgType: msgType } = this;
    const str = t();

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${buttonCSS}
        ${numberInputCSS}
        ${feedbackCSS}
        ${srOnlyCSS}

        /* ── Formula row: [bar a] + [bar b] = [input] ── */
        .formula {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--space-3);
          justify-content: center;
          /* Smaller beads so a 9-bead bar fits alongside + = and input */
          --bead-size: clamp(1rem, 3.5vw, 1.75rem);
        }

        .op {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 800;
          line-height: 1;
          color: var(--color-primary);
          font-variant-numeric: tabular-nums;
          user-select: none;
        }

        input[type="number"] { width: 5rem; }

        .btn-row {
          display: flex;
          justify-content: center;
          margin-top: var(--space-4);
        }
      </style>

      <div class="stage">
        <form novalidate>
          <div class="formula">
            <bead-bar count="${a}"></bead-bar>
            <span class="op" aria-hidden="true">+</span>
            <bead-bar count="${b}"></bead-bar>
            <span class="op" aria-hidden="true">=</span>
            <label>
              <span class="sr-only">${str.addInputLabel(a, b)}</span>
              <input type="number" inputmode="numeric" min="1" max="19" ${locked ? 'disabled' : ''}>
            </label>
          </div>

          ${locked ? '' : `
          <div class="btn-row">
            <button type="submit" class="btn-check">${str.check}</button>
          </div>`}
        </form>

        <div class="feedback feedback--${msgType}" role="status" aria-live="polite">${this._feedbackHTML()}</div>
      </div>
    `;

    const form  = this.shadowRoot.querySelector('form');
    const input = this.shadowRoot.querySelector('input');
    form.addEventListener('submit', (e) => { e.preventDefault(); this._check(input.value); });
  }
}

customElements.define('bead-add-input', BeadAddInput);

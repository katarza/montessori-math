import './bead-bar.js';
import { t } from '../scripts/i18n.js';
import { parseNumber, placeValue } from '../scripts/math.js';
import { tensUnitsHTML, placeValueCSS } from '../scripts/place-value.js';
import {
  stageCSS,
  buttonCSS,
  numberInputCSS,
  feedbackCSS,
  srOnlyCSS,
} from '../scripts/component-styles.js';
import { ActivityElement } from './base-elements.js';

/**
 * @element bead-count-input
 * @description Activity: child sees a bead bar (or tens and units) and types the
 *              matching number. The correct answer equals the `count` attribute.
 *
 * @attr {number}  count    - Number shown (1–19 beads, 1–99 with `graphic`); also the answer.
 * @attr {boolean} graphic  - Show tens as blue lines and units as green dots
 *                            (workbook "Brojevi do 99") instead of a bead bar.
 * @attr {boolean} no-reset - When present, the "↺ Pokušaj ponovo" button is hidden.
 *
 * @example
 * <bead-count-input count="5"></bead-count-input>
 * <bead-count-input count="67" graphic></bead-count-input>
 */
class BeadCountInput extends ActivityElement {
  _init() {
    this._graphic = this.hasAttribute('graphic');
    this._max = this._graphic ? 99 : 19;
    this._count = this._intAttr('count', 1, this._max, 1);
    this._noReset = this.hasAttribute('no-reset');
  }

  // ── Actions ────────────────────────────────────────────────────────────

  _check(rawValue) {
    const value = parseNumber(rawValue);
    if (value === null) {
      this._setFeedback('retry', 'emptyMsg');
    } else if (value === this._count) {
      if (this._graphic) {
        const { tens, units } = placeValue(this._count);
        this._setFeedback('success', 'pvCorrectMsg', tens, units, this._count);
      } else {
        this._setFeedback('success', 'correctMsg', this._count);
      }
      this._markSolved();
      return;
    } else {
      this._setFeedback('retry', 'retryMsg');
    }
    this._render();
    this._focusInput();
  }

  _reset() {
    this._locked = false;
    this._clearFeedback();
    this._render();
    this._focusInput();
  }

  _focusInput() {
    this.shadowRoot.querySelector('input')?.focus();
  }

  // ── View ───────────────────────────────────────────────────────────────

  /** The picture to count: bead bar, or tens (lines) and units (dots). */
  _pictureHTML() {
    if (!this._graphic) return `<bead-bar count="${this._count}"></bead-bar>`;
    const { tens, units } = placeValue(this._count);
    return `<div class="picture" role="img" aria-label="${t().pvWords(tens, units)}">${tensUnitsHTML(this._count)}</div>`;
  }

  _render() {
    const { _locked: locked, _noReset: noReset } = this;
    const str = t();

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${buttonCSS}
        ${numberInputCSS}
        ${feedbackCSS}
        ${srOnlyCSS}
        ${placeValueCSS}
        .picture { --tu-size: clamp(8px, 2.4vw, 12px); padding: var(--space-2); }

        .stage { user-select: none; }

        form {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-4);
          width: 100%;
          max-width: 360px;
        }

        input[type="number"] {
          width: 6rem;
          font-size: clamp(1.5rem, 1.2rem + 1.5vw, 2.5rem);
        }

        /* Button row: Proveri and Pokušaj ponovo side by side, full width */
        .btn-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: var(--space-3);
          width: 100%;
        }
        /* Grow to equal-ish widths, but never break "↺ Pokušaj ponovo" into two lines */
        .btn-row button { flex: 1 1 auto; padding: 0 var(--space-4); white-space: nowrap; }
      </style>

      <div class="stage">
        ${this._pictureHTML()}

        <form novalidate>
          <label>
            <span class="sr-only">${str.writeNum}</span>
            <input type="number" inputmode="numeric" min="1" max="${this._max}"
                   aria-label="${this._graphic ? str.pvHowMuch : str.howMany}" ${locked ? 'disabled' : ''}>
          </label>
          ${
            locked
              ? ''
              : `
          <div class="btn-row">
            <button type="submit" class="btn-check">${str.check}</button>
            ${noReset ? '' : `<button type="button" class="btn-reset">${str.tryAgain}</button>`}
          </div>`
          }
        </form>

        ${this._feedbackRegion()}
      </div>
    `;

    const form = this.shadowRoot.querySelector('form');
    const input = this.shadowRoot.querySelector('input');
    // form submit handles both the button click and the Enter key
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this._check(input.value);
    });
    this.shadowRoot.querySelector('.btn-reset')?.addEventListener('click', () => this._reset());
  }
}

customElements.define('bead-count-input', BeadCountInput);

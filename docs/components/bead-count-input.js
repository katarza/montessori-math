import './bead-bar.js';
import { t } from '../scripts/i18n.js';
import { parseNumber } from '../scripts/math.js';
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
 * @description Activity: child sees a bead bar and types the matching number.
 *              The correct answer equals the `count` attribute.
 *
 * @attr {number}  count    - Number of beads shown (1–19); also the correct answer.
 * @attr {boolean} no-reset - When present, the "↺ Pokušaj ponovo" button is hidden.
 *
 * @example
 * <bead-count-input count="5"></bead-count-input>
 */
class BeadCountInput extends ActivityElement {
  _init() {
    this._count = this._intAttr('count', 1, 19, 1);
    this._noReset = this.hasAttribute('no-reset');
  }

  // ── Actions ────────────────────────────────────────────────────────────

  _check(rawValue) {
    const value = parseNumber(rawValue);
    if (value === null) {
      this._setFeedback('retry', 'emptyMsg');
    } else if (value === this._count) {
      this._setFeedback('success', 'correctMsg', this._count);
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

  _render() {
    const { _count: count, _locked: locked, _noReset: noReset } = this;
    const str = t();

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${buttonCSS}
        ${numberInputCSS}
        ${feedbackCSS}
        ${srOnlyCSS}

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

        /* Button row: Proveri and Pokušaj ponovo have the same width */
        .btn-row {
          display: flex;
          gap: var(--space-3);
          width: 100%;
        }
        .btn-row button { flex: 1; padding: 0; }
      </style>

      <div class="stage">
        <bead-bar count="${count}"></bead-bar>

        <form novalidate>
          <label>
            <span class="sr-only">${str.writeNum}</span>
            <input type="number" inputmode="numeric" min="1" max="19"
                   aria-label="${str.howMany}" ${locked ? 'disabled' : ''}>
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

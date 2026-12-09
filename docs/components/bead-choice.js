import './bead-bar.js';
import { t } from '../scripts/i18n.js';
import { stageCSS, buttonCSS, feedbackCSS } from '../scripts/component-styles.js';
import { ActivityElement } from './base-elements.js';

/**
 * @element bead-choice
 * @description Activity: child sees a bead bar and taps the matching number
 *              from three choices. Dispatches CustomEvent('solved') on correct answer.
 *
 * @attr {number}  count    - Number represented by the bead bar (1–19); also the correct answer.
 * @attr {string}  options  - Comma-separated list of numbers to show as choices, e.g. "5,15,6".
 * @attr {boolean} no-reset - When present, the "↺ Pokušaj ponovo" button is hidden.
 *
 * @example
 * <bead-choice count="15" options="5,15,16"></bead-choice>
 */
class BeadChoice extends ActivityElement {
  _init() {
    this._count   = this._intAttr('count', 1, 19, 1);
    this._options = (this.getAttribute('options') || '')
      .split(',')
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !Number.isNaN(n));
    this._noReset = this.hasAttribute('no-reset');
  }

  // ── Actions ────────────────────────────────────────────────────────────

  _choose(value) {
    if (this._locked) return;
    if (value === this._count) {
      this._setFeedback('success', 'correctMsg', this._count);
      this._markSolved();
      return;
    }
    this._setFeedback('retry', 'retryMsg');
    this._render();
  }

  _reset() {
    this._locked = false;
    this._clearFeedback();
    this._render();
  }

  // ── View ───────────────────────────────────────────────────────────────

  _render() {
    const { _count: count, _options: options, _locked: locked,
            _noReset: noReset, _msgType: msgType } = this;
    const str = t();

    const optionButtons = options.map((opt) => {
      const correct = locked && opt === count ? ' btn-option--correct' : '';
      return `<button class="btn-option${correct}" data-value="${opt}" ${locked ? 'disabled' : ''}>${opt}</button>`;
    }).join('');

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${buttonCSS}
        ${feedbackCSS}

        .options {
          display: flex;
          gap: var(--space-4);
          flex-wrap: wrap;
          justify-content: center;
        }

        .btn-option {
          min-width: 4.5rem;
          height: var(--touch-target);
          padding: 0 var(--space-3);
          font-size: clamp(1.4rem, 4vw, 2rem);
          background: var(--color-surface);
          border: 2px solid var(--color-border);
          color: var(--color-text);
          box-shadow: var(--shadow-card);
        }
        .btn-option:hover:not(:disabled) {
          background: var(--color-primary-soft);
          border-color: var(--color-primary);
          box-shadow: var(--shadow-raised);
        }
        /* The correct answer stays fully visible after solving */
        .btn-option--correct,
        .btn-option--correct:disabled {
          opacity: 1;
          background: var(--color-success-soft);
          border-color: var(--color-success);
          color: var(--color-success);
        }
      </style>

      <div class="stage">
        <bead-bar count="${count}"></bead-bar>

        <div class="options" role="group" aria-label="${str.chooseNum}">
          ${optionButtons}
        </div>

        ${locked || noReset ? '' : `<button class="btn-reset">${str.tryAgain}</button>`}

        <div class="feedback feedback--${msgType}" role="status" aria-live="polite">${this._feedbackHTML()}</div>
      </div>
    `;

    this.shadowRoot.querySelectorAll('.btn-option').forEach((btn) => {
      btn.addEventListener('click', () => this._choose(parseInt(btn.dataset.value, 10)));
    });
    this.shadowRoot.querySelector('.btn-reset')?.addEventListener('click', () => this._reset());
  }
}

customElements.define('bead-choice', BeadChoice);

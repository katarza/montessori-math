import { t } from '../scripts/i18n.js';
import { stageCSS, beadColorsCSS, buttonCSS, feedbackCSS } from '../scripts/component-styles.js';
import { ActivityElement } from './base-elements.js';

/**
 * @element bead-builder
 * @description Activity: child adds beads one by one, then clicks Proveri to check.
 *              Feedback only appears after clicking Proveri, not automatically.
 *              Dispatches CustomEvent('solved') when the correct count is confirmed.
 *
 * @attr {number} target - The number of beads to build (1–10).
 *
 * @example
 * <bead-builder target="4"></bead-builder>
 */
class BeadBuilder extends ActivityElement {
  _init() {
    this._target = this._intAttr('target', 1, 10, 1);
    this._count  = 0;
  }

  // ── Actions ────────────────────────────────────────────────────────────

  _changeCount(delta) {
    if (this._locked) return;
    this._count = Math.max(0, this._count + delta);
    this._clearFeedback();
    this._render();
  }

  _check() {
    if (this._locked) return;
    const diff = this._count - this._target;
    if (diff === 0) {
      this._setFeedback('success', 'bravoMsg', this._target);
      this._markSolved();
      return;
    }
    if (diff > 0) this._setFeedback('retry', 'tooManyMsg', diff);
    else          this._setFeedback('retry', 'needMore', -diff);
    this._render();
  }

  _reset() {
    this._count  = 0;
    this._locked = false;
    this._clearFeedback();
    this._render();
  }

  // ── View ───────────────────────────────────────────────────────────────

  _render() {
    const { _target: target, _count: count, _locked: locked, _msgType: msgType } = this;
    const str = t();
    const trackModifier = msgType ? `bead-track--${msgType}` : '';
    const beads = `<span class="bead bead--${target}" aria-hidden="true"></span>`.repeat(count);

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${buttonCSS}
        ${feedbackCSS}
        ${beadColorsCSS('bead')}

        .target-num {
          font-size: var(--font-size-num);
          font-weight: 800;
          line-height: 1;
          color: var(--color-primary);
          font-variant-numeric: tabular-nums;
          min-width: 2ch;
          text-align: center;
        }

        .bead-track {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: var(--space-1);
          min-height: calc(var(--bead-size) + 16px);
          width: 100%;
          padding: var(--space-3) var(--space-4);
          background: var(--color-surface);
          border: 2px dashed var(--color-border);
          border-radius: var(--radius-lg);
          transition: border-color var(--duration-base) ease,
                      background   var(--duration-base) ease;
        }
        .bead-track--success {
          border-color: var(--color-success);
          border-style: solid;
          background: var(--color-success-soft);
        }
        .bead-track--retry {
          border-color: var(--color-retry);
          border-style: solid;
          background: var(--color-retry-soft);
        }

        .bead {
          width:  var(--bead-size);
          height: var(--bead-size);
          border-radius: 50%;
          flex-shrink: 0;
          animation: pop var(--duration-slow) var(--ease-bounce);
        }
        @keyframes pop {
          from { transform: scale(0.2); opacity: 0; }
          to   { transform: scale(1);   opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) { .bead { animation: none; } }

        .controls, .actions {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: var(--space-3);
        }
        .controls { gap: var(--space-4); }

        .btn-add, .btn-remove {
          width:  var(--touch-target);
          height: var(--touch-target);
          font-size: 1.75rem;
        }
        .btn-add {
          background: var(--color-primary);
          color: var(--color-on-primary);
          box-shadow: 0 4px 14px rgb(var(--color-primary-rgb) / 0.35);
        }
        .btn-add:hover:not(:disabled) { background: var(--color-primary-dk); }
        .btn-remove {
          background: var(--color-surface);
          border: 2px solid var(--color-border);
          color: var(--color-text-muted);
        }
        .btn-remove:hover:not(:disabled) { background: var(--color-border); }
      </style>

      <div class="stage">
        <span class="target-num" aria-hidden="true">${target}</span>

        <div class="bead-track ${trackModifier}" role="img" aria-label="${count} / ${target}">
          ${beads}
        </div>

        <div class="controls">
          <button class="btn-remove" ${count === 0 || locked ? 'disabled' : ''}
                  aria-label="${str.removeBead}">−</button>
          <button class="btn-add" ${locked ? 'disabled' : ''}
                  aria-label="${str.addBead}">+</button>
        </div>

        <div class="actions">
          <button class="btn-check" ${locked ? 'disabled' : ''}>${str.check}</button>
          ${locked ? '' : `<button class="btn-reset">${str.tryAgain}</button>`}
        </div>

        <div class="feedback feedback--${msgType}" aria-live="polite">${this._feedbackHTML()}</div>
      </div>
    `;

    const $ = (sel) => this.shadowRoot.querySelector(sel);
    $('.btn-add').addEventListener('click', () => this._changeCount(+1));
    $('.btn-remove').addEventListener('click', () => this._changeCount(-1));
    $('.btn-check').addEventListener('click', () => this._check());
    $('.btn-reset')?.addEventListener('click', () => this._reset());
  }
}

customElements.define('bead-builder', BeadBuilder);

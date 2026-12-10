import { t } from '../scripts/i18n.js';
import { placeValue } from '../scripts/math.js';
import {
  stageCSS,
  buttonCSS,
  feedbackCSS,
  srOnlyCSS,
  columnsCSS,
} from '../scripts/component-styles.js';
import { numberCardHTML, placeValueCSS } from '../scripts/place-value.js';
import { ActivityElement } from './base-elements.js';

/** Each column has 9 stamps (a number up to 99). */
const ROWS = 9;
const rows = Array.from({ length: ROWS }, (_, i) => i + 1);

/**
 * @element stamp-color
 * @description Activity (workbook p. 47 "oboj markice odgovarajućom bojom"): a number
 *   and two columns of empty stamps, "10" and "1", nine of each. The child colors
 *   the stamps from the top: a tap on the 3rd stamp of a column colors stamps 1–3
 *   (blue for tens, green for units); a tap on the last colored one takes it back.
 *   "Proveri": right when the colored stamps show the number.
 *
 * @attr {number} n - The number to show (1–99).
 *
 * @example
 * <stamp-color n="53"></stamp-color>
 */
class StampColor extends ActivityElement {
  /** Two columns on a computer: stamps left, number + buttons right (9 rows don't fit a laptop otherwise). */
  static wide = true;

  _init() {
    this._n = this._intAttr('n', 1, 99, 1);
    this._resetColors();
  }

  _resetColors() {
    this._colored = { ten: 0, unit: 0 }; // colored stamps per column, from the top
  }

  // ── Actions ────────────────────────────────────────────────────────────

  /** Colors the stamps of a column down to `row`; tapping the last colored one uncolors it. */
  _color(kind, row) {
    if (this._locked) return;
    this._colored[kind] = this._colored[kind] === row ? row - 1 : row;
    this._clearFeedback();
    this._updateStamps();
  }

  _check() {
    const { tens, units } = placeValue(this._n);
    if (this._colored.ten !== tens || this._colored.unit !== units) {
      this._setFeedback('retry', 'stampsCountMsg');
      this._updateFeedback();
      return;
    }
    this._setFeedback('success', 'pvCorrectMsg', tens, units, this._n);
    this._markSolved();
  }

  _reset() {
    this._locked = false;
    this._resetColors();
    this._clearFeedback();
    this._render();
  }

  // ── View ───────────────────────────────────────────────────────────────

  /** Colors the stamps in place (no re-render, focus stays on the tapped stamp). */
  _updateStamps() {
    this.shadowRoot.querySelectorAll('.cell').forEach((cell) => {
      const on = Number(cell.dataset.row) <= this._colored[cell.dataset.kind];
      cell.classList.toggle(`stamp--${cell.dataset.kind}`, on);
      cell.setAttribute('aria-pressed', on);
      cell.disabled = this._locked;
    });
    this._updateFeedback();
  }

  _cellHTML(kind, row, str) {
    const value = kind === 'ten' ? 10 : 1;
    return `<button type="button" class="cell stamp" data-kind="${kind}" data-row="${row}"
                    aria-label="${str.stampCell(value, row)}">${value}</button>`;
  }

  _render() {
    const str = t();
    const locked = this._locked;
    const grid = rows
      .map((row) => this._cellHTML('ten', row, str) + this._cellHTML('unit', row, str))
      .join('');

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${buttonCSS}
        ${feedbackCSS}
        ${srOnlyCSS}
        ${placeValueCSS}
        ${columnsCSS}

        .stage { gap: var(--space-3); }
        /* order -1: on a phone (one column) the number stays above the stamps */
        .card { font-size: clamp(2rem, 7vw, 2.75rem); order: -1; }

        /* 9 rows of two stamps; uncolored stamps are white with a grey number */
        .grid { display: grid; grid-template-columns: repeat(2, 4.5rem); gap: 3px; }
        button.cell {
          width: 100%;
          height: auto;
          min-height: 48px;
          font-family: inherit;
          font-size: 1.1rem;
          border-radius: var(--radius-sm);
          border: 2px solid var(--color-border);
          background: var(--color-surface);
          color: var(--color-text-muted);
          cursor: pointer;
          transition: background var(--duration-fast) ease, color var(--duration-fast) ease;
        }
        button.cell.stamp--ten, button.cell.stamp--unit {
          color: var(--color-on-primary);
          border-color: transparent;
        }
        button.cell:active { transform: none; }
        button.cell:disabled { opacity: 1; cursor: default; }
        button.cell:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 2px; }

        .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); }
        .actions button { padding: 0 var(--space-3); white-space: nowrap; }
        @media (prefers-reduced-motion: reduce) { button.cell { transition: none; } }
      </style>

      <div class="stage">
        <div class="columns">
          <div class="col">
            <div class="grid" role="group" aria-label="${str.pvStampsHead}">${grid}</div>
          </div>
          <div class="col">
            ${numberCardHTML(this._n)}
            <span class="sr-only">${this._n}</span>
            <div class="actions">
              <button type="button" class="btn-check" ${locked ? 'disabled' : ''}>${str.check}</button>
              ${locked ? '' : `<button type="button" class="btn-reset">${str.tryAgain}</button>`}
            </div>
            ${this._feedbackRegion()}
          </div>
        </div>
      </div>
    `;

    const root = this.shadowRoot;
    this._updateStamps();
    root.querySelectorAll('.cell').forEach((cell) => {
      cell.addEventListener('click', () =>
        this._color(cell.dataset.kind, Number(cell.dataset.row)),
      );
    });
    root.querySelector('.btn-check').addEventListener('click', () => this._check());
    root.querySelector('.btn-reset')?.addEventListener('click', () => this._reset());
  }
}

customElements.define('stamp-color', StampColor);

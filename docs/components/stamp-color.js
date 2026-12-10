import { t } from '../scripts/i18n.js';
import { placeValue } from '../scripts/math.js';
import {
  stageCSS,
  buttonCSS,
  feedbackCSS,
  srOnlyCSS,
  columnsCSS,
} from '../scripts/component-styles.js';
import {
  numberCardHTML,
  placeValueCSS,
  stampGridHTML,
  stampGridCSS,
  paintStampCells,
  tapStamp,
} from '../scripts/place-value.js';
import { ActivityElement } from './base-elements.js';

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
    this._colored[kind] = tapStamp(this._colored[kind], row);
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
    paintStampCells(this.shadowRoot.querySelectorAll('.cell'), this._colored, this._locked);
    this._updateFeedback();
  }

  _render() {
    const str = t();
    const locked = this._locked;
    const grid = stampGridHTML(str.stampCell);

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${buttonCSS}
        ${feedbackCSS}
        ${srOnlyCSS}
        ${placeValueCSS}
        ${columnsCSS}
        ${stampGridCSS}

        .stage { gap: var(--space-3); }
        /* order -1: on a phone (one column) the number stays above the stamps */
        .card { font-size: clamp(2rem, 7vw, 2.75rem); order: -1; }

        .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); }
        .actions button { padding: 0 var(--space-3); white-space: nowrap; }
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

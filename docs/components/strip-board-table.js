import { t } from '../scripts/i18n.js';
import { add } from '../scripts/math.js';
import { stageCSS, buttonCSS, numberInputCSS, feedbackCSS, srOnlyCSS } from '../scripts/component-styles.js';
import { ActivityElement } from './base-elements.js';
import { mountStripBoard } from './strip-board.js';

/**
 * @element strip-board-table
 * @description Activity: one addition table from the workbook ("a + 1 … a + 9",
 *   in the workbook's order). The child writes all results. When an input gets
 *   focus, the blue and red strips of that sum slide onto the strip board, so the
 *   child can read the result where the red strip ends.
 *   "Proveri" checks every filled row: correct rows turn green and lock, wrong rows
 *   turn orange and keep their value so the child can fix them.
 *   Dispatches CustomEvent('solved') when all rows are correct.
 *
 * @attr {number} a     - First addend of the whole table (1–9).
 * @attr {string} order - Second addends in workbook order, e.g. "6,9,4,8,5,2,7,3,1".
 *
 * @example
 * <strip-board-table a="1" order="6,9,4,8,5,2,7,3,1"></strip-board-table>
 */
class StripBoardTable extends ActivityElement {
  _init() {
    this._a     = this._intAttr('a', 1, 9, 1);
    this._order = (this.getAttribute('order') || '')
      .split(',')
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => n >= 1 && n <= 9);
    this._values  = this._order.map(() => '');  // what the child typed per row
    this._correct = new Set();                   // row indexes solved
    this._wrong   = new Set();                   // row indexes checked and wrong
    this._active  = 0;                           // row shown on the board
  }

  // ── Actions ────────────────────────────────────────────────────────────

  /** Shows the strips of row i on the board (animated). */
  _activate(i) {
    if (i === this._active) return;             // already on the board
    this._active = i;
    this._showActiveOnBoard();
    this._board.replay();
  }

  _check() {
    this._order.forEach((b, i) => {
      if (this._correct.has(i)) return;
      const value = parseInt(this._values[i], 10);
      this._wrong.delete(i);
      if (Number.isNaN(value)) return;           // empty row: not checked yet
      if (value === add(this._a, b)) this._correct.add(i);
      else this._wrong.add(i);
    });

    if (this._correct.size === this._order.length) {
      this._setFeedback('success', 'tableDoneMsg', this._a);
      this._markSolved();
      return;
    }
    if (this._wrong.size > 0)         this._setFeedback('retry', 'tableRetryMsg');
    else if (this._correct.size > 0)  this._setFeedback('success', 'tableKeepGoing');
    else                              this._setFeedback('retry', 'emptyMsg');

    this._render();
    this._focusRow(this._firstOpenRow());
  }

  /** "↺ Pokušaj ponovo": clears the wrong answers, keeps the correct ones. */
  _reset() {
    this._wrong.forEach((i) => { this._values[i] = ''; });
    this._wrong.clear();
    this._clearFeedback();
    this._render();
    this._focusRow(this._firstOpenRow());
  }

  /** First wrong row, otherwise first empty unsolved row. */
  _firstOpenRow() {
    const wrong = [...this._wrong].sort((x, y) => x - y)[0];
    if (wrong !== undefined) return wrong;
    return this._order.findIndex((_, i) => !this._correct.has(i));
  }

  _focusRow(i) {
    if (i >= 0) this.shadowRoot.querySelector(`input[data-row="${i}"]`)?.focus();
  }

  // ── View ───────────────────────────────────────────────────────────────

  _showActiveOnBoard() {
    this._board.setAttribute('blue', this._a);
    this._board.setAttribute('red', this._order[this._active] ?? 0);
    this._board.toggleAttribute('highlight', this._correct.has(this._active));
  }

  _row(b, i, str) {
    const state = this._correct.has(i) ? 'row--correct' : this._wrong.has(i) ? 'row--retry' : '';
    const done  = this._correct.has(i) || this._locked;
    return `
      <label class="row ${state}">
        <span class="row__eq" aria-hidden="true">${this._a} + ${b} =</span>
        <span class="sr-only">${str.addInputLabel(this._a, b)}</span>
        <input type="number" inputmode="numeric" min="2" max="18" data-row="${i}"
               value="${this._values[i]}" ${done ? 'disabled' : ''}>
      </label>`;
  }

  _render() {
    const str      = t();
    const locked   = this._locked;
    const previous = this.shadowRoot.querySelector('strip-board');

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${buttonCSS}
        ${numberInputCSS}
        ${feedbackCSS}
        ${srOnlyCSS}

        .stage { padding-inline: var(--space-4); }

        .rows {
          width: 100%;
          display: grid;
          /* 2 columns on phones, 3 on tablets (like the workbook columns) */
          grid-template-columns: repeat(auto-fit, minmax(8.25rem, 1fr));
          gap: var(--space-2) var(--space-3);
        }
        .row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-1);
          padding: var(--space-1);
          border-radius: var(--radius-md);
          transition: background var(--duration-base) ease;
        }
        .row__eq {
          font-size: clamp(1.25rem, 4vw, 1.6rem);
          font-weight: 800;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
          color: var(--color-text);
        }
        input[type="number"] { width: 3.25rem; font-size: clamp(1.25rem, 4vw, 1.75rem); }

        .row--correct { background: var(--color-success-soft); }
        .row--correct input:disabled {
          background: var(--color-success-soft);
          border-color: var(--color-success);
          color: var(--color-success);
        }
        .row--retry { background: var(--color-retry-soft); }
        .row--retry input { border-color: var(--color-retry); }

        .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); }
      </style>

      <form class="stage" novalidate>
        <span class="board-slot"></span>
        <div class="rows">${this._order.map((b, i) => this._row(b, i, str)).join('')}</div>
        ${locked ? '' : `
        <div class="actions">
          <button type="submit" class="btn-check">${str.check}</button>
          <button type="button" class="btn-reset">${str.tryAgain}</button>
        </div>`}
        <div class="feedback feedback--${this._msgType}" role="status" aria-live="polite">${this._feedbackHTML()}</div>
      </form>
    `;

    const root = this.shadowRoot;
    this._board = mountStripBoard(root.querySelector('.board-slot'), previous);
    this._showActiveOnBoard();

    root.querySelectorAll('input[data-row]').forEach((input) => {
      const i = Number(input.dataset.row);
      input.addEventListener('focus', () => this._activate(i));
      input.addEventListener('input', () => { this._values[i] = input.value; });
    });
    root.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); this._check(); });
    root.querySelector('.btn-reset')?.addEventListener('click', () => this._reset());
  }
}

customElements.define('strip-board-table', StripBoardTable);

import { t } from '../scripts/i18n.js';
import { add, parseNumber } from '../scripts/math.js';
import {
  stageCSS,
  buttonCSS,
  numberInputCSS,
  feedbackCSS,
  srOnlyCSS,
} from '../scripts/component-styles.js';
import { ActivityElement } from './base-elements.js';

/** The table goes from 1 to 9 in both directions. */
const SIZE = 9;
const numbers = Array.from({ length: SIZE }, (_, i) => i + 1);

/**
 * @element add-grid
 * @description Activity (workbook "Tabele sabiranja", p. 38): the 9 × 9 addition
 *   table — red row heads (first addend), blue column heads (second addend). One
 *   task fills one row: the active cell is marked (with its row and column heads),
 *   and the child writes the sum in a big field under the table ("7 + 5 = ?").
 *   A right sum fills the cell and moves on to the next empty cell of the row;
 *   a tap on a cell of the row chooses it. Rows above are already filled.
 *   Dispatches 'solved' when the whole row is filled.
 *
 * @attr {number} row   - The row to fill (1–9).
 * @attr {string} given - Cells already filled as workbook examples, as pairs
 *                        "row,column,…", e.g. "1,1,1,3,1,7,7,5" = 1+1, 1+3, 1+7, 7+5.
 *
 * @example
 * <add-grid row="1" given="1,1,1,3,1,7,7,5"></add-grid>
 */
class AddGrid extends ActivityElement {
  _init() {
    this._row = this._intAttr('row', 1, SIZE, 1);
    const pairs = this._intListAttr('given', 1, SIZE);
    this._given = new Set();
    for (let i = 0; i + 1 < pairs.length; i += 2) this._given.add(`${pairs[i]},${pairs[i + 1]}`);
    this._resetRow();
  }

  _resetRow() {
    this._done = new Set(); // columns of the active row the child filled
    this._col = this._nextOpen(0);
  }

  /** Columns of the active row the child has to fill (examples are already there). */
  get _open() {
    return numbers.filter((c) => !this._given.has(`${this._row},${c}`) && !this._done.has(c));
  }

  /** First open column after `after` (wrapping around), or 0 when the row is full. */
  _nextOpen(after) {
    const open = this._open;
    return open.find((c) => c > after) ?? open[0] ?? 0;
  }

  // ── Actions ────────────────────────────────────────────────────────────

  _choose(col) {
    if (this._locked || !this._open.includes(col)) return;
    this._col = col;
    this._clearFeedback();
    this._render();
    this._focusInput();
  }

  _check(raw) {
    const value = parseNumber(raw);
    if (value === null) {
      this._setFeedback('retry', 'emptyMsg');
      this._updateFeedback();
      return;
    }
    if (value !== add(this._row, this._col)) {
      this._setFeedback('retry', 'retryMsg');
      this._updateFeedback();
      this.shadowRoot.querySelector('input')?.select();
      return;
    }
    this._done.add(this._col);
    if (this._open.length === 0) {
      this._setFeedback('success', 'gridRowDoneMsg', this._row);
      this._markSolved();
      return;
    }
    this._setFeedback('success', 'addCorrectMsg', this._row, this._col);
    this._col = this._nextOpen(this._col);
    this._render();
    this._focusInput();
  }

  _reset() {
    this._locked = false;
    this._resetRow();
    this._clearFeedback();
    this._render();
    this._focusInput();
  }

  _focusInput() {
    this.shadowRoot.querySelector('input')?.focus();
  }

  // ── View ───────────────────────────────────────────────────────────────

  /** Is the sum in cell (r, c) shown? Rows above, examples and what the child filled. */
  _shown(r, c) {
    return r < this._row || this._given.has(`${r},${c}`) || (r === this._row && this._done.has(c));
  }

  _cellHTML(r, c, str) {
    const active = r === this._row && c === this._col && !this._locked;
    const cls = [
      'cell',
      r === this._row ? 'cell--row' : '',
      this._given.has(`${r},${c}`) ? 'cell--given' : '',
      r === this._row && this._done.has(c) ? 'cell--done' : '',
      active ? 'cell--active' : '',
    ].join(' ');
    const value = this._shown(r, c) ? add(r, c) : '';
    // Open cells of the active row are buttons: a tap chooses that sum
    if (r === this._row && !this._locked && this._open.includes(c)) {
      return `<button type="button" class="${cls}" data-col="${c}"
                      aria-label="${str.addInputLabel(r, c)}" aria-pressed="${active}">${value}</button>`;
    }
    return `<span class="${cls}">${value}</span>`;
  }

  _render() {
    const str = t();
    const locked = this._locked;
    const head = (cls, n, on) => `<span class="head ${cls} ${on ? 'head--on' : ''}">${n}</span>`;
    const colHeads = numbers.map((c) => head('head--col', c, c === this._col && !locked)).join('');
    const rows = numbers
      .map(
        (r) =>
          head('head--row', r, r === this._row) +
          numbers.map((c) => this._cellHTML(r, c, str)).join(''),
      )
      .join('');

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${buttonCSS}
        ${numberInputCSS}
        ${feedbackCSS}
        ${srOnlyCSS}

        /* 10 columns (heads + 9) fit a 360px phone */
        .stage { --cell: clamp(28px, 8.2vw, 44px); gap: var(--space-3); padding-inline: var(--space-2); }

        .grid {
          display: grid;
          grid-template-columns: repeat(${SIZE + 1}, var(--cell));
          grid-auto-rows: var(--cell);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-sm);
          overflow: hidden;
          font-variant-numeric: tabular-nums;
        }
        .corner, .head, .cell {
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: clamp(0.8rem, 3vw, 1.15rem);
          font-weight: 800;
          box-sizing: border-box;
        }
        .corner { color: var(--color-text-muted); }
        /* Heads like the workbook: blue second addend on top, red first addend on the left */
        .head { color: var(--strip-label); }
        .head--col { background: var(--strip-blue); }
        .head--row { background: var(--strip-red); }
        .head--on { box-shadow: inset 0 0 0 3px var(--strip-label); }

        .cell {
          border-right: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
          background: var(--color-surface);
          color: var(--color-text);
          font-family: inherit;
          padding: 0;
        }
        .cell--row { background: var(--color-primary-soft); }
        .cell--given { color: var(--color-text-muted); }
        .cell--done { background: var(--color-success-soft); color: var(--color-success); animation: pop var(--duration-base) var(--ease-bounce); }
        /* Cells stay square: no pill shape or press effect from buttonCSS */
        button.cell { border-top: none; border-left: none; border-radius: 0; cursor: pointer; }
        button.cell:active { transform: none; }
        .cell--active { box-shadow: inset 0 0 0 3px var(--color-primary); }
        button.cell:focus-visible { outline: 3px solid var(--color-focus); outline-offset: -3px; }
        @keyframes pop { from { transform: scale(0.6); } to { transform: none; } }

        form { display: flex; flex-direction: column; align-items: center; gap: var(--space-3); }
        .equation {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: clamp(1.6rem, 6vw, 2.25rem);
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }
        input[type="number"] { width: 4.5rem; }
        .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); }
        .actions button { padding: 0 var(--space-3); white-space: nowrap; }

        @media (prefers-reduced-motion: reduce) { .cell--done { animation: none; } }
      </style>

      <div class="stage">
        <div class="grid" role="img" aria-label="${str.gridLabel}">
          <span class="corner" aria-hidden="true">+</span>${colHeads}${rows}
        </div>

        ${
          locked
            ? ''
            : `<form novalidate>
          <label class="equation">
            <span aria-hidden="true">${this._row} + ${this._col} =</span>
            <span class="sr-only">${str.addInputLabel(this._row, this._col)}</span>
            <input type="number" inputmode="numeric" min="2" max="18">
          </label>
          <div class="actions">
            <button type="submit" class="btn-check">${str.check}</button>
            <button type="button" class="btn-reset">${str.tryAgain}</button>
          </div>
        </form>`
        }

        ${this._feedbackRegion()}
      </div>
    `;

    const root = this.shadowRoot;
    root.querySelectorAll('button.cell').forEach((cell) => {
      cell.addEventListener('click', () => this._choose(Number(cell.dataset.col)));
    });
    const form = root.querySelector('form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      this._check(form.querySelector('input').value);
    });
    root.querySelector('.btn-reset')?.addEventListener('click', () => this._reset());
  }
}

customElements.define('add-grid', AddGrid);

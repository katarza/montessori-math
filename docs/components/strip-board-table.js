import { t } from '../scripts/i18n.js';
import { add, subtract, parseNumber } from '../scripts/math.js';
import {
  stageCSS,
  buttonCSS,
  numberInputCSS,
  feedbackCSS,
  srOnlyCSS,
} from '../scripts/component-styles.js';
import { ActivityElement } from './base-elements.js';
import { mountStripBoard } from './strip-board.js';

/** Addition table or subtraction table (same rows, other sign, other board). */
const OPERATIONS = {
  plus: { sign: '+', calc: add, maxFirst: 9, labelKey: 'addInputLabel' },
  minus: { sign: '−', calc: subtract, maxFirst: 18, labelKey: 'subInputLabel' },
};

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
 *   With op="minus" it is a subtraction table (workbook p. 32–35): the board has
 *   as many fields as the row's minuend and the blue strip of the subtrahend at its end.
 *
 * @attr {number} a      - First number of every row (addition 1–9, subtraction 1–18).
 * @attr {string} firsts - Instead of `a`: one first number per row, for mixed columns
 *                         (e.g. "9,6,16" with order="4,6,8" = 9−4, 6−6, 16−8).
 * @attr {string} order  - Second numbers in workbook order, e.g. "6,9,4,8,5,2,7,3,1".
 * @attr {string} op     - 'minus' for subtraction; addition otherwise.
 * @attr {boolean} no-board - Without the strip board ("izračunaj napamet", lesson-010).
 *
 * @example
 * <strip-board-table a="1" order="6,9,4,8,5,2,7,3,1"></strip-board-table>
 * <strip-board-table op="minus" a="11" order="7,4,9,2,5,3,8,9,6"></strip-board-table>
 */
class StripBoardTable extends ActivityElement {
  _init() {
    const op = this.getAttribute('op') ?? '';
    this._op = Object.hasOwn(OPERATIONS, op) ? OPERATIONS[op] : OPERATIONS.plus;
    this._minus = this._op === OPERATIONS.minus;
    this._a = this._intAttr('a', 1, this._op.maxFirst, 1);
    const order = this._intListAttr('order', 1, 9);
    const firsts = this._intListAttr('firsts', 1, this._op.maxFirst);
    // First number of each row; a subtraction never takes more than there is.
    this._rows = order.map((second, i) => {
      const first = firsts[i] ?? this._a;
      return { first, second: this._minus ? Math.min(second, first) : second };
    });
    this._mixed = firsts.length > 0;
    this._withBoard = !this.hasAttribute('no-board');
    this._values = this._rows.map(() => ''); // what the child typed per row
    this._correct = new Set(); // row indexes solved
    this._wrong = new Set(); // row indexes checked and wrong
    this._active = 0; // row shown on the board
  }

  // ── Actions ────────────────────────────────────────────────────────────

  /** Shows the strips of row i on the board (animated). */
  _activate(i) {
    if (i === this._active || !this._board) return; // already on the board / no board
    this._active = i;
    this._showActiveOnBoard();
    this._board.replay();
  }

  _check() {
    this._rows.forEach(({ first, second }, i) => {
      if (this._correct.has(i)) return;
      const value = parseNumber(this._values[i]);
      this._wrong.delete(i);
      if (value === null) return; // empty row: not checked yet
      if (value === this._op.calc(first, second)) this._correct.add(i);
      else this._wrong.add(i);
    });

    if (this._correct.size === this._rows.length) {
      // "Tabela sabiranja sa 3" only fits an addition table with one first addend
      if (this._minus || this._mixed) this._setFeedback('success', 'tableAllDoneMsg');
      else this._setFeedback('success', 'tableDoneMsg', this._a);
      this._markSolved();
      return;
    }
    if (this._wrong.size > 0) this._setFeedback('retry', 'tableRetryMsg');
    else if (this._correct.size > 0) this._setFeedback('success', 'tableKeepGoing');
    else this._setFeedback('retry', 'emptyMsg');

    this._render();
    this._focusRow(this._firstOpenRow());
  }

  /** "↺ Pokušaj ponovo": clears the wrong answers, keeps the correct ones. */
  _reset() {
    this._wrong.forEach((i) => {
      this._values[i] = '';
    });
    this._wrong.clear();
    this._clearFeedback();
    this._render();
    this._focusRow(this._firstOpenRow());
  }

  /** First wrong row, otherwise first empty unsolved row. */
  _firstOpenRow() {
    const wrong = [...this._wrong].sort((x, y) => x - y)[0];
    if (wrong !== undefined) return wrong;
    return this._rows.findIndex((_, i) => !this._correct.has(i));
  }

  _focusRow(i) {
    if (i >= 0) this.shadowRoot.querySelector(`input[data-row="${i}"]`)?.focus();
  }

  // ── View ───────────────────────────────────────────────────────────────

  _showActiveOnBoard() {
    if (!this._board) return;
    const { first, second } = this._rows[this._active] ?? { first: 0, second: 0 };
    if (this._minus) {
      // Board of `first` fields, blue strip (subtrahend) at its end
      this._board.setAttribute('op', 'minus');
      this._board.setAttribute('total', first);
      this._board.setAttribute('blue', second);
    } else {
      this._board.setAttribute('blue', first);
      this._board.setAttribute('red', second);
    }
    this._board.toggleAttribute('highlight', this._correct.has(this._active));
  }

  _row({ first, second }, i, str) {
    const state = this._correct.has(i) ? 'row--correct' : this._wrong.has(i) ? 'row--retry' : '';
    const done = this._correct.has(i) || this._locked;
    return `
      <label class="row ${state}">
        <span class="row__eq" aria-hidden="true">${first} ${this._op.sign} ${second} =</span>
        <span class="sr-only">${str[this._op.labelKey](first, second)}</span>
        <input type="number" inputmode="numeric" min="0" max="18" data-row="${i}"
               value="${this._values[i]}" ${done ? 'disabled' : ''}>
      </label>`;
  }

  _render() {
    const str = t();
    const locked = this._locked;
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
        /* Narrower buttons so "Proveri" and "Pokušaj ponovo" share one row on phones */
        .actions button { padding: 0 var(--space-3); white-space: nowrap; }
      </style>

      <form class="stage" novalidate>
        ${this._withBoard ? '<span class="board-slot"></span>' : ''}
        <div class="rows">${this._rows.map((row, i) => this._row(row, i, str)).join('')}</div>
        ${
          locked
            ? ''
            : `
        <div class="actions">
          <button type="submit" class="btn-check">${str.check}</button>
          <button type="button" class="btn-reset">${str.tryAgain}</button>
        </div>`
        }
        ${this._feedbackRegion()}
      </form>
    `;

    const root = this.shadowRoot;
    this._board = this._withBoard
      ? mountStripBoard(root.querySelector('.board-slot'), previous)
      : null;
    this._showActiveOnBoard();

    root.querySelectorAll('input[data-row]').forEach((input) => {
      const i = Number(input.dataset.row);
      input.addEventListener('focus', () => this._activate(i));
      input.addEventListener('input', () => {
        this._values[i] = input.value;
      });
    });
    root.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      this._check();
    });
    root.querySelector('.btn-reset')?.addEventListener('click', () => this._reset());
  }
}

customElements.define('strip-board-table', StripBoardTable);

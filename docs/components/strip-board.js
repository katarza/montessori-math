import { t } from '../scripts/i18n.js';
import { ScriptAwareElement } from './base-elements.js';

/** Number of fields on the board (largest sum: 9 + 9). */
const FIELDS = 18;

/**
 * @element strip-board
 * @description Montessori addition strip board: a row of fields 1–18 with a line
 *   after 10. A blue strip (first addend) starts at field 1, a red strip (second
 *   addend) is joined right after it. The field where the red strip ends is the sum.
 *
 *   Motion shows the operation: strips grow when their length changes, and
 *   `replay()` (or the "▶ Pokaži ponovo" button) lets the blue strip grow first
 *   and then the red strip join it. With prefers-reduced-motion the end state is shown.
 *
 *   Subtraction (`op="minus"`, workbook p. 31): the board has exactly as many
 *   fields as the minuend (`total`; fields keep their size, so the board gets
 *   shorter). The blue strip (subtrahend) lies at the end of the board, and the
 *   last free number on its left is the result. On replay the blue strip grows
 *   to the left from the end.
 *
 * @attr {number}  blue      - Length of the blue strip (0–9).
 * @attr {number}  red       - Length of the red strip (0–9); not used with op="minus".
 * @attr {string}  op        - 'minus' for subtraction; addition otherwise.
 * @attr {number}  total     - Subtraction: the minuend (1–18) = number of fields.
 * @attr {boolean} highlight - When present, the field of the result is highlighted.
 * @cssprop --strip-blue, --strip-red, --strip-label - strip colors (tokens.css)
 *
 * @example
 * <strip-board blue="6" red="5" highlight></strip-board>
 * <strip-board op="minus" total="17" blue="4" highlight></strip-board>
 */
class StripBoard extends ScriptAwareElement {
  static get observedAttributes() {
    return ['blue', 'red', 'highlight', 'op', 'total'];
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._timer);
  }

  attributeChangedCallback() {
    if (this.shadowRoot?.querySelector('.board')) this._update();
  }

  get _blue() {
    return this._intAttr('blue', 0, 9, 0);
  }
  get _red() {
    return this._minus ? 0 : this._intAttr('red', 0, 9, 0);
  }
  get _minus() {
    return this.getAttribute('op') === 'minus';
  }
  /** Number of fields on the board: the minuend for subtraction, 18 for addition. */
  get _total() {
    return this._minus ? this._intAttr('total', 1, FIELDS, FIELDS) : FIELDS;
  }

  /** The field that shows the result: sum, or (subtraction) the last free field. */
  get _resultField() {
    return this._minus ? this._total - this._blue : this._blue + this._red;
  }

  /**
   * Plays the joining animation: blue strip grows from field 1,
   * then the red strip grows right after it.
   */
  replay() {
    const board = this.shadowRoot?.querySelector('.board');
    if (!board) return;
    clearTimeout(this._timer);
    board.classList.add('board--instant'); // collapse without animation…
    board.style.setProperty('--blue', 0);
    board.style.setProperty('--red', 0);
    void board.offsetWidth; // …apply the collapsed state now
    board.classList.remove('board--instant');
    board.classList.add('board--sequence'); // red waits for blue
    this._update();
    this._timer = setTimeout(() => board.classList.remove('board--sequence'), 1200);
  }

  /** Applies the attributes to the existing DOM, so CSS transitions can run. */
  _update() {
    const root = this.shadowRoot;
    const board = root.querySelector('.board');
    const total = this._total;
    const blue = this._minus ? Math.min(this._blue, total) : this._blue;
    const red = this._red;
    const result = this._resultField;

    board.classList.toggle('board--minus', this._minus);
    board.style.setProperty('--blue', blue);
    board.style.setProperty('--red', red);
    board.style.setProperty('--fields', total);
    // Subtraction: only fields 1…minuend are on the board
    for (const selector of ['.num', '.field']) {
      root.querySelectorAll(selector).forEach((cell, i) => {
        cell.classList.toggle('cell--off', i >= total);
        cell.classList.toggle('cell--last', i === total - 1);
      });
    }
    board.setAttribute(
      'aria-label',
      this._minus ? t().boardMinusLabel(total, blue) : t().boardLabel(blue, red),
    );
    for (const [color, length] of [
      ['blue', blue],
      ['red', red],
    ]) {
      const strip = root.querySelector(`.strip--${color}`);
      strip.classList.toggle('strip--empty', length === 0);
      strip.querySelector('.strip__label').textContent = length || '';
    }

    root.querySelectorAll('.num').forEach((cell, i) => {
      cell.classList.toggle('num--sum', this.hasAttribute('highlight') && i + 1 === result);
    });
  }

  _render() {
    const str = t();
    const numbers = Array.from(
      { length: FIELDS },
      (_, i) => `<span class="num${i === 9 ? ' num--ten' : ''}">${i + 1}</span>`,
    ).join('');
    const fields = `<span class="field"></span>`.repeat(FIELDS);

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; width: 100%; }

        /* Fields keep one size: a subtraction board with fewer fields is just shorter */
        .board {
          --fields: ${FIELDS};
          --field: calc(100% / var(--fields));
          width: calc(100% * var(--fields) / ${FIELDS});
          margin-inline: auto;
          transition: width var(--duration-base) var(--ease-out);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-sm);
          overflow: hidden;
          background: var(--color-surface);
        }

        /* Row 1: numbers 1–18 */
        .numbers, .track {
          display: grid;
          grid-template-columns: repeat(var(--fields), 1fr);
        }
        .num {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 2.25rem;
          font-size: clamp(0.7rem, 2.8vw, 1.1rem);
          font-weight: 800;
          font-variant-numeric: tabular-nums;
          color: var(--color-text);
          border-right: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
        }
        .num--sum {
          background: var(--color-success-soft);
          color: var(--color-success);
          animation: sum-pop var(--duration-slow) var(--ease-bounce);
        }
        @keyframes sum-pop {
          0%   { transform: scale(1); }
          50%  { transform: scale(1.35); }
          100% { transform: scale(1); }
        }

        /* Thick line after 10, like on the printed board */
        .num--ten, .field:nth-child(10) { border-right: 3px solid var(--color-text); }

        /* Row 2: the track where the strips lie */
        .track { position: relative; height: clamp(2.75rem, 9vw, 3.75rem); }
        .field { border-right: 1px solid var(--color-border); }

        /* Fields after the minuend are not on a subtraction board; the last field has no line */
        .cell--off { display: none; }
        .num.cell--last, .field.cell--last { border-right: none; }

        .strip {
          position: absolute;
          top: var(--space-1);
          bottom: var(--space-1);
          display: flex;
          align-items: center;
          justify-content: flex-end;
          overflow: hidden;
          border-radius: var(--radius-sm);
          color: var(--strip-label);
          font-weight: 800;
          font-size: clamp(0.9rem, 3.4vw, 1.35rem);
          transition: width var(--duration-slow) var(--ease-out),
                      left  var(--duration-slow) var(--ease-out);
        }
        .strip--blue {
          left: 0;
          width: calc(var(--blue) * var(--field));
          background: var(--strip-blue);
          border: 2px solid var(--strip-blue-edge);
        }
        .strip--red {
          left: calc(var(--blue) * var(--field));
          width: calc(var(--red) * var(--field));
          background: var(--strip-red);
          border: 2px solid var(--strip-red-edge);
        }
        /* ── Subtraction: the blue strip lies at the end of the board, grows to the left ── */
        .board--minus .strip--blue { left: calc((var(--fields) - var(--blue)) * var(--field)); }
        .board--minus .strip--red { display: none; }

        .strip__label { padding-inline: 0.3em; }
        .strip { box-sizing: border-box; box-shadow: inset 0 -3px 0 rgb(0 0 0 / 0.08); }
        .strip--empty { border-width: 0; box-shadow: none; } /* length 0: no leftover outline */

        /* replay(): blue first, then red joins */
        .board--sequence .strip--red {
          transition: left  var(--duration-slow) var(--ease-out),
                      width var(--duration-slow) var(--ease-out) var(--duration-slow);
        }
        .board--instant .strip { transition: none; }

        .btn-replay {
          display: inline-flex;
          align-items: center;
          min-height: 48px;
          margin-top: var(--space-2);
          padding: 0 var(--space-4);
          font-family: inherit;
          font-size: var(--font-size-body);
          font-weight: 700;
          color: var(--color-text-muted);
          background: transparent;
          border: 2px solid var(--color-border);
          border-radius: var(--radius-pill);
          cursor: pointer;
        }
        .btn-replay:hover { background: var(--color-primary-soft); }
        .btn-replay:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 3px; }
        .footer { display: flex; justify-content: center; }

        @media (prefers-reduced-motion: reduce) {
          .board, .strip, .board--sequence .strip--red { transition: none; }
          .num--sum { animation: none; }
        }
      </style>

      <div class="board" role="img">
        <div class="numbers" aria-hidden="true">${numbers}</div>
        <div class="track" aria-hidden="true">
          ${fields}
          <div class="strip strip--blue"><span class="strip__label"></span></div>
          <div class="strip strip--red"><span class="strip__label"></span></div>
        </div>
      </div>
      <div class="footer">
        <button type="button" class="btn-replay" aria-label="${str.replayLabel}">${str.replay}</button>
      </div>
    `;

    this._update();
    this.shadowRoot.querySelector('.btn-replay').addEventListener('click', () => this.replay());

    // Show the joining once when the board first appears (not on script changes).
    if (!this._played) {
      this._played = true;
      requestAnimationFrame(() => this.replay());
    }
  }
}

customElements.define('strip-board', StripBoard);

/**
 * Puts a strip board into `slot`, reusing the board from the previous render if
 * there is one. A parent component calls this after rebuilding its Shadow DOM,
 * so the board keeps its state and does not replay its intro animation.
 * @param {HTMLElement}     slot     - empty placeholder element in the new markup
 * @param {HTMLElement|null} previous - board found before the re-render
 * @returns {HTMLElement} the board
 */
export function mountStripBoard(slot, previous) {
  const board = previous ?? document.createElement('strip-board');
  slot.replaceWith(board);
  return board;
}

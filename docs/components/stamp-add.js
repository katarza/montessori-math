import { t } from '../scripts/i18n.js';
import { add, parseNumber, placeValue } from '../scripts/math.js';
import {
  stageCSS,
  buttonCSS,
  numberInputCSS,
  feedbackCSS,
  srOnlyCSS,
  operatorCSS,
} from '../scripts/component-styles.js';
import {
  placeValueCSS,
  stampGridHTML,
  stampGridCSS,
  paintStampCells,
  tapStamp,
} from '../scripts/place-value.js';
import { ActivityElement } from './base-elements.js';

/** The three numbers of the sum, in reading order: a + b = s. */
const NUMBERS = ['a', 'b', 's'];
const ROW_NAMES = { a: 'tuRowA', b: 'tuRowB', s: 'tuRowSum' };

/**
 * @element stamp-add
 * @description Activity (workbook p. 48 and 54, stamp game): addition with stamps.
 *   Three numbers side by side, a + b = sum, each with its digits on top and two
 *   columns of nine big stamps ("10" | "1") under them:
 *
 *     2 1      2 5      [ ][ ]
 *    [10][1] + [10][1] = [10][1]
 *    [10][1]   [10][1]   [10][1]
 *      …         …         …
 *
 *   The child colors the stamps of both numbers and of the sum by tapping (a tap
 *   colors that stamp and all above it, like stamp-color; a tap on the last colored
 *   one takes it back), then types the sum. With carrying (units make 10 or more)
 *   a sum one ten short — 10 units not exchanged for a ten — and a tens digit one too
 *   small get their own hint, and when solved a "+1" appears over the sum's tens.
 *
 *   On a computer "Proveri" and the message stand to the right; on narrow screens
 *   they go under the sum, and "= sum" may move under "a + b".
 *
 * @attr {number} a - First addend (1–99).
 * @attr {number} b - Second addend (1–99); the sum must stay ≤ 99.
 *
 * @example
 * <stamp-add a="21" b="25"></stamp-add>
 * <stamp-add a="64" b="17"></stamp-add>
 */
class StampAdd extends ActivityElement {
  /** Wider card on computers: the three numbers side by side (read by the sequencer). */
  static wide = true;

  _init() {
    this._a = this._intAttr('a', 1, 98, 1);
    this._b = this._intAttr('b', 1, 99 - this._a, 1);
    this._values = { a: this._a, b: this._b, s: add(this._a, this._b) };
    // Carrying: the units make 10 or more, so 1 ten goes over to the tens
    this._carry = placeValue(this._a).units + placeValue(this._b).units >= 10;
    this._resetColors();
  }

  _resetColors() {
    // Colored stamps per number and column, counted from the top
    this._colored = Object.fromEntries(NUMBERS.map((n) => [n, { ten: 0, unit: 0 }]));
  }

  /** The number a grid shows now: colored tens × 10 + colored units. */
  _shown(number) {
    const { ten, unit } = this._colored[number];
    return ten * 10 + unit;
  }

  // ── Actions ────────────────────────────────────────────────────────────

  _color(cell) {
    if (this._locked) return;
    const colored = this._colored[cell.dataset.group];
    const kind = cell.dataset.kind;
    colored[kind] = tapStamp(colored[kind], Number(cell.dataset.row));
    this._clearFeedback();
    this._updateStamps();
  }

  /** A typed digit; an empty optional field (a sum without tens) counts as 0. */
  _typed(input) {
    const value = parseNumber(input.value);
    return value === null && 'optional' in input.dataset ? 0 : value;
  }

  _check() {
    const root = this.shadowRoot;
    const inputs = [...root.querySelectorAll('input')];
    if (inputs.some((i) => this._typed(i) === null)) {
      this._setFeedback('retry', 'emptyMsg');
      this._updateFeedback();
      return;
    }
    const wrong = NUMBERS.find((n) => this._shown(n) !== this._values[n]);
    if (wrong) {
      // The sum colored one ten short: the 10 units were not exchanged for a ten
      const forgotCarry = this._carry && wrong === 's' && this._shown('s') === this._values.s - 10;
      this._setFeedback('retry', forgotCarry ? 'carryMsg' : 'stampsCountMsg');
      this._updateFeedback();
      root.querySelector(`.cell[data-group="${wrong}"]`).focus();
      return;
    }
    const wrongInput = inputs.find((i) => this._typed(i) !== Number(i.dataset.expected));
    if (wrongInput) {
      // The tens digit exactly one too small: the carried ten was forgotten
      const forgotCarry =
        this._carry &&
        wrongInput.name === 's-ten' &&
        this._typed(wrongInput) === Number(wrongInput.dataset.expected) - 1;
      this._setFeedback('retry', forgotCarry ? 'carryMsg' : 'retryMsg');
      this._updateFeedback();
      wrongInput.focus();
      return;
    }
    const key = this._carry ? 'carryCorrectMsg' : 'addCorrectMsg';
    this._setFeedback('success', key, this._a, this._b, this._values.s);
    this._markSolved();
  }

  _reset() {
    this._locked = false;
    this._resetColors();
    this._clearFeedback();
    this.shadowRoot.querySelectorAll('input').forEach((i) => {
      i.value = '';
    });
    this._render();
  }

  // ── View ───────────────────────────────────────────────────────────────

  /** Colors the stamps in place (no re-render: typed digits and focus stay). */
  _updateStamps() {
    NUMBERS.forEach((n) => {
      const cells = this.shadowRoot.querySelectorAll(`.cell[data-group="${n}"]`);
      paintStampCells(cells, this._colored[n], this._locked);
    });
    this._updateFeedback();
  }

  /** Digits over the stamp columns: tens over "10", units over "1". */
  _digitsHTML(number, typed) {
    const str = t();
    const name = str[ROW_NAMES[number]];
    const { tens, units } = placeValue(this._values[number]);
    if (number !== 's') {
      return `<div class="digits" role="img" aria-label="${name}: ${this._values[number]}">
          <span class="digit digit--ten" aria-hidden="true">${tens || ''}</span>
          <span class="digit digit--unit" aria-hidden="true">${units}</span>
        </div>`;
    }
    const field = (place, expected, head) => {
      const key = `s-${place}`;
      // Solved with carrying: "+1" over the tens shows where the 10 units went
      const carry =
        place === 'ten' && this._carry && this._locked
          ? '<span class="carry" aria-hidden="true">+1</span>'
          : '';
      const optional = place === 'ten' && expected === 0 ? 'data-optional' : '';
      return `<label class="digit-field">
          ${carry}
          <span class="sr-only">${str.tuDigitLabel(name, head)}</span>
          <input type="number" inputmode="numeric" min="0" max="9" name="${key}"
                 class="in--${place}" data-expected="${expected}" ${optional}
                 value="${typed[key] ?? ''}" ${this._locked ? 'disabled' : ''}>
        </label>`;
    };
    return `<div class="digits">${field('ten', tens, str.pvTensHead)}${field('unit', units, str.pvUnitsHead)}</div>`;
  }

  _numberHTML(number, typed) {
    const str = t();
    return `<div class="number">
        ${this._digitsHTML(number, typed)}
        <div class="grid" role="group" aria-label="${str.stampDrawLabel(str[ROW_NAMES[number]])}">
          ${stampGridHTML(str.stampCell, number)}
        </div>
      </div>`;
  }

  _render() {
    const str = t();
    const locked = this._locked;
    // Keep typed digits when the script toggle re-renders the component.
    const typed = {};
    this.shadowRoot.querySelectorAll('input').forEach((i) => {
      typed[i.name] = i.value;
    });
    const op = (sign) => `<span class="op" aria-hidden="true">${sign}</span>`;

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${operatorCSS}
        ${buttonCSS}
        ${numberInputCSS}
        ${feedbackCSS}
        ${srOnlyCSS}
        ${placeValueCSS}
        ${stampGridCSS}

        /*
         * The stamps are as wide as the card allows (max 4.5rem, never under 48px):
         * six columns of stamps + two operators. On a wide card "Proveri" and the
         * message take a 14rem column on the right.
         */
        :host { container-type: inline-size; }
        .stage { --stamp-cell: clamp(3rem, calc((100cqi - 7rem) / 6), 4.5rem); }
        form {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-4);
        }
        @container (min-width: 840px) {
          .stage { --stamp-cell: clamp(3rem, calc((100cqi - 24rem) / 6), 4.5rem); }
          form { flex-direction: row; justify-content: center; gap: var(--space-6); }
          .side { width: 14rem; }
        }

        /* a | + b | = s: each term stays whole when the line wraps on a phone */
        .equation {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: flex-start;
          gap: var(--space-4) var(--space-3);
        }
        .term { display: flex; align-items: flex-start; gap: var(--space-2); }
        /* The operator stands on the line of the digits */
        .op { height: var(--touch-target); display: flex; align-items: center; }
        .number { display: flex; flex-direction: column; gap: var(--space-2); }
        /* Same two columns as the stamps: each digit over its column */
        .digits {
          display: grid;
          grid-template-columns: repeat(2, var(--stamp-cell));
          gap: 3px;
          justify-items: center;
          align-items: center;
          min-height: var(--touch-target);
        }
        .digit-field { position: relative; display: flex; } /* no extra line height under the input */
        /* border-box: as tall as the row of given digits, so the stamps line up */
        .digits input { width: 3rem; padding: 0; box-sizing: border-box; } /* colors: placeValueCSS */

        .side {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-3);
        }
        .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); }
        .actions button { padding: 0 var(--space-3); white-space: nowrap; }
      </style>

      <div class="stage">
        <form novalidate>
          <div class="equation" role="group" aria-label="${str.addInputLabel(this._a, this._b)}">
            <div class="term">${this._numberHTML('a', typed)}</div>
            <div class="term">${op('+')}${this._numberHTML('b', typed)}</div>
            <div class="term">${op('=')}${this._numberHTML('s', typed)}</div>
          </div>
          <div class="side">
            <div class="actions">
              <button type="submit" class="btn-check" ${locked ? 'disabled' : ''}>${str.check}</button>
              ${locked ? '' : `<button type="button" class="btn-reset">${str.tryAgain}</button>`}
            </div>
            ${this._feedbackRegion()}
          </div>
        </form>
      </div>
    `;

    const root = this.shadowRoot;
    this._updateStamps();
    root.querySelectorAll('.cell').forEach((cell) => {
      cell.addEventListener('click', () => this._color(cell));
    });
    // Form submit = "Proveri" button and the Enter key in a digit field.
    root.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      this._check();
    });
    root.querySelector('.btn-reset')?.addEventListener('click', () => this._reset());
  }
}

customElements.define('stamp-add', StampAdd);

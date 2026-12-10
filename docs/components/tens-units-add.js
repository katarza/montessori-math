import { t } from '../scripts/i18n.js';
import { add, subtract, clamp, parseNumber, placeValue } from '../scripts/math.js';
import {
  stageCSS,
  buttonCSS,
  numberInputCSS,
  feedbackCSS,
  srOnlyCSS,
  operatorCSS,
} from '../scripts/component-styles.js';
import { tensUnitsHTML, placeValueCSS, tapStamp } from '../scripts/place-value.js';
import { ActivityElement } from './base-elements.js';

/**
 * What the child does in each row, per mode (workbook "Sabiranje bez ostatka"):
 *   graphic: 'show' (drawn) · 'build' (child draws with −/+) · 'reveal' (appears when solved)
 *            · 'none' (no picture, only digits)
 *   number:  'show' (colored digits) · 'input' (child types tens + units) · 'none'
 *            · 'paint' (grey digits; the child taps each one to color it blue or green)
 *   take:    (row a, subtraction) 'circle' · 'cross' — the child taps the lines and dots
 *            of the top number to circle or cross out what is taken away, see TAKES.
 *   equation: true → "52 + 41 = ?" is written above the columns.
 */
const MODES = {
  // Akt. 21: count the lines and dots, write the sum
  count: {
    a: { graphic: 'show', number: 'none' },
    b: { graphic: 'show', number: 'none' },
    s: { graphic: 'reveal', number: 'input' },
  },
  // Akt. 22: write both numbers, draw the sum, write it
  'draw-sum': {
    a: { graphic: 'show', number: 'input' },
    b: { graphic: 'show', number: 'input' },
    s: { graphic: 'build', number: 'input' },
  },
  // Akt. 23: draw both numbers, add, write the sum
  'draw-addends': {
    a: { graphic: 'build', number: 'show' },
    b: { graphic: 'build', number: 'show' },
    s: { graphic: 'reveal', number: 'input' },
  },
  // Akt. 32 (lesson 11): write both drawn numbers and the sum
  write: {
    a: { graphic: 'show', number: 'input' },
    b: { graphic: 'show', number: 'input' },
    s: { graphic: 'reveal', number: 'input' },
  },
  // Akt. 39 (lesson 13): color the digits (tens blue, units green), write the sum
  paint: {
    equation: true,
    a: { graphic: 'none', number: 'paint' },
    b: { graphic: 'none', number: 'paint' },
    s: { graphic: 'none', number: 'input' },
  },
  // Akt. 40 (lesson 13): write the equation in columns, then the sum
  columns: {
    equation: true,
    a: { graphic: 'none', number: 'input' },
    b: { graphic: 'none', number: 'input' },
    s: { graphic: 'none', number: 'input' },
  },
  // Akt. 41 (lesson 14, op="minus"): both drawn; circle what is taken away, draw what is left
  circle: {
    a: { graphic: 'show', number: 'show', take: 'circle' },
    b: { graphic: 'show', number: 'show' },
    s: { graphic: 'build', number: 'input' },
  },
  // Akt. 42: draw the number taken away, circle it above, draw what is left
  'draw-circle': {
    a: { graphic: 'show', number: 'show', take: 'circle' },
    b: { graphic: 'build', number: 'show' },
    s: { graphic: 'build', number: 'input' },
  },
  // Akt. 43: draw both numbers, cross out what is taken away, draw what is left
  'draw-cross': {
    a: { graphic: 'build', number: 'show', take: 'cross' },
    b: { graphic: 'build', number: 'show' },
    s: { graphic: 'build', number: 'input' },
  },
};

/** Addition or subtraction: sign, calculation, row names and message keys (i18n). */
const OPERATIONS = {
  plus: {
    sign: '+',
    calc: add,
    label: 'addInputLabel',
    correct: 'addCorrectMsg',
    rows: { a: 'tuRowA', b: 'tuRowB', s: 'tuRowSum' },
  },
  minus: {
    sign: '−',
    calc: subtract,
    label: 'subInputLabel',
    correct: 'subCorrectMsg',
    rows: { a: 'subRowA', b: 'subRowB', s: 'subRowDiff' },
  },
};

/** Subtraction: how the part taken away is marked in the top number (i18n keys). */
const TAKES = {
  circle: { group: 'takeCircleGroup', desc: 'takeCircleDesc', wrong: 'takeCircleMsg' },
  cross: { group: 'takeCrossGroup', desc: 'takeCrossDesc', wrong: 'takeCrossMsg' },
};

/** Icons on the −/+ buttons: a blue line (ten) and a green dot (unit). */
const ICONS = {
  ten: '<span class="icon icon--ten"></span>',
  unit: '<span class="icon icon--unit"></span>',
};

/** i18n keys of the −/+ buttons that draw lines and dots. */
const DRAW_KEYS = {
  group: 'tuDrawLabel',
  addTen: 'tuAddTen',
  removeTen: 'tuRemoveTen',
  addUnit: 'tuAddUnit',
  removeUnit: 'tuRemoveUnit',
  wrong: 'tuDrawMsg',
};

/** Tap order of a digit the child colors: grey → blue (tens) → green (units) → grey. */
const PAINT_ORDER = ['', 'ten', 'unit'];

const ROWS = ['a', 'b', 's'];

/**
 * @element tens-units-add
 * @description Activity: two-digit addition, written in columns like the workbook —
 *   tens as blue lines, units as green dots, and the number with a blue tens digit
 *   and a green units digit. With carrying ("sabiranje sa ostatkom", lesson 11) a
 *   tens digit one too small gets its own hint, and when solved a "+1" appears over
 *   the tens of the sum: 10 units became 1 ten.
 *
 *   [ ]  ||| ⁞    3 4
 *   [+]  ||  ⁝    2 3
 *   ───────────────────
 *   [=]  ||||| ⁞  5 7
 *
 *   What is given and what the child fills in depends on `mode`. Rows the child
 *   draws get −/+ buttons for tens and units. When the task is solved, the sum is
 *   drawn too, so the child sees the lines and dots join.
 *
 * @attr {number} a    - First addend (1–99).
 * @attr {number} b    - Second addend (1–99); the sum must stay ≤ 99.
 * @attr {string} mode - 'count' (default) · 'draw-sum' · 'draw-addends' · 'write' ·
 *   'paint' · 'columns' (see MODES).
 * @attr {string} op - 'plus' (default) · 'minus': a − b (b ≤ a); the modes 'circle',
 *   'draw-circle' and 'draw-cross' mark in a what is taken away (see TAKES).
 *
 *   A one-digit number (47 + 2) has no tens digit: its tens field may stay empty.
 *
 * @example
 * <tens-units-add a="25" b="12" op="minus" mode="circle"></tens-units-add>
 * <tens-units-add a="52" b="41" mode="paint"></tens-units-add>
 * <tens-units-add a="34" b="23"></tens-units-add>
 * <tens-units-add a="61" b="35" mode="draw-sum"></tens-units-add>
 * <tens-units-add a="35" b="21" mode="draw-addends"></tens-units-add>
 */
class TensUnitsAdd extends ActivityElement {
  /** Wider card on computers, so the −/+ buttons fit beside the drawing (read by the sequencer). */
  static wide = true;

  _init() {
    this._a = this._intAttr('a', 1, 99, 1);
    const op = this.getAttribute('op') ?? '';
    this._op = Object.hasOwn(OPERATIONS, op) ? OPERATIONS[op] : OPERATIONS.plus;
    const minus = this._op === OPERATIONS.minus;
    this._b = this._intAttr('b', 1, minus ? this._a : 99, 1);
    this._values = { a: this._a, b: this._b, s: this._op.calc(this._a, this._b) };
    // Carrying (addition only): the units make 10 or more, so 1 ten goes over to the tens
    this._carry = !minus && placeValue(this._a).units + placeValue(this._b).units >= 10;
    const mode = this.getAttribute('mode') ?? '';
    this._mode = Object.hasOwn(MODES, mode) ? MODES[mode] : MODES.count;
    this._take = TAKES[this._mode.a.take] ?? null;
    this._digitsOnly = ROWS.every((row) => this._mode[row].graphic === 'none');
    this._resetDrawings();
  }

  _resetDrawings() {
    this._drawn = { a: 0, b: 0, s: 0 }; // what the child has drawn per row
    this._paint = {}; // colored digits: 'a-ten' → '' | 'ten' | 'unit'
    this._taken = { tens: 0, units: 0 }; // subtraction: circled / crossed out in row a
  }

  /** The value a row shows now: what the child drew, or the given number. */
  _rowValue(row) {
    return this._mode[row].graphic === 'build' ? this._drawn[row] : this._values[row];
  }

  /** Circled / crossed-out marks for row a's drawing (none for other rows). */
  _marks(row) {
    return row === 'a' && this._take ? { ...this._taken, mark: this._mode.a.take } : undefined;
  }

  // ── Actions ────────────────────────────────────────────────────────────

  /**
   * Adds or removes one ten (step 10) or one unit (step 1) in a drawn row.
   * @param {'a'|'b'|'s'} row
   * @param {number} step - ±10 or ±1
   */
  _draw(row, step) {
    if (this._locked) return;
    const { tens, units } = placeValue(this._drawn[row]);
    const nextTens = clamp(tens + (Math.abs(step) === 10 ? Math.sign(step) : 0), 0, 9);
    const nextUnits = clamp(units + (Math.abs(step) === 1 ? step : 0), 0, 9);
    this._drawn[row] = nextTens * 10 + nextUnits;
    if (row === 'a') this._clampTaken();
    this._clearFeedback();
    this._updateDrawing(row);
  }

  /**
   * A tap on a line or dot of the top number: that line and every line to its left,
   * or that dot and every dot below it, are circled / crossed out; a tap on the last
   * marked one takes back one. Works like the stamps (tapStamp).
   * @param {HTMLButtonElement} button - .take with data-kind (ten|unit) and data-pos
   *   (1 = the first line on the left / the bottom dot)
   */
  _takeTap(button) {
    if (this._locked) return;
    const key = button.dataset.kind === 'ten' ? 'tens' : 'units';
    this._taken[key] = tapStamp(this._taken[key], Number(button.dataset.pos));
    this._clearFeedback();
    this._updateTakePad();
  }

  /** Never mark more than row a shows (it can shrink while the child draws it). */
  _clampTaken() {
    const { tens, units } = placeValue(this._rowValue('a'));
    this._taken = {
      tens: clamp(this._taken.tens, 0, tens),
      units: clamp(this._taken.units, 0, units),
    };
  }

  /** Next color of a digit the child taps (grey → blue → green → grey). */
  _paintDigit(button) {
    if (this._locked) return;
    const key = button.dataset.key;
    const next = (PAINT_ORDER.indexOf(this._paint[key] ?? '') + 1) % PAINT_ORDER.length;
    this._paint[key] = PAINT_ORDER[next];
    this._clearFeedback();
    this._updatePaint(button);
    this._updateFeedback();
  }

  /** A typed digit; an empty optional field (no tens digit, e.g. "2") counts as 0. */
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
    const wrongPaint = [...root.querySelectorAll('.paint')].find(
      (btn) => this._paint[btn.dataset.key] !== btn.dataset.place,
    );
    if (wrongPaint) {
      this._setFeedback('retry', 'paintMsg');
      this._updateFeedback();
      wrongPaint.focus();
      return;
    }
    const wrongDrawing = ROWS.find(
      (row) => this._mode[row].graphic === 'build' && this._drawn[row] !== this._values[row],
    );
    if (wrongDrawing) {
      // The sum drawn one ten short: the 10 units were not exchanged for a ten
      const forgotCarry =
        this._carry && wrongDrawing === 's' && this._drawn.s === this._values.s - 10;
      this._setFeedback('retry', forgotCarry ? 'carryMsg' : DRAW_KEYS.wrong);
      this._updateFeedback();
      root.querySelector(`[data-row="${wrongDrawing}"] .btn-step`)?.focus();
      return;
    }
    const b = placeValue(this._b);
    if (this._take && (this._taken.tens !== b.tens || this._taken.units !== b.units)) {
      this._setFeedback('retry', this._take.wrong);
      this._updateFeedback();
      root.querySelector('.take')?.focus();
      return;
    }
    const wrongInput = inputs.find((i) => this._typed(i) !== Number(i.dataset.expected));
    if (wrongInput) {
      // Keep what the child typed – only refresh the message and focus the wrong digit.
      this._setFeedback('retry', this._forgotCarry(wrongInput) ? 'carryMsg' : 'retryMsg');
      this._updateFeedback();
      wrongInput.focus();
      return;
    }
    if (this._carry) {
      this._setFeedback('success', 'carryCorrectMsg', this._a, this._b, this._values.s);
    } else {
      this._setFeedback('success', this._op.correct, this._a, this._b, this._values.s);
    }
    this._markSolved(); // re-render: inputs disabled, the sum is drawn
  }

  /** The sum's tens digit is exactly one too small: the carried ten was forgotten. */
  _forgotCarry(input) {
    return (
      this._carry &&
      input.name === 's-ten' &&
      parseNumber(input.value) === Number(input.dataset.expected) - 1
    );
  }

  _reset() {
    this._locked = false;
    this._resetDrawings();
    this._clearFeedback();
    this.shadowRoot.querySelectorAll('input').forEach((i) => {
      i.value = '';
    });
    this._render();
  }

  // ── View ───────────────────────────────────────────────────────────────

  /** Redraws one row's picture in place (no re-render, typed digits stay). */
  _updateDrawing(row) {
    const root = this.shadowRoot;
    const value = this._rowValue(row);
    const { tens, units } = placeValue(value);
    const cell = root.querySelector(`.graphic[data-row="${row}"]`);
    if (this._take) this._updateSlots();
    cell.innerHTML = this._pictureHTML(row, value);
    cell.setAttribute('aria-label', this._graphicLabel(row, value));
    const builder = root.querySelector(`.builder[data-row="${row}"]`);
    builder?.querySelectorAll('.btn-step[data-step]').forEach((btn) => {
      const step = Number(btn.dataset.step);
      const part = Math.abs(step) === 10 ? tens : units;
      btn.disabled = this._locked || (step > 0 ? part === 9 : part === 0);
    });
    this._updateFeedback();
  }

  /** Subtraction: all rows widen their tens area together when a row gets more lines. */
  _updateSlots() {
    this.shadowRoot.querySelector('.sum').style.setProperty('--slots', this._slots());
  }

  /** Marks the tapped lines and dots in place, so only the changed marks animate. */
  _updateTakePad() {
    const cell = this.shadowRoot.querySelector('.graphic[data-row="a"]');
    cell.querySelectorAll('.take').forEach((btn) => {
      const taken = btn.dataset.kind === 'ten' ? this._taken.tens : this._taken.units;
      btn.setAttribute('aria-pressed', String(Number(btn.dataset.pos) <= taken));
    });
    cell.setAttribute('aria-label', this._graphicLabel('a', this._rowValue('a')));
    this._updateFeedback();
  }

  /**
   * Subtraction draws all three rows on the same grid (see _columnsHTML), so tens stand
   * under tens and units under units; addition keeps the plain picture.
   */
  _pictureHTML(row, value) {
    return this._take ? this._columnsHTML(row, value) : tensUnitsHTML(value);
  }

  /** Subtraction: how many ten-slots every row reserves (the most lines of any row). */
  _slots() {
    return Math.max(1, ...ROWS.map((row) => placeValue(this._rowValue(row)).tens));
  }

  /**
   * The top number as buttons: one per line (as tall as 10 dots) and one per dot, each
   * with a ring or slash that appears when it is taken away. Bigger than the plain
   * picture, so a finger hits them.
   */
  _columnsHTML(row, value) {
    const str = t();
    const { tens, units } = placeValue(value);
    const mark = this._mode.a.take;
    const tappable = row === 'a';
    const item = (kind, i, count) => {
      const look = `<span class="item__${kind}"></span>`;
      if (!tappable) return `<span class="item item--${kind}">${look}</span>`;
      // Tens are taken from the left (1 = the first line), units from the bottom
      const pos = kind === 'ten' ? i + 1 : count - i;
      const taken = kind === 'ten' ? this._taken.tens : this._taken.units;
      const label = str[kind === 'ten' ? 'takeTenItem' : 'takeUnitItem'](i + 1);
      return `<button type="button" class="item item--${kind} take take--${kind}" data-kind="${kind}"
          data-pos="${pos}" aria-pressed="${pos <= taken}" aria-label="${label}" ${this._locked ? 'disabled' : ''}>
          ${look}<span class="take__mark take__mark--${mark}"></span>
        </button>`;
    };
    const list = (kind, count) =>
      Array.from({ length: count }, (_, i) => item(kind, i, count)).join('');
    // The tens area always reserves --slots places, so the units column starts at the
    // same spot in every row
    return `<span class="pad">
        <span class="pad__tens">${list('ten', tens)}</span>
        <span class="pad__units">${list('unit', units)}</span>
      </span>`;
  }

  /** "5 desetica i 4 jedinice", plus what is circled / crossed out. */
  _graphicLabel(row, value) {
    const str = t();
    const { tens, units } = placeValue(value);
    const words = str.pvWords(tens, units);
    const marks = this._marks(row);
    if (!marks) return words;
    // The tappable top number names what it is for: "Zaokruživanje: Umanjenik – …"
    const head = `${str[this._take.group](this._rowName(row))} – ${words}`;
    if (marks.tens + marks.units === 0) return head;
    return `${head}, ${str[this._take.desc](str.pvWords(marks.tens, marks.units))}`;
  }

  /** Colors one digit button in place and names its color (meaning not by color alone). */
  _updatePaint(button) {
    const str = t();
    const color = this._paint[button.dataset.key] ?? '';
    const name = { '': str.paintNone, ten: str.paintTen, unit: str.paintUnit }[color];
    button.className = `paint ${color ? `paint--${color}` : ''}`;
    button.setAttribute('aria-label', str.paintDigit(button.dataset.digit, name));
    button.disabled = this._locked;
  }

  _rowName(row) {
    return t()[this._op.rows[row]];
  }

  /** Lines and dots of a row: given, drawn by the child, or shown once solved. */
  _graphicHTML(row) {
    const kind = this._mode[row].graphic;
    if (kind === 'none') return '';
    // _locked is set before the "solved" re-render (_solved only after it)
    if (kind === 'reveal' && !this._locked) return '<div class="graphic"></div>';
    const value = this._rowValue(row);
    const pad = row === 'a' && this._take;
    const cls = `graphic graphic--${kind} ${pad ? 'graphic--take' : ''}`;
    return `<div class="${cls}" data-row="${row}" role="${pad ? 'group' : 'img'}"
                 aria-label="${this._graphicLabel(row, value)}">${this._pictureHTML(row, value)}</div>`;
  }

  /** Tens and units digits of a row: shown, typed by the child, or empty. */
  _digitsHTML(row, typed) {
    const kind = this._mode[row].number;
    const { tens, units } = placeValue(this._values[row]);
    if (kind === 'none') return '<span class="cell-ten"></span><span class="cell-unit"></span>';
    if (kind === 'show') {
      return `<span class="cell-ten digit digit--ten">${tens || ''}</span>
              <span class="cell-unit digit digit--unit">${units}</span>`;
    }
    if (kind === 'paint') {
      // A one-digit number has no tens digit to color
      const paint = (place, digit) =>
        digit === null
          ? `<span class="cell-${place}"></span>`
          : `<span class="cell-${place}"><button type="button" class="paint" data-key="${row}-${place}"
                     data-place="${place}" data-digit="${digit}">${digit}</button></span>`;
      return paint('ten', tens > 0 ? tens : null) + paint('unit', units);
    }
    const str = t();
    // Solved with carrying: a "+1" over the sum's tens shows where the 10 units went
    const carry = (place) =>
      row === 's' && place === 'ten' && this._carry && this._locked
        ? '<span class="carry" aria-hidden="true">+1</span>'
        : '';
    const field = (place, expected, head) => {
      const name = `${row}-${place}`;
      // No tens digit (47 + 2): the tens field may stay empty
      const optional = place === 'ten' && expected === 0 ? 'data-optional' : '';
      return `<label class="cell-${place}">
          ${carry(place)}
          <span class="sr-only">${str.tuDigitLabel(this._rowName(row), head)}</span>
          <input type="number" inputmode="numeric" min="0" max="9" name="${name}"
                 class="in--${place}" data-expected="${expected}" ${optional}
                 value="${typed[name] ?? ''}" ${this._locked ? 'disabled' : ''}>
        </label>`;
    };
    return field('ten', tens, str.pvTensHead) + field('unit', units, str.pvUnitsHead);
  }

  /**
   * −/+ buttons for tens and units of a row the child draws (beside the drawing on
   * wide cards, under it on phones). Other rows get an empty cell so columns line up.
   */
  _builderHTML(row) {
    if (this._digitsOnly) return '';
    if (this._mode[row].graphic !== 'build' || this._locked) {
      return '<span class="builder builder--none"></span>';
    }
    return `<div class="builder" data-row="${row}">${this._stepperGroupHTML(row)}</div>`;
  }

  /** −/+ buttons that draw one more / one less ten or unit (data-step). */
  _stepperGroupHTML(row) {
    const str = t();
    const btn = (step, key, text) =>
      `<button type="button" class="btn-step" data-step="${step}" aria-label="${str[key]}">${text}</button>`;
    const part = (place, step, remove, addKey) => `
        <div class="builder__part">
          ${btn(-step, remove, '−')}<span class="builder__icon" aria-hidden="true">${ICONS[place]}</span>${btn(step, addKey, '+')}
        </div>`;
    return `
      <div class="builder__group" role="group" aria-label="${str[DRAW_KEYS.group](this._rowName(row))}">
        ${part('ten', 10, DRAW_KEYS.removeTen, DRAW_KEYS.addTen)}
        ${part('unit', 1, DRAW_KEYS.removeUnit, DRAW_KEYS.addUnit)}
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

    // The workbook writes "52 + 41 = __" above the columns; solved, it shows the sum
    const equation = this._mode.equation
      ? `<p class="equation" aria-hidden="true">${this._a} ${this._op.sign} ${this._b} = ${locked ? this._values.s : '?'}</p>`
      : '';
    const sumClass = this._digitsOnly ? 'sum sum--digits' : `sum ${this._take ? 'sum--minus' : ''}`;

    const ops = { a: '', b: this._op.sign, s: '=' };
    const rows = ROWS.map(
      (row) => `
        ${row === 's' ? '<div class="rule" aria-hidden="true"></div>' : ''}
        <span class="op" aria-hidden="true">${ops[row]}</span>
        ${this._graphicHTML(row)}
        ${this._digitsHTML(row, typed)}
        ${this._builderHTML(row)}`,
    ).join('');

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${operatorCSS}
        ${buttonCSS}
        ${numberInputCSS}
        ${feedbackCSS}
        ${srOnlyCSS}
        ${placeValueCSS}

        /* Dots stand apart from the lines: tens and units are two columns, like the workbook */
        .stage {
          --tu-size: clamp(6px, 1.8vw, 9px);
          --tu-units-gap: var(--space-5);
          gap: var(--space-3);
          padding-inline: var(--space-3);
        }
        form {
          align-self: stretch;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-4);
        }

        /*
         * Column addition: operator | lines and dots | tens digit | units digit.
         * Phones: the −/+ buttons get their own line under the drawing.
         * Wide cards: they sit in an extra column between drawing and digits
         * ("dense" puts them back into the row of their drawing).
         */
        :host { container-type: inline-size; }
        .sum {
          display: grid;
          grid-template-columns: 1.5rem minmax(7rem, auto) 3rem 3rem;
          align-items: center;
          column-gap: var(--space-3);
          row-gap: var(--space-2);
        }
        .builder--none { display: none; }
        @container (min-width: 620px) {
          .sum {
            grid-template-columns: 1.5rem minmax(7rem, auto) auto 3rem 3rem;
            grid-auto-flow: row dense;
            column-gap: var(--space-5);
          }
          /* Every cell names its column, so "dense" can only put it into its own row.
             ".sum >" wins over the phone rules written further down. */
          .sum > .op { grid-column: 1; }
          .sum > .graphic { grid-column: 2; }
          .sum > .builder { grid-column: 3; }
          .sum > .builder--none { display: block; }
          .sum > .cell-ten { grid-column: 4; }
          .sum > .cell-unit { grid-column: 5; }
        }
        /* Digits only (modes paint, columns): operator | tens digit | units digit.
           ".sum.sum--digits" wins over the ".sum >" column rules above. */
        .sum.sum--digits { grid-template-columns: 1.5rem 3rem 3rem; }
        .sum.sum--digits > .cell-ten { grid-column: 2; }
        .sum.sum--digits > .cell-unit { grid-column: 3; }
        .equation {
          margin: 0;
          font-size: var(--font-size-instr);
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }
        .builder__icon { display: flex; }

        /* A digit the child colors: grey and dashed until tapped, then blue or green */
        button.paint {
          width: 3rem;
          min-height: var(--touch-target);
          padding: 0;
          font-size: clamp(1.6rem, 5vw, 2.25rem);
          font-weight: 800;
          border: 2px dashed var(--color-border);
          border-radius: var(--radius-sm);
          background: var(--color-surface);
          color: var(--color-text-muted);
        }
        button.paint--ten { border: 2px solid var(--pv-ten); color: var(--pv-ten); }
        button.paint--unit { border: 2px solid var(--pv-unit); color: var(--pv-unit); }
        button.paint:disabled { opacity: 1; cursor: default; }
        .rule {
          grid-column: 1 / -1;
          height: 3px;
          border-radius: 2px;
          background: var(--color-text-muted);
        }
        .graphic {
          display: flex;
          align-items: flex-end;
          min-height: calc(10 * var(--tu-size) + 9 * var(--tu-size) * 0.45);
          padding-block: var(--space-1);
        }
        /* Where the child draws: a dashed "paper" area */
        .graphic--build {
          padding: var(--space-1) var(--space-2);
          border: 2px dashed var(--color-border);
          border-radius: var(--radius-sm);
        }
        .graphic--reveal { animation: reveal var(--duration-slow) var(--ease-out) both; }
        @keyframes reveal {
          from { opacity: 0; transform: translateY(-12px); }
          to   { opacity: 1; transform: none; }
        }

        .sum input { width: 3rem; padding: 0; } /* blue/green colors: placeValueCSS */
        .cell-ten { position: relative; } /* holds the "+1" of a carry */

        /* −/+ for tens and units, on one line under the row they draw.
           A row can have two groups (draw + circle / cross out): they stack. */
        .builder {
          grid-column: 1 / -1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-2);
        }
        /* On a narrow phone the units buttons may move under the tens buttons */
        .builder__group {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: var(--space-2) var(--space-4);
        }
        /* Subtraction: "− ten +" on one line, "− unit +" under it, in the middle */
        .sum--minus .builder__group { flex-direction: column; align-items: center; }

        /*
         * Subtraction: the three rows are drawn on one grid, the same size: every row
         * keeps --slots places for lines (a line is as tall as 10 dots, --pitch = one
         * dot's row), then the units column. So a line stands under a line and a dot
         * under a dot, like written subtraction. The top number's lines and dots are
         * buttons: the ring / slash grows in when one is taken away and fades out when
         * it is given back; once solved, what was taken away turns pale.
         */
        /* --reserve = everything in a row except the lines: operator, units column,
           digits, gaps; on wide cards also the −/+ column beside the drawing */
        .sum--minus {
          --pitch: 1.2rem;
          --reserve: 15rem;
          --slot-min: 0.875rem; /* phones: narrower lines, so the digits still fit */
          --slot-w: clamp(var(--slot-min), calc((100cqi - var(--reserve)) / var(--slots, 9)), 2.25rem);
        }
        /* A drawing column exactly as wide as the drawing; on a very narrow phone the
           rows scroll sideways inside the card instead of the digits covering dots */
        .sum.sum--minus {
          grid-template-columns: 1.5rem max-content 3rem 3rem;
          max-width: 100%;
          overflow-x: auto;
          padding: var(--space-1); /* room for focus outlines inside the scroll box */
          column-gap: var(--space-2);
        }
        /* Phones: the −/+ line under a drawing spans all columns; it must not widen the
           drawing column (its buttons wrap instead) */
        .sum--minus > .builder { contain: inline-size; }
        @container (min-width: 620px) {
          .sum--minus { --reserve: 37rem; --slot-min: 1.25rem; }
          .sum.sum--minus {
            grid-template-columns: 1.5rem max-content auto 3rem 3rem;
            column-gap: var(--space-5);
          }
          .sum--minus > .builder { contain: none; }
        }
        /* Same padding and border in every row (also the dashed drawing areas) */
        .sum--minus .graphic {
          box-sizing: border-box;
          min-height: calc(10 * var(--pitch) + 2 * var(--space-1) + 4px);
          padding: var(--space-1) var(--space-2);
          border: 2px solid transparent;
          min-width: max-content; /* the drawing area always holds the whole drawing */
        }
        .sum--minus .graphic--build { border: 2px dashed var(--color-border); }
        .pad { display: flex; flex-shrink: 0; align-items: flex-end; gap: var(--space-2); }
        .pad > * { flex-shrink: 0; }
        .pad__tens {
          display: flex;
          width: calc(var(--slots, 9) * var(--slot-w));
          height: calc(10 * var(--pitch));
        }
        .pad__units { display: flex; flex-direction: column; width: 2.5rem; }
        .item {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
        }
        .item--ten { width: var(--slot-w); height: 100%; }
        .item--unit { width: 2.5rem; height: var(--pitch); }
        .item__ten { width: 5px; height: calc(100% - 4px); border-radius: 3px; background: var(--pv-ten); }
        .item__unit { width: 12px; height: 12px; border-radius: 50%; background: var(--pv-unit); }
        button.take {
          padding: 0;
          border: 0;
          border-radius: var(--radius-sm);
          background: transparent;
          cursor: pointer;
          transition: background var(--duration-fast) var(--ease-out);
        }
        /* After a tap or click the line / dot shows no focus ring (only for keyboard) */
        .graphic--take[data-pointer] button.take:focus-visible { outline: none; }
        /* Solved: only what was taken away turns pale (not the whole number) */
        button.take:disabled { cursor: default; opacity: 1; }
        .take__mark {
          position: absolute;
          pointer-events: none;
          opacity: 0;
          transition: opacity var(--duration-base) var(--ease-out),
            transform var(--duration-base) var(--ease-bounce);
        }
        /* A ring: drawn around the line / dot, it shrinks onto it */
        .take__mark--circle {
          box-sizing: border-box;
          border: 3px solid var(--color-text);
          border-radius: var(--radius-pill);
          transform: scale(1.5);
        }
        .take--ten .take__mark--circle { width: 17px; height: 100%; }
        .take--unit .take__mark--circle { width: 22px; height: 22px; }
        /* A slash: it is drawn across from one end to the other */
        .take__mark--cross {
          height: 3px;
          border-radius: 2px;
          background: var(--color-text);
          transform: rotate(-60deg) scaleX(0);
        }
        .take--ten .take__mark--cross { width: 4.5rem; transform: rotate(-75deg) scaleX(0); }
        .take--unit .take__mark--cross { width: 24px; }
        .take[aria-pressed='true'] .take__mark { opacity: 1; transform: none; }
        .take--ten[aria-pressed='true'] .take__mark--cross { transform: rotate(-75deg); }
        .take--unit[aria-pressed='true'] .take__mark--cross { transform: rotate(-60deg); }
        .take[aria-pressed='true']:disabled .item__ten,
        .take[aria-pressed='true']:disabled .item__unit { opacity: 0.3; }
        /* The gap is wider than the focus ring (3px + 3px offset), so the ring never
           covers the thin ten line or the stamp between − and + */
        .builder__part { display: flex; align-items: center; gap: var(--space-3); }
        .icon { display: block; }
        .icon--ten { width: 4px; height: 1.6rem; border-radius: 2px; background: var(--pv-ten); }
        .icon--unit { width: 10px; height: 10px; border-radius: 50%; background: var(--pv-unit); }

        .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); }
        /* Narrower buttons so "Proveri" and "Pokušaj ponovo" share one row on phones */
        .actions button { padding: 0 var(--space-3); white-space: nowrap; }

        @media (prefers-reduced-motion: reduce) {
          .graphic--reveal { animation: none; }
          button.take, .take__mark { transition: none; }
        }
      </style>

      <div class="stage">
        <form novalidate>
          ${equation}
          <div class="${sumClass}" role="group" aria-label="${str[this._op.label](this._a, this._b)}">${rows}</div>

          <div class="actions">
            <button type="submit" class="btn-check" ${locked ? 'disabled' : ''}>${str.check}</button>
            ${locked ? '' : `<button type="button" class="btn-reset">${str.tryAgain}</button>`}
          </div>
        </form>

        ${this._feedbackRegion()}
      </div>
    `;

    const root = this.shadowRoot;
    // Rows with −/+ buttons: set which buttons are disabled
    root.querySelectorAll('.builder[data-row]').forEach((b) => this._updateDrawing(b.dataset.row));
    root.querySelectorAll('.paint').forEach((btn) => {
      this._updatePaint(btn);
      btn.addEventListener('click', () => this._paintDigit(btn));
    });
    root.querySelectorAll('.builder').forEach((builder) => {
      builder.querySelectorAll('.btn-step').forEach((btn) => {
        btn.addEventListener('click', () =>
          this._draw(builder.dataset.row, Number(btn.dataset.step)),
        );
      });
    });
    // Form submit = "Proveri" button and the Enter key in any digit field.
    root.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      this._check();
    });
    root.querySelector('.btn-reset')?.addEventListener('click', () => this._reset());
    if (this._take) this._updateSlots();
    // Subtraction: one listener on the top number; its buttons are redrawn when it changes
    const pad = root.querySelector('.graphic--take');
    pad?.addEventListener('click', (e) => {
      const button = e.target.closest('.take');
      if (!button) return;
      // A tap or mouse click (detail > 0, not Enter/Space): no focus ring on the line
      if (e.detail > 0) pad.dataset.pointer = '';
      this._takeTap(button);
    });
    // The ring comes back for keyboard use, or when focus leaves the top number
    root.addEventListener('keydown', () => pad?.removeAttribute('data-pointer'));
    pad?.addEventListener('focusout', (e) => {
      if (!pad.contains(e.relatedTarget)) pad.removeAttribute('data-pointer');
    });
  }
}

customElements.define('tens-units-add', TensUnitsAdd);

import './bead-bar.js';
import { shuffle, placeValue } from '../scripts/math.js';
import { t } from '../scripts/i18n.js';
import {
  tensUnitsHTML,
  numberCardHTML,
  stampsHTML,
  placeValueCSS,
} from '../scripts/place-value.js';
import { ActivityElement } from './base-elements.js';

/** How long a wrong number stays highlighted (ms). */
const WRONG_FLASH_MS = 500;

/**
 * How a value can be shown in a column:
 *   beads   – Montessori bead bar (0–19)
 *   number  – the plain number
 *   card    – number card, tens digit blue, units digit green
 *   words   – "4 desetice i 8 jedinica"
 *   graphic – tens as blue lines, units as green dots
 *   stamps  – stamps: blue "10" stamps and green "1" stamps (lesson 12)
 */
const KINDS = ['beads', 'number', 'card', 'words', 'graphic', 'stamps'];

/**
 * @element bead-match
 * @description Activity: child matches each item of the left column with the item
 *              of the right column that has the same value ("connect with a line").
 *              The child can tap either side first.
 *              Dispatches CustomEvent('solved') when all pairs are matched.
 *
 * @attr {string} pairs       - Values to match (0–99), e.g. '[1,9,15]'.
 * @attr {string} left        - How the left column shows them (see KINDS). Default 'beads'.
 * @attr {string} right       - How the right column shows them. Default 'number'.
 * @attr {string} units-first - Values whose words name the units first
 *                              ("9 jedinica i 1 desetica"), e.g. '19'.
 *
 * @example
 * <bead-match pairs="[1,9,15]"></bead-match>
 * <bead-match pairs="[70,52,9,36]" left="words" right="graphic"></bead-match>
 */
class BeadMatch extends ActivityElement {
  _init() {
    this._leftKind = this._kindAttr('left', 'beads');
    this._rightKind = this._kindAttr('right', 'number');
    const max = [this._leftKind, this._rightKind].includes('beads') ? 19 : 99;
    const counts = this._intListAttr('pairs', 0, max); // '[1,9,15]' — never throws on a typo
    this._unitsFirst = new Set(this._intListAttr('units-first', 0, 99));
    this._left = shuffle([...counts]); // bead bars
    this._right = shuffle([...counts]); // numbers, shuffled independently
    this._matched = new Set();
    this._selected = { left: null, right: null }; // currently selected value per side
    this._wrong = null; // number that is flashing "wrong"
    this._timer = null;
  }

  /** Reads 'left' / 'right'; an unknown value falls back to the default. */
  _kindAttr(name, fallback) {
    const value = this.getAttribute(name);
    return KINDS.includes(value) ? value : fallback;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._timer);
  }

  // ── Actions ────────────────────────────────────────────────────────────

  /**
   * Handles a tap on either side. The first tap selects; a tap on the other
   * side completes the pair; a second tap on the same item deselects it.
   * @param {'left'|'right'} side
   * @param {number} value
   */
  _pick(side, value) {
    if (this._matched.has(value)) return;
    const other = side === 'left' ? 'right' : 'left';
    const otherValue = this._selected[other];

    if (otherValue === null) {
      this._selected[side] = this._selected[side] === value ? null : value;
      this._render();
      return;
    }

    const number = side === 'right' ? value : otherValue;
    this._selected = { left: null, right: null };
    if (value === otherValue) this._addMatch(value);
    else this._flashWrong(number);
  }

  _addMatch(value) {
    this._matched.add(value);
    if (this._matched.size === this._left.length) this._markSolved();
    else this._render();
  }

  _flashWrong(number) {
    this._wrong = number;
    this._render();
    clearTimeout(this._timer);
    this._timer = setTimeout(() => {
      this._wrong = null;
      this._render();
    }, WRONG_FLASH_MS);
  }

  // ── View ───────────────────────────────────────────────────────────────

  /** CSS modifier for an item: matched > wrong > selected > none. */
  _stateClass(base, side, value) {
    if (this._matched.has(value)) return `${base} ${base}--matched`;
    if (side === 'right' && this._wrong === value) return `${base} ${base}--wrong`;
    if (this._selected[side] === value) return `${base} ${base}--selected`;
    return base;
  }

  _itemButton(side, value, label, content) {
    const matched = this._matched.has(value);
    const selected = this._selected[side] === value;
    const cls = this._stateClass(side === 'left' ? 'item' : 'num', side, value);
    return `
      <button type="button" class="${cls}" data-side="${side}" data-count="${value}"
              aria-pressed="${selected}" aria-label="${label}${matched ? t().matched : ''}"
              ${matched ? 'disabled' : ''}>${content}</button>`;
  }

  /** Words for a value, e.g. "4 desetice i 8 jedinica". */
  _words(value) {
    const { tens, units } = placeValue(value);
    return t().pvWords(tens, units, this._unitsFirst.has(value));
  }

  /** Accessible name of an item. */
  _label(kind, value) {
    if (kind === 'beads') return t().beadLabel(value);
    if (['words', 'graphic', 'stamps'].includes(kind)) return this._words(value);
    return String(value);
  }

  /** Visible content of an item. */
  _content(kind, value) {
    if (kind === 'beads') return `<bead-bar count="${value}"></bead-bar>`;
    if (kind === 'card') return numberCardHTML(value);
    if (kind === 'graphic') return tensUnitsHTML(value);
    if (kind === 'stamps') return stampsHTML(value);
    if (kind === 'words') return `<span class="words">${this._words(value)}</span>`;
    return `<span class="big">${value}</span>`;
  }

  _cell(side, kind, value) {
    return this._itemButton(side, value, this._label(kind, value), this._content(kind, value));
  }

  _render() {
    const { _leftKind: leftKind, _rightKind: rightKind } = this;
    const rows = this._left
      .map(
        (leftValue, i) =>
          this._cell('left', leftKind, leftValue) + this._cell('right', rightKind, this._right[i]),
      )
      .join('');
    // A plain number only needs a narrow column; pictures and words share the width.
    const rightWidth = rightKind === 'number' ? '3.5rem' : '1fr';

    this.shadowRoot.innerHTML = `
      <style>
        ${placeValueCSS}
        :host { display: block; }

        .pairs {
          display: grid;
          grid-template-columns: 1fr ${rightWidth};
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          align-items: center;
        }

        /* Shared look of both columns */
        .item, .num {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: var(--touch-target);
          font-family: inherit;
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          background: var(--color-surface);
          color: var(--color-text);
          cursor: pointer;
          user-select: none;
          -webkit-user-select: none;
          transition: border-color var(--duration-fast) ease,
                      background   var(--duration-fast) ease;
        }
        .item:focus-visible, .num:focus-visible {
          outline: 3px solid var(--color-focus);
          outline-offset: 2px;
        }
        .item:hover:not(:disabled), .num:hover:not(:disabled) {
          border-color: var(--color-primary);
        }
        .item--selected, .num--selected, .num:hover:not(:disabled) {
          border-color: var(--color-primary);
          background: var(--color-primary-soft);
        }
        .item--matched, .num--matched {
          border-color: var(--color-success);
          background: var(--color-success-soft);
          color: var(--color-success);
          cursor: default;
        }

        /* Left: bead bars */
        .item {
          padding: var(--space-1) var(--space-2);
          /* Small enough on phones (≈14px at 390px) that the golden 10-bar stays on one row */
          --bead-size: clamp(0.75rem, 3.6vw, 2.25rem);
        }

        /* Pictures, cards and words */
        .item, .num { --tu-size: clamp(5px, 1.6vw, 8px); --stamp-size: clamp(0.85rem, 2.6vw, 1.1rem); }
        .words { padding: var(--space-2); font-size: var(--font-size-body); font-weight: 700; }

        /* Plain numbers (either column) */
        .num { min-width: 3.5rem; padding: var(--space-1) var(--space-2); }
        .big {
          font-size: clamp(1.3rem, 4vw, 1.6rem);
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }
        .num--wrong {
          border-color: var(--color-retry);
          animation: shake 400ms ease both;
        }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          25%     { transform: translateX(-4px); }
          75%     { transform: translateX(4px); }
        }
        @media (prefers-reduced-motion: reduce) { .num--wrong { animation: none; } }
      </style>

      <div class="pairs">${rows}</div>
    `;

    // Real <button>s: click also covers Enter and Space from the keyboard.
    this.shadowRoot.querySelectorAll('[data-side]').forEach((el) => {
      el.addEventListener('click', () =>
        this._pick(el.dataset.side, parseInt(el.dataset.count, 10)),
      );
    });
  }
}

customElements.define('bead-match', BeadMatch);

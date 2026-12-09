import './bead-bar.js';
import { shuffle } from '../scripts/math.js';
import { t } from '../scripts/i18n.js';
import { ActivityElement } from './base-elements.js';

/** How long a wrong number stays highlighted (ms). */
const WRONG_FLASH_MS = 500;

/**
 * @element bead-match
 * @description Activity: child matches bead bars (left column) to their numbers
 *              (right column). The child can tap a bar first or a number first.
 *              Dispatches CustomEvent('solved') when all pairs are matched.
 *
 * @attr {string} pairs - JSON array of numbers to match, e.g. '[1,9,15]'.
 *
 * @example
 * <bead-match pairs="[1,9,15]"></bead-match>
 */
class BeadMatch extends ActivityElement {
  _init() {
    const counts = this._intListAttr('pairs', 0, 19); // '[1,9,15]' — never throws on a typo
    this._left = shuffle([...counts]); // bead bars
    this._right = shuffle([...counts]); // numbers, shuffled independently
    this._matched = new Set();
    this._selected = { left: null, right: null }; // currently selected value per side
    this._wrong = null; // number that is flashing "wrong"
    this._timer = null;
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

  _render() {
    const str = t();
    const rows = this._left
      .map((leftValue, i) => {
        const rightValue = this._right[i];
        return (
          this._itemButton(
            'left',
            leftValue,
            str.beadLabel(leftValue),
            `<bead-bar count="${leftValue}"></bead-bar>`,
          ) + this._itemButton('right', rightValue, String(rightValue), rightValue)
        );
      })
      .join('');

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }

        .pairs {
          display: grid;
          grid-template-columns: 1fr 3.5rem;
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

        /* Right: numbers */
        .num {
          width: 3.5rem;
          padding: 0;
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

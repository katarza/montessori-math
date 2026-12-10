import { t } from '../scripts/i18n.js';
import { add, clamp, parseNumber, placeValue } from '../scripts/math.js';
import {
  stageCSS,
  buttonCSS,
  numberInputCSS,
  feedbackCSS,
  srOnlyCSS,
} from '../scripts/component-styles.js';
import { placeValueCSS } from '../scripts/place-value.js';
import { makeDraggable, dragCloneCSS } from '../scripts/drag-tap.js';
import { ActivityElement } from './base-elements.js';

/** Beads in one ten-bar. */
const TEN = 10;

/** Most pieces of each kind the child can put down (the units row must fit a phone). */
const MAX = { tens: 9, units: 19 };

/**
 * @element bead-exchange
 * @description Activity (workbook "Promena 10 jedinica u 1 deseticu", p. 36–37):
 *   the number is shown as beads — ten-bars and a horizontal chain of 10–19 loose
 *   beads. Under it is an empty field "Posle zamene". From a small list (one ten-bar,
 *   one bead) the child drags — or taps — ten-bars and single beads into the field
 *   until it holds the same amount. "Proveri" accepts it only with at most 9 single
 *   beads: 10 loose beads must be exchanged for one ten-bar. Placed ten-bars are
 *   beige, placed single beads yellow (like the workbook example 14 = 10 + 4).
 *   With `write` the child also writes the number (blue tens digit, green units).
 *
 * @attr {number}  tens  - Ten-bars before the exchange (0–8).
 * @attr {number}  units - Loose beads before the exchange (10–19).
 * @attr {boolean} write - Also write the number ("Magija broja", workbook Akt. 28).
 *
 * @example
 * <bead-exchange tens="0" units="14"></bead-exchange>
 * <bead-exchange tens="4" units="13" write></bead-exchange>
 */
class BeadExchange extends ActivityElement {
  _init() {
    this._tens = this._intAttr('tens', 0, 8, 0);
    this._units = this._intAttr('units', TEN, 19, TEN);
    this._total = add(this._tens * TEN, this._units);
    this._after = placeValue(this._total); // the right answer: one ten more
    this._write = this.hasAttribute('write');
    this._resetBuilt();
  }

  _resetBuilt() {
    this._built = { tens: 0, units: 0 }; // what the child put into the field
    this._lastAdded = null; // 'tens' | 'units' — that piece pops in
  }

  // ── Actions ────────────────────────────────────────────────────────────

  /** @param {'tens'|'units'} part  @param {1|-1} delta */
  _change(part, delta) {
    if (this._locked) return;
    this._built[part] = clamp(this._built[part] + delta, 0, MAX[part]);
    this._lastAdded = delta > 0 ? part : null;
    this._clearFeedback();
    this._updateAfter();
  }

  _check() {
    const { tens, units } = this._built;
    if (tens * TEN + units !== this._total) return this._retry('exCountMsg');
    if (units >= TEN) return this._retry('exSwapMsg'); // right amount, but not exchanged
    if (this._write) {
      const inputs = [...this.shadowRoot.querySelectorAll('input')];
      if (inputs.some((i) => parseNumber(i.value) === null)) return this._retry('emptyMsg');
      const wrong = inputs.find((i) => parseNumber(i.value) !== Number(i.dataset.expected));
      if (wrong) {
        this._retry('retryMsg');
        wrong.focus();
        return;
      }
    }
    this._setFeedback('success', 'exCorrectMsg', tens, units, this._total);
    this._markSolved();
  }

  /** "Try again" message without a re-render (typed digits and the field stay). */
  _retry(key) {
    this._setFeedback('retry', key);
    this._updateFeedback();
  }

  _reset() {
    this._locked = false;
    this._resetBuilt();
    this._clearFeedback();
    this.shadowRoot.querySelectorAll('input').forEach((i) => {
      i.value = '';
    });
    this._render();
  }

  // ── View ───────────────────────────────────────────────────────────────

  _beads(n, cls = '') {
    return `<span class="bead ${cls}"></span>`.repeat(n);
  }

  /** A ten-bar lying horizontally: ten beads held together by a wire. */
  _bar(cls = '') {
    return `<span class="bar ${cls}">${this._beads(TEN)}</span>`;
  }

  /**
   * Rows of beads, the same for the number and for what the child built:
   * every ten-bar on its own row, the single beads on the row of the last ten-bar.
   * So 14 (a chain of 14) lies exactly above "ten-bar + 4", bead under bead.
   * @param {string[]} bars - HTML of each ten-bar
   * @param {string} unitsHTML - all single beads
   */
  _rowsHTML(bars, unitsHTML) {
    const row = (html) => `<span class="row">${html}</span>`;
    if (bars.length === 0) return unitsHTML ? row(unitsHTML) : '';
    return bars.slice(0, -1).map(row).join('') + row(bars.at(-1) + unitsHTML);
  }

  /**
   * The number: every ten-bar on its own row, the loose chain on the next row.
   * Its row count equals the answer's (one ten more), so the chain lies exactly
   * above "last ten-bar + single beads" of a right answer.
   */
  _numberRowsHTML() {
    const row = (html) => `<span class="row">${html}</span>`;
    return row(this._bar()).repeat(this._tens) + row(this._beads(this._units));
  }

  /** The field: what the child built. A tap on a placed piece takes it away. */
  _placedHTML() {
    const { tens, units } = this._built;
    const str = t();
    const isNew = (part) => (this._lastAdded === part ? 'piece--new' : '');
    const bar = (cls) =>
      `<button type="button" class="bar placed ${cls}" data-part="tens" aria-label="${str.exRemoveTen}">${this._beads(TEN)}</button>`;
    const unit = (cls) =>
      `<button type="button" class="bead bead--rest placed ${cls}" data-part="units" aria-label="${str.exRemoveUnit}"></button>`;
    // Only the piece added last pops in
    const bars = Array.from({ length: tens }, (_, i) => bar(i === tens - 1 ? isNew('tens') : ''));
    const singles = Array.from({ length: units }, (_, i) =>
      unit(i === units - 1 ? isNew('units') : ''),
    ).join('');
    return this._rowsHTML(bars, singles);
  }

  /** Redraws the field in place (drag listeners and typed digits stay). */
  _updateAfter() {
    const root = this.shadowRoot;
    const { tens, units } = this._built;
    const zone = root.querySelector('.zone');
    zone.innerHTML = this._placedHTML();
    zone.setAttribute('aria-label', t().pvWords(tens, units));
    zone.querySelectorAll('.placed').forEach((piece) => {
      piece.disabled = this._locked;
    });
    root.querySelectorAll('.tile').forEach((tile) => {
      tile.disabled = this._locked || this._built[tile.dataset.part] === MAX[tile.dataset.part];
    });
    this._updateFeedback();
  }

  /** One entry of the list: the draggable piece and its name. */
  _paletteItem(part, picture, name, addLabel) {
    return `
      <span class="tile-wrap">
        <button type="button" class="tile" data-part="${part}" aria-label="${addLabel}">${picture}</button>
        <span class="tile-name" aria-hidden="true">${name}</span>
      </span>`;
  }

  /** "Magija broja": tens digit (blue) and units digit (green). */
  _digitsHTML(str, typed) {
    if (!this._write) return '';
    const field = (place, expected, head) => `
      <label>
        <span class="sr-only">${str.tuDigitLabel(str.exNumber, head)}</span>
        <input type="number" inputmode="numeric" min="0" max="9" name="${place}"
               class="in--${place}" data-expected="${expected}"
               value="${typed[place] ?? ''}" ${this._locked ? 'disabled' : ''}>
      </label>`;
    const { tens, units } = this._after;
    return `
      <div class="number">
        <span class="label">${str.exNumber}</span>
        ${field('ten', tens, str.pvTensHead)}${field('unit', units, str.pvUnitsHead)}
      </div>`;
  }

  _render() {
    const str = t();
    const locked = this._locked;
    const typed = {};
    this.shadowRoot.querySelectorAll('input').forEach((i) => {
      typed[i.name] = i.value;
    });

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${buttonCSS}
        ${numberInputCSS}
        ${feedbackCSS}
        ${srOnlyCSS}
        ${placeValueCSS}
        ${dragCloneCSS}

        /* Small enough that 19 beads fit one row on a 360px phone */
        .stage {
          --bead: clamp(10px, 3vw, 14px);
          --bead-gap: 3px;
          gap: var(--space-2);
          padding-inline: var(--space-2); /* room for the list in one row on phones */
        }

        .label { font-weight: 800; color: var(--color-text-muted); }

        /*
         * Number and field share one column and one bead pitch (bead + gap), and
         * both start at the same left edge, so every bead of the field lies under a
         * bead of the number. The ten-bar's wire is an outline: it does not move beads.
         */
        .board { display: flex; flex-direction: column; gap: var(--space-2); }
        .area {
          display: flex;
          flex-direction: column;
          gap: 9px; /* room for the wire outlines (2px offset + 2px wire on each bar) */
          padding: var(--space-2) var(--space-3); /* same for number and field, so beads stay aligned */
          border: 3px solid transparent;
          border-radius: var(--radius-lg);
        }
        .row { display: flex; gap: var(--bead-gap); }

        .bead {
          display: block;
          flex-shrink: 0;
          width: var(--bead);
          height: var(--bead);
          box-sizing: border-box;
          border-radius: 50%;
          background: var(--exchange-bead);
          border: 1px solid var(--exchange-edge);
        }
        .bead--rest { background: var(--exchange-rest); }

        /* A ten-bar: same spacing as loose beads, held together by a wire (outline) */
        .bar {
          display: flex;
          gap: var(--bead-gap);
          outline: 2px solid var(--gb-wire);
          outline-offset: 2px;
          border-radius: 999px;
        }

        /* The field the pieces are dragged into */
        .zone {
          min-height: calc(var(--bead) + 2 * var(--space-2));
          border: 3px dashed var(--color-border);
          transition: border-color var(--duration-fast) ease, background var(--duration-fast) ease;
        }

        /* Placed pieces are buttons: a tap takes the piece away again */
        button.placed {
          padding: 0;
          font: inherit;
          cursor: pointer;
          position: relative;
        }
        button.bar.placed { border: none; background: transparent; }
        /* Taller tap area for a small single bead, without moving any bead */
        button.bead.placed::after { content: ''; position: absolute; inset: -12px 0; }
        button.placed:focus-visible { box-shadow: 0 0 0 4px var(--color-focus); }
        button.placed:disabled { cursor: default; opacity: 1; } /* solved: keep full colors */
        .zone.dragover { border-color: var(--color-primary); border-style: solid; background: var(--color-primary-soft); }
        .piece--new { animation: pop var(--duration-base) var(--ease-bounce); }
        @keyframes pop { from { transform: scale(0.4); opacity: 0; } to { transform: none; opacity: 1; } }

        /* The list: one ten-bar and one bead to drag (or tap) */
        /* Smaller beads in the list, so both pieces fit one row on a phone */
        .palette { --bead: clamp(8px, 2.3vw, 14px); --bead-gap: 1px; display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-2) var(--space-5); }
        .tile-wrap { display: flex; flex-direction: column; align-items: center; gap: 2px; }
        .tile {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: var(--touch-target);
          min-height: var(--touch-target);
          padding: var(--space-1);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          background: var(--color-surface);
          box-shadow: var(--shadow-card);
          cursor: grab;
          touch-action: none;
        }
        .tile:hover:not(:disabled) { border-color: var(--color-primary); transform: translateY(-2px); }
        .tile:active:not(:disabled) { cursor: grabbing; }
        .tile:disabled { opacity: 0.5; cursor: default; }
        .tile:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 2px; }
        .tile-name { font-size: 0.85rem; font-weight: 700; color: var(--color-text-muted); }

        .number { display: flex; align-items: center; gap: var(--space-2); }
        .number input { width: 3rem; padding: 0; }

        .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); }
        .actions button { padding: 0 var(--space-3); white-space: nowrap; }

        @media (prefers-reduced-motion: reduce) {
          .piece--new { animation: none; }
          .tile:hover:not(:disabled) { transform: none; }
        }
      </style>

      <form class="stage" novalidate>
        <div class="board">
          <div class="area before" role="img" aria-label="${str.pvWords(this._tens, this._units)}">
            ${this._numberRowsHTML()}
          </div>
          <div class="area zone" role="group"></div>
        </div>

        ${
          locked
            ? ''
            : `<div class="palette">
          ${this._paletteItem('tens', this._bar(), str.exTen, str.exAddTen)}
          ${this._paletteItem('units', this._beads(1, 'bead--rest'), str.exUnit, str.exAddUnit)}
        </div>`
        }

        ${this._digitsHTML(str, typed)}

        <div class="actions">
          <button type="submit" class="btn-check" ${locked ? 'disabled' : ''}>${str.check}</button>
          ${locked ? '' : `<button type="button" class="btn-reset">${str.tryAgain}</button>`}
        </div>

        ${this._feedbackRegion()}
      </form>
    `;

    const root = this.shadowRoot;
    const zone = root.querySelector('.zone');
    this._updateAfter();
    root.querySelectorAll('.tile').forEach((tile) => {
      const part = tile.dataset.part;
      makeDraggable(tile, zone, {
        onPlace: () => this._change(part, 1),
        createClone: () => {
          const clone = document.createElement('div');
          clone.className = 'drag-clone';
          clone.innerHTML = part === 'tens' ? this._bar() : this._beads(1, 'bead--rest');
          root.appendChild(clone);
          return clone;
        },
        isLocked: () => this._locked,
      });
    });
    // A tap on a placed piece takes it away (one listener for all pieces)
    zone.addEventListener('click', (e) => {
      const piece = e.target.closest('.placed');
      if (piece) this._change(piece.dataset.part, -1);
    });
    root.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      this._check();
    });
    root.querySelector('.btn-reset')?.addEventListener('click', () => this._reset());
  }
}

customElements.define('bead-exchange', BeadExchange);

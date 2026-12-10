import { t } from '../scripts/i18n.js';
import { stageCSS, feedbackCSS, columnsCSS } from '../scripts/component-styles.js';
import {
  tensUnitsHTML,
  numberCardHTML,
  placeValueCSS,
  tenBarHTML,
  unitBeadHTML,
  stampHTML,
} from '../scripts/place-value.js';
import { dragToZones, dragCloneCSS } from '../scripts/drag-tap.js';
import { ActivityElement } from './base-elements.js';

/** The two pieces / columns, in the order the tray shows them (ten first, so the
 *  tray order is not the same as the column order). */
const PIECES = ['ten', 'unit'];

/**
 * @element place-value-table
 * @description Activity (workbook p. 23 "iseci perle i zalepi ih u odgovarajuća polja"):
 *   a table introduces units and tens — number (1 / 10), graphic (dot / line) and
 *   beads. The bead row is empty; the child puts the single bead under "Jedinice" and
 *   the bar of ten beads under "Desetice".
 *
 *   Drag a bead into its field, or tap the bead, then its field (or the field first).
 *   A wrong field gives a kind "try again"; a right one keeps the bead there (green).
 *   Both placed = solved.
 *   Beads are golden like the ten-bar of lesson 1 (provisional, see pedagogy.md).
 *
 *   With `stamps` (workbook p. 44, lesson 12): the beads are shown, and a new row
 *   "Markice" is empty — the child places the green stamp "1" and the blue stamp "10".
 *
 * @attr {boolean} stamps - Place stamps (Montessori stamp game) instead of beads.
 *
 * @example
 * <place-value-table></place-value-table>
 * <place-value-table stamps></place-value-table>
 */
/** i18n keys per material, so stamps never get a message about beads. */
const TEXTS = {
  beads: {
    ten: 'pvTenPiece',
    unit: 'pvUnitPiece',
    slot: 'pvSlotLabel',
    wrong: 'pvWrongPlace',
    done: 'pvTableDone',
  },
  stamps: {
    ten: 'pvStampTen',
    unit: 'pvStampUnit',
    slot: 'pvStampSlotLabel',
    wrong: 'pvStampWrongPlace',
    done: 'pvStampsDone',
  },
};

class PlaceValueTable extends ActivityElement {
  /** Uses the two-column layout on wide screens (read by the sequencer). */
  static wide = true;

  _init() {
    this._stamps = this.hasAttribute('stamps');
    this._texts = TEXTS[this._stamps ? 'stamps' : 'beads'];
    this._placed = new Set(); // 'unit' | 'ten'
    this._selected = { piece: null, slot: null };
  }

  // ── Actions ────────────────────────────────────────────────────────────

  /**
   * First tap selects (a second tap on the same item deselects);
   * a tap on the other side tries to put the piece into the field.
   * @param {'piece'|'slot'} side
   * @param {'unit'|'ten'} kind
   */
  _pick(side, kind) {
    if (this._placed.has(kind)) return;
    const other = side === 'piece' ? 'slot' : 'piece';
    const otherKind = this._selected[other];

    if (otherKind === null) {
      this._selected[side] = this._selected[side] === kind ? null : kind;
      this._clearFeedback();
      this._render();
      return;
    }

    if (side === 'piece') this._place(kind, otherKind);
    else this._place(otherKind, kind);
  }

  /** Puts a piece into a field (after two taps or a drag): right field = placed. */
  _place(piece, slot) {
    this._selected = { piece: null, slot: null };
    if (piece !== slot) {
      this._setFeedback('retry', this._texts.wrong);
      this._render();
      return;
    }
    this._placed.add(piece);
    if (this._placed.size === PIECES.length) {
      this._setFeedback('success', this._texts.done);
      this._markSolved();
      return;
    }
    this._clearFeedback();
    this._render();
  }

  // ── View ───────────────────────────────────────────────────────────────

  /** The piece to place: a stamp, or one golden bead / a bar of ten golden beads. */
  _pieceHTML(kind) {
    if (this._stamps) return stampHTML(kind);
    return kind === 'ten' ? tenBarHTML() : unitBeadHTML();
  }

  _pieceLabel(kind) {
    return t()[this._texts[kind]];
  }

  _slotHTML(kind) {
    const str = t();
    const head = kind === 'ten' ? str.pvTensHead : str.pvUnitsHead;
    if (this._placed.has(kind)) {
      return `<div class="slot slot--done" role="img"
                   aria-label="${str[this._texts.slot](head)}: ${this._pieceLabel(kind)}">${this._pieceHTML(kind)}</div>`;
    }
    const selected = this._selected.slot === kind;
    return `<button type="button" class="slot ${selected ? 'slot--selected' : ''}" data-side="slot"
                    data-kind="${kind}" aria-pressed="${selected}"
                    aria-label="${str[this._texts.slot](head)}"></button>`;
  }

  _trayHTML() {
    return PIECES.filter((kind) => !this._placed.has(kind))
      .map((kind) => {
        const selected = this._selected.piece === kind;
        return `<button type="button" class="piece ${selected ? 'piece--selected' : ''}" data-side="piece"
                        data-kind="${kind}" aria-pressed="${selected}"
                        aria-label="${this._pieceLabel(kind)}">${this._pieceHTML(kind)}</button>`;
      })
      .join('');
  }

  _render() {
    const str = t();
    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${feedbackCSS}
        ${columnsCSS}
        ${placeValueCSS}
        ${dragCloneCSS}

        .stage {
          --gb-size: clamp(9px, 2.4vw, 13px);
          --stamp-size: clamp(1.4rem, 5vw, 1.8rem);
          --tu-size: clamp(6px, 1.6vw, 8px);
        }

        /* ── Table: words | units | tens ── */
        .pv { border-collapse: collapse; width: 100%; max-width: 440px; }
        .pv td > .gb { margin-inline: auto; } /* a single bead in the middle of its cell */
        /* Stamps are small: their fields don't need the height of a ten-bar */
        .pv--stamps .slot { min-height: calc(var(--stamp-size) + 2 * var(--space-4)); }
        .pv th, .pv td {
          border: 2px solid var(--color-border);
          padding: var(--space-2);
          text-align: center;
          vertical-align: middle;
        }
        .pv th { font-weight: 800; }
        .pv th[scope='row'] { color: var(--color-text-muted); font-size: 0.9em; }
        .pv .head-unit { color: var(--pv-unit); }
        .pv .head-ten { color: var(--pv-ten); }

        /* ── Empty bead field (in the table) ── */
        .slot {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: calc(10 * var(--gb-size) + 18px + var(--space-4));
          min-width: var(--touch-target);
          border: 3px dashed var(--color-border);
          border-radius: var(--radius-md);
          background: var(--color-surface);
          font-family: inherit;
          cursor: pointer;
          transition: border-color var(--duration-fast) ease, background var(--duration-fast) ease;
        }
        button.slot:hover, .slot--selected, .slot.dragover {
          border-color: var(--color-primary);
          background: var(--color-primary-soft);
        }
        .slot--done {
          border-style: solid;
          border-color: var(--color-success);
          background: var(--color-success-soft);
          cursor: default;
          animation: land var(--duration-slow) var(--ease-bounce) both;
        }
        @keyframes land {
          from { transform: translateY(-12px) scale(0.9); opacity: 0; }
          to   { transform: none; opacity: 1; }
        }

        /* ── Tray with the beads to place ── */
        .stage--stamps .tray { min-height: 0; } /* stamps need no room for a ten-bar */
        .tray {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-5);
          min-height: calc(10 * var(--gb-size) + 18px + var(--space-5));
        }
        .piece {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: var(--touch-target);
          min-height: var(--touch-target);
          padding: var(--space-3);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          background: var(--color-surface);
          box-shadow: var(--shadow-card);
          cursor: grab;
          touch-action: none; /* a finger drag moves the piece, not the page */
          transition: transform var(--duration-fast) ease, border-color var(--duration-fast) ease;
        }
        .piece:hover { transform: translateY(-2px); border-color: var(--color-primary); }
        .piece--selected {
          border-color: var(--color-primary);
          background: var(--color-primary-soft);
          transform: translateY(-4px);
        }
        .slot:focus-visible, .piece:focus-visible {
          outline: 3px solid var(--color-focus);
          outline-offset: 2px;
        }

        @media (prefers-reduced-motion: reduce) {
          .slot--done { animation: none; }
          .piece, .piece:hover, .piece--selected { transition: none; transform: none; }
        }
      </style>

      <div class="stage ${this._stamps ? 'stage--stamps' : ''}">
        <div class="columns">
          <div class="col">
            <table class="pv ${this._stamps ? 'pv--stamps' : ''}">
              <tr>
                <th scope="col">${str.pvWordsHead}</th>
                <th scope="col" class="head-unit">${str.pvUnitsHead}</th>
                <th scope="col" class="head-ten">${str.pvTensHead}</th>
              </tr>
              <tr>
                <th scope="row">${str.pvNumbersHead}</th>
                <td>${numberCardHTML(1)}</td>
                <td>${numberCardHTML(10)}</td>
              </tr>
              <tr>
                <th scope="row">${str.pvGraphicHead}</th>
                <td>${tensUnitsHTML(1)}</td>
                <td>${tensUnitsHTML(10)}</td>
              </tr>
              ${
                this._stamps
                  ? `<tr>
                <th scope="row">${str.pvBeadsHead}</th>
                <td>${unitBeadHTML()}</td>
                <td>${tenBarHTML()}</td>
              </tr>
              <tr>
                <th scope="row">${str.pvStampsHead}</th>
                <td>${this._slotHTML('unit')}</td>
                <td>${this._slotHTML('ten')}</td>
              </tr>`
                  : `<tr>
                <th scope="row">${str.pvBeadsHead}</th>
                <td>${this._slotHTML('unit')}</td>
                <td>${this._slotHTML('ten')}</td>
              </tr>`
              }
            </table>
          </div>
          <div class="col">
            <div class="tray">${this._trayHTML()}</div>
          </div>
        </div>

        ${this._feedbackRegion()}
      </div>
    `;

    // Real <button>s: click also covers Enter and Space from the keyboard.
    const root = this.shadowRoot;
    root.querySelectorAll('[data-side]').forEach((el) => {
      el.addEventListener('click', () => this._pick(el.dataset.side, el.dataset.kind));
    });
    // Drag a piece onto a field (the free fields are the drop zones)
    const slots = [...root.querySelectorAll('button.slot')];
    root.querySelectorAll('.piece').forEach((piece) => {
      dragToZones(piece, slots, {
        onDrop: (slot) => this._place(piece.dataset.kind, slot.dataset.kind),
        createClone: () => {
          const clone = document.createElement('div');
          clone.className = 'drag-clone';
          clone.innerHTML = this._pieceHTML(piece.dataset.kind);
          root.querySelector('.stage').append(clone); // inside .stage: same --stamp-size
          return clone;
        },
        isLocked: () => this._locked,
      });
    });
  }
}

customElements.define('place-value-table', PlaceValueTable);

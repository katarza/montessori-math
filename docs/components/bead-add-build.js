import './bead-bar.js';
import { t } from '../scripts/i18n.js';
import { add } from '../scripts/math.js';
import { stageCSS, feedbackCSS, operatorCSS, columnsCSS } from '../scripts/component-styles.js';
import {
  smallBeadsHTML,
  stripPaletteHTML,
  resultSlotHTML,
  stripPaletteCSS,
} from '../scripts/strip-palette.js';
import { makeDraggable, dragCloneCSS } from '../scripts/drag-tap.js';
import { ActivityElement } from './base-elements.js';

/**
 * @element bead-add-build
 * @description Activity: shows two bead bars and a palette of strips 1–10;
 *              child drags (or taps) the strip matching the sum to the result slot.
 *              Tapping is the keyboard/touch alternative to dragging.
 *              Dispatches CustomEvent('solved') when the correct strip is placed.
 *              Palette and result slot come from scripts/strip-palette.js.
 *
 * Layout:
 *   Row 1: [bead-bar a]  +  [bead-bar b]  =
 *   Row 2: [__________  result slot  __________]   ← placed bar same size as row 1
 *   Palette: compact strips 1–10
 *
 * @attr {number} a - First addend (1–9).
 * @attr {number} b - Second addend (1–9).
 *
 * @example
 * <bead-add-build a="3" b="5"></bead-add-build>
 */
class BeadAddBuild extends ActivityElement {
  /** Uses the two-column layout on wide screens (read by the sequencer). */
  static wide = true;

  _init() {
    this._a = this._intAttr('a', 1, 9, 1);
    this._b = this._intAttr('b', 1, 9, 1);
    this._sum = add(this._a, this._b);
    this._placed = 0;
  }

  // ── Actions ────────────────────────────────────────────────────────────

  _place(n) {
    if (this._locked) return;
    this._placed = n;
    if (n === this._sum) {
      this._setFeedback('success', 'addCorrectMsg', this._a, this._b);
      this._markSolved();
      return;
    }
    this._setFeedback('retry', 'retryMsg');
    this._render();
  }

  // ── Drag & drop (pointer events: mouse, touch and pen) ─────────────────

  /** Floating copy of a strip that follows the pointer while dragging. */
  _createDragClone(count) {
    const clone = document.createElement('div');
    clone.className = 'drag-clone';
    clone.innerHTML = smallBeadsHTML(count);
    this.shadowRoot.appendChild(clone);
    return clone;
  }

  /** Palette strip: drag onto the slot, tap, or Enter/Space (scripts/drag-tap.js). */
  _makeDraggable(item, zone) {
    const count = parseInt(item.dataset.count, 10);
    makeDraggable(item, zone, {
      onPlace: () => this._place(count),
      createClone: () => this._createDragClone(count),
      isLocked: () => this._locked,
    });
  }

  // ── View ───────────────────────────────────────────────────────────────

  _render() {
    const { _a: a, _b: b, _placed: placed, _locked: locked, _msgType: msgType } = this;
    const str = t();

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${operatorCSS}
        ${feedbackCSS}
        ${stripPaletteCSS}
        ${columnsCSS}

        /* --bead-size on .stage so every bead-bar (addends + result) has the same size */
        .stage { --bead-size: clamp(0.875rem, 2.8vw, 1.5rem); }

        /* ── Row 1: addend bars ── */
        .eq-row {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          flex-wrap: nowrap;
          align-self: stretch;
          justify-content: center;
        }


        /* Drag & drop specifics (the rest comes from stripPaletteCSS) */
        .drop-zone.dragover {
          border-color: var(--color-primary);
          border-style: solid;
          background: var(--color-primary-soft);
        }
        .pal-item { cursor: grab; touch-action: none; }
        .pal-item:active:not(:disabled) { cursor: grabbing; }

        /* Strip that follows the finger / mouse while dragging */
        ${dragCloneCSS}
        .drag-clone .pc { width: 20px; height: 20px; }
      </style>

      <div class="stage">
        <div class="columns">
        <div class="col">
        <!-- Row 1: addend bars -->
        <div class="eq-row" role="group" aria-label="${str.addInputLabel(a, b)}">
          <bead-bar count="${a}"></bead-bar>
          <span class="op" aria-hidden="true">+</span>
          <bead-bar count="${b}"></bead-bar>
          <span class="op" aria-hidden="true">=</span>
        </div>

        <!-- Row 2: result slot — its bead-bar inherits the same --bead-size -->
        ${resultSlotHTML({ placed, msgType, str })}
        </div>

        <!-- Palette: compact strips 1–10 -->
        <div class="col">
        ${stripPaletteHTML({ max: 10, placed, locked, msgType, str })}
        </div>
        </div>

        ${this._feedbackRegion()}
      </div>
    `;

    const zone = this.shadowRoot.querySelector('.drop-zone');
    this.shadowRoot
      .querySelectorAll('.pal-item')
      .forEach((item) => this._makeDraggable(item, zone));
  }
}

customElements.define('bead-add-build', BeadAddBuild);

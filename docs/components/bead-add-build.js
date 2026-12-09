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
import { ActivityElement } from './base-elements.js';

/** Pointer must move this many px before a tap becomes a drag. */
const DRAG_THRESHOLD = 8;

/** Is the point (x, y) inside the element's box? */
function isInside(el, x, y) {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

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

  /**
   * Makes a palette strip draggable. A short tap (no movement) places it directly.
   * @param {HTMLButtonElement} item
   * @param {HTMLElement} zone - the drop zone
   */
  _makeDraggable(item, zone) {
    const count = parseInt(item.dataset.count, 10);
    let startX = 0;
    let startY = 0;
    let clone = null; // exists only while dragging

    const stopDrag = () => {
      clone?.remove();
      clone = null;
      zone.classList.remove('dragover');
    };

    item.addEventListener('pointerdown', (e) => {
      if (this._locked) return;
      e.preventDefault();
      item.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startY = e.clientY;
    });

    item.addEventListener('pointermove', (e) => {
      if (!item.hasPointerCapture(e.pointerId)) return;
      if (!clone && Math.hypot(e.clientX - startX, e.clientY - startY) > DRAG_THRESHOLD) {
        clone = this._createDragClone(count);
      }
      if (!clone) return;
      clone.style.left = `${e.clientX - clone.offsetWidth / 2}px`;
      clone.style.top = `${e.clientY - clone.offsetHeight / 2}px`;
      zone.classList.toggle('dragover', isInside(zone, e.clientX, e.clientY));
    });

    item.addEventListener('pointerup', (e) => {
      if (!item.hasPointerCapture(e.pointerId)) return;
      const wasDragging = clone !== null;
      stopDrag();
      // Tap → place directly; drag → place only when dropped on the zone.
      if (!wasDragging || isInside(zone, e.clientX, e.clientY)) this._place(count);
    });

    item.addEventListener('pointercancel', stopDrag);

    // Keyboard (Enter / Space) fires a click with detail === 0.
    // Mouse/touch clicks (detail > 0) are already handled by pointerup above.
    item.addEventListener('click', (e) => {
      if (e.detail === 0) this._place(count);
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
        .drag-clone {
          position: fixed;
          z-index: 10;
          pointer-events: none;
          display: flex;
          align-items: center;
          gap: 3px;
          padding: var(--space-2) var(--space-3);
          background: var(--color-surface);
          border-radius: var(--radius-sm);
          box-shadow: var(--shadow-raised);
          opacity: 0.92;
          transform: rotate(-3deg);
        }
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

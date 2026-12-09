import './bead-bar.js';
import { t } from '../scripts/i18n.js';
import { add } from '../scripts/math.js';
import { stageCSS, beadColorsCSS, feedbackCSS } from '../scripts/component-styles.js';
import { ActivityElement } from './base-elements.js';

/** Pointer must move this many px before a tap becomes a drag. */
const DRAG_THRESHOLD = 8;

/** Is the point (x, y) inside the element's box? */
function isInside(el, x, y) {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

/** Markup for n small beads in the color of n. */
const smallBeads = (n) => `<span class="pc pc--${n}" aria-hidden="true"></span>`.repeat(n);

/**
 * @element bead-add-build
 * @description Activity: shows two bead bars and a palette of strips 1–10;
 *              child drags (or taps) the strip matching the sum to the result slot.
 *              Tapping is the keyboard/touch alternative to dragging.
 *              Dispatches CustomEvent('solved') when the correct strip is placed.
 *
 * Layout:
 *   Row 1: [bead-bar a]  +  [bead-bar b]  =
 *   Row 2: [__________  drop zone  __________]   ← placed bar same size as row 1
 *   Palette: compact strips 1–10
 *
 * @attr {number} a - First addend (1–9).
 * @attr {number} b - Second addend (1–9).
 *
 * @example
 * <bead-add-build a="3" b="5"></bead-add-build>
 */
class BeadAddBuild extends ActivityElement {
  _init() {
    this._a      = this._intAttr('a', 1, 9, 1);
    this._b      = this._intAttr('b', 1, 9, 1);
    this._sum    = add(this._a, this._b);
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
    clone.innerHTML = smallBeads(count);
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
    let clone  = null;   // exists only while dragging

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
      clone.style.top  = `${e.clientY - clone.offsetHeight / 2}px`;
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

    const paletteItems = Array.from({ length: 10 }, (_, i) => i + 1).map((n) => {
      const isPlaced = placed === n;
      const modifier = isPlaced ? (locked ? 'pal-item--success' : 'pal-item--retry')
                     : locked   ? 'pal-item--done'
                     : '';
      return `
        <button class="pal-item ${modifier}" data-count="${n}"
                aria-label="${str.beadLabel(n)}" aria-pressed="${isPlaced}"
                ${locked ? 'disabled' : ''}>
          <span class="beads">${smallBeads(n)}</span>
        </button>`;
    }).join('');

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${feedbackCSS}
        ${beadColorsCSS('pc', '1px')}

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

        .op {
          font-size: clamp(1.5rem, 4vw, 2.5rem);
          font-weight: 800;
          line-height: 1;
          color: var(--color-primary);
          user-select: none;
          flex-shrink: 0;
        }

        /* ── Row 2: result drop zone ── */
        .drop-zone {
          align-self: stretch;
          min-height: calc(var(--bead-size) + 32px);
          border: 3px dashed var(--color-border);
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-2) var(--space-4);
          transition: border-color var(--duration-fast) ease,
                      background   var(--duration-fast) ease;
        }
        .drop-zone.dragover {
          border-color: var(--color-primary);
          border-style: solid;
          background: var(--color-primary-soft);
        }
        .drop-zone--success {
          border-style: solid;
          border-color: var(--color-success);
          background: var(--color-success-soft);
        }
        .drop-zone--retry {
          border-style: solid;
          border-color: var(--color-retry);
          background: var(--color-retry-soft);
        }
        .drop-zone__placeholder {
          font-size: clamp(1.5rem, 4vw, 2.5rem);
          font-weight: 800;
          color: var(--color-text-muted);
          user-select: none;
          line-height: 1;
        }

        /* ── Palette: 2-column grid of compact strips ── */
        .palette {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-2);
          align-self: stretch;
        }

        .pal-item {
          display: flex;
          align-items: center;
          padding: 10px;
          font-family: inherit;
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          background: var(--color-surface);
          cursor: grab;
          touch-action: none;
          user-select: none;
          min-height: 3rem;
          transition: transform    var(--duration-fast) ease,
                      border-color var(--duration-fast) ease,
                      box-shadow   var(--duration-fast) ease;
          box-shadow: var(--shadow-card);
        }
        .pal-item:hover:not(:disabled) {
          border-color: var(--color-primary);
          transform: translateY(-2px);
          box-shadow: var(--shadow-raised);
        }
        .pal-item:active:not(:disabled) { transform: scale(0.96); cursor: grabbing; }
        .pal-item:focus-visible {
          outline: 3px solid var(--color-focus);
          outline-offset: 3px;
        }
        .pal-item--success {
          border-color: var(--color-success);
          background: var(--color-success-soft);
          cursor: default;
        }
        .pal-item--retry {
          border-color: var(--color-retry);
          background: var(--color-retry-soft);
        }
        .pal-item--done { opacity: 0.45; cursor: not-allowed; }

        .beads { display: flex; align-items: center; gap: 3px; flex-wrap: wrap; }

        /* Compact bead circles (colors from beadColorsCSS) */
        .pc {
          display: inline-block;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          flex-shrink: 0;
          box-shadow: inset -1px -1px 2px rgb(0 0 0 / 0.2);
        }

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
        <!-- Row 1: addend bars -->
        <div class="eq-row" role="group" aria-label="${str.addInputLabel(a, b)}">
          <bead-bar count="${a}"></bead-bar>
          <span class="op" aria-hidden="true">+</span>
          <bead-bar count="${b}"></bead-bar>
          <span class="op" aria-hidden="true">=</span>
        </div>

        <!-- Row 2: result drop zone — bead-bar here inherits the same --bead-size -->
        <div class="drop-zone drop-zone--${msgType}" role="img"
             aria-label="${placed ? str.beadLabel(placed) : str.chooseNum}">
          ${placed
            ? `<bead-bar count="${placed}"></bead-bar>`
            : '<span class="drop-zone__placeholder" aria-hidden="true">?</span>'}
        </div>

        <!-- Palette: compact strips 1–10 -->
        <div class="palette" role="group" aria-label="${str.chooseNum}">
          ${paletteItems}
        </div>

        <div class="feedback feedback--${msgType}" role="status" aria-live="polite">${this._feedbackHTML()}</div>
      </div>
    `;

    const zone = this.shadowRoot.querySelector('.drop-zone');
    this.shadowRoot.querySelectorAll('.pal-item').forEach((item) => this._makeDraggable(item, zone));
  }
}

customElements.define('bead-add-build', BeadAddBuild);

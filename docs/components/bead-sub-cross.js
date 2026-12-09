import './bead-bar.js';
import { t } from '../scripts/i18n.js';
import { subtract } from '../scripts/math.js';
import {
  stageCSS,
  buttonCSS,
  feedbackCSS,
  beadColorsCSS,
  operatorCSS,
  columnsCSS,
} from '../scripts/component-styles.js';
import { stripPaletteHTML, resultSlotHTML, stripPaletteCSS } from '../scripts/strip-palette.js';
import { ActivityElement } from './base-elements.js';

/**
 * @element bead-sub-cross
 * @description Activity (workbook "precrtaj perle, zalepi traku sa rezultatom"):
 *   the child crosses out as many beads of the first bar as the second bar shows
 *   (one bead per tap on "+"), then picks the strip with the beads that are left.
 *
 *   Motion shows the subtraction: a slash is drawn over each newly crossed bead and
 *   a dashed frame around the remaining beads shrinks with every cross; the chosen
 *   strip lands in the result slot. Only changed beads animate (no full re-render).
 *
 * @attr {number}  a      - Minuend: beads in the first bar (1–9).
 * @attr {number}  b      - Subtrahend: beads to cross out (1–a).
 * @attr {boolean} sign   - Show the "−" sign before the lower bar (workbook Akt. 14).
 *                          Without it the lower bar is boxed, as on workbook p. 20.
 *   The two bars are always stacked and left-aligned bead under bead, so the child
 *   sees which upper beads to cross: the ones above the lower beads.
 * @attr {boolean} plain  - Uncolored (outlined) beads, as drawn on workbook p. 20.
 * @attr {boolean} preset - Beads already crossed (the workbook's worked example).
 *
 * @example
 * <bead-sub-cross a="9" b="7" plain preset></bead-sub-cross>
 * <bead-sub-cross a="9" b="5" sign></bead-sub-cross>
 */
class BeadSubCross extends ActivityElement {
  /** Uses the two-column layout on wide screens (read by the sequencer). */
  static wide = true;

  _init() {
    this._a = this._intAttr('a', 1, 9, 1);
    this._b = this._intAttr('b', 1, this._a, 1); // never more than there is
    this._result = subtract(this._a, this._b);
    this._preset = this.hasAttribute('preset');
    this._resetState();
  }

  _resetState() {
    this._crossed = this._preset ? this._b : 0;
    this._placed = 0;
  }

  // ── Actions ────────────────────────────────────────────────────────────

  /** @param {1|-1} delta - cross one more bead (+1) or give one back (−1) */
  _changeCrossed(delta) {
    if (this._locked) return;
    this._crossed = Math.min(this._a, Math.max(0, this._crossed + delta));
    this._clearFeedback();
    this._updateBeads(); // animate only what changed
  }

  _place(n) {
    if (this._locked) return;
    this._placed = n;
    this._clearFeedback();
    this._render();
  }

  _check() {
    if (this._crossed !== this._b) this._setFeedback('retry', 'crossMsg', this._b);
    else if (this._placed === 0) this._setFeedback('retry', 'pickStripMsg');
    else if (this._placed !== this._result) this._setFeedback('retry', 'retryMsg');
    else {
      this._setFeedback('success', 'subCorrectMsg', this._a, this._b, this._result);
      this._markSolved();
      return;
    }
    this._render();
  }

  _reset() {
    this._locked = false;
    this._resetState();
    this._clearFeedback();
    this._render();
  }

  // ── View ───────────────────────────────────────────────────────────────

  /** Syncs crossed beads, the frame around the remaining beads and the buttons. */
  _updateBeads() {
    const root = this.shadowRoot;
    const left = subtract(this._a, this._crossed);
    const minuend = root.querySelector('.minuend');
    minuend.style.setProperty('--count', this._a);
    minuend.style.setProperty('--crossed', this._crossed);
    minuend.setAttribute('aria-label', t().minuendLabel(this._a, this._crossed, left));
    root.querySelectorAll('.mbead').forEach((bead, i) => {
      bead.classList.toggle('mbead--crossed', i < this._crossed);
    });
    root.querySelector('.left-box').classList.toggle('left-box--hidden', left === 0);
    root.querySelector('[data-delta="-1"]').disabled = this._locked || this._crossed === 0;
    root.querySelector('[data-delta="1"]').disabled = this._locked || this._crossed === this._a;
    this._updateFeedback();
  }

  _render() {
    const { _a: a, _b: b, _placed: placed, _locked: locked, _msgType: msgType } = this;
    const str = t();
    const plain = this.hasAttribute('plain');
    const withSign = this.hasAttribute('sign');
    // Same bead shape, size and spacing in both rows, so each lower bead sits
    // exactly under the upper bead it "takes away".
    const colorOf = (n) => (plain ? 'mbead--plain' : `mbead--${n}`);
    const minuendBeads = `<span class="mbead ${colorOf(a)}"></span>`.repeat(a);
    const subtrahendBeads = `<span class="sbead ${colorOf(b)}"></span>`.repeat(b);

    this.shadowRoot.innerHTML = `
      <style>
        ${stageCSS}
        ${operatorCSS}
        ${buttonCSS}
        ${feedbackCSS}
        ${stripPaletteCSS}
        ${columnsCSS}
        ${beadColorsCSS('mbead')}

        .stage {
          --bead-size: clamp(1rem, 4.6vw, 2rem);
          --bead-gap: var(--space-1);
          --bead-step: calc(var(--bead-size) + var(--bead-gap));
          /* Compact, so the whole task fits a phone screen without scrolling */
          gap: var(--space-3);
          padding-inline: var(--space-3);
        }
        .drop-zone { min-height: calc(var(--bead-size) + 20px); padding-block: var(--space-1); }

        /*
         * Written like a column subtraction:   [   ] [● ● ● ● ● ● ● ● ●] [   ]
         *                                      [ − ] [● ● ● ● ●        ] [ = ]
         * Both bead rows start at the same x (same padding and border), so the
         * lower beads line up under the upper beads that get crossed out.
         */
        .problem {
          display: grid;
          grid-template-columns: auto auto auto;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
        }
        .row {
          justify-self: start;
          position: relative;
          display: flex;
          gap: var(--bead-gap);
          padding: var(--space-2);
          border: 2px solid transparent;
          border-radius: var(--radius-md);
        }
        /* Workbook p. 20 draws the second bar inside a box */
        .row--boxed { border-color: var(--color-border); }

        /* ── Beads (upper row can be crossed out, from the left like the workbook) ── */
        .mbead,
        .sbead {
          position: relative;
          width: var(--bead-size);
          height: var(--bead-size);
          border-radius: 50%;
          flex-shrink: 0;
          box-sizing: border-box;
          box-shadow: 0 2px 6px rgb(0 0 0 / 0.15);
          transition: opacity var(--duration-base) ease;
        }
        .mbead--plain {
          background: var(--bead-plain);
          border: 2px solid var(--bead-plain-border);
          box-shadow: none;
        }
        /* The slash is drawn from bottom-left to top-right when a bead is crossed */
        .mbead::after {
          content: '';
          position: absolute;
          left: -15%;
          top: 50%;
          width: 130%;
          height: 3px;
          border-radius: 2px;
          background: var(--color-text);
          transform: rotate(-55deg) scaleX(0);
          transition: transform var(--duration-base) var(--ease-out);
        }
        .mbead--crossed { opacity: 0.45; }
        .mbead--crossed::after { transform: rotate(-55deg) scaleX(1); }

        /* Dashed frame around the beads that are left — it shrinks as beads are crossed */
        .left-box {
          position: absolute;
          top: 2px;
          bottom: 2px;
          left: calc(var(--crossed) * var(--bead-step) + var(--space-1) - 2px);
          width: calc((var(--count) - var(--crossed)) * var(--bead-step) + var(--space-1));
          border: 2px dashed var(--color-primary);
          border-radius: var(--radius-md);
          pointer-events: none;
          transition: left var(--duration-slow) var(--ease-out),
                      width var(--duration-slow) var(--ease-out),
                      opacity var(--duration-base) ease;
        }
        .left-box--hidden { opacity: 0; }

        /* ── Cross / give back ── */
        .stepper { display: flex; align-items: center; gap: var(--space-3); }
        /* Icon between the buttons: a crossed bead */
        .stepper__icon { position: relative; width: 2rem; height: 2rem; border-radius: 50%;
          border: 2px solid var(--bead-plain-border); box-sizing: border-box; }
        .stepper__icon::after {
          content: ''; position: absolute; left: -15%; top: 50%; width: 130%; height: 3px;
          border-radius: 2px; background: var(--color-text); transform: rotate(-55deg);
        }

        .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); }
        /* Narrower buttons so "Proveri" and "Pokušaj ponovo" share one row on phones */
        .actions button { padding: 0 var(--space-3); }

        @media (prefers-reduced-motion: reduce) {
          .mbead, .mbead::after, .left-box { transition: none; }
        }
      </style>

      <div class="stage">
        <div class="columns">
        <div class="col">
        <div class="problem">
          <span aria-hidden="true"></span>
          <div class="row minuend" role="img">
            ${minuendBeads}
            <span class="left-box" aria-hidden="true"></span>
          </div>
          <span aria-hidden="true"></span>

          <span class="op" aria-hidden="true">${withSign ? '−' : ''}</span>
          <div class="row subtrahend ${withSign ? '' : 'row--boxed'}" role="img"
               aria-label="${str.beadLabel(b)}">${subtrahendBeads}</div>
          <span class="op" aria-hidden="true">=</span>
        </div>

        <div class="stepper" role="group" aria-label="${str.crossBead}">
          <button type="button" class="btn-step" data-delta="-1" aria-label="${str.uncrossBead}">−</button>
          <span class="stepper__icon" aria-hidden="true"></span>
          <button type="button" class="btn-step" data-delta="1" aria-label="${str.crossBead}">+</button>
        </div>
        </div>

        <div class="col">
        ${resultSlotHTML({ placed, msgType, str })}

        ${stripPaletteHTML({ max: 9, placed, locked, msgType, columns: 3, str })}

        <div class="actions">
          <button type="button" class="btn-check" ${locked ? 'disabled' : ''}>${str.check}</button>
          ${locked ? '' : `<button type="button" class="btn-reset">${str.tryAgain}</button>`}
        </div>
        </div>
        </div>

        ${this._feedbackRegion()}
      </div>
    `;

    const root = this.shadowRoot;
    this._updateBeads();
    root.querySelectorAll('.btn-step').forEach((btn) => {
      btn.addEventListener('click', () => this._changeCrossed(Number(btn.dataset.delta)));
    });
    root.querySelectorAll('.pal-item').forEach((item) => {
      item.addEventListener('click', () => this._place(Number(item.dataset.count)));
    });
    root.querySelector('.btn-check').addEventListener('click', () => this._check());
    root.querySelector('.btn-reset')?.addEventListener('click', () => this._reset());
  }
}

customElements.define('bead-sub-cross', BeadSubCross);

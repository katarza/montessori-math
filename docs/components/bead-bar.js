import { t } from '../scripts/i18n.js';
import { beadColorsCSS } from '../scripts/component-styles.js';
import { ScriptAwareElement } from './base-elements.js';

/**
 * @element bead-bar
 * @description Displays a Montessori bead bar.
 *   For 1–10: N beads in the standard color for that number.
 *   For 11–19: a golden 10-bar on top + (N-10) unit-colored beads below.
 *
 * @attr {number}  count - Number of beads to show (0–19).
 * @attr {boolean} plain - Outlined beads without Montessori colors (workbook pages that
 *                         show uncolored beads, e.g. lesson-005 Aktivnost 13).
 * @cssprop --bead-size          - diameter of one bead
 * @cssprop --bead-bar-padding   - space around each row (default: space-2 space-3)
 * @cssprop --bead-bar-gap       - space between beads (default: space-1)
 *
 * @example
 * <bead-bar count="5"></bead-bar>
 * <bead-bar count="15"></bead-bar>
 */
class BeadBar extends ScriptAwareElement {
  static get observedAttributes() {
    return ['count', 'plain'];
  }

  attributeChangedCallback() {
    if (this.shadowRoot) this._render();
  }

  _render() {
    const n = this._intAttr('count', 0, 19, 0);
    const isTeen = n > 10;
    const units = isTeen ? n - 10 : n;

    const row = (length, color) => {
      const cls = this.hasAttribute('plain') ? 'bead--plain' : `bead--${color}`;
      const bead = `<span class="bead ${cls}"></span>`;
      return `<div class="bar">${bead.repeat(length)}</div>`;
    };

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: inline-block; }

        .wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-1);
        }

        .bar {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: var(--bead-bar-gap, var(--space-1));
          /* A parent may tighten this when space is short (e.g. bead-add-equation on phones) */
          padding: var(--bead-bar-padding, var(--space-2) var(--space-3));
        }

        .bead {
          /* Responsive size: at 390px ≈ 21px so 10 beads fit in ~270px; full 2rem at ≥580px */
          width:  var(--bead-size, clamp(1.25rem, 5.5vw, 2rem));
          height: var(--bead-size, clamp(1.25rem, 5.5vw, 2rem));
          border-radius: 50%;
          display: inline-block;
          flex-shrink: 0;
          box-sizing: border-box; /* the outlined bead 7 is not bigger than the others */
          box-shadow: 0 2px 6px rgb(0 0 0 / 0.15);
        }

        ${beadColorsCSS('bead')}
        .bead--plain {
          background: var(--bead-plain);
          border: 2px solid var(--bead-plain-border);
          box-sizing: border-box;
          box-shadow: none;
        }
      </style>
      <div class="wrap" role="img" aria-label="${t().beadLabel(n)}">
        ${isTeen ? row(10, 10) : ''}
        ${row(units, units)}
      </div>
    `;
  }
}

customElements.define('bead-bar', BeadBar);

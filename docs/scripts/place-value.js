/**
 * Tens and units (place value), as drawn in the workbook "Brojevi do 99" (p. 23–27):
 *   graphic – a ten is a blue vertical line, a unit is a green dot;
 *   card    – a number card with the tens digit blue and the units digit green.
 *
 * Plain HTML helpers (no own Shadow DOM), so a component can put them inside its
 * buttons and give the button the accessible name. Include placeValueCSS once.
 * The pictures are decorative (aria-hidden); the host provides a text label.
 */
import { placeValue } from './math.js';

/**
 * Lines for the tens, then a column of dots for the units, bottom-aligned.
 * A line is as tall as a column of ten dots: one ten = ten units.
 * @param {number} n - 0–99
 * @param {{ tens: number, units: number, mark: 'circle'|'cross' }} [taken] - Subtraction:
 *   the last `tens` lines and the last `units` dots are circled or crossed out.
 */
export function tensUnitsHTML(n, taken = { tens: 0, units: 0, mark: 'circle' }) {
  const { tens, units } = placeValue(n);
  const items = (kind, count, takenCount) =>
    Array.from({ length: count }, (_, i) =>
      i >= count - takenCount
        ? `<span class="tu__${kind} tu__taken--${taken.mark}"></span>`
        : `<span class="tu__${kind}"></span>`,
    ).join('');
  const lines = items('ten', tens, taken.tens);
  const dots = items('dot', units, taken.units);
  const cls = tens ? 'tu tu--tens' : 'tu'; // only lines need the full ten-dot height
  return `<span class="${cls}" aria-hidden="true">${lines}${
    units ? `<span class="tu__units">${dots}</span>` : ''
  }</span>`;
}

/**
 * Number card: tens digit blue, units digit green (one-digit numbers: green only).
 * @param {number} n - 0–99
 */
export function numberCardHTML(n) {
  const { tens, units } = placeValue(n);
  const ten = tens ? `<span class="card__digit card__digit--ten">${tens}</span>` : '';
  return `<span class="card" aria-hidden="true">${ten}<span class="card__digit card__digit--unit">${units}</span></span>`;
}

/**
 * Montessori golden bead material: one golden bead, or a bar of ten golden beads.
 * (Golden like the ten-bar of lesson 1 — provisional, see pedagogy.md.)
 */
export const unitBeadHTML = () => '<span class="gb"></span>';
export const tenBarHTML = () => `<span class="ten-bar">${unitBeadHTML().repeat(10)}</span>`;

/**
 * Montessori stamp game ("markice", workbook p. 44–47): a blue stamp "10" for a ten,
 * a green stamp "1" for a unit.
 * @param {'ten'|'unit'} kind
 */
export const stampHTML = (kind) =>
  `<span class="stamp stamp--${kind}">${kind === 'ten' ? 10 : 1}</span>`;

/**
 * A number in stamps: a column of "10" stamps next to a column of "1" stamps,
 * both starting at the top (as in the workbook).
 * @param {number} n - 0–99
 * @param {number} [slots=0] - Fill each column up to this many stamps with empty
 *   (uncolored) ones, like the workbook columns of 9 stamps the child colors.
 */
export function stampsHTML(n, slots = 0) {
  const { tens, units } = placeValue(n);
  const column = (kind, count) => {
    const empty = `<span class="stamp stamp--empty">${kind === 'ten' ? 10 : 1}</span>`;
    return stampHTML(kind).repeat(count) + empty.repeat(Math.max(0, slots - count));
  };
  return `<span class="stamps" aria-hidden="true">
      <span class="stamps__col">${column('ten', tens)}</span>
      <span class="stamps__col">${column('unit', units)}</span>
    </span>`;
}

/**
 * Styles for the pictures, the stamps (size: --stamp-size), the golden beads (size: --gb-size) and the blue/green
 * digit inputs (`input.in--ten`, `input.in--unit`).
 * Size with --tu-size on a parent (diameter of one dot; default 8px);
 * --tu-units-gap sets the space between the lines and the dots.
 */
export const placeValueCSS = `
  .tu {
    --tu-dot: var(--tu-size, 8px);
    --tu-gap: calc(var(--tu-dot) * 0.45);
    display: inline-flex;
    align-items: flex-end;
    gap: calc(var(--tu-dot) * 0.9);
  }
  .tu--tens { height: calc(10 * var(--tu-dot) + 9 * var(--tu-gap)); }
  .tu__ten {
    width: max(3px, calc(var(--tu-dot) * 0.45));
    height: 100%;
    border-radius: 2px;
    background: var(--pv-ten);
  }
  .tu__units {
    display: flex;
    flex-direction: column;
    gap: var(--tu-gap);
    margin-inline-start: var(--tu-units-gap, calc(var(--tu-dot) * 0.3));
  }
  .tu__dot {
    width: var(--tu-dot);
    height: var(--tu-dot);
    border-radius: 50%;
    background: var(--pv-unit);
  }
  /* Subtraction: what is taken away is circled (a ring) or crossed out (a slash) */
  .tu__ten, .tu__dot { position: relative; }
  .tu__taken--circle {
    outline: 2px solid var(--color-text);
    outline-offset: 2px;
    border-radius: var(--radius-pill);
  }
  .tu__taken--cross::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    width: calc(var(--tu-dot) * 2.2);
    height: 2px;
    background: var(--color-text);
    transform: translate(-50%, -50%) rotate(-55deg);
  }

  .card {
    display: inline-flex;
    border: 2px solid var(--color-border);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    font-size: clamp(1.6rem, 5vw, 2.4rem);
    font-weight: 800;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }
  .card__digit { padding: var(--space-1) var(--space-2); }
  .card__digit + .card__digit { border-inline-start: 2px solid var(--color-border); }
  .card__digit--ten { color: var(--pv-ten); }
  .card__digit--unit { color: var(--pv-unit); }

  /* Stamps: blue "10", green "1"; white text (5.0:1 and 4.6:1) */
  .stamps { display: inline-flex; align-items: flex-start; gap: 1px; }
  .stamps__col { display: flex; flex-direction: column; gap: 1px; }
  .stamp {
    display: flex;
    align-items: center;
    justify-content: center;
    width: calc(var(--stamp-size, 1.25rem) * 1.5);
    height: var(--stamp-size, 1.25rem);
    font-size: calc(var(--stamp-size, 1.25rem) * 0.55);
    font-weight: 800;
    line-height: 1;
    color: var(--color-on-primary);
    border-radius: 2px;
  }
  .stamp--ten { background: var(--pv-ten); }
  .stamp--unit { background: var(--pv-unit); }
  /* Not colored yet: white with a thin outline (inset, so the size stays the same) */
  .stamp--empty {
    background: var(--color-surface);
    color: var(--color-text-muted);
    font-weight: 700;
    box-shadow: inset 0 0 0 1px var(--color-border);
  }

  /* Digit inputs: tens digit blue, units digit green ("poštujući kôd boja") */
  input.in--ten { color: var(--pv-ten); border-color: var(--pv-ten); }
  input.in--unit { color: var(--pv-unit); border-color: var(--pv-unit); }

  .gb {
    display: block;
    width: var(--gb-size, 12px);
    height: var(--gb-size, 12px);
    border-radius: 50%;
    background: var(--bead-color-10);
    box-shadow: inset 0 -2px 0 rgb(0 0 0 / 0.15);
  }
  /* A ten-bar is held together by a wire: an outline around its ten beads,
     so it never looks like ten loose beads */
  .ten-bar {
    display: inline-flex; /* only as wide as the beads, also in a table cell */
    flex-direction: column;
    gap: 1px;
    padding: 1px;
    border: 2px solid var(--gb-wire);
    border-radius: 999px;
  }
`;

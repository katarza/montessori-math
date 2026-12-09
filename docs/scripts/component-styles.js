/**
 * Shared Shadow DOM CSS snippets for components.
 * Shadow DOM does not see page stylesheets (except CSS custom properties),
 * so common rules live here once and each component embeds what it needs
 * inside its own <style> block. Change a rule here → every component follows.
 */

/** The "stage": vertical, centered column that holds an activity. */
export const stageCSS = `
  :host { display: block; }
  .stage {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-4);
    padding: var(--space-5);
  }
`;

/**
 * Montessori bead colors as CSS classes: `.<prefix>--1` … `.<prefix>--10`.
 * Values come from tokens.css (--bead-color-N), never hardcoded here.
 * @param {string} prefix        - class prefix, e.g. 'bead' → .bead--1 … .bead--10
 * @param {string} [border='2px'] - border width of the cream bead 7 (small beads → '1px')
 * @returns {string}
 */
export function beadColorsCSS(prefix, border = '2px') {
  const rules = [];
  for (let n = 1; n <= 10; n++) {
    rules.push(`.${prefix}--${n} { background: var(--bead-color-${n}); }`);
  }
  // Bead 7 is cream/white – a thin border keeps it visible on white cards.
  rules.push(`.${prefix}--7 { border: ${border} solid var(--bead-color-7-border); }`);
  return rules.join('\n');
}

/** Base look of every button + primary "Proveri" and secondary "↺" buttons. */
export const buttonCSS = `
  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: inherit;
    font-weight: 800;
    border: none;
    border-radius: var(--radius-pill);
    cursor: pointer;
    user-select: none;
    transition: transform  var(--duration-fast) ease,
                background var(--duration-fast) ease,
                box-shadow var(--duration-fast) ease;
  }
  button:active:not(:disabled) { transform: scale(0.95); }
  button:disabled { opacity: 0.4; cursor: not-allowed; }
  button:focus-visible {
    outline: 3px solid var(--color-focus);
    outline-offset: 3px;
  }

  .btn-check,
  .btn-reset {
    height: var(--touch-target);
    padding: 0 var(--space-5);
    font-size: var(--font-size-body);
  }
  .btn-check {
    background: var(--color-primary);
    color: var(--color-on-primary);
    box-shadow: 0 4px 14px rgb(var(--color-primary-rgb) / 0.4);
  }
  .btn-check:hover:not(:disabled) { background: var(--color-primary-dk); }
  .btn-reset {
    background: transparent;
    border: 2px solid var(--color-border);
    color: var(--color-text-muted);
  }
  .btn-reset:hover:not(:disabled) { background: var(--color-border); }

  /* Square − / + stepper buttons (strips, crossing beads) */
  .btn-step {
    width: var(--touch-target);
    height: var(--touch-target);
    font-size: 1.75rem;
    background: var(--color-surface);
    border: 2px solid var(--color-border);
    color: var(--color-text);
  }
  .btn-step:hover:not(:disabled) {
    background: var(--color-primary-soft);
    border-color: var(--color-primary);
  }
`;

/** Big number input used for answers (width is set by each component). */
export const numberInputCSS = `
  input[type="number"] {
    height: var(--touch-target);
    font-size: clamp(1.5rem, 4vw, 2.5rem);
    font-family: inherit;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    text-align: center;
    border: 2px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    color: var(--color-text);
    -moz-appearance: textfield;
    appearance: textfield;
    transition: border-color var(--duration-fast) ease;
  }
  input[type="number"]::-webkit-inner-spin-button,
  input[type="number"]::-webkit-outer-spin-button { display: none; }
  input[type="number"]:focus-visible {
    border-color: var(--color-primary);
    outline: 3px solid var(--color-focus);
    outline-offset: 2px;
  }
  input[type="number"]:disabled {
    background: var(--color-primary-soft);
    color: var(--color-text-muted);
    caret-color: transparent;
    cursor: not-allowed;
  }
`;

/**
 * Feedback line (aria-live): green on success, warm orange + gentle wiggle on retry.
 * Includes the ✓ celebrate animation. Respects prefers-reduced-motion.
 */
export const feedbackCSS = `
  .feedback {
    font-weight: 800;
    font-size: var(--font-size-instr);
    min-height: 1.5em;
    text-align: center;
  }
  .feedback--success { color: var(--color-success); }
  .feedback--retry   { color: var(--color-retry); animation: wiggle 300ms ease-in-out; }

  @keyframes wiggle {
    0%,100% { transform: rotate(0deg); }
    25%     { transform: rotate(-3deg); }
    75%     { transform: rotate(3deg); }
  }
  @keyframes celebrate {
    0%   { transform: scale(0) rotate(-15deg); opacity: 0; }
    60%  { transform: scale(1.2);              opacity: 1; }
    100% { transform: scale(1);                opacity: 1; }
  }
  .celebrate {
    display: inline-block;
    animation: celebrate var(--duration-slow) var(--ease-bounce) both;
  }
  @media (prefers-reduced-motion: reduce) {
    .feedback--retry, .celebrate { animation: none; }
  }
`;

/** Math operators (+ − =) between bead bars and inputs, in the lesson accent color. */
export const operatorCSS = `
  .op {
    font-size: clamp(1.5rem, 4vw, 2.5rem);
    font-weight: 800;
    line-height: 1;
    color: var(--color-primary);
    font-variant-numeric: tabular-nums;
    text-align: center;
    user-select: none;
    flex-shrink: 0;
  }
`;

/**
 * Responsive two-column layout for components that declare `static wide = true`.
 * Markup: <div class="columns"><div class="col">…</div><div class="col">…</div></div>
 * - Narrow card (phone, tablet portrait): one column, items in their normal order.
 * - Wide card (computer, tablet landscape): the two .col sit side by side.
 * The component measures its own width (container query), not the screen.
 */
export const columnsCSS = `
  :host { container-type: inline-size; }
  .columns {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-3);
  }
  .col { display: contents; }
  @container (min-width: 800px) {
    .columns {
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      column-gap: var(--space-6);
    }
    .col {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-4);
    }
  }
`;

/** Visually-hidden helper for screen-reader-only labels. */
export const srOnlyCSS = `
  .sr-only {
    position: absolute;
    width: 1px; height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
`;

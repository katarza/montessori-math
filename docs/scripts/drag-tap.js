/**
 * Drag & drop with a tap and keyboard alternative (accessibility rule: every drag
 * has a click/tap alternative). Used by bead-add-build and bead-exchange.
 *
 *   - drag: pointer events (mouse, touch, pen); a floating copy follows the pointer,
 *     dropping it on the zone places the item
 *   - tap: a short tap without movement places the item directly
 *   - keyboard: Enter / Space on the (real) <button> places the item
 */

/** Pointer must move this many px before a tap becomes a drag. */
const DRAG_THRESHOLD = 8;

/** Is the point (x, y) inside the element's box? */
function isInside(el, x, y) {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

/**
 * Makes a <button> draggable onto a drop zone.
 * @param {HTMLButtonElement} item
 * @param {HTMLElement} zone - where the item can be dropped (gets class "dragover")
 * @param {object} options
 * @param {() => void} options.onPlace - called on drop, tap or keyboard press
 * @param {() => HTMLElement} options.createClone - builds the floating copy (already in the DOM)
 * @param {() => boolean} options.isLocked - true when the task is solved
 */
export function makeDraggable(item, zone, { onPlace, createClone, isLocked }) {
  let startX = 0;
  let startY = 0;
  let clone = null; // exists only while dragging

  const stopDrag = () => {
    clone?.remove();
    clone = null;
    zone.classList.remove('dragover');
  };

  item.addEventListener('pointerdown', (e) => {
    if (isLocked()) return;
    e.preventDefault();
    item.setPointerCapture(e.pointerId);
    startX = e.clientX;
    startY = e.clientY;
  });

  item.addEventListener('pointermove', (e) => {
    if (!item.hasPointerCapture(e.pointerId)) return;
    if (!clone && Math.hypot(e.clientX - startX, e.clientY - startY) > DRAG_THRESHOLD) {
      clone = createClone();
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
    if (!wasDragging || isInside(zone, e.clientX, e.clientY)) onPlace();
  });

  item.addEventListener('pointercancel', stopDrag);

  // Keyboard (Enter / Space) fires a click with detail === 0.
  // Mouse/touch clicks (detail > 0) are already handled by pointerup above.
  item.addEventListener('click', (e) => {
    if (e.detail === 0) onPlace();
  });
}

/** Base look of the floating copy (position is set while dragging). */
export const dragCloneCSS = `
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
`;

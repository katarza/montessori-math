/**
 * Drag & drop with a tap and keyboard alternative (accessibility rule: every drag
 * has a click/tap alternative). makeDraggable: bead-add-build and bead-exchange;
 * dragToZones: place-value-table.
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
 * Where left/top = 0 of the floating copy really is. Normally the screen corner, but a
 * `container-type` ancestor (a wide component's :host, columnsCSS) becomes the box that
 * `position: fixed` is measured from — without this the copy appears far from the finger.
 * The center is used, so the copy's small rotation does not shift it.
 */
function cloneOrigin(clone) {
  clone.style.left = '0px';
  clone.style.top = '0px';
  const r = clone.getBoundingClientRect();
  return {
    x: r.left + r.width / 2 - clone.offsetWidth / 2,
    y: r.top + r.height / 2 - clone.offsetHeight / 2,
  };
}

/** Puts the center of the floating copy under the pointer (x, y). */
function moveClone(clone, origin, x, y) {
  clone.style.left = `${x - origin.x - clone.offsetWidth / 2}px`;
  clone.style.top = `${y - origin.y - clone.offsetHeight / 2}px`;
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
  let origin = null; // where left/top = 0 of the copy is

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
      origin = cloneOrigin(clone);
    }
    if (!clone) return;
    moveClone(clone, origin, e.clientX, e.clientY);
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

/**
 * Drag only, onto one of several zones (place-value-table: "units" and "tens" field).
 * The item's own click keeps its tap / keyboard meaning (select, then tap a field);
 * a click right after a drag is swallowed, so a drag never also counts as a tap.
 * The item needs `touch-action: none`, or a finger drag scrolls the page instead.
 * @param {HTMLButtonElement} item
 * @param {HTMLElement[]} zones - drop targets (each gets class "dragover" under the pointer)
 * @param {object} options
 * @param {(zone: HTMLElement) => void} options.onDrop - called with the zone it was dropped on
 * @param {() => HTMLElement} options.createClone - builds the floating copy (already in the DOM)
 * @param {() => boolean} options.isLocked - true when the task is solved
 */
export function dragToZones(item, zones, { onDrop, createClone, isLocked }) {
  let startX = 0;
  let startY = 0;
  let clone = null; // exists only while dragging
  let origin = null; // where left/top = 0 of the copy is
  let dragged = false;

  const zoneAt = (x, y) => zones.find((zone) => isInside(zone, x, y)) ?? null;
  const stopDrag = () => {
    clone?.remove();
    clone = null;
    zones.forEach((zone) => zone.classList.remove('dragover'));
  };

  item.addEventListener('pointerdown', (e) => {
    if (isLocked()) return;
    item.setPointerCapture(e.pointerId);
    startX = e.clientX;
    startY = e.clientY;
    dragged = false;
  });

  item.addEventListener('pointermove', (e) => {
    if (!item.hasPointerCapture(e.pointerId)) return;
    if (!clone && Math.hypot(e.clientX - startX, e.clientY - startY) > DRAG_THRESHOLD) {
      clone = createClone();
      origin = cloneOrigin(clone);
      dragged = true;
    }
    if (!clone) return;
    moveClone(clone, origin, e.clientX, e.clientY);
    const over = zoneAt(e.clientX, e.clientY);
    zones.forEach((zone) => zone.classList.toggle('dragover', zone === over));
  });

  item.addEventListener('pointerup', (e) => {
    if (!item.hasPointerCapture(e.pointerId) || !clone) return;
    const zone = zoneAt(e.clientX, e.clientY);
    stopDrag();
    if (zone) onDrop(zone);
  });

  item.addEventListener('pointercancel', stopDrag);

  // Runs before the component's own click listener (capture phase).
  item.addEventListener(
    'click',
    (e) => {
      if (!dragged) return;
      dragged = false;
      e.stopImmediatePropagation();
    },
    { capture: true },
  );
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

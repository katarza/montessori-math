/**
 * The "Lat / Ћир" switch in the page header — shared by the home page and lesson pages.
 *
 * Usage:
 *   initScriptToggle(() => { ...update texts that belong to this page... });
 *
 * It restores the saved script, wires the .script-btn buttons, keeps their
 * aria-pressed state and the skip link in sync, and calls `onChange` once at
 * start and after every switch.
 */
import { initScript, setScript, getScript, t } from './i18n.js';

/** @param {() => void} onChange - updates the page's own texts */
export function initScriptToggle(onChange) {
  initScript();

  const update = () => {
    const script = getScript();
    document.querySelectorAll('.script-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.script === script));
    });
    const skip = document.querySelector('.skip-link');
    if (skip) skip.textContent = t().skipLink;
    onChange();
  };

  document.querySelectorAll('.script-btn').forEach((btn) => {
    btn.addEventListener('click', () => setScript(btn.dataset.script));
  });
  window.addEventListener('scriptchange', update);
  update();
}

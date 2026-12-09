/**
 * Base classes shared by all components.
 *
 * ScriptAwareElement – owns the Shadow DOM and re-renders when the child
 *                      switches between Latin and Cyrillic.
 * ActivityElement    – adds the "activity contract" from CLAUDE.md:
 *                      _solved, _locked, _msgType and the 'solved' event.
 *
 * A component only has to implement:
 *   _init()   – read attributes and set initial state (runs once)
 *   _render() – build the Shadow DOM from the current state
 */
import { t } from '../scripts/i18n.js';
import { clamp } from '../scripts/math.js';

export class ScriptAwareElement extends HTMLElement {
  connectedCallback() {
    // Guard: an element can be removed and re-inserted (e.g. moved in the DOM).
    // attachShadow() may only be called once, and state must survive the move.
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
      this._init();
    }
    this._onScriptChange = () => this._render();
    window.addEventListener('scriptchange', this._onScriptChange);
    this._render();
  }

  disconnectedCallback() {
    window.removeEventListener('scriptchange', this._onScriptChange);
  }

  /** Override: read attributes and set initial state. */
  _init() {}

  /** Override: (re)build the Shadow DOM. */
  _render() {}

  /**
   * Reads an integer attribute and keeps it inside [min, max].
   * @param {string} name
   * @param {number} min
   * @param {number} max
   * @param {number} fallback - used when the attribute is missing or not a number
   * @returns {number}
   */
  _intAttr(name, min, max, fallback) {
    const value = parseInt(this.getAttribute(name) ?? '', 10);
    return Number.isNaN(value) ? fallback : clamp(value, min, max);
  }

  /**
   * Reads a list of integers from an attribute. Accepts "5,15,16" and "[1,9,15]".
   * Values outside [min, max] are dropped; a missing or broken attribute gives [].
   * @param {string} name
   * @param {number} min
   * @param {number} max
   * @returns {number[]}
   */
  _intListAttr(name, min, max) {
    const matches = (this.getAttribute(name) ?? '').match(/-?\d+/g) ?? [];
    return matches.map(Number).filter((n) => n >= min && n <= max);
  }
}

export class ActivityElement extends ScriptAwareElement {
  connectedCallback() {
    if (!this.shadowRoot) {
      this._solved = false;
      this._locked = false;
      this._clearFeedback();
    }
    super.connectedCallback();
  }

  /**
   * Stores the feedback as an i18n key (not as finished text), so the message
   * is translated again when the child switches Latin ↔ Cyrillic.
   * @param {'success'|'retry'} type
   * @param {string} key   - key in i18n.js (string or function)
   * @param {...any} args  - arguments for function keys, e.g. bravoMsg(n)
   */
  _setFeedback(type, key, ...args) {
    this._msgType = type;
    this._msgKey = key;
    this._msgArgs = args;
  }

  _clearFeedback() {
    this._msgType = '';
    this._msgKey = '';
    this._msgArgs = [];
  }

  /** Feedback text in the current script ('' when there is no message). */
  _feedbackText() {
    if (!this._msgKey) return '';
    const entry = t()[this._msgKey];
    return typeof entry === 'function' ? entry(...this._msgArgs) : entry;
  }

  /** Inner markup of the feedback region (adds the ✓ icon on success). */
  _feedbackHTML() {
    const text = this._feedbackText();
    return this._msgType === 'success' ? `<span class="celebrate">✓</span> ${text}` : text;
  }

  /**
   * Markup of the feedback region (aria-live). Every activity uses this,
   * so all feedback lines look and announce the same way.
   */
  _feedbackRegion() {
    return `<div class="feedback feedback--${this._msgType}" role="status" aria-live="polite">${this._feedbackHTML()}</div>`;
  }

  /** Refreshes only the feedback region — use it when a full re-render would lose what the child typed. */
  _updateFeedback() {
    const region = this.shadowRoot.querySelector('.feedback');
    if (!region) return;
    region.className = `feedback feedback--${this._msgType}`;
    region.innerHTML = this._feedbackHTML();
  }

  /** Correct answer: lock the controls and fire 'solved' exactly once. */
  _markSolved() {
    this._locked = true;
    this._render();
    if (!this._solved) {
      this._solved = true;
      this.dispatchEvent(new CustomEvent('solved', { bubbles: true }));
    }
  }
}

/**
 * Shared lesson sequencer — drives the single-task-at-a-time flow for every
 * lesson page and keeps the header (title, counter, script toggle) up to date.
 *
 * Usage in a lesson page:
 *   initLesson({ tasks: [
 *     ...makeTasks('bead-add-input', 'instrJoin', [{ a: 3, b: 5 }, { a: 6, b: 2 }]),
 *   ]});
 *
 * Page title and document title come from lessons.js (matched by file name),
 * so a lesson's name is written in exactly one place.
 */
import { initScript, setScript, getScript, t } from './i18n.js';
import { findLessonByFile } from '../lessons/lessons.js';

/**
 * @typedef {object} Task
 * @property {string}  tag       - custom element name, e.g. 'bead-builder'
 * @property {object}  attrs     - attributes set on the element
 * @property {string} [instrKey] - i18n key of the instruction shown above the task
 */

/**
 * Builds a list of tasks of the same type from a list of attribute objects.
 * @param {string}   tag
 * @param {string}   instrKey
 * @param {object[]} attrsList
 * @returns {Task[]}
 */
export function makeTasks(tag, instrKey, attrsList) {
  return attrsList.map((attrs) => ({ tag, attrs, instrKey }));
}

/**
 * Reads the `?t=N` URL parameter (used by tests to jump to a task).
 * Invalid or missing values give 0; too large values give the last task.
 * @param {number} taskCount
 * @returns {number}
 */
function readStartIndex(taskCount) {
  const n = parseInt(new URLSearchParams(location.search).get('t') ?? '', 10);
  if (Number.isNaN(n)) return 0;
  return Math.max(0, Math.min(taskCount - 1, n));
}

/** Creates the instruction paragraph for a task (or null when it has none). */
function createInstruction(task) {
  if (!task.instrKey) return null;
  const p = document.createElement('p');
  p.className = 'task-instr';
  return p;
}

/** Creates the component element for a task, sets its attributes and the card style. */
function createTaskElement(task) {
  const el = document.createElement(task.tag);
  el.classList.add('task-card'); // same white card for every component (base.css)
  for (const [name, value] of Object.entries(task.attrs)) el.setAttribute(name, value);
  return el;
}

/** Creates the hidden "Sledeći →" button. */
function createNextButton(onClick) {
  const btn = document.createElement('button');
  btn.className = 'btn-next';
  btn.hidden = true;
  btn.addEventListener('click', onClick);
  return btn;
}

/** Moves focus to the first enabled control inside a component's Shadow DOM. */
function focusFirstControl(el) {
  requestAnimationFrame(() => {
    el.shadowRoot?.querySelector('input:not([disabled]), button:not([disabled])')?.focus();
  });
}

/**
 * Starts a lesson page.
 * @param {{ tasks: Task[] }} options
 */
export function initLesson({ tasks }) {
  initScript();

  const main     = document.getElementById('main');
  const counter  = document.getElementById('counter');
  const found    = findLessonByFile(location.pathname.split('/').pop());

  // What is on screen right now – used to re-translate it on script change.
  let view = { kind: 'task', task: null, instrEl: null, nextBtn: null };

  // ── Text that depends on the script (Latin / Cyrillic) ──────────────────

  function updateHeader() {
    const script = getScript();
    const str    = t();
    if (found) {
      const title = found.lesson.title[script];
      document.getElementById('page-title').textContent = title;
      document.title = str.lessonDocTitle(found.number, title);
    }
    document.getElementById('home-link').setAttribute('aria-label', str.homeLabel);
    document.querySelectorAll('.script-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.script === script));
    });
  }

  function updateTaskTexts() {
    const str = t();
    if (view.nextBtn) {
      view.nextBtn.textContent = str.next;
      view.nextBtn.setAttribute('aria-label', str.nextLabel);
    }
    if (view.instrEl) view.instrEl.textContent = str[view.task.instrKey];
  }

  function onScriptChange() {
    updateHeader();
    if (view.kind === 'celebration') renderCelebration();
    else updateTaskTexts();
  }

  // ── Screens ─────────────────────────────────────────────────────────────

  function renderCelebration() {
    const str = t();
    view = { kind: 'celebration' };
    counter.textContent = '';

    const wrap = document.createElement('div');
    wrap.className = 'celebration';

    const icon = document.createElement('span');
    icon.className = 'celebration__icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '\u{1F31F}';

    const title = document.createElement('h2');
    title.textContent = str.doneTitleBuild;

    const body = document.createElement('p');
    body.textContent = str.doneBodyBuild;

    const restart = document.createElement('button');
    restart.className = 'btn-restart';
    restart.textContent = str.restart;
    restart.addEventListener('click', () => renderTask(0));

    wrap.append(icon, title, body, restart);
    main.replaceChildren(wrap);
  }

  function renderTask(idx) {
    if (idx >= tasks.length) {
      renderCelebration();
      return;
    }

    const task    = tasks[idx];
    const el      = createTaskElement(task);
    const instrEl = createInstruction(task);
    const nextBtn = createNextButton(() => renderTask(idx + 1));

    el.addEventListener('solved', () => {
      nextBtn.hidden = false;
      nextBtn.focus();
    });

    const wrap = document.createElement('div');
    wrap.className = 'task-wrap';
    if (instrEl) wrap.append(instrEl);
    wrap.append(el, nextBtn);

    view = { kind: 'task', task, instrEl, nextBtn };
    counter.textContent = `${idx + 1} / ${tasks.length}`;
    updateTaskTexts();
    main.replaceChildren(wrap);
    focusFirstControl(el);
  }

  // ── Start ───────────────────────────────────────────────────────────────

  document.querySelectorAll('.script-btn').forEach((btn) => {
    btn.addEventListener('click', () => setScript(btn.dataset.script));
  });
  window.addEventListener('scriptchange', onScriptChange);

  updateHeader();
  renderTask(readStartIndex(tasks.length));
}

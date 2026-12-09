/**
 * Home page: builds the lesson cards from lessons.js and keeps the page texts
 * in the current script (Latin / Cyrillic). All strings come from i18n.js.
 */
import { lessons } from '../lessons/lessons.js';
import { getScript, t } from './i18n.js';
import { initScriptToggle } from './script-toggle.js';

const list = document.getElementById('lesson-list');

// One card per lesson; the accent theme colors the card's top border (tokens.css).
for (const lesson of lessons) {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.href = `lessons/${lesson.file}`;
  a.dataset.accent = lesson.accent;
  li.append(a);
  list.append(li);
}

function updateTexts() {
  const str = t();
  const script = getScript();
  document.title = str.homeDocTitle;
  document.getElementById('page-title').textContent = str.siteTitle;
  document.getElementById('hero-title').textContent = str.heroTitle;
  document.getElementById('hero-sub').textContent = str.heroSub;
  document.getElementById('lessons-heading').textContent = str.lessonsHeading;
  list.querySelectorAll('a').forEach((a, i) => {
    a.textContent = lessons[i].title[script];
  });
}

initScriptToggle(updateTexts);

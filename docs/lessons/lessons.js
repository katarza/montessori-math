/**
 * Single source of truth for all lesson metadata.
 * The home page and the lesson sequencer (page title, document title) read from this array.
 *
 * `accent` is the name of a theme defined in styles/tokens.css ([data-accent="…"]).
 * The lesson's <body data-accent="…"> must use the same name.
 *
 * @type {Array<{id: string, title: {lat:string,cyr:string}, file: string, accent: string}>}
 */
export const lessons = [
  {
    id: 'lesson-001',
    title: { lat: 'Brojevi do 10', cyr: 'Бројеви до 10' },
    file: 'lesson-001.html',
    accent: 'purple',
  },
  {
    id: 'lesson-002',
    title: { lat: 'Brojevi do 19', cyr: 'Бројеви до 19' },
    file: 'lesson-002.html',
    accent: 'teal',
  },
  {
    id: 'lesson-003',
    title: { lat: 'Značenje sabiranja', cyr: 'Значење сабирања' },
    file: 'lesson-003.html',
    accent: 'orange',
  },
  {
    id: 'lesson-004',
    title: { lat: 'Tabele sabiranja', cyr: 'Табеле сабирања' },
    file: 'lesson-004.html',
    accent: 'plum',
  },
  {
    id: 'lesson-005',
    title: { lat: 'Značenje oduzimanja', cyr: 'Значење одузимања' },
    file: 'lesson-005.html',
    accent: 'berry',
  },
];

/**
 * Finds a lesson by its file name, e.g. 'lesson-003.html'.
 * @param {string} file
 * @returns {{ lesson: object, number: number } | null} number is 1-based
 */
export function findLessonByFile(file) {
  const idx = lessons.findIndex((l) => l.file === file);
  return idx === -1 ? null : { lesson: lessons[idx], number: idx + 1 };
}

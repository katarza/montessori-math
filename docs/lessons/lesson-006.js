/**
 * Task list of lesson-006 – Brojevi do 99 (workbook p. 23–27).
 * Title and accent come from lessons.js. Workbook order; each activity is one task
 * (bead-match shuffles its two columns itself), Aktivnost 20 has one task per number.
 */
import { initLesson, makeTasks } from '../scripts/sequencer.js';

const tasks = [
  // Aktivnost 16 (str. 23): table units | tens — number, graphic, beads.
  // Workbook: cut out the beads (p. 61) and glue them into the right field.
  ...makeTasks('place-value-table', 'instrPvTable', [{}]),
  // Aktivnost 17 (str. 24): words ↔ graphic (lines = tens, dots = units).
  ...makeTasks('bead-match', 'instrPvWords', [
    { pairs: '[70,52,9,36]', left: 'words', right: 'graphic' },
  ]),
  // Aktivnost 18 (str. 25): words ↔ number card. "9 jedinica i 1 desetica" names
  // the units first, as in the workbook.
  ...makeTasks('bead-match', 'instrPvSymbol', [
    { pairs: '[48,5,19,30]', left: 'words', right: 'card', 'units-first': '19' },
  ]),
  // Aktivnost 19 (str. 26): number ↔ graphic.
  ...makeTasks('bead-match', 'instrPvNumber', [
    { pairs: '[84,25,58,16]', left: 'card', right: 'graphic' },
  ]),
  // Aktivnost 20 (str. 27): write the number shown by lines and dots (page order).
  ...makeTasks(
    'bead-count-input',
    'instrPvWrite',
    [67, 29, 82, 45, 14].map((count) => ({ count, graphic: '' })),
  ),
];

initLesson({ tasks });

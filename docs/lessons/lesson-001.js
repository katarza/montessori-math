/**
 * Task list of lesson-001 (shown one at a time by the sequencer).
 * Title and accent come from lessons.js; workbook sources are commented per group.
 */
import { shuffle } from '../scripts/math.js';
import { initLesson, makeTasks } from '../scripts/sequencer.js';

const oneToTen = () => shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

const tasks = [
  ...makeTasks(
    'bead-builder',
    'instrBuild',
    oneToTen().map((target) => ({ target })),
  ),
  ...makeTasks(
    'bead-count-input',
    'instrCount',
    oneToTen().map((count) => ({ count })),
  ),
];

initLesson({ tasks });

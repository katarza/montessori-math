/**
 * Task list of lesson-003 (shown one at a time by the sequencer).
 * Title and accent come from lessons.js; workbook sources are commented per group.
 */
import { shuffle } from '../scripts/math.js';
import { initLesson, makeTasks } from '../scripts/sequencer.js';

const tasks = [
  // Aktivnost 6 (str. 13): two joined bead bars → find the total
  // First task fixed (not shuffled) so ?t=0 is always the same (screenshot stability)
  ...makeTasks('bead-add-input', 'instrJoin', [
    { a: 3, b: 5 },
    ...shuffle([
      { a: 6, b: 2 },
      { a: 5, b: 4 },
      { a: 2, b: 7 },
    ]),
  ]),
  // Aktivnost 7 (str. 14): addition with the + sign
  ...makeTasks(
    'bead-add-input',
    'instrAdd',
    shuffle([
      { a: 4, b: 1 },
      { a: 3, b: 7 },
      { a: 4, b: 3 },
      { a: 5, b: 1 },
      { a: 3, b: 6 },
      { a: 3, b: 2 },
    ]),
  ),
  // Aktivnost 8 (str. 15): count each bar, then write the sum
  ...makeTasks(
    'bead-add-input',
    'instrAddCount',
    shuffle([
      { a: 3, b: 2 },
      { a: 8, b: 1 },
      { a: 5, b: 3 },
    ]),
  ),
  // Build the result bar (variation of Akt 6/7)
  ...makeTasks(
    'bead-add-build',
    'instrJoinBuild',
    shuffle([
      { a: 3, b: 5 },
      { a: 6, b: 2 },
      { a: 4, b: 1 },
      { a: 5, b: 4 },
    ]),
  ),
  // Write number below each bar + sum (Akt 8 full equation)
  ...makeTasks(
    'bead-add-equation',
    'instrAddEquation',
    shuffle([
      { a: 4, b: 4 },
      { a: 3, b: 2 },
      { a: 8, b: 1 },
    ]),
  ),
];

initLesson({ tasks });

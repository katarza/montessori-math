/**
 * Task list of lesson-005 – Značenje oduzimanja (workbook p. 20–22).
 * Title and accent come from lessons.js. Workbook order, not shuffled:
 * each activity opens with the workbook's worked example.
 */
import { initLesson, makeTasks } from '../scripts/sequencer.js';

const tasks = [
  // Aktivnost 13 (str. 20): uncolored beads, second bar below the first, no "−" yet.
  // Cross out as many beads as the second bar shows, then pick the strip that is left.
  // 9 − 7 is the worked example (beads already crossed).
  ...makeTasks('bead-sub-cross', 'instrSubCross', [
    { a: 9, b: 7, plain: '', preset: '' },
    { a: 7, b: 4, plain: '' },
    { a: 6, b: 3, plain: '' },
    { a: 8, b: 2, plain: '' },
    { a: 5, b: 3, plain: '' },
  ]),
  // Aktivnost 14 (str. 21): Montessori colors and the "−" sign (goal: get to know "−").
  // 4 − 1 is the workbook's example, but here the child solves it (only task 1 is preset).
  ...makeTasks('bead-sub-cross', 'instrSubCross', [
    { a: 4, b: 1, sign: '' },
    { a: 9, b: 5, sign: '' },
    { a: 7, b: 3, sign: '' },
    { a: 6, b: 5, sign: '' },
    { a: 8, b: 6, sign: '' },
    { a: 9, b: 3, sign: '' },
    { a: 6, b: 1, sign: '' },
  ]),
  // Aktivnost 15 (str. 22): write the number under each bar, subtract, write the result.
  ...makeTasks('bead-add-equation', 'instrSubEquation', [
    { a: 7, b: 6, op: 'minus' },
    { a: 8, b: 3, op: 'minus' },
    { a: 4, b: 2, op: 'minus' },
    { a: 9, b: 6, op: 'minus' },
  ]),
];

initLesson({ tasks });

/**
 * Task list of lesson-008 – Tabele oduzimanja (workbook p. 31–35).
 * Title and accent come from lessons.js. Workbook order. One workbook column or
 * table = one task with several rows (strip-board-table, op="minus").
 */
import { initLesson, makeTasks } from '../scripts/sequencer.js';

/** A subtraction table with one minuend: table(11, [7, 4, 9]) = 11−7, 11−4, 11−9. */
const table = (minuend, subtrahends) => ({
  op: 'minus',
  a: minuend,
  order: subtrahends.join(','),
});

/** A mixed column: column([9, 4], [6, 6]) = 9−4, 6−6 (workbook order). */
const column = (...facts) => ({
  op: 'minus',
  firsts: facts.map(([minuend]) => minuend).join(','),
  order: facts.map(([, subtrahend]) => subtrahend).join(','),
});

const tasks = [
  // Aktivnost 24 (str. 31): the board shows exactly the minuend; build the blue strip
  // (subtrahend) at its end and write the result. The workbook also colors a grey strip
  // over the numbers after the minuend — left out at the owner's request.
  // 17 − 4 is the workbook example (strip already colored).
  ...makeTasks('strip-board-build', 'instrStripSub', [
    { a: 17, b: 4, op: 'minus', preset: '' },
    { a: 15, b: 9, op: 'minus' },
    { a: 11, b: 4, op: 'minus' },
  ]),
  // Aktivnost 25 (str. 32–33): subtraction tables, minuends 1–18, workbook order.
  // The workbook's small cells are joined: 1–3 in one task, 7 and 8 (two cells each)
  // in one task each, 16–18 in one task. The workbook prints 11 − 9 twice; the second
  // one is 11 − 1 here (owner's decision 2026-12-10).
  ...makeTasks('strip-board-table', 'instrStripSubTable', [
    column([1, 1], [2, 1], [2, 2], [3, 1], [3, 3], [3, 2]),
    table(4, [2, 4, 1, 3]),
    table(5, [2, 1, 4, 3, 5]),
    table(6, [3, 1, 6, 2, 4, 5]),
    table(7, [2, 4, 7, 1, 3, 6, 5]),
    table(8, [2, 5, 8, 1, 3, 6, 4, 7]),
    table(9, [3, 5, 1, 9, 2, 7, 4, 6, 8]),
    table(10, [7, 2, 9, 5, 6, 1, 4, 8, 3]),
    table(11, [7, 4, 9, 2, 5, 3, 8, 1, 6]),
    table(12, [5, 3, 9, 4, 7, 8, 6]),
    table(13, [4, 9, 7, 8, 5, 6]),
    table(14, [6, 9, 5, 7, 8]),
    table(15, [7, 9, 8, 6]),
    column([16, 8], [16, 9], [16, 7], [17, 8], [17, 9], [18, 9]),
  ]),
  // Aktivnost 26 (str. 34–35): mixed practice, one workbook column per task.
  // Every column has 9 facts (a 3 × 3 grid, owner's decision 2026-12-10): the workbook
  // prints 7 − 3 twice in column 4 of p. 34 (the second one is 7 − 2 here), and the
  // columns of p. 35 have 7 or 8 facts — the facts after the "+" comment were added.
  ...makeTasks('strip-board-table', 'instrStripSubTable', [
    // str. 34
    column([9, 4], [6, 6], [16, 8], [5, 4], [10, 3], [11, 7], [2, 2], [8, 6], [7, 5]),
    column([17, 9], [10, 8], [6, 3], [2, 1], [12, 5], [11, 5], [3, 3], [7, 4], [14, 7]),
    column([12, 8], [5, 2], [8, 5], [11, 4], [9, 3], [10, 6], [13, 6], [7, 5], [10, 3]),
    column([3, 1], [14, 6], [9, 9], [8, 3], [6, 5], [16, 8], [7, 3], [7, 2], [12, 5]),
    // str. 35, upper half
    column([14, 9], [5, 1], [11, 8], [14, 5], [8, 4], [16, 7], [18, 9], /* + */ [10, 7], [6, 3]),
    column([9, 5], [12, 7], [8, 7], [15, 8], [11, 9], [8, 8], [10, 4], /* + */ [14, 8], [5, 2]),
    column([17, 8], [4, 3], [15, 9], [13, 4], [7, 2], [15, 7], [8, 2], /* + */ [12, 3], [9, 4]),
    column([10, 2], [11, 2], [13, 5], [4, 4], [6, 1], [13, 7], [15, 6], /* + */ [16, 9], [3, 2]),
    // str. 35, lower half
    column([5, 5], [9, 8], [13, 9], [10, 1], [12, 9], [11, 6], [9, 2], [9, 1], /* + */ [14, 7]),
    column([10, 9], [6, 2], [4, 1], [7, 6], [7, 7], [5, 3], [13, 8], [12, 6], /* + */ [11, 5]),
    column([9, 7], [12, 4], [13, 6], [11, 3], [3, 2], [10, 7], [7, 1], [16, 9], /* + */ [8, 3]),
    column([16, 9], [10, 5], [6, 4], [7, 3], [1, 1], [9, 6], [4, 2], [12, 3], /* + */ [17, 9]),
  ]),
];

initLesson({ tasks });

/**
 * Task list of lesson-004 (shown one at a time by the sequencer).
 * Title and accent come from lessons.js; workbook sources are commented per group.
 */
import { initLesson, makeTasks } from '../scripts/sequencer.js';

// One addition table per workbook column: a + (second addends in workbook order).
const table = (a, order) => ({ a, order: order.join(',') });

const tasks = [
  // Aktivnost 9 (str. 16): color the blue and red strips, then write the result.
  // 6 + 5 is the workbook's worked example (strips already colored). Workbook order, not shuffled.
  ...makeTasks('strip-board-build', 'instrStripBuild', [
    { a: 6, b: 5, preset: '' },
    { a: 3, b: 9 },
    { a: 4, b: 6 },
  ]),
  // Aktivnost 10 (str. 17), 11 (str. 18), 12 (str. 19): addition tables 1–9
  // using the strip board. Each column of the workbook is one task.
  ...makeTasks('strip-board-table', 'instrStripTable', [
    table(1, [6, 9, 4, 8, 5, 2, 7, 3, 1]), // Akt 10
    table(2, [7, 3, 8, 2, 9, 1, 4, 6, 5]),
    table(3, [9, 5, 1, 8, 4, 2, 6, 3, 7]),
    table(4, [9, 1, 6, 8, 2, 4, 3, 5, 7]), // Akt 11
    table(5, [3, 9, 7, 2, 4, 1, 5, 8, 6]),
    table(6, [8, 4, 6, 1, 3, 9, 2, 7, 5]),
    table(7, [9, 1, 6, 3, 8, 2, 4, 5, 7]), // Akt 12
    table(8, [2, 7, 5, 9, 1, 3, 8, 4, 6]),
    table(9, [5, 1, 8, 3, 7, 4, 2, 9, 6]),
  ]),
];

initLesson({ tasks });

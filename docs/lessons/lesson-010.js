/**
 * Task list of lesson-010 – Tabele sabiranja, ponavljanje (workbook p. 38–40).
 * Title and accent come from lessons.js. Workbook order.
 */
import { initLesson, makeTasks } from '../scripts/sequencer.js';

/** Workbook examples on p. 38, as row,column pairs: 1+1, 1+3, 1+7 and 7+5. */
const GIVEN = '1,1,1,3,1,7,7,5';

/** A column of mental sums: column([9, 3], [3, 6]) = 9 + 3, 3 + 6 (workbook order). */
const column = (...facts) => ({
  'no-board': '',
  firsts: facts.map(([a]) => a).join(','),
  order: facts.map(([, b]) => b).join(','),
});

const tasks = [
  // Aktivnost 29 (str. 38): fill the 9 × 9 addition table — one task per row,
  // the rows above stay filled. The workbook's example sums are already there.
  ...makeTasks(
    'add-grid',
    'instrAddGrid',
    [1, 2, 3, 4, 5, 6, 7, 8, 9].map((row) => ({ row, given: GIVEN })),
  ),
  // Aktivnost 30 (str. 39–40): mental addition, one workbook column per task, no board.
  ...makeTasks('strip-board-table', 'instrMental', [
    // str. 39
    column(
      [9, 3],
      [3, 6],
      [2, 7],
      [4, 6],
      [7, 7],
      [1, 4],
      [8, 2],
      [6, 3],
      [5, 5],
      [6, 6],
      [3, 8],
      [5, 6],
      [8, 1],
      [2, 1],
    ),
    column(
      [8, 3],
      [1, 7],
      [9, 5],
      [2, 4],
      [3, 2],
      [5, 9],
      [6, 8],
      [4, 1],
      [7, 1],
      [5, 4],
      [7, 3],
      [1, 1],
      [8, 9],
      [6, 1],
    ),
    column(
      [8, 6],
      [9, 2],
      [4, 7],
      [1, 8],
      [5, 3],
      [6, 2],
      [3, 5],
      [2, 9],
      [7, 2],
      [7, 5],
      [4, 8],
      [2, 5],
      [9, 9],
      [5, 1],
    ),
    // str. 40
    column(
      [1, 5],
      [7, 9],
      [4, 4],
      [9, 6],
      [1, 3],
      [8, 7],
      [9, 1],
      [7, 8],
      [6, 7],
      [4, 3],
      [5, 8],
      [2, 2],
      [3, 9],
    ),
    column(
      [2, 8],
      [4, 9],
      [3, 7],
      [9, 8],
      [5, 7],
      [4, 2],
      [8, 9],
      [2, 6],
      [7, 6],
      [9, 7],
      [1, 2],
      [3, 1],
      [6, 9],
    ),
    column(
      [3, 4],
      [1, 9],
      [6, 5],
      [8, 8],
      [7, 4],
      [8, 5],
      [9, 4],
      [5, 2],
      [1, 6],
      [2, 3],
      [3, 3],
      [4, 5],
      [6, 4],
    ),
  ]),
];

initLesson({ tasks });

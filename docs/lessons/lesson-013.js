/**
 * Task list of lesson-013 – Sabiranje bez ostatka, markice (workbook p. 48–50).
 * Title and accent come from lessons.js. Workbook order (each activity opens with
 * its worked example, which the child solves here too). No sum needs carrying.
 */
import { initLesson, makeTasks } from '../scripts/sequencer.js';

const pairs = (list, extra) => list.map(([a, b]) => ({ a, b, ...extra }));

const tasks = [
  // Aktivnost 38 (str. 48): color the stamps of both numbers and of the sum, write the sum.
  // 21 + 25 = 46 is the workbook example.
  ...makeTasks(
    'tens-units-add',
    'instrStampsAdd',
    pairs(
      [
        [21, 25],
        [62, 31],
        [17, 32],
        [25, 33],
      ],
      { mode: 'draw-all', material: 'stamps' },
    ),
  ),
  // Aktivnost 39 (str. 49): color the digits (tens blue, units green), add, write the sum.
  // 25 + 20 = 45 is the workbook example.
  ...makeTasks(
    'tens-units-add',
    'instrPaintAdd',
    pairs(
      [
        [25, 20],
        [52, 41],
        [46, 30],
        [23, 32],
        [10, 54],
        [27, 2],
      ],
      { mode: 'paint' },
    ),
  ),
  // Aktivnost 40 (str. 50): write the equation in columns, then the sum.
  // 43 + 15 = 58 is the workbook example.
  ...makeTasks(
    'tens-units-add',
    'instrColumnsAdd',
    pairs(
      [
        [43, 15],
        [25, 31],
        [51, 30],
        [47, 2],
        [51, 21],
        [32, 4],
      ],
      { mode: 'columns' },
    ),
  ),
];

initLesson({ tasks });

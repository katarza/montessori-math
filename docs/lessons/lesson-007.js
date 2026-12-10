/**
 * Task list of lesson-007 – Sabiranje bez ostatka (workbook p. 28–30).
 * Title and accent come from lessons.js. Workbook order (each activity opens with
 * its worked example, which the child solves here too). No sum needs carrying.
 */
import { initLesson, makeTasks } from '../scripts/sequencer.js';

const pairs = (list, mode) => list.map(([a, b]) => ({ a, b, mode }));

const tasks = [
  // Aktivnost 21 (str. 28): count lines (tens) and dots (units) of both addends,
  // write the sum as a number. 34 + 23 = 57 is the workbook example.
  ...makeTasks(
    'tens-units-add',
    'instrTuCount',
    pairs(
      [
        [34, 23],
        [16, 82],
        [53, 42],
        [31, 45],
        [12, 64],
        [71, 23],
      ],
      'count',
    ),
  ),
  // Aktivnost 22 (str. 29): addends are drawn; write them, draw the sum, write it.
  // 23 + 13 = 36 is the workbook example.
  ...makeTasks(
    'tens-units-add',
    'instrTuDrawSum',
    pairs(
      [
        [23, 13],
        [61, 35],
        [23, 31],
        [54, 22],
      ],
      'draw-sum',
    ),
  ),
  // Aktivnost 23 (str. 30): addends are numbers; draw them, add, write the sum.
  // 86 + 11 = 97 is the workbook example.
  ...makeTasks(
    'tens-units-add',
    'instrTuDrawAddends',
    pairs(
      [
        [86, 11],
        [35, 21],
        [57, 22],
        [42, 13],
      ],
      'draw-addends',
    ),
  ),
];

initLesson({ tasks });

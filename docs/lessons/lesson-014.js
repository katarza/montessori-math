/**
 * Task list of lesson-014 – Oduzimanje bez ostatka (workbook p. 51–53).
 * Title and accent come from lessons.js. Workbook order (each activity opens with
 * its worked example, which the child solves here too). No difference needs
 * borrowing: every units digit of the top number is ≥ the one taken away.
 */
import { initLesson, makeTasks } from '../scripts/sequencer.js';

const pairs = (list, mode) => list.map(([a, b]) => ({ a, b, op: 'minus', mode }));

const tasks = [
  // Aktivnost 41 (str. 51): both numbers are drawn; circle in the top number what is
  // taken away, draw what is left, write it. 25 − 12 = 13 is the workbook example.
  ...makeTasks(
    'tens-units-add',
    'instrSubCircle',
    pairs(
      [
        [25, 12],
        [54, 31],
        [64, 23],
        [35, 14],
      ],
      'circle',
    ),
  ),
  // Aktivnost 42 (str. 52): the top number is drawn; draw the number taken away,
  // circle it above, draw what is left, write it. 79 − 27 = 52 is the example.
  ...makeTasks(
    'tens-units-add',
    'instrSubDrawCircle',
    pairs(
      [
        [79, 27],
        [88, 22],
        [47, 23],
        [34, 3],
      ],
      'draw-circle',
    ),
  ),
  // Aktivnost 43 (str. 53): draw both numbers, cross out what is taken away, draw
  // what is left, write it. 23 − 12 = 11 is the example.
  ...makeTasks(
    'tens-units-add',
    'instrSubDrawCross',
    pairs(
      [
        [23, 12],
        [45, 4],
        [28, 12],
        [37, 5],
      ],
      'draw-cross',
    ),
  ),
];

initLesson({ tasks });

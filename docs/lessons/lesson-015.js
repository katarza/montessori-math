/**
 * Task list of lesson-015 – Sabiranje sa ostatkom – markice (workbook p. 54–56).
 * Title and accent come from lessons.js. Workbook order (each activity opens with
 * its worked example, which the child solves here too). Every sum needs carrying.
 */
import { initLesson, makeTasks } from '../scripts/sequencer.js';

const pairs = (list, extra) => list.map(([a, b]) => ({ a, b, ...extra }));

const tasks = [
  // Intro (not in the workbook, owner's request): watch ten stamps "1" become one
  // stamp "10", with the example of Aktivnost 44.
  ...makeTasks('carry-intro', 'instrStampsIntro', [{ a: 64, b: 17, material: 'stamps' }]),
  // Aktivnost 44 (str. 54): color the stamps of both numbers and of the sum (tap), write
  // the sum ("vodeći računa o ostatku"). 64 + 17 = 81 is the workbook example.
  ...makeTasks(
    'stamp-add',
    'instrStampsCarry',
    pairs([
      [64, 17],
      [58, 35],
      [39, 15],
    ]),
  ),
  // Aktivnost 45 (str. 55): color the digits, add, write the sum in the color code.
  // 34 + 38 = 72 is the workbook example.
  ...makeTasks(
    'tens-units-add',
    'instrPaintCarry',
    pairs(
      [
        [34, 38],
        [25, 26],
        [48, 27],
        [13, 58],
        [47, 26],
        [48, 5],
      ],
      { mode: 'paint' },
    ),
  ),
  // Aktivnost 46 (str. 56): write each sum in columns, as in the example, then the result.
  // 46 + 45 = 91 is the workbook example.
  ...makeTasks(
    'tens-units-add',
    'instrColumnsCarry',
    pairs(
      [
        [46, 45],
        [48, 7],
        [24, 29],
        [58, 36],
        [26, 17],
        [36, 5],
      ],
      { mode: 'columns' },
    ),
  ),
];

initLesson({ tasks });

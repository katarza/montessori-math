/**
 * Task list of lesson-011 – Sabiranje sa ostatkom (workbook p. 41–43).
 * Title and accent come from lessons.js. Workbook order (each activity opens with
 * its worked example, which the child solves here too). Every sum needs carrying.
 */
import { initLesson, makeTasks } from '../scripts/sequencer.js';

const pairs = (list, mode) => list.map(([a, b]) => ({ a, b, mode }));

const tasks = [
  // Intro (not in the workbook, owner's request): watch 10 units become 1 ten, with
  // the example of Aktivnost 31.
  ...makeTasks('carry-intro', 'instrCarryIntro', [{ a: 14, b: 48 }]),
  // Aktivnost 31 (str. 41): count lines (tens) and dots (units), write the sum.
  // 14 + 48 = 62 is the workbook example.
  ...makeTasks(
    'tens-units-add',
    'instrCarryCount',
    pairs(
      [
        [14, 48],
        [18, 64],
        [27, 17],
        [58, 32],
        [34, 29],
        [47, 28],
      ],
      'count',
    ),
  ),
  // Aktivnost 32 (str. 42): write the number of each drawing, add, write the sum.
  // 39 + 43 = 82 is the workbook example.
  ...makeTasks(
    'tens-units-add',
    'instrCarryWrite',
    pairs(
      [
        [39, 43],
        [45, 19],
        [15, 38],
        [47, 26],
      ],
      'write',
    ),
  ),
  // Aktivnost 33 (str. 43): draw both numbers, add, write the sum.
  // 45 + 17 = 62 is the workbook example.
  ...makeTasks(
    'tens-units-add',
    'instrCarryDraw',
    pairs(
      [
        [45, 17],
        [36, 19],
        [58, 18],
        [29, 16],
      ],
      'draw-addends',
    ),
  ),
];

initLesson({ tasks });

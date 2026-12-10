/**
 * Task list of lesson-012 – Brojevi do 99, markice (workbook p. 44–47).
 * Title and accent come from lessons.js. Workbook order.
 * Stamps (Montessori stamp game): blue "10" = a ten, green "1" = a unit.
 */
import { initLesson, makeTasks } from '../scripts/sequencer.js';

const tasks = [
  // Aktivnost 34 (str. 44): table units | tens — the beads are shown, place the stamps.
  ...makeTasks('place-value-table', 'instrPvStamps', [{ stamps: '' }]),
  // Aktivnost 35 (str. 45): connect each group of stamps with its number.
  ...makeTasks('bead-match', 'instrStampsMatch', [
    { pairs: '[37,79,42,96]', left: 'stamps', right: 'card' },
  ]),
  // Aktivnost 36 (str. 46): circle the number that matches the stamps (page order).
  ...makeTasks(
    'bead-choice',
    'instrStampsChoice',
    [
      [76, '67,76,15'],
      [67, '58,48,67'],
      [47, '47,74,11'],
      [23, '23,32,24'],
      [24, '6,24,42'],
      [96, '86,92,96'],
    ].map(([count, options]) => ({ count, options, stamps: '' })),
  ),
  // Aktivnost 37 (str. 47): color the stamps to show each number. 95 is the workbook example.
  ...makeTasks(
    'stamp-color',
    'instrStampsColor',
    [95, 53, 38, 17, 88].map((n) => ({ n })),
  ),
];

initLesson({ tasks });

/**
 * Task list of lesson-009 – Promena 10 jedinica u 1 deseticu (workbook p. 36–37).
 * Title and accent come from lessons.js. Workbook order; the worked examples
 * (14 and 53) are solved by the child too.
 */
import { initLesson, makeTasks } from '../scripts/sequencer.js';

const tasks = [
  // Aktivnost 27 (str. 36): a chain of loose unit beads; lay out the same amount
  // as 1 ten-bar + single beads. 14 = 10 + 4 is the workbook example.
  ...makeTasks(
    'bead-exchange',
    'instrExchange',
    [14, 19, 12, 17, 15].map((units) => ({ tens: 0, units })),
  ),
  // Aktivnost 28 (str. 37): ten-bars + more than 10 loose units before the exchange;
  // lay out the beads after the exchange and write the number. 4 tens + 13 units = 53
  // is the workbook example.
  ...makeTasks('bead-exchange', 'instrExchangeWrite', [
    { tens: 4, units: 13, write: '' },
    { tens: 5, units: 14, write: '' },
    { tens: 1, units: 18, write: '' },
    { tens: 7, units: 15, write: '' },
  ]),
];

initLesson({ tasks });

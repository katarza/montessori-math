/**
 * Task list of lesson-002 (shown one at a time by the sequencer).
 * Title and accent come from lessons.js; workbook sources are commented per group.
 */
import { shuffle } from '../scripts/math.js';
import { initLesson, makeTasks } from '../scripts/sequencer.js';

/** Correct answer + two distractors, shown in random order. */
const choice = (count, wrongA, wrongB) => ({
  count,
  options: shuffle([count, wrongA, wrongB]).join(','),
  'no-reset': '',
});

const tasks = [
  // Matching tasks first (Aktivnost 3)
  ...makeTasks('bead-match', 'instrMatch', [
    { pairs: JSON.stringify([1, 9, 15]) },
    { pairs: JSON.stringify([3, 12, 16, 17]) },
  ]),
  // Multiple-choice tasks (Aktivnost 3 numbers + Aktivnost 4)
  ...makeTasks(
    'bead-choice',
    'instrChoice',
    shuffle([
      choice(18, 8, 17),
      choice(5, 15, 4),
      choice(11, 1, 12),
      choice(15, 5, 16),
      choice(1, 11, 2),
      choice(17, 7, 18),
      choice(9, 19, 8),
      choice(16, 6, 15),
      choice(12, 2, 11),
      choice(3, 13, 4),
    ]),
  ),
  // Write-the-number tasks (Aktivnost 5)
  ...makeTasks(
    'bead-count-input',
    'instrCount',
    shuffle([15, 9, 12, 14, 7]).map((count) => ({ count, 'no-reset': '' })),
  ),
];

initLesson({ tasks });

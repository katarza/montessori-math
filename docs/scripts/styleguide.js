/** Style guide page: renders color swatches and bead bar examples. */
const beadColors = [
  'Crvena',
  'Zelena',
  'Roze',
  'Žuta',
  'Svetloplava',
  'Ljubičasta',
  'Bela/Krem',
  'Braon',
  'Tamno plava',
  'Zlatna',
].map((name, i) => [`${i + 1} – ${name}`, `--bead-color-${i + 1}`]);

const uiColors = [
  ['Pozadina', '--color-bg'],
  ['Površina', '--color-surface'],
  ['Tekst', '--color-text'],
  ['Tekst blago', '--color-text-muted'],
  ['Primary', '--color-primary'],
  ['Primary meko', '--color-primary-soft'],
  ['Primary tamno', '--color-primary-dk'],
  ['Tekst na primary', '--color-on-primary'],
  ['Sunce', '--color-sun'],
  ['Koral', '--color-coral'],
  ['Mint', '--color-mint'],
  ['Nebo', '--color-sky'],
  ['Uspeh', '--color-success'],
  ['Uspeh meko', '--color-success-soft'],
  ['Pokušaj ponovo', '--color-retry'],
  ['Pokušaj ponovo meko', '--color-retry-soft'],
  ['Okvir', '--color-border'],
];

/** Renders one color swatch; the color is applied through the CSS variable. */
function renderChips(containerId, list, wrap = (chip) => chip) {
  const container = document.getElementById(containerId);
  for (const [name, token] of list) {
    const chip = document.createElement('div');
    chip.className = 'color-chip';
    const swatch = document.createElement('div');
    swatch.className = 'color-chip__swatch';
    swatch.style.background = `var(${token})`;
    const label = document.createElement('span');
    label.className = 'color-chip__name';
    label.textContent = name;
    const code = document.createElement('span');
    code.className = 'color-chip__token';
    code.textContent = token;
    chip.append(swatch, label, code);
    container.append(wrap(chip, name));
  }
}

renderChips('bead-chips', beadColors);
renderChips('strip-chips', [
  ['Plava traka', '--strip-blue'],
  ['Crvena traka', '--strip-red'],
]);
renderChips('pv-chips', [
  ['Desetica (crta, cifra)', '--pv-ten'],
  ['Jedinica (tačka, cifra)', '--pv-unit'],
  ['Žica desetice (zlatni materijal)', '--gb-wire'],
  ['Perla pre zamene / desetica', '--exchange-bead'],
  ['Jedinica posle zamene', '--exchange-rest'],
]);
renderChips('ui-chips', uiColors);
// Accent chips: data-accent on the chip activates that theme's --accent variable.
renderChips(
  'accent-chips',
  ['purple', 'teal', 'orange', 'plum', 'berry', 'amber'].map((n) => [n, '--accent']),
  (chip, name) => {
    chip.dataset.accent = name;
    return chip;
  },
);

const bars = document.getElementById('bead-bars');
for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 19]) {
  const row = document.createElement('div');
  row.textContent = `count="${n}" `;
  const bar = document.createElement('bead-bar');
  bar.setAttribute('count', n);
  row.append(bar);
  bars.append(row);
}

/**
 * UI translations for Serbian Latin (lat) and Serbian Cyrillic (cyr).
 * Components import { t } from this module to get current-script strings.
 * Pages use scripts/script-toggle.js for the Lat / \u040b\u0438\u0440 switch.
 */

/**
 * Serbian plural form for 0\u201320: "1 perla", "2 perle", "0 / 5 / 11 perli".
 * (21, 22\u2026 would need the last-digit rule; the app never goes above 19.)
 */
function plural(n, s1, s2, s5) {
  const form = n === 1 ? s1 : n >= 2 && n <= 4 ? s2 : s5;
  return `${n}\u00a0${form}`;
}

/** All strings per script. Exported for the consistency test (same keys in lat and cyr). */
export const data = {
  lat: {
    addBead: 'Dodaj perlu',
    removeBead: 'Ukloni perlu',
    check: 'Proveri',
    tryAgain: '↺ Pokušaj ponovo',
    next: 'Sledeći →',
    nextLabel: 'Sledeći zadatak',
    restart: '↺ Ponovi sve',
    writeNum: 'Upiši broj:',
    howMany: 'Koliko perli vidiš na nizu?',
    bravoMsg: (n) => `Bravo! ${plural(n, 'perla', 'perle', 'perli')}!`,
    tooManyMsg: (n) => `Previše! Ukloni ${plural(n, 'perlu', 'perle', 'perli')}.`,
    needMore: (n) => `Fali još ${plural(n, 'perla', 'perle', 'perli')}.`,
    correctMsg: (n) => `Tačno! ${plural(n, 'perla', 'perle', 'perli')}.`,
    retryMsg: 'Pokušaj ponovo.',
    emptyMsg: 'Upiši broj.',
    doneTitle: 'Bravo! Sve je gotovo!',
    doneBody: 'Rešeni su svi zadaci.',
    chooseNum: 'Izaberi broj',
    instrBuild: 'Napravi ovaj broj od perlica.',
    instrCount: 'Koliko perlica ima? Upiši broj.',
    instrChoice: 'Koliko perlica ima? Izaberi pravi broj.',
    instrMatch: 'Poveži perlice sa njihovim brojevima.',
    beadLabel: (n) => plural(n, 'perla', 'perle', 'perli'),
    matched: ', upareno',
    instrJoin: 'Koliko perlica ima u oba niza zajedno? Upiši broj.',
    instrJoinBuild: 'Koliko perlica ima u oba niza zajedno? Napravi toliko perlica.',
    instrAdd: 'Saberi perlice i upiši rezultat.',
    instrAddCount: 'Prebroj svaki niz, saberi i upiši rezultat.',
    instrAddEquation: 'Napiši odgovarajući broj ispod svake trake, saberi i upiši rezultat.',
    addCorrectMsg: (a, b) => `Tačno! ${a} + ${b} = ${a + b}.`,
    addInputLabel: (a, b) => `Koliko je ${a} plus ${b}?`,
    instrStripBuild: 'Oboj plavu i crvenu traku, a zatim upiši rezultat.',
    instrStripTable: 'Izračunaj sabiranja pomoću tabele sa trakama i upiši rezultate.',
    blueStrip: 'Plava traka',
    redStrip: 'Crvena traka',
    addBlue: 'Produži plavu traku',
    removeBlue: 'Skrati plavu traku',
    addRed: 'Produži crvenu traku',
    removeRed: 'Skrati crvenu traku',
    replay: '▶ Pokaži ponovo',
    replayLabel: 'Pokaži ponovo kako se trake slažu',
    boardLabel: (blue, red) => `Tabela sa trakama: plava traka ${blue}, crvena traka ${red}.`,
    stripBlueMsg: (n) => `Plava traka treba da bude duga ${n}.`,
    stripRedMsg: (n) => `Crvena traka treba da bude duga ${n}.`,
    tableDoneMsg: (a) => `Bravo! Tabela sabiranja sa ${a} je gotova.`,
    tableRetryMsg: 'Neki rezultati nisu tačni. Pokušaj ponovo.',
    tableKeepGoing: 'Tačno! Upiši i ostale rezultate.',
    instrSubCross: 'Precrtaj perle, pa izaberi traku sa rezultatom.',
    instrSubEquation: 'Upiši broj perli ispod svake trake i rezultat.',
    crossBead: 'Precrtaj jednu perlu',
    uncrossBead: 'Vrati jednu perlu',
    crossMsg: (n) => `Precrtaj tačno ${plural(n, 'perlu', 'perle', 'perli')}.`,
    minuendLabel: (n, crossed, left) =>
      `${plural(n, 'perla', 'perle', 'perli')}, precrtano ${crossed}, ostalo ${left}.`,
    subCorrectMsg: (a, b, r) => `Tačno! ${a} − ${b} = ${r}.`,
    subInputLabel: (a, b) => `Koliko je ${a} minus ${b}?`,
    pickStripMsg: 'Izaberi traku sa rezultatom.',
    homeLabel: 'Početna stranica',
    skipLink: 'Preskoči na sadržaj',
    siteTitle: 'Montessori matematika',
    homeDocTitle: 'Montessori matematika – 1. razred',
    heroTitle: 'Izaberi lekciju!',
    heroSub: 'Pritisni na lekciju i počni da učiš.',
    lessonsHeading: 'Lekcije',
    lessonDocTitle: (n, title) => `Lekcija ${n} – ${title}`,
  },
  cyr: {
    addBead: 'Додај перлу',
    removeBead: 'Уклони перлу',
    check: 'Провери',
    tryAgain: '↺ Покушај поново',
    next: 'Следећи →',
    nextLabel: 'Следећи задатак',
    restart: '↺ Понови све',
    writeNum: 'Упиши број:',
    howMany: 'Колико перли видиш на низу?',
    bravoMsg: (n) => `Браво! ${plural(n, 'перла', 'перле', 'перли')}!`,
    tooManyMsg: (n) => `Превише! Уклони ${plural(n, 'перлу', 'перле', 'перли')}.`,
    needMore: (n) => `Фали још ${plural(n, 'перла', 'перле', 'перли')}.`,
    correctMsg: (n) => `Тачно! ${plural(n, 'перла', 'перле', 'перли')}.`,
    retryMsg: 'Покушај поново.',
    emptyMsg: 'Упиши број.',
    doneTitle: 'Браво! Све је готово!',
    doneBody: 'Решени су сви задаци.',
    chooseNum: 'Изабери број',
    instrBuild: 'Направи овај број од перлица.',
    instrCount: 'Колико перлица има? Упиши број.',
    instrChoice: 'Колико перлица има? Изабери прави број.',
    instrMatch: 'Повежи перлице са њиховим бројевима.',
    beadLabel: (n) => plural(n, 'перла', 'перле', 'перли'),
    matched: ', упарено',
    instrJoin: 'Колико перлица има у оба низа заједно? Упиши број.',
    instrJoinBuild: 'Колико перлица има у оба низа заједно? Направи толико перлица.',
    instrAdd: 'Сабери перлице и упиши резултат.',
    instrAddCount: 'Преброј сваки низ, сабери и упиши резултат.',
    instrAddEquation: 'Напиши одговарајући број испод сваке траке, сабери и упиши резултат.',
    addCorrectMsg: (a, b) => `Тачно! ${a} + ${b} = ${a + b}.`,
    addInputLabel: (a, b) => `Колико је ${a} плус ${b}?`,
    instrStripBuild: 'Обој плаву и црвену траку, а затим упиши резултат.',
    instrStripTable: 'Израчунај сабирања помоћу табеле са тракама и упиши резултате.',
    blueStrip: 'Плава трака',
    redStrip: 'Црвена трака',
    addBlue: 'Продужи плаву траку',
    removeBlue: 'Скрати плаву траку',
    addRed: 'Продужи црвену траку',
    removeRed: 'Скрати црвену траку',
    replay: '▶ Покажи поново',
    replayLabel: 'Покажи поново како се траке слажу',
    boardLabel: (blue, red) => `Табела са тракама: плава трака ${blue}, црвена трака ${red}.`,
    stripBlueMsg: (n) => `Плава трака треба да буде дуга ${n}.`,
    stripRedMsg: (n) => `Црвена трака треба да буде дуга ${n}.`,
    tableDoneMsg: (a) => `Браво! Табела сабирања са ${a} је готова.`,
    tableRetryMsg: 'Неки резултати нису тачни. Покушај поново.',
    tableKeepGoing: 'Тачно! Упиши и остале резултате.',
    instrSubCross: 'Прецртај перле, па изабери траку са резултатом.',
    instrSubEquation: 'Упиши број перли испод сваке траке и резултат.',
    crossBead: 'Прецртај једну перлу',
    uncrossBead: 'Врати једну перлу',
    crossMsg: (n) => `Прецртај тачно ${plural(n, 'перлу', 'перле', 'перли')}.`,
    minuendLabel: (n, crossed, left) =>
      `${plural(n, 'перла', 'перле', 'перли')}, прецртано ${crossed}, остало ${left}.`,
    subCorrectMsg: (a, b, r) => `Тачно! ${a} − ${b} = ${r}.`,
    subInputLabel: (a, b) => `Колико је ${a} минус ${b}?`,
    pickStripMsg: 'Изабери траку са резултатом.',
    homeLabel: 'Почетна страница',
    skipLink: 'Прескочи на садржај',
    siteTitle: 'Монтесори математика',
    homeDocTitle: 'Монтесори математика – 1. разред',
    heroTitle: 'Изабери лекцију!',
    heroSub: 'Притисни на лекцију и почни да учиш.',
    lessonsHeading: 'Лекције',
    lessonDocTitle: (n, title) => `Лекција ${n} – ${title}`,
  },
};

/** Returns 'cyr' or 'lat' based on the current document setting. */
export function getScript() {
  return document.documentElement.dataset.script === 'cyr' ? 'cyr' : 'lat';
}

/** Returns the translation object for the current script. */
export function t() {
  return data[getScript()];
}

const STORAGE_KEY = 'math_script';

/** Switches script, persists to localStorage, dispatches 'scriptchange' on window. */
export function setScript(script) {
  document.documentElement.dataset.script = script;
  try {
    localStorage.setItem(STORAGE_KEY, script);
  } catch (_) {
    /* storage blocked – ignore */
  }
  window.dispatchEvent(new CustomEvent('scriptchange'));
}

/** Reads saved script from localStorage and applies it to the document. */
export function initScript() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'cyr' || saved === 'lat') {
      document.documentElement.dataset.script = saved;
    }
  } catch (_) {
    /* storage blocked – keep default script */
  }
}

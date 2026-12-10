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

/** Noun forms for tens and units (1 / 2–4 / 5+) and the word "and", per script. */
const PLACE_WORDS = {
  lat: {
    ten: ['desetica', 'desetice', 'desetica'],
    unit: ['jedinica', 'jedinice', 'jedinica'],
    and: 'i',
  },
  cyr: {
    ten: ['десетица', 'десетице', 'десетица'],
    unit: ['јединица', 'јединице', 'јединица'],
    and: 'и',
  },
};

/**
 * "4 desetice i 8 jedinica"; with unitsFirst "8 jedinica i 4 desetice".
 * A zero part is left out ("3 desetice", "5 jedinica").
 */
function placeWords(tens, units, unitsFirst, words) {
  const parts = [];
  if (tens) parts.push(plural(tens, ...words.ten));
  if (units) parts.push(plural(units, ...words.unit));
  if (unitsFirst) parts.reverse();
  return parts.join(` ${words.and} `) || '0';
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
    boardMinusLabel: (total, blue) =>
      `Tabela sa trakama: brojevi do ${total}, plava traka ${blue} na kraju.`,
    instrStripSub: 'Oboj plavu traku i upiši rezultat.',
    instrStripSubTable: 'Izračunaj oduzimanja pomoću tabele sa trakama i upiši rezultate.',
    tableAllDoneMsg: 'Bravo! Svi rezultati su tačni.',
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
    instrPvTable: 'Postavi perle u odgovarajuća polja.',
    instrPvWords: 'Poveži svaki zahtev sa odgovarajućom vrednošću.',
    instrPvSymbol: 'Poveži svaki zahtev sa simbolom koji mu odgovara.',
    instrPvNumber: 'Poveži svaki broj sa vrednošću koja mu odgovara.',
    instrPvWrite: 'Upiši broj koji odgovara slici.',
    pvWords: (tens, units, unitsFirst = false) =>
      placeWords(tens, units, unitsFirst, PLACE_WORDS.lat),
    pvHowMuch: 'Koji je ovo broj?',
    pvCorrectMsg: (tens, units, n) =>
      `Tačno! ${placeWords(tens, units, false, PLACE_WORDS.lat)} je ${n}.`,
    pvWordsHead: 'Reči',
    pvNumbersHead: 'Brojevi',
    pvGraphicHead: 'Grafički prikaz',
    pvBeadsHead: 'Perle',
    pvUnitsHead: 'Jedinice',
    pvTensHead: 'Desetice',
    pvUnitPiece: 'Jedna perla',
    pvTenPiece: 'Niz od deset perli',
    pvSlotLabel: (head) => `Polje za perle: ${head}`,
    pvWrongPlace: 'Ta perla ne ide u to polje. Pokušaj ponovo.',
    pvTableDone: 'Bravo! Jedinica je jedna perla, a desetica niz od deset perli.',
    instrTuCount: 'Izbroj desetice i jedinice, pa upiši zbir.',
    instrTuDrawSum: 'Upiši oba broja, nacrtaj zbir i upiši ga.',
    instrTuDrawAddends: 'Nacrtaj oba broja, saberi i upiši zbir.',
    tuRowA: 'Prvi sabirak',
    tuRowB: 'Drugi sabirak',
    tuRowSum: 'Zbir',
    tuDigitLabel: (row, place) => `${row}: ${place}`,
    tuDrawLabel: (row) => `Crtanje: ${row}`,
    tuAddTen: 'Nacrtaj deseticu',
    tuRemoveTen: 'Obriši deseticu',
    tuAddUnit: 'Nacrtaj jedinicu',
    tuRemoveUnit: 'Obriši jedinicu',
    tuDrawMsg: 'Nacrtaj tačan broj desetica i jedinica.',
    instrAddGrid: 'Popuni red tabele: upiši zbir u svako polje.',
    instrMental: 'Izračunaj napamet i upiši rezultate.',
    instrPvStamps: 'Postavi markice u odgovarajuća polja.',
    instrStampsMatch: 'Poveži markice sa odgovarajućim brojem.',
    instrStampsChoice: 'Izaberi broj koji odgovara markicama.',
    instrStampsColor: 'Oboj markice tako da pokažu broj.',
    pvStampsHead: 'Markice',
    pvStampUnit: 'Markica 1',
    pvStampTen: 'Markica 10',
    pvStampsDone: 'Bravo! Markica 1 je jedinica, a markica 10 desetica.',
    pvStampSlotLabel: (head) => `Polje za markice: ${head}`,
    pvStampWrongPlace: 'Ta markica ne ide u to polje. Pokušaj ponovo.',
    stampCell: (value, row) => `Markice ${value} do ${row}. reda`,
    stampsCountMsg: 'Prebroj markice još jednom.',
    instrCarryCount: 'Izbroj desetice i jedinice, pa upiši zbir. Pazi na ostatak.',
    instrCarryIntro: 'Pogledaj kako 10 jedinica postaje 1 desetica.',
    instrStampsIntro: 'Pogledaj kako 10 markica „1" postaje 1 markica „10".',
    introPlay: '▶ Pokaži',
    introStart: (ua, ub) => `Jedinice: ${ua} i ${ub}.`,
    introJoin: (ua, ub, u) => `Saberi jedinice: ${ua} + ${ub} = ${u}.`,
    introTen: 'Ovde je 10 jedinica.',
    introBecome: '10 jedinica je 1 desetica.',
    introMove: (a, b, s) => `Desetica ide kod desetica: ${a} + ${b} = ${s}.`,
    introTenStamps: 'Ovde je 10 markica „1".',
    introBecomeStamps: '10 markica „1" je 1 markica „10".',
    introMoveStamps: (a, b, s) => `Markica „10" ide kod desetica: ${a} + ${b} = ${s}.`,
    instrCarryWrite: 'Upiši oba broja i zbir. Pazi na ostatak.',
    instrCarryDraw: 'Nacrtaj oba broja, pa upiši zbir. Pazi na ostatak.',
    instrStampsAdd: 'Oboj markice za oba broja i za zbir, pa upiši zbir.',
    instrPaintAdd:
      'Oboj cifre desetica i jedinica, pa upiši zbir. Klikni na cifru da promeni boju.',
    instrColumnsAdd: 'Upiši brojeve jedan ispod drugog, pa upiši zbir.',
    stampDrawLabel: (row) => `Bojenje markica: ${row}`,
    paintDigit: (digit, state) => `Cifra ${digit}: ${state}`,
    paintNone: 'neobojena',
    paintTen: 'plava, desetice',
    paintUnit: 'zelena, jedinice',
    paintMsg: 'Oboj desetice plavo, a jedinice zeleno.',
    instrStampsCarry: 'Oboj markice za oba broja i za zbir, pa upiši zbir. Pazi na ostatak.',
    instrPaintCarry:
      'Oboj cifre desetica i jedinica, pa upiši zbir. Klikni na cifru da promeni boju. Pazi na ostatak.',
    instrColumnsCarry: 'Upiši brojeve jedan ispod drugog, pa upiši zbir. Pazi na ostatak.',
    instrSubCircle:
      'Zaokruži ono što oduzimaš: klikni na crte i tačke. Nacrtaj šta ostane i upiši broj.',
    instrSubDrawCircle: 'Nacrtaj broj koji oduzimaš i zaokruži ga gore klikom. Nacrtaj šta ostane.',
    instrSubDrawCross: 'Nacrtaj oba broja i precrtaj klikom ono što oduzimaš. Nacrtaj šta ostane.',
    subRowA: 'Umanjenik',
    subRowB: 'Umanjilac',
    subRowDiff: 'Razlika',
    takeCircleGroup: (row) => `Zaokruživanje: ${row}`,
    takeTenItem: (n) => `${n}. desetica`,
    takeUnitItem: (n) => `${n}. jedinica`,
    takeCircleDesc: (words) => `zaokruženo: ${words}`,
    takeCircleMsg: 'Zaokruži onoliko desetica i jedinica koliko oduzimaš.',
    takeCrossGroup: (row) => `Precrtavanje: ${row}`,
    takeCrossDesc: (words) => `precrtano: ${words}`,
    takeCrossMsg: 'Precrtaj onoliko desetica i jedinica koliko oduzimaš.',
    carryMsg: 'Ne zaboravi ostatak: 10 jedinica je 1 desetica.',
    carryCorrectMsg: (a, b, sum) =>
      `Tačno! ${a} + ${b} = ${sum}. 10 jedinica je postalo 1 desetica.`,
    gridLabel: 'Tabela sabiranja',
    gridRowDoneMsg: (row) => `Bravo! Red sa ${row} je gotov.`,
    instrExchange:
      'Prevuci desetice i jedinice dole, da bude isto perli. Klikni na deseticu ili jedinicu da je vratiš.',
    instrExchangeWrite: 'Prevuci desetice i jedinice dole, pa upiši broj.',
    exNumber: 'Magija broja',
    exTen: 'desetica',
    exUnit: 'jedinica',
    exAddTen: 'Dodaj deseticu',
    exRemoveTen: 'Skloni deseticu',
    exAddUnit: 'Dodaj jedinicu',
    exRemoveUnit: 'Skloni jedinicu',
    exCountMsg: 'Prebroj perle još jednom.',
    exSwapMsg: 'Zameni 10 jedinica jednom deseticom.',
    exCorrectMsg: (tens, units, n) =>
      `Tačno! 10 jedinica = 1 desetica. ${placeWords(tens, units, false, PLACE_WORDS.lat)} je ${n}.`,
    homeLabel: 'Početna stranica',
    skipLink: 'Preskoči na sadržaj',
    siteTitle: 'Montessori matematika',
    homeDocTitle: 'Montessori matematika – 1. razred',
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
    boardMinusLabel: (total, blue) =>
      `Табела са тракама: бројеви до ${total}, плава трака ${blue} на крају.`,
    instrStripSub: 'Обој плаву траку и упиши резултат.',
    instrStripSubTable: 'Израчунај одузимања помоћу табеле са тракама и упиши резултате.',
    tableAllDoneMsg: 'Браво! Сви резултати су тачни.',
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
    instrPvTable: 'Постави перле у одговарајућа поља.',
    instrPvWords: 'Повежи сваки захтев са одговарајућом вредношћу.',
    instrPvSymbol: 'Повежи сваки захтев са симболом који му одговара.',
    instrPvNumber: 'Повежи сваки број са вредношћу која му одговара.',
    instrPvWrite: 'Упиши број који одговара слици.',
    pvWords: (tens, units, unitsFirst = false) =>
      placeWords(tens, units, unitsFirst, PLACE_WORDS.cyr),
    pvHowMuch: 'Који је ово број?',
    pvCorrectMsg: (tens, units, n) =>
      `Тачно! ${placeWords(tens, units, false, PLACE_WORDS.cyr)} је ${n}.`,
    pvWordsHead: 'Речи',
    pvNumbersHead: 'Бројеви',
    pvGraphicHead: 'Графички приказ',
    pvBeadsHead: 'Перле',
    pvUnitsHead: 'Јединице',
    pvTensHead: 'Десетице',
    pvUnitPiece: 'Једна перла',
    pvTenPiece: 'Низ од десет перли',
    pvSlotLabel: (head) => `Поље за перле: ${head}`,
    pvWrongPlace: 'Та перла не иде у то поље. Покушај поново.',
    pvTableDone: 'Браво! Јединица је једна перла, а десетица низ од десет перли.',
    instrTuCount: 'Изброј десетице и јединице, па упиши збир.',
    instrTuDrawSum: 'Упиши оба броја, нацртај збир и упиши га.',
    instrTuDrawAddends: 'Нацртај оба броја, сабери и упиши збир.',
    tuRowA: 'Први сабирак',
    tuRowB: 'Други сабирак',
    tuRowSum: 'Збир',
    tuDigitLabel: (row, place) => `${row}: ${place}`,
    tuDrawLabel: (row) => `Цртање: ${row}`,
    tuAddTen: 'Нацртај десетицу',
    tuRemoveTen: 'Обриши десетицу',
    tuAddUnit: 'Нацртај јединицу',
    tuRemoveUnit: 'Обриши јединицу',
    tuDrawMsg: 'Нацртај тачан број десетица и јединица.',
    instrAddGrid: 'Попуни ред табеле: упиши збир у свако поље.',
    instrMental: 'Израчунај напамет и упиши резултате.',
    instrPvStamps: 'Постави маркице у одговарајућа поља.',
    instrStampsMatch: 'Повежи маркице са одговарајућим бројем.',
    instrStampsChoice: 'Изабери број који одговара маркицама.',
    instrStampsColor: 'Обој маркице тако да покажу број.',
    pvStampsHead: 'Маркице',
    pvStampUnit: 'Маркица 1',
    pvStampTen: 'Маркица 10',
    pvStampsDone: 'Браво! Маркица 1 је јединица, а маркица 10 десетица.',
    pvStampSlotLabel: (head) => `Поље за маркице: ${head}`,
    pvStampWrongPlace: 'Та маркица не иде у то поље. Покушај поново.',
    stampCell: (value, row) => `Маркице ${value} до ${row}. реда`,
    stampsCountMsg: 'Преброј маркице још једном.',
    instrCarryCount: 'Изброј десетице и јединице, па упиши збир. Пази на остатак.',
    instrCarryIntro: 'Погледај како 10 јединица постаје 1 десетица.',
    instrStampsIntro: 'Погледај како 10 маркица „1" постаје 1 маркица „10".',
    introPlay: '▶ Покажи',
    introStart: (ua, ub) => `Јединице: ${ua} и ${ub}.`,
    introJoin: (ua, ub, u) => `Сабери јединице: ${ua} + ${ub} = ${u}.`,
    introTen: 'Овде је 10 јединица.',
    introBecome: '10 јединица је 1 десетица.',
    introMove: (a, b, s) => `Десетица иде код десетица: ${a} + ${b} = ${s}.`,
    introTenStamps: 'Овде је 10 маркица „1".',
    introBecomeStamps: '10 маркица „1" је 1 маркица „10".',
    introMoveStamps: (a, b, s) => `Маркица „10" иде код десетица: ${a} + ${b} = ${s}.`,
    instrCarryWrite: 'Упиши оба броја и збир. Пази на остатак.',
    instrCarryDraw: 'Нацртај оба броја, па упиши збир. Пази на остатак.',
    instrStampsAdd: 'Обој маркице за оба броја и за збир, па упиши збир.',
    instrPaintAdd:
      'Обој цифре десетица и јединица, па упиши збир. Кликни на цифру да промени боју.',
    instrColumnsAdd: 'Упиши бројеве један испод другог, па упиши збир.',
    stampDrawLabel: (row) => `Бојење маркица: ${row}`,
    paintDigit: (digit, state) => `Цифра ${digit}: ${state}`,
    paintNone: 'необојена',
    paintTen: 'плава, десетице',
    paintUnit: 'зелена, јединице',
    paintMsg: 'Обој десетице плаво, а јединице зелено.',
    instrStampsCarry: 'Обој маркице за оба броја и за збир, па упиши збир. Пази на остатак.',
    instrPaintCarry:
      'Обој цифре десетица и јединица, па упиши збир. Кликни на цифру да промени боју. Пази на остатак.',
    instrColumnsCarry: 'Упиши бројеве један испод другог, па упиши збир. Пази на остатак.',
    instrSubCircle:
      'Заокружи оно што одузимаш: кликни на црте и тачке. Нацртај шта остане и упиши број.',
    instrSubDrawCircle: 'Нацртај број који одузимаш и заокружи га горе кликом. Нацртај шта остане.',
    instrSubDrawCross: 'Нацртај оба броја и прецртај кликом оно што одузимаш. Нацртај шта остане.',
    subRowA: 'Умањеник',
    subRowB: 'Умањилац',
    subRowDiff: 'Разлика',
    takeCircleGroup: (row) => `Заокруживање: ${row}`,
    takeTenItem: (n) => `${n}. десетица`,
    takeUnitItem: (n) => `${n}. јединица`,
    takeCircleDesc: (words) => `заокружено: ${words}`,
    takeCircleMsg: 'Заокружи онолико десетица и јединица колико одузимаш.',
    takeCrossGroup: (row) => `Прецртавање: ${row}`,
    takeCrossDesc: (words) => `прецртано: ${words}`,
    takeCrossMsg: 'Прецртај онолико десетица и јединица колико одузимаш.',
    carryMsg: 'Не заборави остатак: 10 јединица је 1 десетица.',
    carryCorrectMsg: (a, b, sum) =>
      `Тачно! ${a} + ${b} = ${sum}. 10 јединица је постало 1 десетица.`,
    gridLabel: 'Табела сабирања',
    gridRowDoneMsg: (row) => `Браво! Ред са ${row} је готов.`,
    instrExchange:
      'Превуци десетице и јединице доле, да буде исто перли. Кликни на десетицу или јединицу да је вратиш.',
    instrExchangeWrite: 'Превуци десетице и јединице доле, па упиши број.',
    exNumber: 'Магија броја',
    exTen: 'десетица',
    exUnit: 'јединица',
    exAddTen: 'Додај десетицу',
    exRemoveTen: 'Склони десетицу',
    exAddUnit: 'Додај јединицу',
    exRemoveUnit: 'Склони јединицу',
    exCountMsg: 'Преброј перле још једном.',
    exSwapMsg: 'Замени 10 јединица једном десетицом.',
    exCorrectMsg: (tens, units, n) =>
      `Тачно! 10 јединица = 1 десетица. ${placeWords(tens, units, false, PLACE_WORDS.cyr)} је ${n}.`,
    homeLabel: 'Почетна страница',
    skipLink: 'Прескочи на садржај',
    siteTitle: 'Монтесори математика',
    homeDocTitle: 'Монтесори математика – 1. разред',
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

# Changelog

## 2026-12-10 (36) – Oduzimanje: desetice sleva, bez okvira fokusa posle klika, dugmad jedno ispod drugog

Na zahtev vlasnika (lekcija 14):

- Desetice u umanjeniku se zaokružuju / precrtavaju **od leve strane** (klik na crtu označi nju i sve levo od nje). Jedinice i dalje odozdo.
- Posle klika mišem ili prstom crta više nema plavi okvir fokusa ni ljubičastu pozadinu pod mišem; za tastaturu (Tab) okvir ostaje.
- Dugmad − / + za crtanje stoje jedno ispod drugog, na sredini: „− desetica +", ispod „− jedinica +" (umanjilac i razlika). Na telefonu je zadatak zato nešto viši.
- `docs/components/tens-units-add.js`, `docs/scripts/place-value.js` (uklonjene stare oznake krug/kosa crta na običnom crtežu, više se ne koriste), `tests/lesson-014.spec.js` (desetice sleva, nema okvira posle klika a ima za Tab, dugmad jedno ispod drugog)


## 2026-12-10 (35) – Oduzimanje bez ostatka: umanjenik, umanjilac i razlika poravnati

Na zahtev vlasnika (lekcija 14): gornji broj je bio mnogo veći od ostala dva, a jedinice nisu stajale jedna ispod druge. Sada:

- Sva tri reda se crtaju na istoj mreži, iste veličine: crta ispod crte, tačka ispod tačke, kolona jedinica uvek na istom mestu (svaki red ostavlja mesto za onoliko crta koliko ima najveći red).
- Isti okvir i razmak u svakom redu (i u isprekidanim poljima za crtanje), pa se ništa ne pomera.
- Vlasnik je izabrao „kolona, ali manje": red tačaka je oko 19 px, crta 20–36 px široka (na telefonu najmanje 14 px). Tablet uspravno: zadatak staje na ekran; laptop 1024 × 768: skroluje se; telefon 360 px: zadaci 79 − 27 i 88 − 22 se pomeraju vodoravno unutar kartice.
- `docs/components/tens-units-add.js` (`_columnsHTML`, `_slots`, `_updateSlots`; samo za `op="minus"`, sabiranje je isto), `tests/lesson-014.spec.js` (novi test poravnanja i da zadatak staje na tablet; test veličine meta prilagođen izboru)


## 2026-12-10 (34) – Uvodna animacija: 10 jedinica postaje 1 desetica

Na zahtev vlasnika lekcije sa sabiranjem sa ostatkom počinju uvodom koji dete gleda:

- **Nova komponenta `<carry-intro>`:** „▶ Pokaži" pokreće četiri koraka sa natpisom (jedinice se spoje → 10 jedinica se zaokruži → postanu 1 desetica → desetica pređe kod desetica, „= zbir"). Može da se ponovi. U lekciji 11 sa crtama i tačkama (14 + 48), u lekciji 15 sa markicama (64 + 17); brojevi su primeri iz radnog lista.
- `lesson-011`: 15 zadataka (uvod + 14); `lesson-015`: 16 zadataka (uvod + 15). Ostali zadaci su isti, samo pomereni za jedan.
- `docs/scripts/i18n.js`: `instrCarryIntro`, `instrStampsIntro`, `introPlay`, `introStart`, `introJoin`, `introTen`, `introBecome`, `introMove`, `introTenStamps`, `introBecomeStamps`, `introMoveStamps` (lat i cyr)
- `docs/lessons/lesson-011.*`, `lesson-015.*`, `docs/styleguide.html` (primer)
- Testovi: `tests/lesson-011.spec.js`, `tests/lesson-015.spec.js` (uvod; brojevi zadataka pomereni za 1; uvod staje na 1024×768 i 390×844)

### Otvoreno

- Nastavnik da potvrdi tekstove natpisa i da li uvod treba i u lekciji 13 (bez ostatka nema zamene, pa verovatno ne).


## 2026-12-10 (33) – Oduzimanje bez ostatka: zaokruživanje i precrtavanje klikom

Na zahtev vlasnika (lekcija 14, svi zadaci):

- Dete zaokružuje i precrtava **klikom na crtu ili tačku** gornjeg broja, umesto dugmadi − / +. Klik označi tu crtu (tačku) i sve posle nje; klik na prvu označenu je vraća (vlasnik je izabrao „klik od kraja").
- Animacija: krug se spusti na crtu/tačku, kosa crta se prevuče preko nje; kad se vrati, oznaka izbledi. Posle tačnog odgovora oduzeti deo izbledi.
- Gornji broj je veći (crta 280 px visoka, 28–44 px široka; tačka u redu od 28 px). Zato se zadatak na laptopu 1024×768 skroluje oko 200 px (ranije manje).
- Uputstva: „Zaokruži ono što oduzimaš: klikni na crte i tačke. …", „… zaokruži ga gore klikom. …", „… precrtaj klikom ono što oduzimaš. …" (lat i cyr).
- `docs/components/tens-units-add.js` (novo: `_takeTap`, `_takePadHTML`, `_updateTakePad`; uklonjena dugmad `data-take`), `docs/scripts/i18n.js` (novi `takeTenItem`, `takeUnitItem`; uklonjeno 8 tekstova starih dugmadi), `tests/lesson-014.spec.js`

### Otvoreno

- Nastavnik da potvrdi da je u redu što se uvek označavaju poslednje crte i donje tačke.


## 2026-12-10 (32) – Lekcije 13 i 15: uputstvo kaže kako se cifra boji

Na zahtev vlasnika uputstva `instrPaintAdd` (lekcija 13, zadaci 5–10) i `instrPaintCarry` (lekcija 15, zadaci 4–9) dobila su rečenicu „Klikni na cifru da promeni boju." / „Кликни на цифру да промени боју.". Ponašanje je isto (siva → plava → zelena → siva). Zadatak i dalje staje na telefon (360 i 390 px).

- `docs/scripts/i18n.js`: `instrPaintAdd`, `instrPaintCarry` (lat i cyr; u lekciji 15 rečenica stoji pre „Pazi na ostatak.")


## 2026-12-10 (31) – Sabiranje sa markicama: bojenje dodirom, velike markice, novi raspored

Na zahtev vlasnika (lekcija 13, zadaci 1–4; isto i lekcija 15, zadaci 1–3, jer je to isti zadatak sa ostatkom):

- **Nova komponenta `<stamp-add>`:** tri broja jedan pored drugog (a + b = zbir), cifre iznad svoje kolone, ispod po 9 + 9 velikih markica (najmanje 48px) koje se boje **dodirom** kao u lekciji 12. Nema dugmadi − / +. Na računaru su „Proveri" i poruka desno, pa zadatak staje na 1024×768 bez skrolovanja. Provera, poruke za ostatak i „+1" rade kao pre.
- `docs/scripts/place-value.js`: zajednička mreža markica za bojenje dodirom (`stampGridHTML`, `paintStampCells`, `tapStamp`, `stampGridCSS`), koju koriste `stamp-color` i `stamp-add`; stilovi cifara (`.digit`) i oznake ostatka (`.carry`) premešteni ovde iz `tens-units-add`; `stampsHTML` više nema prazne markice (`slots`).
- `docs/components/tens-units-add.js`: uklonjen atribut `material` (markice sa − / +) i režim `draw-all`, koji je koristio samo on; ostaju crte i tačke. Lekcije 7, 11 i 14 rade isto.
- `docs/components/stamp-color.js`: koristi zajedničku mrežu (ponašanje isto).
- `docs/styles/tokens.css`: novi token `--touch-target-min` (48px) za guste mreže.
- `docs/scripts/i18n.js`: uklonjeni nekorišćeni `stampAddTen`, `stampRemoveTen`, `stampAddUnit`, `stampRemoveUnit`.
- `lesson-013`, `lesson-015` (`.js` i `.html`), `docs/styleguide.html` (primer `<stamp-add>`)
- Testovi: `tests/lesson-013.spec.js` (dodir, nema − / +, markice ≥ 48px i tri broja u jednom redu na laptopu, promena pisma i reset), `tests/lesson-015.spec.js`, `tests/shared.spec.js` (test okvira fokusa sada na lekciji 14)

### Otvoreno

- Na telefonu se zadatak sa markicama skroluje: „= zbir" je ispod sabiraka.


## 2026-12-10 (30) – Markice i perle u tabeli se mogu prevlačiti

Na zahtev vlasnika: u prvom zadatku lekcije 12 (markice) i lekcije 6 (perle), `place-value-table`, deo se sada može **prevući** u polje. Tap na deo pa na polje i tastatura rade kao pre.

- `docs/scripts/drag-tap.js`: nova funkcija `dragToZones` (prevlačenje na više polja)
- `docs/components/place-value-table.js`: prevlačenje; zajednička metoda `_place` za dva tapa i prevlačenje
- **Ispravljena stara greška:** kopija koja prati prst se u širokim komponentama pojavljivala 160–270px ispod prsta (lekcija 3, prevlačenje trake). Uzrok: `container-type` na `:host` menja tačku od koje se meri `position: fixed`. `drag-tap.js` sada meri pravu početnu tačku (`cloneOrigin`).
- `tests/lesson-012.spec.js`: prevlačenje u pogrešno i pravo polje; `tests/shared.spec.js`: kopija ostaje pod prstom (lekcije 3 i 12)
- `documentation/components.md`, `architecture.md`


## 2026-12-10 (29) – Popravka: markice u „Oboj markice…" su nestajale

U lekciji 12 (zadaci 9–13, `stamp-color`) tap na markicu ju je „brisao" umesto da je oboji: markica je dobijala beli broj i providan okvir, ali ne i plavu/zelenu pozadinu. Uzrok: opšte pravilo `button.cell` (bela pozadina) u komponenti je jače od pravila `.stamp--ten` / `.stamp--unit` iz `place-value.js`, pa je ostajao beli broj na beloj pozadini.

- `docs/components/stamp-color.js`: obojena markica dobija pozadinu `--pv-ten` / `--pv-unit` u pravilu iste jačine
- `tests/lesson-012.spec.js`: novi test proverava stvarnu boju obojene markice (stari testovi su proveravali samo `aria-pressed` i klasu, zato greška nije uhvaćena; bez ispravke novi test pada)


## 2026-12-10 (28) – Lekcija 9: uputstvo kaže kako se perla vraća

Na zahtev vlasnika uputstvo `instrExchange` (zadaci 1–8 lekcije 9) dobilo je rečenicu „Klikni na deseticu ili jedinicu da je vratiš." / „Кликни на десетицу или јединицу да је вратиш.". Ponašanje je isto: jedan klik (dodir) na postavljenu deseticu ili jedinicu je uklanja.

- `docs/scripts/i18n.js`: `instrExchange` (lat i cyr)
- `instrExchangeWrite` (zadatak 9) nije menjan: sa još jednom rečenicom zadatak više ne bi stao na telefon 390×844 (test bi pao), a dete do tada već zna kako se perla vraća.


## 2026-12-10 (27) – Tabele oduzimanja: bez ponovljenih izraza, vežbe sa 9 izraza

Na zahtev vlasnika (lekcija 8):

- Ponovljeni izrazi iz radnog lista su zamenjeni: drugi 7 − 3 (zadatak 21) → **7 − 2**, drugi 11 − 9 (zadatak 12) → **11 − 1**.
- Vežbe sa str. 35 (zadaci 22–29) su dopunjene do 9 izraza, pa svaka vežba (zadaci 18–29) popunjava mrežu 3 × 3. Spisak dodatih izraza je u `documentation/lessons.md`.
- Tablice za jedan broj (zadaci 4–17) nisu menjane.

Fajlovi: `docs/lessons/lesson-008.js`, `tests/lesson-008.spec.js` (novi test: nijedan izraz dva puta u zadatku, vežbe imaju 9 izraza), `documentation/lessons.md`.


## 2026-12-10 (26) – Okvir fokusa više ne prekriva sličicu desetice

U zadacima gde dete crta ili boji (lekcije 7, 11, 13, 14, 15) okvir fokusa oko dugmeta − / + prelazio je preko tanke plave crte desetice (ili markice „10"): razmak je bio 4px, a okvir izlazi 6px van dugmeta.

- `docs/components/tens-units-add.js`: razmak dugme–sličica 12px; na uskom telefonu grupa za jedinice prelazi u drugi red umesto da se dugmad odseku na ivici ekrana
- `tests/shared.spec.js`: novi test — razmak veći od okvira fokusa i dugmad unutar kartice (360, 390, 1024px; crte i markice)
- `documentation/components.md`: opis dugmadi − / +


## 2026-12-10 (25) – Novi nazivi lekcija 9 i 15

Na zahtev vlasnika promenjeni su nazivi dve lekcije (u radnoj svesci ostaju stari):

| Lekcija | Bio je naziv (radna sveska) | Novi naziv |
|---------|-----------------------------|------------|
| lesson-009 | Promena 10 jedinica u 1 deseticu | Jedinice i desetice / Јединице и десетице |
| lesson-015 | Sabiranje postavljeno sa ostatkom | Sabiranje sa ostatkom – markice / Сабирање са остатком – маркице |

Lekcija 15 ima dodatak „– markice" (kao lekcija 13), jer se lekcija 11 već zove „Sabiranje sa ostatkom".

- `docs/lessons/lessons.js`, `lesson-009.html` / `.js`, `lesson-015.html` / `.js`
- `tests/lesson-009.spec.js`, `tests/lesson-015.spec.js`: naziv stranice
- `documentation/lessons.md`: tabela i naslov lekcije, sa napomenom o nazivu iz radne sveske

## 2026-12-10 (24) – Perle u jednačini se više ne lome na velikom ekranu

U lekciji 5 (zadatak 16, 9 − 6) i lekciji 3 (jednačine) niz od 9 perli se na ekranima od 1024px naviše prelamao u dva reda: perle rastu sa širinom ekrana, a kartica je imala najviše 560px.

- `docs/components/bead-add-equation.js`: `static wide = true` — šira kartica (do 960px), kao kod drugih zadataka sa više delova
- `tests/shared.spec.js`: test „perle u jednačini u jednom redu" sada proverava i 1024px i 1440px (bez ispravke pada)
- `documentation/components.md`: opis i ograničenja komponente `bead-add-equation`


## 2026-12-10 (23) – Početna strana: bez uvodnog teksta, „Lekcije" u zaglavlju

Na zahtev vlasnika uklonjen je uvodni blok „Izaberi lekciju!" / „Pritisni na lekciju i počni da učiš.", a natpis „Lekcije" je premešten u zaglavlje: ono sada glasi „Montessori matematika · Lekcije" i to je jedini `h1` na strani. Odmah ispod zaglavlja su kartice lekcija.

- `docs/index.html`, `docs/scripts/home.js`: bez `.hero` bloka i bez naslova „Lekcije" iznad kartica; zaglavlje = `siteTitle · lessonsHeading`
- `docs/scripts/i18n.js`: uklonjeni ključevi `heroTitle`, `heroSub`
- `docs/styles/base.css`: uklonjeni stilovi `.hero` i `.section-heading`; `tokens.css`, `styleguide.html`: uklonjen nekorišćen token `--font-size-page-h1`
- `tests/shared.spec.js`: test početne strane proverava zaglavlje „Монтесори математика · Лекције" kao `h1`
- `documentation/design-guidelines.md`: opis početne strane


## 2026-12-10 (22) – lesson-015: Sabiranje postavljeno sa ostatkom

Uvezeno iz `input/lesson-015/` (str. 54–56, Aktivnosti 44–46), 15 zadataka, svi sa ostatkom.

### Prošireno (nema novih komponenti)

- `tens-units-add`: ako je zbir nacrtan ili obojen tačno jednu deseticu manje, poruka je „Ne zaboravi ostatak…" (do sada samo za upisanu cifru). Ostalo je već postojalo: načini `draw-all` (markice), `paint` i `columns` iz lekcije 13 rade i sa ostatkom.
- `i18n.js`: `instrStampsCarry`, `instrPaintCarry`, `instrColumnsCarry`

### Novo

- `docs/lessons/lesson-015.html` + `lesson-015.js`, `tests/lesson-015.spec.js` (9 testova)

### Otvoreno

- Adaptacije (cifre sabiraka u Akt. 44 već obojene, zamena 10 jedinica nije nacrtana, „+1" iznad zbira umesto iznad prvog broja) — nastavnik da potvrdi.


## 2026-12-10 (21) – lesson-014: Oduzimanje bez ostatka

Uvezeno iz `input/lesson-014/` (str. 51–53, Aktivnosti 41–43), 12 zadataka, nijedan ne traži pozajmljivanje.

### Prošireno (nema novih komponenti)

- `tens-units-add`: atribut `op="minus"` (tabela `OPERATIONS`: znak, računanje, nazivi redova, poruka) i tri nova načina rada: `circle`, `draw-circle`, `draw-cross`. Dete dugmadima − / + zaokružuje ili precrtava u gornjem broju ono što oduzima (tabela `TAKES`), pa crta šta ostane i upisuje razliku. Sabiranje (lekcije 7, 11, 13) radi kao pre: testovi prolaze, snimci lekcija 7 i 13 izgledaju isto.
- `place-value.js`: `tensUnitsHTML(n, taken)` crta krug ili kosu crtu preko poslednjih crta i tačaka.
- `i18n.js`: `instrSubCircle`, `instrSubDrawCircle`, `instrSubDrawCross`, `subRowA`, `subRowB`, `subRowDiff`, `takeCircle…` i `takeCross…` (dugmad, opis, poruka)

### Novo

- `docs/lessons/lesson-014.html` + `lesson-014.js`, `tests/lesson-014.spec.js` (11 testova)
- Style guide: primeri oduzimanja (`circle`, `draw-cross`)

### Otvoreno

- Adaptacije (− / + umesto olovke, uvek se označavaju poslednje crte i donje tačke, bez strelica iz primera) — nastavnik da potvrdi.
- Na računaru 1024×768 zadaci se malo skroluju (do 50 px).


## 2026-12-10 (20) – lesson-013: Sabiranje bez ostatka – markice

Uvezeno iz `input/lesson-013/` (str. 48–50, Aktivnosti 38–40), 16 zadataka, svi bez ostatka.

### Prošireno (nema novih komponenti)

- `tens-units-add`:
  - atribut `material="stamps"`: umesto crta i tačaka svaki broj ima 9 + 9 markica, koje dugmad − / + boje odozgo;
  - tri nova načina rada: `draw-all` (boji oba broja i zbir), `paint` (tap na cifru je boji plavo ili zeleno), `columns` (prepiši „25 + 31 = ?" u kolone);
  - jednocifren broj (47 + 2): polje desetica sme da ostane prazno.
  - Tekstovi za crte i za markice su u maloj tabeli `MATERIALS`. Lekcije 7 i 11 rade kao pre (testovi prolaze, snimak lekcije 7 izgleda isto).
- `place-value.js`: `stampsHTML(n, slots)` dopunjava stubac praznim markicama.
- `i18n.js`: `instrStampsAdd`, `instrPaintAdd`, `instrColumnsAdd`, `stampDrawLabel`, `stampAddTen`, `stampRemoveTen`, `stampAddUnit`, `stampRemoveUnit`, `paintDigit`, `paintNone`, `paintTen`, `paintUnit`, `paintMsg`

### Novo

- `docs/lessons/lesson-013.html` + `lesson-013.js`, `tests/lesson-013.spec.js` (13 testova)
- Style guide: primeri `draw-all` sa markicama, `paint` i `columns`

### Otvoreno

- Adaptacije (− / + umesto bojenja olovkom, tap za boju cifre, upis u kolone) — nastavnik da potvrdi.
- Instrukcija Akt. 38 u radnom listu je ista kao u Akt. 36 („zaokruži broj"), verovatno greška u štampi; na sajtu je napisana prema cilju aktivnosti.
- Zadaci sa markicama se na telefonu malo skroluju.


## 2026-12-10 (19) – lesson-012: Brojevi do 99 – markice

Uvezeno iz `input/lesson-012/` (str. 44–47, Aktivnosti 34–37), 13 zadataka. Kod lekcije je napravljen u prethodnom (prekinutom) radu. U ovom radu su dodati testovi, dokumentacija i ispravke.

### Novo

- `docs/components/stamp-color.js`: dete boji markice „10" i „1" da pokaže broj. Tap na markicu oboji i sve iznad nje, a tap na poslednju obojenu je briše. Na računaru su dve kolone (markice levo, broj i dugmad desno), pa zadatak staje na ekran 1024×768.
- `docs/lessons/lesson-012.html` + `lesson-012.js`, `tests/lesson-012.spec.js` (12 testova)
- `place-value.js`: `stampHTML()`, `stampsHTML()` (markice)
- `i18n.js`: `instrPvStamps`, `instrStampsMatch`, `instrStampsChoice`, `instrStampsColor`, `pvStampsHead`, `pvStampUnit`, `pvStampTen`, `pvStampsDone`, `pvStampSlotLabel`, `pvStampWrongPlace`, `stampCell`, `stampsCountMsg`
- Style guide: primeri sa markicama i `<stamp-color>`

### Prošireno (stare lekcije rade kao pre)

- `place-value-table`: atribut `stamps` (red „Markice"). Tekstovi su u maloj tabeli po materijalu (`TEXTS`), pa markice više ne dobijaju poruku „Ta perla ne ide u to polje".
- `bead-match`: novi način prikaza `stamps`.
- `bead-choice`: atribut `stamps` (brojevi do 99, poruka „Tačno! 7 desetica i 6 jedinica je 76.").

### Otvoreno

- Adaptacije (tap umesto lepljenja, povezivanja, zaokruživanja i bojenja) — nastavnik da potvrdi.
- Markice za isecanje sa str. 61 nisu fotografisane.
- Na telefonu 360×740 zadatak „oboj markice" se malo skroluje.


## 2026-12-09 (18) – lesson-011: Sabiranje sa ostatkom

Uvezeno iz `input/lesson-011/` (str. 41–43, Aktivnosti 31–33), 14 zadataka, svi sa ostatkom (prenosom).

### Prošireno (nema novih komponenti)

- `tens-units-add`: radi i sa ostatkom. Novi način rada `write` (dete upiše oba broja i zbir). Posebna poruka ako je cifra desetica manja za 1 („Ne zaboravi ostatak..."). Kad je rešeno, „+1" iznad desetica zbira. Lekcija 7 radi kao pre.
- `i18n.js`: `instrCarryCount`, `instrCarryWrite`, `instrCarryDraw`, `carryMsg`, `carryCorrectMsg`

### Novo

- `docs/lessons/lesson-011.html` + `lesson-011.js`, `tests/lesson-011.spec.js` (8 testova)
- Style guide: primer sa ostatkom

### Otvoreno

- Adaptacije (zapis ostatka, upis cifara samo jednom u Akt. 32) — nastavnik da potvrdi.


## 2026-12-09 (17) – lesson-010: Tabele sabiranja – ponavljanje

Uvezeno iz `input/lesson-010/` (str. 38–40, Aktivnosti 29–30), 15 zadataka.

### Novo

- `docs/components/add-grid.js`: tabela sabiranja 9 × 9, jedan red po zadatku. Aktivno polje je istaknuto, a zbir se upisuje u veliko polje ispod tabele. Primeri iz radnog lista su već upisani.
- `docs/lessons/lesson-010.html` + `lesson-010.js`, `tests/lesson-010.spec.js` (7 testova)
- `i18n.js`: `instrAddGrid`, `instrMental`, `gridLabel`, `gridRowDoneMsg`

### Prošireno / sređeno

- `strip-board-table`: atribut `no-board` (računanje napamet, bez table). „Proveri" i „Pokušaj ponovo" sada staju u jedan red na telefonu, što važi i za lekcije 4 i 8.
- Ključ poruke `subTableDoneMsg` je preimenovan u `tableAllDoneMsg`, jer se koristi i za sabiranje.

### Otvoreno

- Adaptacija tabele (red po red, upis ispod tabele) — nastavnik da potvrdi.
- Kolone od 13–14 sabiranja se na telefonu skroluju, isto kao tablice u lekcijama 4 i 8.


## 2026-12-09 (16) – lesson-009: Promena 10 jedinica u 1 deseticu

Uvezeno iz `input/lesson-009/` (str. 36–37, Aktivnosti 27–28), 9 zadataka. Oblik zadatka je biran sa vlasnikom: gore je broj kao vodoravan niz perli, a ispod prazno polje u koje dete prevlači desetice i jedinice iz liste.

### Novo

- `docs/components/bead-exchange.js`: broj u perlama, ispod polje, lista sa jednom deseticom i jednom perlom (prevlačenje, tap, tastatura). Tap na postavljeni deo ga uklanja, bez dugmadi „−" i natpisa. Broj i složene perle su poravnati perla ispod perle: svaka desetica u svom redu, jedinice u redu poslednje desetice. Uz `write` dete upisuje i broj. Poruka „Zameni 10 jedinica jednom deseticom." stiže ako je broj perli dobar, ali bez zamene.
- `docs/scripts/drag-tap.js`: prevlačenje sa zamenom za tap i tastaturu, izdvojeno iz `bead-add-build` (lekcija 3 radi isto kao pre)
- `place-value.js`: `tenBarHTML()`, `unitBeadHTML()` i stilovi zlatnih perli i plavo/zelenih polja za cifre (ranije kopirani u `place-value-table` i `tens-units-add`)
- `tokens.css`: `--gb-wire` (okvir desetice; vidi se i u lekciji 6), `--exchange-bead`, `--exchange-rest`, `--exchange-edge`
- `i18n.js`: `instrExchange`, `instrExchangeWrite`, `exBefore`, `exAfter`, `exNumber`, `exTen`, `exUnit`, dugmad, `exCountMsg`, `exSwapMsg`, `exCorrectMsg`
- `docs/lessons/lesson-009.html` + `lesson-009.js`, `tests/lesson-009.spec.js` (12 testova, uključujući prevlačenje mišem)

### Otvoreno

- Adaptacija (prevlačenje umesto lepljenja i crtanja, primeri se rešavaju) — nastavnik da potvrdi.
- Na 360×740 Akt. 28 se malo skroluje; na 390×844 staje ceo.

## 2026-12-09 (15) – lesson-008: Tabele oduzimanja

Uvezeno iz `input/lesson-008/` (str. 31–35, Aktivnosti 24–26), 29 zadataka. Montessori tabla sa trakama sada radi i oduzimanje: tabla ima tačno onoliko polja koliki je umanjenik, plava traka (umanjilac) leži na njenom kraju, a rezultat je poslednji slobodan broj. Siva traka iz radnog lista je izostavljena na zahtev vlasnika.

### Prošireno (nema novih komponenti)

- `strip-board`: `op="minus"` i `total`. Tabla se skrati na `total` polja (polja ostaju iste veličine), a plava traka raste ulevo od kraja. Za sabiranje sve radi kao pre.
- `strip-board-build`: `op="minus"`. Dete gradi plavu traku i upisuje rezultat. Sabiranje i oduzimanje opisuje jedna tabela `OPERATIONS`.
- `strip-board-table`: `op="minus"` i `firsts` (prvi broj po redu, za mešane kolone). Za oduzimanje poruka glasi „Bravo! Svi rezultati su tačni."
- `i18n.js`: `instrStripSub`, `instrStripSubTable`, `boardMinusLabel`, `subTableDoneMsg`

### Novo

- `docs/lessons/lesson-008.html` + `lesson-008.js`, `tests/lesson-008.spec.js` (7 testova)
- Style guide: primeri oduzimanja na tabli sa trakama

### Otvoreno

- Ponovljeni zadaci iz radnog lista (11 − 9 dva puta, 7 − 3 dva puta) — zadržani, nastavnik da odluči.
- Na telefonu (390 px) duge tablice (9 redova) ne staju na ekran, pa se zadatak skroluje, isto kao u lekciji 4.


## 2026-12-09 (14) – lesson-007: Sabiranje bez ostatka

Uvezeno iz `input/lesson-007/` (str. 28–30, Aktivnosti 21–23), 14 zadataka: dvocifreno sabiranje bez prenosa, desetice kao plave crte i jedinice kao zelene tačke.

### Novo

- `docs/components/tens-units-add.js`: sabiranje u kolonama sa tri načina rada (`mode`). `count`: dete prebroji i upiše zbir. `draw-sum`: upiše sabirke, nacrta i upiše zbir. `draw-addends`: nacrta sabirke i upiše zbir. Posle tačnog odgovora zbir se nacrta.
- `i18n.js`: uputstva `instrTuCount`, `instrTuDrawSum`, `instrTuDrawAddends`, poruka `tuDrawMsg`, nazivi redova, polja i dugmadi za crtanje
- `place-value.js`: `--tu-units-gap` (razmak između crta i tačaka)
- `docs/lessons/lesson-007.html` + `lesson-007.js`, `tests/lesson-007.spec.js` (12 testova)
- Style guide: primer za sva tri načina rada

### Raspored

- Telefon: dugmad za crtanje su ispod crteža, a ceo zadatak staje na 390×844.
- Računar i tablet: šira kartica, a dugmad su u istom redu kao crtež.

### Otvoreno

- Adaptacije (crtanje dugmadima, zbir se nacrta sam, primeri se rešavaju) — nastavnik da potvrdi.
- Na 360×740 Akt. 23 malo prelazi ekran (zadatak se skroluje).


## 2026-12-09 (13) – lesson-006: Brojevi do 99

Uvezeno iz `input/lesson-006/` (str. 23–27, Aktivnosti 16–20), 9 zadataka. Uvode se **desetice i jedinice**: desetica = plava crta, jedinica = zelena tačka, na brojnim kartama cifra desetica plava, a cifra jedinica zelena (kao u radnom listu).

### Novo

- `docs/components/place-value-table.js` – Akt. 16: tabela Jedinice / Desetice. Dete stavlja jednu zlatnu perlu i niz od deset perli u prava polja (tap perla → tap polje). Na računaru je tabela levo, a perle desno.
- `docs/scripts/place-value.js` – zajednički crteži: `tensUnitsHTML(n)` (crte i tačke), `numberCardHTML(n)` (obojene cifre), `placeValueCSS`
- `math.js`: `placeValue(n)` (48 → 4 desetice, 8 jedinica)
- `tokens.css`: `--pv-ten`, `--pv-unit` (matematičke boje) i nova akcentna tema `amber` (beli tekst 5.4:1)
- `i18n.js`: uputstva `instrPvTable`, `instrPvWords`, `instrPvSymbol`, `instrPvNumber`, `instrPvWrite`; `pvWords` („4 desetice i 8 jedinica", pravilna množina u oba pisma), `pvCorrectMsg`, nazivi kolona i perli
- `docs/lessons/lesson-006.html` + `lesson-006.js`, `tests/lesson-006.spec.js` (12 testova)

### Prošireno (stare lekcije rade kao pre)

- `bead-match`: atributi `left` / `right` biraju prikaz (`beads`, `number`, `card`, `words`, `graphic`) i `units-first`. Podrazumevano je i dalje perle ↔ broj (lekcija 2).
- `bead-count-input`: atribut `graphic` crta desetice i jedinice umesto perli (do 99).
- `bead-count-input`: „↺ Pokušaj ponovo" se više ne lomi u dva reda na telefonu (popravka važi i za lekcije 1 i 2).

### Otvoreno

- Perle za isecanje sa str. 61 nisu fotografisane, pa je boja perli u Akt. 16 (zlatna) privremena.
- Adaptacije (tap umesto lepljenja i linija) — nastavnik da potvrdi.

86/86 testova, Prettier i lint čisti.

## 2026-12-09 (12) – Kraća uputstva, širi prikaz na računaru

- **Kraća uputstva (lekcija 5):** „Precrtaj perle, pa izaberi traku sa rezultatom." i „Upiši broj perli ispod svake trake i rezultat." (oba pisma).
- **Prikaz po uređaju:** `bead-sub-cross` (lekcija 5) i `bead-add-build` (lekcija 3) na računaru i tabletu vodoravno koriste široku karticu (do 960 px) sa **dve kolone** — levo zadatak, desno polje za rezultat, paleta i dugmad. Na telefonu i tabletu uspravno ostaje jedna kolona.
  - novo: `columnsCSS` u `component-styles.js`, `static wide = true` u komponenti, `.task-wrap--wide` u `lesson.css`, sequencer dodaje klasu.
  - odluka zavisi od širine kartice (container query), ne od ekrana.
- Test: dve kolone na 1440 px, jedna na 390 px. Bez skrolovanja na 1440×900, 1024×768, 768×1024, 390×844, 360×740.

74/74 testova, Prettier i lint čisti.

## 2026-12-09 (11) – lesson-005: poravnanje i uputstvo

- `bead-sub-cross`: umanjenik i umanjilac su poravnati **perla ispod perle** (mreža kao kod pismenog oduzimanja: „−" levo, „=" desno), u Akt. 13 i Akt. 14 i na svim širinama. Ranije su bili centrirani, različite veličine perli, a u Akt. 14 se red lomio. Novi test proverava poravnanje.
- Uputstvo: **„Precrtaj odgovarajući broj perli za svako oduzimanje, a zatim izaberi traku koja odgovara rezultatu."** (oba pisma).
- Samo prvi zadatak (9 − 7) ima unapred precrtane perle; 4 − 1 (primer Akt. 14) dete sada rešava samo.
- Paleta traka u `bead-sub-cross` je u **3 kolone / 3 reda** (`stripPaletteHTML({ columns: 3 })`), a raspored je zbijeniji (manji razmaci, niže polje za rezultat, „Proveri" i „Pokušaj ponovo" u jednom redu): zadatak staje na ekran telefona **bez skrolovanja** (390×844 i 360×740). Test to proverava.

73/73 testova, Prettier i lint čisti.

## 2026-12-09 (10) – lesson-005: Značenje oduzimanja

Uvezeno iz `input/lesson-005/` (str. 20–22, Aktivnosti 13–15), 16 zadataka. Koncept iz radnog lista — **precrtaj perle, zalepi traku sa rezultatom** — zadržan, sa animacijama koje pokazuju oduzimanje (kosa crta preko svake precrtane perle, isprekidani okvir oko preostalih perli se smanjuje, izabrana traka „sleti" u polje za rezultat).

### Novo

- `docs/components/bead-sub-cross.js` – oduzimanje precrtavanjem (Akt. 13 neobojene perle bez znaka „−", Akt. 14 u bojama sa „−")
- `docs/scripts/strip-palette.js` – paleta traka + polje za rezultat, izdvojeno iz `bead-add-build` da bi ga koristile obe komponente
- `docs/lessons/lesson-005.html` + `lesson-005.js`, `tests/lesson-005.spec.js` (8 testova)
- nova tema boje `berry` (beli tekst 5.6:1), tokeni `--bead-plain`, `--bead-plain-border`

### Izmenjeno (proširenja, ne kopije)

- `bead-add-equation` – atribut `op="minus"` (Akt. 15) umesto nove komponente
- `bead-bar` – atribut `plain` (neobojene perle)
- `math.js` – `subtract()`; `i18n.js` – 10 novih ključeva u oba pisma

### Review celog sajta (korak 7) — popravljeno

| Nalaz | Popravka |
|-------|----------|
| Paleta: traka od 10 perli se na telefonu prelamala 8 + 2 (lekcija 3, od ranije) | perle se smanjuju, traka uvek u jednom redu; novi test na 360 px |
| Izabrana traka bila narandžasta pre provere | narandžasta tek posle neuspele provere, inače boja lekcije |
| `.btn-step` kopiran u 2 komponente, `.op` u 4 | `buttonCSS` (`.btn-step`) i novi `operatorCSS` u `component-styles.js` |
| Paleta i polje za rezultat bi bili kopirani u novu komponentu | zajednički modul `strip-palette.js` |
| Jednačina 7 − 6 / 9 − 6 se na telefonu lomila (nizovi u dva reda) | `bead-bar` dobio `--bead-bar-gap`; jednačina tešnja; novi test proverava sve jednačine na 360 i 390 px |
| Krem perla 7 bila je 4 px veća od ostalih (okvir se dodavao na veličinu) — u svim lekcijama | `box-sizing: border-box` u `bead-bar` |

Skill `import-lesson` dopunjen (nove komponente/moduli, pravila „nova operacija = opcija", „izabrano ≠ pogrešno", „i18n formatira, ne računa", uvećavanje nejasnih delova fotografije, 5 novih „lessons learned").

### Otvorena pitanja

- Adaptacije (dugme umesto olovke, paleta umesto lepljenja) — nastavnik da potvrdi.
- Kosa crta je tamna (u radnom listu crvena) — privremeno, da se ne meša sa crvenom perlom 1.

Prettier, lint čisti; 71/71 testova prolazi.

## 2026-12-09 (9) – Kontrast boja, Prettier, neutralan rod

### Kontrast (beli tekst ≥ 4.5:1)

| Boja | Pre | Sada | Kontrast |
|------|-----|------|----------|
| podrazumevana plava (početna strana, style guide, fokus) | `#4A8FD4` (3.4) | `#3574BE` | 4.8:1 |
| teal (lekcija 2) | `#1A8E86` (4.0) | `#147A74` | 5.2:1 |
| narandžasta (lekcija 3) | `#E06030` (3.6) | `#C2501D` | 4.7:1 |

Tamnije hover nijanse (`-dk`) su takođe spuštene. `base.css` više nema `#fff` (koristi `--color-on-primary`). Ostaje dug: narandžasti tekst „Pokušaj ponovo" (`--color-retry`, 3.0:1 — samo za krupna slova).

### Neutralan rod

- „Bravo! Završio si!" → **„Bravo! Sve je gotovo!"**, a „Sve perle su na svom mestu." → **„Rešeni su svi zadaci."** (važi i za lekciju 4, koja nema perle). Ključevi preimenovani u `doneTitle` / `doneBody`.
- Novo pravilo u `CLAUDE.md` i skill-u: tekst za decu je rodno neutralan.

### Prettier

- Uključen: `npm run format` (ispravlja) i `npm run format:check` (samo proverava). Ceo kod u `docs/`, `tests/` i konfiguracijama je jednom preformatiran — samo razmaci i prelomi redova, ponašanje isto.
- `.prettierignore` (Markdown dokumentacija, fontovi, generisani fajlovi), `.gitattributes` (isti LF krajevi redova na svim računarima).

Referentni screenshot-ovi lekcije 3 osveženi (nova narandžasta). Prettier, lint i svih 61 testova čisti.

## 2026-12-09 (8) – Drugi review: održivost, doslednost, alati

Izgled lekcija se nije menjao (screenshot testovi lekcije 3 prolaze bez izmene).

### Popravljeno / poboljšano

| Šta | Zašto |
|-----|-------|
| `ActivityElement`: `_feedbackRegion()`, `_updateFeedback()`; `ScriptAwareElement`: `_intListAttr()` | ista markup-a poruke bila je kopirana u 8 komponenti; čitanje lista brojeva u 3 (jedna sa `JSON.parse`, koji bi srušio stranicu zbog greške u atributu) |
| `math.js`: `parseNumber()` | „pročitaj broj ili prazno" bilo je napisano 5 puta |
| `bead-builder` poruka dobila `role="status"` | jedina aktivnost bez njega |
| `plural()` za 0 | „0 perle" → „0 perli" |
| novo `scripts/script-toggle.js` | dugme Lat/Ћир bilo je napisano dvaput (početna + sequencer); skip-link na lekcijama se nije prevodio |
| tekstovi početne strane premešteni u `i18n.js`, skripta u `scripts/home.js` | kršilo je pravilo „svi tekstovi iz i18n.js" |
| početna strana ima jedan `h1` | ranije dva |
| skripte lekcija u `lessons/lesson-00N.js`, style guide u `scripts/styleguide.js` | ugrađene skripte ESLint ne vidi |
| ESLint proverava i `tests/` i konfiguracije; pravila na jednom mestu | |
| testovi doslednosti u `tests/shared.spec.js` (3 nova) | i18n ključevi u oba pisma; svaka lekcija iz `lessons.js` se otvara sa svojom bojom i naslovom; početna strana se prevodi |
| screenshot-ovi testova idu u `test-results/` (nije u Git-u); `tests/screenshots/` uklonjen iz repozitorijuma | menjali su se pri svakom pokretanju testova |
| uklonjen nekorišćeni paket `ajv` | |

### Skill `import-lesson`

- Novi obavezni **korak 7 „Review & improve"**: posle svake implementacije pregled celog sajta po listi (clean code, SOLID, jedan izvor istine, robusnost, pristupačnost, i18n, testovi/alati, dokumentacija), popravka onoga što je u opsegu, predlozi za ostalo — i **dopuna samog skill-a** novim praksama i uočenim greškama („Lessons learned").
- Ažurirani tabela modula, šablon komponente i šablon lekcije (`.js` fajl).

Lint čist, 61/61 testova prolazi.

## 2026-12-09 (7) – lesson-004: veće trake, mekše boje, bez teksta pored dugmadi

- `docs/components/strip-board.js` – tabla i trake veće (traka 44–60px visine, veći brojevi), zaobljene trake sa tamnijom ivicom; prazna traka (dužina 0) nema zaostalu ivicu.
- `docs/styles/tokens.css` – meke boje traka kao u radnom listu: plava `#5B9BE0`, lososova `#EE6F5E`, tamnije ivice; broj na traci je tamnoplav (kontrast ≥ 4.6:1).
- `docs/components/strip-board-build.js` – uklonjeni natpisi „Plava traka" / „Crvena traka"; između − i + stoji komadić trake u boji. Naziv ostaje za čitač ekrana.
- Dokumentacija: `pedagogy.md`, `components.md`, `lessons.md`. Lint čist, 58/58 testova prolazi.

## 2026-12-09 (6) – Nova struktura foldera: sajt u `docs/`, dokumentacija u `documentation/`

| Pre | Sada | Zašto |
|-----|------|-------|
| `site/` | `docs/` | GitHub Pages može da objavi sajt direktno iz foldera `/docs` (Settings → Pages → „Deploy from a branch" → folder `/docs`) |
| `docs/` | `documentation/` | oslobođeno ime `docs/` za sajt |

- Dodat `docs/.nojekyll`: GitHub Pages objavljuje fajlove tačno kakvi jesu.
- Ažurirano: `package.json` (`serve`, `format`, `lint`), `eslint.config.js`, `CLAUDE.md` (stablo foldera i `@documentation/design-guidelines.md`), `README.md`, skill `import-lesson` (obe kopije), sva dokumentacija. Putanje u starijim unosima ovog changelog-a su takođe prepravljene, da bi linkovi vodili na postojeće fajlove.
- Kod sajta se nije menjao (sve putanje unutar sajta su relativne). Lint čist, svih 58 testova prolazi.

## 2026-12-09 (5) – lesson-004: Tabele sabiranja

Uvezeno iz `input/lesson-004/` (str. 16–19, Aktivnosti 9–12). Koncept iz radnog lista — **Montessori tabla sa trakama** — zadržan je, a papirne radnje (bojenje, sečenje traka) zamenjene su interaktivnim CSS animacijama koje pokazuju sabiranje: plava traka raste, crvena se nadoveže, zbirno polje zasvetli.

### Nove komponente

- `docs/components/strip-board.js` – animirana tabla sa trakama (prikaz) + dugme „▶ Pokaži ponovo"
- `docs/components/strip-board-build.js` – Akt. 9: dete pravi trake sa − / + i upisuje rezultat
- `docs/components/strip-board-table.js` – Akt. 10–12: cela tabela sabiranja (9 redova) po zadatku

### Izmenjene datoteke

- `docs/lessons/lesson-004.html` (novo), `docs/lessons/lessons.js` – lekcija 4, 12 zadataka
- `docs/styles/tokens.css` – boje traka `--strip-blue`, `--strip-red`, `--strip-label`; nova tema `plum`
- `docs/styles/lesson.css` – `main` sada skroluje kad je zadatak viši od ekrana (centriranje bez odsecanja vrha); stare lekcije izgledaju isto (screenshot testovi lekcije 3 prolaze bez izmene)
- `docs/scripts/i18n.js` – 16 novih ključeva (latinica + ćirilica)
- `docs/styleguide.html` – boje traka, tema plum, 3 nove komponente
- `tests/lesson-004.spec.js` – 9 testova
- Dokumentacija: `lessons.md` (dodate i lekcija 3 koja je nedostajala i lekcija 4), `components.md`, `pedagogy.md`, `architecture.md`, `design-guidelines.md`; skill `import-lesson`

### Otvorena pitanja

- Adaptacije (dugmad umesto bojenja, animacija umesto isečenih traka, jedna kolona = jedan zadatak) — nastavnik da potvrdi.
- Nijanse plave/crvene trake su tamnije od radnog lista zbog kontrasta belog broja — privremeno.
- Na telefonu je tabela od 9 redova viša od ekrana i skroluje se.

## 2026-12-09 (4) – Design guidelines usklađene sa aplikacijom

`documentation/design-guidelines.md` sada opisuje ono što je stvarno napravljeno:

- **Tabovi su uklonjeni** (§6 je sada „Tok lekcije": jedan zadatak, „Sledeći →", čestitka, `?t=N`). Uklonjeni i footer sa prethodnom/sledećom lekcijom i „progress dots".
- **Stvarna paleta** (plava pastelna) umesto prvobitne predloga; dodati `--color-border`, `--color-primary-dk`, `--color-on-primary`.
- **Akcentne teme lekcija** (`data-accent`: purple / teal / orange) i kako dodati novu.
- **Raspored stranice lekcije** i `.task-card` umesto stare „activity card" sa naslovom i bedžom.
- Nova pravila iz prakse: nizovi perli se ne prelamaju, uspeh je uvek zelen a „pokušaj ponovo" uvek narandžast, oba pisma moraju da stanu, fokus ne sme biti odsečen.
- Ažurirana kontrolna lista (§10) i opis style guide-a (§9).
- Dodata tabela **„dug kontrasta"** — izmereni parovi boja koji ne prolaze 4.5:1 (vidi otvorena pitanja).
- `CLAUDE.md` i skill `import-lesson` više ne pominju tabove.

### Otvorena pitanja

- Kontrast ispod 4.5:1: beli tekst na podrazumevanoj plavoj (3.4 — zaglavlje početne strane), na teal (4.0) i narandžastoj (3.6) temi; narandžasti tekst „Pokušaj ponovo" na beloj (3.0). Za velika/podebljana slova (≥ 18.66px bold) granica je 3:1, pa je većina na samoj ivici. Predlog: tamnije nijanse ovih boja.
- Style guide još ne prikazuje odnose kontrasta pored boja.

## 2026-12-09 (3) – Skill `import-lesson` usklađen sa kodom

- `.claude/skills/import-lesson/skill.md` (i ista kopija u `setup/import-lesson/SKILL.md`) prepisan:
  - novi korak 0 „trenutno stanje": tabela zajedničkih modula, svih 8 komponenti sa atributima, postojeći i18n ključevi; jasno napisano da **nema tabova**;
  - šablon nove komponente sa baznom klasom `ActivityElement` i spisak dobrih praksi naučenih iz koda (poruka kao i18n ključ, prava dugmad, drag + tap + tastatura, bez hex boja, nizovi perli se ne prelamaju, čišćenje tajmera, bez mrtvog koda);
  - šablon stranice lekcije sa `makeTasks()` / `initLesson({ tasks })` i akcentnom temom;
  - pravila za testove (`?t=N`, `shared.spec.js`, kada smeju da se ažuriraju screenshot-ovi) i provera `npm run lint`.
- Uklonjene zastarele instrukcije: `<lesson-tabs>`, `nav.js`, `feedback.js`, ručno pisani `renderTask()`, „amber" paleta.

## 2026-12-09 (2) – Čišćenje viška i ujednačen prikaz

### Obrisano (nije se koristilo nigde)

| Šta | Zašto je višak |
|-----|----------------|
| `docs/components/lesson-tabs.js` | Lekcije koriste sequencer bez tabova |
| `docs/scripts/nav.js` | Nije bio uključen ni u jednu stranicu; imao grešku `[object Object]` |
| `docs/scripts/feedback.js` | Komponente imaju sopstvenu logiku poruka (`ActivityElement`) |
| `docs/README.md` | Zastarela beleška koja bi se javno objavila sa sajtom |
| `isCorrect()` u `math.js` | Nigde se nije pozivala |
| CSS u `base.css`: `.lesson-nav`, `.activity-card*`, `.btn`, `.btn--primary`, `.btn--ghost`, `.progress-dots*` | Nijedna stranica/komponenta ih nije koristila (dugmad su u `component-styles.js`) |
| Duplirani CSS za `.btn-restart` u `lesson.css` | Spojen sa `.btn-next` (isti izgled) |

### Ujednačen prikaz

- **Svaki zadatak u istoj kartici:** sequencer dodaje klasu `.task-card` (u `base.css`). Ranije su kartice imale samo komponente lekcija 1–2 (spisak imena u `lesson.css`); lekcija 3 je bila bez kartice. Nova komponenta automatski dobija karticu.
- **"Pokušaj ponovo" je svuda narandžast:** `bead-builder` je koristio plavu (primary) boju trake.
- **Dugme "Proveri"** ima istu širinu u svim komponentama.
- **Zlatni niz od 10** u `bead-match` više se ne prelama 9 + 1 na telefonu.
- **`bead-add-equation` na telefonu:** prvo polje više nije odsečeno, a nizovi perli staju u jedan red (od 390px).
- **Style guide** prikazuje svih 8 komponenti u istoj kartici kao u lekcijama, akcentne boje lekcija i nema više inline stilova.
- `bead-bar` ima novu CSS promenljivu `--bead-bar-padding`.
- Referentni screenshot-ovi lekcije 3 (`tests/lesson-003.spec.js-snapshots/`) su ažurirani jer je dodata kartica.

### Otvoreno

- `bead-add-input` i `bead-add-equation` i dalje nemaju dugme "Pokušaj ponovo".
- Na 360px se niz od 8 perli u `bead-add-equation` prelama u dva reda.
- `setup/import-lesson/SKILL.md` i `documentation/design-guidelines.md` i dalje pominju `<lesson-tabs>` i `nav.js` (nisam ih menjao).

## 2026-12-09 – Refaktorisanje: clean code / SOLID (bez novog sadržaja)

Izgled i ponašanje lekcija su isti (svi stari testovi prolaze, uključujući poređenje screenshot-ova lekcije 3). Promenjen je samo način na koji je kod organizovan, plus ispravljene greške.

### Nove datoteke

- `docs/components/base-elements.js` – bazne klase `ScriptAwareElement` i `ActivityElement`. Zajednička logika (Shadow DOM, prevod, poruke, `solved`) je sada na jednom mestu umesto kopirana u 8 komponenti.
- `tests/shared.spec.js` – 6 regresionih testova za ispravljene greške.
- `eslint.config.js` – `npm run lint` ranije nije radio (nije bilo konfiguracije). Pravilo `no-undef` bi samo uhvatilo grešku sa `clone`.

### Izmenjene datoteke

- Sve komponente (`bead-*.js`) – nasleđuju baznu klasu; logika podeljena u male metode (`_check`, `_reset`, `_place`…); nema više sirovih boja (hex) u komponentama.
- `docs/scripts/component-styles.js` – novi zajednički CSS: `stageCSS`, `buttonCSS`, `numberInputCSS`, `feedbackCSS`, `beadColorsCSS()`. Boje perli su ranije bile kopirane na 3 mesta.
- `docs/scripts/sequencer.js` – podeljen u male funkcije; naslove čita iz `lessons.js`; nova pomoćna `makeTasks()`; ćelebracija se pravi bez `innerHTML`.
- `docs/lessons/lesson-00{1,2,3}.html` – nema više `<style>` bloka sa bojama ni dupliranih naslova; zadaci se prave sa `makeTasks()`.
- `docs/lessons/lessons.js` – `accent` je ime teme (`purple`, `teal`, `orange`); nova funkcija `findLessonByFile()`.
- `docs/styles/tokens.css` – akcentne teme lekcija, novi tokeni `--color-on-primary` i `--bead-color-7-border`.
- `docs/scripts/i18n.js` – novi ključevi `homeLabel`, `lessonDocTitle` (oba pisma).
- `docs/scripts/math.js` – nova funkcija `add()`.
- `docs/index.html` – kartica lekcije dobija boju preko `data-accent`.

### Ispravljene greške

| Greška | Gde | Posledica pre ispravke |
|--------|-----|------------------------|
| Nedeklarisana promenljiva `clone` | `bead-add-build` | JavaScript greška pri svakom dodiru trake |
| Traka nije mogla da se postavi tastaturom | `bead-add-build` | Kršenje pravila "svaki drag-and-drop ima alternativu" |
| Poruka (npr. "Tačno!") se nije prevodila na promenu pisma | sve aktivnosti | Ostajala na latinici posle prelaska na ćirilicu |
| `?t=abc` je rušio stranicu | `sequencer.js` | Prazna stranica |
| `div role="button"` umesto pravih dugmadi | `bead-match` | Ručno pisana podrška za tastaturu |
| Dugme reset visoko 40 px | `bead-choice` | Ispod minimuma od 48 px za dodir |
| Ponovno ubacivanje elementa u stranicu bacalo grešku (`attachShadow`) | sve komponente | – (zaštita za budućnost) |
| Inline `style=""` u HTML-u komponenti | `bead-add-input`, `bead-add-equation` | Kršenje pravila iz CLAUDE.md |

### Otvorena pitanja

- `lesson-tabs.js`, `nav.js`, `feedback.js` se ne koriste; `nav.js` ima grešku (`[object Object]`). Obrisati ili vratiti u upotrebu?
- `bead-add-input` i `bead-add-equation` nemaju dugme "Pokušaj ponovo".
- Na telefonu se zlatni niz od 10 perli u `bead-match` prelama 9 + 1 (postojalo i ranije).
- Komponente lekcije 3 nisu u "kartici" (bela pozadina, senka) kao komponente lekcija 1–2.

## 2026-11-27 – lesson-002: Brojevi do 19

### Novo

**Komponente (nove):**
- `docs/components/bead-choice.js` – aktivnost: vidiš niz perli, tap-uješ tačan broj od 3 ponuđena

**Komponente (izmenjene):**
- `docs/components/bead-bar.js` – prošireno na 1–19: za 11–19 prikazuje 2 reda (10 zlatnih + jedinice u Montessori boji)
- `docs/components/bead-count-input.js` – max proširen na 19 (sa 10)
- `docs/scripts/i18n.js` – dodata ključna reč `chooseNum`

**Lekcija:**
- `docs/lessons/lesson-002.html` – 15 zadataka: 10 višestrukog izbora (`bead-choice`) + 5 upis broja (`bead-count-input`), isti task-sequencer pattern kao lesson-001
- `docs/lessons/lessons.js` – dodata lesson-002
- `tests/lesson-002.spec.js` – 13 Playwright testova (svi zeleni)

### Sadržaj po aktivnostima

| Aktivnost | Str. | Tip         | Zadaci | Komponenta |
|-----------|------|-------------|--------|------------|
| Akt. 3    | 10   | Višestruki izbor | 7 parova prla→broj, adapt. | `<bead-choice>` |
| Akt. 4    | 11   | Višestruki izbor | 3 zadatka, potvrđena | `<bead-choice>` |
| Akt. 5    | 12   | Upis broja  | 5 zadataka (bez primera 13) | `<bead-count-input>` |

### Privremeno / Otvorena pitanja

- Redosled perli u Aktivnosti 3 (str. 10) nije pouzdano čitljiv iz fotografije. Implementirani kao višestruki izbor sa istim brojevima. Nastavnik treba da potvrdi tačnost svih 7 parova.
- Aktivnost 3 i 4 spojene u isti tip zadatka (bead-choice) — originalnom matching aktivnosti (povezi linijom) odgovara sada tap jednog od 3 broja.

---

## 2026-11-27 – lesson-001: Brojevi do 10

### Novo (fondacija + prva lekcija)

**Dizajn sistem:**
- `docs/styles/tokens.css` – CSS custom properties: Montessori boje perli, UI paleta, razmaci (8px grid), radijusi, senke, tipografija, animacija
- `docs/styles/base.css` – reset, `@font-face` (Nunito self-hosted), layout klase, focus, reduced-motion
- `docs/assets/fonts/` – Nunito woff2 fajlovi (latin + latin-ext, 400/700/800)

**Infrastruktura:**
- `docs/index.html` – početna stranica, lista lekcija generisana iz lessons.js
- `docs/lessons/lessons.js` – jedini izvor istine o lekcijama
- `docs/scripts/math.js` – čiste math funkcije (`isCorrect`, `clamp`)
- `docs/scripts/feedback.js` – aria-live feedback helpers
- `docs/scripts/nav.js` – prethodni/sledeći link navigacija
- `playwright.config.js` – Playwright konfiguracija (Chromium, pokreće http-server)

**Komponente (nove):**
- `docs/components/bead-bar.js` – prikazuje N perli u Montessori boji
- `docs/components/bead-builder.js` – aktivnost: postavi perle za zadati broj kliktanjem +
- `docs/components/bead-count-input.js` – aktivnost: vidiš niz, upisuješ broj
- `docs/components/lesson-tabs.js` – tab kontejner sa URL hash navigacijom i ARIA tab pattern

**Lekcija:**
- `docs/lessons/lesson-001.html` – Brojevi do 10; task-sequencer prikaz jednog-po-jedan
- `tests/lesson-001.spec.js` – 14 Playwright testova (svi zeleni)

**Dokumentacija:**
- `documentation/architecture.md`, `documentation/components.md`, `documentation/pedagogy.md`, `documentation/lessons.md` (na srpskom)

### Privremeno / Otvorena pitanja

- Hex vrednosti boja perli procenjene iz fotografija — potrebna potvrda nastavnika.
- Adaptacija Aktivnosti 1 (+ dugme) — nastavnik da potvrdi da li odgovara pedagoškom cilju.
- `docs/styleguide.html` i `README.md` stavljeni na TODO listu.

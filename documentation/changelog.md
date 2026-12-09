# Changelog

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

# Changelog

## 2026-12-09 (4) – Design guidelines usklađene sa aplikacijom

`docs/design-guidelines.md` sada opisuje ono što je stvarno napravljeno:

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
| `site/components/lesson-tabs.js` | Lekcije koriste sequencer bez tabova |
| `site/scripts/nav.js` | Nije bio uključen ni u jednu stranicu; imao grešku `[object Object]` |
| `site/scripts/feedback.js` | Komponente imaju sopstvenu logiku poruka (`ActivityElement`) |
| `site/README.md` | Zastarela beleška koja bi se javno objavila sa sajtom |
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
- `setup/import-lesson/SKILL.md` i `docs/design-guidelines.md` i dalje pominju `<lesson-tabs>` i `nav.js` (nisam ih menjao).

## 2026-12-09 – Refaktorisanje: clean code / SOLID (bez novog sadržaja)

Izgled i ponašanje lekcija su isti (svi stari testovi prolaze, uključujući poređenje screenshot-ova lekcije 3). Promenjen je samo način na koji je kod organizovan, plus ispravljene greške.

### Nove datoteke

- `site/components/base-elements.js` – bazne klase `ScriptAwareElement` i `ActivityElement`. Zajednička logika (Shadow DOM, prevod, poruke, `solved`) je sada na jednom mestu umesto kopirana u 8 komponenti.
- `tests/shared.spec.js` – 6 regresionih testova za ispravljene greške.
- `eslint.config.js` – `npm run lint` ranije nije radio (nije bilo konfiguracije). Pravilo `no-undef` bi samo uhvatilo grešku sa `clone`.

### Izmenjene datoteke

- Sve komponente (`bead-*.js`) – nasleđuju baznu klasu; logika podeljena u male metode (`_check`, `_reset`, `_place`…); nema više sirovih boja (hex) u komponentama.
- `site/scripts/component-styles.js` – novi zajednički CSS: `stageCSS`, `buttonCSS`, `numberInputCSS`, `feedbackCSS`, `beadColorsCSS()`. Boje perli su ranije bile kopirane na 3 mesta.
- `site/scripts/sequencer.js` – podeljen u male funkcije; naslove čita iz `lessons.js`; nova pomoćna `makeTasks()`; ćelebracija se pravi bez `innerHTML`.
- `site/lessons/lesson-00{1,2,3}.html` – nema više `<style>` bloka sa bojama ni dupliranih naslova; zadaci se prave sa `makeTasks()`.
- `site/lessons/lessons.js` – `accent` je ime teme (`purple`, `teal`, `orange`); nova funkcija `findLessonByFile()`.
- `site/styles/tokens.css` – akcentne teme lekcija, novi tokeni `--color-on-primary` i `--bead-color-7-border`.
- `site/scripts/i18n.js` – novi ključevi `homeLabel`, `lessonDocTitle` (oba pisma).
- `site/scripts/math.js` – nova funkcija `add()`.
- `site/index.html` – kartica lekcije dobija boju preko `data-accent`.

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
- `site/components/bead-choice.js` – aktivnost: vidiš niz perli, tap-uješ tačan broj od 3 ponuđena

**Komponente (izmenjene):**
- `site/components/bead-bar.js` – prošireno na 1–19: za 11–19 prikazuje 2 reda (10 zlatnih + jedinice u Montessori boji)
- `site/components/bead-count-input.js` – max proširen na 19 (sa 10)
- `site/scripts/i18n.js` – dodata ključna reč `chooseNum`

**Lekcija:**
- `site/lessons/lesson-002.html` – 15 zadataka: 10 višestrukog izbora (`bead-choice`) + 5 upis broja (`bead-count-input`), isti task-sequencer pattern kao lesson-001
- `site/lessons/lessons.js` – dodata lesson-002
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
- `site/styles/tokens.css` – CSS custom properties: Montessori boje perli, UI paleta, razmaci (8px grid), radijusi, senke, tipografija, animacija
- `site/styles/base.css` – reset, `@font-face` (Nunito self-hosted), layout klase, focus, reduced-motion
- `site/assets/fonts/` – Nunito woff2 fajlovi (latin + latin-ext, 400/700/800)

**Infrastruktura:**
- `site/index.html` – početna stranica, lista lekcija generisana iz lessons.js
- `site/lessons/lessons.js` – jedini izvor istine o lekcijama
- `site/scripts/math.js` – čiste math funkcije (`isCorrect`, `clamp`)
- `site/scripts/feedback.js` – aria-live feedback helpers
- `site/scripts/nav.js` – prethodni/sledeći link navigacija
- `playwright.config.js` – Playwright konfiguracija (Chromium, pokreće http-server)

**Komponente (nove):**
- `site/components/bead-bar.js` – prikazuje N perli u Montessori boji
- `site/components/bead-builder.js` – aktivnost: postavi perle za zadati broj kliktanjem +
- `site/components/bead-count-input.js` – aktivnost: vidiš niz, upisuješ broj
- `site/components/lesson-tabs.js` – tab kontejner sa URL hash navigacijom i ARIA tab pattern

**Lekcija:**
- `site/lessons/lesson-001.html` – Brojevi do 10; task-sequencer prikaz jednog-po-jedan
- `tests/lesson-001.spec.js` – 14 Playwright testova (svi zeleni)

**Dokumentacija:**
- `docs/architecture.md`, `docs/components.md`, `docs/pedagogy.md`, `docs/lessons.md` (na srpskom)

### Privremeno / Otvorena pitanja

- Hex vrednosti boja perli procenjene iz fotografija — potrebna potvrda nastavnika.
- Adaptacija Aktivnosti 1 (+ dugme) — nastavnik da potvrdi da li odgovara pedagoškom cilju.
- `site/styleguide.html` i `README.md` stavljeni na TODO listu.

# Katalog lekcija

| ID          | Naslov         | Tema          | Izvor folder       | Broj aktivnosti |
|-------------|----------------|---------------|--------------------|-----------------|
| lesson-001  | Brojevi do 10  | Brojanje 1–10 | input/lesson-001/  | 2               |
| lesson-002  | Brojevi do 19  | Brojanje 11–19 | input/lesson-002/ | 3               |
| lesson-003  | Značenje sabiranja | Sabiranje do 10 | input/lesson-003/ | 3 (+ 2 varijacije) |
| lesson-004  | Tabele sabiranja | Sabiranje do 18, tabla sa trakama | input/lesson-004/ | 4 |
| lesson-005  | Značenje oduzimanja | Oduzimanje do 9 | input/lesson-005/ | 3 |
| lesson-006  | Brojevi do 99 | Desetice i jedinice | input/lesson-006/ | 5 |
| lesson-007  | Sabiranje bez ostatka | Sabiranje do 99 bez prenosa | input/lesson-007/ | 3 |
| lesson-008  | Tabele oduzimanja | Oduzimanje do 18, tabla sa trakama | input/lesson-008/ | 3 |
| lesson-009  | Jedinice i desetice | Zamena jedinica deseticom | input/lesson-009/ | 2 |
| lesson-010  | Tabele sabiranja – ponavljanje | Sabiranje do 18, tabela 9 × 9 i računanje napamet | input/lesson-010/ | 2 |
| lesson-011  | Sabiranje sa ostatkom | Sabiranje do 99 sa prenosom | input/lesson-011/ | 3 + uvod |
| lesson-012  | Brojevi do 99 – markice | Desetice i jedinice sa markicama | input/lesson-012/ | 4 |
| lesson-013  | Sabiranje bez ostatka – markice | Sabiranje do 99 bez prenosa: markice, kôd boja, kolone | input/lesson-013/ | 3 |
| lesson-014  | Oduzimanje bez ostatka | Oduzimanje do 99 bez pozajmljivanja, crte i tačke | input/lesson-014/ | 3 |
| lesson-015  | Sabiranje sa ostatkom – markice | Sabiranje do 99 sa prenosom: markice, kôd boja, kolone | input/lesson-015/ | 3 + uvod |

---

## lesson-001 – Brojevi do 10

**Fajl:** `docs/lessons/lesson-001.html`
**Izvor:** `input/lesson-001/` (1.jpg = str. 9, 2.jpg = str. 8)
**Tab mapping:**

| Tab       | Radni list aktivnost | Str. | Komponenta         | Sadržaj |
|-----------|---------------------|------|--------------------|---------|
| Vežbaj    | Aktivnost 1          | 8    | `<bead-builder>`   | Postavi onoliko perli koliko odgovara prikazanom broju (1–10), jedno po jedno. Prikazano jednom zadatku, napredak sa tačkama, dugme "Sledeći". |
| Proveri   | Aktivnost 2          | 9    | `<bead-count-input>` | Vidiš niz perli, upišeš broj. Redosled: 3,5,1,7,2,8,4,10,6,9 (kao u radnom listu). |

### Napomene

- Aktivnost 1 (Vežbaj) je online adaptacija fizičke aktivnosti — originalna instrukcija: "Iseci trake sa perlama u boji na strani 57, a zatim u svakom nizu zalepi onoliko perli koliko odgovara prikazanom broju." Nastavnik treba da potvrdi da li je interaktivni + pristup adekvatan.
- Aktivnost 2 (Proveri) — originalna instrukcija: "Upiši broj koji odgovara svakoj od prikazanih vrednosti perli."

### Otvorena pitanja

- Boje perli su privremene — potrebna potvrda nastavnika (vidi `documentation/pedagogy.md`).

---

## lesson-002 – Brojevi do 19

**Fajl:** `docs/lessons/lesson-002.html`
**Izvor:** `input/lesson-002/` (1.jpg = str. 12, 2.jpg = str. 11, 3.jpg = str. 10)

| Aktivnost | Str. | Originalna instrukcija | Komponenta | Implementacija |
|-----------|------|------------------------|------------|----------------|
| Akt. 3    | 10   | Poveži linijom traku perli sa odgovarajućim brojem | `<bead-choice>` | Prikazana traka → tap tačnog od 3 broja (7 zadataka: 15, 12, 17, 1, 9, 16, 3) |
| Akt. 4    | 11   | Zaokruži broj koji odgovara vrednosti perli | `<bead-choice>` | Prikazana traka → tap tačnog od 3 broja (3 zadatka: 18, 5, 11) |
| Akt. 5    | 12   | Upiši odgovarajući broj pored perli | `<bead-count-input>` | Vidiš niz, upišeš broj (5 zadataka: 15, 9, 12, 14, 7; zadatak 13 je bio primer) |

### Napomene

- Teen brojevi (11–19) prikazani kao 2 reda: 10 zlatnih perli + jedinice u Montessori boji. Ovo je standardna Montessori vizualizacija.
- Aktivnosti 3 i 4 koriste isti tip komponente (bead-choice) — matching aktivnost iz radnog lista adaptirana u višestruki izbor sa 3 opcije.

### Otvorena pitanja

- Redosled bead barova u Aktivnosti 3 (str. 10) nije sa sigurnošću utvrđen iz fotografije. Implementirani su svi parovi (7 zadataka) ali nastavnik treba da potvrdi tačnost svake veze perle→broj.

---

## lesson-003 – Značenje sabiranja

**Fajl:** `docs/lessons/lesson-003.html` · **Izvor:** `input/lesson-003/` · **Boja:** orange · **20 zadataka**

| Grupa | Radni list | Komponenta | Zadaci |
|-------|-----------|------------|--------|
| 1 | Aktivnost 6 (str. 13) | `<bead-add-input>` | 3+5 (uvek prvi), 6+2, 5+4, 2+7 |
| 2 | Aktivnost 7 (str. 14) | `<bead-add-input>` | 4+1, 3+7, 4+3, 5+1, 3+6, 3+2 |
| 3 | Aktivnost 8 (str. 15) | `<bead-add-input>` | 3+2, 8+1, 5+3 |
| 4 | varijacija Akt. 6/7 | `<bead-add-build>` | 3+5, 6+2, 4+1, 5+4 |
| 5 | Aktivnost 8, cela jednačina | `<bead-add-equation>` | 4+4, 3+2, 8+1 |

---

## lesson-004 – Tabele sabiranja

**Fajl:** `docs/lessons/lesson-004.html`
**Izvor:** `input/lesson-004/` — fotografije su u obrnutom redosledu: 1.jpg = str. 19, 2.jpg = str. 18, 3.jpg = str. 17, 4.jpg = str. 16.
**Boja:** plum (nova tema) · **12 zadataka** · redosled kao u radnom listu (bez mešanja)

Sve aktivnosti koriste Montessori **tablu sa trakama** (polja 1–18, debela linija posle 10): plava traka = prvi sabirak, crvena traka = drugi sabirak, zbir se čita na polju gde se završava crvena traka.

| Zadatak | Radni list | Komponenta | Sadržaj |
|---------|-----------|------------|---------|
| 1 | Aktivnost 9 (str. 16) | `<strip-board-build preset>` | 6 + 5 — primer iz radnog lista, trake su već obojene; dete upisuje rezultat |
| 2 | Aktivnost 9 | `<strip-board-build>` | 3 + 9 — dete pravi plavu i crvenu traku (+/−), pa upisuje rezultat |
| 3 | Aktivnost 9 | `<strip-board-build>` | 4 + 6 |
| 4–6 | Aktivnost 10 (str. 17) | `<strip-board-table>` | tabele sa 1, 2, 3 |
| 7–9 | Aktivnost 11 (str. 18) | `<strip-board-table>` | tabele sa 4, 5, 6 |
| 10–12 | Aktivnost 12 (str. 19) | `<strip-board-table>` | tabele sa 7, 8, 9 |

Redosled drugog sabirka u svakoj tabeli je prepisan iz radnog lista (svaka kolona sadrži 1–9 tačno jednom, provereno):

| Tabela | Drugi sabirak, redom |
|--------|----------------------|
| 1 | 6, 9, 4, 8, 5, 2, 7, 3, 1 |
| 2 | 7, 3, 8, 2, 9, 1, 4, 6, 5 |
| 3 | 9, 5, 1, 8, 4, 2, 6, 3, 7 |
| 4 | 9, 1, 6, 8, 2, 4, 3, 5, 7 |
| 5 | 3, 9, 7, 2, 4, 1, 5, 8, 6 |
| 6 | 8, 4, 6, 1, 3, 9, 2, 7, 5 |
| 7 | 9, 1, 6, 3, 8, 2, 4, 5, 7 |
| 8 | 2, 7, 5, 9, 1, 3, 8, 4, 6 |
| 9 | 5, 1, 8, 3, 7, 4, 2, 9, 6 |

### Adaptacije (nastavnik da potvrdi)

- **Akt. 9 „Oboj trake":** umesto bojenja olovkom dete produžava/skraćuje plavu i crvenu traku dugmadima + / −; svaka promena se animira na tabli.
- **Akt. 10–12 „Iseci trake sa str. 59 i koristi tablu":** papirne trake su zamenjene animacijom — kad dete uđe u red (npr. 1 + 6), plava traka 1 raste od polja 1, a crvena traka 6 se nadoveže; dugme „▶ Pokaži ponovo" ponavlja animaciju.
- **Jedna kolona radnog lista = jedan zadatak** (9 sabiranja na ekranu), da lekcija ne bi imala 84 ekrana. Tačni redovi postaju zeleni i zaključavaju se, pogrešni narandžasti i zadržavaju upisani broj.

### Otvorena pitanja

- Tačne nijanse plave i crvene trake (vidi `documentation/pedagogy.md`) — sada meke, kao u radnom listu.
- Na telefonu (360–390px) tabela od 9 redova je viša od ekrana — sadržaj se skroluje unutar stranice.

---

## lesson-005 – Značenje oduzimanja

**Fajl:** `docs/lessons/lesson-005.html` + `lesson-005.js`
**Izvor:** `input/lesson-005/` — 1.jpg = str. 20, 2.jpg = str. 21, 3.jpg = str. 22 (fotografija okrenuta).
**Boja:** berry (nova tema, roze kao u radnom listu) · **16 zadataka** · redosled kao u radnom listu

| Zadaci | Radni list | Komponenta | Sadržaj |
|--------|-----------|------------|---------|
| 1–5 | Aktivnost 13 (str. 20) — neobojene perle, bez znaka „−" | `<bead-sub-cross plain>` | 9−7 (primer, perle već precrtane), 7−4, 6−3, 8−2, 5−3 |
| 6–12 | Aktivnost 14 (str. 21) — Montessori boje, uvodi znak „−" | `<bead-sub-cross sign>` | 4−1, 9−5, 7−3, 6−5, 8−6, 9−3, 6−1 |
| 13–16 | Aktivnost 15 (str. 22) | `<bead-add-equation op="minus">` | 7−6, 8−3, 4−2, 9−6 — upiši broj ispod svake trake i rezultat |

Svi brojevi su provereni; neobojeni nizovi na str. 20 su brojani na uvećanim isečcima fotografije (npr. 4. red: 8 perli − 2 perle). Na str. 21–22 boja niza i broj perli se slažu sa Montessori bojama.

### Adaptacije (nastavnik da potvrdi)

- **„Iseci trake sa str. 59, precrtaj perle, zalepi traku sa rezultatom":** dete precrtava perle dugmetom + (jedna po jedna, sleva — kao u primeru), a umesto lepljenja bira traku iz palete 1–9. Precrtavanje i biranje se animiraju: kosa crta se iscrta preko perle, isprekidani okvir oko preostalih perli se smanjuje, izabrana traka „sleti" u polje za rezultat.
- **Samo prvi zadatak lekcije (9−7, primer iz radnog lista)** ima već precrtane perle; dete bira samo traku. U svim ostalim, i u 4−1 (primer Akt. 14), na početku ništa nije precrtano.
- **Raspored:** donji niz stoji ispod gornjeg, perla ispod perle (kao pismeno oduzimanje), pa dete vidi koje gornje perle precrtava.
- **Akt. 13 bez znaka „−"**, drugi niz ispod prvog (kao u radnom listu); znak se uvodi u Akt. 14.

### Otvorena pitanja

- Da li dete treba samo da precrta perle (kao sada) ili i da „odvoji" preostale perle prevlačenjem.

## lesson-006 – Brojevi do 99

**Fajl:** `docs/lessons/lesson-006.html` + `lesson-006.js`
**Izvor:** `input/lesson-006/` — 1.jpg = str. 23, 2.jpg = str. 24, 3.jpg = str. 25, 4.jpg = str. 26 (okrenuta), 5.jpg = str. 27 (okrenuta).
**Boja:** amber (nova tema, kao zaglavlje radnog lista) · **9 zadataka** · redosled kao u radnom listu

| Zadaci | Radni list | Komponenta | Sadržaj |
|--------|-----------|------------|---------|
| 1 | Aktivnost 16 (str. 23) — „Iseci perle i zalepi ih u odgovarajuća polja" | `<place-value-table>` | tabela Jedinice / Desetice: 1 i 10, tačka i crta, dete stavlja perlu i niz od deset perli |
| 2 | Aktivnost 17 (str. 24) — zahtev ↔ vrednost | `<bead-match left="words" right="graphic">` | 7 desetica, 5 desetica i 2 jedinice, 9 jedinica, 3 desetice i 6 jedinica |
| 3 | Aktivnost 18 (str. 25) — zahtev ↔ simbol | `<bead-match left="words" right="card">` | 4 desetice i 8 jedinica (48), 5 jedinica (5), 9 jedinica i 1 desetica (19), 3 desetice (30) |
| 4 | Aktivnost 19 (str. 26) — broj ↔ vrednost | `<bead-match left="card" right="graphic">` | 84, 25, 58, 16 |
| 5–9 | Aktivnost 20 (str. 27) — upiši broj | `<bead-count-input graphic>` | 67, 29, 82, 45, 14 (redosled sa strane) |

Sve crte i tačke su prebrojane na uvećanim isečcima fotografija. Svaka grupa daje tačno jedan par za svaki opis (npr. str. 24: 3 crte + 6 tačaka = 36, 9 tačaka = 9, 5 crta + 2 tačke = 52, 7 crta = 70).

### Adaptacije (nastavnik da potvrdi)

- **Seckanje i lepljenje (str. 23):** umesto isecanja sa str. 61 dete tapne perlu, pa polje u tabeli. Perle su **zlatne** (Montessori zlatni materijal: jedna perla i niz od deset). Strana 61 nije fotografisana, pa boja nije potvrđena.
- **„Poveži linijom" (str. 24–26):** dete tapne levu, pa desnu stavku (kao u lekciji 2). Spojen par postaje zelen.
- **Brojevi kao brojne karte:** cifra desetica plava, cifra jedinica zelena, kao na str. 25–26.
- **Redosled „9 jedinica i 1 desetica"** je zadržan iz radnog lista (atribut `units-first`).

### Otvorena pitanja

- Kako izgledaju perle za isecanje sa str. 61 (boja jedinice: zlatna ili crvena kao perla 1)?

## lesson-007 – Sabiranje bez ostatka

**Fajl:** `docs/lessons/lesson-007.html` + `lesson-007.js`
**Izvor:** `input/lesson-007/` — 1.jpg = str. 28, 2.jpg = str. 29 (okrenuta), 3.jpg = str. 30 (okrenuta).
**Boja:** teal (kao zaglavlje radnog lista; ista tema kao lekcija 2) · **14 zadataka** · redosled kao u radnom listu

| Zadaci | Radni list | Komponenta | Sadržaj |
|--------|-----------|------------|---------|
| 1–6 | Aktivnost 21 (str. 28) — izbroj desetice i jedinice, upiši zbir | `<tens-units-add mode="count">` | 34+23 (primer), 16+82, 53+42, 31+45, 12+64, 71+23 |
| 7–10 | Aktivnost 22 (str. 29) — upiši brojeve, nacrtaj zbir i upiši ga | `<tens-units-add mode="draw-sum">` | 23+13 (primer), 61+35, 23+31, 54+22 |
| 11–14 | Aktivnost 23 (str. 30) — nacrtaj brojeve, saberi, upiši zbir | `<tens-units-add mode="draw-addends">` | 86+11 (primer), 35+21, 57+22, 42+13 |

Sve crte i tačke su prebrojane na uvećanim isečcima fotografija. Nijedan zadatak nema prenos: jedinice daju najviše 9, a desetice najviše 9.

### Adaptacije (nastavnik da potvrdi)

- **Crtanje:** umesto olovke dete crta desetice i jedinice dugmadima − / +.
- **Upisivanje broja:** dva polja, plavo za cifru desetica i zeleno za cifru jedinica („poštujući kôd boja").
- **Primeri iz radnog lista** (34+23, 23+13, 86+11) nisu unapred rešeni, dete ih rešava kao i ostale.
- **Zbir se nacrta sam** kad je odgovor tačan (u Akt. 21 i 23), da se vidi da su se desetice i jedinice sabrale. U radnom listu zbir u Akt. 21 nije nacrtan.

### Otvorena pitanja

- Da li u Akt. 23 dete treba da nacrta i zbir (u primeru 86+11=97 zbir je nacrtan)? Sada se zbir nacrta sam posle tačnog odgovora.

## lesson-008 – Tabele oduzimanja

**Fajl:** `docs/lessons/lesson-008.html` + `lesson-008.js`
**Izvor:** `input/lesson-008/` — 1.jpg = str. 31 (okrenuta), 2.jpg = str. 32, 3.jpg = str. 33, 4.jpg = str. 34, 5.jpg = str. 35.
**Boja:** plum (ista kao lekcija 4 „Tabele sabiranja", jer su tabele oduzimanja njen par) · **29 zadataka** · redosled kao u radnom listu

| Zadaci | Radni list | Komponenta | Sadržaj |
|--------|-----------|------------|---------|
| 1–3 | Aktivnost 24 (str. 31) — oboj sivu, pa plavu traku, upiši rezultat | `<strip-board-build op="minus">` | 17−4 (primer, traka već obojena), 15−9, 11−4 |
| 4–17 | Aktivnost 25 (str. 32–33) — tablice oduzimanja uz tablu sa trakama | `<strip-board-table op="minus">` | umanjenici 1–3 (zajedno), 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16–18 (zajedno); umanjioci redom kao u radnom listu |
| 18–29 | Aktivnost 26 (str. 34–35) — mešana oduzimanja | `<strip-board-table op="minus" firsts="…">` | 12 kolona iz radnog lista (4 sa str. 34, 8 sa str. 35), svaka kolona je jedan zadatak sa tačno 9 izraza (mreža 3 × 3) |

Svi zadaci su prepisani i provereni. Svaki rezultat je između 0 i 9, osim 11 − 1 = 10 (vidi ispod). Nijedan zadatak nema isti izraz dva puta (test to proverava).

### Adaptacije (nastavnik da potvrdi)

- **Bez sive trake (odluka vlasnika):** u radnom listu siva traka pokriva brojeve posle umanjenika. Na sajtu tabla ima tačno onoliko polja koliki je umanjenik, a plava traka (umanjilac) stoji na njenom kraju.
- **Bojenje trake:** umesto bojenja dete produžava plavu traku dugmadima − / +. Traka raste ulevo od kraja table.
- **Spojene ćelije:** male ćelije radnog lista su spojene u jedan zadatak (umanjenici 1–3; 7 i 8 su u radnom listu u po dve ćelije; 16–18).
- **Tablice uz tablu:** kad dete klikne u red, tabla dobije onoliko polja koliki je umanjenik, a na kraju se pojavi plava traka (umanjilac).

### Napomene iz radnog lista

- U tablici za 11 radni list ima **11 − 9 dva puta**, a 11 − 1 nema. Na sajtu je drugi 11 − 9 zamenjen sa **11 − 1** (odluka vlasnika, 2026-12-10), pa tablica ima 11 − 1 … 11 − 9, svaki jednom.
- U 4. koloni na str. 34 radni list ima **7 − 3 dva puta**. Na sajtu je drugi zamenjen sa **7 − 2** (odluka vlasnika, 2026-12-10).
- **Kolone sa str. 35 dopunjene do 9 izraza** (odluka vlasnika, 2026-12-10), da svaki zadatak popuni mrežu 3 × 3. Dodati izrazi stoje na kraju kolone (u kodu iza komentara `/* + */`):

| Zadatak | Kolona | Dodato |
|---------|--------|--------|
| 22 | str. 35 gore, 1. | 10 − 7, 6 − 3 |
| 23 | str. 35 gore, 2. | 14 − 8, 5 − 2 |
| 24 | str. 35 gore, 3. | 12 − 3, 9 − 4 |
| 25 | str. 35 gore, 4. | 16 − 9, 3 − 2 |
| 26 | str. 35 dole, 1. | 14 − 7 |
| 27 | str. 35 dole, 2. | 11 − 5 |
| 28 | str. 35 dole, 3. | 8 − 3 |
| 29 | str. 35 dole, 4. | 17 − 9 |

- Tablice za jedan broj (zadaci 4–17) ostaju kao u radnom listu. Neke ne mogu imati 9 različitih izraza, npr. tablica za 4 ima samo 4 − 1 … 4 − 4.

## lesson-009 – Jedinice i desetice

Naziv na sajtu je promenjen 2026-12-10 (odluka vlasnika); u radnoj svesci se lekcija zove „Promena 10 jedinica u 1 deseticu".

**Fajl:** `docs/lessons/lesson-009.html` + `lesson-009.js`
**Izvor:** `input/lesson-009/` — 1.jpg = str. 36, 2.jpg = str. 37 (okrenuta).
**Boja:** purple (ista kao lekcija 1) · **9 zadataka** · redosled kao u radnom listu

| Zadaci | Radni list | Komponenta | Sadržaj |
|--------|-----------|------------|---------|
| 1–5 | Aktivnost 27 (str. 36) — iseci trake i zalepi ih da dobiješ tražene vrednosti | `<bead-exchange tens="0">` | 14 (primer: 10 + 4), 19, 12, 17, 15 slobodnih perli |
| 6–9 | Aktivnost 28 (str. 37) — zameni 10 jedinica deseticom, nacrtaj, upiši broj | `<bead-exchange write>` | 4 desetice + 13 jedinica = 53 (primer), 5 + 14 = 64, 1 + 18 = 28, 7 + 15 = 85 |

Sve perle su prebrojane na uvećanim isečcima fotografija. Desetice i slobodne jedinice razlikuju se po kopčama: desetica ima kopče gore i dole, a jedinice sa strane.

### Adaptacije (nastavnik da potvrdi)

- **Seckanje i lepljenje (Akt. 27) i crtanje (Akt. 28):** broj je vodoravan niz perli (kao na str. 36). Ispod je prazno polje u koje dete **prevlači** (ili tapne) desetice i jedinice iz liste. Tap na postavljeni deo ga uklanja. Postavljene desetice su bež, a jedinice žute, kao u primeru 14 = 10 + 4. Tačan odgovor leži perla ispod perle ispod broja.
- Ako dete složi isti broj perli bez zamene (npr. 14 jedinica), dobija poruku „Zameni 10 jedinica jednom deseticom."
- **Primeri** (14 i 53) nisu unapred rešeni, dete ih rešava kao i ostale.
- Oblik zadatka je biran sa vlasnikom (2026-12-09). Ranije verzije (dugmad − / +, pa tap na 10 perli) nisu bile dovoljno jasne.

### Otvorena pitanja

- Da li u Akt. 28 dete treba da crta crtama i tačkama (kao u lekciji 7) umesto perlama?

## lesson-010 – Tabele sabiranja – ponavljanje

**Fajl:** `docs/lessons/lesson-010.html` + `lesson-010.js`
**Izvor:** `input/lesson-010/` — 1.jpg = str. 38, 2.jpg = str. 39, 3.jpg = str. 40.
**Boja:** berry (roze kao zaglavlje radnog lista; ista tema kao lekcija 5) · **15 zadataka** · redosled kao u radnom listu

Naslov u radnom listu je „Tabele sabiranja", kao lekcija 4. Zato je dodato „– ponavljanje", da se lekcije razlikuju na početnoj strani.

| Zadaci | Radni list | Komponenta | Sadržaj |
|--------|-----------|------------|---------|
| 1–9 | Aktivnost 29 (str. 38) — popuni tabelu prstiju | `<add-grid row="1…9">` | po jedan red tabele 9 × 9; primeri 1+1=2, 1+3=4, 1+7=8, 7+5=12 su već upisani |
| 10–15 | Aktivnost 30 (str. 39–40) — izračunaj napamet | `<strip-board-table no-board firsts="…">` | 6 kolona iz radnog lista (3 × 14 i 3 × 13 sabiranja), svaka kolona je jedan zadatak |

Svi zadaci su prepisani i provereni. Zbirovi su od 2 do 18.

### Adaptacije (nastavnik da potvrdi)

- **Tabela 9 × 9 po redovima:** svaki red je poseban zadatak, a gornji redovi ostaju popunjeni. Zbir se upisuje u veliko polje ispod tabele, a ne u malo polje tabele.
- **Napamet:** kolone su bez table sa trakama.

### Otvorena pitanja

- Da li je u redu da dete popunjava tabelu red po red, ili da sam bira polja po celoj tabeli?

## lesson-011 – Sabiranje sa ostatkom

**Fajl:** `docs/lessons/lesson-011.html` + `lesson-011.js`
**Izvor:** `input/lesson-011/` — 1.jpg = str. 41, 2.jpg = str. 42 (okrenuta), 3.jpg = str. 43 (okrenuta).
**Boja:** amber (žuto zaglavlje radnog lista; ista tema kao lekcija 6) · **15 zadataka** (uvod + 14) · redosled kao u radnom listu

| Zadaci | Radni list | Komponenta | Sadržaj |
|--------|-----------|------------|---------|
| 1 | **Uvod** (nije u radnom listu, na zahtev vlasnika) — animacija: 10 jedinica postaje 1 desetica | `<carry-intro>` | 14+48 (primer Akt. 31) |
| 2–7 | Aktivnost 31 (str. 41) — izbroj desetice i jedinice, upiši rezultat, pazi na ostatak | `<tens-units-add mode="count">` | 14+48 (primer), 18+64, 27+17, 58+32, 34+29, 47+28 |
| 8–11 | Aktivnost 32 (str. 42) — upiši broj za svaki crtež, saberi, upiši rezultat | `<tens-units-add mode="write">` | 39+43 (primer), 45+19, 15+38, 47+26 |
| 12–15 | Aktivnost 33 (str. 43) — nacrtaj brojeve, saberi, upiši rezultat | `<tens-units-add mode="draw-addends">` | 45+17 (primer), 36+19, 58+18, 29+16 |

Sve crte i tačke su prebrojane na uvećanim isečcima fotografija. U svakom zadatku jedinice daju 10 ili više (npr. 4 + 8 = 12), pa postoji ostatak. Test to proverava.

### Adaptacije (nastavnik da potvrdi)

- **Uvod (zadatak 1):** dete pritisne „▶ Pokaži" i gleda četiri koraka sa natpisom: jedinice 4 i 8 se spoje (12), 10 jedinica se zaokruži, tih 10 tačaka postane jedna crta iste visine (desetica), a ona pređe kod desetica: 14 + 48 = 62. Može da se ponovi; „Sledeći" se pojavi posle prvog gledanja.
- **Ostatak:** u radnom listu dete zaokruži „1" i doda crtu iznad desetica. Na sajtu dete upisuje cifre zbira. Ako zaboravi ostatak, dobija posebnu poruku. Kad je tačno, iznad desetica se pojavi „+1".
- **Akt. 32:** u radnom listu dete upisuje cifre i ispod crteža i desno. Na sajtu se upisuju jednom, desno od crteža.
- **Crtanje (Akt. 33):** dugmad − / + kao u lekciji 7. Zbir se nacrta sam posle tačnog odgovora.
- **Primeri** (14+48, 39+43, 45+17) nisu unapred rešeni.

### Napomene

- Redosled zadataka na okrenutim stranama 42 i 43 je pročitan kao: primer gore levo, pa gore desno, dole levo, dole desno.

---

## lesson-012 – Brojevi do 99 – markice

**Fajl:** `docs/lessons/lesson-012.html` + `lesson-012.js`
**Izvor:** `input/lesson-012/` — 1.jpg = str. 44, 2.jpg = str. 45, 3.jpg = str. 46 (okrenuta), 4.jpg = str. 47.
**Boja:** teal (tirkizno zaglavlje radnog lista; ista tema kao lekcije 2 i 7) · **13 zadataka** · redosled kao u radnom listu

Markice (Montessori „igra markica"): plava markica „10" je desetica, zelena markica „1" je jedinica.

| Zadaci | Radni list | Komponenta | Sadržaj |
|--------|-----------|------------|---------|
| 1 | Aktivnost 34 (str. 44) — iseci markice i zalepi ih u odgovarajuće polje | `<place-value-table stamps>` | tabela Jedinice / Desetice; dete stavlja markicu „1" i markicu „10" u red „Markice" |
| 2 | Aktivnost 35 (str. 45) — poveži linijom svaku vrednost markica sa odgovarajućim brojem | `<bead-match left="stamps" right="card">` | 37, 79, 42, 96 |
| 3–8 | Aktivnost 36 (str. 46) — u svakom polju zaokruži broj koji odgovara vrednosti markica | `<bead-choice stamps>` | 76 (67, 76, 15) · 67 (58, 48, 67) · 47 (47, 74, 11) · 23 (23, 32, 24) · 24 (6, 24, 42) · 96 (86, 92, 96) |
| 9–13 | Aktivnost 37 (str. 47) — oboj markice odgovarajućom bojom da bi predstavio svaki broj | `<stamp-color>` | 95 (primer), 53, 38, 17, 88 |

Sve markice su prebrojane na fotografijama (desetice i jedinice posebno). Ponuđeni brojevi u Akt. 36 su prepisani tačno kao u radnom listu.

### Adaptacije (nastavnik da potvrdi)

- **Akt. 34:** umesto isecanja i lepljenja dete tapne markicu, pa polje (ili obrnuto; radi i Enter/Space). Markice za isecanje sa str. 61 nisu fotografisane; nacrtane su kao na str. 45–47.
- **Akt. 35:** „poveži linijom" = tap na markice, pa na broj (kao u lekciji 6). Broj je brojna karta (plava cifra desetica, zelena cifra jedinica).
- **Akt. 36:** „zaokruži" = tap na broj.
- **Akt. 37:** „oboj" = tap na markicu. Tap na treću markicu u koloni oboji prve tri (odozgo, kao u primeru 95). Tap na poslednju obojenu je briše. Posle „Proveri" dete dobija poruku. Primer 95 nije unapred rešen.

### Napomene

- Strana 46 je fotografisana okrenuta. Redosled polja je pročitan kao: gornji red sleva nadesno (76, 67, 47), pa donji red (23, 24, 96).
- Na računaru (1024×768 i šire) zadatak „oboj markice" ima dve kolone: markice levo, broj i dugmad desno. Na telefonu 360×740 se malo skroluje (9 redova markica od 48 px); na 390×844 staje ceo.

---

## lesson-013 – Sabiranje bez ostatka – markice

**Fajl:** `docs/lessons/lesson-013.html` + `lesson-013.js`
**Izvor:** `input/lesson-013/` — 1.jpg = str. 48 (okrenuta), 2.jpg = str. 49, 3.jpg = str. 50 (okrenuta).
**Boja:** teal (ista tema kao lekcija 7 „Sabiranje bez ostatka"; svetloplavo zaglavlje radnog lista bi se mešalo sa plavom bojom desetica) · **16 zadataka** · redosled kao u radnom listu

| Zadaci | Radni list | Komponenta | Sadržaj |
|--------|-----------|------------|---------|
| 1–4 | Aktivnost 38 (str. 48) — sabiranje sa markicama | `<stamp-add>` | 21+25 (primer), 62+31, 17+32, 25+33 |
| 5–10 | Aktivnost 39 (str. 49) — oboj brojeve odgovarajućom bojom, saberi, upiši rezultat poštujući kôd boja | `<tens-units-add mode="paint">` | 25+20 (primer), 52+41, 46+30, 23+32, 10+54, 27+2 |
| 11–16 | Aktivnost 40 (str. 50) — postavi data sabiranja kao u primeru, upiši rezultat poštujući kôd boja | `<tens-units-add mode="columns">` | 43+15 (primer), 25+31, 51+30, 47+2, 51+21, 32+4 |

Zbirovi (izračunati, proverava ih komponenta): 46, 93, 49, 58 · 45, 93, 76, 55, 64, 29 · 58, 56, 81, 49, 72, 36. Ni u jednom zadatku jedinice ne daju 10 ili više (test to proverava).

### Adaptacije (nastavnik da potvrdi)

- **Akt. 38:** u radnom listu dete boji markice olovkom. Na sajtu dete boji markice **dodirom**, kao u lekciji 12 (tap oboji markicu i sve iznad nje). Tri broja stoje jedan pored drugog (a + b = zbir), a ne jedan ispod drugog kao u radnom listu, da bi velike markice (najmanje 48 px) stale na ekran. Odluka vlasnika 2026-12-10 (ranije: dugmad − / +).
- **Akt. 39:** „oboj brojeve" = tap na cifru: siva → plava (desetice) → zelena (jedinice) → siva. Zbir se upisuje u plavo i zeleno polje.
- **Akt. 40:** dete prepisuje brojeve iz „25 + 31 = ?" u kolone (plavo polje za desetice, zeleno za jedinice). Kod 47 + 2 i 32 + 4 polje desetica za jednocifren broj sme da ostane prazno.
- **Primeri** (21+25, 25+20, 43+15) nisu unapred rešeni.

### Napomene iz radnog lista

- Instrukcija Akt. 38 u radnom listu glasi „U svakom polju zaokruži broj koji odgovara vrednosti markica." (kao Akt. 36), a cilj je „izvesti sabiranja koristeći markice". Na sajtu je instrukcija napisana prema cilju i primeru: „Oboj markice za oba broja i za zbir, pa upiši zbir." — nastavnik da potvrdi.
- Strane 48 i 50 su fotografisane okrenute; redosled zadataka je pročitan sleva nadesno, odozgo nadole.

### Napomene

- Zadaci sa markicama su visoki (tri broja po 9 markica): na računaru 1024×768 staju, a na telefonu se malo skroluju.

---

## lesson-014 – Oduzimanje bez ostatka

**Fajl:** `docs/lessons/lesson-014.html` + `lesson-014.js`
**Izvor:** `input/lesson-014/` — 1.jpg = str. 51, 2.jpg = str. 52, 3.jpg = str. 53.
**Boja:** plum (kao lekcija 8 „Tabele oduzimanja"; zeleno zaglavlje radnog lista bi se mešalo sa zelenom bojom jedinica i tačnog odgovora) · **12 zadataka** · redosled kao u radnom listu

| Zadaci | Radni list | Komponenta | Sadržaj |
|--------|-----------|------------|---------|
| 1–4 | Aktivnost 41 (str. 51) — zaokruži od gornje vrednosti onu koju treba oduzeti, nacrtaj vrednost koja preostane, upiši rezultat poštujući kôd boja | `<tens-units-add op="minus" mode="circle">` | 25−12 (primer), 54−31, 64−23, 35−14 |
| 5–8 | Aktivnost 42 (str. 52) — nacrtaj vrednost koju treba ukloniti, nacrtaj vrednost koja preostane, upiši rezultat | `<tens-units-add op="minus" mode="draw-circle">` | 79−27 (primer), 88−22, 47−23, 34−3 |
| 9–12 | Aktivnost 43 (str. 53) — nacrtaj vrednost za svaki broj i precrtaj one koje treba ukloniti, nacrtaj vrednost koja preostane, upiši rezultat | `<tens-units-add op="minus" mode="draw-cross">` | 23−12 (primer), 45−4, 28−12, 37−5 |

Razlike (računa ih komponenta): 13, 23, 41, 21 · 52, 66, 24, 31 · 11, 41, 16, 32. Ni u jednom zadatku ne treba pozajmljivati desetice (test to proverava).

### Adaptacije (nastavnik da potvrdi)

- **Zaokruživanje i precrtavanje:** umesto olovke dete **klikne na crtu ili tačku** gornjeg broja; klik na crtu označi nju i sve crte **levo** od nje, a klik na tačku nju i sve tačke ispod nje; klik na poslednju označenu je vraća. Zato se uvek zaokružuju, odnosno precrtavaju, **prve (leve)** crte i **donje** tačke (odluka vlasnika 2026-12-10); u radnom listu se zaokruži grupa bilo gde u broju. Sva tri broja su nacrtana iste veličine i poravnata (crta ispod crte, tačka ispod tačke); vlasnik je izabrao manji raspored u koloni, da zadatak stane na tablet (odluka 2026-12-10, ranije dugmad − / +). Uputstva kažu „klikni" / „klikom".
- **Akt. 42:** u radnom listu je primer 79 − 27 nacrtan sa uokvirenim grupama (5 desetica + 2 desetice, 2 jedinice + 7 jedinica); na sajtu se zaokružuje direktno u crtežu gornjeg broja.
- **Strelice iz primera** (zaokruženo → nacrtano ispod) nisu prenete; kad je zadatak rešen, ostaju zaokružene crte i tačke i nacrtana razlika.
- **Primeri** (25−12, 79−27, 23−12) nisu unapred rešeni.

### Napomene

- U zadatku 34 − 3 umanjilac ima samo jedinice: zaokružuju se samo tačke.
- Na računaru 1024×768 zadaci se malo skroluju (10–50 px, najviše kod Akt. 43 gde gornji broj ima dve grupe dugmadi); na tabletu 768×1024 staju ceo.

---

## lesson-015 – Sabiranje sa ostatkom – markice

Naziv na sajtu je promenjen 2026-12-10 (odluka vlasnika; „– markice" kao lekcija 13, jer se lekcija 11 već zove „Sabiranje sa ostatkom"); u radnoj svesci se lekcija zove „Sabiranje postavljeno sa ostatkom".

**Fajl:** `docs/lessons/lesson-015.html` + `lesson-015.js`
**Izvor:** `input/lesson-015/` — 1.jpg = str. 54 (okrenuta), 2.jpg = str. 55 (okrenuta), 3.jpg = str. 56 (okrenuta).
**Boja:** berry (roze zaglavlje radnog lista; ista tema kao lekcije 5 i 10) · **16 zadataka** (uvod + 15) · redosled kao u radnom listu

Ista tri oblika zadatka kao u lekciji 13, ali sada **sa ostatkom** (jedinice daju 10 ili više).

| Zadaci | Radni list | Komponenta | Sadržaj |
|--------|-----------|------------|---------|
| 1 | **Uvod** (nije u radnom listu, na zahtev vlasnika) — animacija: 10 markica „1" postaje 1 markica „10" | `<carry-intro material="stamps">` | 64+17 (primer Akt. 44) |
| 2–4 | Aktivnost 44 (str. 54) — oboj brojeve i markice potrebne za proračun, upiši rezultat vodeći računa o ostatku | `<stamp-add>` | 64+17 (primer), 58+35, 39+15 |
| 5–10 | Aktivnost 45 (str. 55) — oboj brojeve, saberi, upiši rezultat poštujući kôd boja | `<tens-units-add mode="paint">` | 34+38 (primer), 25+26, 48+27, 13+58, 47+26, 48+5 |
| 11–16 | Aktivnost 46 (str. 56) — postavi sabiranja kao u primeru, upiši rezultat poštujući kôd boja | `<tens-units-add mode="columns">` | 46+45 (primer), 48+7, 24+29, 58+36, 26+17, 36+5 |

Zbirovi (računa ih komponenta): 81, 93, 54 · 72, 51, 75, 71, 73, 53 · 91, 55, 53, 94, 43, 41. U svakom zadatku jedinice daju 10 ili više (test to proverava).

### Adaptacije (nastavnik da potvrdi)

- **Akt. 44:** u radnom listu dete boji i cifre i markice. Na sajtu su cifre sabiraka već obojene, a dete boji markice dodirom (kao Akt. 38 u lekciji 13) i upisuje zbir; bojenje cifara se vežba u Akt. 45. Zamena 10 jedinica deseticom (uokvirene jedinice i strelica „+10" u primeru) nije nacrtana: dete boji zbir odmah sa jednom deseticom više; ako zaboravi, dobija poruku „Ne zaboravi ostatak…".
- **Uvod (zadatak 1):** kao u lekciji 11, ali sa markicama: 10 zelenih markica „1" se zaokruži i postane jedna plava markica „10", koja pređe u kolonu desetica: 64 + 17 = 81.
- **Ostatak** se, kao u lekciji 11, posle tačnog odgovora prikaže kao „+1" iznad desetica zbira (u radnom listu je zaokruženo „+1" iznad prvog broja).
- **Primeri** (64+17, 34+38, 46+45) nisu unapred rešeni.

### Napomene

- Sve tri strane su fotografisane okrenute; redosled je pročitan po redovima strane, sleva nadesno.
- Zadaci sa markicama se na telefonu malo skroluju (kao u lekciji 13).

# Katalog lekcija

| ID          | Naslov         | Tema          | Izvor folder       | Broj aktivnosti |
|-------------|----------------|---------------|--------------------|-----------------|
| lesson-001  | Brojevi do 10  | Brojanje 1–10 | input/lesson-001/  | 2               |
| lesson-002  | Brojevi do 19  | Brojanje 11–19 | input/lesson-002/ | 3               |
| lesson-003  | Značenje sabiranja | Sabiranje do 10 | input/lesson-003/ | 3 (+ 2 varijacije) |
| lesson-004  | Tabele sabiranja | Sabiranje do 18, tabla sa trakama | input/lesson-004/ | 4 |
| lesson-005  | Značenje oduzimanja | Oduzimanje do 9 | input/lesson-005/ | 3 |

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

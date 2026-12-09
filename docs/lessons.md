# Katalog lekcija

| ID          | Naslov         | Tema          | Izvor folder       | Broj aktivnosti |
|-------------|----------------|---------------|--------------------|-----------------|
| lesson-001  | Brojevi do 10  | Brojanje 1–10 | input/lesson-001/  | 2               |
| lesson-002  | Brojevi do 19  | Brojanje 11–19 | input/lesson-002/ | 3               |

---

## lesson-001 – Brojevi do 10

**Fajl:** `site/lessons/lesson-001.html`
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

- Boje perli su privremene — potrebna potvrda nastavnika (vidi `docs/pedagogy.md`).

---

## lesson-002 – Brojevi do 19

**Fajl:** `site/lessons/lesson-002.html`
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

# Montessori pedagoške konvencije

## Boje perli 1–10

Standard Montessori boja za niz perli, korišćen u ovom radnom listu (potvrđeno iz fotografija lesson-001):

| Broj | Naziv boje    | CSS token          | Hex       | Status    |
|------|---------------|--------------------|-----------|-----------|
| 1    | Crvena        | `--bead-color-1`   | `#e63946` | privremeno |
| 2    | Zelena        | `--bead-color-2`   | `#2dc653` | privremeno |
| 3    | Roze / Pink   | `--bead-color-3`   | `#f48fb1` | privremeno |
| 4    | Žuta          | `--bead-color-4`   | `#ffd60a` | privremeno |
| 5    | Svetloplava   | `--bead-color-5`   | `#38b6ff` | privremeno |
| 6    | Ljubičasta    | `--bead-color-6`   | `#9b5de5` | privremeno |
| 7    | Bela / Krem   | `--bead-color-7`   | `#ede7d9` | privremeno |
| 8    | Braon         | `--bead-color-8`   | `#c17434` | privremeno |
| 9    | Tamno plava   | `--bead-color-9`   | `#1a56db` | privremeno |
| 10   | Zlatna        | `--bead-color-10`  | `#f4a100` | privremeno |

**Boja 7 (bela/krem)** dobija vidljiv border na svetloj pozadini — implementirano u svim komponentama.

> **Sve boje su privremene.** Hex vrednosti su procenjene iz fotografija radnog lista. Nastavnik treba da potvrdi tačne boje pre finalne objave.

## Adaptacije aktivnosti

**Aktivnost 1 (lepljenje u radnom listu):** Deca seku niz perli i lepe tačan broj pored brojeva 1–10. Online ekvivalent: `<bead-builder>` komponenta gde dete klikće + da dodaje perle jednu po jednu. Privremena adaptacija — nastavnik da potvrdi.

## Redosled perli u Aktivnosti 2 (str. 9 radnog lista)

Odozgo nadole: **3, 5, 1, 7, 2, 8, 4, 10, 6, 9** (svi brojevi 1–10, permutovani).

## Tabla sa trakama za sabiranje (lesson-004)

| Konvencija | Vrednost | Status | Izvor |
|------------|----------|--------|-------|
| Plava traka = prvi sabirak | `--strip-blue` `#5B9BE0` (ivica `#3A78C0`) | **potvrđeno** (značenje) / privremeno (nijansa) | radni list str. 16, primer 6 + 5: plava 6, crvena 5 |
| Crvena traka = drugi sabirak, nadovezuje se na plavu | `--strip-red` `#EE6F5E` (ivica `#C9503F`) | **potvrđeno** (značenje) / privremeno (nijansa) | radni list str. 16 |
| Tabla ima polja 1–18, debela linija posle 10 | — | **potvrđeno** | radni list str. 16–19 |
| Broj trake upisan na kraju trake (tamnoplavo) | `--strip-label` `#1A2D50` | **potvrđeno** | radni list str. 16 |
| Linija posle 10 je tamna (u radnom listu crvena) | `--color-text` | privremeno | promenjeno da se ne meša sa crvenom trakom drugog sabirka |

Nijanse su meke, bliske svetloplavoj i lososovoj iz radnog lista; broj na traci je tamnoplav (kontrast 4.7:1 na plavoj, 4.6:1 na crvenoj), a tamnija ivica odvaja traku od bele table. Ove boje su matematičke — ne koriste se za dugmad ni poruke.

## Oduzimanje precrtavanjem perli (lesson-005)

| Konvencija | Status | Izvor |
|------------|--------|-------|
| Umanjenik = niz perli; precrtava se onoliko perli koliko pokazuje umanjilac | **potvrđeno** | radni list str. 20–21 (primeri 9−7 i 4−1) |
| Perle se precrtavaju **sleva**; preostale perle (desno) su uokvirene isprekidanom linijom | **potvrđeno** | radni list str. 20, primer |
| Rezultat se prikazuje kao traka u Montessori boji tog broja (npr. 2 = zelena) | **potvrđeno** | radni list str. 20–21 |
| Akt. 13 crta neobojene perle (samo obris); token `--bead-plain` / `--bead-plain-border` | **potvrđeno** (izgled) / privremeno (nijansa obrisa) | radni list str. 20 |
| Kosa crta preko perle je tamna (u radnom listu crvena) | privremeno | da se ne meša sa crvenom perlom 1 |

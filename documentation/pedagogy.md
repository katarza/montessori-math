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

## Desetice i jedinice (lesson-006)

| Konvencija | Vrednost | Status | Izvor |
|------------|----------|--------|-------|
| Desetica u grafičkom prikazu = uspravna plava crta | `--pv-ten` `#2A72B5` | **potvrđeno** (značenje) / privremeno (nijansa) | radni list str. 23–27 |
| Jedinica u grafičkom prikazu = zelena tačka | `--pv-unit` `#3B8526` | **potvrđeno** (značenje) / privremeno (nijansa) | radni list str. 23–27 |
| Na brojnoj karti cifra desetica je plava, cifra jedinica zelena | iste boje | **potvrđeno** | radni list str. 25–26 |
| Crta je visoka kao stubac od 10 tačaka; tačke stoje desno od crta | — | privremeno | radni list (crte su duže od stubca od 9 tačaka); izabrano da se vidi „desetica = 10 jedinica" |
| Perle jedinice i desetice su zlatne (Montessori zlatni materijal) | `--bead-color-10` | privremeno | str. 61 (perle za isecanje) nije fotografisana |

Plava i zelena su tamnije od radnog lista da bi cifre imale kontrast ≥ 4.5:1 na beloj pozadini. Zelena jedinica je žutozelena i razlikuje se od tirkiznozelene boje za tačan odgovor. Ove boje su matematičke i ne koriste se za dugmad.

## Tabla sa trakama za oduzimanje (lesson-008)

| Konvencija | Vrednost | Status | Izvor |
|------------|----------|--------|-------|
| Na tabli se vide samo brojevi **do umanjenika** | — | **potvrđeno** | radni list str. 31 (brojevi su ispisani samo do 17, 15 i 11) |
| Tabla ima tačno onoliko polja koliki je umanjenik (polja iste veličine, tabla kraća) | — | privremeno (adaptacija) | odluka vlasnika 2026-12-09: umesto sive trake preko brojeva posle umanjenika |
| Plava traka = umanjilac, leži **na kraju** table (završava se na umanjeniku) | `--strip-blue` | **potvrđeno** | str. 31: plava traka na poljima 14–17 |
| Rezultat = poslednji broj levo od plave trake | — | **potvrđeno** | str. 31 (17 − 4 = 13) |
| Siva traka iz radnog lista (pokriva brojeve posle umanjenika) | — | izostavljeno | odluka vlasnika: kraća tabla pokazuje isto, jednostavnije |

## Zlatni materijal i zamena (lesson-009)

| Konvencija | Vrednost | Status | Izvor |
|------------|----------|--------|-------|
| 10 jedinica = 1 desetica (zamena) | — | **potvrđeno** | radni list str. 36–37 („Promena 10 jedinica u 1 deseticu") |
| Broj je prikazan kao vodoravan niz perli | — | **potvrđeno** | radni list str. 36 |
| Perle su bež; posle zamene desetica je bež, a preostale jedinice žute | `--exchange-bead`, `--exchange-rest` | **potvrđeno** (značenje) / privremeno (nijanse) | radni list str. 36, primer 14 = 10 + 4 |
| Desetica je spojena (kopče na krajevima), slobodne jedinice imaju kopče sa strane | okvir `--gb-wire` oko desetice | privremeno (izgled) | radni list str. 37; na sajtu jasnija razlika: okvir oko desetice |
| U lekciji 6 jedinica i desetica su zlatne | `--bead-color-10` | privremeno | str. 61 nije fotografisana |

## Markice (lesson-012)

| Konvencija | Vrednost | Status | Izvor |
|------------|----------|--------|-------|
| Markica „10" = desetica, plava | `--pv-ten` | **potvrđeno** (značenje) / privremeno (nijansa) | radni list str. 44–47 |
| Markica „1" = jedinica, zelena | `--pv-unit` | **potvrđeno** (značenje) / privremeno (nijansa) | radni list str. 44–47 |
| Broj u markicama: stubac „10" levo, stubac „1" desno, oba počinju gore | — | **potvrđeno** | radni list str. 45–47 |
| Bojenje markica ide odozgo nadole | — | **potvrđeno** | primer 95 na str. 47 |
| Izgled markica za isecanje (str. 61) | nacrtane kao na str. 45–47 | privremeno | str. 61 nije fotografisana |

Plava i zelena su iste boje kao crte, tačke i cifre iz lekcije 6, pa dete u celoj knjizi vidi isto: plavo = desetice, zeleno = jedinice.

## Sabiranje sa markicama i kôd boja (lesson-013)

| Konvencija | Vrednost | Status | Izvor |
|------------|----------|--------|-------|
| Svaki broj u sabiranju ima stubac od 9 markica „10" i stubac od 9 markica „1"; boji se onoliko koliko broj ima desetica i jedinica | — | **potvrđeno** | radni list str. 48, primer 21 + 25 = 46 |
| Kôd boja: cifra desetica plava, cifra jedinica zelena (i u zbiru) | `--pv-ten`, `--pv-unit` | **potvrđeno** | radni list str. 49–50 („poštujući kôd boja") |
| Jednocifren broj stoji u koloni jedinica (47 + 2) | — | **potvrđeno** | radni list str. 49 (27 + 2) |
| Neobojena cifra: siva sa isprekidanim okvirom | `--color-text-muted`, `--color-border` | privremeno | u radnom listu cifre su samo obrisi |

## Oduzimanje desetica i jedinica (lesson-014)

| Konvencija | Vrednost | Status | Izvor |
|------------|----------|--------|-------|
| Oduzimanje u kolonama: umanjenik gore, umanjilac ispod, razlika ispod crte; desetice plave crte, jedinice zelene tačke, cifre u kôdu boja | `--pv-ten`, `--pv-unit` | **potvrđeno** | radni list str. 51–53 |
| Ono što se oduzima se u gornjem broju **zaokruži** (Akt. 41–42) ili **precrta** (Akt. 43) | krug / kosa crta u boji `--color-text` | **potvrđeno** (značenje) / privremeno (izgled) | radni list str. 51–53 |
| Zaokružuju se poslednje crte i donje tačke | — | privremeno | radni list ne propisuje mesto; izabrano da bude uvek isto |
| Razlika se crta posebno, ispod crte | — | **potvrđeno** | primeri na str. 51–53 |

## Sabiranje sa ostatkom i markice (lesson-015)

| Konvencija | Vrednost | Status | Izvor |
|------------|----------|--------|-------|
| 10 obojenih markica „1" se menja za 1 markicu „10" („+10" u primeru); zbir ima jednu deseticu više | — | **potvrđeno** | radni list str. 54, primer 64 + 17 = 81 |
| Ostatak se zapisuje kao zaokruženo „+1" iznad desetica | na sajtu „+1" iznad desetica zbira | **potvrđeno** (značenje) / privremeno (mesto) | radni list str. 55–56 (iznad prvog broja) |

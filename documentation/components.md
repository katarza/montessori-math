# Katalog komponenti

Sve Web Components su u `docs/components/`. Svaka koristi Shadow DOM za izolaciju stilova i čita boje iz `tokens.css` preko CSS custom properties. Zajednički CSS (dugmad, polje za broj, poruke, boje perli) je u `docs/scripts/component-styles.js`.

## Zajedničko za sve komponente: `base-elements.js`

| Klasa | Ko je koristi | Šta radi |
|-------|---------------|----------|
| `ScriptAwareElement` | `bead-bar` i sve aktivnosti | Pravi Shadow DOM jednom, poziva `_init()` jednom, ponovo crta (`_render()`) kad dete promeni pismo, čisti listener u `disconnectedCallback`. Pomoćne: `_intAttr(ime, min, max, podrazumevano)` čita broj iz atributa; `_intListAttr(ime, min, max)` čita listu brojeva ("5,15,16" ili "[1,9,15]") i nikad ne baca grešku. |
| `ActivityElement` | sve aktivnosti | Dodaje `_solved`, `_locked`, `_msgType`. `_setFeedback(tip, ključ, ...argumenti)` čuva **i18n ključ** poruke (ne gotov tekst), pa se poruka prevede kad se promeni pismo. `_markSolved()` zaključava kontrole i šalje `solved` tačno jednom. `_feedbackRegion()` daje isti red za poruku svim aktivnostima, a `_updateFeedback()` menja samo poruku (upisani brojevi ostaju). |

Svaka aktivnost:
- u lekciji i u style guide-u stoji u istoj beloj kartici (`.task-card`),
- šalje `CustomEvent("solved", { bubbles: true })` tačno jednom,
- ima poruku u regionu `role="status"` / `aria-live="polite"` (zeleno ✓ za uspeh, toplo narandžasto sa blagim njihanjem za "pokušaj ponovo"),
- poštuje `prefers-reduced-motion`.

---

## `<bead-bar>`

**Fajl:** `docs/components/bead-bar.js`
**Lekcije:** lesson-001, lesson-002, lesson-003 (unutar drugih komponenti)

Prikazuje Montessori niz perli. Za 1–10: N kružića u standardnoj boji. Za 11–19: gornji red od 10 zlatnih kružića + donji red od (N−10) kružića u boji za taj broj jedinica.

### Atributi

| Atribut | Tip    | Obavezan | Primer | Opis |
|---------|--------|----------|--------|------|
| `count` | number | da       | `15`   | Broj perli (0–19). Boja i raspored se određuju automatski. |
| `plain` | boolean | ne       | `plain` | Neobojene perle (samo obris), za stranice radnog lista koje tako crtaju (lesson-005, Akt. 13). |

CSS promenljive koje roditelj može da postavi: `--bead-size` (prečnik perle), `--bead-bar-padding` (razmak oko reda), `--bead-bar-gap` (razmak između perli).

### Primeri

```html
<bead-bar count="5"></bead-bar>   <!-- 5 svetloplavih perli -->
<bead-bar count="15"></bead-bar>  <!-- 10 zlatnih + 5 svetloplavih -->
```

### Pristupačnost

- Koreni `<div>` ima `role="img"` i `aria-label` s brojem perli i srpskim padežom (1 perla / 2–4 perle / 5+ perli).
- Svaki `<span>` je vizuelna dekoracija bez semantike.

### Poznata ograničenja

- Niz se prelama u novi red ako nema mesta. Roditelj zato može da smanji perle (`--bead-size`) i razmak oko niza (`--bead-bar-padding`) — tako to rade `bead-match` i `bead-add-equation` na telefonu.

---

## `<bead-builder>`

**Fajl:** `docs/components/bead-builder.js`
**Lekcije:** lesson-001

**Aktivnost:** Dete vidi ciljni broj i klika + da dodaje perle jednu po jednu dok niz ne odgovara broju. Online adaptacija fizičke aktivnosti lepljenja perli iz radnog lista.

### Atributi

| Atribut  | Tip    | Obavezan | Primer | Opis |
|----------|--------|----------|--------|------|
| `target` | number | da       | `4`    | Ciljni broj perli za izgradnju (1–10). |

### Ponašanje

- Prikazuje ciljni broj velikim slovima (sa bojom primarnog UI-ja, ne perli).
- Prazna tačkasta traka raste dok dete dodaje perle.
- Dugme `+`: dodaje jednu perlu (bez gornje granice pre Proveri).
- Dugme `−`: uklanja jednu perlu. Onemogućeno kad je count === 0.
- Kad count === target: traka zeleni, `aria-live` region najavljuje uspeh.
- Dugme "Pokušaj ponovo" resetuje count na 0 (vidljivo dok zadatak nije rešen).
- Boja perli: Montessori standard za taj ciljni broj.
- Animacija perle (bounce, 350–600 ms). Preskočena pri `prefers-reduced-motion`.

### Primer

```html
<bead-builder target="4"></bead-builder>
```

### Pristupačnost

- Ciljni broj je `aria-hidden` (dekorativan — `aria-label` trake ga prenosi).
- Traka ima `role="img"` sa live labelom koji broji perle.
- Sva dugmad imaju eksplicitan `aria-label`.
- Feedback region: `aria-live="polite"`.

---

## `<bead-count-input>`

**Fajl:** `docs/components/bead-count-input.js`
**Lekcije:** lesson-001, lesson-002, lesson-006 (`graphic`)

**Aktivnost:** Dete vidi niz perli (ili desetice i jedinice) i upisuje odgovarajući broj u polje za unos.

### Atributi

| Atribut | Tip    | Obavezan | Primer | Opis |
|---------|--------|----------|--------|------|
| `count` | number | da       | `15`   | Broj koji se prikazuje (1–19 perli, 1–99 sa `graphic`); ujedno i tačan odgovor. |
| `graphic` | boolean | ne | `graphic` | Umesto niza perli crta desetice (plave crte) i jedinice (zelene tačke), kao radni list „Brojevi do 99". Poruka: „Tačno! 6 desetica i 7 jedinica je 67." |
| `no-reset` | boolean | ne | `no-reset` | Sakriva dugme "Pokušaj ponovo". |

### Ponašanje

- Prikazuje `<bead-bar>` i veliko polje za unos broja.
- Dugme "Proveri" (ili Enter) proverava odgovor.
- Tačno: polje i dugme onemogućeni, zelena poruka sa animacijom.
- Netačno: toplo narandžasta poruka "Pokušaj ponovo" (bez crvene ni zvuka), polje se fokusira.
- Dugme "Pokušaj ponovo" vraća u početno stanje.

### Primer

```html
<bead-count-input count="5"></bead-count-input>
```

### Pristupačnost

- Polje za unos ima `aria-label` i pridruženi `<label>` sa `.sr-only` tekstom.
- Feedback region: `role="status"` + `aria-live="polite"`.
- Enter podnosi odgovor.
- Focus vraća na polje posle netačnog odgovora.

---

## `<bead-choice>`

**Fajl:** `docs/components/bead-choice.js`
**Lekcije:** lesson-002, lesson-012 (sa markicama)

**Aktivnost:** Dete vidi niz perli (može biti teen broj 11–19) ili markice (do 99) i bira tačan broj kliktanjem jednog od tri ponuđena dugmeta.

### Atributi

| Atribut   | Tip    | Obavezan | Primer       | Opis |
|-----------|--------|----------|--------------|------|
| `count`   | number | da       | `15`         | Broj koji traka perli prikazuje (1–19, sa `stamps` 1–99); ujedno i tačan odgovor. |
| `stamps`  | boolean | ne      | `stamps`     | Umesto perli prikazuje markice: plave „10" i zelene „1" (lekcija 12). Slika ima naziv „7 desetica i 6 jedinica". |
| `options` | string | da       | `"5,15,16"`  | Tri broja razdvojena zarezom koji se prikazuju kao dugmad za izbor. |
| `no-reset` | boolean | ne | `no-reset` | Sakriva dugme "Pokušaj ponovo" (lesson-002 ga koristi). |

### Ponašanje

- Prikazuje `<bead-bar>` s odgovarajućim vizuelnim prikazom (1 ili 2 reda perli).
- Tri dugmeta sa opcijama. Redosled se zadaje atributom (lekcija treba da promeša opcije pri kreiranju zadataka).
- Tačan izbor: dugme zeleni, prikazuje se „Tačno! N perli.", sva dugmad se zaključaju, šalje `CustomEvent('solved')`.
- Netačan izbor: narandžasta poruka „Pokušaj ponovo.", dugmad ostaju klikabilna.
- Dugme `↺ Pokušaj ponovo` (ako nije `no-reset`) briše poruku dok zadatak nije rešen.

### Primer

```html
<bead-choice count="15" options="5,15,16"></bead-choice>
```

### Tastatura

- Sva dugmad dostupna tastaturom (Tab/Enter/Space).
- Fokus se ne pomera automatski — dete navigira samo.

### Pristupačnost

- Opcije su grupisane u `role="group"` s `aria-label` koji se prevodi prema script toglu.
- Feedback region: `role="status"` + `aria-live="polite"`.
- Tačan odgovor dobija zelenu boju i ikonicu ✓.

---

## `<bead-match>`

**Fajl:** `docs/components/bead-match.js`
**Lekcije:** lesson-002, lesson-006, lesson-012

**Aktivnost:** „Poveži linijom": levo i desno su iste vrednosti, prikazane na dva načina (oba stupca su promešana). Dete tapne stavku levo pa desno (ili obrnuto) da ih spoji. Podrazumevano: levo nizovi perli, desno brojevi.

### Atributi

| Atribut | Tip | Obavezan | Primer | Opis |
|---------|-----|----------|--------|------|
| `pairs` | lista brojeva | da | `'[1,9,15]'` | Vrednosti koje treba upariti (0–19 sa perlama, inače 0–99). |
| `left` | tekst | ne | `words` | Kako levi stubac prikazuje vrednost (podrazumevano `beads`). |
| `right` | tekst | ne | `graphic` | Kako desni stubac prikazuje vrednost (podrazumevano `number`). |
| `units-first` | lista brojeva | ne | `'19'` | Za ove vrednosti reči prvo navode jedinice: „9 jedinica i 1 desetica" (kao radni list str. 25). |

Načini prikaza (`left` / `right`):

| Vrednost | Prikaz |
|---|---|
| `beads` | Montessori niz perli (`<bead-bar>`, do 19) |
| `number` | broj |
| `card` | brojna karta: cifra desetica plava, cifra jedinica zelena |
| `words` | „4 desetice i 8 jedinica" (oba pisma, pravilna množina) |
| `graphic` | desetice kao plave crte, jedinice kao zelene tačke |
| `stamps` | markice: stubac plavih „10" pored stupca zelenih „1" (lekcija 12) |

Nepoznata vrednost atributa daje podrazumevani prikaz (ne ruši stranu).

### Ponašanje

- Prvi tap označava stavku; drugi tap na istu stavku poništava izbor.
- Tačan par: obe stavke postaju zelene i zaključane.
- Pogrešan par: broj se kratko (500 ms) zatrese u narandžastoj boji; ništa se ne kažnjava.
- Kad su svi parovi spojeni, šalje `solved`.

### Tastatura i pristupačnost

- Svaka stavka je pravo `<button>` dugme: Tab do nje, Enter ili Space za izbor.
- `aria-pressed` pokazuje izabranu stavku; spojene stavke dobijaju ", upareno" u nazivu i postaju onemogućene.

---

## `<bead-add-input>`

**Fajl:** `docs/components/bead-add-input.js`
**Lekcije:** lesson-003

**Aktivnost:** `[niz a] + [niz b] = [ polje ]` — dete upisuje zbir.

### Atributi

| Atribut | Tip | Obavezan | Primer | Opis |
|---------|-----|----------|--------|------|
| `a` | number | da | `3` | Prvi sabirak (1–9). |
| `b` | number | da | `5` | Drugi sabirak (1–9). |

### Ponašanje i pristupačnost

- "Proveri" ili Enter proverava (`<form>` + `submit`). Zbir se računa funkcijom `add()` iz `math.js`.
- Tačno: „Tačno! 3 + 5 = 8.", polje se zaključa. Netačno: „Pokušaj ponovo.", fokus se vraća u polje.
- Polje ima skriven `<label>` „Koliko je 3 plus 5?".

### Poznata ograničenja

- Nema dugme "Pokušaj ponovo" (CLAUDE.md ga traži za svaku aktivnost) — vlasnik treba da odluči da li ga dodati.

---

## `<bead-add-build>`

**Fajl:** `docs/components/bead-add-build.js`
**Lekcije:** lesson-003

**Aktivnost:** `[niz a] + [niz b] =`, ispod je prazno polje i paleta traka 1–10. Dete prevuče (ili samo tapne) traku čiji broj perli je jednak zbiru.

### Atributi

| Atribut | Tip | Obavezan | Primer | Opis |
|---------|-----|----------|--------|------|
| `a` | number | da | `3` | Prvi sabirak (1–9). |
| `b` | number | da | `5` | Drugi sabirak (1–9). |

### Ponašanje

- Prevlačenje radi mišem, prstom i olovkom (pointer events). Pomeraj manji od 8 px računa se kao tap.
- Tap ili Enter/Space na traci je alternativa prevlačenju (zahtev pristupačnosti).
- Pogrešna traka: polje i traka postaju narandžasti, poruka „Pokušaj ponovo.". Tačna: zeleno, sve se zaključa.

### Pristupačnost

- Trake su prava `<button>` dugmad sa nazivom „5 perli" i `aria-pressed`.

---

## `<bead-add-equation>`

**Fajl:** `docs/components/bead-add-equation.js`
**Lekcije:** lesson-003 (sabiranje), lesson-005 (oduzimanje, `op="minus"`)

**Aktivnost:** Ispod svakog niza dete upisuje broj perli, a na kraju rezultat: `[a] + [b] = [zbir]` ili, sa `op="minus"`, `[a] − [b] = [razlika]`.

### Atributi

| Atribut | Tip | Obavezan | Primer | Opis |
|---------|-----|----------|--------|------|
| `a` | number | da | `4` | Prvi sabirak (1–9). |
| `b` | number | da | `3` | Drugi sabirak (1–9). |

### Ponašanje i pristupačnost

- Enter ili "Proveri" proverava sva tri polja odjednom.
- Prazno polje: „Upiši broj.". Pogrešno: „Pokušaj ponovo." i fokus ide na **prvo pogrešno** polje; upisani brojevi ostaju.
- Upisani brojevi ostaju i kad dete promeni pismo.
- Svako polje ima skriven `<label>`.
- **Šira kartica** (`static wide = true`, do 960px): perle rastu sa širinom ekrana, pa na većim ekranima niz od 9 perli u kartici od 560px nije stajao u jedan red. Jednačina je i dalje u jednom stupcu, na sredini kartice.

### Poznata ograničenja

- Nema dugme "Pokušaj ponovo" (kao i `bead-add-input`).
- Na telefonu su perle male da bi niz od 9 perli stao u jedan red (test proverava 360, 390, 1024 i 1440 px).

---

## `<strip-board>`

**Fajl:** `docs/components/strip-board.js`
**Lekcije:** lesson-004, lesson-008 (unutar `strip-board-build` i `strip-board-table`)

Montessori **tabla sa trakama** (prikaz, ne aktivnost): red polja 1–18 sa debelom linijom posle 10. Plava traka (prvi sabirak) počinje od polja 1, crvena traka (drugi sabirak) se nadovezuje na nju. Polje gde se crvena traka završava je zbir.

### Atributi

| Atribut | Tip | Podrazumevano | Primer | Opis |
|---------|-----|---------------|--------|------|
| `blue` | number | `0` | `6` | Dužina plave trake (0–9). |
| `red` | number | `0` | `5` | Dužina crvene trake (0–9). |
| `highlight` | boolean | — | `highlight` | Polje rezultata postaje zeleno i „iskoči". |
| `op` | tekst | — | `minus` | Oduzimanje (lekcija 8): tabla ima tačno onoliko polja koliki je umanjenik (polja ostaju iste veličine, tabla je kraća), plava traka (umanjilac) leži na kraju table, a rezultat je poslednji slobodan broj. Crvena traka se ne koristi. |
| `total` | number | `18` | `17` | Samo uz `op="minus"`: umanjenik = broj polja na tabli. |

```html
<strip-board blue="6" red="5" highlight></strip-board>
```

### Animacija (pokazuje operaciju sabiranja)

- Kad se tabla pojavi: plava traka raste od polja 1, **zatim** crvena traka raste odmah iza nje (600 ms + 600 ms).
- Kad se dužina promeni (npr. dugme +), traka se glatko produži/skrati, a crvena se pomera zajedno sa krajem plave.
- Dugme **„▶ Pokaži ponovo"** i metoda `replay()` ponavljaju spajanje.
- `prefers-reduced-motion`: bez pokreta, odmah krajnje stanje.

### Pristupačnost

- Tabla je `role="img"` sa opisom „Tabela sa trakama: plava traka 6, crvena traka 5." (prevodi se).
- Boja nije jedini nosilac značenja: na kraju svake trake piše njena dužina.

### Za programere

- `mountStripBoard(slot, previous)` — roditeljska komponenta posle ponovnog crtanja vraća **istu** tablu, da se animacija ne bi ponavljala pri svakom kliku.

---

## `<strip-board-build>`

**Fajl:** `docs/components/strip-board-build.js`
**Lekcije:** lesson-004 (Aktivnost 9), lesson-008 (Aktivnost 24, `op="minus"`)

**Aktivnost:** Iznad table piše `a + b = [ ]`. Dete dugmadima − / + pravi plavu traku dužine `a` i crvenu traku dužine `b` (svaki korak se animira na tabli), pa upisuje rezultat.

### Atributi

| Atribut | Tip | Primer | Opis |
|---------|-----|--------|------|
| `a` | number | `3` | Prvi sabirak = plava traka (1–9). |
| `b` | number | `9` | Drugi sabirak = crvena traka (1–9). |
| `preset` | boolean | `preset` | Trake su već postavljene (primer iz radnog lista). |
| `op` | tekst | `minus` | Oduzimanje: `a` = umanjenik (1–18), `b` = umanjilac (1–9). Tabla pokazuje brojeve 1 … `a`. Dete „oboji" plavu traku dužine `b` (− / +, raste ulevo od kraja table) i upiše rezultat. Poruke: „Plava traka treba da bude duga 9.", „Tačno! 15 − 9 = 6." |

### Ponašanje

- „Proveri" (ili Enter) proverava redom: plavu traku → crvenu traku → rezultat. Poruke su ljubazne i konkretne: „Plava traka treba da bude duga 3.", „Crvena traka treba da bude duga 9.", „Upiši broj.", „Pokušaj ponovo."
- Tačno: „Tačno! 3 + 9 = 12.", zbirno polje na tabli zasvetli, sve se zaključa.
- „↺ Pokušaj ponovo" vraća trake na početak (ili na primer kod `preset`).
- Upisani rezultat ostaje kad se pomeraju trake ili menja pismo.

### Tastatura i pristupačnost

- Između − i + stoji samo komadić trake u boji (bez teksta). Za čitač ekrana grupa ima naziv „Plava traka" / „Crvena traka", a dugmad „Produži plavu traku", „Skrati crvenu traku"…; onemogućena su na 0 i 9.
- Boja nije jedini nosilac značenja: na tabli svaka traka ima ispisanu dužinu.
- Polje za rezultat ima skriven `<label>` „Koliko je 3 plus 9?".

---

## `<strip-board-table>`

**Fajl:** `docs/components/strip-board-table.js`
**Lekcije:** lesson-004 (Aktivnosti 10–12), lesson-008 (Aktivnosti 25–26, `op="minus"`), lesson-010 (Aktivnost 30, `no-board`)

**Aktivnost:** Jedna tabela sabiranja iz radnog lista (jedna kolona = 9 sabiranja sa istim prvim sabirkom). Iznad je tabla sa trakama.

### Atributi

| Atribut | Tip | Primer | Opis |
|---------|-----|--------|------|
| `a` | number | `1` | Prvi sabirak cele tabele (1–9). |
| `order` | string | `"6,9,4,8,5,2,7,3,1"` | Drugi brojevi redom kao u radnom listu. |
| `firsts` | string | `"9,6,16"` | Umesto `a`: prvi broj za svaki red posebno (mešane kolone iz radnog lista, npr. 9−4, 6−6, 16−8). |
| `no-board` | boolean | `no-board` | Bez table sa trakama: „izračunaj napamet" (lekcija 10). Poruka na kraju je „Bravo! Svi rezultati su tačni." |
| `op` | tekst | `minus` | Tablica oduzimanja: `a` = umanjenik (1–18). Tabla ima onoliko polja koliki je umanjenik reda u kom je kursor, sa plavom trakom na kraju. Kad je sve tačno: „Bravo! Svi rezultati su tačni." |

### Ponašanje

- Kad dete uđe u neki red (tap ili Tab), trake tog sabiranja uklize na tablu — dete pročita zbir na kraju crvene trake.
- „Proveri" (ili Enter u bilo kom redu) proverava sve popunjene redove: tačni postaju zeleni i zaključavaju se; pogrešni postaju narandžasti i **zadržavaju upisani broj**; fokus ide na prvi pogrešan (ili prazan) red.
- Poruke: „Neki rezultati nisu tačni. Pokušaj ponovo." / „Tačno! Upiši i ostale rezultate." / na kraju „Bravo! Tabela sabiranja sa 1 je gotova."
- „↺ Pokušaj ponovo" briše samo pogrešne odgovore; tačni ostaju.
- Raspored: 2 kolone na telefonu, 3 na tabletu (kao kolone u radnom listu).

### Poznata ograničenja

- Na telefonu je tabela viša od ekrana; stranica lekcije se tada skroluje (`main` ima `overflow-y: auto`).
- Tačan red se više ne može fokusirati, pa njegove trake nije moguće ponovo prikazati na tabli.

---

## `<bead-sub-cross>`

**Fajl:** `docs/components/bead-sub-cross.js`
**Lekcije:** lesson-005 (Aktivnosti 13–14)

**Raspored:** kao pismeno oduzimanje — umanjilac stoji ispod umanjenika, **perla ispod perle** (ista veličina i razmak), „=" desno. Dete vidi koje gornje perle precrtava: one iznad donjih. Test proverava poravnanje na 360, 390 i 768 px.

**Aktivnost:** oduzimanje precrtavanjem. Dete precrtava perle prvog niza (dugme +, jedna po jedna, sleva) dok ne precrta onoliko koliko pokazuje drugi niz, pa iz palete bira traku sa perlama koje su ostale.

### Atributi

| Atribut | Tip | Primer | Opis |
|---------|-----|--------|------|
| `a` | number | `9` | Umanjenik — broj perli u prvom nizu (1–9). |
| `b` | number | `7` | Umanjilac — koliko perli treba precrtati (1–a). |
| `sign` | boolean | `sign` | Znak „−" ispred donjeg niza (Akt. 14). Bez njega donji niz je uokviren, bez znaka (Akt. 13). |
| `plain` | boolean | `plain` | Neobojene perle (obris), kao na str. 20. |
| `preset` | boolean | `preset` | Perle su već precrtane (primer iz radnog lista). |

### Animacija

- Na svaki „+" kosa crta se iscrta preko sledeće perle, a perla izbledi; „−" vraća perlu.
- Isprekidani okvir oko preostalih perli se glatko smanjuje (CSS promenljive `--count`, `--crossed`).
- Izabrana traka „sleti" u polje za rezultat. Animira se samo ono što se promenilo. `prefers-reduced-motion`: bez pokreta.

### Ponašanje i pristupačnost

- „Proveri" proverava redom: broj precrtanih perli („Precrtaj tačno 7 perli."), izabranu traku („Izaberi traku sa rezultatom.", „Pokušaj ponovo."); tačno: „Tačno! 9 − 7 = 2.".
- Izabrana traka je označena bojom lekcije; narandžasta postaje tek kad provera kaže „pokušaj ponovo".
- Prvi niz ima opis za čitač ekrana: „9 perli, precrtano 7, ostalo 2." Dugmad: „Precrtaj jednu perlu" / „Vrati jednu perlu". Sve su prava dugmad, 48 px+.

---

## Zajednički modul `scripts/strip-palette.js`

Paleta traka (1…max) i polje za rezultat, koje koriste `<bead-add-build>` i `<bead-sub-cross>`: `stripPaletteHTML({ max, placed, locked, msgType, columns, str })` (`columns: 3` = kompaktna paleta u 3 reda, koristi je `bead-sub-cross`), `resultSlotHTML({ placed, msgType, str })`, `stripPaletteCSS`, `smallBeadsHTML(n)`. Traka u paleti se nikad ne prelama — perle se smanjuju na uskim ekranima.

---

## Široki raspored (dve kolone) — `columnsCSS` i `static wide = true`

Komponente sa mnogo delova mogu da se na računaru prikažu u **dve kolone**, a na telefonu ostanu u jednoj:

| Uređaj (širina kartice) | Raspored |
|---|---|
| telefon, tablet uspravno (kartica < 800 px) | jedna kolona, uzana kartica — kao do sada |
| računar, tablet vodoravno (kartica ≥ 800 px) | dve kolone: levo zadatak, desno odgovor (polje za rezultat, paleta, dugmad); kartica do 960 px |

Kako se uključuje: komponenta ima `static wide = true` (sequencer joj tada daje širu karticu `.task-wrap--wide`), ugradi `columnsCSS` iz `component-styles.js` i podeli sadržaj u `<div class="columns"><div class="col">…</div><div class="col">…</div></div>`. Odluka o broju kolona zavisi od **širine same kartice** (CSS container query), ne od ekrana.

Koriste ga: `<bead-sub-cross>` (lekcija 5), `<bead-add-build>` (lekcija 3), `<place-value-table>` (lekcije 6 i 12), `<tens-units-add>` (lekcija 7), `<stamp-color>` (lekcija 12).

---

## `<place-value-table>`

**Fajl:** `docs/components/place-value-table.js`
**Lekcije:** lesson-006 (Aktivnost 16), lesson-012 (Aktivnost 34, sa markicama)

**Aktivnost:** Uvod u jedinice i desetice. Tabela ima kolone **Jedinice** i **Desetice** i redove **Brojevi** (1 / 10), **Grafički prikaz** (tačka / crta) i **Perle**. Red „Perle" je prazan. Ispod tabele (na računaru desno) su jedna zlatna perla i niz od deset zlatnih perli. Dete stavlja perlu u kolonu Jedinice, a niz u kolonu Desetice.

Sa `stamps` (lekcija 12): perle su već nacrtane, a prazan je novi red **Markice**. Dete stavlja zelenu markicu „1" u kolonu Jedinice i plavu markicu „10" u kolonu Desetice. Sve poruke tada govore o markicama („Ta markica ne ide u to polje.", „Bravo! Markica 1 je jedinica, a markica 10 desetica.").

### Atributi

| Atribut | Tip | Podrazumevano | Primer | Opis |
|---|---|---|---|---|
| `stamps` | boolean | — | `stamps` | Dete postavlja markice umesto perli (red „Markice"). |

### Ponašanje

- **Prevlačenje** perle (ili markice) u polje: pogrešno polje daje „pokušaj ponovo", pravo je zadržava. Polje se oboji dok je perla iznad njega.
- Ili: tap na perlu, pa na polje (ili prvo polje, pa perla). Drugi tap na istu stavku poništava izbor.
- Pogrešno polje: „Ta perla ne ide u to polje. Pokušaj ponovo." (narandžasto), perla ostaje dole.
- Tačno polje: perla „sleti" u polje i ono postaje zeleno. Kad su obe na mestu: „Bravo! Jedinica je jedna perla, a desetica niz od deset perli." i `solved`.
- Široki prikaz (`static wide = true`): na računaru tabela levo, perle desno.

### Tastatura i pristupačnost

- Prava `<table>` sa zaglavljima (`th scope`). Polja i perle su prava dugmad (`aria-pressed` za izbor), Enter/Space radi.
- Nazivi: „Jedna perla", „Niz od deset perli", „Polje za perle: Jedinice".
- `prefers-reduced-motion`: bez animacije sletanja.

### Poznata ograničenja

- Perle su zlatne (Montessori zlatni materijal) — **privremeno**, perle za isecanje sa str. 61 nisu fotografisane.

---

## Zajednički modul `scripts/place-value.js`

Crteži desetica i jedinica, bez sopstvenog Shadow DOM-a (komponenta ih stavlja u svoja dugmad i daje im tekstualni naziv):

| Funkcija | Crta |
|---|---|
| `tensUnitsHTML(n, taken)` | desetice kao plave uspravne crte, jedinice kao stubac zelenih tačaka; crta je visoka kao 10 tačaka (jedna desetica = deset jedinica). Sa `taken = { tens, units, mark }` poslednje crte i tačke dobiju krug (`circle`) ili kosu crtu (`cross`) — za oduzimanje |
| `numberCardHTML(n)` | brojna karta: cifra desetica plava, cifra jedinica zelena |
| `placeValueCSS` | stilovi za sve crteže; veličina tačke `--tu-size`, razmak crta–tačke `--tu-units-gap`, veličina zlatne perle `--gb-size`; plava/zelena polja za cifre (`input.in--ten`, `input.in--unit`) |
| `tenBarHTML()`, `unitBeadHTML()` | zlatni materijal: desetica (10 perli spojenih „žicom", token `--gb-wire`) i jedna perla |
| `stampHTML(kind)`, `stampsHTML(n, slots)` | markice: plava „10" (desetica) i zelena „1" (jedinica); `stampsHTML(76)` = stubac od 7 plavih pored stupca od 6 zelenih, oba počinju gore. Sa `slots` (npr. 9) stubac se dopuni praznim markicama, kao u radnom listu. Veličina: `--stamp-size` |

Boje: `--pv-ten`, `--pv-unit` u `tokens.css`. Rastavljanje broja: `placeValue(n)` u `math.js` (48 → 4 desetice, 8 jedinica).

---

## `<tens-units-add>`

**Fajl:** `docs/components/tens-units-add.js`
**Lekcije:** lesson-007 (Aktivnosti 21–23), lesson-011 (Aktivnosti 31–33, sa ostatkom), lesson-013 (Aktivnosti 39–40, cifre), lesson-014 (Aktivnosti 41–43, oduzimanje), lesson-015 (Aktivnosti 45–46, cifre sa ostatkom). Sabiranje sa markicama (Akt. 38 i 44) radi `<stamp-add>`.

**Aktivnost:** Sabiranje dvocifrenih brojeva bez ostatka (lekcija 7) i sa ostatkom (lekcija 11), a uz `op="minus"` i oduzimanje bez ostatka (lekcija 14), napisano u kolonama kao u radnoj svesci. Desetice su plave crte, jedinice zelene tačke. Broj se piše u dva polja: plavo za cifru desetica, zeleno za cifru jedinica.

### Atributi

| Atribut | Tip | Podrazumevano | Primer | Opis |
|---|---|---|---|---|
| `a` | number | 1 | `34` | Prvi sabirak (1–99) |
| `b` | number | 1 | `23` | Drugi sabirak (1–99); zbir najviše 99. Kod oduzimanja: umanjilac (1–`a`) |
| `op` | tekst | `plus` | `minus` | `minus` = oduzimanje: redovi su umanjenik, umanjilac i razlika, znak je „−", poruka „Tačno! 25 − 12 = 13." |
| `mode` | tekst | `count` | `draw-sum` | Šta je dato, a šta dete popunjava (tabela ispod) |

| `mode` | Sabirci | Zbir |
|---|---|---|
| `count` (Akt. 21) | nacrtani (crte i tačke) | dete upisuje cifre; posle tačnog odgovora zbir se nacrta |
| `draw-sum` (Akt. 22) | nacrtani, dete upisuje njihove cifre | dete crta zbir (−/+) i upisuje cifre |
| `draw-addends` (Akt. 23) | dati kao brojevi, dete ih crta (−/+) | dete upisuje cifre; posle tačnog odgovora zbir se nacrta |
| `write` (lekcija 11, Akt. 32) | nacrtani, dete upisuje njihove cifre | dete upisuje cifre; posle tačnog odgovora zbir se nacrta |
| `paint` (lekcija 13, Akt. 39) | sive cifre; dete tapne svaku cifru da je oboji (siva → plava → zelena → siva) | dete upisuje cifre; nema crteža |
| `columns` (lekcija 13, Akt. 40) | iznad piše „25 + 31 = ?"; dete upisuje oba broja jedan ispod drugog | dete upisuje cifre; nema crteža |

| `circle` (lekcija 14, Akt. 41, uz `op="minus"`) | oba broja nacrtana; dete u gornjem broju zaokruži (klikom) ono što oduzima | dete crta šta ostane (− / +) i upisuje cifre |
| `draw-circle` (lekcija 14, Akt. 42) | gornji broj nacrtan; dete crta donji broj i zaokruži ga u gornjem | dete crta šta ostane i upisuje cifre |
| `draw-cross` (lekcija 14, Akt. 43) | dete crta oba broja i precrta u gornjem ono što oduzima | dete crta šta ostane i upisuje cifre |

U načinima `paint` i `columns` iznad kolona piše sabiranje („52 + 41 = ?"); kad je zadatak rešen, umesto „?" stoji zbir. Jednocifren broj (47 + **2**) nema cifru desetica: u `paint` za nju nema dugmeta, a u `columns` polje desetica sme da ostane prazno (ili 0).

### Ponašanje

- Crtanje: za svaki red koji dete crta postoje dugmad − / + za desetice (plava crtica) i za jedinice (zelena tačka). Polje za crtanje ima isprekidan okvir.
- „Proveri" (ili Enter u polju): prazno polje daje „Upiši broj.", pogrešan crtež „Nacrtaj tačan broj desetica i jedinica.", a pogrešna cifra „Pokušaj ponovo." Kursor ide na prvo pogrešno polje, upisane cifre ostaju.
- Tačno: „Tačno! 34 + 23 = 57.", polja se zaključaju, a zbir se nacrta (crte i tačke se pojave ispod crte). Tako dete vidi da su se desetice i jedinice sabrale.
- **Sa ostatkom** (jedinice daju 10 ili više): ako je cifra desetica zbira manja tačno za 1, poruka je „Ne zaboravi ostatak: 10 jedinica je 1 desetica." Kad je tačno, iznad cifre desetica zbira pojavi se „+1" (kao zaokruženo 1 u radnom listu), a poruka je „Tačno! 39 + 43 = 82. 10 jedinica je postalo 1 desetica."
- Ako je kod sabiranja sa ostatkom zbir nacrtan tačno jednu deseticu manje (10 jedinica nije zamenjeno deseticom), poruka je „Ne zaboravi ostatak…".
- **Dugmad − / +:** između dugmeta i sličice (crta, tačka) je 12px, da okvir fokusa (6px) ne prekrije sličicu. Na uskom telefonu (360px) dugmad za jedinice prelaze ispod dugmadi za desetice; crte i tačke se ne lome.
- **Bojenje cifara** (`paint`): pogrešna ili neobojena cifra daje „Oboj desetice plavo, a jedinice zeleno." Obojena cifra ima pun okvir, a neobojena isprekidan.
- **Zaokruživanje / precrtavanje** (oduzimanje): dete klikne direktno na crtu ili tačku gornjeg broja (nema dugmadi − / +). Desetice se označavaju **sleva**: klik na crtu označi nju i sve crte levo od nje. Jedinice se označavaju odozdo: klik na tačku označi nju i sve tačke ispod nje (kao bojenje markica). Klik na poslednju označenu skida jednu oznaku; tako se sve može vratiti na početak. Posle klika mišem ili prstom crta nema plavi okvir fokusa (ni isticanje pod mišem); okvir se vidi samo kad se koristi tastatura (Tab). Dugmad − / + za crtanje stoje jedno ispod drugog, na sredini: „− desetica +", ispod „− jedinica +". Krug se „spusti" na crtu ili tačku, a kosa crta se „prevuče" preko nje (300 ms; bez pokreta kad je uključeno smanjeno kretanje). Posle tačnog odgovora ono što je oduzeto izbledi. **Kod oduzimanja sva tri reda (umanjenik, umanjilac, razlika) crtaju se isto:** ista visina crte (10 redova tačaka po oko 19 px), ista širina mesta za crtu i kolona jedinica uvek na istom mestu, pa crta stoji ispod crte, a tačka ispod tačke, kao pismeno oduzimanje. Svaki red ostavlja onoliko mesta za crte koliko ih ima red sa najviše crta. Mesto za crtu je široko 20–36 px na tabletu i laptopu, a na telefonu najmanje 14 px; na telefonu od 360 px zadaci 79 − 27 i 88 − 22 se pomeraju vodoravno unutar kartice. Na tabletu uspravno (768 × 1024) ceo zadatak staje bez skrolovanja; na laptopu 1024 × 768 se skroluje. Ako dete smanji crtež (Akt. 43), oznake se smanje. Pogrešno: „Zaokruži onoliko desetica i jedinica koliko oduzimaš." (ili „Precrtaj…"). Redosled provere: prazna polja → boje cifara → crteži → zaokruživanje → cifre.
- „↺ Pokušaj ponovo" briše crteže, boje, oznake i cifre.
- Široki prikaz (`static wide = true`): na računaru su dugmad za crtanje u istom redu kao crtež, a na telefonu ispod crteža.

### Tastatura i pristupačnost

- Prava dugmad i polja. Svako polje ima naziv („Zbir: Desetice"), a dugmad „Nacrtaj deseticu", „Obriši jedinicu" itd. (sa markicama: „Oboj markicu 10", „Skini boju sa markice 1").
- Crtež kaže i šta je označeno: „2 desetice i 5 jedinica, zaokruženo: 1 desetica i 2 jedinice". Gornji broj je grupa dugmadi („Zaokruživanje: Umanjenik – …"); svaka crta i tačka je pravo dugme („2. desetica", „4. jedinica") sa `aria-pressed` (označena ili ne), pa radi i Tab + Enter/Space.
- Cifra za bojenje je dugme sa nazivom koji kaže i boju: „Cifra 5: plava, desetice" (značenje nije samo u boji).
- Crtež ima tekstualni opis („5 desetica i 7 jedinica").
- `prefers-reduced-motion`: zbir se pojavi bez animacije.

### Poznata ograničenja

- Zbir mora biti ≤ 99 (komponenta to ne proverava). U crtežu se jedinice crtaju najviše do 9, pa i crtanje zbira sa ostatkom traži zamenu 10 jedinica za deseticu.

---

## `<bead-exchange>`

**Fajl:** `docs/components/bead-exchange.js`
**Lekcije:** lesson-009 (Aktivnosti 27–28)

**Aktivnost:** Zamena 10 jedinica jednom deseticom. Gore je broj prikazan perlama: svaka desetica u svom redu, pa **vodoravan niz** od 10–19 slobodnih perli. Ispod je prazno polje (isprekidan okvir). Iz liste (jedna desetica, jedna perla) dete **prevlači** — ili tapne — desetice i jedinice u polje dok ne bude isto perli. **Tap na postavljenu deseticu ili jedinicu je uklanja.** Nema natpisa ni dugmadi „−".

**Poravnanje:** broj i polje imaju istu veličinu perli, isti razmak i isti levi početak. Svaka desetica je u svom redu, a jedinice su u redu poslednje desetice. Tačan odgovor zato leži **perla ispod perle**: niz od 14 je tačno iznad „desetica + 4 jedinice". Okvir („žica") desetice je nacrtan tako da ne pomera perle. Uz `write` dete upisuje i broj („Magija broja", plava cifra desetica, zelena cifra jedinica).

### Atributi

| Atribut | Tip | Podrazumevano | Primer | Opis |
|---|---|---|---|---|
| `tens` | number | `0` | `4` | Desetice pre zamene (0–8) |
| `units` | number | `10` | `13` | Slobodne perle pre zamene (10–19) |
| `write` | boolean | — | `write` | Dete upisuje i broj |

### Ponašanje

- Postavljene desetice su bež perle spojene „žicom" (`--gb-wire`). Postavljene jedinice su žute (`--exchange-rest`), kao u primeru 14 = 10 + 4 iz radnog lista. Novi deo „iskoči" u polju.
- „Proveri": ako je pogrešan broj perli, poruka je „Prebroj perle još jednom." Ako je broj perli dobar, ali bez zamene (npr. 14 jedinica), poruka je „Zameni 10 jedinica jednom deseticom." Prazna ili pogrešna cifra daje „Upiši broj." ili „Pokušaj ponovo."
- Tačno: „Tačno! 10 jedinica = 1 desetica. 1 desetica i 4 jedinice je 14."
- „↺ Pokušaj ponovo" prazni polje i cifre.
- Raspored je uvek jedno ispod drugog (gore broj, dole polje). Na 390×844 zadatak staje ceo dok dete slaže. Posle tačnog odgovora i na 360×740, u Akt. 28 sa 7–8 desetica, malo se skroluje.

### Tastatura i pristupačnost

- Delovi liste su prava dugmad („Dodaj deseticu", „Dodaj jedinicu"): prevlačenje, tap ili Enter/Space. Prevlačenje je iz zajedničkog modula `scripts/drag-tap.js`.
- Postavljeni delovi su takođe dugmad („Skloni deseticu", „Skloni jedinicu"). Jedinica je mala, pa je površina za tap proširena iznad i ispod perle; širina ostaje kao perla, da bi poravnanje ostalo.
- Broj i polje imaju tekstualni opis („4 desetice i 13 jedinica").
- `prefers-reduced-motion`: bez animacije.

### Poznata ograničenja

- Pre zamene uvek ima 10–19 slobodnih perli (jedna zamena po zadatku), kao u radnom listu.
- Postavljena jedinica je uža od 48 px (širina perle, zbog poravnanja), ali je površina za tap viša.

---

## Zajednički modul `scripts/drag-tap.js`

Prevlačenje sa zamenom za tap i tastaturu: `makeDraggable(item, zone, { onPlace, createClone, isLocked })` i `dragCloneCSS` (kopija koja prati prst/miš). Pomeranje veće od 8 px je prevlačenje, a kraće je tap koji odmah postavlja deo. Enter i Space na dugmetu takođe ga postavljaju. Koriste ga `<bead-add-build>` (lekcija 3) i `<bead-exchange>` (lekcija 9).

`dragToZones(item, zones, { onDrop, createClone, isLocked })`: samo prevlačenje, na **više polja** (pravo i pogrešno polje). Tap i tastatura ostaju komponenti (kod `place-value-table`: tap na deo, pa na polje). Klik koji dođe odmah posle prevlačenja se ne računa kao tap. Koristi ga `<place-value-table>` (lekcije 6 i 12).

Kopija koja prati prst se uvek postavlja tačno pod prst, i u širokim komponentama: njihov `:host` ima `container-type`, pa se `position: fixed` meri od komponente, a ne od ekrana (`cloneOrigin` to uzima u obzir; test u `shared.spec.js`).

---

## `<add-grid>`

**Fajl:** `docs/components/add-grid.js`
**Lekcije:** lesson-010 (Aktivnost 29)

**Aktivnost:** Tabela sabiranja 9 × 9 iz radnog lista („tabela prstiju"). Gore su plava zaglavlja (drugi sabirak 1–9), levo crvena (prvi sabirak 1–9). Jedan zadatak popunjava jedan red. Redovi iznad su već popunjeni, a primeri iz radnog lista (1+1, 1+3, 1+7, 7+5) se vide od početka.

### Atributi

| Atribut | Tip | Podrazumevano | Primer | Opis |
|---|---|---|---|---|
| `row` | number | `1` | `7` | Red koji dete popunjava (1–9) |
| `given` | lista | — | `"1,1,1,3,1,7,7,5"` | Polja koja su već popunjena, kao parovi red,kolona |

### Ponašanje

- Aktivno polje je uokvireno, a uokvirena su i zaglavlja njegovog reda i kolone. Ispod tabele je veliko polje: „7 + 5 = [ ]".
- Tačan zbir: polje postane zeleno, a prelazi se na sledeće prazno polje u redu. Pogrešan: „Pokušaj ponovo.", polje ostaje prazno.
- Tap na polje reda bira taj zbir (ovo je dodatni način, glavni je redom).
- Ceo red: „Bravo! Red sa 7 je gotov." i `solved`. „↺ Pokušaj ponovo" briše red.

### Tastatura i pristupačnost

- Upis i Enter u velikom polju (pravi `<input>` u `<form>`). Polja reda su prava dugmad („Koliko je 7 plus 5?").
- Tabela je slika sa nazivom „Tabela sabiranja". Svaki zbir se čita i iz jednačine iznad polja za unos.

### Poznata ograničenja

- Polja tabele su manja od 48 px na telefonu (10 kolona na 360 px). Zato je glavni način rada veliko polje za unos, a tap na polje je samo dodatak.

---

## `<carry-intro>`

**Fajl:** `docs/components/carry-intro.js`
**Lekcije:** lesson-011 (uvod, crte i tačke), lesson-015 (uvod, markice)

**Aktivnost:** Uvod u sabiranje sa ostatkom — dete **gleda**, ne rešava. Gore piše „14 + 48 = ?", ispod su kolone „Desetice" i „Jedinice". Dete pritisne „▶ Pokaži" i animacija ide u četiri koraka, svaki sa natpisom:

| Korak | Šta se vidi | Natpis (lat) |
|---|---|---|
| 0 | desetice oba broja; jedinice kao dve grupe (4 i 8) sa „+" između | „Jedinice: 4 i 8." |
| 1 | jedinice se spoje: kolona od 10 i ostatak pored | „Saberi jedinice: 4 + 8 = 12." |
| 2 | krug oko 10 jedinica | „Ovde je 10 jedinica." |
| 3 | 10 tačaka se smanji i nestane, na njihovom mestu izraste crta iste visine | „10 jedinica je 1 desetica." |
| 4 | nova desetica pređe kod desetica, ostale jedinice se spuste; gore „= 62" | „Desetica ide kod desetica: 14 + 48 = 62." |

Sa markicama (`material="stamps"`) isto, ali 10 zelenih markica „1" postane jedna plava markica „10".

### Atributi

| Atribut | Tip | Podrazumevano | Primer | Opis |
|---|---|---|---|---|
| `a` | number | `14` | `14` | Prvi sabirak |
| `b` | number | `1` | `48` | Drugi sabirak; zbir najviše 99. Jedinice a i b treba da daju 10 ili više |
| `material` | tekst | crte i tačke | `stamps` | `stamps` = markice „10" i „1" |

### Ponašanje

- Svaki korak traje 1,6 s; pokret 600 ms. Posle prvog gledanja komponenta javlja `solved` (pojavi se „Sledeći →"), a dugme postaje „▶ Pokaži ponovo".
- Promena pisma usred animacije prevede natpis; animacija ne kreće iz početka.
- `prefers-reduced-motion`: koraci se smenjuju bez pokreta (kao slajdovi), natpisi ostaju.

### Tastatura i pristupačnost

- Jedno pravo dugme („▶ Pokaži"). Crtež je `aria-hidden`; natpis je `aria-live="polite"`, pa čitač ekrana pročita svaki korak.

### Poznata ograničenja

- Primer je jedan po lekciji (iz radnog lista); dete ne bira brojeve.

## `<stamp-color>`

**Fajl:** `docs/components/stamp-color.js`
**Lekcije:** lesson-012 (Aktivnost 37)

**Aktivnost:** „Oboj markice odgovarajućom bojom." Gore je broj (brojna karta, npr. 53). Ispod su dve kolone praznih markica: 9 markica „10" i 9 markica „1". Dete boji markice odozgo: plave desetice i zelene jedinice, dok ne pokažu broj (53 = 5 plavih „10" i 3 zelene „1").

### Atributi

| Atribut | Tip | Podrazumevano | Primer | Opis |
|---|---|---|---|---|
| `n` | number | `1` | `53` | Broj koji dete pokazuje markicama (1–99) |

### Ponašanje

- Tap na markicu oboji nju i sve iznad nje u toj koloni (tap na treću „10" = tri plave desetice). Tako je obojeno uvek odozgo, kao u primeru iz radnog lista.
- Tap na poslednju obojenu markicu je briše (jedna manje).
- „Proveri": tačno → „Tačno! 5 desetica i 3 jedinice je 53." (zeleno, ✓), markice se zaključaju, `solved`. Netačno → „Prebroj markice još jednom." (narandžasto), obojene markice ostaju.
- „↺ Pokušaj ponovo" briše sve boje.
- Široki prikaz (`static wide = true`): na računaru markice levo, broj i dugmad desno; na telefonu broj gore, markice ispod.
- Mreža markica za bojenje dodirom je zajednička sa `<stamp-add>`: `stampGridHTML`, `paintStampCells`, `tapStamp`, `stampGridCSS` u `scripts/place-value.js`.

### Tastatura i pristupačnost

- Svaka markica je pravo dugme (Tab, Enter/Space), sa nazivom „Markice 10 do 3. reda" i `aria-pressed` (obojena ili ne).
- Obojena markica se razlikuje i bez boje: ispunjena je, a prazna je bela sa okvirom.
- `prefers-reduced-motion`: boja se menja bez prelaza.

### Poznata ograničenja

- 9 redova po 48 px: na telefonu 360×740 zadatak se malo skroluje.

## `<stamp-add>`

**Fajl:** `docs/components/stamp-add.js`
**Lekcije:** lesson-013 (Aktivnost 38, bez ostatka), lesson-015 (Aktivnost 44, sa ostatkom)

**Aktivnost:** Sabiranje sa markicama. Tri broja stoje jedan pored drugog: **a + b = zbir**. Iznad svakog broja su cifre (desetice plavo, jedinice zeleno, svaka iznad svoje kolone), a ispod dve kolone sa po 9 velikih markica: „10" levo, „1" desno. Dete boji markice za oba broja i za zbir **dodirom** (kao u `<stamp-color>`, lekcija 12), pa upisuje zbir u plavo i zeleno polje.

```
  2 1        2 5        [ ][ ]
 [10][1]  + [10][1]  = [10][1]     Proveri
 [10][1]    [10][1]    [10][1]     ↺ Pokušaj ponovo
   …          …          …         poruka
```

### Atributi

| Atribut | Tip | Podrazumevano | Primer | Opis |
|---|---|---|---|---|
| `a` | number | `1` | `21` | Prvi sabirak (1–98) |
| `b` | number | `1` | `25` | Drugi sabirak; zbir najviše 99 |

Da li je sabiranje sa ostatkom, komponenta sama izračuna (jedinice daju 10 ili više).

### Ponašanje

- Tap na markicu oboji nju i sve iznad nje u toj koloni; tap na poslednju obojenu je briše. Nema dugmadi − / +.
- „Proveri" (ili Enter u polju zbira) proverava redom: prazno polje → „Upiši broj."; pogrešno obojene markice → „Prebroj markice još jednom." (fokus na prvu markicu tog broja); zbir sa ostatkom obojen tačno jednu deseticu manje → „Ne zaboravi ostatak…"; pogrešna cifra → „Pokušaj ponovo." (cifra desetica tačno za jedan manja kod ostatka → „Ne zaboravi ostatak…").
- Tačno → „Tačno! 21 + 25 = 46." (sa ostatkom: „… 10 jedinica je postalo 1 desetica." i „+1" iznad desetica zbira), markice i polja se zaključaju, `solved`.
- Obojene markice i upisan zbir ostaju kad se promeni pismo. „↺ Pokušaj ponovo" briše sve.
- **Raspored:** markice su što šire može (najviše 4.5rem, nikad uže od 48px). Na računaru i tabletu u položenom položaju sva tri broja su u jednom redu, a „Proveri" i poruka desno, pa zadatak staje na ekran 1024×768. Na tabletu uspravno dugmad su ispod. Na telefonu „= zbir" prelazi u drugi red (tri broja sa markicama od 48px su šira od telefona).

### Tastatura i pristupačnost

- Svaka markica je pravo dugme (Tab, Enter/Space) sa nazivom „Markice 10 do 3. reda" i `aria-pressed`; svaka mreža ima naziv („Bojenje markica: Prvi sabirak").
- Cifre sabiraka imaju naziv („Prvi sabirak: 21"); polja zbira imaju skrivene oznake.
- Obojena markica se razlikuje i bez boje (ispunjena / bela sa okvirom).

### Poznata ograničenja

- Na telefonu se zadatak skroluje (zbir je ispod sabiraka).


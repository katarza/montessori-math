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
**Lekcije:** lesson-001, lesson-002

**Aktivnost:** Dete vidi niz perli i upisuje odgovarajući broj u polje za unos.

### Atributi

| Atribut | Tip    | Obavezan | Primer | Opis |
|---------|--------|----------|--------|------|
| `count` | number | da       | `15`   | Broj perli koji se prikazuje (1–19); ujedno i tačan odgovor. |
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
**Lekcije:** lesson-002

**Aktivnost:** Dete vidi niz perli (može biti teen broj 11–19) i bira tačan broj kliktanjem jednog od tri ponuđena dugmeta.

### Atributi

| Atribut   | Tip    | Obavezan | Primer       | Opis |
|-----------|--------|----------|--------------|------|
| `count`   | number | da       | `15`         | Broj koji traka perli prikazuje (1–19); ujedno i tačan odgovor. |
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
**Lekcije:** lesson-002

**Aktivnost:** Levo su nizovi perli, desno brojevi (oba stupca su promešana). Dete tapne niz pa broj (ili broj pa niz) da ih spoji.

### Atributi

| Atribut | Tip | Obavezan | Primer | Opis |
|---------|-----|----------|--------|------|
| `pairs` | JSON niz | da | `'[1,9,15]'` | Brojevi koje treba upariti. |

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

### Poznata ograničenja

- Nema dugme "Pokušaj ponovo" (kao i `bead-add-input`).
- Na najužem ekranu (360px) se niz od 8 perli prelama u dva reda; od 390px staje u jedan red.

---

## `<strip-board>`

**Fajl:** `docs/components/strip-board.js`
**Lekcije:** lesson-004 (unutar `strip-board-build` i `strip-board-table`)

Montessori **tabla sa trakama** (prikaz, ne aktivnost): red polja 1–18 sa debelom linijom posle 10. Plava traka (prvi sabirak) počinje od polja 1, crvena traka (drugi sabirak) se nadovezuje na nju. Polje gde se crvena traka završava je zbir.

### Atributi

| Atribut | Tip | Podrazumevano | Primer | Opis |
|---------|-----|---------------|--------|------|
| `blue` | number | `0` | `6` | Dužina plave trake (0–9). |
| `red` | number | `0` | `5` | Dužina crvene trake (0–9). |
| `highlight` | boolean | — | `highlight` | Zbirno polje postaje zeleno i „iskoči". |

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
**Lekcije:** lesson-004 (Aktivnost 9)

**Aktivnost:** Iznad table piše `a + b = [ ]`. Dete dugmadima − / + pravi plavu traku dužine `a` i crvenu traku dužine `b` (svaki korak se animira na tabli), pa upisuje rezultat.

### Atributi

| Atribut | Tip | Primer | Opis |
|---------|-----|--------|------|
| `a` | number | `3` | Prvi sabirak = plava traka (1–9). |
| `b` | number | `9` | Drugi sabirak = crvena traka (1–9). |
| `preset` | boolean | `preset` | Trake su već postavljene (primer iz radnog lista). |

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
**Lekcije:** lesson-004 (Aktivnosti 10–12)

**Aktivnost:** Jedna tabela sabiranja iz radnog lista (jedna kolona = 9 sabiranja sa istim prvim sabirkom). Iznad je tabla sa trakama.

### Atributi

| Atribut | Tip | Primer | Opis |
|---------|-----|--------|------|
| `a` | number | `1` | Prvi sabirak cele tabele (1–9). |
| `order` | string | `"6,9,4,8,5,2,7,3,1"` | Drugi sabirci redom kao u radnom listu. |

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

Koriste ga: `<bead-sub-cross>` (lekcija 5), `<bead-add-build>` (lekcija 3).

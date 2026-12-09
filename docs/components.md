# Katalog komponenti

Sve Web Components su u `site/components/`. Svaka koristi Shadow DOM za izolaciju stilova i čita boje iz `tokens.css` preko CSS custom properties. Zajednički CSS (dugmad, polje za broj, poruke, boje perli) je u `site/scripts/component-styles.js`.

## Zajedničko za sve komponente: `base-elements.js`

| Klasa | Ko je koristi | Šta radi |
|-------|---------------|----------|
| `ScriptAwareElement` | `bead-bar` i sve aktivnosti | Pravi Shadow DOM jednom, poziva `_init()` jednom, ponovo crta (`_render()`) kad dete promeni pismo, čisti listener u `disconnectedCallback`. Pomoćna `_intAttr(ime, min, max, podrazumevano)` čita broj iz atributa. |
| `ActivityElement` | sve aktivnosti | Dodaje `_solved`, `_locked`, `_msgType`. `_setFeedback(tip, ključ, ...argumenti)` čuva **i18n ključ** poruke (ne gotov tekst), pa se poruka prevede kad se promeni pismo. `_markSolved()` zaključava kontrole i šalje `solved` tačno jednom. |

Svaka aktivnost:
- u lekciji i u style guide-u stoji u istoj beloj kartici (`.task-card`),
- šalje `CustomEvent("solved", { bubbles: true })` tačno jednom,
- ima poruku u regionu `role="status"` / `aria-live="polite"` (zeleno ✓ za uspeh, toplo narandžasto sa blagim njihanjem za "pokušaj ponovo"),
- poštuje `prefers-reduced-motion`.

---

## `<bead-bar>`

**Fajl:** `site/components/bead-bar.js`
**Lekcije:** lesson-001, lesson-002, lesson-003 (unutar drugih komponenti)

Prikazuje Montessori niz perli. Za 1–10: N kružića u standardnoj boji. Za 11–19: gornji red od 10 zlatnih kružića + donji red od (N−10) kružića u boji za taj broj jedinica.

### Atributi

| Atribut | Tip    | Obavezan | Primer | Opis |
|---------|--------|----------|--------|------|
| `count` | number | da       | `15`   | Broj perli (0–19). Boja i raspored se određuju automatski. |

CSS promenljive koje roditelj može da postavi: `--bead-size` (prečnik perle), `--bead-bar-padding` (razmak oko reda).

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

**Fajl:** `site/components/bead-builder.js`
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

**Fajl:** `site/components/bead-count-input.js`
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

**Fajl:** `site/components/bead-choice.js`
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

**Fajl:** `site/components/bead-match.js`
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

**Fajl:** `site/components/bead-add-input.js`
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

**Fajl:** `site/components/bead-add-build.js`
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

**Fajl:** `site/components/bead-add-equation.js`
**Lekcije:** lesson-003

**Aktivnost:** Ispod svakog niza dete upisuje broj perli, a na kraju zbir: `[a] + [b] = [zbir]`.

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

# Arhitektura sajta

## Kako sajt radi

Montessori matematika je statički sajt bez servera i bez build koraka. Svaka stranica je obična HTML datoteka koja učitava CSS tokene, zajednički bazni stil i Web Components (sopstvene HTML elemente kao `<bead-bar>`).

Početna stranica pravi listu lekcija iz `lessons.js`. Stranica lekcije sadrži samo zaglavlje i prazan `<main>`; skripta na dnu stranice napravi listu zadataka i preda je funkciji `initLesson()` iz `sequencer.js`. Sequencer prikazuje jedan zadatak po jedan, broji zadatke ("3 / 20"), prikazuje dugme "Sledeći →" kad komponenta javi da je zadatak rešen (događaj `solved`) i na kraju prikazuje ekran sa čestitkom. Naslov lekcije sequencer čita iz `lessons.js`, tako da je ime lekcije zapisano samo na jednom mestu.

Sve komponente nasleđuju zajedničku baznu klasu (`base-elements.js`) koja rešava ono što je svima isto: Shadow DOM, prevod Latinica/Ćirilica, poruke povratne informacije i događaj `solved`. Svaka komponenta zato sadrži samo ono što je za nju posebno: šta prikazuje i kako proverava odgovor.

Svi tekstovi za dete su u `i18n.js`. Sve boje i veličine su u `tokens.css`. Za razvoj je potreban lokalni server (`npm run serve`) jer ES moduli ne rade kad se HTML fajl otvori direktno iz fajl sistema.

```mermaid
flowchart LR
  lessons[lessons.js] --> index[index.html]
  lessons --> seq[sequencer.js]
  page[lesson-XXX.html] -->|lista zadataka| seq
  seq -->|pravi element| comp[komponente bead-*.js]
  comp --> base[base-elements.js]
  base --> i18n[i18n.js]
  comp --> math[math.js]
  comp --> styles[component-styles.js]
  tokens[tokens.css] -.->|CSS promenljive prolaze kroz Shadow DOM| comp
  tokens -.-> page
```

## Stablo foldera

```
docs/                         Statički sajt — jedino ovo ide na hosting (GitHub Pages: folder /docs)
  .nojekyll                   Kaže GitHub Pages-u da fajlove objavi bez Jekyll obrade
  index.html                  Početna stranica (skripta: scripts/home.js)
  styleguide.html             Živi vodič kroz stil: tokeni i sve komponente (skripta: scripts/styleguide.js)
  lessons/
    lessons.js                Jedini izvor istine o lekcijama (id, naslov lat/ćir, fajl, akcentna tema)
    lesson-001.html …         Stranica lekcije: zaglavlje + prazan <main>, bez ugrađenih skripti
    lesson-001.js …           Lista zadataka te lekcije + initLesson({ tasks })
  components/
    base-elements.js          Bazne klase ScriptAwareElement i ActivityElement (zajednička logika)
    bead-bar.js               Prikazuje niz perli (1–19) u Montessori bojama
    bead-builder.js           Aktivnost: napravi broj dodavanjem perli (+ / −)
    bead-count-input.js       Aktivnost: vidiš niz perli (ili desetice i jedinice), upiši broj
    bead-choice.js            Aktivnost: vidiš niz perli (ili markice), izaberi broj od tri ponuđena
    bead-match.js             Aktivnost: poveži parove (perle, broj, karta, reči, crte i tačke, markice)
    place-value-table.js      Aktivnost: tabela jedinice / desetice, stavi perle (ili markice) u prava polja
    tens-units-add.js         Aktivnost: sabiranje i oduzimanje desetica i jedinica u kolonama (crte i tačke, zaokruživanje/precrtavanje, bojenje i upis cifara)
    bead-exchange.js          Aktivnost: zamena 10 jedinica deseticom (prevuci desetice i jedinice ispod broja)
    add-grid.js               Aktivnost: tabela sabiranja 9 × 9, jedan red po zadatku
    stamp-color.js            Aktivnost: oboj markice „10" i „1" da pokažu broj
    stamp-add.js              Aktivnost: sabiranje sa markicama, a + b = zbir jedan pored drugog, markice se boje dodirom
    carry-intro.js            Uvod (animacija): 10 jedinica postaje 1 desetica (crte i tačke ili markice)
    bead-add-input.js         Aktivnost: a + b, upiši zbir
    bead-add-build.js         Aktivnost: a + b, prevuci/tapni traku sa zbirom
    bead-add-equation.js      Aktivnost: upiši a, b i zbir ispod traka
    bead-sub-cross.js         Aktivnost: oduzimanje precrtavanjem perli + izbor trake sa rezultatom
    strip-board.js            Animirana Montessori tabla sa trakama (prikaz) + mountStripBoard()
    strip-board-build.js      Aktivnost: napravi plavu i crvenu traku, upiši zbir
    strip-board-table.js      Aktivnost: cela tabela sabiranja (9 redova) uz tablu sa trakama
  scripts/
    sequencer.js              Tok lekcije: jedan zadatak po jedan, brojač, čestitka; makeTasks()
    i18n.js                   Svi tekstovi (lat + ćir), uključujući početnu stranu; t(), plural()
    script-toggle.js          Dugme Lat / Ћир: initScriptToggle(onChange) — koriste ga početna strana i sequencer
    home.js                   Početna strana: kartice lekcija iz lessons.js + prevod
    styleguide.js             Style guide: uzorci boja i primeri nizova perli
    math.js                   Čiste matematičke funkcije (add, subtract, placeValue, parseNumber, clamp, shuffle)
    component-styles.js       Zajednički CSS za komponente (dugmad, input, poruke, boje perli)
    strip-palette.js          Paleta traka 1…max + polje za rezultat (bead-add-build, bead-sub-cross)
    place-value.js            Crteži desetica i jedinica: crte i tačke, brojna karta, zlatne perle, markice i mreža markica za bojenje dodirom (bead-match, bead-choice, stamp-color, stamp-add, bead-count-input, place-value-table, tens-units-add, bead-exchange)
    drag-tap.js               Prevlačenje sa tapom i tastaturom (bead-add-build, bead-exchange, place-value-table)
  styles/
    tokens.css                Svi CSS tokeni: boje, razmaci, radijusi, animacija, akcentne teme lekcija
    base.css                  Reset, @font-face (Nunito), zaglavlje, početna strana, .task-card
    lesson.css                Raspored stranice lekcije (zadatak, "Sledeći" / "Ponovi sve", čestitka)
  assets/fonts/               Self-hosted Nunito woff2 fajlovi

input/                        Fotografije radnih listova — privatno, nije na hostingu
documentation/                Dokumentacija za vlasnika projekta
tests/                        Playwright testovi (jedan fajl po lekciji + shared.spec.js)
```

## Kako dodati novu lekciju

1. Dodaj folder `input/lesson-XXX/` sa fotografijama i `instructions.md`.
2. Dodaj novi red u `docs/lessons/lessons.js` (`id`, `title: { lat, cyr }`, `file`, `accent`).
3. Ako želiš novu boju lekcije, dodaj temu u `tokens.css` (npr. `[data-accent="sky"] { --accent: …; }`).
4. Kopiraj `docs/lessons/lesson-004.html` i `lesson-004.js` u `lesson-XXX.html` / `lesson-XXX.js` i promeni:
   - `<body data-accent="…">` — isto ime teme kao u `lessons.js`,
   - `<script type="module" src="../components/…">` — komponente koje lekcija koristi,
   - `<script type="module" src="lesson-XXX.js">`,
   - listu `tasks` u `lesson-XXX.js`.
5. Zadatke praviš sa `makeTasks(ime-komponente, ključ-uputstva, lista-atributa)`:

   ```js
   const tasks = [
     ...makeTasks('bead-add-input', 'instrAdd', shuffle([{ a: 4, b: 1 }, { a: 3, b: 7 }])),
   ];
   initLesson({ tasks });
   ```

6. Dodaj test `tests/lesson-XXX.spec.js`.
7. Dokumentuj lekciju u `documentation/lessons.md` i `documentation/changelog.md`.

## Kako dodati novu komponentu

1. Proveri `documentation/components.md` — možda je dovoljno proširiti postojeću.
2. Napravi `docs/components/nova-komponenta.js` i nasledi `ActivityElement` (aktivnost) ili `ScriptAwareElement` (samo prikaz):

   ```js
   class MojaAktivnost extends ActivityElement {
     _init()   { this._n = this._intAttr('n', 1, 10, 1); }   // čitanje atributa
     _check(v) {
       if (v === this._n) { this._setFeedback('success', 'correctMsg', v); this._markSolved(); }
       else { this._setFeedback('retry', 'retryMsg'); this._render(); }
     }
     _render() { this.shadowRoot.innerHTML = `…${this._feedbackHTML()}…`; }
   }
   customElements.define('moja-aktivnost', MojaAktivnost);
   ```

3. Za izgled koristi gotove delove iz `component-styles.js` (`stageCSS`, `buttonCSS`, `numberInputCSS`, `feedbackCSS`, `beadColorsCSS`) — dodaj samo ono što je posebno.
4. Nove tekstove dodaj u `i18n.js` u **oba** pisma.
5. Dodaj JSDoc komentar sa `@attr` za svaki atribut.
6. Dodaj komponentu u `documentation/components.md` i `docs/styleguide.html`.

## Kako promeniti boje i fontove

- Sve boje i veličine su u `docs/styles/tokens.css`. Izmeni samo taj fajl.
- Boje perli (`--bead-color-N`) su Montessori standard — ne menjaj ih bez potvrde nastavnika.
- Boje UI elemenata (`--color-primary`, `--color-success`…) slobodnije menjati.
- Boja pojedinačne lekcije: teme `[data-accent="purple|teal|orange"]` na dnu `tokens.css`.
- Font (`Nunito`) je self-hosted u `docs/assets/fonts/`. Da promeniš font: dodaj woff2 u taj folder i ažuriraj `@font-face` u `base.css`.

## Ključne odluke

| Odluka | Razlog |
|--------|--------|
| Vanilla JS + Web Components | Nema build koraka, nema zavisnosti, lako čitljivo |
| Shadow DOM po komponenti | Stilovi su izolovani, nema sukoba klasa |
| Bazne klase u `base-elements.js` | Pravila (jedan `solved` događaj, zaključavanje, prevod poruka) napisana su jednom, ne u svakoj komponenti posebno |
| Poruka se čuva kao i18n ključ, ne kao gotov tekst | Kad dete promeni pismo, i već prikazana poruka se prevede |
| Nema skripti ugrađenih u HTML | ESLint proverava samo `.js` fajlove; ugrađena skripta bi mogla da ima grešku koju niko ne vidi |
| Testovi doslednosti (`shared.spec.js`) | Automatski proveravaju ono što mora da se slaže na dva mesta: i18n ključevi u oba pisma, `lessons.js` ↔ stranica lekcije |
| Zajednički CSS u `component-styles.js` | Shadow DOM ne vidi stilove stranice; ovako se dugme menja na jednom mestu |
| `lessons.js` kao jedini izvor | Početna strana, naslov lekcije i naslov taba uvek sinhronizovani |
| Jedna klasa `.task-card` za sve zadatke | Isti izgled u svim lekcijama; nova komponenta ne traži izmenu CSS-a |
| Tabla sa trakama ostaje isti element između crtanja | Animacija spajanja traka se ne ponavlja pri svakom kliku, samo kad treba |
| Široki raspored po komponenti (`static wide`, container query) | Na računaru koristi prostor (dve kolone), na telefonu ostaje jedna kolona; svaka komponenta sama odlučuje, sequencer ne vodi spisak |
| Akcentne teme u `tokens.css` | Nema sirovih boja u HTML fajlovima lekcija |
| Sajt u folderu `docs/`, dokumentacija u `documentation/` | GitHub Pages može da objavi sajt direktno iz foldera `/docs` na grani, bez build koraka i bez posebne grane |
| Self-hosted Nunito | Bez CDN zavisnosti, radi offline |

## Izgled zadatka

Sequencer svakom zadatku doda klasu `.task-card` (bela kartica sa senkom, definisana u `base.css`). Zato sve komponente izgledaju isto, i nova komponenta automatski dobija karticu bez izmene CSS-a. Style guide koristi istu klasu.

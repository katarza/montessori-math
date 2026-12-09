# Montessori matematika – 1. razred

Interaktivni statički sajt za učenje matematike po Montessori metodi. Namenjen učenicima prvog razreda (uzrast 6–7 godina). Lekcije se uvoze iz fotografija radnih listova.

## Brzi start

```bash
npm run serve     # sajt na http://localhost:8080
npm test          # Playwright testovi
npm run format    # Prettier formatiranje
```

Detalji: [`docs/architecture.md`](docs/architecture.md)

## Struktura projekta

```
site/                Jedino ovo se objavljuje na hostingu
  index.html         Početna strana sa listom lekcija
  styleguide.html    Vizuelni pregled dizajn sistema (boje, tipografija, komponente)
  lessons/           Jedna HTML strana po lekciji
  components/        Web Components (base-elements.js + bead-*.js)
  scripts/           Zajednički moduli (sequencer.js, i18n.js, math.js, component-styles.js)
  styles/            tokens.css + base.css
  assets/fonts/      Self-hosted Nunito woff2

input/               Fotografije radnih listova – privatno, nije u Gitu
docs/                Dokumentacija (srpski)
tests/               Playwright testovi
```

## Dodavanje nove lekcije

Stavi fotografije u `input/lesson-XXX/`, pokrni `/import-lesson` skill u Claude Code-u. Claude čita fotografije i gradi lekcijsku stranicu.

## Dokumentacija

- [`docs/architecture.md`](docs/architecture.md) – kako sajt radi, kako dodati lekciju/komponentu
- [`docs/components.md`](docs/components.md) – katalog komponenti sa atributima i primerima
- [`docs/pedagogy.md`](docs/pedagogy.md) – Montessori konvencije (boje perli, adaptacije)
- [`docs/lessons.md`](docs/lessons.md) – katalog svih lekcija
- [`docs/changelog.md`](docs/changelog.md) – šta je promenjeno i kada
- [`docs/design-guidelines.md`](docs/design-guidelines.md) – vizuelna i layout pravila

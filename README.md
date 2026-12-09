# Montessori matematika – 1. razred

Interaktivni statički sajt za učenje matematike po Montessori metodi. Namenjen učenicima prvog razreda (uzrast 6–7 godina). Lekcije se uvoze iz fotografija radnih listova.

## Brzi start

```bash
npm run serve     # sajt na http://localhost:8080
npm test          # Playwright testovi
npm run format    # Prettier formatiranje (format:check samo proverava)
npm run lint      # ESLint
```

Detalji: [`documentation/architecture.md`](documentation/architecture.md)

## Struktura projekta

```
docs/                Statički sajt — jedino ovo se objavljuje (GitHub Pages: grana, folder /docs)
  index.html         Početna strana sa listom lekcija
  styleguide.html    Vizuelni pregled dizajn sistema (boje, tipografija, komponente)
  lessons/           Jedna HTML strana po lekciji
  components/        Web Components (base-elements.js + bead-*.js)
  scripts/           Zajednički moduli (sequencer.js, i18n.js, math.js, component-styles.js)
  styles/            tokens.css + base.css
  assets/fonts/      Self-hosted Nunito woff2

input/               Fotografije radnih listova – privatno, nije u Gitu
documentation/       Dokumentacija (srpski)
tests/               Playwright testovi
```

## Dodavanje nove lekcije

Stavi fotografije u `input/lesson-XXX/`, pokrni `/import-lesson` skill u Claude Code-u. Claude čita fotografije i gradi lekcijsku stranicu.

## Dokumentacija

- [`documentation/architecture.md`](documentation/architecture.md) – kako sajt radi, kako dodati lekciju/komponentu
- [`documentation/components.md`](documentation/components.md) – katalog komponenti sa atributima i primerima
- [`documentation/pedagogy.md`](documentation/pedagogy.md) – Montessori konvencije (boje perli, adaptacije)
- [`documentation/lessons.md`](documentation/lessons.md) – katalog svih lekcija
- [`documentation/changelog.md`](documentation/changelog.md) – šta je promenjeno i kada
- [`documentation/design-guidelines.md`](documentation/design-guidelines.md) – vizuelna i layout pravila

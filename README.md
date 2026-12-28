# www-kurs-javascript

Repozytorium towarzyszące do kursu **[JavaScript w praktyce - kompletny kurs od podstaw](https://radzikow.ski/kursy/javascript/)** na blogu [radzikow.ski](https://radzikow.ski/).

Zawiera pliki startowe ćwiczeń (`exercises/`), rozwiązania wzorcowe (`solutions/`) oraz automatyczne testy (`tests/`) uruchomione i zweryfikowane w środowisku **Node.js 26 LTS** (ECMAScript 2025-2026) z użyciem wbudowanego modułu testowego `node:test` i `linkedom`.

## Linki do kursu

- **Strona główna kursu:** [https://radzikow.ski/kursy/javascript/](https://radzikow.ski/kursy/javascript/)
- **Glosariusz pojęć (48 haseł):** [https://radzikow.ski/kursy/javascript/glosariusz](https://radzikow.ski/kursy/javascript/glosariusz)
- **Zestaw ćwiczeń (Rozdział 30):** [https://radzikow.ski/kursy/javascript/cwiczenia-praktyczne-z-javascript-i-rozwiazania](https://radzikow.ski/kursy/javascript/cwiczenia-praktyczne-z-javascript-i-rozwiazania)

## Wymagania

- Node.js `>= 26.0.0` (natywne `Temporal`, `Set` operations, `Iterator.from()`, `Error.isError()`, `node:test`)
- `npm`

## Instalacja i uruchamianie

```bash
npm install
npm test                # weryfikacja wzorcowych rozwiązań z solutions/
npm run test:exercises  # weryfikacja Twoich rozwiązań z exercises/
npm run check           # uruchomienie testów rozwiązań wzorcowych
```

## Mapa ćwiczeń i rozdziałów kursu

| Katalog | Temat ćwiczenia | Powiązany rozdział |
| --- | --- | --- |
| `01-slugify` | Generator slugów URL z normalizacją `NFD` i obsługą polskich liter `ł`/`Ł` | [R04](https://radzikow.ski/kursy/javascript/lancuchy-znakow-liczby-i-literaly-szablonowe), [R23](https://radzikow.ski/kursy/javascript/wyrazenia-regularne-w-praktyce) |
| `02-group-orders` | Filtrowanie, `Object.groupBy()`, `reduce()` i `toSorted()` | [R09](https://radzikow.ski/kursy/javascript/tablice-metody-niemutujace-map-i-set), [R10](https://radzikow.ski/kursy/javascript/najczestsze-wzorce-tablic-i-praca-z-json) |
| `03-counter-debounce` | Prywatny licznik i `debounce()` oparte na domknięciach | [R07](https://radzikow.ski/kursy/javascript/funkcje-domkniecia-i-zasieg), [R11](https://radzikow.ski/kursy/javascript/domkniecia-wiazanie-this-i-potoki-funkcyjne) |
| `04-diff-tags` | Porównywanie list tagów przez `Set.prototype.difference()` i `intersection()` | [R09](https://radzikow.ski/kursy/javascript/tablice-metody-niemutujace-map-i-set) |
| `05-deep-clone-bookmarks` | Kopia głęboka zagnieżdżonego stanu przez `structuredClone()` | [R08](https://radzikow.ski/kursy/javascript/obiekty-destrukturyzacja-i-structuredclone) |
| `06-config-error` | Własna klasa `ConfigError` z zachowaniem `{ cause }` | [R13](https://radzikow.ski/kursy/javascript/obsluga-bledow-i-wlasne-klasy-bledow) |
| `07-abort-timeout` | Limit czasu operacji asynchronicznych przez `AbortSignal.timeout()` | [R16](https://radzikow.ski/kursy/javascript/wzorce-asynchronicznego-javascript-w-aplikacjach) |
| `08-batch-all-settled` | Podsumowanie partii zadań przez `Promise.allSettled()` | [R15](https://radzikow.ski/kursy/javascript/asynchroniczny-javascript-promise-async-await-i-fetch), [R16](https://radzikow.ski/kursy/javascript/wzorce-asynchronicznego-javascript-w-aplikacjach) |
| `09-update-query` | Bezpieczna aktualizacja i sortowanie parametrów URL przez `URLSearchParams` | [R18](https://radzikow.ski/kursy/javascript/podstawy-date-i-obiektu-window-w-przegladarce), [R27](https://radzikow.ski/kursy/javascript/praktyczna-architektura-dom-i-zdarzen) |
| `10-notes-delegation` | Delegacja zdarzeń na dynamicznej liście notatek (`index.js` + `index.html`) | [R26](https://radzikow.ski/kursy/javascript/praca-z-dom-formularzami-i-localstorage), [R27](https://radzikow.ski/kursy/javascript/praktyczna-architektura-dom-i-zdarzen) |

## Jak pracować z zadaniami

1. Otwórz plik startowy w `exercises/<module>/index.js` i uzupełnij implementację oznaczoną komentarzem `TODO`.
2. Uruchom `npm run test:exercises` (na starcie testy celowo zgłaszają `TODO: implement ...`, a po Twojej implementacji przejdą na zielono).
3. Komenda `npm test` sprawdza wzorcowe rozwiązania w `solutions/`.
4. W razie potrzeby porównaj swój kod z wzorcem w `solutions/<module>/index.js`.
5. Do szybkiego sprawdzania składni zaglądaj do [ściągawki JavaScript (Rozdział 31)](https://radzikow.ski/kursy/javascript/sciagawka-skladni-javascript).

## Szablon CI

Szablon workflow GitHub Actions znajdziesz w [docs/ci.yml.example](./docs/ci.yml.example). Aby aktywować automatyczne testy po wysłaniu zmian, skopiuj go do `.github/workflows/ci.yml`.

## Pytania i uwagi

Zauważyłeś błąd w ćwiczeniu, niejasny opis albo masz pomysł na kolejne zadanie? Pisz śmiało:

- załóż [Issue w tym repozytorium](https://github.com/damadorPL/www-kurs-javascript/issues) (albo podeślij Pull Request),
- albo odezwij się przez [formularz kontaktowy na radzikow.ski](https://radzikow.ski/kontakt) lub na [LinkedIn](https://www.linkedin.com/in/krzysztofr/).

## Autor i współpraca

Cześć, jestem **Krzysztof Radzikowski** i prowadzę [radzikow.ski](https://radzikow.ski/).

Na co dzień pomagam zespołom i firmom w:
- budowaniu i rozwijaniu projektów w JavaScript / TypeScript / Node.js, PHP oraz WordPress / WooCommerce,
- automatyzacji codziennych procesów, integracjach API i praktycznych wdrożeniach AI (serwery MCP, RAG, narzędzia dla programistów),
- technicznym SEO i poukładaniu analityki (GA4, GSC).

Jeśli szukasz wsparcia przy projekcie, audytu albo chcesz pogadać o współpracy B2B - odezwij się przez [formularz kontaktowy na radzikow.ski](https://radzikow.ski/kontakt) lub na [LinkedIn](https://www.linkedin.com/in/krzysztofr/).

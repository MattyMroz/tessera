# Tessera

Biblioteka elementów React (`@mattymroz/tessera`), z której właściciel składa swoje aplikacje i strony bez pisania stylów.
**Właściciel odrzucił 23.12 całą dotychczasową pracę: elementy, specyfikację i oba plany. Niczego nie budujesz, dopóki nie przyjmie nowego planu wersji 0.2.** Punktem wyjścia jest kod w tym folderze (`packages/tessera`, `apps/docs`). Co gdzie leży i co jest niedokończone, mówi `docs/archive.md`. Potem jeden element naraz; następny dopiero, gdy właściciel przyjmie poprzedni. Elementu, który przyjął, nie zmieniasz bez jego zgody. Mapa i komendy niżej opisują odrzuconą gałąź `feat/standards` i czekają na nowy plan.

## Gdzie leży wiedza

- `docs/archive.md`: gałęzie, stan każdej wersji i numery sesji. Czytasz na początku.
- `docs/specification.md`, `docs/plans/`: odrzucone, nie są źródłem prawdy.
- `docs/research/patterns.md`: wzory każdego elementu; przed budową tego elementu.
- `docs/research/old-library.md`: instrukcje dawnej biblioteki. Obowiązuje z nich tylko sekcja „Pułapki”: czytasz ją w całości przed budową elementu, bo te błędy już się zdarzyły. Reszta (przepisy, `usePill`, `--ts-i-*`, plik CSS elementu, nagłówki w kodzie) już nie istnieje.
- `docs/decisions/owner.md`: decyzje właściciela z cytatami; `docs/decisions/log.md`: decyzje techniczne z dowodem.
- `docs/reviews/`: słowa właściciela po oglądaniu na żywo.

## Mapa

- `packages/tessera/src/pillars/`: filary, jedyne miejsce liczb, kolorów i czasów.
- `packages/tessera/src/blocks/`: klocki, wygląd złożony z filarów.
- `packages/tessera/src/components/`: elementy, które importuje aplikacja; bez plików CSS.
- `packages/tessera/src/behavior/`: zachowanie bez wyglądu; `src/theme/`: wybory wyglądu.
- `packages/tessera/test/browser/`: strona testowa bez Next i testy wszystkich elementów; `test/guards/`: strażnicy źródeł.
- `apps/demo/`: demo zbudowane tylko z Tessery, eksport statyczny.
- `.worktrees/`: kopie robocze; zawartość ignoruje git.

## Komendy

```sh
bun run typecheck && bun run build && bun run lint   # typy (TypeScript 7), paczka i demo, linter
bunx vitest run --maxWorkers=6                       # czysta logika i strażnicy źródeł
```

W `packages/tessera`:

```sh
bun run dev                                          # strona testowa: http://localhost:4320/?demo=button/Preview&mode=dark
bunx playwright test src/components/button           # testy jednego elementu, Chromium i WebKit
bunx playwright test                                 # wszystko; długo, uruchamiaj w tle
HARNESS_FROM=dist bunx playwright test               # to samo na zbudowanej paczce, po React Compilerze
bun --conditions=source test/browser/sheet.ts        # arkusz obrazów; bez opcji wypisuje pomoc
```

Dwa przebiegi naraz potrzebują różnych portów (`HARNESS_PORT`), a `HARNESS_WORKERS` ustawia liczbę procesów.

## Reguły

- Testy jednostkowe tylko `bunx vitest run`, nigdy `bun run test`.
- Wysyłka, pull request i merge tylko na wyraźne słowo właściciela, bo repozytorium jest publiczne.
- Commit po każdym kroku, który działa, z jednym scope z listy w `.pre-commit-config.yaml`. Na `main` nic nie trafia inaczej niż przez pull request.
- Subagent w głównym folderze nie wykonuje komend git; piszący dostaje własną kopię z `ship.py worktree`.
- Pliki zmieniasz narzędziami edycji albo `file-replace`, nigdy PowerShellem, bo PowerShell 5.1 psuje polskie znaki.
- Zależności dodajesz przez `bun add` w folderze członka workspace; wspólne wersje stoją w `catalog:` w `package.json`.
- Kod, nazwy, commity i teksty demo są po angielsku, dokumenty w `docs/` i ten plik po polsku.
- Podgląd właściciela stoi na http://localhost:4450. Nie zatrzymujesz go i nie puszczasz na nim testów.
- Każda podjęta decyzja trafia od razu do `docs/decisions/log.md`: co, dlaczego, co odpadło, dowód.

## Środowisko

- Po klonie: `git config --local core.autocrlf false`, `prek install`, `bun install`, a w `packages/tessera` `bunx playwright install chromium webkit`.
- Hook `mdformat` przepisuje Markdown przy commicie: po `git add` puść `prek run` i dodaj pliki jeszcze raz.
- `git worktree remove` na Windows wchodzi w dowiązania i kasuje ich cel; kopie usuwa tylko `ship.py`.
- Typy sprawdza TypeScript 7 (`typescript7`), a TypeScript 6 zostaje tylko dla lintera; nie zamieniaj ich.

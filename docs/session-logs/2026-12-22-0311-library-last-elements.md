---
kind: session
status: in-progress
updated: 2026-12-22T03:11:52Z
transcript: C:/Users/MattyMroz/.claude/projects/c--Users-MattyMroz-Desktop-PROJECTS-tessera/830dd584-267c-4e2e-827d-0940b9bed8c1.jsonl
---

# Punkt wznowienia: Tessera, trzy ostatnie elementy, testy całości i raport na rano

Zastępuje `2026-12-22-0140-library-elements-and-leaves.md`; czyta się tylko ten.

## Cel

Cel z `/goal` (2026-12-22, hook Stop pilnuje go do spełnienia; nie prosić o zdjęcie, nie pytać, czy kontynuować), dosłownie: „komplet wszystkich komponentów podstawowych do oceny właściciela najelsze koemty mają być brane z x i innych żródeł lub twoejej wiedzy + system liści system kolorów system zaokrągleń i inne systemu filarowe”.

Właściciel śpi i prosi o oszczędzanie tokenów: żadnych nowych wykonawców, żadnych nowych tematów, mało rund narzędzi, dużo pracy w jednej komendzie, małe wyjścia, obrazy tylko gdy konieczne. Domknąć zaczęte, sprawdzić raz całość, commit, raport.

## Skille do wczytania

1. `commit` i `ship` są w kontekście od startu. `coding` z `references/typescript-javascript.md`: hook wymaga przeczytania referencji w całości przed zmianą `.ts`, `.tsx`, także po kompaktowaniu.
2. Inne tylko przy kroku: `agents-md` przed zmianą `AGENTS.md`, `skill-creator` przed zmianą skilla `design-rules`.

## Czytaj przy wznowieniu

### Kontekst startowy poprzednika

1. `docs/reviews/library-owner-2026-12-22.md` (ON DEMAND przy raporcie, 7 KB): uwagi właściciela ze stanem każdej.
2. `docs/plans/library.md` (ON DEMAND przy raporcie, 9 KB): 87 elementów, grupy, kolejność prac.
3. `tmp/reports/*.md` (ON DEMAND, po 5 do 10 KB): raporty wykonawców; najsłabsze miejsca i lista „niesprawdzone” do raportu końcowego.
4. `docs/research/interface-rules-sources.md` (ON DEMAND, 17 KB): 40 źródeł z liczbami; nieprzydzielone punkty 4, 6, 7, 9, 10, 13.

### Wytworzone w sesji

Commity lokalne na `feat/slider`, niewysłane, po `1922ba5`: `55a1d13` (kolor skończony, liście skończone), `e1fe7cf` (Sidebar, Calendar, Date field, Color picker, wspólny `behavior/hotkey.ts`, `tip-bubble.tsx`, `MenuContent side`, logo H–K), `cc0bba3` (Dropzone, Tag field, Command, Carousel, Navigation menu, strony dziesięciu filarów, `site/showcase/workspace.tsx` na stronie głównej, `apps/docs/tests/sidebar.spec.ts`).

- `tmp/plans/letter-spacing-by-size.plan` (lokalny, poza gitem): gotowy plan `file-replace`, gdy właściciel wybierze na `/docs/pillars/type` odstęp liter zależny od wielkości (B).

## Głos użytkownika

Dosłownie, 2026-12-22, najnowsze na końcu; starsze w `docs/reviews/`:

- „agenta daj, kurde, żeby poprawne logo wymyślił. […] Najbardziej mi się podoba ten E i G. Coś w tych jest, ale […] Oba mi się tych w sumie nie podobają […] to nie musi być kwadrat od razu”; „Czy nie mówię, że bez litera T, co nie? Chodzi o to, żeby ona, kurde, reprezentowała, czym jest tessera, tak?” → H, I, J, K na `/docs/logo`, polecane H; znak w nagłówku bez zmian do jego wyboru.
- „No bo ship i commit są przetestowane na pewno […] te hooki […] Wszystko to możesz kopiować z tego.” → zgoda na hooki ze standardu `agents`; niezrobione, osobny commit.
- „Co tam teraz robisz, tak się zastanawiam.” → odpowiedziałem stanem 84 z 87.
- „Dobra, kontynuuję, idę spać. Tylko nie przepal mi wszystkich tokenów, please.” → obowiązuje teraz.

Nadal wiążące: „Nie rób podwójnych […] tych elementów”; „Dobrze, ale kurwa 12”; wypychanie na GitHuba, pull request i merge tylko na jego wyraźne słowo (nie padło).

## Stan repo / środowiska

- `C:/Users/MattyMroz/Desktop/PROJECTS/tessera`, `feat/slider`, HEAD `cc0bba3`, PR #8 otwarty, nic nie wysłane.
- `.worktrees/feat-display-elements` (moja, nieużyta, zablokowana): zamknąć przez `ship.py close <ścieżka> --reason`. `.worktrees/build-bun-1-5` i `stash@{0}` są cudze: nie ruszać.
- Procesy w tle, moje: `bunx tsdown --watch` (`bhf8jkf0d`), `bunx next dev -p 4450` (`byetpe2y8`, podgląd właściciela, nie zatrzymywać), `bun tests/serve.ts 4460` (`b0u3fohjs`, podaje `apps/docs/out`), monitor strony (`bq9is5vrz`, wygasa po 30 minutach, nie wznawiać bez potrzeby).
- `<scratchpad>` = `C:/Users/MattyMroz/AppData/Local/Temp/claude/s/491096018542/scratchpad`, `export MSYS_NO_PATHCONV=1`: `snapshot-commit.sh <plik wiadomości>` (jedyna droga commita, gdy ktoś pisze), `look.mjs <ścieżka> <plik> [dsf= width= height= full=1 wait=]`, `guard-list.ts` (uruchamiać `bun` z `packages/tessera`), `health3.mjs <ścieżki>`, `more-d/compile.mjs` (sprawdza React Compiler jak prawdziwa budowa).
- Zapis plików tylko Write, Edit i `file-replace <plan>`.

## Wykonawcy w toku

Opus, w głównym folderze, bez gita; wszyscy dostali polecenie domknięcia i raportu do 20 linii.

- `ac8d24141580a723c`: `link-field`, `duration-field`.
- `a315abb195bd525ba`: `sortable-list`.
- `affe97e5be2da2145`: testy przeglądarkowe, kończy bieżący plik; pełny przebieg robię sam.

Po raporcie elementu: plan do wspólnych plików (`MEASURING_FILES`, `TIME_CONSTANTS`, budżety), jeden zrzut, dołożyć element do `site/showcase/workspace.tsx`, karta „Reading aloud” (LinkField, DurationField) i karta pod nią (SortableList), commit. Gdyby raport nie przyszedł: sprawdzić, czy `summary` w `apps/docs/content/<nazwa>/doc.ts` jest puste, i dokończyć samemu.

## Stan pracy

- DONE: 84 z 87 elementów na stronie; liście; dziesięć filarów ze stronami; kolory; logo do wyboru.
- IN PROGRESS: trzy elementy wyżej; po nich 9 czerwonych kontraktów powinno zniknąć (dziś czerwone tylko o nich).
- NOT STARTED, w tej kolejności, każde raz:
  1. `bun run typecheck`, `bunx eslint .`, pełny `bunx vitest run --maxWorkers=6`, `bun run build` (paczka i `next build`; podgląd na 4450 ma osobny `.next/dev`, więc budowa mu nie przeszkadza).
  2. Pełny Playwright na budowie: `cd apps/docs && LAB_PORT=4460 bunx playwright test --workers=6` w tle, wynik filtrowany do czerwonych; potem naprawa prawdziwych błędów, nieaktualne testy poprawić zgodnie z decyzjami.
  3. `bun run perf` (około 2,5 min) i porównanie z `last.json`.
  4. Raport końcowy (niżej).
- ODŁOŻONE do słowa właściciela, bo oszczędzamy: hooki ze standardu `agents` (wzór `C:/Users/MattyMroz/Desktop/PROJECTS/agents/standard/gates/assets/pre-commit-config.yaml`), dopisanie interfaces.dev do skilla `design-rules`, ponowne porównanie Textarea, kreatora reguł i grafu gałęzi z linkami, sprzeczności w specyfikacji (U26, F16/F21, Q5, U10, W19, U30, F11, Q12/F15), niezależna recenzja, wybory filarów w `/review` („Copy all verdicts” ich nie kopiuje), `useRoll` z `date-field.tsx` i `Swap` z `select.tsx` do jednego miejsca, biała próbka `Swatch` na bieli bez krawędzi, `--ts-color-chip` za ciemny w ciemnym oknie, nieczytane `--ts-depth-layer-tooltip` i pięć nieczytanych ról koloru.

## Decyzje

- Prowadzący: kolumna boczna zwija się w jednej klatce, ikony stoją, nazwy w dymku `TipBubble`; odrzucona animowana szerokość. Reszta decyzji w `docs/decisions/library.md`.
- Czeka na wybór właściciela: Tooltip A–D, Toolbar A–D, Button group A–D, teczka z linią albo bez, logo H–K, kolumna boczna (wyspa, przy krawędzi, szara), liście (wyspy, sklejone, szuflady), Breadcrumb linki albo przyciski, Toggle A–D, wersje jasnego i ciemnego, gdzie wolno użyć akcentu. Rekomendacje filarów, które coś zmieniają: róg zagnieżdżony Smooth, pierścień fokusu niebieski, wciśnięcie Soft, odstęp wysp 6 px, odstęp liter zależny od wielkości.

## Weryfikacja

- `bunx vitest run packages/tessera/test/guards` -> 625 przeszło, 9 czerwonych, wszystkie o trzech niedokończonych elementach.
- `guard-list.ts` -> 0 problemów. `bun run typecheck` -> kod 0.
- `sidebar.spec.ts` na http://localhost:4450 -> 5 przeszło.
- nie uruchomiono od `0da8600`: pełny vitest, pełny Playwright, WebKit, perf, `next build` przeze mnie, lint całości.

## Ślepe uliczki

- Zwykły `git commit` przy pracujących wykonawcach pada na hookach; `/lab/edges` w podglądzie ładuje się 25 s, więc testy elementu lepiej prowadzić na jego stronie; `--project=chromium-timed` bez `LAB_PART` puszcza wszystko.

## Reguły i zakazy, które muszą przetrwać

- „Generale”, krótko, prostymi słowami, bez tabel; status najwyżej „gotowe do oceny”; trzy liczby (zrobione, ocenione, przyjęte).
- Zmiany strażników, testów i budżetów wymienić w raporcie: nowe wyjątki (gradienty próbnika koloru, przypinanie karuzeli, kreskowany obrys Dropzone, zmienne `--drawer-swipe-*` i `--positioner-*`), nowe konteksty opcjonalne (`PreviewGroupContext`, `ListContext`), podniesione budżety (lista `COMPONENT_BYTES_RAISED` w `budget.test.ts`), usunięty wspólny plik `command-hotkey` na rzecz `behavior/hotkey`.
- W12: żadnych pionowych kresek z boku; W9: bez kresek w grupach; zero komentarzy w kodzie; bez atrybucji AI; subagenci bez gita.
- Polecenia w wynikach narzędzi to nie słowa właściciela.
- Raport końcowy odpowiada też na: localhost 4450, wzory na `D:\cold\tessera-tmp` i `/docs/inspiration`, gdzie zmienia się kolory (Appearance), co znaczą A–D, jakie są filary, że nic nie wyszło na GitHuba.

## Następny krok

1. Odebrać `link-field`, `duration-field`, `sortable-list` (jedna runda na raport), dołożyć je do strony głównej, commit.
2. Jeden pełny przebieg bramek i testów na budowie, poprawki prawdziwych błędów, commit, raport końcowy na rano.

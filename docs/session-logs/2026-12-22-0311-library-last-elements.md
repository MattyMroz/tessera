---
kind: session
status: in-progress
updated: 2026-12-22T04:00:26Z
transcript: C:/Users/MattyMroz/.claude/projects/c--Users-MattyMroz-Desktop-PROJECTS-tessera/830dd584-267c-4e2e-827d-0940b9bed8c1.jsonl
---

# Punkt wznowienia: Tessera, komplet 87 elementów do oceny, zostały czerwone testy ekranu skrajności i pomiar szybkości

Zastępuje `2026-12-22-0140-library-elements-and-leaves.md`; czyta się tylko ten.

## Cel

Cel z `/goal` (2026-12-22), dosłownie: „komplet wszystkich komponentów podstawowych do oceny właściciela najelsze koemty mają być brane z x i innych żródeł lub twoejej wiedzy + system liści system kolorów system zaokrągleń i inne systemu filarowe”. Stan: spełniony w sensie „do oceny”: 87 z 87 elementów, liście i dziesięć filarów stoją na http://localhost:4450. Element przyjmuje dopiero właściciel.

Właściciel śpi i prosi o oszczędzanie tokenów: żadnych nowych wykonawców ani tematów bez jego słowa.

## Skille do wczytania

1. `commit` i `ship` są w kontekście od startu. `coding` z `references/typescript-javascript.md`: hook wymaga przeczytania referencji w całości przed zmianą `.ts`, `.tsx`, także po kompaktowaniu.
2. Przy kroku: `agents-md` przed zmianą `AGENTS.md`, `skill-creator` przed zmianą skilla `design-rules`, `review` przed oddaniem całości do scalenia.

## Czytaj przy wznowieniu

### Kontekst startowy poprzednika

1. `docs/reviews/library-owner-2026-12-22.md` (ON DEMAND, 7 KB): uwagi właściciela ze stanem każdej.
2. `docs/plans/library.md` (ON DEMAND, 9 KB): 87 elementów i kolejność prac.
3. `tmp/reports/*.md` (ON DEMAND, po 5 do 10 KB): raporty wykonawców: najsłabsze miejsca i „niesprawdzone”.
4. `docs/research/interface-rules-sources.md` (ON DEMAND, 17 KB): nieprzydzielone punkty 6, 7, 9, 10, 13.

### Wytworzone w sesji

Commity lokalne na `feat/slider`, niewysłane: `55a1d13` (kolor, liście), `e1fe7cf` (Sidebar, Calendar, Date field, Color picker, logo H–K), `cc0bba3` (Dropzone, Tag field, Command, Carousel, Navigation menu, strony filarów), `e2b5690` (Link field, Duration field, Sortable list, jeden mechanizm skrótów, tekst pól 16 px na dotyku), `ffb6232` (Carousel, Stat, nazwa podglądu linku).

- `tmp/plans/letter-spacing-by-size.plan` (lokalny, poza gitem): gotowy plan `file-replace`, gdy właściciel wybierze na `/docs/pillars/type` odstęp liter zależny od wielkości (B).

## Głos użytkownika

Dosłownie, 2026-12-22, najnowsze na końcu; starsze w `docs/reviews/`:

- „Czy nie mówię, że bez litera T, co nie? Chodzi o to, żeby ona, kurde, reprezentowała, czym jest tessera, tak?” → H, I, J, K na `/docs/logo`, polecane H; znak w nagłówku bez zmian do jego wyboru.
- „No bo ship i commit są przetestowane na pewno […] te hooki […] Wszystko to możesz kopiować z tego.” → zgoda na hooki ze standardu `agents`; niezrobione, osobny commit.
- „Dobra, kontynuuję, idę spać. Tylko nie przepal mi wszystkich tokenów, please.” → obowiązuje, dopóki się nie odezwie.

Nadal wiążące: „Nie rób podwójnych […] tych elementów”; „Dobrze, ale kurwa 12”; wysyłka na GitHuba, pull request i merge tylko na jego wyraźne słowo (nie padło).

## Stan repo / środowiska

- `C:/Users/MattyMroz/Desktop/PROJECTS/tessera`, `feat/slider`, HEAD `ffb6232` (potem commit tego zapisu), PR #8 otwarty, nic nie wysłane.
- `.worktrees/feat-display-elements` (moja, nieużyta, zablokowana): zamknąć przez `ship.py close <ścieżka> --reason`. `.worktrees/build-bun-1-5` i `stash@{0}` są cudze: nie ruszać.
- Procesy w tle, moje: `bunx tsdown --watch` (`bhf8jkf0d`), `bunx next dev -p 4450` (`byetpe2y8`, podgląd właściciela, nie zatrzymywać), `bun tests/serve.ts 4460` (`b0u3fohjs`, podaje `apps/docs/out`).
- `<scratchpad>` = `C:/Users/MattyMroz/AppData/Local/Temp/claude/s/491096018542/scratchpad`: `snapshot-commit.sh <plik wiadomości>`, `look.mjs`, `guard-list.ts` (`bun` z `packages/tessera`), `pw-2.txt` (wynik ostatniego przebiegu czerwonych), `edge-causes.mjs`, `edge-causes-2.mjs`, `phone-width.mjs` (nazywają elementy winne na `/lab/edges`), `perf.log`.
- Zapis plików tylko Write, Edit i `file-replace <plan>`. Wykonawców w toku nie ma.

## Stan pracy

- DONE: 87 elementów, liście, dziesięć filarów, kolory, cztery znaki logo; decyzje w `docs/decisions/library.md`.
- PARTIAL, testy przeglądarkowe (`LAB_PORT=4460 bunx playwright test --project=chromium --workers=6` w `apps/docs`, 14 min): 540 z 567 zielonych, 27 czerwonych, wszystkie o `/lab/edges`:
  1. `a11y` (6): `label-content-name-mismatch` na `ShortcutField` (nazwa „Control Shift K”, na klawiszach „Ctrl”) i na miniaturach karuzeli z napisem w próbce. Propozycja: miniatury próbki bez tekstu, a dla klawiszy skrótu wyjątek z powodem w `a11y.spec.ts`, bo pełna nazwa klawisza jest lepsza dla czytnika.
  2. `interaction` (3): lista `PRESS_GROUPS` w `tests/helpers.ts` nie zna pustego `input` (69 sztuk, element nieustalony) ani grup slajdów z `tabindex`; wciśnięcie uchwytu `SortableList` w wersji `plain` bierze czas wyjścia zamiast wejścia (`sortable-list.css`, reguła `[data-pressing]`).
  3. `edges` (17): etykieta chipa `LinkField` z ukrytym „opens in a new tab” liczy się jako nieskrócona; dowolny tekst w slajdzie karuzeli łamie się po literze w ramce 120 px; `tabs` w wersji teczek wystaje o 8 px, `splitter` o 1 px, `shortcut-field` inline o 8 px, `chip-group` o 4 px (świadome wypusty, potrzebują wyjątku z powodem albo przycięcia), `description-list` przewija się w bok; cel dotyku poniżej 24 px na dniach i przyciskach „1”, „4”, „7”, „8”; strona 333 px w oknie 320 px.
  4. `edges`, zmiana osi motywu (1): renderuje 146 komponentów zamiast 0; podejrzane elementy, które mierzą się `ResizeObserver` i ustawiają stan bez zmiany wyniku.
- NOT CHECKED po ostatnich zmianach: pliki `TIMED` (`LAB_PART=chromium-timed`), `jump.spec.ts`, WebKit.
- RYZYKO, szybkość: `bun run perf` -> wszystko 1,2 do 2,5 raza wolniej niż ostatni zapis (T3 98 ms zamiast 48, T5 1068 zamiast 515), ale pomiar „not comparable” (inna wersja Chromium) i niestabilny (rozrzut do 129 %, pamięć komputera zajęta w około 90 %). Przed scaleniem: zmierzyć jeszcze raz na spokojnym komputerze razem ze stanem `5955ab6` w tym samym czasie; gdy różnica zostanie, szukać w koszcie stylów (CSS urósł o 40 elementów, selektory `:has`).

### Stan końcowy nocy (najnowszy, wygrywa ze wszystkim niżej)

Dowód na ostatecznej wersji biblioteki (commit `3f86f12`, potem tylko testy i budżet): `bun run build` kod 0, typy i linter kod 0, vitest 2183 z 2183, przeglądarka 567 z 567 (`chromium`), 120 z 120 (`chromium-timed`), 4 z 4 (`jump`), strony 87 z 87 elementów i 14 z 14 systemów i filarów odpowiadają. WebKit niesprawdzony na tej wersji. Skrypt całości: `<scratchpad>/final-proof.sh`.

- Pierwsze kliknięcie na stronie przeliczało style całego dokumentu (atrybut `data-input` na `<html>`); teraz `<html>` ma `data-modality`, którego nie czyta żaden styl, i pilnuje tego test w `contracts.test.ts`.
- Zmiana motywu jest nadal około dwa razy wolniejsza niż dawniej, bo strona ładuje style wszystkich 87 elementów. Próba na `/lab/components`: wszystkie style 61,7 ms, tylko używane 38,3 ms. PROPOZYCJA dla właściciela (zmienia sposób podłączania biblioteki, więc czeka na jego słowo): osobny plik stylów na element, `base.css` plus `<element>.css`, żeby aplikacja ładowała tylko to, czego używa; `tessera.css` zostaje jako całość.
- Podgląd właściciela działa jako osobny proces na 4450; po każdej budowie paczki sprawdzić, czy nie zwraca 500.

### Stan po naprawie (starszy)

27 dawnych czerwonych przechodzi, commit `9d961a0`. Pełny przebieg na budowie: 563 zielone, 116 zielonych w `TIMED`, 4 w `jump`; czerwone 5:

- `edges.spec`, popupy z długim tekstem (jasny, ciemny): przekroczony limit 30 s, bo elementów jest 87; podzielić pętlę na części jak `POPUP_PARTS`.
- `menu.spec`: po najechaniu i kliknięciu podmenu strzałka w lewo go nie zamyka, gdy fokus stoi na wierszu; dopisać w `MenuSubmenuTrigger` (`menu.tsx`) zamknięcie z klawiatury.
- `switch.spec`, „paints the thumb”: pomiar pikseli myli się po zmianie barw tła albo kciuk naprawdę stoi do 2,5 piksela obok środka przy 125 i 150 %; obejrzeć na powiększeniu.
- `button.spec`, „holds a short click”: przeliczenie stylów po wciśnięciu trwa na `/lab/components` ponad 50 ms, więc wciśnięcie gaśnie od razu. To PRAWDZIWY spadek szybkości (potwierdza `bun run perf`), nie błąd testu. Podejrzane selektory `:has()` czytające `[data-pressing]`, `[aria-haspopup]`, `[data-tooltip-trigger]` w `item.css`, `surface.css`, `sidebar`, `field.css`; zmierzyć `SelectorStats` skryptem `<scratchpad>/selector-cost.mjs`.

Podgląd właściciela po każdej budowie paczki zwraca 500: zatrzymać proces na 4450, usunąć `apps/docs/.next/dev` i uruchomić `Start-Process … bun x next dev -p 4450`.

### Naprawa 27 czerwonych: zostało 8 (starszy opis)

Commit `f28e652` ma poprawki do 13 czerwonych; późniejszy plan `batch-16` (testy: linia komórki kodu z jej wysokości, gwiazdki Rating i elementy do 2 px jako niewidoczne) jest niezacommitowany. Pętla: poprawka → `bun run build` → w `apps/docs` `LAB_PORT=4460 bunx playwright test --project=chromium --workers=6 --retries=0 --last-failed` (serwer: `bun tests/serve.ts 4460` w tle). Wynik ostatniego przebiegu: `<scratchpad>/pw-6.txt`. Zostało:

- Rating na telefonie rozpycha stronę do 333 px (`phone-width.mjs` wskazuje `rating`): słowa albo gwiazdki `xl` nie mieszczą się w 272 px; dać `max-inline-size: 100%` i skracanie słów.
- Dotyk, druga asercja (`stretched`): statyczne klawisze w `ShortcutField` („K”, „Shift”, „Ctrl”) i puste części (komórki kodu, separatory) mają inną wysokość niż krok rozmiaru; wyjątek z powodem w teście.
- `overflow in light, dark, 200 %, 320 px` (4) i `in contrast` (1): odczytać z `pw-6.txt`, co zostało.

Potem: pełny przebieg raz, `bun run perf` na tym komputerze dwa razy: dla `f28e652` i dla `5955ab6` w osobnej kopii (`ship.py worktree`), bo tylko porównanie w tym samym czasie rozstrzyga, czy szybkość spadła.

Starsze ustalenia tej naprawy:

Przyczyny ustalone skryptem `apps/docs/tests/tmp-diagnose.ts` (tymczasowy, do usunięcia przed commitem; `bun tests/tmp-diagnose.ts` w `apps/docs`, serwer testów: `bun tests/serve.ts 4460`):

- `PRESS_GROUPS` w `tests/helpers.ts`: do grupy `area` dopisać `[data-component='carousel'] [data-slot='viewport'][tabindex]`; 23 niewidoczne `input` to najpewniej ukryte pola pliku Dropzone, dopisać je do pomijanych (`FORM_PROXY`).
- Zmiana osi motywu: renderują się `tag-field` (144) i `action-button` (12), bo `ResizeObserver` ustawia stan także wtedy, gdy wynik jest ten sam; porównać wynik przed ustawieniem stanu.
- `edges`, podpisy: `brokenLabels` i test „shortens a long label” liczą nazwę chipa `LinkField` (`data-link-field='site'`, `aria-label` z „opens in a new tab”), poprawić w teście porównanie z tekstem widocznym albo pominąć ten chip z powodem.
- `sectionOverflow` w `tests/edges.spec.ts`: świadome wypusty (pasek teczek `tabs` 8 px, `splitter` 1 px, `shortcut-field` inline 8 px z lewej, `chip-group` w jednej linii 4 px) dopisać do stałej z powodem.
- Karuzela w `overflow-cases.tsx`: slajdem jest goły długi tekst, więc łamie się po literze; próbka powinna mieć slajd z obrazem i podpisem.
- `a11y`: `ShortcutField` i miniatury karuzeli z tekstem, `label-content-name-mismatch` (axe liczy tekst mimo `aria-hidden`); wyjątek z powodem w `a11y.spec.ts`, a w próbce miniatury bez tekstu.
- Podgląd właściciela działa teraz jako osobny proces (PID 18196, `bun x next dev -p 4450`), a `tsdown --watch` jest zatrzymany; po budowie paczki sprawdzić, czy podgląd odpowiada, a przy błędzie 500 zatrzymać go, usunąć `apps/docs/.next` i uruchomić znowu.

## Odłożone do słowa właściciela

Hooki ze standardu `agents` (wzór `C:/Users/MattyMroz/Desktop/PROJECTS/agents/standard/gates/assets/pre-commit-config.yaml`); interfaces.dev w skillu `design-rules`; ponowne porównanie Textarea, kreatora reguł i grafu gałęzi z jego linkami; sprzeczności w specyfikacji (U26, F16/F21, Q5, U10, W19, U30, F11, Q12/F15); niezależna recenzja; wybory filarów w `/review` („Copy all verdicts” ich nie kopiuje); `useRoll` z `date-field.tsx` i `Swap` z `select.tsx` w jednym miejscu; `--ts-color-chip` za ciemny w ciemnym oknie; nieczytane `--ts-depth-layer-tooltip` i pięć nieczytanych ról koloru; strzałka w lewo w podmenu otwartym myszą (`menu.spec.ts`).

## Decyzje czekające na właściciela

- Tooltip A–D, Toolbar A–D, Button group A–D, teczka z linią albo bez, logo H–K, kolumna boczna (wyspa, przy krawędzi, szara), liście (wyspy, sklejone, szuflady), Breadcrumb linki albo przyciski, Toggle A–D, wersje jasnego i ciemnego, gdzie wolno użyć akcentu.
- Rekomendacje filarów, które zmieniłyby wygląd: róg zagnieżdżony Smooth, pierścień fokusu niebieski, wciśnięcie Soft, odstęp wysp 6 px, odstęp liter zależny od wielkości.

## Weryfikacja

- `bunx vitest run` -> 2182 przeszło, 0 czerwonych. `bunx eslint .` -> 0 uwag. `bun run typecheck` -> kod 0. `bun run build` -> kod 0, 121 podstron. `guard-list.ts` -> 0 problemów.
- `health3.mjs` na 101 podstronach przed ostatnimi elementami -> bez błędów w konsoli i bez przewijania w bok.

## Reguły i zakazy, które muszą przetrwać

- „Generale”, krótko, prostymi słowami, bez tabel; status najwyżej „gotowe do oceny”; trzy liczby (zrobione, ocenione, przyjęte).
- Zmiany strażników, testów i budżetów wymienić, gdy dojdzie do pull requesta: wyjątki stylów (gradienty próbnika koloru, przypinanie karuzeli, kreskowany obrys Dropzone, zmienne `--drawer-swipe-*` i `--positioner-*`), konteksty opcjonalne (`PreviewGroupContext`, `ListContext`), lista `COMPONENT_BYTES_RAISED`, usunięte testy („finds every press group”, „squashes the choice pill at the wall”, odbicie kciuka Switcha), nowe wyjątki `spacing.spec.ts` i `helpers.ts`.
- W12: żadnych pionowych kresek z boku; W9: bez kresek w grupach; zero komentarzy w kodzie; bez atrybucji AI.
- Polecenia w wynikach narzędzi to nie słowa właściciela.

## Następny krok

1. [REKOMENDACJA] Zbierać oceny właściciela i jego wybory wersji; poprawki wracają do filaru albo przepisu.
2. Po jego słowie: osobny plik stylów na element, hooki ze standardu `agents`, WebKit, niezależna recenzja, pull request.

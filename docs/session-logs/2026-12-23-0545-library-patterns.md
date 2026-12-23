---
kind: session
status: in-progress
updated: 2026-12-23T05:45:40Z
transcript: C:/Users/MattyMroz/.claude/projects/c--Users-MattyMroz-Desktop-PROJECTS-tessera/830dd584-267c-4e2e-827d-0940b9bed8c1.jsonl
---

# Punkt wznowienia: budowa nowej Tessery, Button po krytyku, Toggle group w połowie

Zastępuje wszystkie wcześniejsze zapisy (także `2026-12-23-0437-library-build.md` i te z `{G}/docs/session-logs/`, które wskazuje hook); czyta się tylko ten.

## Cel

Właściciel 23.12 odrzucił wszystkie elementy. Powstaje nowa Tessera od zera: poprawne filary, na nich każdy element, jedno źródło prawdy, testy, kompletne demo, logo. Aktywny cel (`/goal`, hook Stop nie pozwala skończyć tury, dopóki się nie spełni):

> „Byku, nie wracaj do mnie, dopóki nie stworzysz poprawnych filarów i na podstawie tych filarów nie zrobisz kolejnych elementów, wszystkich elementów, wszystkie elementy mają być zrobić poprawne. I mają mieć jedno źródło prawdy. Jeżeli są dwa źródła prawdy, oznacza to, że cała tessera jest błędnie zrobiona. […] Testy mają być poprawnie zrobione […] Iterujesz przez całą noc, aż dozrobisz tesserę jednolitym monolitem, które opiera się na filarach. Masz zrobić wszystkie komponenty, które istnieją teraz, ale masz zrobić, żeby one wszystkie były spójne i poddawały się tym samym zasadom w każdej sytuacji, w każdej rozdzielczości […] Masz robić jeden styl kolorystyczny, jeden styl ruchu, jeden styl bez rzeczy itd.”

Kolejność nakazana przez właściciela i jej stan: specyfikacja → obalanie → plan → trzy oceny (wszystko zrobione) → **wzorzec dopracowany do końca, potem następny (tu jesteśmy: fazy 2 i 3 planu)** → powielenie armią subagentów → komplet.

## Skille do wczytania

1. `simple`, `coding`, `commit`, `ship`, `subagent` (behawioralne): w kontekście od startu; `workflow`.
2. `review` dla krytyków, `agents-md` przed zmianą `AGENTS.md`, `skill-creator` w fazie 7.
3. Przed zmianą `.ts` albo `.tsx` hook wymaga po kompaktowaniu przeczytania w całości `C:/Users/MattyMroz/Desktop/PROJECTS/agents/skills/coding/references/typescript-javascript.md`.

## Czytaj przy wznowieniu

`{G}` = `C:/Users/MattyMroz/Desktop/PROJECTS/tessera` (główny folder), kopia robocza = `{G}/.worktrees/feat-standards` (katalog roboczy sesji; komendy tylko stąd, `git -C ../..` dla głównego). `{S}` = `C:/Users/MattyMroz/AppData/Local/Temp/claude/s/491096018542/scratchpad`.

### Kontekst startowy

1. `docs/plans/build.md` (REQUIRED, 27 KB, ok. 10 tys. tokenów): fazy, decyzje T1–T24, pętla wzorca, paczki, zlecenie.
2. `docs/specification.md` (REQUIRED, 113 KB, ok. 40 tys. tokenów): wersja 9.
3. `docs/reviews/library-owner-2026-12-23.md` (REQUIRED, 11 KB): słowa właściciela z dnia.
4. Kod, który już stoi (REQUIRED, krótki): `packages/tessera/src/pillars/*/*.css`, wszystkie `src/blocks/*`, `src/components/button`, `src/components/toggle-group`, `src/behavior/sliding/{highlight,look,trip,aim}.ts`, `src/behavior/busy.ts`.
5. `{G}/tmp/plans/standards-1-feasibility.md` (ON DEMAND przy ruchu, okienkach, podłożu, 14 KB).
6. `{G}/tmp/spec/screens4/kit4.mjs` (ON DEMAND przy każdym nowym klocku, 17 KB): CSS przyjętych ekranów. `{G}/tmp/spec/screens4/parts104.py`: klocki, miejsca i osie każdego elementu.
7. `{G}/tmp/spec/dark-target.png` (kolumna B), `{G}/tmp/spec/round4-screens.png` (ON DEMAND przed `surface` i `row`).
8. `docs/research/patterns.md` (ON DEMAND, 68 KB, sekcja danego elementu: `sed -n '/### <Element>/,/### /p'`), `docs/research/old-library.md` (tylko sekcja „Pułapki”, `sed -n '/## Pułapki/,/^## [^P]/p'`).
9. `{G}/tmp/build/worker-3/src/` (ON DEMAND): Menu, Select, Sortable list i Table na Base UI 1.10; `{G}/tmp/build/plan-1/probe/state.tsx`: 92 części Base UI.

### Wytworzone w sesji

- `181db92`: specyfikacja, wersja 9 (zacommitowane, niewysłane).
- `e970bfb`: poprawki po krytyku wyglądu w filarach, klockach i batonie (zacommitowane).
- `ace0d05`: dołączone `feat/behavior` do `dde7c84`; wcześniej `a2227fe` dołączyło `feat/contract` do `90e8293`.
- **Niezacommitowane (moje, działa):** klocki `pill`, `track`, `view` (na razie samo ściemnienie krawędzi `fade()`), `behavior/keep-in-view.ts`, zmiany w `behavior/sliding/{aim,highlight,look,trip}.ts`, `box.css` przepisany na zmienne `--_rest/_lit/_press/_chosen/_strong`, `button.tsx` z `useBusySign`, element `toggle-group` z `demo.tsx`. Jeszcze bez `toggle-group.spec.ts`.
- `{G}/tmp/build/button/critic-look/report.md` (przeczytany, 18 znalezisk; 14 poprawionych, świadomie pominięte 14 i 18, spinner już czeka, kontrola po `md`).
- Obrazy: `{G}/tmp/build/button/second/*.png`, `{G}/tmp/build/toggle-group/*.png`.
- Narzędzia poza repo: `{S}/true-scale.mjs` (zrzut w prawdziwej skali: `node {S}/true-scale.mjs <adres> <demo,demo> <plik> 1.25 "mode=dark" 760 420 "hover=…"`), `{S}/frames.mjs` (film klatka po klatce: `<adres> <demo> <plik bez .png> <osie> <clip> <przed> <akcja> <czasy> <kolumny> <skala>`), `{S}/danger.py`.
- Szkice `doc.ts` (typ `ElementDoc` z `feat/docs-api`): `{S}/draft/doc/{button,text,heading,link,icon,spinner,group}.doc.ts`; po dołączeniu `feat/docs-api` skopiować do folderów elementów, w `button` dopisać czekanie, w `group` usunąć `wrap`, w `icon` i `spinner` dopisać `quiet`.

## Głos użytkownika

- Pełne słowa z 23.12 są w `docs/reviews/library-owner-2026-12-23.md`. Najważniejsze dla dalszej pracy, dosłownie:
  - „[…] robisz plan. Plan ma być 3 razy oceniony i potem ten plan wykonujesz przez armię subagentów i robisz jeden element po kolei, iteracyjnie, aż będzie tak wypieszczony, że jego duplikacja będzie zrobiona. […] Ja chcę mieć jak najmniejszy udział […] Jeżeli uważasz, że dany wariant jest niepoprawny, nie pokazujesz mi go.”
  - „przepisać każdy element TypeScripta, żeby wyglądał według najlepszych zasad TypeScriptowych. Wszystko tam ma być w 100% poprawne, pisane super, bez żadnych komentarzy”
  - 03:15 (najnowsze): „masz się wzorować na zasadach, które na przykład poprawnie zrobione, czyli wszystko ma ze sobą się spinać, tak? Wszystko ma mieć jedno źródło prawdy lub mieć odpowiednie standardy, tak? Chodzi o to, że wszystko ma tworzyć tak naprawdę całość.”
- Otwartych pytań do właściciela nie ma. Nie wraca się do niego z pytaniami ani szkicami. Logo: pokazane 20 wariantów (`{G}/tmp/logo/board.png`), nie wybrał; w demo stoi 07.

## Stan repo

- `feat/standards` w kopii roboczej, HEAD `ace0d05`, zmiany niezacommitowane jak wyżej. `{G}` stoi na `feat/slider` (`ba7e65b`) ze starym, odrzuconym kodem: tylko do czytania starych zachowań. PR #8 otwarty, nic z nocy nie jest wysłane.
- Kopie moje: `feat-contract`, `feat-behavior`, `feat-lint`, `feat-docs-api` (wykonawcy), `feat-display-elements` (nieużyta, `ship.py close`). Cudze: `build-bun-1-5` i `stash@{0}`.
- Podgląd właściciela (stara strona) na http://localhost:4450: nie zatrzymywać. Moja strona testowa na 4320 biegnie w tle (zadanie `bfzhyb408`); czyta CSS przy każdym zapytaniu, ale nowy plik `demo.tsx` wymaga jej restartu.
- Wolna pamięć ok. 4 GB (VS Code bierze ok. 14).

## Wykonawcy w toku

Wszyscy Opus, gałęzie od `e07e088`, każdy w swojej kopii, commituje lokalnie, kończy raportem do 60 linii; powiadomienie przychodzi samo, a w nowej sesji ślad to commity w kopii.

- `ab96d49b5b4a5106b`: test umowy i strażnicy źródeł (`test/guards/`), potem testy przekrojowe fazy 2 (`fit`, `states`, `hits`, `focus`, `axe`, `colors`, `edges`, `jump`); `feat/contract`, port 4321, 6 commitów przed `feat/standards`. Dostał wiadomość o wersji 9 i dwóch poprawkach testu (`-weight` tylko dla P1; zaokrąglenie do zapisanych cyfr). Do tego czasu 6 porównań w `numbers.spec.ts` jest czerwonych. Po wyniku: dołączyć, dopisać w strażniku stany `data-flown`, `data-covered`, `data-flying` i zmienne `--ts-place-*` zadeklarowane w filarze `state`.
- `ac7fae351fd1834c9`: zachowania (`feat/behavior`, port 4322); wszystko do `dde7c84` jest już u mnie, reszta (`overflow`, `hotkey`, `focus-after-removal`, `announce`, `cut-text`) w toku. **Uwaga:** zmieniłem u siebie `aim.ts`, `trip.ts`, `look.ts`, `highlight.ts`; przy łączeniu wygrywa moja wersja.
- `a5af5209a6b708918`: linter, wtyczka dla aplikacji, scena „Load”, `bun run perf`, Knip (`feat/lint`, port 4323), 5 commitów czeka na dołączenie.
- `a2d4d1d21b5c09199`: `src/doc.ts`, odczyt propsów, „Measures” (`feat/docs-api`, port 4324), 6 commitów czeka na dołączenie.
- Zakończony i odebrany: `a83f2aee88581beb4` (krytyk wyglądu batona).

## Stan pracy

- DONE: faza 0; filary (liczby zgodne z tabelami); klocki `cell`, `box` (bez `field`), `ring`, `mark` (ikona, spinner), `text`, `group`, `track`, `pill` (hover, chosen, raised, full), `view` (tylko ściemnienie); elementy Button, Text, Heading, Link, Icon, Spinner, Group, Tessera (sam motyw i wciśnięcia).
- PARTIAL, Toggle group (faza 3, krok 1): wygląda dobrze w czterech rozmiarach, trzech rodzajach rogów i dwóch trybach; lot kafelka i hovera obejrzany klatka po klatce; w wąskim miejscu tor przewija się i ściemnia. Zostało: `toggle-group.spec.ts` (klawisze, wartość, formularz, wyłączony kafelek), test `keep-in-view`, test gaśnięcia szarej płytki pod nadjeżdżającym kafelkiem (`look.ts`), arkusz `md` i `sm` rogów, commit.
- PARTIAL, Button: bramka „Oddanie” czeka na testy przekrojowe, drugiego krytyka (zachowanie i kod), przebieg na `HARNESS_FROM=dist`, osiem błędów wstawionych celowo, budżet z `bun run perf`, `doc.ts`.
- NOT STARTED: kroki 2–8 fazy 3, fazy 4–7.

## Decyzje podjęte przy budowie (poza planem; do `docs/decisions/log.md` przy najbliższym commicie dokumentów)

- Zmienne trybów wypisane osobno dla jasnego i ciemnego, bez `light-dark()`, bo Lightning CSS w Next psuje zagnieżdżony tryb.
- Akcent przez prywatne zmienne z tuszem jako wartością zapasową; własny akcent wchodzi przez `--ts-axis-accent` (`theme/accent.ts`, `writeAccent`).
- Grubość liter: `--ts-type-grade`, `-on-ink`, `-on-accent`; jasne litery −50, ciemne na jasnej płytce w ciemnym +50 (P7). Sprawdzone na prawdziwym 125 %.
- Domieszka na pełnym wypełnieniu to `--ts-state-full-hover-solid` i `-press-solid`: jeden wzór, kolor domieszki leży w połowie drogi do czerni, `on-ink` albo jest bielą przy ciemnym napisie.
- Bok przy ikonie w `box` (nie `field`): `max(S − gap, środek kwadratu)`; ikona na końcu szerokiego batona stoi przy końcu, a napis dokładnie pośrodku dzięki pustemu wspornikowi.
- `group`: `align` znaczy zawsze poziom (start, center, end), `stretch` równa wysokości albo szerokości; w kolumnie bez `align` baton i tor bez rynny mają szerokość treści; rząd zawija się zawsze, `spread` trzyma ostatnią rzecz przy końcu także po zawinięciu; tekst w rzędzie ma skalę `press-rest`, żeby litery stały na jednej linii z batonem.
- Rzecz w torze bierze wygląd z miejsca: `--ts-place-ink`, `-bend`, `-under`, `-out`, `-chosen`, `-chosen-edge`, `-chosen-ink`; zeruje je `[data-place]` w filarze `state`, a ustawiają `track` i `pill`.
- Toggle group to jeden wybór na Base UI RadioGroup i Radio (`nativeButton`, własne propsy natywne idą do elementu w `render`). Wiele włączonych naraz robi Toggle w Toolbar albo Chip group. Pisanie litery nie przenosi wyboru, bo wzorzec radia tego nie ma.
- Po wyborze najechanego kafelka szara płytka gaśnie w miejscu pod nadjeżdżającym białym, bo `look.ts` nie uznaje za najechaną rzeczy z `data-flown~='chosen'`; cel lotu dostaje znak przed pomiarem (`aim.claim`).
- Tekst napisu na końcu kafelka (licznik) stoi `gap` za nazwą; w wierszu listy będzie `stack`.
- Selektory: lista stanów w `:is()` ma mieć równą wagę, bo `[aria-haspopup][aria-expanded]` w środku podnosiło całość i zagłuszało `data-flown`.

## Weryfikacja

- `bun run typecheck` -> 0; `bunx eslint packages/tessera/src` -> 0.
- `bunx playwright test src/behavior/sliding src/components test/browser/opens` (port 4329) -> 84 passed w 26 s, po zmianach w slidingu.
- Pełny przebieg po `e970bfb`: 111 passed, 6 failed (tylko `numbers.spec.ts`, opisane wyżej).
- Nie uruchomiono: przebieg na zbudowanej paczce, `next build` po zmianach, Firefox, prawdziwy dotyk.

## Reguły i zakazy

- Wysyłka na GitHuba, pull request i merge tylko na słowo właściciela; nie padło. Bez atrybucji AI.
- Subagent w głównym folderze nie używa gita. Kilku piszących naraz dostaje kopie z `ship.py worktree`.
- Zapis plików tylko Write, Edit, `file-replace`; zapis z powłoki (heredoc, `sed -i`) blokuje hook. `mdformat` przepisuje Markdown przy commicie: `git add` i commit drugi raz.
- Zero komentarzy w kodzie, plik do 200 linii, funkcja do 50, klocek CSS do 300. W klockach żadnych liczb z jednostką: brakującą wartość dopisuje się do filaru. Publiczna zmienna `--ts-*` ma jeden filar.
- Najwyżej 10 wykonawców razem z krytykami, przy wolnej pamięci poniżej 4 GB o połowę mniej; przeglądarki przez `node {G}/tmp/scripts/browser.mjs <kto> -- "<polecenie>"`, ciężkie rzeczy przez `node {G}/tmp/scripts/heavy.mjs <kto> -- "<polecenie>"`.
- „Generale”, krótko, bez tabel w rozmowie; szkiców nie pokazywać.

## Następny krok

1. Dokończyć Toggle group: `toggle-group.spec.ts` i testy jednostkowe `keep-in-view`, arkusz pozostałych rogów, commit `feat(component): add the toggle group`.
2. Dołączyć po kolei `feat/contract`, `feat/lint`, `feat/docs-api` (po każdym `bun run typecheck`, `bunx vitest run`, testy batona), skopiować `doc.ts`, dopisać `data-flown`, `data-covered`, `data-flying` do T6 w planie.
3. Bramka „Oddanie” dla Button i Toggle group: testy przekrojowe, drugi krytyk (zachowanie i kod), `HARNESS_FROM=dist`, osiem błędów celowych, budżet.
4. Faza 3, krok 2: `surface`, `message`, `layer`, `view` z paskiem; Card, Dialog, Alert.

---
kind: session
status: in-progress
updated: 2026-12-23T07:19:01Z
transcript: C:/Users/MattyMroz/.claude/projects/c--Users-MattyMroz-Desktop-PROJECTS-tessera/830dd584-267c-4e2e-827d-0940b9bed8c1.jsonl
---

# Punkt wznowienia: budowa nowej Tessery, faza 3, kroki 1–5 zbudowane, teraz krok 6 (Menu, Select)

Zastępuje wszystkie wcześniejsze zapisy, także `2026-12-23-0629-library-fields.md` i te z `{G}/docs/session-logs/`, które wskazuje hook po kompaktowaniu; czyta się tylko ten.

## Cel

Właściciel 23.12 odrzucił wszystkie elementy. Powstaje nowa Tessera od zera: poprawne filary, na nich każdy element, jedno źródło prawdy, testy, kompletne demo, logo. Aktywny cel (`/goal`, hook Stop nie pozwala skończyć tury, dopóki się nie spełni):

> „Byku, nie wracaj do mnie, dopóki nie stworzysz poprawnych filarów i na podstawie tych filarów nie zrobisz kolejnych elementów, wszystkich elementów, wszystkie elementy mają być zrobić poprawne. I mają mieć jedno źródło prawdy. Jeżeli są dwa źródła prawdy, oznacza to, że cała tessera jest błędnie zrobiona. […] Testy mają być poprawnie zrobione […] Iterujesz przez całą noc, aż dozrobisz tesserę jednolitym monolitem, które opiera się na filarach. Masz zrobić wszystkie komponenty, które istnieją teraz, ale masz zrobić, żeby one wszystkie były spójne i poddawały się tym samym zasadom w każdej sytuacji, w każdej rozdzielczości […] Masz robić jeden styl kolorystyczny, jeden styl ruchu, jeden styl bez rzeczy itd.”

Kolejność nakazana przez właściciela: specyfikacja → obalanie → plan → trzy oceny (zrobione) → **wzorce po kolei, każdy dopracowany do końca (tu jesteśmy: faza 3 planu)** → powielenie armią subagentów → komplet.

## Skille do wczytania

1. `simple`, `coding`, `commit`, `ship`, `subagent` (behawioralne): w kontekście od startu; `workflow`.
2. `review` dla krytyków, `agents-md` przed zmianą `AGENTS.md`, `skill-creator` w fazie 7.
3. Przed zmianą `.ts` albo `.tsx` hook wymaga po kompaktowaniu przeczytania w całości `C:/Users/MattyMroz/Desktop/PROJECTS/agents/skills/coding/references/typescript-javascript.md`.

## Czytaj przy wznowieniu

`{G}` = `C:/Users/MattyMroz/Desktop/PROJECTS/tessera` (główny folder), kopia robocza = `{G}/.worktrees/feat-standards`, komendy paczki z `packages/tessera`. `{S}` = `C:/Users/MattyMroz/AppData/Local/Temp/claude/s/491096018542/scratchpad`. `cd` w Bash przechodzi do następnego wywołania.

### Kontekst startowy

1. `docs/plans/build.md` (REQUIRED, 27 KB, ok. 10 tys. tokenów): fazy, decyzje T1–T24, pętla wzorca, paczki P1–P17, zlecenie dla paczki.
2. `docs/specification.md` (REQUIRED, 116 KB, ok. 40 tys. tokenów, `allow_large`): wersja 9 z poprawkami z budowy.
3. `docs/reviews/library-owner-2026-12-23.md` (REQUIRED, 11 KB): słowa właściciela z dnia.
4. Kod (REQUIRED, krótki): `packages/tessera/src/pillars/*/*.css`, `src/blocks/*/*.{css,tsx}`, `src/components/{button,toggle-group,dialog,tooltip,avatar,checkbox}/*.tsx`, `src/behavior/tip/*.ts`, `src/behavior/sliding/{ride,flight,highlight,lit,look}.ts`, `src/behavior/things.ts`.
5. `docs/research/patterns.md` (ON DEMAND, 68 KB, sekcja elementu: `sed -n '/#### <Element>/,/#### /p'`), `docs/research/old-library.md` (tylko „Pułapki”: `sed -n '/## Pułapki/,/^## [^P]/p'`).
6. `{G}/tmp/build/worker-3/src/` (ON DEMAND przy Menu, Select, Sortable list, Table: działające próby na Base UI 1.10, w tym `behavior/{anchor,submenu}.ts`, `blocks/{row,split}`), `{G}/tmp/spec/round4-screens.png` i `{G}/tmp/spec/dark-target.png` kolumna B (przyjęty wygląd list), `{G}/tmp/spec/screens4/{kit4.mjs,parts104.py}` (CSS tych ekranów; klocki, miejsca, osie każdego elementu), `{G}/tmp/build/plan-1/probe/state.tsx` (92 części Base UI w każdym stanie), `{G}/tmp/plans/standards-1-feasibility.md` (ruch, okienka, podłoże).
7. Stary kod do zachowań i testów: `{G}/packages/tessera/src/components/{menu,select,context-menu}`, `{G}/apps/docs/tests/{menu,select,menubar}.spec.ts`.

### Wytworzone po poprzednim zapisie (wszystko w commitach `feat/standards`, nic nie wysłane)

- `9d84a41`: Avatar i AvatarGroup na klocku `media` (zdjęcie `keepMounted`, inicjały 0,375 wysokości, stos zachodzi o `near`), strażnik liczb łapie teraz każdą liczbę większą niż 1 poza liniami siatki.
- `629c98c`: sześć błędów znalezionych przez testy `states` i `hits` (hover znaku z napisem, włączony znak pod kursorem, nieaktywny włączony, etykiety stoją pod kursorem, cel krzyżyka 24 px).
- `dae4841`: dołączone całe `feat/behavior` (`4520f68`, 12 modułów; raport w rozmowie, moduły opisane w plikach).
- `a8f803c`: Tooltip. `behavior/tip/` (`find-tip`: jawny `data-tip`, ucięty napis, nazwa kontrolki z samą ikoną; `tip-clock`: czekanie, ciepło, postój; `follow-tips`: wskaźnik, klawisze, Escape przed oknem, przewijanie; `hold-touch`; `watch-anchor`), `behavior/sliding/ride.ts` (lot całej kapsuły z miękkimi brzegami), klocek `swap` (`longest`, `flow`, `align`), `layer place="tip"`, podłoże `data-ground="ink"` w filarach (kolory rzeczy w pełnym pudełku), jeden `SharedTooltip` w Tesserze. Filmy i obrazy: `{G}/tmp/build/tooltip/{first,long,short}.png`.
- `e347e9f`: `watchRemovedFocus` w Tesserze (O5 dla każdej grupy i toru), pierścień `inside` rysuje komórka, `[data-block][hidden]`.
- `c809fa2`: dołączone testy przekrojowe `states`, `hits`, `focus`, `axe` (`feat/contract` do `54723be`).

## Głos użytkownika

- Pełne słowa z 23.12 są w `docs/reviews/library-owner-2026-12-23.md`. Najważniejsze, dosłownie:
  - „[…] robisz plan. Plan ma być 3 razy oceniony i potem ten plan wykonujesz przez armię subagentów i robisz jeden element po kolei, iteracyjnie, aż będzie tak wypieszczony, że jego duplikacja będzie zrobiona. […] Ja chcę mieć jak najmniejszy udział […] Jeżeli uważasz, że dany wariant jest niepoprawny, nie pokazujesz mi go.”
  - „przepisać każdy element TypeScripta, żeby wyglądał według najlepszych zasad TypeScriptowych. Wszystko tam ma być w 100% poprawne, pisane super, bez żadnych komentarzy”
  - 03:15 (najnowsze): „masz się wzorować na zasadach, które na przykład poprawnie zrobione, czyli wszystko ma ze sobą się spinać, tak? Wszystko ma mieć jedno źródło prawdy lub mieć odpowiednie standardy, tak? Chodzi o to, że wszystko ma tworzyć tak naprawdę całość.”
- Otwartych pytań do właściciela nie ma; nie wraca się do niego z pytaniami ani szkicami. Logo: 20 wariantów pokazanych (`{G}/tmp/logo/board.png`), nie wybrał; w demo stoi 07.

## Stan repo

- `feat/standards` w kopii roboczej, HEAD `1687df9`, drzewo czyste poza tym zapisem. `{G}` stoi na `feat/slider` (`ba7e65b`) ze starym kodem: tylko do czytania. PR #8 otwarty, nic z nocy nie wyszło.
- Kopie moje do zamknięcia (`ship.py close <ścieżka> --reason "dołączone do feat/standards"` z `~/.claude/skills/ship/scripts/ship.py`, spoza kopii): `feat-lint`, `feat-docs-api`, `feat-display-elements`, `feat-behavior`. Cudze: `build-bun-1-5` i `stash@{0}`.
- Podgląd właściciela (stara strona) na http://localhost:4450: nie zatrzymywać. Moja strona testowa na 4320 biegnie w tle (zadanie `bpuz8s6rs`); nowy plik `demo.tsx` wymaga jej restartu (TaskStop i start `HARNESS_PORT=4320 bun --watch --conditions=source test/browser/serve.ts`). Testy puszczam na porcie 4330.
- W tle pełny przebieg testów w obu przeglądarkach (zadanie `bnhq39gzs`), log `{G}/tmp/build/full-1.log`.

## Wykonawcy w toku

- `ab96d49b5b4a5106b` (Opus): testy przekrojowe w `test/browser/`; kopia `feat-contract`, port 4321, u mnie dołączone do `54723be`. Zostały `colors`, `edges`, `jump` i raport. `test/guards/` poprawiam ja. Po wyniku: dołączyć, puścić całość, prawdziwe błędy naprawić w klocku.
- Zakończeni i odebrani: `ac7fae351fd1834c9` (zachowania), `a5af5209a6b708918` (linter, `bun run perf`, `bun run knip`), `a2d4d1d21b5c09199` (dokumenty, „Measures”), `a83f2aee88581beb4` (krytyk wyglądu batona).

## Stan pracy

- DONE: faza 0; filary; klocki `cell, box, ring, mark (check, dash, dot, icon, spinner; frame), text (bez waiting, language), group, track (bez more), pill (hover, chosen, raised, full, knob), view (bez snap, count), surface (bez bar, corner, joined, cut), message, layer (anchor, tip, center), field, media (photo, fallback, over, pile, cut), swap`; elementy Button, Text, Heading, Link, Icon, Spinner, Group, Tessera, Toggle group, Card, Alert, Dialog, Input, Field, Inline edit, Checkbox, Radio, Switch, Badge, Tag, Kbd, Avatar, Tooltip. Lista braków osi stoi w `LATER` w `test/guards/block-axes.test.ts`.
- W TOKU: krok 6, Menu i Select. Przeczytane: wzory Menu, lista starych testów, stary `menu.tsx`. Do zbudowania: klocki `row` (cell na całą szerokość, `toggle`, `description`, `actions`, `panel`, `tone`, `level`, `lines`, `head`, …), `split` (`axis`, `label`), `behavior/anchor.ts` (T10), prowadzenie podmenu (`behavior/submenu`), potem Menu z grupami, znakami, podmenu i skrótami, Select z kotwicą „tekst na tekście” i `swap flow="slide"`.
- NOT STARTED: krok 7 (Slider, Progress: klocek `bar`, ciągnięcie), krok 8 (osie bez wzorca), wymuszone kolory Windows (B10, reguła dla wszystkich klocków naraz), bramka „Oddanie” dla wszystkich wzorców (drugi krytyk, dist, osiem błędów celowych, budżet), fazy 4–7.
- Nieobejrzane: dotyk, od prawej, znaki w innych stopniach i rogach, tooltip w `sm`, `lg`, `xl`, na dotyku i z tekstem w kilku liniach.

## Decyzje podjęte przy budowie (do `8cff52e` są w `docs/decisions/log.md`; te niżej trzeba tam dopisać)

- Krok 4: znak z napisem to `box` z `look="bare"` i `lines="many"` jako `<label>`, a sam znak nosi rolę i fokus; nazwę daje zawsze `aria-labelledby`, bo w Field Base UI podpisuje każdy znak nazwą pola; wyłączenie z grupy i z Field niesie `OffScope`, z którego mają czytać też kontrolki spoza Base UI (Slider, Date field, Dropzone); kciuk Switcha to `Pill look="knob"` między dwoma miejscami; tor Switcha zmienia kolor od razu; ptaszek odsłania `clip-path`.
- Pudełko z własną mniejszą wysokością (`inner`, `line`, `tall`) ma rolę `caption`; `cell` ma `label`. Dzięki temu Tag i Tooltip są jednym pismem.
- Tooltip ma własny silnik (`behavior/tip`), a Base UI daje mu tylko portal, położenie i przejścia, bo Base UI wymaga zarejestrowanego wyzwalacza (ucięty napis go nie ma), skacze między wyzwalaczami i przy każdym stawia nasłuchy. Kontrolka z samą ikoną pokazuje swoją nazwę bez pisania `Tooltip`. Dymek ma `pointer-events: none`, a stoi, dopóki kursor jest nad nim. Ucięty napis stoi nad rzeczą, żeby nie zakryć następnego wiersza. Lot tylko w tej samej grupie albo torze; obcy dostaje dymek od razu na miejscu.
- W locie zamienia się cała treść naraz (`swap`), tło rysuje ruszająca się ramka, a brzegi gasną miękko gradientem w kolorze kapsuły, którego krycie jest zerowe na początku i na końcu, więc nic nie mruga przy lądowaniu.
- Rzecz w pełnym pudełku (`solid`) stoi na podłożu `ink`: filary podają tam tusz, cichy, krawędź i kroki z przeciwnego trybu, więc Kbd i Badge w pełnym batonie są czytelne.
- `minus` 150 % i 125 %: stałe w pikselach (`slack`) też są zaokrąglone do piksela ekranu, bo test liczb wymaga tego od każdej długości.

## Weryfikacja

- `bun run typecheck` -> 0; `bunx eslint src test` -> 0; `bunx vitest run --maxWorkers=6` -> 488 passed (po `1687df9` strażnicy 149 passed).
- `bunx playwright test src/components/tooltip src/behavior/tip src/components/tessera src/behavior/focus-after-removal.spec.ts src/components/tag` -> 52 passed, 2 failed (jeden test miał za mało miejsca u góry, poprawiony i zielony) w Chromium i WebKit.
- `numbers`: 432 z 433 komórek przeczytanych przed poprawką wiersza `word`; po poprawce wynik jest w `full-1.log`.
- Nie uruchomiono: przebieg na `HARNESS_FROM=dist` i `next build` po polach, znakach i tooltipie, Firefox, prawdziwy dotyk, `bun run perf`.

## Ślepe uliczki

- Baseline w rzędzie z Field i batonem: komunikat poza układem nachodzi na treść; dlatego Field obejmuje rząd.
- `subgrid` dla nazw obok: bez siatki rodzica zmienia się w kolumny niejawne; dlatego stała szerokość.
- Lot tooltipa przez `Pill` obok pudełka: napis musiałby być przycinany osobno; dlatego ramka to `content` warstwy, a wypełnienie to korzeń `swap`.
- `grid-area: 1 / 1` dla rzeczy `position: absolute` w siatce sięga krawędzi paddingu; trzeba `1 / 1 / 2 / 2`.
- `justify-items` nie działa na rzeczy `position: absolute`; trzeba `justify-self: unsafe center`.

## Reguły i zakazy

- Wysyłka na GitHuba, pull request i merge tylko na słowo właściciela; nie padło. Bez atrybucji AI.
- Subagent w głównym folderze nie używa gita. Kilku piszących naraz dostaje kopie z `ship.py worktree`.
- Zapis plików tylko Write, Edit, `file-replace` albo skrypt Pythona z `write_bytes`; zapis z powłoki blokuje hook. `mdformat` przepisuje Markdown przy commicie: `git add` i commit drugi raz.
- Zero komentarzy w kodzie, plik do 200 linii, funkcja do 50, klocek CSS do 300 (`box.css` ma ok. 297). W klockach żadnych liczb większych niż 1 poza `* 2` i `/ 2`. Publiczna zmienna `--ts-*` ma jeden filar.
- Selektor hover w `box.css` ma `:where(...)`, bo mocniejszy wygrywa z wciśnięciem.
- Najwyżej 10 wykonawców razem z krytykami, przy wolnej pamięci poniżej 4 GB o połowę mniej; przeglądarki przez `node {G}/tmp/scripts/browser.mjs <kto> -- "<polecenie>"`, ciężkie rzeczy przez `node {G}/tmp/scripts/heavy.mjs <kto> -- "<polecenie>"`.
- „Generale”, krótko, bez tabel w rozmowie; szkiców nie pokazywać.

## Następny krok

1. Krok 6: klocki `row` i `split`, `behavior/anchor` i podmenu, potem Menu i Select z `demo`, `doc`, `spec`, obrazami w obu trybach i filmem slidingu. Najpierw przejrzeć próby `{G}/tmp/build/worker-3/src/{blocks/row,blocks/split,behavior,components/menu,components/select}`.
2. Odebrać `full-1.log` (`tail`), naprawić prawdziwe błędy.
3. Krok 7 (Slider, Progress), krok 8, bramka „Oddanie”, potem pilot Listbox i paczki P1–P17.

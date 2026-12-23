---
kind: session
status: in-progress
updated: 2026-12-23T12:18:43Z
transcript: C:/Users/MattyMroz/.claude/projects/c--Users-MattyMroz-Desktop-PROJECTS-tessera/830dd584-267c-4e2e-827d-0940b9bed8c1.jsonl
---

# Punkt wznowienia: budowa nowej Tessery, łączenie kroku 8 i poprawek po krytykach

Zastępuje wszystkie wcześniejsze zapisy, także `2026-12-23-0937-library-axes.md` i te z `{G}/docs/session-logs/`, które wskazuje hook po kompaktowaniu; czyta się tylko ten.

## Cel

Właściciel 23.12 odrzucił wszystkie elementy. Powstaje nowa Tessera od zera: poprawne filary, na nich każdy element, jedno źródło prawdy, testy, kompletne demo, logo. Aktywny cel (`/goal`, hook Stop nie pozwala skończyć tury, dopóki się nie spełni; nie prosi się właściciela o jego zdjęcie):

> „Byku, nie wracaj do mnie, dopóki nie stworzysz poprawnych filarów i na podstawie tych filarów nie zrobisz kolejnych elementów, wszystkich elementów, wszystkie elementy mają być zrobić poprawne. I mają mieć jedno źródło prawdy. Jeżeli są dwa źródła prawdy, oznacza to, że cała tessera jest błędnie zrobiona. […] Testy mają być poprawnie zrobione […] Iterujesz przez całą noc, aż dozrobisz tesserę jednolitym monolitem, które opiera się na filarach. Masz zrobić wszystkie komponenty, które istnieją teraz, ale masz zrobić, żeby one wszystkie były spójne i poddawały się tym samym zasadom w każdej sytuacji, w każdej rozdzielczości […] Masz robić jeden styl kolorystyczny, jeden styl ruchu, jeden styl bez rzeczy itd.”

Kolejność nakazana przez właściciela: specyfikacja → obalanie → plan → trzy oceny (zrobione) → **wzorce po kolei, każdy dopracowany do końca (tu jesteśmy: koniec fazy 3 planu)** → powielenie armią subagentów → komplet.

## Skille do wczytania

1. `simple`, `coding`, `commit`, `ship`, `subagent` (behawioralne): w kontekście od startu; `workflow`.
2. `review` dla krytyków, `agents-md` przed zmianą `AGENTS.md`, `design-rules` przed demem, `skill-creator` w fazie 7.
3. Przed zmianą `.ts` albo `.tsx` hook wymaga po kompaktowaniu przeczytania w całości `C:/Users/MattyMroz/Desktop/PROJECTS/agents/skills/coding/references/typescript-javascript.md` (krótka).

## Czytaj przy wznowieniu

`{G}` = `C:/Users/MattyMroz/Desktop/PROJECTS/tessera` (główny folder), kopia robocza = `{G}/.worktrees/feat-standards`, komendy paczki z `packages/tessera`. `{S}` = `C:/Users/MattyMroz/AppData/Local/Temp/claude/s/491096018542/scratchpad` (wspólny z wykonawcami; moje pliki tylko w `{S}/lead/`, bo jeden wykonawca nadpisał mi już skrypt). `cd` w Bash przechodzi do następnego wywołania.

### Kontekst startowy

01. `docs/plans/build.md` (REQUIRED, 27 KB, ok. 10 tys. tokenów): fazy, decyzje T1–T24, pętla wzorca, paczki, zlecenie dla paczki.
02. `docs/specification.md` (REQUIRED, 122 KB, ok. 42 tys. tokenów, `allow_large`): wersja 9 z poprawkami z budowy.
03. `docs/decisions/log.md` (REQUIRED, 11 KB): decyzje techniczne z dowodem i to, co odpadło.
04. `docs/reviews/library-owner-2026-12-23.md` (REQUIRED, 11 KB): słowa właściciela z dnia.
05. Kod (ON DEMAND przy odbiorze i konfliktach): `packages/tessera/src/pillars/*/*.css` (30 KB), `src/blocks/*/*.{css,tsx}` (ok. 150 KB), wzorce `src/components/{button,toggle-group,dialog,slider,progress,select}/*.tsx`.
06. `docs/research/patterns.md` (ON DEMAND, 68 KB, sekcja elementu: `sed -n '/#### <Element>/,/#### /p'`), `docs/research/old-library.md` (tylko „Pułapki”: `sed -n '/## Pułapki/,/^## [^P]/p'`).
07. Zlecenia (ON DEMAND przy starcie paczek i dema): `{G}/tmp/briefs/elements-common.md`, `packages.md` (paczki A–J, 51 elementów), `demo.md` (faza 5: D1–D4).
08. `docs/plans/leaves.md` (ON DEMAND przy paczce I, 8 KB): model, strefy i decyzje układu z liści; wygląd to teraz tylko wyspy (U5).
09. Stary kod do zachowań i testów: `{G}/packages/tessera/src/components/<element>`, `{G}/apps/docs/tests/<element>.spec.ts`.
10. Docelowy wygląd: `{G}/tmp/spec/round4-screens.png`, `{G}/tmp/spec/dark-target.png` kolumna B; `{G}/tmp/spec/screens4/parts104.py` (klocki i osie każdego elementu).

### Wytworzone po zapisie z 09:52 (wszystko zacommitowane, nic nie wysłane)

- Commit z serwerem MCP (`feat(repo): let an agent list, read and search the elements over MCP`): `src/mcp/{serve,converse,tools}.ts`, `bin` `tessera-mcp`, narzędzia `list_elements`, `read_element`, `search_elements`; rozumie `initialize` (2025) i wersję w każdym żądaniu (2026-07-28). Sprawdzony oficjalnymi klientami `sdk` 1.30.0 i `client` 2.6.0. To zamyka punkt „Serwer MCP” z D4.
- `8205c22`, `9ee9ab5`, `07674e9`: dołączone trzy gałęzie kroku 8 (`feat/axes-signs`, `feat/axes-layers`, `feat/axes-rows`), kod przeczytany w całości, obrazy obejrzane i dobre. W drzewie stoi 49 elementów. Nowe: Accordion, Affix, Carousel, Choice card, Code, Collapsible, Image compare, Meter, Picture, Popover, Preview card, Progress ring, Rating, Selection bar, Sheet, Skeleton, Splitter, Stepper, Swatch, Table, Toast, Tree. Granica C4 dla wszystkich klocków razem podniesiona do 4000 linii.
- Niezacommitowane: `test/guards/pillar-rows.ts` i `.test.ts`, strażnik „każda publiczna wartość filaru ma wiersz w specyfikacji”. Czerwony na 25 wartościach (lista niżej); commit dopiero z wierszami, po dołączeniu poprawek, bo trzy osoby zmieniają te same tabele.
- Zbędne tylko do odczytu: `{G}/tmp/build/critic-code/report.md`, `{G}/tmp/build/critic-look/report.md` (raporty krytyków), `{G}/tmp/briefs/{fixes-common,fix-values,fix-theme,fix-look}.md` (zlecenia poprawek z rozstrzygnięciami).

## Głos użytkownika

- Pełne słowa z 23.12 są w `docs/reviews/library-owner-2026-12-23.md`. Najważniejsze, dosłownie:
  - „[…] robisz plan. Plan ma być 3 razy oceniony i potem ten plan wykonujesz przez armię subagentów i robisz jeden element po kolei, iteracyjnie, aż będzie tak wypieszczony, że jego duplikacja będzie zrobiona. […] Ja chcę mieć jak najmniejszy udział […] Jeżeli uważasz, że dany wariant jest niepoprawny, nie pokazujesz mi go.”
  - „przepisać każdy element TypeScripta, żeby wyglądał według najlepszych zasad TypeScriptowych. Wszystko tam ma być w 100% poprawne, pisane super, bez żadnych komentarzy”
  - 03:15 (najnowsze): „masz się wzorować na zasadach, które na przykład poprawnie zrobione, czyli wszystko ma ze sobą się spinać, tak? Wszystko ma mieć jedno źródło prawdy lub mieć odpowiednie standardy, tak? Chodzi o to, że wszystko ma tworzyć tak naprawdę całość.”
- Od 03:15 właściciel nic nie napisał (zapis rozmowy sprawdzony o 10:50Z). Otwartych pytań do niego nie ma; nie wraca się do niego z pytaniami ani szkicami. Logo: 20 wariantów pokazanych (`{G}/tmp/logo/board.png`), nie wybrał; w demo stoi 07.

## Stan repo

- `feat/standards` w kopii roboczej, HEAD `07674e9` i commit z tym zapisem; poza nim dwa pliki strażnika. `{G}` stoi na `feat/slider` (`ba7e65b`) ze starym kodem: tylko do czytania. PR #8 otwarty, nic z nocy nie wyszło.
- Kopie moje do zamknięcia po odebraniu (`ship.py close <ścieżka> --reason "dołączone do feat/standards"` z `~/.claude/skills/ship/scripts/ship.py`, spoza kopii). Cudze: `build-bun-1-5` i `stash@{0}`.
- Podgląd właściciela (stara strona) na http://localhost:4450: nie zatrzymywać. Moja strona testowa na 4320 (zadanie `bhqx022m3`) i zdjęcie obrazków w kolejce (zadanie `bzoml7zih`, wynik `{G}/tmp/build/merge/pictures.png`: Carousel, Preview card i Picture po zamianie `<img>` na Picture; obejrzeć).
- Pamięć: 4–8 GB wolnej przy ośmiu wykonawcach. Kolejka przeglądarek ma cztery miejsca (`{G}/tmp/scripts/browser.mjs`) i to ona ogranicza tempo; piątego miejsca nie dokładać poniżej 6 GB. Dwa `tsc.exe --lsp` należą do VS Code właściciela: nie zatrzymywać.

## Wykonawcy w toku

Wszyscy Opus, każdy we własnej kopii `.worktrees/feat-<nazwa>`; dostali wiadomość, że mają dołączyć `feat/standards` (`07674e9`) przed raportem.

- `ad1982a0faf771260`: `feat-axes-rows` (4331/4332): Splitter, Accordion, Collapsible, Tree, Table gotowe i dołączone; ma dwa nowsze commity (`c3602df`) i lada chwila raport. Dołączyć resztę, zamknąć kopię.
- `ae27076a7d8f463a0`: `feat-axes-layers` (4335/4336): wszystkie osiem elementów gotowe i dołączone; dwa nowsze commity (`02cb551`), raport w drodze.
- `aa8edb506cf07ce09`: `feat-axes-signs` (4337/4338): wszystko gotowe i dołączone (`8205c22`), raport w drodze.
- `a28a148a96d5b10b9`: `feat-axes-folders` (4333/4334): `pill` folder, line, range, `surface.joined`, `track.more`; Tabs, Button group i Toolbar zacommitowane (`75a49dc`, 16 commitów przed `feat/standards`), Calendar w toku. Po nim lista `LATER` w `test/guards/block-axes.test.ts` ma zniknąć. Kod Tabs, Button group i Toolbar jeszcze nieprzeczytany przeze mnie.
- `ab96d49b5b4a5106b`: `feat-contract` (4321): `vanish`, `form`, `pass`, `direction`, `popup-in-field`, `calm` zacommitowane (`43f58da`) z listami „czeka na poprawkę”. Teraz: dołącza `feat/standards`, puszcza wszystkie testy przekrojowe na nowych elementach i oddaje mi listę prawdziwych błędów (rozdzielić między wykonawców, którzy te elementy budowali), potem `slide`, `motion`, `near`, `still`, `layers`, `axes`. `test/guards/` poprawiam ja.
- `a5da192d81d3f7f5c`: `feat-fix-values` (4341): reset, okienka z pola, Dialog z formularzem, Select, Slider, Field, fokus po usunięciu, typy; dodatkowo numery 41 (dymek przeglądarki przy wymaganym Checkbox, Switch, Radio: ukryte pole 2 px z filaru) i 43 (`ref` Slidera na uchwyt). Ma przenieść poprawki okna do `dialog-window.tsx`, grupy do `choice-group.tsx`, a Rating i Swatch na wspólny reset.
- `a21284b3dee85b264`: `feat-fix-theme` (4343): kierunek z jednego miejsca, motyw z `system`, komponent linku w Tessera, `MenuItem href` i `stay`, `Button shortcut`, `readPillar` bez arkusza, numer 42 (części Menu niosą atrybuty natywne). Kończy; rozwiązuje też konflikty z `feat/contract` i `feat/fix-values`.
- `a8168ec9741f99871`: `feat-fix-look` (4345): 28 braków wyglądu, `slots.spec.ts`, `ghost` w akcjach jedna pod drugą bez przesunięcia o S; na końcu obejrzy nowe elementy jak krytyk.
- Po wyniku poprawek: raport i diff przeczytać, dołączać pojedynczo (`fix-values`, `fix-theme`, `fix-look`), puścić strażników i cały `bunx playwright test`, zdania specyfikacji i decyzje z raportów wpisać do `docs/specification.md` i `docs/decisions/log.md`, potem drugie spojrzenie świeżego krytyka na same poprawki i nowe elementy kroku 8.

## Stan pracy

- DONE: faza 0; filary z opisem i pokazem; wszystkie klocki poza osiami z `LATER` (`surface.joined`, `pill` folder, line, range, `track.more`); 49 elementów z 104; testy przekrojowe faz 1 i 2; serwer MCP; zalążek dema (`/elements/[name]`, logo 07).
- W TOKU: Calendar, poprawki po krytykach, testy z listy krytyka i fazy 3.
- NOT STARTED: drugie spojrzenie krytyków, reszta bramki „Oddanie” (dist, osiem błędów celowych, `bun run perf` na spokojnej maszynie), paczki A–J (51 elementów; pilot Listbox z paczki C sprawdza zlecenie), demo (faza 5), całość (6), przejęcie (7: `AGENTS.md`, README, skill budowy elementu).
- 25 wartości filarów bez wiersza w tabeli: `color`: on-ink-quiet, on-ink-edge, tint, underline, knob-on, full-mix; `depth`: tile-drop, tile-light; `shape`: form; `size`: pixel, number, icon-edge, thumb-edge; `state`: share-1/2/3, cursor, full-hover-solid, full-press-solid; `type`: family, code-family, code-spacing, underline-offset, grade-on-accent, typed-size. Część można zrobić prywatną (`--_ts-…`), gdy nie czyta jej nikt poza filarem.
- Nieobejrzane: `aside` suwaka od progu `medium`, podmenu na 390 px, tooltip w `sm`, `lg`, `xl`, prawdziwy kontrast systemowy Windows, prawdziwy dotyk, Firefox.

## Decyzje podjęte przy budowie

Wszystkie są w `docs/decisions/log.md`. Zasady pracy, które z nich wynikają: rzecz bierze wygląd z miejsca, w którym stoi (`--ts-place-*`), stany `box` i `row` mają jeden zapis w `cell.css`, publiczna zmienna `--ts-*` ma jeden filar, a klocek nie ma liczb poza `* 2` i `/ 2`. Do dopisania po raportach: `ref` jednej kontrolki przyjmuje fokus (A7), wyłączony Field wyłącza wszystko, co w nim stoi, granica C4 = 4000, decyzje z raportów kroku 8.

## Weryfikacja

- Po `07674e9`: `bunx vitest run test/guards src docs --maxWorkers=3` -> 645 passed; `bun run typecheck` -> 0; `bunx eslint src test docs` -> 0.
- Pełny przebieg Playwright na `2996b0b` (28 elementów): 2165 passed w Chromium i WebKit.
- Nie uruchomiono: Playwright na połączonej gałęzi z 49 elementami, dist po `d003b00`, `bun run perf`, Firefox, `next build` po dołączeniu.

## Ślepe uliczki

- Baseline w rzędzie z Field i batonem: komunikat poza układem nachodzi na treść; dlatego Field obejmuje rząd.
- `React.lazy` tworzony w renderze łamie regułę `react-hooks/static-components`; dlatego `use` z obietnicą w mapie.
- `grid-area: 1 / 1` dla rzeczy `position: absolute` w siatce sięga krawędzi paddingu; trzeba `1 / 1 / 2 / 2`.
- `text-wrap: pretty` włącza zawijanie i kasuje `white-space: nowrap` z komórki; dlatego `text-wrap-style`.
- `prettier` bez ustawień zepsuł raz styl 28 plików; repozytorium nie ma formatera, nigdy więcej.
- `git checkout HEAD -- <pliki>` na niezacommitowanej pracy i heredoc do pliku odrzuca strażnik komend: nie obchodzić.
- Adres zaczynający się od `/` w argumencie polecenia Git Bash zamienia na ścieżkę `C:/Program Files/Git/…`; przed poleceniem `export MSYS_NO_PATHCONV=1`.
- Znaczniki konfliktu w planie `file-replace` psują jego odczyt; konflikty rozwiązuje `uv run --script {S}/lead/resolve-lines.py <plik> [show | o1-5,t6 …]`.

## Reguły i zakazy

- Wysyłka na GitHuba, pull request i merge tylko na słowo właściciela; nie padło. Bez atrybucji AI.
- Subagent w głównym folderze nie używa gita. Kilku piszących naraz dostaje kopie z `ship.py worktree`.
- Zapis plików tylko Write, Edit, `file-replace` albo skrypt Pythona z `write_bytes` (`uv run --script`). `mdformat` przepisuje Markdown przy commicie: `git add`, `prek run`, `git add` i commit.
- Zero komentarzy w kodzie, plik do 200 linii, funkcja do 50, arkusz klocka do 300, wszystkie razem do 4000. W klockach żadnych liczb większych niż 1 poza `* 2` i `/ 2`.
- Najwyżej 10 wykonawców razem z krytykami, przy wolnej pamięci poniżej 4 GB o połowę mniej; przeglądarki przez `node {G}/tmp/scripts/browser.mjs <kto> -- "<polecenie>"`, ciężkie rzeczy przez `node {G}/tmp/scripts/heavy.mjs <kto> -- "<polecenie>"`. Moje testy na porcie 4330.
- „Generale”, krótko, bez tabel w rozmowie; szkiców nie pokazywać.

## Następny krok

1. Odebrać raporty kroku 8 (wiersze, warstwy, znaki, potem Calendar): decyzje do dziennika, resztę commitów dołączyć, kopie zamknąć.
2. Odebrać i dołączyć trzy gałęzie poprawek i testy `feat/contract`; cały Playwright w obu przeglądarkach; wiersze 25 wartości filarów ze strażnikiem.
3. Drugie spojrzenie świeżego krytyka (poprawki i 22 nowe elementy), bramka „Oddanie”, potem paczki A i B razem z pilotem Listbox (kopie `ship.py worktree feat/pack-a`, `feat/pack-b`, `bun install --frozen-lockfile`, porty 4351/4352 i 4353/4354), po nich reszta paczek, demo, całość i przejęcie.

---
kind: session
status: in-progress
updated: 2026-12-23T06:47:08Z
transcript: C:/Users/MattyMroz/.claude/projects/c--Users-MattyMroz-Desktop-PROJECTS-tessera/830dd584-267c-4e2e-827d-0940b9bed8c1.jsonl
---

# Punkt wznowienia: budowa nowej Tessery, faza 3, kroki 1–4 zbudowane, następny krok 5

Zastępuje wszystkie wcześniejsze zapisy, także `2026-12-23-0545-library-patterns.md` i te z `{G}/docs/session-logs/`, które wskazuje hook po kompaktowaniu; czyta się tylko ten.

## Cel

Właściciel 23.12 odrzucił wszystkie elementy. Powstaje nowa Tessera od zera: poprawne filary, na nich każdy element, jedno źródło prawdy, testy, kompletne demo, logo. Aktywny cel (`/goal`, hook Stop nie pozwala skończyć tury, dopóki się nie spełni):

> „Byku, nie wracaj do mnie, dopóki nie stworzysz poprawnych filarów i na podstawie tych filarów nie zrobisz kolejnych elementów, wszystkich elementów, wszystkie elementy mają być zrobić poprawne. I mają mieć jedno źródło prawdy. Jeżeli są dwa źródła prawdy, oznacza to, że cała tessera jest błędnie zrobiona. […] Testy mają być poprawnie zrobione […] Iterujesz przez całą noc, aż dozrobisz tesserę jednolitym monolitem, które opiera się na filarach. Masz zrobić wszystkie komponenty, które istnieją teraz, ale masz zrobić, żeby one wszystkie były spójne i poddawały się tym samym zasadom w każdej sytuacji, w każdej rozdzielczości […] Masz robić jeden styl kolorystyczny, jeden styl ruchu, jeden styl bez rzeczy itd.”

Kolejność nakazana przez właściciela: specyfikacja → obalanie → plan → trzy oceny (zrobione) → **wzorce po kolei, każdy dopracowany do końca (tu jesteśmy: faza 3 planu, krok 3)** → powielenie armią subagentów → komplet.

## Skille do wczytania

1. `simple`, `coding`, `commit`, `ship`, `subagent` (behawioralne): w kontekście od startu; `workflow`.
2. `review` dla krytyków, `agents-md` przed zmianą `AGENTS.md`, `skill-creator` w fazie 7.
3. Przed zmianą `.ts` albo `.tsx` hook wymaga po kompaktowaniu przeczytania w całości `C:/Users/MattyMroz/Desktop/PROJECTS/agents/skills/coding/references/typescript-javascript.md`.

## Czytaj przy wznowieniu

`{G}` = `C:/Users/MattyMroz/Desktop/PROJECTS/tessera` (główny folder), kopia robocza = `{G}/.worktrees/feat-standards`, komendy paczki z `packages/tessera`. `{S}` = `C:/Users/MattyMroz/AppData/Local/Temp/claude/s/491096018542/scratchpad`. `cd` w Bash przechodzi do następnego wywołania.

### Kontekst startowy

1. `docs/plans/build.md` (REQUIRED, 27 KB, ok. 10 tys. tokenów): fazy, decyzje T1–T24, pętla wzorca, paczki P1–P17, zlecenie dla paczki.
2. `docs/specification.md` (REQUIRED, 114 KB, ok. 40 tys. tokenów): wersja 9 z poprawkami z tej sesji.
3. `docs/reviews/library-owner-2026-12-23.md` (REQUIRED, 11 KB): słowa właściciela z dnia.
4. Kod (REQUIRED, krótki): `packages/tessera/src/pillars/*/*.css`, `src/blocks/*/*.{css,tsx}`, `src/components/{button,toggle-group,card,dialog,input,field,inline-edit}/*.tsx`, `src/behavior/{focus-typed,busy,controlled}.ts`, `src/behavior/sliding/*.ts`.
5. `docs/research/patterns.md` (ON DEMAND, 68 KB, sekcja danego elementu: `sed -n '/### <Element>/,/### /p'`), `docs/research/old-library.md` (tylko „Pułapki”: `sed -n '/## Pułapki/,/^## [^P]/p'`; przeczytane 23.12, przed nową rodziną zajrzeć ponownie).
6. `{G}/tmp/spec/round4-screens.png` i `{G}/tmp/spec/dark-target.png` kolumna B (ON DEMAND przed `row`, `layer`, `mark`): przyjęty wygląd; `{G}/tmp/spec/screens4/kit4.mjs` (CSS tych ekranów, 17 KB), `{G}/tmp/spec/screens4/parts104.py` (klocki, miejsca, osie każdego elementu).
7. `{G}/tmp/build/worker-3/src/` (ON DEMAND przy Menu, Select, Sortable list, Table na Base UI 1.10), `{G}/tmp/build/plan-1/probe/state.tsx` (92 części Base UI w każdym stanie), `{G}/tmp/plans/standards-1-feasibility.md` (ruch, okienka, podłoże).
8. Stary kod do zachowań i testów: `{G}/packages/tessera/src/components/<element>`, `{G}/apps/docs/tests/<element>.spec.ts`.

### Wytworzone w sesji (wszystko w commitach `feat/standards`, nic nie wysłane)

- `b4c40e6`: `'use client'` w każdym klocku i elemencie plus reguła lintera (`CLIENT_CODE` w `eslint.config.js`); `next build` demo przechodzi.
- `1785535`, `42f0163`, `1fcf740`: dołączone `feat/lint` (do `59573ff`), `feat/contract` (do `b27b13f`), `feat/behavior` (do `84b6367`).
- `d3c17ab`: `data-part` dla części, które klocek rysuje sam; opisy i pokazy 12 klocków; parzystość linii napisu; okno na pełnych pikselach; `--ts-place-least`.
- `0aada0d`: Input, Field, Inline edit z demo, opisem i testami; klocek `field`; `ring('edge')`; miejsce `input` w `cell` i `text`.
- `8cff52e`: tekst pola na linii napisu batona w każdej skali (wzór z `ascent` i `descent`), trzy błędy ze `states`, decyzje w `docs/decisions/log.md`, T4, T6 i T16 w planie, Q2 i Q4 w specyfikacji.
- `2e48bcd`: Badge, Tag, Kbd; `box` ma już `height`, `shape` i `axis`, a rozmiar etykiety idzie przez `--ts-place-size`, `-side`, `-corner`, `-icon` ustawione na samym pudełku; wygląd wielu linii stoi w `cell.css` (dla `box` i `row`). Obrazy: `{G}/tmp/build/labels/{first,second}.png`.
- Po nim dołączone `feat/behavior`: `announce`, `cut-text/`, `hotkey/`, `overflow/`, `swallow-click`.
- `d0b5d63`: Checkbox (z CheckboxGroup), Radio (z RadioGroup), Switch na klocku `mark` (`check`, `dash`, `dot`, `frame`), `pill` z wyglądem `knob`, `box` z wyglądem `bare`, `behavior/off-scope.tsx` (`OffScope`, `useOff`), wspólny `components/checkbox/choice.tsx`.
- Obrazy: `{G}/tmp/build/fields/{first,states,edit,sizes,true-dark}.png`, `{G}/tmp/build/marks/{first,second,film-switch,film-check}.png`. Pomiar liter: `{S}/input-ink.mjs`.

## Głos użytkownika

- Pełne słowa z 23.12 są w `docs/reviews/library-owner-2026-12-23.md`. Najważniejsze, dosłownie:
  - „[…] robisz plan. Plan ma być 3 razy oceniony i potem ten plan wykonujesz przez armię subagentów i robisz jeden element po kolei, iteracyjnie, aż będzie tak wypieszczony, że jego duplikacja będzie zrobiona. […] Ja chcę mieć jak najmniejszy udział […] Jeżeli uważasz, że dany wariant jest niepoprawny, nie pokazujesz mi go.”
  - „przepisać każdy element TypeScripta, żeby wyglądał według najlepszych zasad TypeScriptowych. Wszystko tam ma być w 100% poprawne, pisane super, bez żadnych komentarzy”
  - 03:15 (najnowsze): „masz się wzorować na zasadach, które na przykład poprawnie zrobione, czyli wszystko ma ze sobą się spinać, tak? Wszystko ma mieć jedno źródło prawdy lub mieć odpowiednie standardy, tak? Chodzi o to, że wszystko ma tworzyć tak naprawdę całość.”
- Otwartych pytań do właściciela nie ma; nie wraca się do niego z pytaniami ani szkicami. Logo: 20 wariantów pokazanych (`{G}/tmp/logo/board.png`), nie wybrał; w demo stoi 07.

## Stan repo

- `feat/standards` w kopii roboczej, HEAD `1fcf740`, drzewo czyste poza tym zapisem. `{G}` stoi na `feat/slider` (`ba7e65b`) ze starym kodem: tylko do czytania. PR #8 otwarty, nic z nocy nie wyszło.
- Kopie moje do zamknięcia (`ship.py close <ścieżka> --reason "dołączone do feat/standards"` z `~/.claude/skills/ship/scripts/ship.py`, spoza kopii): `feat-lint`, `feat-docs-api`, `feat-display-elements`. Cudze: `build-bun-1-5` i `stash@{0}`.
- Podgląd właściciela (stara strona) na http://localhost:4450: nie zatrzymywać. Moja strona testowa na 4320 biegnie w tle (zadanie `b28pzunwq`); nowy plik `demo.tsx` wymaga jej restartu (TaskStop i start `HARNESS_PORT=4320 bun --watch --conditions=source test/browser/serve.ts`).

## Wykonawcy w toku

- `ab96d49b5b4a5106b` (Opus): testy przekrojowe w `test/browser/`; kopia `feat-contract`, port 4321, HEAD `dd549d4`, 4 commity przed `feat/standards` (jeszcze niedołączone). Dostał dwie wiadomości: `test/guards/` poprawiam ja; osiem poprawek testu `fit`; znika eksport `InCard` (test w karcie bierze `InRow` albo `Preview`, scena dostaje `in=card`). Robi potem `states`, `hits`, `focus`, `axe`, `colors`, `edges`, `jump` i kończy raportem. Po wyniku: dołączyć, puścić całość, prawdziwe błędy naprawić w klocku.
- `ac7fae351fd1834c9` (Opus): zachowania; kopia `feat-behavior`, port 4322; wszystko do `84b6367` jest u mnie (`focus-after-removal`), zostały `overflow`, `hotkey`, `announce`, `cut-text`. Przy łączeniu slidingu wygrywa moja wersja.
- Zakończeni i odebrani: `a5af5209a6b708918` (linter, `bun run perf`, `bun run knip`), `a2d4d1d21b5c09199` (dokumenty, „Measures”), `a83f2aee88581beb4` (krytyk wyglądu batona).

## Stan pracy

- DONE: faza 0; filary; klocki `cell, box (bez height, shape, axis), ring, mark (ikona, spinner), text (bez waiting, language), group, track (bez more), pill (hover, chosen, raised, full), view (bez snap, count), surface (bez bar, corner, joined, cut), message, layer (anchor, center), field`; elementy Button, Text, Heading, Link, Icon, Spinner, Group, Tessera, Toggle group, Card, Alert, Dialog, Input, Field, Inline edit. Lista braków osi stoi w `LATER` w `test/guards/block-axes.test.ts`.
- Kroki 1–4 zbudowane i obejrzane (`md` w obu trybach, pola także w `sm`, `lg`, `xl` i trzech rodzajach rogów, znaki także z żółtym akcentem). Nieobejrzane: dotyk, od prawej, znaki w innych stopniach i rogach, hover i pierścień znaków.
- NOT STARTED: reszta kroku 5 (Avatar z klockiem `media`, Tooltip z klockiem `swap`), kroki 6–8 fazy 3 (Menu, Select; Slider, Progress; osie bez wzorca), wymuszone kolory Windows (B10, reguła dla wszystkich klocków naraz), bramka „Oddanie” dla wszystkich wzorców (drugi krytyk, dist, osiem błędów celowych, budżet), fazy 4–7.

## Decyzje podjęte przy budowie (wszystkie do `8cff52e` są już w `docs/decisions/log.md`; niżej skrót, a na końcu decyzje kroku 4 do dopisania)

- `data-slot` ma tylko miejsce z tabeli, a część, którą klocek rysuje dla siebie, `data-part`; elementy dostają je stałą z klocka (`TYPED` z `text`, `LAYER_CONTENT` z `layer`, `ring()`, `fade()`), nigdy nie piszą atrybutu same. Dopisać do T4.
- Stany w T6 uzupełnione: `aria-busy`, `data-flown`, `data-covered`, `data-flying`, `data-scrolling`, `data-hovering`. Dopisać do T6.
- `spec.ts` elementu jest wymagany tylko wtedy, gdy jego `doc.ts` ma klawiaturę (strażnik `folders.test.ts`). `InCard` wypada z T16.
- Linia `label` i `caption` ma tę samą parzystość co komórka: H − 2 × round((H − linia) / 2), bo przy 125 % litery stały 0,66 px za nisko. Środek liter do 0,5 px, przy 150 % do 0,7.
- Okno ma wysokość parzystej liczby pikseli (`calc-size`), inaczej stoi między pikselami.
- Baton w torze i w polu ma szerokość treści (`--ts-place-least: 0`).
- Fokus pola rysuje osobna część po miejscu do pisania (`ring('edge')`); w selektorze stoi dwa razy `:focus-within`, bo WebKit nie odświeża sąsiada samego `:focus-within`.
- `[dir='rtl']`, nie `:dir(rtl)`, bo Lightning CSS u konsumenta zamienia je na `:lang()`.
- Field sprawdza wartość przy wyjściu z pola (`validationMode="onBlur"`); w zwykłym `<form>` przeglądarka pokazuje własny dymek, więc formularz robi element Form (P6).
- Pole nad rzędem: Field obejmuje cały rząd (`Group columns={['fill','hug']}`), a pola obok siebie stoją w siatce; Field nie staje w rzędzie z batonem (`inRow: false`).
- Kolumna nazw przy `aside` ma stałą szerokość `tile`, więc kontrolki zaczynają się na jednej linii bez wspólnej siatki.
- Inline edit jest zawsze polem, które wygląda jak tekst wokół; Enter i wyjście zapisują, Escape oddaje. Wielkość bierze z `Text` albo `Heading`, w którym stoi.
- Krok 4, do dopisania w `log.md`: znak z napisem to `box` z `look="bare"` i `lines="many"` jako `<label>`, a sam znak nosi rolę i fokus; nazwę daje zawsze `aria-labelledby`, bo w Field Base UI podpisuje każdy znak nazwą pola; wyłączenie z grupy i z Field niesie `OffScope`, z którego mają czytać też kontrolki spoza Base UI (Slider, Date field, Dropzone); kciuk Switcha to `Pill look="knob"` między dwoma miejscami; tor Switcha zmienia kolor od razu, bo przy przenikaniu biały kciuk ginął na białym torze; ptaszek odsłania `clip-path`, nie `stroke-dashoffset`.

## Weryfikacja

- `bun run typecheck` -> 0; `bunx eslint src test` -> 0; `bunx vitest run` -> 412 passed; `bunx playwright test src/components` -> 74 passed (Chromium i WebKit), po znakach.
- `bun run build` (paczka i `next build`) -> 0, przed polami.
- Playwright: `src/components/{input,field,inline-edit,link}` -> 26 passed (Chromium i WebKit). Pełny przebieg przed poprawkami: 323 passed, 65 failed, z czego prawdziwe błędy naprawione, a reszta to stare założenia testu `fit` (poprawia `ab96…`).
- Nie uruchomiono: przebieg na `HARNESS_FROM=dist` z powierzchniami i polami, `next build` po polach, Firefox, prawdziwy dotyk, `bun run perf` po polach.

## Ślepe uliczki

- Baseline w rzędzie z Field i batonem: baton z samą ikoną nie ma linii tekstu, a komunikat poza układem nachodzi na treść; dlatego Field obejmuje rząd.
- `subgrid` dla nazw obok: bez siatki rodzica zmienia się w kolumny niejawne; dlatego stała szerokość.

## Reguły i zakazy

- Wysyłka na GitHuba, pull request i merge tylko na słowo właściciela; nie padło. Bez atrybucji AI.
- Subagent w głównym folderze nie używa gita. Kilku piszących naraz dostaje kopie z `ship.py worktree`.
- Zapis plików tylko Write, Edit, `file-replace` albo skrypt Pythona z `write_bytes`; zapis z powłoki (heredoc, `sed -i`) blokuje hook. `mdformat` przepisuje Markdown przy commicie: `git add` i commit drugi raz.
- Zero komentarzy w kodzie, plik do 200 linii, funkcja do 50, klocek CSS do 300. W klockach żadnych liczb z jednostką. Publiczna zmienna `--ts-*` ma jeden filar.
- Najwyżej 10 wykonawców razem z krytykami, przy wolnej pamięci poniżej 4 GB o połowę mniej; przeglądarki przez `node {G}/tmp/scripts/browser.mjs <kto> -- "<polecenie>"`, ciężkie rzeczy przez `node {G}/tmp/scripts/heavy.mjs <kto> -- "<polecenie>"`.
- „Generale”, krótko, bez tabel w rozmowie; szkiców nie pokazywać.

## Następny krok

1. Reszta kroku 5: klocki `media` i `swap`; Avatar, Tooltip (lot okienka według D6, ucięte napisy T14 z `behavior/cut-text` od `ac7f…`). Wzory: `sed -n '/### Badge/,/### Status dot/p'`, `### Kbd`, `### Tooltip`, `### Avatar` w `docs/research/patterns.md`.
2. Kroki 6–8 według planu, potem pilot Listbox i paczki.
3. Po raporcie `ab96…`: dołączyć testy przekrojowe, puścić całość, naprawić prawdziwe błędy.

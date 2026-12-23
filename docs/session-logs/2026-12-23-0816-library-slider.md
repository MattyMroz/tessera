---
kind: session
status: in-progress
updated: 2026-12-23T08:32:06Z
transcript: C:/Users/MattyMroz/.claude/projects/c--Users-MattyMroz-Desktop-PROJECTS-tessera/830dd584-267c-4e2e-827d-0940b9bed8c1.jsonl
---

# Punkt wznowienia: budowa nowej Tessery, faza 3, kroki 1–7 zacommitowane, krok 8 u czterech wykonawców

Zastępuje wszystkie wcześniejsze zapisy, także `2026-12-23-0719-library-tooltip.md` i te z `{G}/docs/session-logs/`, które wskazuje hook po kompaktowaniu; czyta się tylko ten.

## Cel

Właściciel 23.12 odrzucił wszystkie elementy. Powstaje nowa Tessera od zera: poprawne filary, na nich każdy element, jedno źródło prawdy, testy, kompletne demo, logo. Aktywny cel (`/goal`, hook Stop nie pozwala skończyć tury, dopóki się nie spełni; nie prosi się właściciela o jego zdjęcie):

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
2. `docs/specification.md` (REQUIRED, 117 KB, ok. 40 tys. tokenów, `allow_large`): wersja 9 z poprawkami z budowy.
3. `docs/reviews/library-owner-2026-12-23.md` (REQUIRED, 11 KB): słowa właściciela z dnia.
4. Kod (REQUIRED, krótki): `packages/tessera/src/pillars/*/*.css`, `src/blocks/*/*.{css,tsx}`, `src/components/{button,toggle-group,dialog,slider,progress,select}/*.tsx`, `src/behavior/slide/*.ts`, `src/behavior/sliding/{ride,flight,highlight,lit,look}.ts`, `src/behavior/things.ts`.
5. `docs/research/patterns.md` (ON DEMAND, 68 KB, sekcja elementu: `sed -n '/#### <Element>/,/#### /p'`), `docs/research/old-library.md` (tylko „Pułapki”: `sed -n '/## Pułapki/,/^## [^P]/p'`).
6. `{G}/tmp/build/worker-3/src/` (ON DEMAND przy Sortable list, Table), `{G}/tmp/spec/round4-screens.png` i `{G}/tmp/spec/dark-target.png` kolumna B (przyjęty wygląd), `{G}/tmp/spec/screens4/{kit4.mjs,parts104.py}` (klocki, miejsca, osie każdego elementu), `{G}/tmp/build/plan-1/probe/state.tsx` (92 części Base UI w każdym stanie), `{G}/tmp/plans/standards-1-feasibility.md`.
7. Stary kod do zachowań i testów: `{G}/packages/tessera/src/components/<element>`, `{G}/apps/docs/tests/<element>.spec.ts`.

### Wytworzone po zapisie z 07:37 (commity `07f10b6` listy i karty, `91208b6` Slider i Progress, `dbd852d` jeden front w szynie)

- Klocek `blocks/bar` (rail i well, odcinki, lista udziałów, `from`/`to`, kropki, `unknown`, miejsca `grip` i `gripStart`; bez `shape`), `behavior/slide/` (`way.ts` czysta matematyka, `hold-grip.ts` ciągnięcie, `use-slide.ts`, `focus-grip.ts`, `slide.spec.ts`, `slide-touch.spec.ts`), `behavior/number-text.ts` (liczba w napisie, przecinek jako grupowanie albo dziesiętny), `behavior/form-reset.ts`, `range.ts` `fillOfPart`.
- `components/slider/` (jeden uchwyt albo `range` z `lowLabel`, `highLabel`; `bare`, `aside`, `dots`, `format`, `onValueCommit`; wartość wpisywana dwuklikiem, na dotyku stuknięciem, ciągnięta w bok) i `components/progress/` (odcinki, linia, nieznany).
- Osie: `text.drag`, `swap.align=end`; `text[data-typed]` bierze wielkość z miejsca (`--ts-own-*`), a `--_lift` mówi, czy podnieść tekst w polu (tylko w rzeczach ze skalą `press-rest`).
- `message` ma znacznik `[data-part='body']`, `field` ma `[data-part='head']`; oba zawijają rząd, zanim słowo się złamie.
- Poprawki Menu i Select ze znalezisk `ab96…`: `select-drive.ts` liczy z pełnej wysokości treści (koniec migania), szczelina wierszy należy do sąsiadów (`row::before`), tytuł grupy z wielokropkiem i bez zbędnego `near` nad pierwszą grupą, nieaktywny wiersz bez tła, `View tabIndex={undefined}` w Menu, `text-wrap-style` zamiast `text-wrap`, `end` kafelka w kolorze napisu (`--ts-place-quiet`).
- `Extremes` w `icon`, `spinner`, `tessera`. Obrazy: `{G}/tmp/build/bars/{second,third,typed,wraps}.png`.
- Specyfikacja: wiersze `bar`, `swap`, `text` w tabeli klocków, S9, opis Slidera, A6 (`onValueCommit`, `bare`).

## Głos użytkownika

- Pełne słowa z 23.12 są w `docs/reviews/library-owner-2026-12-23.md`. Najważniejsze, dosłownie:
  - „[…] robisz plan. Plan ma być 3 razy oceniony i potem ten plan wykonujesz przez armię subagentów i robisz jeden element po kolei, iteracyjnie, aż będzie tak wypieszczony, że jego duplikacja będzie zrobiona. […] Ja chcę mieć jak najmniejszy udział […] Jeżeli uważasz, że dany wariant jest niepoprawny, nie pokazujesz mi go.”
  - „przepisać każdy element TypeScripta, żeby wyglądał według najlepszych zasad TypeScriptowych. Wszystko tam ma być w 100% poprawne, pisane super, bez żadnych komentarzy”
  - 03:15 (najnowsze): „masz się wzorować na zasadach, które na przykład poprawnie zrobione, czyli wszystko ma ze sobą się spinać, tak? Wszystko ma mieć jedno źródło prawdy lub mieć odpowiednie standardy, tak? Chodzi o to, że wszystko ma tworzyć tak naprawdę całość.”
- Otwartych pytań do właściciela nie ma; nie wraca się do niego z pytaniami ani szkicami. Logo: 20 wariantów pokazanych (`{G}/tmp/logo/board.png`), nie wybrał; w demo stoi 07.

## Stan repo

- `feat/standards` w kopii roboczej, HEAD `dbd852d` i commit z dziennikiem po nim. `{G}` stoi na `feat/slider` (`ba7e65b`) ze starym kodem: tylko do czytania. PR #8 otwarty, nic z nocy nie wyszło.
- Kopie moje do zamknięcia (`ship.py close <ścieżka> --reason "dołączone do feat/standards"` z `~/.claude/skills/ship/scripts/ship.py`, spoza kopii): `feat-lint`, `feat-docs-api`, `feat-display-elements`, `feat-behavior`. Cudze: `build-bun-1-5` i `stash@{0}`.
- Podgląd właściciela (stara strona) na http://localhost:4450: nie zatrzymywać. Moja strona testowa na 4320 biegnie w tle (zadanie `bhqx022m3`: `HARNESS_PORT=4320 bun --watch --conditions=source test/browser/serve.ts`; po błędzie składni w źródłach pada i trzeba ją postawić od nowa). Testy puszczam na porcie 4330.

## Wykonawcy w toku

- `ab96d49b5b4a5106b` (Opus): testy przekrojowe w `test/browser/`; kopia `feat-contract`, gałąź `feat/contract` (`94f4bc4`), port 4321; u mnie dołączone do `54723be`. Ma gotowe `colors`, `edges`, `jump`, testy wierszy i okienek; czeka na mój commit, żeby dołączyć poprawki, Slider i Progress, potem odda raport. Wie o moich rozstrzygnięciach (okna od 320 px, `end` kafelka w tuszu, `body` i `head`). Po wyniku: dołączyć `feat/contract`, puścić całość, prawdziwe błędy naprawić w klocku. `test/guards/` poprawiam ja.
- Cztery zlecenia kroku 8 (Opus, uruchomione 08:25Z, wspólna część `{G}/tmp/briefs/axes-common.md`, baza `dbd852d`): każdy buduje osie swoich klocków, a potem elementy, które ich używają, commituje w swojej kopii i kończy raportem w rozmowie. Po wyniku: przeczytać raport i kod, obejrzeć obrazy w `{G}/tmp/build/<element>/`, dołączyć gałąź pojedynczo (konflikty możliwe w `LATER` i w tabeli klocków), puścić strażników i testy, wpisać decyzje do dziennika, zamknąć kopię `ship.py close`.
  - `ad1982a0faf771260`: `.worktrees/feat-axes-rows` (`feat/axes-rows`, porty 4331/4332): `row` i `split`; Splitter, Accordion, Collapsible, Tree, Table.
  - `a28a148a96d5b10b9`: `.worktrees/feat-axes-folders` (`feat/axes-folders`, 4333/4334): `pill` folder, line, range, `surface.joined`, `track.more`; Tabs, Button group, Toolbar, Calendar.
  - `ae27076a7d8f463a0`: `.worktrees/feat-axes-layers` (`feat/axes-layers`, 4335/4336): `layer` side, corner, sticky, align, stack, `surface` bar, corner, cut, `view` snap, count; Sheet, Toast, Popover, Preview card, Choice card, Carousel, Affix, Selection bar.
  - `aa8edb506cf07ce09`: `.worktrees/feat-axes-signs` (`feat/axes-signs`, 4337/4338): `text` waiting, language, `mark` number, share, paint, `media` drawing, spectrum, share, waiting, `bar` ring; Skeleton, Code, Progress ring, Meter, Stepper, Rating, Swatch, Picture, Image compare.
- Dwaj krytycy bramki „Oddanie” (Opus, tylko do odczytu, uruchomieni 08:30Z), 28 elementów: `a8168ec9741f99871` wygląd, raport `{G}/tmp/build/critic-look/report.md`; `a5da192d81d3f7f5c` zachowanie i kod, raport `{G}/tmp/build/critic-code/report.md`. Po wyniku: znaleziska sprawdzić, każde prawdziwe najpierw dostaje test (E1), potem poprawkę w filarze albo klocku; decyzje do dziennika.
- Paczki fazy 4 są rozpisane w `{G}/tmp/briefs/packages.md` (A–J, 51 elementów, z kolejnością i wymaganiami); ruszają po odebraniu kroku 8 i poprawkach krytyków.
- Zakończeni i odebrani: `ac7fae351fd1834c9`, `a5af5209a6b708918`, `a2d4d1d21b5c09199`, `a83f2aee88581beb4`.

## Stan pracy

- DONE: faza 0; filary; klocki `cell, box, ring, mark, text (bez waiting, language), group, track (bez more), pill (hover, chosen, raised, full, knob), view (bez snap, count), surface (bez bar, corner, joined, cut), message, layer (anchor, over, tip, center), field, media, swap, row (bez toggle, actions, panel, branches, column, level, columns, numeric, head), split (bez grip, drag), bar (bez shape)`; elementy Button, Text, Heading, Link, Icon, Spinner, Group, Tessera, Toggle group, Card, Alert, Dialog, Input, Field, Inline edit, Checkbox, Radio, Switch, Badge, Tag, Kbd, Avatar, Tooltip, Menu, Select, Slider, Progress. Lista braków osi stoi w `LATER` w `test/guards/block-axes.test.ts`.
- Repozytorium nie ma formatera: `prettier` bez ustawień zepsuł raz styl 28 plików; nigdy więcej na plikach repozytorium.
- Zrobione po tym: przebieg `HARNESS_FROM=dist` `src/components src/behavior` 376 passed, `bun run build` z `next build` 0, wymuszone kolory Windows w filarach (`13d0469`), szerokość akcji w karcie i pola w kolumnie (`2a58034`).
- W TOKU u mnie, gdy wykonawcy pracują: warstwa danych i strony demo (`apps/demo`).
- NOT STARTED: pełny przebieg w obu przeglądarkach po dołączeniu `feat/contract`, bramka „Oddanie” dla wszystkich wzorców (dwóch krytyków, dist, osiem błędów celowych, budżet), fazy 4–7. Elementy, które robią już wykonawcy kroku 8, wypadają z paczek P1–P17.
- Nieobejrzane: dotyk, od prawej w obrazach, `aside` suwaka od progu `medium`, podmenu na 390 px, film wsuwania wartości w Select (`{S}/frames.mjs` pada na animacji przewijania z nieskończonym czasem: trzeba ją pominąć), tooltip w `sm`, `lg`, `xl`.

## Decyzje podjęte przy budowie (wszystkie są już w `docs/decisions/log.md`; tu tylko przypomnienie)

- Krok 4: znak z napisem to `box` z `look="bare"` i `lines="many"` jako `<label>`, a sam znak nosi rolę i fokus; nazwę daje zawsze `aria-labelledby`, bo w Field Base UI podpisuje każdy znak nazwą pola; wyłączenie z grupy i z Field niesie `OffScope`, z którego mają czytać też kontrolki spoza Base UI (Slider, Date field, Dropzone); kciuk Switcha to `Pill look="knob"` między dwoma miejscami; tor Switcha zmienia kolor od razu; ptaszek odsłania `clip-path`.
- Pudełko z własną mniejszą wysokością (`inner`, `line`, `tall`) ma rolę `caption`; `cell` ma `label`.
- Tooltip ma własny silnik (`behavior/tip`), a Base UI daje mu tylko portal, położenie i przejścia, bo wymaga zarejestrowanego wyzwalacza, skacze między wyzwalaczami i przy każdym stawia nasłuchy. Dymek ma `pointer-events: none`. Ucięty napis stoi nad rzeczą. Lot tylko w tej samej grupie albo torze.
- W locie zamienia się cała treść naraz (`swap`), tło rysuje ruszająca się ramka, a brzegi gasną miękko gradientem.
- Rzecz w pełnym pudełku (`solid`) stoi na podłożu `ink`: filary podają tam tusz, cichy, krawędź i kroki z przeciwnego trybu.
- Kolumny listy robi `subgrid`; lista wystaje poza linię treści o S w kolumnie (`--ts-place-line`), a w rzędzie nie.
- Wybór w wierszu ma tło tylko z `<Pill look="chosen" />`; w Menu i Select zostaje sam znak. Jadące podświetlenie bierze ton rzeczy, do której leci.
- Podmenu prowadzi własny nasłuch (`behavior/submenu`), bo trójkąt Base UI zamyka po czasie i blokuje wiersze.
- Lista Select leży tekstem na tekście, a gdy cała treść się nie mieści albo jest dotyk, stoi `near` pod polem.
- Skala 125 i 150 %: stałe w pikselach (`slack`) też są zaokrąglone do piksela ekranu.
- Slider: w ręku pokazuje surowy udział (stan Reacta), a wartość skacze po krokach; krok od `near` pikseli jest „widoczny” i wtedy kafelek dojeżdża przejściem, a drobniejszy idzie za ręką bez przejścia. Czas przejścia zmienia skrypt przez `--ts-motion-move` na torze, więc lot po wciśnięciu ląduje pod kursorem po `move`, także gdy ręka już jedzie. Klik wybiera najbliższy krok, ciągnięcie czeka na dojechanie do kroku. Utrata wskaźnika i Escape oddają wartość sprzed ciągnięcia. Palec niczego nie rusza, dopóki nie wiadomo, że nie przewija. Wartość ciągnięta w bok idzie jeden do jednego z kafelkiem, bo właściciel: „to jest to samo […] powinno to tak działać”.
- Wpisywana wartość to cały napis z zaznaczoną liczbą, więc jednostka i cyfry nie ruszają się przy otwarciu.
- Tor ustępuje za krańcem przez `scale` od przeciwnego brzegu, najwyżej o `near`, po 15 × `near` drogi.

## Weryfikacja

- `bun run typecheck` -> 0; `bunx eslint src test` -> 0; `bunx vitest run --maxWorkers=6` -> 522 passed (przed zmianą stylu plików; po niej tylko `typecheck` -> 0).
- `bunx playwright test src/components/slider src/behavior/slide` -> 41 passed; razem z `select menu inline-edit field` -> 85 passed, 2 failed (test liczył krok od złej kropki, poprawiony) w Chromium i WebKit.
- `bunx playwright test test/browser/{fit,hits,states,focus}.spec.ts` -> 638 passed, 78 failed: suwak w `fit` (rząd zachodzi, bo test nie zna `field` bez głowy), `menu/Extremes` i `select/InRow` (starsze testy nie znają okienek), pierścienie (wyżej). Nowsze wersje tych testów są w `feat/contract`.
- Nie uruchomiono: przebieg na `HARNESS_FROM=dist` i `next build`, Firefox, prawdziwy dotyk, `bun run perf`.

## Ślepe uliczki

- Baseline w rzędzie z Field i batonem: komunikat poza układem nachodzi na treść; dlatego Field obejmuje rząd.
- `subgrid` dla nazw obok: bez siatki rodzica zmienia się w kolumny niejawne; dlatego stała szerokość.
- Lot tooltipa przez `Pill` obok pudełka: napis musiałby być przycinany osobno; dlatego ramka to `content` warstwy, a wypełnienie to korzeń `swap`.
- `grid-area: 1 / 1` dla rzeczy `position: absolute` w siatce sięga krawędzi paddingu; trzeba `1 / 1 / 2 / 2`; `justify-items` na niej nie działa, trzeba `justify-self: unsafe center`.
- `text-wrap: pretty` włącza zawijanie i kasuje `white-space: nowrap` z komórki; dlatego `text-wrap-style`.
- `git checkout HEAD -- <pliki>` na niezacommitowanej pracy odrzuca strażnik komend: nie obchodzić, poprawiać edycją.

## Reguły i zakazy

- Wysyłka na GitHuba, pull request i merge tylko na słowo właściciela; nie padło. Bez atrybucji AI.
- Subagent w głównym folderze nie używa gita. Kilku piszących naraz dostaje kopie z `ship.py worktree`.
- Zapis plików tylko Write, Edit, `file-replace` albo skrypt Pythona z `write_bytes`; zapis z powłoki blokuje hook. `mdformat` przepisuje Markdown przy commicie: `git add` i commit drugi raz.
- Zero komentarzy w kodzie, plik do 200 linii, funkcja do 50, klocek CSS do 300. W klockach żadnych liczb większych niż 1 poza `* 2` i `/ 2`. Publiczna zmienna `--ts-*` ma jeden filar.
- Najwyżej 10 wykonawców razem z krytykami, przy wolnej pamięci poniżej 4 GB o połowę mniej; przeglądarki przez `node {G}/tmp/scripts/browser.mjs <kto> -- "<polecenie>"`, ciężkie rzeczy przez `node {G}/tmp/scripts/heavy.mjs <kto> -- "<polecenie>"`.
- „Generale”, krótko, bez tabel w rozmowie; szkiców nie pokazywać.

## Następny krok

1. Zbudowana paczka i `next build` na dzisiejszych wzorcach, wymuszone kolory (B10), krytycy wyglądu i zachowania dla 28 elementów.
2. Dołączyć `feat/contract`, pełny przebieg w obu przeglądarkach w tle, naprawa prawdziwych błędów w klockach.
3. Odebrać cztery zlecenia kroku 8, potem bramka „Oddanie”, pilot Listbox i reszta paczek P1–P17 (bez elementów zrobionych w kroku 8).

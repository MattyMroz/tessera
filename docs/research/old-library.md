# Instrukcje dawnej biblioteki

Zapis z 23.12, zanim biblioteka zaczęła powstawać od nowa. Obowiązuje tylko sekcja „Pułapki”: te błędy już się zdarzyły. Wszystko inne opisuje kod, którego nie ma, i niczego nie nakazuje. Plik zniknie, gdy każda pułapka będzie miała test albo zasadę w nowej bibliotece.

System stylu i komponentów React (`@mattymroz/tessera`) dla aplikacji właściciela: konsument składa interfejs z części Tessery i nie pisze własnych stylów. Repo to bun workspace z jedną paczką i stroną dokumentacji, w której jest też laboratorium dla testów (`/lab`).

## Bramki jakości

```sh
bun run check          # typecheck (TS 7) → build (tsdown, potem next build) → eslint → bunx vitest run --maxWorkers=6 → Playwright (test:browser)
bun run dev            # tsdown --watch paczki i next dev strony równolegle
bun run perf           # build, potem T1–T5, N8 i S-A na /lab/stress (Chromium, CPU 4x, mediana z 5, ok. 2,5 min); poza check i CI
bun run perf:save      # to samo i zapis apps/docs/perf/last.json jako nowego punktu odniesienia
                       # perf oblewa, gdy pomiar jest ponad 2× gorszy od last.json (ten sam Chromium i CPU); uruchom przed i po każdej zmianie ruchu, przepisu albo filaru
SKIP=no-commit-to-branch prek run --all-files   # hooki commitów na całym drzewie (na main bez SKIP zawsze czerwone)
```

- IMPORTANT: testy tylko `bunx vitest run`, NIGDY `bun run test`.
- Lokalnie nie uruchamiasz pełnego `bun run check`, bo pełne testy przeglądarkowe są za ciężkie i za długie, żeby puszczać je za każdym razem; zamiast tego szybkie bramki (`bun run typecheck`, `bun run build`, `bun run lint`, `bunx vitest run --maxWorkers=6`) i Playwright tylko dla speców zmienianego elementu. Całość rozstrzyga zielone CI przed merge.
- Playwright biegnie tylko na budowie produkcyjnej. W `apps/docs`: `bunx next build` (ok. 20 s, działa obok `next dev`), potem `bunx playwright test tests/<element>.spec.ts --project=chromium`.
- Plik z listy `TIMED` w `playwright.config.ts` (mierzy czas i klatki) uruchamiasz z `LAB_PART=chromium-timed`, bo samo `--project=chromium-timed` puszcza przez zależności wszystkie testy.
- Zmiana filaru albo przepisu dotyka wszystkich elementów, więc lokalnie dokładasz specy przekrojowe `interaction`, `symmetry`, `scale` i `lab`.
- Playwright tylko headless, 19 workerów (20 rdzeni logicznych bez jednego; decyzja właściciela 03.11) i jedno powtórzenie testu, który padł pod obciążeniem (`playwright.config.ts`); test, który pada dwa razy, to błąd. Pliki `TIMED` i `jump.spec.ts` biegną po reszcie z jednym workerem, bo pod obciążeniem padają także w powtórce. WebKit ma 6 workerów, bo na Windows liczy animacje na głównym wątku. Gdy naraz idzie kilka ciężkich rzeczy, `--workers=6`.
- Hook pre-push uruchamia cztery pierwsze kroki `bun run check` w tej samej kolejności: build przed lintem, bo wtyczka ESLint konsumenta jest czytana z `dist`. Testy przeglądarkowe biegną w CI (repo publiczne, minuty GitHuba za darmo; decyzja właściciela 03.11); merge do `main` tylko przy zielonym CI.
- Po klonie: `git config --local core.autocrlf false`, `prek install`, a w `apps/docs` `bunx playwright install chromium webkit` (bez przeglądarek `check` pada na ostatnim kroku; CI instaluje je sam).
- Podgląd właściciela to `bunx next dev -p 4450` w `apps/docs` (http://localhost:4450). Nie zatrzymujesz go i nie puszczasz na nim testów.

## Twarde reguły

- IMPORTANT: każda zmiana jest globalna: idzie do filaru albo przepisu i dziedziczą ją wszystkie elementy. Nigdy nie stylujesz jednego elementu osobno.
- IMPORTANT: żadnej zmiany bez researchu, jak zrobili to najlepsi.
- IMPORTANT: zaplanuj → wykonaj → oceń.
- Materiały źródłowe: `D:/cold/tessera-tmp/index.md`; wzory właściciela z 21.12 w `tmp/ref/`.
- Commit lokalny po każdym kroku, który działa, według skilla `commit`, bo praca niezapisana ginie razem z sesją.
- Push, pull request i merge tylko na wyraźne słowo właściciela, bo repozytorium jest publiczne.
- Kilku piszących wykonawców naraz pracuje w osobnych worktree według skilla `ship` (`ship.py worktree`), każdy commituje tylko u siebie. W jednym folderze jeden zły import daje właścicielowi błąd 500 na każdej podstronie, a commit pada, gdy pliki zmieniają się w trakcie hooków.
- Subagent w głównym folderze nie wykonuje żadnych komend git.
- `main` dostaje tylko squash merge PR (hook `no-commit-to-branch`). Praca na branchach w worktree `.worktrees/<nazwa>`. Tytuł PR = nagłówek commita, opis PR = streszczenie (ustawienie repo: domyślna wiadomość squash = tytuł i opis PR).
- Commit: `type(scope): description`, scope obowiązkowy z zamkniętej listy `--scopes` w `.pre-commit-config.yaml`; pod nagłówkiem streszczenie. Kontrole nie biegną przy commicie: szybkie idą w hooku pre-push, przeglądarkowe w CI (decyzja właściciela 03.11). Zero śladów AI w commitach i PR. Strażnicy hooków w `.hooks/` to kopie z repozytorium `agents`; nie edytuj ich tutaj, aktualizacja to ponowne skopiowanie.
- Kod etapu nie powstaje bez kontraktu w `docs/plans/` zaakceptowanego przez właściciela.
- Status przed oceną właściciela na żywo, w kompozycji, to najwyżej „gotowe do oceny”.
- Zero legacy: bez warstw zgodności z v1/v2, aliasów starych nazw i słowa `legacy` w kodzie. Kod przenoszony z v2 przepisuj na model v3.
- Zero pustych folderów i pakietów „na zapas”: folder powstaje z pierwszym plikiem.
- IMPORTANT: zero komentarzy w kodzie (TS, TSX, CSS, skrypty, testy, fixture), także WHY, poza nagłówkami części pliku (`// ── Types ───…`, skill `coding`, nie w testach); kod tłumaczy się nazwami stałych, funkcji i plików. Powód, którego nie da się wyrazić nazwą, trafia do `docs/` (decyzja, plan) albo do opisu commita.
- Kod, nazwy, git i tekst UI po angielsku; dokumenty w `docs/` i ten plik po polsku.
- Zależności tylko przez bun: `bun add` w katalogu członka workspace, wspólne wersje przez `catalog:` w korzeniowym `package.json`.
- YOU MUST edytować pliki tylko narzędziami Edit/Write. Nigdy PowerShell (`Set-Content`, `Out-File`) ani skrypty: PS 5.1 robi mojibake z polskich znaków. Pliki są UTF-8 + LF (`.gitattributes`).

## Praca nad elementem (decyzja właściciela 03.11)

Pojedynczy element robisz do akceptacji właściciela, zanim zaczniesz następny. Gdy właściciel zamawia cały zestaw, elementy powstają równolegle, a on ocenia każdy osobno na jego stronie. Zanim założysz nowy element, sprawdź, czy istniejący nie robi tego samego, bo właściciel odrzuca podwójne elementy (wiersz ustawienia to `Item`, pasek linków to `Nav`). Pełny proces: skill `tessera-element` (`.claude/skills/tessera-element/SKILL.md`), wczytywany przy każdej pracy nad elementem i po każdym `/compact`. Kolejność kroków i bramki żyją tylko w skillu: co budujemy (karta z referencji) → warianty na żywo → plan → kod → dowody → ocena właściciela → zapis; każdy krok kończy się decyzją właściciela. Skilla nie testujesz osobno na agencie: sprawdza go praca nad następnym elementem, a porażka wraca jako jego poprawka.

## Wygląd, ruch i dowody

- Każdy element interaktywny używa wszystkich filarów: wejście hovera w jednej klatce, gaśnięcie `hover-out` 150 ms, krok wciśnięcia, drabinka stanów, promień z filaru `shape` i ruch tylko z kategorii filaru `motion`; element bez któregoś z nich jest błędny, bo wyłączony tor Switcha miał spoczynek równy hoverowi i wciśnięciu, a błąd złapał właściciel, nie testy.
- Grupę wciśnięcia i czasy ruchu każdego elementu pilnuje `interaction.spec.ts`; wejścia hovera, drabinki stanów i promienia z `shape` nie pilnuje żaden strażnik, więc sprawdzasz je sam.
- Gdy właściciel wskaże post z X jako wzór ruchu, odtwarzasz ruch 1:1 z klatek posta (kolejność, nakładanie, czasy), bez własnych wariantów inspirowanych innymi postami, bo własne warianty tooltipa nakładały teksty, których wzór nie nakłada.
- Przed planem ruchu Sonnet mierzy klatki wzoru, a prowadzący sam ogląda zestawienie klatek wzoru.
- Nowy wariant ruchu pokazujesz obok poprzedniej wersji, nie zamiast niej.
- Wygląd bierzesz z wzoru (MangaShift desktop, referencje z X), nie wymyślasz go; kodu z MangaShift nie przenosisz, bo Tessera ma własny model warstw.
- Każdą zmianę wyglądu oglądasz na własnym powiększonym zrzucie Playwright, zanim napiszesz właścicielowi, że jest, bo kolejne nieobejrzane wersje Selecta miały domyślny znak Base UI, pudełko radia zamiast kropki i rozciągnięty szewron.
- Wynik albo propozycję dajesz właścicielowi dopiero po zielonych bramkach lokalnych, przeczytaniu kodu u źródła i obejrzeniu zrzutów z bliska (DSF 1 / 1,25 / 1,5, jasny i ciemny), bo zielone bramki przepuściły błędy wyglądu, które wyszły dopiero na zrzutach.
- Poprawka ruchu albo interakcji zaczyna się od testu, który odtwarza dokładnie ruch ze zgłoszenia właściciela (szybki i wolny, kilka powiększeń) i jest czerwony; bez czerwonego testu nie ma poprawki, bo testy z wolnym ruchem myszy przechodziły, a u właściciela podmenu nadal mrugało.
- Dowodem poprawki ruchu jest film z prawdziwych klatek przed i po (screencast CDP i ffmpeg, kursor dorysowany) z licznikiem klatek; zgłoszenie zamyka słowo właściciela po obejrzeniu filmu.

## Model warstw

Trzy piętra w `packages/tessera/src/`: **filary** → **przepisy** → **elementy**; motyw to tylko zestaw wyborów filarów. Filarów jest dziesięć: kolor, pismo, odstępy, rozmiar, układ, kształt, głębia, stany, fokus, ruch; każdy ma stronę `/docs/pillars/<nazwa>` z regułą i wersjami do wyboru. W testach i starszych dokumentach filar nazywa się silnikiem (`engine`). Pełna lista reguł ze strażnikami i wyjątkami jest w `docs/structure.md`, „Reguły wzrostu”; czytasz ją przed zmianą filaru, przepisu albo CSS elementu.

- `pillars/<filar>.css` to jedyne miejsce liczb i kolorów: wejścia (`data-*`, `--ts-in-<filar>-*`) → wyjścia `--ts-<filar>-<rola>`. Filar czyta tylko wyjścia filarów, od których zależy. Publiczne API to te wyjścia i klucze wartości instancji `--ts-i-*` (`parts/instance.ts`).
- `pillars/color.css` jest generowany (`bun run generate:colors` w paczce, dane w `scripts/palette.ts`); nie edytuj go ręcznie. Pary kolorów i ich progi są w `src/theme/color-spec.ts`; słabsza para to nazwany wyjątek z powodem.
- `recipes/<przepis>.css` składa wygląd z wyjść filarów. Najpierw używasz wspólnych przepisów przez `data-recipe`: `control`, `surface`, `row`, `indicator`, `focus`, `text`. Własny przepis o nazwie elementu powstaje dopiero wtedy, gdy wygląd się z nich nie składa.
- W przepisie nie ma liczb poza `0`, `1`, `-1`, `100%`, `100cqi` i `1fr`, nie ma kolorów, prefiksów producenta, `@starting-style` ani selektorów `~`, `+`, `:root`, `html`, `body`. Funkcje tylko `calc`, `min`, `max`, `clamp` i `color-mix(in oklab, …)`. Brakującą wartość dopisujesz do filaru jako wspólną.
- Ton (`data-tone`) jest osią obok wariantu, nie nowym wariantem; powierzchnia z tonem bez obrysu.
- `components/<nazwa>/` ma wszystko, co należy do elementu: `<nazwa>.tsx` (import `@mattymroz/tessera/<nazwa>`), prywatne pomocniki, ich testy i opcjonalnie `<nazwa>.css` z samym rozmieszczeniem części (`display`, `gap`, wyrównania, `flex*`, `order`, siatka). Rozmiar, pozycja, kolor, promień, cień, ruch i własny `:focus-visible` należą do przepisów i filarów.
- TSX elementu: bez `className` i budowania klas; `style` tylko jako obiekt literalny z kluczami `--ts-i-*`; bez liczb poza `0`, `1`, `-1` (także w stałych) i bez atrybutów wyglądu SVG. Propsy elementu i części Base UI idą przez typ `Unstyled` (`parts/unstyled.ts`), który zdejmuje `className`, `style` i `render`.
- Glify elementów i ikony strony pochodzą z lucide: domyślny import modułu jednej ikony (`import Check from 'lucide-react/icons/check'`), bez propsów wyglądu; rozmiar daje slot, grubość kreski przepis (`docs/decisions/e3-icons.md`).
- Element nie zawiera tekstu UI w żadnym języku: każda etykieta (np. `cancelLabel` w `confirm()`) to wymagany prop bez wartości domyślnej; `onClick` tylko na elemencie interaktywnym albo kontenerze widżetu złożonego z rolą (`radiogroup`).
- Pomiar DOM i zapis wartości z pomiaru (`writeInstance`) tylko w plikach z listy `MEASURING_FILES`, a czas zachowania tylko jako stała z listy `TIME_CONSTANTS`; obie listy są w `packages/tessera/test/guards/contracts.test.ts`.
- Zmiana wyglądu jednego elementu = wariant przepisu, nie token elementu. Poprawki wyglądu idą do filarów i przepisów, nie do elementów.
- Pilnują tego `packages/tessera/test/guards/css-layers.ts`, `packages/tessera/test/guards/contracts.test.ts`, `packages/tessera/test/guards/colors.test.ts` i lokalna reguła ESLint `packages/tessera/test/guards/component-appearance.ts`. Nowa reguła dostaje strażnika od razu: biała lista plus jawne wyjątki z powodem, nigdy kopia listy tokenów.

## Wydajność i ruch

Priorytet nr 1 to wydajność. Pełna lista wymagań i budżetów: `docs/specification.md`, sekcja „Wymagania jakościowe”.

- IMPORTANT (reguła właściciela 09.11): wygląd idzie razem z szybkością. Każdy element piszesz od razu tak, żeby był najszybszy, a nie najpierw ładny i potem optymalizowany:
  - w klatce ruchu zero pracy głównego wątku: ruch tylko na kompozytorze, bez animowanego układu, malowania i filtrów poza nazwanym wyjątkiem z pomiarem kosztu;
  - JS tylko raz na zmianę stanu, nigdy w klatce; w jednym przebiegu najpierw wszystkie odczyty DOM, potem wszystkie zapisy, bez przeplatania wymuszonych przeliczeń;
  - w spoczynku żadnej warstwy kompozytora, żadnego nasłuchu na dokumencie per element, żadnego atrybutu na `<html>` zmienianego przy interakcji;
  - dowód przed „gotowe do oceny”: ślad Chromium przy CPU ×4 dla interakcji elementu porównany ze zwykłym przyciskiem w tym samym przebiegu i `bun run perf` przed i po zmianie; regres względem stanu sprzed zmiany to stop i naprawa przed oddaniem.
- Ruch tylko `transform`/`translate`/`scale`/`rotate`/`opacity`. Każdy inny przypadek to nazwany wyjątek z powodem w jednym pliku (dziś: `background-color` płytki przy wyjściu hovera, `width` i `filter` tooltipa w pasku, `stroke-dashoffset` ptaszka; `docs/structure.md`, „Wyjątki strażnika stylów”). Zmiana rozmiaru dzieje się w jednej klatce, nigdy w ruchu.
- Jedna skala czasów: każdy ruch bierze czas i krzywą z kategorii filaru `motion` (`pillars/motion.css`), nigdy własną liczbę elementu: wyjście hovera `hover-out` 150 ms, pogoń `follow` 100 ms (tooltip, przelot okienek), kropka Radio i podmiana słowa `choice` 220 ms, wypełnienie `fill` 260 ms (suwak, postęp), scena `scene` 250 ms (dialog, akordeon), wciśnięcie 50 / 224 ms, pasek przewijania `linger` 800 ms; pigułka ma sprężyny (niżej). Menu, lista rozwijana, podmenu i popover otwierają się i zamykają bez przejścia. Strażnik czasów: `interaction.spec.ts` i `contracts.test.ts`.
- Pigułka (`sliding/`) to jeden mechanizm dla każdego wyboru jednej rzeczy z kilku i dla hovera w grupie: element bierze `usePill` i `Pill`, nigdy własnego tła zaznaczenia. Każda krawędź ma sprężynę: w poziomie przednia dojeżdża w 200 ms, a tylna goni ją w 420 ms (hover 120 i 260 ms), w pionie pigułka jedzie sztywno i wolniej (320 ms, hover 280 ms). Ruch przejęty w locie zachowuje miejsce i prędkość (kolejność krawędzi i sztywny pion: decyzja właściciela 21.12, `docs/decisions/library.md`, „Sliding”).
- Rodzaj slidingu ustawia prop `sliding` albo atrybut `data-sliding` na stronie, fragmencie lub elemencie: `stretch` (domyślny), `glide`, `bounce`, `off`.
- Pigułka to okienko z jednym dłuższym wypełnieniem, oba tylko się przesuwają. Nie składasz jej z kawałków, bo przy skali 1,25 i 1,5 zaokrąglają się osobno, a kciuk Switcha wyglądał jak dwa kółka.
- Tooltip jest własny (`components/tooltip/`), bez Base UI. Pierwszy otwiera się po 400 ms i wchodzi według propa `appear` (`grow` domyślny, `slide`, `fade`, `none`); kolejny w oknie ciepła 400 ms stoi od razu. Domyślny wygląd to `capsule` (bez strzałki, jeden dymek jedzie w całości do następnego celu); w dawnym `bubble` dymek rozciąga się w poziomie jak pigułka hover, a strzałka jedzie z przednią krawędzią. Tekst przenika się z rozmyciem i w każdej klatce ma szerokość dymka. Kliknięcie, Enter i Spacja zamykają tooltip (decyzja właściciela 08.11).
- Oś `data-motion` ma `on` i `off`; `prefers-reduced-motion` zostawia gaśnięcie koloru i scenę, zdejmuje skalę i ruch pigułek. Zmiana osi motywu (`applyChoices`) stawia na `<html>` wejście filaru `data-motion-hold`, które zeruje czasy przejść do drugiej klatki po zmianie, żeby przełączenie motywu nie animowało płytek; pigułka grupy, która zmieniła motyw, jedzie dalej (`lab.spec.ts`, `toggle-group.spec.ts`).
- IMPORTANT (reguła właściciela, błąd powtarzany wielokrotnie): nigdy nie transformuj (`scale`, `translate`, `rotate`) elementu, do którego przypięty jest inny element (kotwicy popupu, menu, tooltipa, podmenu, pigułki), ani przodka takiej kotwicy czy przypiętego elementu, bo Floating UI liczy pozycję i `--anchor-width` z prostokąta po transformacji, więc popup skacze, mruga i zmienia szerokość. Kotwicę przepis `control` rozpoznaje po atrybutach (`aria-haspopup`, `aria-expanded`, `data-popup-open`, `data-tooltip-trigger`): kotwica stoi, a wciśnięcie dostają tylko jej sloty `icon` i `label` i płytka `::before`. Grupa `joined` z kotwicą wśród segmentów nie dostaje spoczynkowej skali grupy. Strażniki: `button.spec.ts` i `interaction.spec.ts`.
- Wciśnięcie (TE, decyzja właściciela 02.11, `docs/decisions/e3-motion.md`): zwykły przycisk (grupa „skala”) wciska się cały, płytka, tekst i ikony. W spoczynku ma `scale: var(--ts-motion-press-rest)` (0,99999, transformacja bez warstwy, więc spoczynek przyciąga do siatki pikseli tak samo jak ruch i tekst nie przeskakuje), a przy `[data-pressing]` `will-change: scale` i przejście do `--ts-motion-press-scale`. `data-pressing` stawia jeden nasłuch na dokumencie (`behavior/press.ts`, `watchPresses` w refie kontrolki): lewy przycisk i dotyk, Space trzyma do `keyup`, Enter błyska na `--ts-motion-press-hold`, zjazd z prostokąta z chwili `pointerdown` puszcza. Strażnik skoku: `jump.spec.ts`.
- Trigger listy rozwijanej (`aria-haspopup='listbox'`) i segment `joined` nie skalują się wcale; opcja toru i wiersz menu nie mają kroku wciśnięcia.
- Nie udawaj zmiany rozmiaru kopiami DOM ani kawałkami wskaźnika lub popupu: ta droga została sprawdzona i odrzucona.
- Zero runtime CSS-in-JS. Wariant i motyw to atrybuty `data-*` + CSS, nie kontekst React.
- Kształt i rozmiar nie przechodzą przez JS (bez `ResizeObserver` + `getComputedStyle` + `setProperty`); pomiar DOM tylko tam, gdzie wymaga go zachowanie, w plikach z nazwanej listy.

## Mapa kodu

- `packages/tessera/`: jedyna paczka. Każdy konsument, także strona, czyta jej `dist/`; warunek `source` → `src/` czyta tylko TypeScript (`docs/decisions/e1-source-condition.md`).
  - `src/pillars/`, `src/recipes/`, `src/components/`: trzy piętra z sekcji „Model warstw”. Nowy plik CSS dopisujesz do `src/styles/tessera.css`, jedynego miejsca kolejności `@layer`.
  - `src/sliding/`: jeden mechanizm przesuwania: sprężyny i klatki (`edges.ts`), wybór celu (`targets.ts`), pigułka (`pill.ts`, `pill-element.tsx`), odczyt filaru ruchu (`motion.ts`), przelot okienek (`popup-flight.ts`).
  - `src/behavior/`: zachowanie bez wyglądu: wciśnięcie, ciągnięcie (`followDrags` w `drag.ts`, jedyna droga każdego przeciągania), klawiatura kolekcji, jeden wybór, modalność wejścia, fokus pola.
  - `src/parts/`: wspólne typy i części: sloty gospodarza (`slot.ts`, model w `docs/decisions/e3-slots.md`), klucze instancji, tony, osie poddrzewa w popupie (`scope.ts`), zakres liczb.
  - `src/theme/`: osie motywu, wybory domyślne, zapis i skrypt przed pierwszą klatką.
  - `src/eslint/`: wtyczka konsumenta `@mattymroz/tessera/eslint`; `layout.ts` to jedyna lista właściwości i klas układu.
  - `scripts/`: generator koloru, poza `src`, więc nie trafia do `dist`.
  - `docs/<nazwa>.md`: dokument elementu po angielsku, wysyłany w paczce; zmieniasz go razem z elementem.
  - `test/guards/` i `test/package/`: strażnicy źródeł oraz kontrakt zbudowanej paczki z budżetami rozmiaru (`docs/decisions/e3-budgets.md`).
- `apps/docs/`: strona biblioteki i laboratorium (Next 16, static export), zbudowane tylko z Tessery i klas układu Tailwinda. `next.config.ts` wyłącza pliki dla agentów, które Next dopisuje sam, bo repo ma jeden AGENTS.md; `apps/docs/AGENTS.md`, gdy się pojawi, usuwasz.
  - `content/<nazwa>/`: treść strony elementu: `doc.ts` (opis, warianty z plusami i minusami, propsy) i `demos.tsx`; kod przykładu strona wycina z `demos.tsx` po nazwie funkcji. Rejestr stron: `content/index.ts`.
  - `site/`: części strony, w tym `site/pillars/` (strony filarów) i `site/showcase/` (strona główna: elementy obok siebie); `app/(site)/`: trasy `/docs`, `/docs/pillars/<nazwa>`, `/components`, `/components/<nazwa>`, `/review`; `app/leaves/`: aplikacja na liściach w pełnym oknie; `app/page.tsx`: strona główna.
  - `app/lab/`: `/lab` (elementy i panel osi motywu), `/lab/components`, `/lab/edges` (skrajności każdego elementu, kompozycja, długie ciągi), `/lab/overlays`, `/lab/foundation` (filary i gołe przepisy), `/lab/stress` (scena budżetów, przycisk „Mount scene”), `/lab/proposals` (prototypy do wyboru).
  - `tests/`: Playwright. Specy przekrojowe: `lab` (wartości filarów, kaskada motywu, warstwy kompozytora B7), `budgets` (B1–B5), `a11y`, `edges`, `symmetry` (odstępy optyczne), `scale` (skala rozmiaru), `interaction` (grupa wciśnięcia i czasy), `jump` (skok wciśnięcia), `sliding`; reszta to po jednym pliku na element. Zanim napiszesz własne narzędzie, sprawdź `tests/helpers.ts`.
  - `perf/`: `bun run perf` i ostatni zapisany pomiar `last.json`.
- `docs/`: dokumenty projektu, poza paczką.
- `.worktrees/`: worktree agentów; zawartość ignorowana przez gita.

## Dokumentacja

- `docs/specification.md`: jedyne źródło decyzji (model, wygląd, wydajność, zakazy, nierozstrzygnięte). Gdy ten plik albo kod przeczy spec, zgłoś konflikt właścicielowi, nie wybieraj wygodniejszej wersji.
- `docs/structure.md`: drzewo repo i reguły wzrostu ze strażnikami.
- `docs/plans/`: `docs/plans/masterplan.md` (etapy i bieżący etap), `docs/plans/library.md` (bieżący plan) i plany etapów.
- `docs/research/`, `docs/decisions/` (wyniki prób i pomiarów), `docs/reviews/`.
- Wykonany plan albo research znika, a wiedza przechodzi do kodu, testów i tego pliku.
- IMPORTANT: każda podjęta decyzja (wygląd, zachowanie, technika, wybór wariantu, rozstrzygnięcie uwagi recenzji) trafia do dziennika decyzji w `docs/decisions/` w chwili podjęcia, nie na koniec: co wybrano (najlepsza opcja), dlaczego, jakie były inne opcje i dlaczego odpadły, kto zdecydował (właściciel albo prowadzący z upoważnienia), data, dowód lub zrzut. Decyzje przebudowy z grudnia: `docs/decisions/library.md`. Wybory wyglądu i zachowania z rund: `docs/decisions/e3-choices.md` (zrzuty w `docs/decisions/e3-choices/`); decyzje techniczne: osobny plik `docs/decisions/<etap>-<temat>.md`. Decyzja tylko w raporcie, czacie albo planie jest niezapisana.

## Pułapki

Zapis: objaw → przyczyna i rozwiązanie → strażnik. Pliki `*.spec.ts` leżą w `apps/docs/tests/`, a nazwy decyzji to pliki w `docs/decisions/`.

### Środowisko i budowa

- Testy `test/package/` i strona czytają `packages/tessera/dist/`: bez świeżego `bun run build` oblewają albo widzą stary build. Na świeżym klonie przed pierwszym `bun run dev` zrób `bun run build`, bo `--parallel` nie czeka, aż tsdown skończy.
- Cała strona zwraca 500 („Module not found”, „Export … doesn't exist”) → plik importujący powstał przed importowanym albo `demos.tsx` przed eksportem w paczce; najpierw eksport, kilkanaście sekund na przebudowę watcha, potem `demos.tsx`, na końcu `summary` w `doc.ts`, bo dopiero on pokazuje stronę elementu.
- W podglądzie działa, a `bun run build` pada na React Compilerze → `tsdown --watch` pomija element, którego kompilator nie przyjmuje (`panicThreshold`), żeby jeden niedokończony plik nie wyłączył strony; błąd pokazuje `bun run lint` i prawdziwa budowa.
- Tekst próbki w innym trybie niż strona ma kolor strony → ciemne tło bez własnego `data-mode`; próbka stoi na `data-recipe="surface"` z `data-mode`, `data-accent` i `data-neutral` razem.
- `next build` pada na „Package path ./tessera.css is exported … but no valid target file was found”, choć plik istnieje → Turbopack zapamiętał brak plików z nieudanego builda paczki; usuń `apps/docs/.next` (ignorowany) i zbuduj znowu.
- Typecheck idzie przez TypeScript 7 (`typescript7` = `npm:typescript@^7`, skrypt `typecheck` każdego członka). TypeScript 6 zostaje tylko jako peer `typescript-eslint`; nie zamieniaj ich.
- `test:browser` stawia serwer na porcie `LAB_PORT` (domyślnie 4310) i poza CI używa serwera, który już tam działa. Dwa worktree naraz: osobny `LAB_PORT` dla każdego, inaczej testy jednego trafią na build drugiego.
- `git worktree remove` (z `--force` i bez) na Windows wchodzi w junctiony i kasuje ich cel, a robią je `link:` u konsumenta i linki skilli. Najpierw zdejmij linki (`rmdir` na junction), potem usuwaj worktree bez `--force` → globalny `~/.claude/hooks/guard.py` odmawia, dopóki linki istnieją.
- W worktree nie synchronizuj skilli: `@core` jest globalny.
- Hook `mdformat` przy commicie przepisuje Markdown: po `git add` puść `prek run` i dodaj zmiany jeszcze raz, aż drzewo przestanie się zmieniać, inaczej commit pada.
- Build paczki pada w React Compilerze → „Cannot access refs during render”: kompilator uznał za ref obiekt, którego pole idzie do `ref`, albo `props`, z których czytasz `props.ref`; rozpakuj funkcje refów do zmiennych (`const { ref } = props`). „Expected object property value to be an LVal”: wartość domyślna w destrukturyzacji propsów z kluczem w cudzysłowie; domyślną daj przez `??` → `bun run build`.
- Moduł paczki z samymi typami buduje pusty plik JS i oblewa kontrakt paczki → typ mieszka obok stałej, z której go wyprowadzasz (`Unstyled` z `APPEARANCE_PROPS`) → `packages/tessera/test/package/package.test.ts`.
- Lokalna reguła ESLint nie wczytuje się (`ERR_MODULE_NOT_FOUND`) → Node usuwa typy z `.ts`, ale nie dopisuje rozszerzeń; importy w łańcuchu reguły mają rozszerzenie `.ts` → `bun run lint`.

### Testy

- Test przeglądarkowy wisi albo pada bez zmiany kodu → biegnie na `next dev`, które przeładowuje stronę w trakcie; tylko budowa produkcyjna („Bramki jakości”).
- Test ruchu przechodzi lokalnie, a w CI pada z „0 klatek” → szuka animacji dopiero po akcji, a na wolnej maszynie lot już się skończył; łap animację w chwili utworzenia (`recordAnimations` z `tests/helpers.ts` albo podmiana `animate`), a długą pętlę dziel na osobne testy (limit 30 s na test).
- Ruch po przekątnej do podmenu pada tylko w WebKit → headless WebKit na Windows liczy animacje na głównym wątku, więc przy kręcących się `ts-spin` klatka trwa ok. 42 ms; zatrzymaj pętle (`pauseLoops`) → `menu.spec.ts`.
- Budżet ruchu (`motionWork`) przechodzi na pusto albo pada losowo na „Paint” → źle policzone brzegi klatek ruchu (`e3-budgets.md`, „B2: klatki wewnętrzne ruchu”) → `budgets.spec.ts`.
- Test pikseli przechodzi na pusto → próbka leży poza oknem; przed pomiarem `scrollIntoViewIfNeeded` → `pixels` z `tests/helpers.ts` rzuca błąd.
- axe nie sprawdza kontrastu etykiet kontrolek, bo tło maluje płytka `::before` → kontrast liczony z koloru etykiety i piksela płytki → `a11y.spec.ts`.

### Układ i tekst

- Fragment strony ma złe kolory → sam `data-mode` albo `data-accent` na poddrzewie nie wystarcza, bo część reguł koloru wymaga dwóch atrybutów na jednym elemencie; `mode`, `accent` i `neutral` stawiasz tam zawsze razem, a motyw zapisuje je wyłącznie na `<html>` → `packages/tessera/test/guards/colors.test.ts`.
- Bok popupu albo dialogu o 10 px większy niż góra → rynny `scrollbar-gutter` klasycznego paska Windows; popup i dialog przewijają się bez paska i rynien → `edges.spec.ts`.
- Treść powierzchni wjeżdża w łuk rogu albo góra jest większa niż bok → odstęp bez ¼ promienia (`--ts-shape-inset` = odstęp + obrys + ¼ okrągłego promienia) albo interlinia nad pierwszą i pod ostatnią linią (przycina ją przepis `text`) → `symmetry.spec.ts`.
- Tekst kontrolki o 0,5–1 px za wysoko albo za nisko → środek linii ≠ środek wersalików; tekst kontrolki i wiersza zawsze w `[data-slot='label']`, przycięty z `--ts-size-cap-pad`. W natywnym `<input>` i `<textarea>` zostaje do 0,75 px → `symmetry.spec.ts`.
- Kontrolki pól w karcie stoją w różnych miejscach → każda `Field` ma własną siatkę; pola dzielą kolumny karty (`subgrid`) → `symmetry.spec.ts`.
- „×” albo akcja nagłówka karty niekoncentryczna z rogiem albo tytuł pod nią → slot `close` przepisu `surface` i promień `--ts-shape-concentric` (`e3-slots.md`) → `symmetry.spec.ts`.
- Karta, dialog albo grupa z długim URL-em lub etykietą wychodzi poza rodzica → najmniejsza szerokość kontrolki to cała etykieta, a `break-word` nie zmniejsza min-content; `max-inline-size: 100%` w `control`, `min-inline-size: 0` slotów z kontrolkami, `overflow-wrap: anywhere` w `text` i `surface` (`e3-slots.md`) → `edges.spec.ts`.
- Karta albo pole łamie długi tekst po jednej literze → w siatce `1fr auto` kolumna `auto` rośnie przed rozdaniem `1fr`; tytuł ma minimum `--ts-type-measure-min`, a akcja spada pod niego (`e3-fix-a.md`, R2) → `edges.spec.ts`, `card.spec.ts`.
- Przyciski wystają z karty albo z ramki 120 px → procent w `min-width` liczy się jako 0 przy szerokości rodzica; najmniejsza szerokość przycisku to sama długość (`--ts-size-label-min`), a rząd `actions` się zawija → `symmetry.spec.ts`, `button.spec.ts`.
- Wartość pola ucięta w pół znaku bez wielokropka → natywny `<input>` przewija tekst; `text-overflow: ellipsis` slotu `input` → `edges.spec.ts`.
- Kontrolki albo alert w karcie i dialogu prawie kwadratowe, a przy `corners="full"` nie są kapsułą → wzór „promień − odstęp” przy dużym odstępie schodzi do minimum; od 16 px odstępu (`--_ts-shape-loose-inset`) kontrolka i powierzchnia w środku mają własny róg, a kapsuła zostaje kapsułą (`e3-size-scale.md`, `library.md`) → `scale.spec.ts`, `symmetry.spec.ts`.
- Tor, grupa sklejona albo menu rośnie z gęstością, a tooltip, Kbd, Badge albo „×” nie rośnie z osią `size` → liczba z gęstości albo stałej zamiast z filaru `size`; opakowanie kontrolek bierze `--ts-size-wrap` i `data-content="controls"`, bez ¼ promienia (`e3-size-scale.md`) → `scale.spec.ts`. W laboratorium klawisz i licznik w tekście, wierszu menu albo tooltipie mają jawny `size`.
- Hover `soft` w jasnym trybie ledwo widoczny → krok drabinki poniżej 4 punktów; próg 0,028 jasności OKLab (`e3-size-scale.md`) → `scale.spec.ts`.
- Linia między segmentami grupy `joined`, najczęściej przy DPR 1,25 i 1,5 → krawędzie płytek kryją wspólny piksel częściowo, a transformacja segmentu gubi ułamek położenia; płytka jest kwadratowa i ma cień w kolorze podstawy (`--_shade`), a spoczynkowa skala stoi na całej grupie (`e3-fix-a.md`) → `button-group.spec.ts`.
- Przykład na stronie traci własną szerokość → `*:max-w-full` na scenie (`Stage` w `apps/docs/site/component-page.tsx`) nadpisuje szerokości przykładów; szerokość ustawia sam przykład → `bun run lint` (`no-local-appearance` odrzuca `*:`).
- Reguła przepisu z `:dir(rtl)` nie działa u konsumenta → Lightning CSS zamienia ją na listę `:lang(…)`; przepis czyta `[dir='rtl'] &`, a JS `matches(':dir(rtl)')` (`e3-slider.md`, 7) → `slider.spec.ts`.

### Popupy

- Otwarcie menu laguje → modalne menu Base UI daje `overflow: hidden` na `<body>` i przelicza całą stronę; `Menu` i `Menubar` mają `modal={false}` (`e3-budgets.md`) → `menu.spec.ts`.
- Podmenu zamyka się w drodze do niego albo wiersze pod nim nie mają hovera → trójkąt `safePolygon` Base UI zamykał po czasie i blokował wskaźnik; pigułkę wiersza i otwarte podmenu prowadzi jeden nasłuch (`components/menu/submenu-pointer.ts`), a podmenu otwiera się tylko przez stan kontrolowany → `menubar.spec.ts`, `sliding.spec.ts`.
- Tekst tooltipa ucięty → prostokąt zmierzony pod skalą: dymek wchodzi od 0,9, a etykieta bywa ściśnięta; pomiar dzielisz przez skalę (`scaleOf` w `components/tooltip/tip-group.ts`) → `tooltip.spec.ts`.
- Tooltip gaśnie zamiast wejść z ruchem → `data-side` stoi przed pomiarem stylu, a przy pierwszym ustawieniu (`data-snap`) przejście ma tylko krycie; `transform` nie miesza się z osobnymi właściwościami ruchu w jednej regule, bo budowanie CSS zjada `scale` → `tooltip.spec.ts`.
- `confirm()` od razu zwraca `false` w `next dev`, a w budowie produkcyjnej działa → `StrictMode` uruchamia sprzątanie efektu popupu zaraz po montażu, a ono odpowiadało „nie”; pytanie kończy odpowiedź, następne `confirm()` albo odmontowanie `ConfirmHost` → strażnik: brak (tylko `next dev`).

### Ruch i warstwy

- Pigułka hover styka się z zaznaczoną, maluje się nad nią albo zlewa się z nią w dwa garby → odstęp `--ts-space-segment` (2 px), pigułka hover pierwsza w DOM, słabsze krycie `--ts-state-indicator-track` obok pigułki `active` i w szarym torze (`library.md`) → `toggle-group.spec.ts`.
- Lot pigułki zależy od prędkości myszy, a powrót w trakcie gaśnięcia błyska → o locie decyduje zegar (`warm` w `sliding/targets.ts`), nie krycie z CSS, a krycie rośnie od bieżącej wartości (`data-return`; `docs/plans/e3-sliding.md`, S5) → `sliding.spec.ts`.
- Kliknięcie przesuwa tekst i krawędzie o ułamek piksela, choć nic się nie rusza → `will-change` od `pointerdown`; warstwa powstaje dopiero z ruchem, który zmienia położenie (`e3-slider.md`, 5) → `slider.spec.ts`.
- Suwak przelicza układ przy każdej wartości → ukryty `<input type="range">` przelicza swój kciuk; Slider to własny `role="slider"` (`e3-slider.md`, 2) → `slider.spec.ts`.
- Strona dostaje poziomy pasek, gdy wartość suwaka rośnie → część przesuwana w procentach własnej szerokości wychodzi poza tor; koniec jedzie w `100cqi` kontenera drogi (`e3-slider.md`, 6) → `slider.spec.ts`, `edges.spec.ts`.
- Warstwy B7 rosną kilkukrotnie → Chromium zakłada nakładanie wszystkiego, co maluje się po elemencie `sticky` albo `fixed`; przyklejone kolumny laboratorium mają `z-10`, a pole wyboru stoi w `data-slot='choice'` z `contain: layout` (`e3-lab-tests.md`) → `lab.spec.ts`.
- Pierwsze kliknięcie na stronie kosztuje ponad 100 ms przy CPU ×4 → atrybut modalności na `<html>` w selektorze przelicza styl każdego `[data-focus]`; reguła fokusu czyta `data-input` z samej kontrolki, a `<html>` ma osobny `data-modality`, którego nie czyta żaden styl, bo reguła `[data-input] > [data-slot]` gdziekolwiek w bibliotece unieważnia przy zmianie na `<html>` cały dokument (`e3-choice-controls.md`) → `css-layers.ts`, `behavior/input-modality.test.ts`.
- Po kliknięciu myszą kontrolka z `tabindex` pokazuje pierścień przeglądarki → `preventDefault` na `pointerdown` i ręczne `focus()` dają `:focus-visible`; fokus zostaje przeglądarce, a zaznaczanie tekstu blokuje `user-select: none` przepisu → strażnik: brak (zrzut w przeglądzie).

### React

- Część poza gospodarzem cicho nic nie robi → kontekst z atrapą domyślną; kontekst gospodarza to `createContext<T | null>(null)` czytany przez `useHost`, kontekst opcjonalny tylko z nazwanej listy z powodem (`e3-code-quality.md`) → `contracts.test.ts`, `parts/slot.test.ts`.
- Część w złej kolejności przechodzi bez błędu przy otwarciu dialogu → popup montuje się w portalu bez renderu gospodarza; `useSlotOrder` sprawdza też w ref przy podpięciu → `edges.spec.ts`.
- Kontrolowany prop kopiowany efektem do stanu daje drugi render → wartość liczysz w renderze albo ustawiasz w handlerze; wyjątek to magazyn, który odświeża tylko jedną część (`ToggleGroup`, `Slider`; `e3-code-quality.md`) → przegląd (maszynowego brak).
- React zgłasza niezgodność z serwerem przy zakresie dat → `Intl.formatRange` w Node pisze cienkie spacje (U+2009), a Chromium zwykłe; wyrównuje je `plainSpaces` w `components/calendar/calendar-dates.ts` → testy tego folderu.
- Dane z magazynu nie odświeżają się w renderze → React Compiler zapamiętuje wynik metody stałego obiektu; czytasz je tylko przez `useSyncExternalStore` → `menubar.spec.ts`.
- `FieldError` bez dzieci pokazuje pusty komunikat zamiast komunikatu przeglądarki → jawne `children: undefined` nadpisuje komunikat Base UI; `children` przekazujesz tylko, gdy konsument je podał → `field.spec.ts`.

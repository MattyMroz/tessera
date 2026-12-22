---
kind: specification
status: draft
updated: 2026-12-22
---

# Struktura repo Tessery v3

Drzewo mówi, co jest w folderze. Pliki widać na dysku, więc z nazwy wymieniony jest tylko plik ze szczególną regułą. Ustalenia, z których wynika drzewo, są w [specification.md](specification.md), a decyzje o nim w [decisions/library.md](decisions/library.md). Folder powstaje z pierwszym plikiem (Z8).

## Drzewo

```text
tessera/
├── AGENTS.md                      instrukcje dla agentów, jedyny taki plik w repo
├── package.json                   bun workspaces, wspólne wersje w catalog, skrypty check, dev i perf
├── tsconfig.base.json             strict i customConditions: ["source"]
├── vitest.config.ts               tylko packages/*, żeby nie zbierać testów z .worktrees/
├── eslint.config.js               reguła źródeł elementów, wtyczka konsumenta dla apps/docs, nazwane wyjątki
├── .pre-commit-config.yaml        hooki commita i wysyłki, lista scope'ów
├── .hooks/                        strażnicy hooków skopiowani z repozytorium agents, nie do edycji tutaj
├── .github/                       szablony zgłoszeń i pull requesta, workflow CI
├── .claude/                       ustawienia hosta i skille projektu
├── .worktrees/                    kopie robocze, ignorowane przez gita
├── docs/                          dokumenty projektu, nie trafiają do paczki
│   ├── specification.md           jedyne źródło ustaleń
│   ├── decisions/                 dziennik decyzji i pomiarów; library.md trzyma decyzje przebudowy z grudnia 2026
│   ├── plans/                     masterplan.md, bieżący plan library.md i plany etapów
│   ├── research/                  raporty, na których stoją decyzje; inspiration.md to wzory właściciela
│   ├── reviews/                   recenzje i przeglądy właściciela
│   └── session-logs/              punkty wznowienia sesji
├── packages/
│   └── tessera/                   jedyna paczka
│       ├── package.json           exports: ./<nazwa>, ./theme/*, ./sliding/*, ./behavior/*, ./parts/*, ./tessera.css,
│       │                          ./tailwind.css, ./eslint; default → dist, source → src tylko dla TypeScriptu
│       ├── tsdown.config.ts       ESM, plik na plik, .d.ts, React Compiler, kopia stylów
│       ├── vitest.config.ts       projekt unit (źródła bez kompilatora) i package (dist)
│       ├── scripts/               generator koloru; dane są w palette.ts
│       ├── docs/                  <nazwa>.md każdego elementu, wysyłane w paczce
│       ├── src/
│       │   ├── pillars/           jeden plik CSS na filar, jedyne miejsce liczb i kolorów
│       │   ├── recipes/           wygląd złożony z filarów: sześć wspólnych przepisów i po jednym pliku na element,
│       │   │                      którego wygląd się z nich nie składa
│       │   ├── components/        jeden folder na element: <nazwa>.tsx, <nazwa>.css, prywatne pomocniki i ich testy
│       │   ├── sliding/           jeden mechanizm przesuwania: sprężyny krawędzi, cele, pigułka, przelot okienek
│       │   ├── behavior/          zachowanie bez wyglądu: wciśnięcie, klawiatura kolekcji, jeden wybór, modalność, fokus pola
│       │   ├── parts/             wspólne typy i części: sloty, tony, klucze instancji, zakres osi, zakres liczb
│       │   ├── theme/             osie i wybory motywu, zapis, skrypt przed pierwszą klatką, motyw mangashift
│       │   ├── styles/            dwa wejścia CSS: tessera.css i tailwind.css
│       │   └── eslint/            wtyczka konsumenta; layout.ts to jedyna lista właściwości i klas układu
│       └── test/
│           ├── guards/            strażnicy źródeł: warstwy CSS, kontrakty, kolory, reguła źródeł elementów,
│           │                      fixtures/ good i bad
│           ├── package/           kontrakt zbudowanej paczki i budżety
│           └── fixtures/          wspólne dane testów
└── apps/
    └── docs/                      Next 16, static export, czyta dist paczki jak każdy konsument
        ├── app/
        │   ├── layout.tsx         ThemeScript, <body> jako przepis surface w wariancie page, jeden ConfirmHost
        │   ├── globals.css        tylko importy tailwindcss, tessera.css i tailwind.css
        │   ├── page.tsx           strona główna z ekranem złożonym z elementów
        │   ├── llms.txt/          lista elementów i ich propsów dla agentów
        │   ├── (site)/            strona biblioteki: /docs, /components, /components/<nazwa>, /review
        │   └── lab/               laboratorium dla testów: /lab i podstrony, panel osi motywu
        │       ├── components/    elementy w kilku sytuacjach, sections/<nazwa>.tsx
        │       ├── edges/         skrajności: sections/<nazwa>.tsx, kompozycja, długie ciągi
        │       ├── overlays/      nakładki w nakładkach
        │       ├── foundation/    wyjścia filarów i gołe przepisy
        │       ├── stress/        scena pomiarowa budżetów, montowana przyciskiem „Mount scene”
        │       └── proposals/     prototypy do wyboru, z własnym CSS
        ├── content/               treść strony elementu: <nazwa>/doc.ts i <nazwa>/demos.tsx, rejestr w index.ts
        ├── site/                  części strony: nagłówek, kolumna boczna, „On this page”, ocena, pokazy filarów,
        │                          showcase/ strony głównej
        ├── tests/                 Playwright na zbudowanej stronie; helpers.ts to wspólne narzędzia, serve.ts podaje out/
        ├── perf/                  bun run perf i punkt odniesienia last.json
        └── playwright.config.ts   projekty przeglądarek, lista TIMED, LAB_PORT i LAB_PART
```

Testy zbudowanej paczki leżą w `test/package/`, a nie w folderze o nazwie `dist/`, bo taki pomija `.gitignore`.

## Reguły wzrostu

Każda reguła ma strażnika: maszynę albo jawną bramkę właściciela. Skróty strażników:

- **css-layers:** `packages/tessera/test/guards/css-layers.ts`, biała lista na warstwę, sprawdzona na `fixtures/good` i `fixtures/bad`.
- **contracts:** `packages/tessera/test/guards/contracts.test.ts` (z `component-source.ts`).
- **colors:** `packages/tessera/test/guards/colors.test.ts`, liczy kolory z wartości filarów w każdym trybie, czerni i akcencie.
- **component-appearance:** `packages/tessera/test/guards/component-appearance.ts`, lokalna reguła ESLint `tessera-source/component-appearance` w bloku `tessera/components` pliku `eslint.config.js`; nie należy do wtyczki konsumenta.
- **package** i **budget:** `packages/tessera/test/package/package.test.ts` i `packages/tessera/test/package/budget.test.ts`, na `dist`.
- Pliki `*.spec.ts` leżą w `apps/docs/tests/`.

### Filary

- Nowy filar to nowy plik `pillars/<filar>.css` o tym samym kształcie: wejścia `data-*` i `--ts-in-<filar>-*`, wyjścia `--ts-<filar>-*`, prywatne `--_ts-<filar>-*`. Reguły stoją w `@layer theme`, a `@keyframes`, `@property` i `@font-face` na szczycie pliku. Strażnik: contracts (pliki = `ENGINE_GRAPH`), css-layers.
- Filar czyta tylko wyjścia filarów z wcześniejszych stopni: `color`, `type`, `motion`, `space` → `size`, `layout` → `shape` → `depth` → `state`, `focus`. Strażnik: css-layers.
- At-rule filaru: `@media (prefers-reduced-motion: reduce)`, `(pointer: coarse)`, `(prefers-contrast: more)`, `@supports (corner-shape: superellipse(2))`, a w filarze `shape` także `@media (min-resolution: …dppx)`, bo przeglądarka przycina obrys do pełnych pikseli ekranu i `--ts-shape-stroke` musi mieć tę samą grubość. Strażnik: css-layers.
- `@keyframes` tylko w `pillars/motion.css`, tylko `ts-spin`, `ts-sweep`, `ts-pulse`, tylko z `transform`, `translate`, `rotate`, `scale`, `opacity`. Strażnik: css-layers.
- `@property --ts-i-*` tylko w `pillars/size.css`, z `inherits: false`, dokładnie klucze `INSTANCE_KEYS` z `parts/instance.ts`. Strażnik: contracts.
- `pillars/color.css` i `theme/accents.ts` pisze generator (`bun run generate:colors` w paczce); nikt nie zmienia ich ręcznie. Strażnik: contracts.
- Każda para kolorów (tekst, znak, linia, krok stanu na swoim tle) trzyma próg z `theme/color-spec.ts`. Słabsza para to wpis `COLOR_EXCEPTIONS` z powodem. Strażnik: colors.
- Każda wartość osi motywu ma regułę w filarach, każda reguła osi w filarach jest jej wartością, a oś z `THEME_CONFIG.subtreeAxes` działa też poza `:root`. Strażnik: contracts.
- Każde wyjście czasu filaru `motion` ma konsumenta, a czas w CSS i JS poza tym filarem jest zakazany. Strażnik: contracts.
- Publicznych zmiennych `--ts-*` jest najwyżej 250, razem z kluczami `--ts-i-*` (B8). Strażnik: budget.

### Przepisy

- Wspólnych przepisów jest sześć: `control`, `surface`, `row`, `indicator`, `focus`, `text`. Element dostaje własny `recipes/<nazwa>.css` dopiero wtedy, gdy jego wygląd nie składa się ze wspólnych. Strażnik: przegląd (maszynowego brak).
- Wartości przepisu: wyjścia filarów, klucze `--ts-i-*`, własne `--_*`, zmienne z listy `VENDOR_VARIABLES` i liczby `0`, `1`, `-1`, `100%`, `-100%`, `100cqi`, `-100cqi`, `1fr`. Żadnych innych liczb, kolorów, wartości zapasowych w `var()`, `!important` ani prefiksów producenta. Działanie ma najwyżej jedną liczbę i nie czyta `--_*` zbudowanej z liczby. Strażnik: css-layers (nieużyty wpis listy oblewa).
- Funkcje: `calc`, `min`, `max`, `clamp` i `color-mix(in oklab, …)`; gradient tylko w `mask` i `mask-image`. Strażnik: css-layers.
- At-rule: `@media (hover: hover)`, `@media (forced-colors: active)` (słowa kolorów systemowych tylko w tym bloku), `@container` z progiem z `CONTAINER_WIDTHS` (w środku tylko układ i `text-box`) i `@supports (overflow-clip-margin: border-box)` tylko w `control`. `@starting-style` jest zabroniony: wejście dialogu, akordeonu i toastu idzie przez atrybut `data-starting-style` Base UI. Strażnik: css-layers.
- Selektor celuje w element przepisu, jego `[data-slot]`, `<svg>` prosto w nich albo pseudo-element; bez `~`, `+`, `:root`, `html` i `body`. Strażnik: css-layers.
- Ruch tylko z `transform`, `translate`, `scale`, `rotate`, `opacity`. Inna właściwość to nazwany wyjątek wartości z powodem. Strażnik: css-layers, reguła `tessera/compositor-motion`, ślad w `lab.spec.ts` i `budgets.spec.ts`.
- Każda wartość `data-tone` ma regułę w `control` (także z `raised`), `row` i `surface`; ton w `surface` nie daje obrysu ani cienia `inset`. Strażnik: contracts.
- Każdy próg z `CONTAINER_WIDTHS` jest użyty co najmniej raz. Strażnik: contracts.
- `styles/tessera.css` ma tylko kolejność `@layer` i importy, i importuje każdy plik filaru, przepisu i elementu; `styles/tailwind.css` ma tylko `@theme inline` z `var(--ts-*)`. Strażnik: css-layers.

### Elementy

- Jeden folder na element. `components/<nazwa>/<nazwa>.tsx` to jedyne wejście, importowane jako `@mattymroz/tessera/<nazwa>`; prywatnych pomocników z folderu nie da się zaimportować z zewnątrz. Strażnik: package.
- `<nazwa>.css` ma tylko właściwości układu (`COMPONENT_LAYOUT` z `eslint/layout.ts`) i wartości `--ts-space-*`, `--ts-size-gap`, `--ts-size-label-gap`, `0`, `1`, `-1`, `100%`, `Nfr`. Celuje tylko w `[data-component='<nazwa>']` i jego sloty, a jedyne at-rule to `@container` z progiem z `CONTAINER_WIDTHS`. Strażnik: css-layers.
- TSX nie przyjmuje ani nie buduje wyglądu: bez `className`, a `style` tylko jako obiekt literalny z kluczami `INSTANCE_KEYS`. Bez liczb poza `0`, `1`, `-1`, także w stałych; pozycje typów są dozwolone. Strażnik: component-appearance.
- Propsy elementu i części Base UI przechodzą przez `Unstyled` z `parts/unstyled.ts`, który zdejmuje `className`, `style` i `render`. Strażnik: contracts.
- Atrybuty SVG tylko z listy: `viewBox`, `d`, `points`, `cx`, `cy`, `r`, `x`, `y`, `pathLength`, `fill` = `none` albo `currentColor`, `stroke` = `currentColor`, `data-slot` = `arrow`, `strokeLinecap`, `strokeLinejoin`, `aria-hidden`, `focusable`; bez rozwinięcia `{...x}` na elemencie SVG. Strażnik: component-appearance.
- Ikony tylko z lucide, domyślnym importem modułu jednej ikony `lucide-react/icons/<ikona>` ([decisions/e3-icons.md](decisions/e3-icons.md)). Strażnik: package.
- Element nie ma tekstu UI w żadnym języku: każda etykieta to wymagany prop. `onClick` stoi tylko na elemencie interaktywnym albo kontenerze widżetu złożonego z rolą. Strażnik: contracts.
- Część stoi tylko w swoim gospodarzu, poza jego innymi częściami i w kolejności slotów (U35). Strażnik: `usePart` i `useSlotOrder` z `parts/slot.ts` rzucają błąd; `parts/slot.test.ts`, `edges.spec.ts`.
- Kontekst gospodarza ma domyślnie `null` i czyta go tylko `useHost`; kontekst opcjonalny jest na nazwanej liście z powodem (`OPTIONAL_CONTEXT_REASONS`). Strażnik: contracts.
- Element z prywatnymi pomocnikami mieści się w 3072 B po minifikacji i gzipie; wyższy próg to nazwany wpis `COMPONENT_BYTES_RAISED` (B6). Strażnik: budget.
- Element ma dokument `packages/tessera/docs/<nazwa>.md` i stronę: `content/<nazwa>/doc.ts` z co najmniej dwoma wariantami, plusami i minusami każdego i jedną rekomendacją oraz `content/<nazwa>/demos.tsx` z podglądem. Strażnik: contracts.
- Element stoi też obok innych, poza własną stroną i stroną skrajności: na stronie głównej, w `site/` albo w demie innego elementu. Strażnik: contracts.
- Element ma sekcję `data-edge-component="<nazwa>"` w `lab/edges/sections/<nazwa>.tsx` i przypadki długich ciągów `data-overflow-component="<nazwa>"`; żaden nie wychodzi poza ramkę 320 px ani 120 px (F19, F21). Strażnik: contracts, `edges.spec.ts`.
- Element z sekcją w `lab/components/sections/` stoi na co najmniej dwóch stronach laboratorium; `/lab/stress` i `/lab/proposals` się nie liczą. Strażnik: contracts.

### Zachowanie i pomiar

- Pomiar DOM (prostokąty, `offset*`, `scroll*`, `client*`, `getComputedStyle`, `ResizeObserver`) i `writeInstance` z wartością z pomiaru są tylko w plikach z listy `MEASURING_FILES` (Q7). Strażnik: contracts.
- Stała czasu w kodzie jest tylko z listy `TIME_CONSTANTS`; każdy inny czas idzie z filaru `motion`. Strażnik: contracts.
- Motyw zawiera tylko wybory osi. Strażnik: typ `Theme`.
- Import modułu paczki nie ma skutków ubocznych, a `'use client'` mają dokładnie moduły z hookami, handlerami albo kodem kompilatora. Strażnik: `packages/tessera/test/package/side-effects.test.ts` i `packages/tessera/test/package/use-client.test.ts`.

### Strona i laboratorium

- Strona i laboratorium składają się z Tessery i klas układu Tailwinda, bez własnego CSS i bez stylowania dzieci elementu (`*:`, `**:`, warianty z `&`). Strażnik: wtyczka konsumenta (`no-local-css`, `no-local-appearance`, `no-literal-colors`, `compositor-motion`, `no-rebuilt-elements`, `no-touching-controls`).
- Wyjątki lintu to dokładna lista bloków w `eslint.config.js`: `/lab/foundation` i strony filarów rysują wyjścia filarów stylem, `/lab/proposals` ma prototypy, `lab/bare-recipes` to miejsca, które sprawdzają gołe przepisy i natywne znaczniki, a trzy pliki testów czytają klatki z podanym powodem. Strażnik: contracts (`LAB_BLOCKS`).
- Kod przykładu na stronie jest wycinany z `content/<nazwa>/demos.tsx` po nazwie funkcji (`site/source.ts`), więc nie różni się od tego, co działa. Strażnik: budowa strony.

### Proces

- Kod etapu nie powstaje bez planu w `docs/plans/`. Strażnik: właściciel.
- Przed usunięciem kopii roboczej zdejmujesz linki `link:`. Strażnik: globalny `~/.claude/hooks/guard.py`.

## Wyjątki strażnika stylów

Wszystkie listy są w `css-layers.ts`; wpis nieużyty oblewa test. Wyjątki selektorów (`RECIPE_SELECTOR_EXCEPTIONS`), każdy w jednym przepisie:

- `CHOICE_HOST` (`control`, selektor i wartość `contain: layout`): opakowanie pola wyboru (`data-slot='choice'`) zamyka ukryte pole formularza Base UI, które bez `name` ma `position: fixed`. Bez tego każde pole to warstwa kompozytora, a pigułki i przyciski nad nim dostają warstwy przez nakładanie (B7).
- `INDICATOR_HOST` (`indicator`): pigułka stoi względem rodzica, więc przepis daje rodzicowi `position: relative`.
- `INDICATOR_REPLACES_CONTROL_INK` (`indicator`): w grupie z pigułką kontrolki nie rysują kroku stanu w tle płytki `::before`, bo stan pokazuje pigułka.
- `INDICATOR_CHOICE_LABEL` (`indicator`): w `forced-colors` pigułka wyboru ma kolor `Highlight`, więc wybrana opcja pisze `HighlightText`.
- `PAGE_SCROLLER` (`surface`): `<html>` strony z wariantem `page` dostaje `overflow-y: auto` i przewija okno sam. Bez tego blokada przewijania Base UI robiła z `<body>` osobny obszar i przyklejone kolumny uciekały poza ekran ([decisions/e3-scroll-lock.md](decisions/e3-scroll-lock.md)).
- `POSITIONER_LAYERS` (`surface`): warstwę z-index dostaje Positioner Base UI, rodzic popupu, bo popup sam nie tworzy kontekstu nad stroną.
- `TABS_HOST` (`surface`): korzeń zakładek nie ma przepisu, a nie może być szerszy niż rodzic, więc `max-inline-size: 100%` daje mu przepis listy zakładek.

Wyjątki wartości, przypisane do jednego selektora i jednej deklaracji:

- `HOVER_EXIT` (`control`): przejście `background-color` płytki `::before` przy wyjściu hovera (B2).
- `MARK_DRAW` (`indicator`): ptaszek i minus rysują się przez `stroke-dashoffset`, bo rysowania kreski nie da się wyrazić transformacją ([decisions/e3-marks.md](decisions/e3-marks.md)).
- `TIP_MOTION` (`surface`): `width` dymka tooltipa i `filter` jego tekstu w przejściu między przyciskami ([decisions/e3-choices.md](decisions/e3-choices.md), „Tooltip od nowa”).
- `ARIA_LEVEL_INDENT` (`row`): wcięcie drzewa liczy się z `aria-level` bez JS (Q6), więc `--_level` dostaje liczbę 0–7 i można na niej liczyć.
- `SKELETON_LIGHT` (`skeleton`): światło szkieletu to jedyny gradient w tle, na jaki pozwala strażnik.

`@supports (overflow-clip-margin: border-box)` w `control` (`CLIP_SUPPORTS`): kontrolka z `aria-busy` przycina treść do własnego obrysu. Chromium nie zna zasięgu obrotu, więc bez przycięcia zakłada, że pętla zachodzi na całą treść malowaną później, i składa ją w kaskadę warstw `Overlap` ([decisions/e2-layers.md](decisions/e2-layers.md)). WebKit nie zna `overflow-clip-margin`, a samo `overflow: clip` tnie po wypełnieniu, nie po obrysie, więc blok działa tylko tam, gdzie trafia w obrys.

Zmienne dostawcy (`VENDOR_VARIABLES`, każda z powodem w pliku): `--available-height` i `--available-width` (popup mieści się w oknie, F16), `--anchor-width` (popup o szerokości co najmniej triggera), `--toast-*` (miejsce i wysokość toastu w stosie) i `--drawer-*` (położenie ciągniętej szuflady).

## Testy tylko w Chromium

Projekty Playwrighta dla WebKit nie zbierają trzech plików (`testIgnore` w `apps/docs/playwright.config.ts`):

- `budgets.spec.ts` (B1–B5): ślad, licznik warstw i dławienie procesora idą przez protokół Chrome DevTools.
- `a11y.spec.ts` (axe): reguły axe nie zależą od przeglądarki poza kontrastem, a kontrast liczy się na kolorach z tych samych filarów.
- `jump.spec.ts` (skok wciśnięcia): działa tylko w projekcie `chromium-device-scale`, na Windows. Test uruchamia Chromium z `--force-device-scale-factor` 1, 1,25, 1,5 i 2, bo emulacja `deviceScaleFactor` przyciąga do siatki pikseli inaczej niż prawdziwa skala ekranu ([decisions/e3-motion.md](decisions/e3-motion.md), „Co dokładnie testowano” i punkt 24).

Pozostałe pomija `test.skip` z powodem w pliku testu:

- `forced-colors` (Q19; `edges`, `alert`, `card`, `field`): WebKit zmienia wynik zapytania, ale nie wymusza kolorów, a macOS nie ma takiego trybu.
- Warstwy kompozytora B7 (`lab`): WebKit nie ma CDP `LayerTree`.
- Ślad ruchu (`lab`, `menu`, `tooltip`): ślad pochodzi z protokołu Chrome DevTools.
- Piksele: wciśnięcie suwaka (`slider`) i kciuk Switcha przy ułamkowym powiększeniu (`switch`). WebKit dociąga krawędzie do pikseli ekranu inaczej.
- Środkowy klik zablokowanego linku (`button`): tylko headless Chromium otwiera go w nowej stronie.
- Podświetlenie wiersza pod stojącym kursorem (`menu`, `menubar`): Playwright wysyła w WebKit ruch myszy z `movementX` i `movementY` 0, a Base UI taki ruch pomija.

Brak rynien paska w popupie i dialogu (`edges`) biegnie w obu przeglądarkach, ale rozróżnia tylko w Chromium: headless WebKit ma pasek nakładany o szerokości 0. Tekst w `symmetry.spec.ts` ma w WebKit tolerancję 1 px zamiast 0,5 px, bo WebKit przyciąga przycięty tekst (`text-box`) do całego piksela.

## Scope'y commitów

Jedno źródło: `--scopes` w `.pre-commit-config.yaml`. Scope to obszar drzewa: `repo`, `docs`, `engine` (folder `pillars/`), `recipe`, `component`, `theme`, `lib` (foldery `sliding/`, `behavior/`, `parts/`), `eslint`, `lab`. `build`, `test` i `ci` to typy commita, nie obszary.

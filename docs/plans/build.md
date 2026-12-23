---
kind: plan
status: active
baseline: 6fa3a25
created: 2026-12-23
---

# Plan: nowa Tessera od pustego drzewa do kompletnego demo

Wersja 2, po trzech niezależnych ocenach (wykonalność z próbami w przeglądarce, zupełność, obcy wykonawca). Raporty: `tmp/plans/standards-1-feasibility.md`, `-2-coverage.md`, `-3-worker.md` w głównym folderze.

## Cel

Biblioteka, strażnicy i demo zbudowane od zera według `docs/specification.md` (wersja 8): dziesięć filarów, osiemnaście klocków, 104 elementy. Stary kod znika.

**Co zobaczy właściciel:** na http://localhost:4450 stoi demo z części T2 specyfikacji. Każdy element na liście przeszedł sekcję „Oddanie”, a dowolne dwa postawione obok siebie wyglądają jak jedna rzecz.

## Warunki końcowe

- [ ] 104 foldery w `components/`; skrypt znajduje przy każdym arkusz, dwa werdykty bez uwag i budżet.
- [ ] Tabele specyfikacji zgadzają się z przeglądarką i z typami; każdy strażnik złapał błąd wstawiony celowo.
- [ ] Testy przekrojowe zielone dla wszystkich elementów i ekranów naraz: cztery stopnie, pięć rogów, dwa tryby, dotyk, od prawej, bez ruchu, wymuszone kolory, prawdziwa skala 100, 125 i 150 % (Chromium), WebKit i raz Firefox.
- [ ] Budżety Q1–Q5 zmierzone na scenie „Load”.
- [ ] Demo kompletne według T1–T8, a każda kontrolka na każdej jego stronie użyta myszą i klawiaturą.
- [ ] `AGENTS.md`, skille, hooki i CI opisują nową bibliotekę; nic nie odsyła do starej.
- [ ] Całość jest na `feat/slider`; na GitHuba nic nie wyszło.

## Nie-cel

Wydanie paczki, przełączenie MangaShift, elementy zaawansowane (edytor tekstu, kreator reguł, graf gałęzi).

## Stan wyjściowy

`{G}` to główny folder `C:/Users/MattyMroz/Desktop/PROJECTS/tessera`.

- Budowa: kopia `{G}/.worktrees/feat-standards`, gałąź `feat/standards`. `{G}` stoi na `feat/slider` ze starym kodem i do fazy 7 służy tylko do czytania starych zachowań i testów.
- Działające próby, z których się bierze: `{G}/tmp/spec/build/ws` (strona testowa, mechanizm miejsca), `{G}/tmp/build/plan-1` (sliding, wciśnięcie, podłoże, film z klatek, odczyt propsów, 92 części Base UI w każdym stanie), `{G}/tmp/build/worker-3` (typy klocków, typ `doc.ts`, Menu, Select, Sortable list i Table na Base UI), `{G}/tmp/spec/screens4/kit4.mjs` (CSS, z którego powstały przyjęte ekrany). Pułapki narzędzi: `{G}/tmp/spec/refute-build.md`.
- Wejście do zleceń: `{G}/tmp/spec/screens4/parts104.py` (klocki, miejsca i osie każdego elementu), `docs/research/patterns.md` (wzory).
- Docelowy wygląd: `{G}/tmp/spec/dark-target.png` (kolumna B), `{G}/tmp/spec/round4-screens.png`.
- Wersje zostają: React 19.3, Next 16.5, Base UI 1.10, TypeScript 7.1 (typy) i 6.0 (tylko dla lintera), Vitest 5, Playwright 1.66, Bun 1.5.
- Pamięć: 32 GB, wolne zwykle 5–7. Sześć procesów testów bierze 2,7 GB.

## Zasady wykonania

1. **Elementy po kolei.** Następny wzorzec rusza, gdy poprzedni przeszedł „Oddanie”. Z wyprzedzeniem powstaje tylko to, co elementem nie jest: zachowania, strażnicy, linter, odczyt propsów. Punkt 4 „Oddania” robi się w fazach 2 i 3 z tym, co już stoi.
2. **Jeden właściciel klocków.** Miejsca i osie zmienia tylko prowadzący, jednym commitem z tabelą w specyfikacji. `docs/specification.md`, `patterns.md` i `log.md` też zmienia tylko prowadzący.
3. **Przyjęte zostaje przyjęte.** Arkusz elementu po „Oddaniu” to wzorzec. Zmiana w `pillars/`, `blocks/` albo `behavior/` rysuje wszystkie przyjęte arkusze od nowa, a każdą różnicę ogląda prowadzący.
4. **Commit po każdym kroku, który działa.** Kilku piszących naraz ma osobne kopie z `ship.py worktree`, każda od czubka `feat/standards`; prowadzący dołącza je pojedynczo i po każdej puszcza strażników.
5. **Modele.** Klocki, elementy, testy, krytyka: Opus. Zbieranie i przepisywanie treści: Sonnet. Najwyżej 10 wykonawców naraz razem z krytykami, a przy wolnej pamięci poniżej 4 GB o połowę mniej.
6. **Zasoby.** Każdy wykonawca ma własny port (`HARNESS_PORT` od 4321) i dwa procesy. Przebiegi w przeglądarce idą przez kolejkę na cztery miejsca, a budowa, pełny zestaw i `next build` pojedynczo (`{G}/tmp/scripts/heavy.mjs`).
7. **Stan pracy** zapisuje `docs/session-logs/` po każdej fazie, bo rozmowa się streszcza.

## Decyzje techniczne

Zasady są w specyfikacji. Tu stoi to, czego ona nie mówi, a co każdy musi zrobić tak samo. Dowody: raport pierwszej oceny.

### CSS

- **T1. Nazwa zmiennej to nazwa z tabeli:** `--ts-<filar>-<nazwa>`, na przykład `--ts-size-inner`, `--ts-fit-near`. Wyjątki, bo w tabeli stoi symbol: S to `--ts-fit-side`, k to `--ts-shape-part`. Test umowy bierze filar z nagłówka sekcji. Rola pisma ma cztery zmienne (`-size`, `-line`, `-weight`, `-spacing`), poziom głębi dwie (sam i `-shadow`), fokus dwie (sam i `-color`), krok wypełnienia dwie (sam i `-solid`, czyli kryjący).
- **T2. Liczba, którą czyta skrypt,** jest zarejestrowana przez `@property`. Wartości pochodne deklaruje się na `:root, [data-size], [data-corners]`, inaczej rozmiar z kontenera nie działa. `data-size` ma tylko stopnie z R1, więc wielkość znaku i pudełka to oś `height`.
- **T3. Warstwy:** `@layer tessera.pillars, tessera.blocks` w `layers.css`, pierwszym imporcie.
- **T4. Znacznik klocka:** korzeń ma `data-block`, miejsce z tabeli `data-slot`, część, którą klocek rysuje dla siebie, `data-part`, oś `data-<oś>`, włącznik pusty atrybut. Gdy taki znacznik musi stanąć na części Base UI, element bierze go stałą z klocka (`TYPED`, `LAYER_CONTENT`, `ring()`), nigdy nie pisze go sam. Klocek przekazuje na korzeń `ref` i atrybuty natywne. `className` i `style` klocek zabrania tylko w typie, a zdejmuje je element, bo przez `style` Base UI ustawia okienka. Część Base UI, która niesie `style` (Positioner, Toast.Root, Dialog.Popup, Select.Popup, panele), zostaje własnym znacznikiem, a klocek stoi w niej; przez `render` łączą się Trigger, Item, Group, List i Separator. Oś opcjonalna ma w typie `| undefined`.
- **T5. Miejsce:** klocek czyta `--ts-place-*` (rozmiar, róg, bok, podłoże) do `--ts-own-*`, a miejsce (`data-place='in'`, zawsze osobny znacznik) wylicza z `--ts-own-*` nowe `--ts-place-*`. Powierzchnia zaczyna rozmiar od nowa (`data-place='free'`). Wewnętrzny znacznik każdego klocka z wypełnieniem (powierzchnia, także `flat`, tor, pole) daje dzieciom podłoże: swoje wypełnienie nałożone na własne podłoże. Kolory kryjące liczą się na `[data-block]`, nigdy w `:root`.
- **T6. Stan czyta się z ARIA:** wybrany to `aria-pressed`, `aria-checked`, `aria-selected` równe `true` albo `aria-current` inne niż `false` (`mixed` to wybrany z kreską); otwarte okienko to `[aria-haspopup][aria-expanded='true']`; nieaktywny to `:disabled` albo `aria-disabled='true'`. Pudełko pola bierze stan z funkcji `render` Base UI, bo atrybut stoi na `<input>`. Gdy korzeń klocka nie jest tą rzeczą, element stawia `data-chosen`, `data-open` albo `data-disabled`. Poza tym istnieją tylko `aria-busy`, `data-pressing`, `data-lit`, `data-highlighted`, `data-held`, `data-flown`, `data-covered`, `data-flying`, `data-scrolling`, `data-hovering`, `data-loading`, `data-error`, `data-starting-style` i `data-ending-style`; pilnuje tego strażnik. Tło wyboru ma wiersz tylko w liście, w której stoi `<Pill look="chosen" />`; w Menu, Select i Combobox zostaje sam znak.
- **T7. Pudełko i wnętrze:** `box` i `row` to korzeń, który stoi, łapie klik i ma pierścień, a w nim `cell` z tłem, rogiem i treścią; ugina się tylko `cell`. Wnętrze każdej komórki ma w spoczynku skalę `press-rest`, także tej, która się nie ugina, bo inaczej litery obok siebie są różnie wygładzone. Table stoi na `div` z rolami i `subgrid`.

### Zachowanie

- **T8. Wciśnięcie:** jeden nasłuch na dokumencie (stawia go Tessera) daje `data-pressing` elementowi z `data-press`; atrybut stawia klocek.
- **T9. Sliding:** w spoczynku podświetlenie rysuje sama rzecz, w CSS; skrypt tylko leci. Wygląd podświetlenia stoi raz, w `pill.css`: `[data-block='pill'][data-look='…']` i `[data-block='pill'][data-look='…'] ~ *` ustawiają te same zmienne, więc `pill` jest pierwszym dzieckiem toru albo listy. Element stawia `<Pill look="…" />` i nic więcej.
  - Rzecz to bezpośrednie dziecko rodzica `pill` albo grupy w nim. Przy kilku wybranych naraz lotu nie ma.
  - `MutationObserver` na atrybutach z T6 mierzy przed malowaniem; `data-lit` stawia sam `<Pill look="hover" />`.
  - Powtórzony klawisz stawia podświetlenie od razu. Zmiana rozmiaru w locie kończy lot.
  - Po wyjściu z grupy gaśnie tylko ostatnia rzecz, a powrót w czasie `out` leci z niej od jej bieżącego krycia.
  - Przy `full` napis celu zmienia kolor, gdy krawędź go zakryje. W Button group `pill` leży nad tłem batonów.
  - Klatki co 1/240 s, bo monitor właściciela ma 200 Hz. Wzór: `{G}/tmp/build/plan-1/t9/pill2.ts` i `flight.ts`.
- **T10. Okienka:** odległości czyta z filaru `behavior/anchor` przy montażu treści okienka i podaje je Base UI razem z `collisionPadding` (samo ma 5 px). Tryb, akcent, rogi, rozmiar i ruch przenosi kontekst, który ustawiają Tessera, `surface` i `group`. Okienko nie blokuje strony: Menu ma `modal={false}`, Select stoi bez `alignItemWithTrigger` na własnym odstępie, Context menu to Menu z kotwicą pod kursorem (`docs/decisions/e3-scroll-lock.md`).
- **T11. Liczba w skrypcie:** `readPillar(element, name)` oddaje px i ms; brak zmiennej albo wzór zamiast liczby rzuca błąd.
- **T12. Motyw:** `theme/choices.ts` ma sześć osi z M8. Tryb bez wyboru idzie za systemem. Skrypt przed pierwszą klatką to ta sama funkcja zapisana jako tekst. Tessera istnieje od fazy 2 jako korzeń z motywem i nasłuchami, a strona testowa stawia ją nad każdym przykładem.
- **T13. Długa lista:** element podaje rodzaj każdego wiersza (linia, dwie linie, nagłówek) i funkcję `(index) => wiersz`; `view` czyta wysokości rodzajów z filaru i sumuje je raz na zmianę listy.
- **T14. Ucięty napis:** jeden nasłuch na dokumencie otwiera wspólny Tooltip nad napisem, który się nie mieści, a na dotyku po przytrzymaniu.
- **T15. Dotykanie DOM** potrzebne jednemu elementowi stoi w `<element>-drive.ts` w jego folderze, z wpisem w `exceptions` w `doc.ts`.

### Pliki elementu

- **T16. Eksporty w `demo.tsx`:** `Preview`, `InRow` (jedna sztuka tak, jak stoi w rzędzie), `Extremes` (długi napis, pusto, błąd, nieaktywny, zajęty, najmniejsza i największa wartość; element z okienkiem ma tu jedno otwarte) i przykłady nazwane w `doc.ts`. Testy przekrojowe i strona „Zgranie” zbierają je z dysku; brak eksportu oblewa, chyba że `doc.ts` mówi `inRow: false`. Filar i klocek mają pokaz, który pisze ten, kto je buduje.
- **T17. Typ `doc.ts`** stoi w `src/doc.ts`: `title`, `group`, `summary`, `inRow`, `parts` (część, prop, zdanie), `examples`, `keyboard`, `sources`, `exceptions`.
- **T18. Opis propsów** (nazwa, wartości, wymagany zawsze, nigdy albo w niektórych wariantach, wartość domyślna) czyta z typów `packages/tessera/docs/` przez `typescript7/sync`, przy budowaniu paczki, i zapisuje razem ze zdaniami do `dist/docs/api.json` i `dist/docs/<nazwa>.md`. Własny prop bez zdania zatrzymuje budowę; atrybut natywny trafia na listę, gdy ma zdanie. Wartość domyślną pisze się raz, jako `prop ?? wartość`; w destrukturyzacji zabrania jej linter, bo React Compiler pada na niej dopiero w budowie.
- **T19. Kierunek importów:** filar ← zachowanie ← klocek ← element ← demo.

### Kontrole

- **T20. Strona testowa** z prototypu (`test/browser/`) działa na źródłach, a przed oddaniem fazy jeszcze raz na zbudowanej paczce (`HARNESS_FROM=dist`), bo tylko tam jest React Compiler. Czyta też `apps/demo/screens/`. Testy i arkusze biegną w pełnym Chromium (`channel: 'chromium'`), bo okrojony rysuje litery inaczej niż ekran właściciela. Prawdziwa skala to `--force-device-scale-factor` i `viewport: null`.
- **T21. Testy przekrojowe** zaczynają nazwę od folderu elementu i spacji, żeby dało się puścić jeden element:
  - faza 1: `numbers` (tabele; wypisuje, ile komórek przeczytał z ilu, nieprzeczytana jest błędem; przy skali 1 porównuje liczby, na dotyku stopień równa się następnej kolumnie, przy 125 i 150 % pełne piksele), `place` (rozmiar, róg i podłoże na każdej głębokości), strażnik źródeł (warstwy, liczby poza filarem, nazwy elementów, `:has()`, limity linii, oś i stan w typie, CSS i tabeli);
  - faza 2: `fit` (rząd, kolumna, karta, linia treści), `opens` (serwer i przeglądarka to samo), `states`, `hits` (cel 24 px, klik 1 px od brzegu, kursor), `focus` (Tab, brak pierścienia po myszy, fokus po usunięciu), `axe`, `colors` (także fragment w innym trybie), `edges` (320 i 120 px, tekst ×2, odstępy WCAG 1.4.12, żaden wiersz nie ma jednej ani dwóch liter), `jump`, `budget`;
  - faza 3: `motion` (czasy, zmiana motywu bez ruchu, D9), `slide`, `near`, `still`, `form` (wartość, reset, komunikat przeglądarki), `layers` (okienka w rogach, w oknie i nad paskiem), `axes` (każda wartość osi zmienia w pokazie klocka co najmniej jedną policzoną właściwość).
- **T22. `spec.ts` elementu** sprawdza klawisze, wartość i zdarzenia, nic z T21.
- **T23. Linter:** zero komentarzy, limity z J3, granice i pętle importów, zakaz `any`, `!`, `enum`, `interface`, wartości domyślnej w destrukturyzacji. Knip od bramki fazy 4.
- **T24. Scope commitów:** dochodzą `pillar`, `block`, `behavior`, `demo`. Stare zostają na liście do scalenia PR #8, bo CI sprawdza każdy jego commit.

## Pętla jednego wzorca

1. Przeczytaj wzory w `docs/research/patterns.md`, stare zachowanie i stare testy w `{G}`, decyzje o elemencie w `docs/decisions/` i całą sekcję „Pułapki” w `AGENTS.md`; zapisz, co przechodzi, co i czym jest zastąpione.
2. Napisz `demo.tsx` ze wszystkimi stanami i `spec.ts` z zachowaniem.
3. Zbuduj brakujące klocki z ich pokazem, potem element. Strażnicy i testy zielone.
4. Narysuj arkusze i obejrzyj je w powiększeniu: `md` z `full` w obu trybach przy prawdziwych 125 %, dwadzieścia obrazów, w których każda para wartości (rozmiar, rogi, tryb, skala) pada co najmniej raz, element obok innych i każdy ruch klatka po klatce. Zmierz budżet obok Buttona w tym samym przebiegu. Popraw.
5. Dwóch świeżych krytyków: **wygląd** (tylko obrazy, specyfikacja i pomiar; ma znaleźć, do czego właściciel się przyczepi) i **zachowanie z kodem** (klawiatura, czytnik, dotyk, skrajności, J1–J9). Znalezisko najpierw dostaje czerwony test (E1).
6. Powtarzaj 3–5, aż krytycy nie mają nic, co łamie zasadę albo widać gołym okiem. Druga nieudana poprawka tej samej rzeczy zatrzymuje łatanie: szukamy przyczyny w filarze albo w mechanizmie.
7. Prowadzący ogląda arkusze i czyta kod w całości, potem commit.

Dowody leżą w `{G}/tmp/build/<element>/`.

## Fazy

### Faza 0. Szkielet

Prowadzący. Jeden commit usuwa `apps/docs`, stare `packages/tessera` poza manifestem, `eslint.config.js` i skill `tessera-element`. Wchodzą: konfiguracja paczki, `tsconfig`, `tsdown`, Vitest, Playwright i strona testowa przepisane według J1–J9, `apps/demo` z jedną stroną, hooki pre-push i scope commitów. `AGENTS.md` od tego commita ma tylko cel, komendy, odesłanie do specyfikacji i planu, środowisko i „Pułapki”; ten sam plik trafia od razu do `{G}`, bo stamtąd dostaje go każdy subagent.

**Bramka:** `bun run typecheck`, `build`, `lint`, `bunx vitest run` i `bunx playwright test` kończą się zerem na prawie pustym drzewie; `apps/demo` buduje `out/`.

### Faza 1. Filary i umowa

Prowadzący pisze dziesięć plików CSS z tabel i kroje (P6). Jeden wykonawca pisze obok test umowy i strażnika źródeł; łączy ich T1.

**Bramka:** test umowy zielony dla każdej komórki tabel filarów, czterech stopni, pięciu rogów i dotyku; podmiana jednej wartości w filarze, w specyfikacji i w nazwie daje czerwony.

### Faza 2. Button do końca

Prowadzący: klocki `cell`, `box`, `text`, `group`, `ring`, `mark` (spinner i ikona), wciśnięcie, motyw; elementy Button, Icon, Spinner, Group, Text, Heading, Link i Tessera jako korzeń. Tu powstaje wzorzec kodu, z którego biorą wszyscy następni.

Obok, bo to nie elementy:

- wykonawca A: `behavior/` z testami jednostkowymi: sprężyny i lot (T9), ciągnięcie, zakres liczby, klawiatura listy, wartość sterowana i własna, chowanie nadmiaru, skrót klawiszowy, fokus po usunięciu, przytrzymany krok, czas zajętości, ogłoszenie dla czytnika;
- wykonawca B: linter, reguły dla aplikacji (`src/eslint/`), scena „Load” i `bun run perf` z progami Q1–Q5;
- wykonawca C: odczyt propsów (T18) i geometria „Measures”.

**Bramka:** „Oddanie” dla Button; osiem błędów wstawionych w kopii daje osiem czerwonych testów.

### Faza 3. Wzorce po kolei

Każdy krok to pełna pętla, jeden budowniczy (Opus, świeży kontekst) i prowadzący, który odbiera. Pogrubiony niesie kod, reszta idzie za nim w tym samym kroku:

1. **Toggle group:** `track`, `pill` z lotem, `view` w bok.
2. **Card, Dialog,** Alert: `surface`, `message`, `layer`, `view`.
3. **Input, Field,** Inline edit: pole w `box`, `field`, pisanie w miejscu.
4. **Checkbox,** Radio, Switch: znaki w `mark`.
5. **Badge, Avatar,** Tag, Kbd, **Tooltip:** `media`, `swap` ze słowem, lot okienka, T14.
6. **Menu, Select:** `row`, `split`, kotwica, podmenu, `swap` z wsuwaniem.
7. **Slider, Progress:** `bar`, ciągnięcie.
8. **Osie, których nie pokazał żaden wzorzec** (dziś 57 ze 197; lista: `{G}/tmp/build/plan-1/phases/order.py`): pisze je prowadzący, każdą z pokazem w `<klocek>.demo.tsx`: zakładka teczkowa, siatka i zakres kalendarza, gałęzie drzewa, kolumny tabeli, sklejenie, tor pływający, stos, uchwyt, wycięcie, długa lista.

**Bramka:** tabela, typ i CSS zgadzają się w obie strony, `axes` zielony; ekrany „ustawienia” i „logowanie” złożone z samych wzorców oraz arkusz wszystkich wzorców w rzędzie, w kolumnie i w karcie obejrzał prowadzący i nowy krytyk wyglądu; testy przekrojowe zielone na tych ekranach, przy prawdziwej skali 125 i 150 %, od prawej, bez ruchu, w wymuszonych kolorach i raz w Firefoksie; błąd wstawiony celowo złapał każdy test z fazy 3.

### Faza 4. Powielenie

**Pilot.** Jeden wykonawca, który nie zna rozmowy, buduje Listbox tylko ze zlecenia: ma dane z grupami, jeden albo wiele wybranych, klawiaturę i długą listę. Wszystko, o co musiał pytać albo co zgadł, poprawia zlecenie, specyfikację albo klocek, zanim ruszą następni.

**Paczki.** Każda to jeden wykonawca, własna kopia, najwyżej sześć elementów po kolei, każdy z krokami 1–4 pętli. Na końcu paczki dwóch świeżych krytyków (wygląd, zachowanie z kodem) przechodzi każdy jej element obok wzorca rodziny; paczka wchodzi, gdy nie mają uwag. Żadna paczka nie używa elementu z innej paczki tej samej fali.

Fala 1:

- P1: Toggle, Action button, Cycle button, File button, Chip group, Button group.
- P2: Counter, Status dot, Expandable text, Separator, Banner, Empty state.
- P3: Tabs, Splitter, Context menu.
- P4: Popover, Alert dialog, Sheet, Toast.
- P5: Nav, Tree, Item, Accordion, Collapsible.
- P6: Textarea, Password field, Search field, Shortcut field, Fieldset, Form.
- P7: Number field, Calendar, One-time code, Level field, Wheel.
- P8: Picture, Skeleton, Progress ring, Meter, Chart.
- P9: Stat, Affix, Scroll area, Choice card, Rating, Swatch.

Fala 2:

- P10: Leaves.
- P11: Combobox, Tag field, Command, Mention field, Link field.
- P12: Date field, Duration field, Color picker.
- P13: Sortable list, Timeline, Dropzone.
- P14: Toolbar, Selection bar, Pagination, Breadcrumb, Stepper, Tab bar.
- P15: Menubar, Navigation menu, Sidebar, Frame.
- P16: Table, Code, Description list, Prose.
- P17: Image compare, Carousel, Preview card, Bento.

**Jeden kod, kilka nazw (M6).** Kod leży w folderze pierwszej nazwy; pozostałe foldery mają rolę, propsy i przykłady: Checkbox (Radio, Switch, Choice card, Swatch, Rating); Listbox (Nav, Item, Sortable list, Tree, Accordion); Input (Textarea, Password, Search, Link, Shortcut field); Dialog (Alert dialog, Sheet, Popover, Preview card); Alert (Banner, Toast, Empty state); Button (Toggle, Action, Cycle, File button); Toggle group (Chip group); Toolbar (Button group, Selection bar); Menu (Context menu, Menubar); Combobox (Tag field, Mention field); Date field (Duration field, One-time code); Progress (Progress ring, Meter); Avatar (Picture, Image compare); Scroll area (Carousel); Badge (Status dot, Kbd, Tag); Text (Heading, Counter); Separator (Splitter); Group (Bento, Description list). Gdy druga nazwa powstaje przed pierwszą, wspólny kod i tak leży w folderze, w którym powstał, a M6 pilnuje strażnik: element nie składa z klocka kontrolki, która istnieje.

**Bramka:** 104 foldery i wszystkie testy z T21 zielone dla wszystkich elementów naraz; Knip czysty; skrypt dowodów nie znajduje luki.

### Faza 5. Demo

Części z T2 w kolejności: strona elementu, filary, klocki, „Zgranie”, ekrany, Start, Installation, Theming, Changelog, MCP, Review; „Measures” (T4) i wybory z M8 w górnym pasku. Rama tylko z elementów Tessery. Logo 07, dopóki właściciel nie wybierze. Teksty przegląda osobny czytelnik.

**Bramka:** `next build` daje `out/`; każda strona otwiera się na 1440, 800 i 390 px w dwóch trybach bez błędu w konsoli i bez poziomego paska; każda kontrolka użyta myszą i klawiaturą; ocena w Review zapisana i odczytana; tryb zapisany w przeglądarce stoi w pierwszej klatce; `fit`, `numbers` i `slide` zielone ze stylami z `out/`; Calendar i Date field sprawdzone na `out/`, bo Node pisze w datach inne spacje niż Bun; ekrany obejrzał prowadzący i nowy krytyk.

### Faza 6. Całość

Na zbudowanej paczce pełny zestaw i budżety Q1–Q5; próba H 32 → 40 na żywo. Na koniec jeden świeży recenzent z pytaniem: co właściciel wytknie jako pierwsze. Po poprawce filaru albo klocka wraca bramka fazy 4.

**Bramka:** warunki sukcesu ze specyfikacji spełnione. Niesprawdzone mogą zostać tylko: prawdziwy telefon, czytnik ekranu na żywo i Safari na macOS.

### Faza 7. Przejęcie

`AGENTS.md`, skill budowy elementu, README, szablony zgłoszeń i CI od nowa (skille `agents-md`, `skill-creator`); znikają `docs/structure.md`, stare plany, decyzje dawnego modelu i `patterns.md`. Potem prowadzący zatrzymuje podgląd (Windows trzyma pliki `apps/docs`), `feat/standards` wchodzi do `feat/slider`, a 4450 podaje `apps/demo/out`.

**Bramka:** w `packages`, `apps`, `.claude`, `.github`, `AGENTS.md`, `README.md` i konfiguracji nie ma `data-recipe`, `recipes/`, `sliding/` ani `apps/docs`; test stron z fazy 5 przechodzi na 4450.

## Zlecenie dla paczki

```markdown
# Zlecenie {P}: {elementy po kolei}
Piszesz tylko w kopii `{kopia}` (gałąź `feat/{slug}`, zależności są). Główny folder `{G}` tylko czytasz. Nie tworzysz agentów, nie wysyłasz na GitHuba, nie ruszasz portu 4450 ani cudzych procesów.
**Cel:** każdy element działa i wygląda według specyfikacji, złożony z gotowych klocków. Następny zaczynasz, gdy poprzedni spełnia „Skończone”.
**Pierwszeństwo:** `docs/specification.md`, potem `docs/plans/build.md`, na końcu `AGENTS.md`.
## Czytaj w tej kolejności
1. Plan: „Decyzje techniczne”.
2. Specyfikacja: Nazwy, Model, Rozmiar, Zgranie, Pismo, Stany, Fokus, Ruch, Układ, Klocki, rodzina „{rodzina}”, Struktura folderów, TypeScript, Odporność na błędy, Zachowanie i API, Oddanie.
3. Wzorzec w całości (kod, `doc`, `demo`, `spec`): `components/{wzorzec}/`, oraz typy klocków, których użyjesz.
4. Swoje elementy w `docs/research/patterns.md`; obrazy, na które wskazuje, leżą w `{G}/tmp/`.
5. Stare zachowanie i testy w `{G}`: `packages/tessera/src/components/{stary kod}`, `apps/docs/tests/{stary kod}.spec.ts`, decyzje w `docs/decisions/`, cała sekcja „Pułapki” w `AGENTS.md`. Bierzesz klawisze i przypadki brzegowe, nie wygląd i nie kod.
## Wolno
Pisać w `packages/tessera/src/components/{foldery}/`. Klocki, filary, `behavior/`, testy przekrojowe i dokumenty są do odczytu.
## Jeden element
`demo.tsx` i tytuły testów, potem kod i `doc.ts`, testy zielone, arkusze obejrzane narzędziem Read i poprawione, budżet, commit `feat(component): add {element}`.
## Komendy (z `packages/tessera`; `HARNESS_PORT={port} HARNESS_WORKERS=2`, przebiegi przez kolejkę)
- element: `bunx playwright test src/components/<element>`; przekrojowe: `bunx playwright test test/browser -g " <element> "`
- `bunx vitest run src/components/<element> --maxWorkers=2`, `bun run typecheck`, `bunx eslint src/components/<element>`
- arkusz: `bun --conditions=source test/browser/sheet.ts --demo=<element> --out={G}/tmp/build/<element>/<nazwa>.png …`
- raz na końcu paczki: budowa i te same testy na `HARNESS_FROM=dist`.
## Skończone
Testy elementu i przekrojowe zielone na źródłach i na budowie, typy i lint czyste, punkty 1–6 i 8 „Oddania”, wszystko w commitach, `dist/` i `test-results/` usunięte z kopii.
## Gdy czegoś brakuje
Zasada milczy, a wybór łatwo cofnąć: bierzesz najprostszy i wpisujesz do „Zgadywałem”. Brakuje miejsca, osi, zachowania albo cudzego elementu: nie obchodzisz tego, robisz elementy, których to nie dotyczy, i zgłaszasz „Brak: klocek, czego, którego elementu, proponowana nazwa”. Zasady sobie przeczą albo druga poprawka tej samej rzeczy się nie udała: stop i raport.
## Raport (do 60 linii)
Na element: commit, co wzięte z którego wzoru, co przeszło ze starego, komendy z wynikiem, ścieżka arkuszy, najsłabsze miejsce. Na koniec braki, „Zgadywałem” i czego nie sprawdziłeś.
```

## Ryzyka

- **Zakładka teczkowa i linia w locie** (T9 sprawdzono tylko dla kafelka, wiersza i pełnego). Reakcja: krok 8 fazy 3 zaczyna się od niej; gdy sam CSS nie wystarczy, stopkę liczy skrypt przy przewijaniu, jak w starym kodzie.
- **Mechanizm miejsca nie wystarczy na jakąś parę.** Rozpoznanie: `place` na tej parze. Reakcja: nowe miejsce w klocku, nigdy wartość w elemencie.
- **React Compiler odrzuca wzorzec kodu.** Rozpoznanie: budowa w bramce fazy 2, zanim ktokolwiek go skopiuje.
- **Dwie paczki potrzebują tej samej osi.** Reakcja: oś dodaje prowadzący na `feat/standards`, a kopie ją dołączają.
- **Brak pamięci.** Reakcja: mniej wykonawców, nigdy mniej kontroli.
- **Streszczenie rozmowy.** Reakcja: zapis sesji po każdej fazie; źródłem są pliki, nie pamięć.
- **Właściciel wraca przed fazą 7.** Na 4450 stoi wtedy odrzucona biblioteka. Reakcja: po bramce fazy 3 podgląd przejmuje nowe demo z samymi przyjętymi elementami.

## Zmiana planu

Prowadzący sam zmienia nazwy pomocnicze, podział plików, skład paczek i kolejność w fazie. Zatrzymuje się i poprawia specyfikację, gdy próba pokazuje, że jej zasada jest niewykonalna albo daje brzydki wynik.

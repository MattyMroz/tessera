---
kind: plan
status: draft
baseline: 6fa3a25
created: 2026-12-23
---

# Plan: nowa Tessera od pustego drzewa do kompletnego demo

## Cel

Biblioteka, strażnicy i demo zbudowane od zera według `docs/specification.md` (wersja 7): dziesięć filarów, osiemnaście klocków, 104 elementy. Stary kod znika.

**Co zobaczy właściciel:** na http://localhost:4450 stoi demo z części T2 specyfikacji. Każdy element na liście przeszedł sekcję „Oddanie”, a dowolne dwa postawione obok siebie wyglądają jak jedna rzecz.

## Warunki końcowe

- [ ] 104 foldery w `components/`, każdy z dowodem z sekcji „Oddanie”.
- [ ] Tabele specyfikacji zgadzają się z przeglądarką i z typami; każdy strażnik złapał błąd wstawiony celowo.
- [ ] `fit.spec` zielony dla wszystkich elementów jednoliniowych naraz: cztery stopnie, pięć rodzajów rogów, dotyk, skala 100, 125 i 150 %, Chromium i WebKit.
- [ ] Budżety Q1–Q5 zmierzone na scenie „Load”.
- [ ] Demo kompletne według T1–T8, eksport statyczny, podgląd na 4450 z gotowych plików.
- [ ] `AGENTS.md`, skille, hooki i CI opisują nową bibliotekę; nic nie odsyła do starej.
- [ ] Całość jest na `feat/slider`; na GitHuba nic nie wyszło.

## Nie-cel

Wydanie paczki, przełączenie MangaShift, elementy zaawansowane (edytor tekstu, kreator reguł, graf gałęzi).

## Stan wyjściowy

- Kopia robocza `.worktrees/feat-standards`, gałąź `feat/standards`, zależności zainstalowane. Tu powstaje wszystko. Główny folder stoi na `feat/slider` ze starym kodem i do przejęcia (faza 7) służy tylko do czytania starych zachowań.
- Prototyp, który działa: `tmp/spec/build/ws` w głównym folderze (7 filarów, 6 klocków, strona testowa bez Next, 152 testy w 17,6 s). Co z niego wziąć i jakie są pułapki narzędzi: `tmp/spec/refute-build.md`.
- Wejście do zleceń: `tmp/spec/screens4/parts104.py` (klocki, miejsca i osie każdego ze 104 elementów), `tmp/spec/round2-dry-run.md` (sprawdzone typy i JSX siedmiu elementów), `docs/research/patterns.md` (wzory).
- Docelowy wygląd: `tmp/spec/dark-target.png` (kolumna B), `tmp/spec/round4-screens.png`.
- Wersje zostają: React 19.3, Next 16.5, Base UI 1.10, TypeScript 7.1 (typy) i 6.0 (tylko dla lintera), Vitest 5, Playwright 1.66, Bun 1.5.
- Pamięć: 32 GB, wolne zwykle 5–7. Przebieg strony testowej z sześcioma procesami bierze 2,7 GB.

## Zasady wykonania

1. **Elementy po kolei.** Następny wzorzec rusza, gdy poprzedni przeszedł „Oddanie”. Z wyprzedzeniem powstaje tylko to, co elementem nie jest: zachowania, strażnicy, linter, rama demo.
2. **Jeden właściciel klocków.** Miejsca i osie zmienia tylko prowadzący, jednym commitem z tabelą w specyfikacji. Wykonawca, któremu czegoś brakuje, zgłasza to i pracuje dalej nad resztą.
3. **Commit po każdym kroku, który działa.** Kilku piszących naraz ma osobne kopie z `ship.py worktree`, każda od czubka `feat/standards`; prowadzący dołącza je pojedynczo i po każdej puszcza strażników.
4. **Modele.** Klocki, elementy, testy, krytyka: Opus. Zbieranie i przepisywanie treści: Sonnet. Najwyżej 10 wykonawców naraz, a przy wolnej pamięci poniżej 4 GB o połowę mniej.
5. **Zasoby.** Każdy wykonawca ma własny port strony testowej (`HARNESS_PORT` od 4321) i dwa procesy na przebieg swojego elementu. Pełny zestaw, budowa i `next build` idą pojedynczo przez kolejkę `tmp/scripts/heavy.mjs`.
6. **Stan pracy** zapisuje `docs/session-logs/` po każdej fazie, bo rozmowa się streszcza.

## Decyzje techniczne

Zasady są w specyfikacji. Tu stoi to, czego ona nie mówi, a co każdy wykonawca musi zrobić tak samo.

### CSS

- **T1. Nazwa zmiennej to nazwa z tabeli:** `--ts-<filar>-<nazwa>`, na przykład `--ts-size-inner`, `--ts-fit-near`, `--ts-motion-move`. Dwa wyjątki, bo w tabeli stoi symbol: S to `--ts-fit-side`, k to `--ts-shape-part`. Test umowy bierze filar z nagłówka sekcji, więc nie ma słownika nazw. Rola pisma ma cztery zmienne: `--ts-type-<rola>-size`, `-line`, `-weight`, `-spacing`. Poziom głębi ma dwie: `--ts-depth-<poziom>` i `--ts-depth-<poziom>-shadow`.
- **T2. Długości, liczby i czasy** są zarejestrowane przez `@property`, więc skrypt czyta gotową liczbę. Wartości pochodne deklaruje się na `:root, [data-size], [data-corners]`, inaczej rozmiar z kontenera nie działa.
- **T3. Warstwy:** `@layer tessera.pillars, tessera.blocks` w `layers.css`, pierwszym imporcie. Aplikacja bez warstw wygrywa z biblioteką, a z warstwami ustawia ją sama.
- **T4. Znacznik klocka:** korzeń ma `data-block`, miejsce `data-slot`, oś `data-<oś>`, a włącznik pusty atrybut. Klocek przekazuje na korzeń `ref` i atrybuty natywne, a `className` i `style` zdejmuje w typie i w kodzie jedną wspólną funkcją z `blocks/cell/`.
- **T5. Miejsce:** klocek czyta `--ts-place-*` do `--ts-own-*`, a miejsce (`data-place='in'`, zawsze osobny znacznik) wylicza z `--ts-own-*` nowe `--ts-place-*`. Powierzchnia zaczyna od nowa (`data-place='free'`) i podaje swoje podłoże `--ts-own-ground`, z którego liczą się kolory kryjące.
- **T6. Stan czyta się z ARIA.** Wybrany to `aria-pressed`, `aria-checked`, `aria-selected` albo `aria-current`; otwarty `aria-expanded`; nieaktywny `:disabled` albo `aria-disabled`. Powód: Base UI i tak je stawia, a to, co widzi oko, nie rozejdzie się z tym, co słyszy czytnik. Gdy korzeń klocka nie jest tą rzeczą (zakładka z krzyżykiem), element stawia na nim `data-chosen`, `data-open` albo `data-disabled`. Innych słów na stan nie ma, pilnuje tego test.
- **T7. Pudełko i wnętrze:** komórka to dwa znaczniki. Zewnętrzny stoi, łapie klik i ma pierścień; `data-slot='body'` ma tło, róg i treść i tylko on się ugina.

### Zachowanie

- **T8. Wciśnięcie:** jeden nasłuch na dokumencie stawia `data-pressing` na elemencie z `data-press`. Które elementy się uginają, mówi atrybut stawiany przez klocek, nie lista selektorów w skrypcie. W spoczynku wnętrze ma skalę 0,99999, bo bez niej tekst przeskakuje o ułamek piksela w pierwszej klatce ugięcia.
- **T9. Sliding:** w spoczynku podświetlenie rysuje sama rzecz, w CSS, więc jest poprawne przed skryptem, po zmianie rozmiaru i po przewinięciu. Skrypt tylko leci: `pill` stojący w torze albo liście obserwuje w swoim rodzicu zmianę stanu z T6 i cel kursora, mierzy skąd i dokąd, na czas lotu gasi tło rzeczy, animuje kawałek z własną sprężyną na każdej krawędzi (kompozytor) i oddaje rysowanie rzeczy w tej samej klatce, w której kończy. Element stawia `<Pill look="…" />` i nic więcej. Cel kursora to `data-lit` (nasze listy) albo `data-highlighted` (Base UI).
- **T10. Okienka:** Base UI ustawia, a odległości (`near`, `inset`) czyta z filaru jedna funkcja `behavior/anchor` przy otwarciu. Osie poddrzewa (tryb, akcent, rogi, rozmiar) przenosi `layer`. Menu i lista nie blokują strony (`modal={false}`).
- **T11. Liczba w skrypcie:** jedna funkcja `readPillar(element, name)`; brak zmiennej rzuca błąd.
- **T12. Motyw:** `theme/choices.ts` ma sześć osi z M8. Tryb bez wyboru idzie za systemem. Skrypt przed pierwszą klatką to ta sama funkcja zapisana jako tekst, nie druga wersja.
- **T13. Długa lista:** `view` z `count` liczy widoczne wiersze z przewinięcia i wysokości wiersza; wiersze mają równą wysokość (Z8), więc niczego nie mierzy.

### Pliki elementu

- **T14. Eksporty w `demo.tsx`:** `Preview` (pierwszy podgląd), `InRow` (jedna sztuka tak, jak stoi w rzędzie; tylko elementy jednoliniowe), `Extremes` (długi napis, pusto, błąd, nieaktywny, zajęty) i przykłady nazwane w `doc.ts`. Testy przekrojowe i strona „Zgranie” zbierają je z dysku.
- **T15. Opis propsów** (nazwa, typ, wymagany, wartość domyślna) czyta z kodu jedna funkcja w `packages/tessera/build/`, przy budowaniu paczki, i zapisuje razem ze zdaniami z `doc.ts` do `dist/docs/api.json` i `dist/docs/<nazwa>.md`. Demo i lista dla agentów czytają ten plik. Prop bez zdania w `doc.ts` zatrzymuje budowę.
- **T16. Kolejność importów:** filar ← klocek ← zachowanie ← element ← demo; klocek może użyć zachowania (`pill`, `layer`, `view`), zachowanie nie zna klocka ani elementu.

### Kontrole

- **T17. Strona testowa** z prototypu (`test/browser/`) działa na źródłach, a przed oddaniem fazy jeszcze raz na zbudowanej paczce (`HARNESS_FROM=dist`), bo tylko tam jest React Compiler.
- **T18. Testy przekrojowe** i faza, w której powstają:
  - faza 1: `numbers` (tabele), `place` (zagnieżdżenie), strażnik źródeł (warstwy, liczby poza filarem, nazwy elementów, oś w typie, CSS i tabeli);
  - faza 2: `fit`, `opens` (serwer i przeglądarka dają to samo), `states`, `focus`, `axe`, `colors`, `edges`, `jump` (obraz spoczynku równa się pierwszej klatce ugięcia);
  - faza 3: `motion` i `slide` przy Toggle group, `near` i `still` przy Field, `layers` przy Dialog i Menu.
- **T19. Linter:** zero komentarzy, limity z J3, granice i pętle importów, zakaz `any`, `!`, `enum`, `interface`, `className` i `style` w elemencie. Knip pilnuje nieużywanych plików i eksportów.
- **T20. Scope commitów:** dochodzą `pillar`, `block`, `behavior`, `demo`. Stare zostają na liście do scalenia PR #8, bo CI sprawdza każdy jego commit.

## Pętla jednego wzorca

1. Przeczytaj wzory w `docs/research/patterns.md`, stare zachowanie w głównym folderze i jego pułapki w `AGENTS.md`; zapisz, co przechodzi.
2. Napisz `demo.tsx` ze wszystkimi stanami i `spec.ts` z zachowaniem.
3. Zbuduj brakujące klocki, potem element. Strażnicy i testy elementu zielone.
4. Zrób arkusze (`test/browser/sheet.ts`): cztery stopnie, pięć rogów, dwa tryby, skala 1, 1,25 i 1,5, obok pięciu innych elementów, i każdy ruch klatka po klatce. Obejrzyj w powiększeniu i popraw.
5. Dwóch świeżych krytyków: **wygląd** (tylko obrazy, specyfikacja i pomiar; ma znaleźć, do czego właściciel się przyczepi) i **zachowanie z kodem** (klawiatura, czytnik, dotyk, skrajności, J1–J9). Znalezisko najpierw dostaje czerwony test (E1).
6. Powtarzaj 3–5, aż krytycy nie mają nic, co łamie zasadę albo widać gołym okiem. Druga nieudana poprawka tej samej rzeczy zatrzymuje łatanie: szukamy przyczyny w filarze albo w mechanizmie.
7. Prowadzący ogląda arkusze i czyta kod w całości, potem commit.

Dowody leżą w głównym folderze, w `tmp/build/<element>/`.

## Fazy

### Faza 0. Szkielet

Prowadzący. Jeden commit usuwa `apps/docs`, `packages/tessera/{src,docs,scripts,test}` i stary `eslint.config.js`. Wchodzą: konfiguracja paczki, `tsconfig`, `tsdown`, Vitest, Playwright i strona testowa z prototypu przepisane według J1–J9, pusty `apps/demo` z jedną stroną, scope commitów i hooki pre-push dla nowych poleceń. Tailwind znika.

**Bramka:** `bun run typecheck`, `bun run build`, `bun run lint`, `bunx vitest run` i `bunx playwright test` kończą się zerem na prawie pustym drzewie; `apps/demo` buduje `out/`.

### Faza 1. Filary i umowa

Prowadzący pisze dziesięć plików CSS z tabel. Jeden wykonawca pisze obok test umowy i strażnika źródeł; umawiamy się tylko na T1, bo z niej wynikają wszystkie nazwy.

**Bramka:** test umowy zielony dla każdej liczby z tabel filarów, czterech stopni, pięciu rogów, dotyku i trzech skal; po podmianie jednej wartości w filarze, w specyfikacji i w nazwie jest czerwony.

### Faza 2. Button do końca

Prowadzący: klocki `cell`, `box`, `text`, `group`, `ring`, `mark` (spinner i ikona), wciśnięcie, motyw; elementy Button, Icon, Spinner, Group, Text. Tu powstaje wzorzec kodu, z którego biorą wszyscy następni, więc dostaje pełną pętlę bez skrótów.

Obok, bo to nie elementy:

- wykonawca A: `behavior/` bez wyglądu z testami jednostkowymi: sprężyny i lot (T9), ciągnięcie, zakres liczby, klawiatura listy, wartość sterowana i własna;
- wykonawca B: linter, Knip i reguły dla aplikacji (`src/eslint/`), każda z testem dobrym i złym.

**Bramka:** „Oddanie” dla Button; test celowych błędów: osiem błędów wstawionych w kopii daje osiem czerwonych testów.

### Faza 3. Wzorce po kolei

Każdy krok to pełna pętla, jeden budowniczy (Opus, świeży kontekst) i prowadzący, który odbiera:

1. **Toggle group:** `track`, `pill` z lotem.
2. **Input i Field:** pole w `box`, `field`.
3. **Card i Dialog:** `surface`, `message`, `layer`, `view`.
4. **Menu i Select:** `row`, `split`, kotwica okienka, podmenu, `swap` z wsuwaniem.
5. **Checkbox, Radio, Switch:** znaki w `mark`.
6. **Slider i Progress:** `bar`, ciągnięcie.
7. **Badge, Avatar, Tooltip:** `media`, `swap` ze słowem, lot okienka.

Obok: rama demo i strony filarów z klocków, które już są (wykonawca C), i czysta logika układu Leaves z testami (wykonawca D).

**Bramka:** wszystkie osiemnaście klocków istnieje, a tabela, typ i CSS zgadzają się w obie strony; siedem kroków ma „Oddanie”.

### Faza 4. Powielenie

**Pilot.** Jeden wykonawca, który nie zna rozmowy, buduje Search field tylko ze zlecenia. Wszystko, o co musiał pytać albo co zgadł, poprawia zlecenie, specyfikację albo klocek, zanim ruszą następni.

**Paczki.** Każda to jeden wykonawca, własna kopia, jeden raport. W paczce elementy też idą po kolei.

Fala 1, bo inni na niej stoją:

- P1: Toggle, Action button, Cycle button, File button, Chip group, Button group.
- P2: Tabs.
- P3: Popover, Preview card, Toast, Alert dialog, Sheet.
- P4: Listbox, Combobox, Command, Tag field.
- P5: Calendar, Number field, Date field, Duration field, One-time code.
- P6: Tree, Nav, Sidebar, Item, Sortable list.
- P7: Leaves, Splitter.
- P8: Textarea, Password field, Search field, Link field, Shortcut field, Inline edit, Mention field, Fieldset, Form.

Fala 2:

- P9: Toolbar, Selection bar, Pagination, Breadcrumb, Stepper, Tab bar.
- P10: Context menu, Menubar, Navigation menu.
- P11: Accordion, Collapsible, Timeline, Table.
- P12: Choice card, Rating, Swatch, Level field, Color picker, Wheel, Dropzone.
- P13: Alert, Banner, Empty state, Stat, Bento, Frame, Scroll area, Separator, Affix, Tessera.
- P14: Heading, Link, Prose, Code, Expandable text, Description list, Tag, Status dot, Counter, Kbd.
- P15: Picture, Image compare, Carousel, Chart, Progress ring, Meter, Skeleton.

Po dołączeniu paczki prowadzący ogląda arkusz każdego elementu, a krytyk wyglądu i krytyk zachowania dostają całą rodzinę naraz obok jej wzorca, bo najłatwiej wtedy zobaczyć, co odstaje.

**Bramka:** 104 foldery; `fit`, `near`, `edges`, `states`, `focus`, `motion`, `axe` zielone dla wszystkich elementów naraz.

### Faza 5. Demo

Części z T2 w kolejności: strona elementu, filary, klocki, „Zgranie”, ekrany, Start, Installation, Theming, Changelog, MCP, Review; „Measures” (T4) i wybory z M8 w górnym pasku. Logo 07, dopóki właściciel nie wybierze. Teksty przegląda osobny czytelnik.

**Bramka:** `next build` daje `out/`; każda strona otwiera się na 1440, 800 i 390 px w dwóch trybach bez błędu w konsoli i bez poziomego paska; pięć gotowych ekranów obejrzanych w powiększeniu przez prowadzącego i krytyka wyglądu.

### Faza 6. Całość

Na zbudowanej paczce: pełny zestaw w Chromium i WebKit, prawdziwa skala 125 i 150 %, dotyk, układ od prawej, wyłączony ruch, wymuszone kolory, `prefers-reduced-motion`; budżety Q1–Q5; próba H 32 → 40 na żywo; próba nowego elementu („File row”). Na koniec jeden świeży recenzent z pytaniem: co właściciel wytknie jako pierwsze.

**Bramka:** warunki sukcesu ze specyfikacji spełnione, a czego nie dało się sprawdzić (prawdziwy telefon, czytnik ekranu na żywo), jest nazwane.

### Faza 7. Przejęcie

`AGENTS.md` i skill `tessera-element` od nowa (skille `agents-md`, `skill-creator`), README, hooki, CI; znikają `docs/structure.md`, stare plany i decyzje dawnego modelu, a ich żywa wiedza jest w kodzie i testach. Potem `feat/standards` wchodzi do `feat/slider`, a 4450 podaje `apps/demo/out`.

**Bramka:** `git grep` nie znajduje `recipe`, `engine`, `sliding/`, `apps/docs`; podgląd odpowiada 200 na każdej stronie.

## Zlecenie dla wykonawcy paczki

Ta sama treść dla każdego, zmieniają się tylko elementy:

- **Czytaj:** specyfikację w całości; kod wzorca rodziny i jego `spec.ts`; swoje elementy w `docs/research/patterns.md`; stare zachowanie w głównym folderze (tylko do odczytu) i pułapki o nich w `AGENTS.md`.
- **Wolno:** pisać w `components/<twoje elementy>/`. Klocek, filar, zachowanie i test przekrojowy są tylko do odczytu; brak zgłaszasz jako „klocek, czego brakuje, którego elementu dotyczy, proponowana nazwa”.
- **Oddajesz:** foldery elementów, arkusze w `tmp/build/<element>/`, wynik testów z komendą, listę braków i to, czego nie sprawdziłeś.
- **Stop:** brak klocka blokuje cały element; specyfikacja przeczy sama sobie; druga nieudana poprawka tej samej rzeczy.

## Ryzyka

- **Podmiana podświetlenia na rzecz mignie** (T9). Rozpoznanie: porównanie ostatniej klatki lotu z pierwszą klatką spoczynku przy skali 1, 1,25 i 1,5. Reakcja: podświetlenie zostaje na miejscu także w spoczynku i śledzi rozmiar, jak w starym kodzie, który działał.
- **Mechanizm miejsca nie wystarczy na jakąś parę** (na przykład pole w wierszu tabeli). Rozpoznanie: `place.spec` na tej parze. Reakcja: nowe miejsce w klocku, nigdy wartość w elemencie.
- **React Compiler odrzuca wzorzec kodu.** Rozpoznanie: budowa w bramce fazy 2, zanim ktokolwiek go skopiuje.
- **Dwie paczki potrzebują tej samej osi.** Reakcja: oś dodaje prowadzący na `feat/standards`, a kopie ją dołączają.
- **Brak pamięci.** Reakcja: mniej wykonawców, nigdy mniej kontroli.
- **Streszczenie rozmowy.** Reakcja: zapis sesji po każdej fazie; źródłem są pliki, nie pamięć.

## Zmiana planu

Prowadzący sam zmienia nazwy pomocnicze, podział plików, skład paczek i kolejność w fazie. Zatrzymuje się i poprawia specyfikację (z krótkim obaleniem samej poprawki), gdy próba pokazuje, że jej zasada jest niewykonalna albo daje brzydki wynik.

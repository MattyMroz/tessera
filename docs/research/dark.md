# Ciemny tryb: wartości uiarc.dev w naszych rolach

Pomiar 23.12.2026, żywe strony w Chromium. L to jasność OKLCH, „biel 8 %” to `rgb(255 255 255 / .08)` na tym, co leży pod spodem.

- `dark-target.png`: docelowy ekran w dwóch jasnościach, **A** (uiarc.dev dziś) i **B** (ta sama strona z 21.12), z poprawkami prowadzącego.
- `dark-uiarc.png`, `dark-linear.png`, `dark-shadcn.png`: nasz ekran obok prawdziwego wzoru. `dark.png`: dzisiejsza biblioteka i ta sama z wartościami A.
- Zrzuty wzorów: `dark-refs/`. Wersja Apple odrzucona: średnie szarości bez krawędzi, czyli charakter dzisiejszego trybu.

## Która jasność

**Polecam B.** Na zwykłym monitorze (250 cd/m², kontrast 1000 : 1, gamma 2,2, światło w pokoju) jej strona leży 27 ledwo widocznych kroków nad czernią matrycy, strona A tylko 14, więc w A ciemne płaszczyzny łatwiej zlewają się w jedną plamę. Okienko odcina się w B od karty o 18 kroków, w A o 11. B traci tylko krok strona–karta (14 zamiast 16), a tę granicę niesie krawędź (63 i 65). To wyliczenie z krzywej DICOM, nie pomiar na monitorze. B leży też dalej od #080808, a od „katastrofy” (#181818–#333333) różni ją ciemniejsza karta i krawędź.

## Dlaczego dzisiejszy tryb jest dziwny

- Tor to czarna dziura (#0e0e0e, 0,117 ciemniejszy od karty), a pole na tej samej karcie jaśnieje o 0,068 (#3a3a3a). Dwie sąsiednie kontrolki idą w przeciwne strony; bez krawędzi nie robi tak żaden z 13 zmierzonych produktów.
- Płaszczyzny to średnie szarości bez krawędzi, a cichy tekst jest prawie tak jasny jak treść (1,40 : 1; w 12 z 13 produktów 1,7–3,1).

## B8: role (wersja A)

- strona `#0e0e0f` (L 0,16), `--background`; pasek górny ma ten sam kolor i linię pod spodem
- powierzchnia: karta, wyspa, pływający pasek `#151516` (0,20), `--surface`
- okienko i okno `#19191a` (0,21), `--surface-raised`
- obszar pracy `#1e1e1f` (0,24), `--surface-muted`; karta leży na nim ciemniejsza, jak u wzoru
- wypełnienie (pole, cichy baton, tor, Badge, Kbd): biel 4,3 % i krawędź w środku biel 6 %. Daje #181819 na stronie, #1f1f20 na karcie, #232324 w okienku, #282829 na obszarze pracy: zawsze jaśniej niż tło. Źródło: zakładki Preview i Code
- krawędź powierzchni i linia: biel 7 % (na karcie równo #252526, `--border`)
- treść `#ebebeb`, cichy `#b4b4b4`; trzeciego stopnia nie ma
- główny baton `#ebebeb`, napis `#0e0e0f`; pod kursorem krycie 91 % (#d8d8d8 na karcie), wciśnięty 84 % (#c9c9c9). Krok idzie w stronę tła, bo do bieli brakuje miejsca
- znak włączony `#e8e8e8`, ptaszek i gałka `#141414`; pusty checkbox: krawędź `#777777`
- Switch wyłączony i szyna postępu `#303030`, gałka `#f5f5f5`, wypełnienie postępu `#e8e8e8`; suwak to tor z kafelkiem
- status: kropka albo ikona w barwie, napis w kolorze treści, zwykłe wypełnienie. Sukces `#52d678`, ostrzeżenie `#ffbf4b`, informacja `#59a4ff`
- błąd i rzecz niszcząca: napis `#ff6e6e`, tło 12 % i krawędź 24 % tej barwy
- pole z fokusem: krawędź 1 px w kolorze treści 50 %, poświata 3 px 6 %
- pod oknem czerń 50 %

Dwa stopnie tekstu, status z kropką i poświata pola to decyzje prowadzącego; wzór ma trzy stopnie, barwne plakietki i sam kolor krawędzi.

## G4: głębia

- powierzchnia: tylko krawędź, bez cienia
- kafelek: biel 10 % na torze (na karcie #353536), `inset 0 1px 0 rgb(255 255 255 / .06), 0 1px 2px rgb(0 0 0 / .4)`
- okienko i rzecz w ręku: krawędź i `0 10px 28px -8px rgb(0 0 0 / .45)`
- okno: krawędź i `0 18px 44px -10px rgb(0 0 0 / .6), 0 0 0 1px rgb(255 255 255 / .04)`

## S1: kolumna „Ciemny”

- spoczynek: biel 4,3 %, krawędź 6 %
- pod kursorem: 8 %
- wciśnięty: 12 %
- wybrany w torze: kafelek z G4
- wybrany w liście: 10 %, przy każdym akcencie (na stronie równo #262627, bieżąca pozycja menu wzoru)
- pod kursorem obok wybranego: 4,3 %
- wyłączony: krycie 40 % jak w jasnym (u wzoru nie mierzyłem)
- błąd: tło 12 %, krawędź 24 %, napis `#ff6e6e`
- w ręku: cień okienka

To te same procenty co w jasnym (4, 8, 12, 10, 4), tylko tusz jest biały. Wzór ma 7 i 11 % w wierszu menu, krok 8 % w batonie i 12 % w pigułce nawigacji. Biorę 8 i 12, bo z 4,3 na 7 % jest tylko 0,024 jasności przy progu 0,028. Wybrany wiersz jest szary także przy żółtym akcencie, bo dziś wychodzi tam brąz (#3b3116).

## Wersja 1 (B)

Procenty, cienie, statusy i znak włączony jak w A. Zmieniają się tylko:

- strona `#141414` (L 0,19), powierzchnia `#191919` (0,21), okienko i okno `#1f1f1f` (0,24), obszar pracy `#242424` (0,26)
- treść `#f2f2f2`, cichy `#b4b4b4`
- główny baton `#f2f2f2`, napis `#141414`; pod kursorem #dedede, wciśnięty #cfcfcf
- Switch wyłączony i szyna postępu `#353535` (pod kursorem `#404040`)
- wychodzi z procentów: wypełnienie #1e1e1e na stronie, #232323 na karcie, #292929 w okienku, #2d2d2d na obszarze pracy; na karcie krawędź i linia #292929, hover #2b2b2b, wybrany #303030, wciśnięty #353535, kafelek #393939
- treść 13,9–16,5 : 1; cichy: strona 8,9 (Lc 61), karta 8,5 (60), okienko 7,9 (59), obszar pracy 7,5 (59), wybrany wiersz 6,4 (56), kafelek 5,6 (54)

Oryginał z 21.12 miał jeszcze: krawędź #2b2b2b, linię #222222, blady #8c8c8c, pole z krawędzią #484848, tor #242424 z ciemniejszym kafelkiem #191919, cień okna `0 22px 55px rgb(0 0 0 / .34)`, statusy #55d69f, #f2bd68, #f0738f, #7cc4f0. Nie wziąłem ich, żeby A i B różniły się samą jasnością.

## Progi (`color-spec.ts`, 68 par × 20 akcentów)

- **WCAG:** treść, cichy i napis błędu mają ponad 4,5 : 1 na każdym tle. Najniżej: napis błędu na płytce 5,47 (B 5,08), opis w wybranym wierszu 5,95 (B 5,49). Ze znanych 16 wyjątków zostaje 6, wszystkie o akcentach.
- **APCA, treść:** co najmniej Lc 85, próg 75.
- **APCA, cichy (A):** strona 61, karta 60, okienko 60, obszar pracy 59; na karcie wypełnienie 59, wybrany wiersz 57, kafelek 55. Próg B3 to 60, a 12 z 13 produktów ma na karcie Lc 41–64. Proponuję 55 w ciemnym.

Pod progiem w obu wersjach: karta na wyspie 0 (próg 0,02; dzieli je krawędź 1,20 : 1, więc strażnik powinien w ciemnym liczyć krawędź), wciśnięty baton w akcencie cyan 0,025 (0,028), Lc 56–58 zamiast 60 w komentarzu w kodzie, skrócie pod kursorem i opisach alertów. Tylko w A: okienko na karcie 0,017 (0,02).

## Trzej kandydaci

1. **uiarc.dev.** Najlepszy na naszym ekranie: pole, tor i cichy baton mają jedną szarość i jedną włosową krawędź, więc wyglądają jak rodzina. Autor przewidział wersję bez koloru, a zestaw zmiennych jest publiczny.
2. **shadcn/ui.** Mocniejszy podział, ale pole i kafelek stoją na obrysie 15 %, wbrew G5; strona #0a0a0a; opis w wybranym wierszu 4,0 : 1.
3. **Linear.** U siebie najelegantszy dzięki drobnemu pismu i poświatom. U nas zostaje strona #08090a, prawie odrzucone #080808, i blady #62666d z 3,0 : 1 na torze.

## Gdzie rola bierze inną wartość wzoru

- **Pole:** u wzoru #151516 z krawędzią #353536, na karcie sam obrys. Dostaje wypełnienie toru, bo właściciel chce pól bez obrysu, a B2 jednej szarości.
- **Kafelek:** w komponencie wzoru jest ciemniejszy od toru. Biorę jaśniejszy z zakładek samej strony, bo G5 chce wypukłego.
- **Pusty checkbox:** krawędź pola pod kursorem (4,1 : 1) zamiast #353536 (1,5 : 1, próg 3).
- **Główny baton:** bazowa reguła `.primary`; wariant bez koloru daje mu szare #bebebe.

## Do poprawienia w specyfikacji

- G1: w ciemnym wypełnienie i obszar pracy są jaśniejsze od strony, nie niższe. G2: krawędź 7 % to głębia, nie ramka. G3 każe dwie warstwy cienia, wzór ma jedną i krawędź.
- S1 zakazuje przezroczystości: `color-mix(in srgb, <tło>, white 8%)` daje te same kolory jako kryjące.

## Nasze tony dziś

- strona #181818 (0,21), scena #1e1e1e, wyspa #232323, karta #292929 (0,28), okienko #333333 (0,32)
- tor #0e0e0e (0,16), pole na karcie #3a3a3a (0,35), kafelek #3d3d3d (0,36), hover menu #4c4c4c, wybrany wiersz #3d3d3d na stronie i #474747 na karcie, obrys #787878, linia #2f2f2f
- treść #ececec: 15,0 na stronie, 12,3 na karcie, 10,7 w okienku; cichy #c9c9c9: 10,7, 8,8, 7,6

## Źródła

- https://uiarc.dev/r/arc-foundation.json, https://uiarc.dev/r/button.json, https://uiarc.dev/r/input.json, https://uiarc.dev/docs/theming i policzone style 30 podstron; wersja 1: https://uiarc.dev/components/button/frame?arc=v1 (17 elementów)
- https://linear.app/homepage, /workbench, /login, /pricing, /contact/sales
- https://ui.shadcn.com/view/new-york-v4/dashboard-01, https://ui.shadcn.com/docs/components

## Czego nie sprawdziłem

- Próba na bibliotece (8 stron, wartości A) to CSS wstrzyknięty do podglądu, nie budowa. Płytka ostrzeżenia wpadała w brąz, u wzoru też (#2c261d); kropka zamiast płytki to rozwiązuje.
- U wzoru: toast, tooltip, wyłączone kontrolki. Menu i pola samej aplikacji Linear są za logowaniem.
- Wymuszone kolory Windows, skala 125 i 150 %, szarości k1, k3 i k4 oraz prawdziwy monitor właściciela.

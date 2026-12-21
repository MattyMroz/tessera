---
kind: plan
status: draft
baseline: 5955ab6
created: 2026-12-21
---

# Plan: system liści (okna, zakładki, dokowanie)

Propozycja do decyzji właściciela. Kod powstaje po akceptacji i po przyjęciu elementów podstawowych, z których liście się składają: Tabs, Splitter, ScrollArea, Menu, Tooltip.

## Cel

Aplikacja dzieli okno na prostokąty. W każdym jest jeden panel albo kilka jako zakładki. Każdy panel można złapać i przenieść wszędzie: do innego prostokąta, na jego bok, na krawędź okna. Układ zapisuje się sam. Właściciel: „można wszystko przyciągać wszędzie. I tam są na przykład zakładki”.

Wzór działania to edytor MangaShift, który to już ma. Wzór dokowania to film „Release to dock” ([@ArthurMonnet](https://x.com/ArthurMonnet/status/2127842584005362088)): podczas ciągnięcia widać blady duch miejsca, w którym panel usiądzie.

## Słownik

- **Panel:** treść, na przykład Pages, Layers, Canvas.
- **Liść:** prostokąt z jednym panelem albo z kilkoma jako zakładki.
- **Podział:** kolumny albo wiersze z liści i dalszych podziałów.
- **Panel główny:** jeden na okno, na przykład płótno. Zawsze zostaje i dostaje wolne miejsce.

## Co bierzemy z MangaShift, a co poprawiamy

Kod: `MangaShift/desktop/src/features/editor/shell/`. Pełny opis z numerami linii: `tmp/ref/mangashift/leaves.md`.

Bierzemy: drzewo podziałów z proporcjami zamiast pikseli, funkcje modelu bez zmiany wejścia i z testami, spłaszczanie podziałów tej samej osi, naprawianie zapisanego układu przy odczycie, zmianę rozmiaru bez renderowania Reacta.

Poprawiamy to, co dziś działa źle:

1. **Podgląd kłamie.** Rysuje pas 30 %, a panel zajmuje 50 %. U nas podgląd to dokładnie prostokąt, w którym panel usiądzie.
2. **Krawędź okna zjada krawędź liścia.** Pas okna ma 64 px i pierwszeństwo, więc wąskiego liścia przy brzegu nie da się podzielić. U nas pas okna ma 24 px.
3. **Krawędź okna zabiera połowę całej szerokości.** U nas nowy panel przy krawędzi dostaje swoją zwykłą szerokość, a miejsce oddaje panel główny.
4. **Zamknięty panel nie oddaje miejsca płótnu.** U nas miejsce wraca do liścia, któremu je zabrano, a gdy go nie ma, do panelu głównego.
5. **Przy ciasnocie treść jest ucinana.** U nas liść, który nie ma minimum, zwija się do paska ikon i wraca, gdy miejsce się znajdzie.
6. **Płótno rysuje się od nowa po każdym podziale.** U nas treść panelu jest zamontowana raz, a liść tylko ją pokazuje, więc obraz i przewinięcie zostają.
7. **Nie da się nic zrobić z klawiatury.** U nas F6 przechodzi między liśćmi, a menu liścia ma „Move left, right, up, down” i „Close”.
8. **Podgląd animuje szerokość i wysokość.** U nas jedzie tym samym silnikiem slidingu co pigułki: najpierw przednia krawędź, za nią tylna, tylko na kompozytorze.

## Model

```ts
type Side = 'top' | 'right' | 'bottom' | 'left'
type LeafNode = { type: 'leaf'; id: string; panes: string[]; active: string; bar: 'labels' | 'icons' | 'hidden' }
type SplitNode = { type: 'split'; id: string; axis: 'columns' | 'rows'; children: LayoutNode[]; sizes: number[] }
type LayoutNode = LeafNode | SplitNode
type Layout = { version: 1; main: string; root: LayoutNode }

type DropTarget =
  | { kind: 'into'; leaf: string; index: number }
  | { kind: 'beside'; leaf: string; side: Side }
  | { kind: 'edge'; side: Side }
```

- `Layout` to zwykły JSON. Aplikacja trzyma go w swoim magazynie i podaje przez props, tak jak wartość pola.
- Jedna funkcja `drop(layout, pane, target)` liczy nowy układ, a `previewOf(layout, pane, target)` jego prostokąt. Obie korzystają z tego samego wyniku, więc podgląd nie może się różnić od skutku.
- Aplikacja opisuje panele: nazwa, ikona, najmniejszy rozmiar, czy można zamknąć.

## Strefy upuszczania

Kolejność sprawdzania pod kursorem:

1. Pasek zakładek: miejsce między zakładkami.
2. Krawędź okna: 24 px.
3. Bok liścia: jedna czwarta krótszego boku. Granice stref są proste, jak w VS Code, a nie po przekątnej, bo na małych liściach przekątna zostawia za mało miejsca.
4. Środek liścia: panel dołącza jako zakładka. Panel główny nie przyjmuje zakładek.

## Wygląd: trzy warianty do wyboru

Zasada właściciela z 16 października obowiązuje w każdym: wszystkie liście mają jeden kolor, inny odcień ma tylko panel główny, klikalne rzeczy różnią się lekko.

- **A. Wyspy:** liście z odstępem 6 px i zaokrągleniem, uchwyt widać dopiero pod kursorem. Najładniejszy i zgodny z rozmową o wyspach, ale zabiera miejsce na odstępy. Rekomendowany.
- **B. Sklejone:** liście stykają się, dzieli je linia 1 px, jak w VS Code. Najwięcej miejsca na treść, ale mniej „Tessery”.
- **C. Szuflady:** boki jak wyspy, płótno na całe okno pod nimi. Najwięcej obrazu, ale panele zasłaniają brzegi płótna.

## Kroki

1. Model z testami: przeniesienie, podział, zamknięcie, naprawa zapisu. Bez wyglądu.
2. Liście na ekranie: Splitter między nimi, Tabs w liściu, zwijanie do paska ikon, treść montowana raz.
3. Przenoszenie z podglądem, w trzech wariantach wyglądu na żywo. Właściciel wybiera.
4. Klawiatura, menu liścia, zapis i gotowe układy.
5. Edytor MangaShift na tych liściach.

Każdy krok kończy się czymś, co można obejrzeć pod jednym adresem.

## Czego nie robimy

- Panele wyjęte do osobnego okna systemu: dopiero gdy aplikacja będzie tego potrzebować.
- Pasek zakładek w kilku rzędach: w MangaShift pole na to istnieje i nikt go nie używa.

## Pytania do właściciela

1. Wariant A, B czy C.
2. Czy tooltip, menu i pasek narzędzi przy płótnie też mają być liśćmi. Rekomendacja: nie, pasek narzędzi to osobny element, który dokuje do boku płótna.

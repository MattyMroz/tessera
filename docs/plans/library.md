---
kind: plan
status: in-progress
baseline: 5955ab6
created: 2026-12-21
---

# Plan: Tessera jako biblioteka ze stroną

Polecenie właściciela z 2026-12-21: „zrobienie najlepszej repozytorium komponentów, które jesteśmy w stanie zrobić”. Ten plan zastępuje kolejność rund z E3 i E4 w [masterplan.md](masterplan.md): zamiast jednego elementu na raz powstają wszystkie podstawowe naraz, na stronie, a właściciel ocenia każdy osobno.

## Rezultat

Jedna strona, http://localhost:4450, na której jest każdy podstawowy element: podgląd na żywo, kilka wariantów z plusami i minusami, kod do skopiowania, tabela propsów i klawisze. Pod każdym podglądem właściciel zaznacza „Accepted” albo „Needs work”. Inne repozytoria biorą elementy z tej samej paczki, z której korzysta strona.

## Warunki końcowe

- Każdy z 47 elementów ma stronę z co najmniej dwoma wariantami i jedną rekomendacją, dokument w `packages/tessera/docs/`, sekcję na stronie skrajności i działa w jasnym i ciemnym trybie. Pilnuje tego `contracts.test.ts`.
- Każdy wybór jednej rzeczy z kilku przesuwa pigułkę tym samym mechanizmem (`src/sliding/`).
- Bramki lokalne i CI zielone, wydajność nie gorsza niż przed zmianą.
- Właściciel obejrzał każdy element. Element jest przyjęty tylko na jego słowo.

## Filary

Filar to jeden plik CSS w `packages/tessera/src/pillars/`. Tylko filary mają liczby i kolory; element bierze z nich wartości i niczego nie wymyśla. Dlatego zmiana jednego filaru zmienia wszystkie elementy naraz.

1. **Color:** nazwy ról (tekst, tło, akcent, status). Do wyboru: tryb jasny i ciemny, 20 akcentów, 4 czernie. Generowany z `scripts/palette.ts`.
2. **Type:** kroje, wielkości tekstu, interlinie.
3. **Space:** odstępy w kartach, oknach i grupach. Do wyboru: gęstość, 5 stopni.
4. **Size:** wysokości kontrolek 16, 20, 24, 28 i 36 px razem z tekstem, ikoną i kreską.
5. **Shape:** zaokrąglenia. Róg wewnętrzny to zewnętrzny minus odstęp. Do wyboru: 5 stopni i kształt łuku.
6. **Depth:** pięć poziomów od zagłębionego do okna, tłem i cieniem, bez obrysów. Do wyboru: szkło i poświata.
7. **State:** jedna drabinka spoczynek, hover, wciśnięcie dla wszystkich.
8. **Focus:** jeden pierścień, tylko przy klawiaturze.
9. **Motion:** wszystkie czasy i krzywe, wciśnięcie („squishy”) i sliding. Do wyboru: ruch włączony i wyłączony, cztery rodzaje slidingu.

Kolejność zależności: color, type, space i motion nie czytają nikogo, potem size, shape, depth, na końcu state i focus. Filar nie czyta tego, co stoi po nim.

## Sliding

Jeden mechanizm dla wszystkich: każda krawędź pigułki ma własną sprężynę. Przednia dojeżdża w 200 ms, tylna goni ją i dojeżdża w 420 ms, więc pigułka po drodze się rozciąga. Ruch przejęty w locie zachowuje miejsce i prędkość.

- `stretch`: jak wyżej, domyślny.
- `glide`: obie krawędzie razem.
- `bounce`: dojazd z odbiciem.
- `off`: bez jazdy.

Rodzaj ustawia się dla całej strony, dla fragmentu strony albo dla jednego elementu (prop `sliding`).

## Struktura folderów

```text
packages/tessera/src/
├── pillars/       jeden plik CSS na filar, jedyne miejsce liczb i kolorów
├── recipes/       wygląd rodzin elementów, składany z filarów
├── components/    jeden folder na element: button/button.tsx, button.css, prywatne pomocniki obok
├── sliding/       jeden mechanizm przesuwania: fizyka, cele, pigułka
├── behavior/      zachowanie bez wyglądu: wciśnięcie, klawiatura list, pole i jego etykieta
├── parts/         wspólne typy i części: sloty, tony, zakres liczb
├── theme/         wybory motywu, zapis, skrypt przed pierwszą klatką
├── styles/        dwa wejścia CSS: tessera.css i most do Tailwinda
└── eslint/        reguły dla aplikacji, które używają Tessery

apps/docs/
├── app/(site)/    strona biblioteki: docs, components, review
├── app/lab/       laboratorium dla testów: skrajności, wydajność, próby
├── content/       treść stron elementów: <nazwa>/doc.ts i demos.tsx
└── site/          części strony: nagłówek, kolumna boczna, „On this page”, ocena
```

Zasada: nazwa folderu mówi, co jest w środku, a element ma wszystko swoje w jednym miejscu. Import też jest krótki: `@mattymroz/tessera/button`.

## Elementy podstawowe

47 elementów w siedmiu grupach:

- **Akcje:** Button, Button group, Toggle, Toggle group, Toolbar.
- **Pola:** Field, Input, Textarea, Number field, Select, Combobox, Checkbox, Radio, Switch, Slider, Swatch.
- **Nawigacja:** Nav, Tabs, Breadcrumb, Pagination, Menu, Context menu, Menubar, Tree.
- **Okna:** Dialog, Alert dialog, Popover, Tooltip, Toast.
- **Treść:** Text, Heading, Badge, Kbd, Avatar, Card, Table, Code, Separator.
- **Informacja zwrotna:** Alert, Progress, Progress ring, Spinner, Skeleton, Empty state.
- **Układ:** Accordion, Scroll area, Splitter.

Skąd wybór: 24 elementy Tessera już miała, 22 dochodzą, bo MangaShift albo typowa strona ich używa, a Swatch (wybór koloru z krótkiego zestawu) wyszedł z przeglądu: właściciel pytał, gdzie zmienia się kolory. Najczęściej używany brak w MangaShift to przewijana lista (22 miejsca): składa się z Scroll area i Nav.

### Zaawansowane, później

Kolejność według użycia w MangaShift i linków właściciela: Color picker, wiersz ustawienia, Stepper, Command (paleta poleceń), Calendar, kod jednorazowy, Duration field, pasek miniatur, oś czasu, kreator reguł, karta przebiegu agenta. System liści ma osobny plan: [leaves.md](leaves.md).

## Kolory: co zdecydowane, co do wyboru

Zdecydowane:

- Podstawą jest czerń i biel. Akcent podmienia się jednym wyborem i cała strona idzie za nim.
- Napis i znak na kolorowym wypełnieniu jest biały; ciemny tylko na naprawdę jasnych akcentach (amber, yellow, lime). Liczy to generator z jednego progu, bez wyjątków wpisanych ręcznie.
- Żywe kolory akcentów i statusów są te same w obu trybach.

Do wyboru przez właściciela, na żywo na stronie Theming:

- odcień bieli w jasnym trybie i schody szarości w ciemnym;
- czy wybrana pigułka w ciemnym trybie ma być szara, jak teraz, czy biała z czarnym tekstem, jak w dawnej wersji.

## Kolejność prac

1. Rozpoznanie: 30 filmów, dwie strony, notatki właściciela, MangaShift. **Zrobione.**
2. Fundament: wersje bibliotek, nowe foldery, sliding, suwak. **Zrobione, do oceny.**
3. Strona i jej podstrony. **Zrobione, do oceny.**
4. Nowe elementy i strony wszystkich 47. **W toku.**
5. Testy, wydajność, dokumenty.
6. Ocena właściciela, element po elemencie, poprawki wracają do filaru albo przepisu.
7. Kolory po ocenie wariantów.
8. System liści po akceptacji jego planu.
9. Elementy zaawansowane.

Punkty 6 do 9 czekają na właściciela; każdy ma osobne słowo „tak”.

## Czego nie robimy

- Nie kopiujemy kodu z filmów ani z Arc UI: bierzemy pomysł, wymiary i czasy sprawdzamy u siebie.
- Nie robimy ruchu, który przelicza układ strony w każdej klatce, nawet gdy wygląda ciekawie.
- Nie wydajemy paczki do npm. Nazwa, licencja i publikacja to osobna decyzja właściciela.

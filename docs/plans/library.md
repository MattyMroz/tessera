---
kind: plan
status: in-progress
baseline: 5955ab6
created: 2026-12-21
---

# Plan: Tessera jako biblioteka ze stroną

Polecenie właściciela z 2026-12-21: „zrobienie najlepszej repozytorium komponentów, które jesteśmy w stanie zrobić”. Cel z 2026-12-22: „komplet wszystkich komponentów podstawowych do oceny właściciela […] + system liści, system kolorów, system zaokrągleń i inne systemy filarowe”. Ten plan zastępuje kolejność rund z E3 i E4 w [masterplan.md](masterplan.md): zamiast jednego elementu na raz powstają wszystkie podstawowe naraz, na stronie, a właściciel ocenia każdy osobno.

## Rezultat

Jedna strona, http://localhost:4450, na której jest każdy podstawowy element: podgląd na żywo, kilka wariantów z plusami i minusami, kod do skopiowania, tabela propsów i klawisze. Pod każdym podglądem właściciel zaznacza „Accepted” albo „Needs work”. Inne repozytoria biorą elementy z tej samej paczki, z której korzysta strona.

## Warunki końcowe

- Każdy z 87 elementów ma stronę z co najmniej dwoma wariantami i jedną rekomendacją, dokument w `packages/tessera/docs/`, sekcję na stronie skrajności i działa w jasnym i ciemnym trybie. Pilnuje tego `contracts.test.ts`.
- Każdy wybór jednej rzeczy z kilku przesuwa pigułkę tym samym mechanizmem (`src/sliding/`).
- System liści działa na pełnym oknie pod http://localhost:4450/leaves, w trzech wyglądach do wyboru.
- Każdy z dziesięciu filarów ma stronę z regułą, żywym pokazem, wersjami do wyboru i wszystkimi wartościami.
- Bramki lokalne i CI zielone, wydajność nie gorsza niż przed zmianą.
- Właściciel obejrzał każdy element. Element jest przyjęty tylko na jego słowo.

## Filary

Filar to jeden plik CSS w `packages/tessera/src/pillars/`. Tylko filary mają liczby i kolory; element bierze z nich wartości i niczego nie wymyśla. Dlatego zmiana jednego filaru zmienia wszystkie elementy naraz.

01. **Color:** nazwy ról (tekst, tło, akcent, status). Do wyboru: tryb jasny i ciemny, 20 akcentów i własny kolor aplikacji, 4 czernie. Generowany z `scripts/palette.ts`, pary kolorów pilnowane testem kontrastu.
02. **Type:** kroje, wielkości tekstu, interlinie.
03. **Space:** odstępy w kartach, oknach i grupach. Do wyboru: gęstość, 5 stopni.
04. **Size:** wysokości kontrolek 16, 20, 24, 28 i 36 px razem z tekstem, ikoną i kreską.
05. **Shape:** zaokrąglenia. Róg wewnętrzny to zewnętrzny minus odstęp. Do wyboru: 5 stopni i kształt łuku.
06. **Depth:** pięć poziomów od zagłębionego do okna, tłem i cieniem, bez obrysów. Do wyboru: szkło i poświata.
07. **State:** jedna drabinka spoczynek, hover, wciśnięcie dla wszystkich.
08. **Focus:** jeden pierścień, tylko przy klawiaturze.
09. **Motion:** wszystkie czasy i krzywe, wciśnięcie („squishy”) i sliding. Do wyboru: ruch włączony i wyłączony, cztery rodzaje slidingu.
10. **Layout:** jak pudełka dzielą się miejscem: kafelki Bento, proporcje obrazu, odstęp między panelami i wyspami. Do wyboru: odstęp między wyspami. Liczby, których CSS nie przyjmie jako zmiennych (próg 400 px w warunku `@container`) i liczby zachowania (najmniejszy panel, magnesy), zostają w kodzie, a strona filaru czyta je z niego.

Kolejność zależności: color, type, space i motion nie czytają nikogo, potem size i layout, shape, depth, na końcu state i focus. Filar nie czyta tego, co stoi po nim.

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

87 elementów w siedmiu grupach. Pogrubione doszły 2026-12-22. Właściciel: „to nie powinno być ich 90, z 80?”.

- **Akcje:** Button, Button group, Toggle, Toggle group, Toolbar, **Link**, **Action button**, **Cycle button**, **Chip group**, **Selection bar**.
- **Pola:** Field, Input, Textarea, Number field, Select, Combobox, Checkbox, Radio, Switch, Slider, Swatch, **Choice card**, **One-time code**, **Tag field**, **Dropzone**, **Calendar**, **Date field**, **Color picker**, **Rating**, **Search field**, **Password field**, **Inline edit**, **Shortcut field**, **Link field**, **Duration field**, **Listbox**.
- **Nawigacja:** Nav, Tabs, Breadcrumb, Pagination, Menu, Context menu, Menubar, Tree, **Command**, **Stepper**, **Navigation menu**, **Sidebar**.
- **Okna:** Dialog, Alert dialog, Popover, Tooltip, Toast, **Sheet**, **Preview card**.
- **Treść:** Text, Heading, Badge, Kbd, Avatar, Card, Table, Code, Separator, **Item**, **Carousel**, **Picture**, **Image compare**, **Description list**, **Expandable text**, **Stat**, **Counter**, **Sortable list**.
- **Informacja zwrotna:** Alert, Progress, Progress ring, Spinner, Skeleton, Empty state, **Meter**, **Status dot**, **Banner**.
- **Układ:** Accordion, Scroll area, Splitter, **Leaves**, **Bento**.

Skąd wybór: 24 elementy Tessera już miała, 22 doszły, bo MangaShift albo typowa strona ich używa, a Swatch wyszedł z przeglądu właściciela. Kolejne 19 to różnica między naszą listą a częściami Base UI, listą shadcn i podstawowymi grupami uiarc.dev, uzupełniona wzorami z 30 linków właściciela. Karty wzorów: `tmp/ref/patterns/` i `tmp/ref/x/`.

Co świadomie nie jest osobnym elementem, bo robi to istniejący: pole wyboru wielu z listy (Tag field), przycisk dzielony (Button group), segmenty (Toggle group), zwijana część (Accordion), szufladka z dołu (Sheet), oś zdarzeń (Stepper w pionie), natywny select (Select), wiersz ustawienia (Item).

### Zaawansowane, później

Kolejność według użycia w MangaShift i linków właściciela: pasek miniatur, oś czasu montażu, kreator reguł, karta przebiegu agenta, tabela z sortowaniem, wykresy. System liści ma osobny plan: [leaves.md](leaves.md).

## Kolory: co zdecydowane, co do wyboru

Zdecydowane:

- Podstawą jest czerń i biel. Akcent podmienia się jednym wyborem i cała strona idzie za nim.
- Napis i znak na kolorowym wypełnieniu jest biały; ciemny tylko na naprawdę jasnych akcentach (amber, yellow, lime). Liczy to generator z jednego progu, bez wyjątków wpisanych ręcznie.
- Żywe kolory akcentów i statusów są te same w obu trybach.

Do wyboru przez właściciela, na żywo na stronie Theming:

- odcień bieli w jasnym trybie i schody szarości w ciemnym;
- czy wybrana pigułka w ciemnym trybie ma być szara, jak teraz, czy biała z czarnym tekstem, jak w dawnej wersji.

## Kolejność prac

01. Rozpoznanie: 30 filmów, dwie strony, notatki właściciela, MangaShift. **Zrobione.**
02. Fundament: wersje bibliotek, nowe foldery, sliding, suwak. **Zrobione, do oceny.**
03. Strona i jej podstrony. **Zrobione, do oceny.**
04. Pierwsze 47 elementów i ich strony. **Zrobione, do oceny**, kończą się Tabs, Number field, Toast, Combobox, Tree i Splitter.
05. 18 brakujących elementów podstawowych. **W toku.**
06. System liści. **W toku.**
07. Systemy filarowe: strony, akcent własny, testy kolorów, wersje do wyboru. **W toku.**
08. Testy przeglądarkowe, wydajność, dokumenty.
09. Ocena właściciela, element po elemencie, poprawki wracają do filaru albo przepisu.
10. Elementy zaawansowane.

Punkty 9 i 10 czekają na właściciela; każdy ma osobne słowo „tak”.

## Czego nie robimy

- Nie kopiujemy kodu z filmów ani z Arc UI: bierzemy pomysł, wymiary i czasy sprawdzamy u siebie.
- Nie robimy ruchu, który przelicza układ strony w każdej klatce, nawet gdy wygląda ciekawie.
- Nie wydajemy paczki do npm. Nazwa, licencja i publikacja to osobna decyzja właściciela.

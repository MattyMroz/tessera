# Biblioteka ze stroną: decyzje z grudnia 2026

Dziennik przebudowy Tessery w bibliotekę elementów ze stroną dokumentacji. „Właściciel” oznacza jego słowa z 2026-12-21 i 2026-12-22 (polecenia i dwa przeglądy na żywo, zapis w `docs/reviews/library-owner-2026-12-21.md` i `docs/reviews/library-owner-2026-12-22.md`), „prowadzący” decyzję techniczną, którą właściciel może cofnąć jednym słowem. Status wszystkich elementów: gotowe do oceny.

## Sliding

- **Przednia krawędź jedzie pierwsza, tylna ją goni.** Właściciel: „na początku leci ten pierwsza krawędź, a potem za nią leci kolejna krawędź”. Każda krawędź pigułki ma sprężynę: 200 i 420 ms, hover 120 i 260 ms. W żadnym z 30 postów właściciela tylna krawędź nie goni przedniej, wartości wybrał prowadzący.
- **W pionie pigułka jedzie sztywno i wolniej.** Właściciel: „góra-dół powinien być normalny taki, wiesz, żeby się nie rozszerzył”, a po obejrzeniu Menu i Tree: „ten sliding strasznie szybko chodzi […] czy on trochę nie powinien być taki, wiesz, slidingowy”. Pion ma własny czas: 320 ms wybór, 280 ms hover (było 200 i 120). Poziom bez zmian, bo Toggle group „tak powinno to wyglądać”. Odrzucone: wolniej wszędzie.
- **Cztery rodzaje:** `stretch`, `glide`, `bounce`, `off`, dla całej strony, fragmentu albo elementu (`data-sliding`, prop `sliding`). Właściciel: „ma różne włączniki, wyłączniki”.
- **Pigułka to okienko z dłuższym wypełnieniem.** Okienko trzyma jedną krawędź, wypełnienie drugą, oba tylko się przesuwają. Odrzucone: trzy kawałki obok siebie (przy skali ekranu 1,25 i 1,5 zaokrąglały się osobno i wyglądały jak dwa kółka, uwaga właściciela o Switchu), `clip-path` (maluje w każdej klatce), skala środka (zostawia szew).
- **Hover jest słabszy tam, gdzie obok stoi pigułka wyboru.** Dwa równe wypełnienia zlewały się w kształt z dwoma garbami (uwaga o Nav). Hover ma 4 % w jasnym i 2,5 % w ciemnym trybie, wiersze stoją 2 px od siebie.

## Elementy po uwagach właściciela

- **Tooltip:** domyślnie mała kapsuła bez strzałki, odtworzona klatka po klatce z filmu, który właściciel oznaczył 8 listopada jako cel („tak powinien slajd wyglądać, to jest to, do czego dążymy”). Powód: „nigdy mnie nie przekonał ten tooltip”; dawny dymek był tak wysoki jak przycisk, miał strzałkę i ściskał litery w ruchu. Dawny zostaje jako `variant="bubble"` do porównania, bo strzałkę i ściskanie tekstu (T6) właściciel wybrał wtedy sam.
- **Tabs:** zakładki-teczki połączone z arkuszem, jak w Visual Studio Code. Geometria według filmu Haza, którego właściciel kazał użyć („matematycznie poprawne zakładki”): jeden promień dla rogów, wklęsłych stopek i arkusza; pierwsza zakładka stoi równo z krawędzią arkusza, więc nie ma „rozwidlenia”. Do wyboru z linią i bez. `track` i `line` zostają jako warianty.
- **Toolbar:** wybrane narzędzie stoi na cichej szarej płytce. Właściciel: nie „takie super mocne kolory, tylko jakieś zblazowane”. Czarna płytka zostaje jako `plate="solid"`.
- **Button group:** domyślnie kafelki z fugą 2 px. Właściciel: „trudno mi powiedzieć, co tu nie gra”; tor wyglądał jak przełącznik bez wyboru, a sklejone przyciski jak jeden klawisz. Kreski odpadły, bo W9 ich zabrania.
- **Swatch:** pod palcem maleje wyraźnie i wraca z odbiciem. Właściciel o Theming: „powinno być bardziej squishy, że jak klikam, to coś się dzieje”.
- **Panel wyglądu** trzyma własny rozmiar i gęstość, bo suwak uciekał spod kursora razem ze stroną („to skacze”).
- **Suwak:** wartość nad torem wpisuje się i przeciąga w bok, znak jednostki stoi w miejscu. Wariant z wartością w pigułce przyjęty przez właściciela 9 listopada zostaje jako `inside`.
- **Pola:** fokus to cienka linia i miękka poświata zamiast czarnej obwódki.
- **Textarea:** uchwyt w rogu z dymkiem i licznik; pisać można po przekroczeniu limitu, bo wklejony tekst nie może zniknąć po cichu.
- **Kbd:** skrót to jeden klawisz z cichym plusem w środku; osobne klawisze to warianty.
- **Radio i Checkbox:** kropka dzieli ramkę z kółkiem i w spoczynku nie ma transformacji (Chromium gubił ułamek piksela), ptaszek jest grubszy.
- **Okna i karty:** więcej miejsca między częściami (okno 20 px, karta 12 px przy najmniejszej gęstości).
- **Swatch:** nowy element, bo właściciel pytał, gdzie zmienia się kolory.
- **Lista elementów:** 66, czyli części Base UI, lista shadcn i podstawowe grupy uiarc.dev razem ze wzorami z linków właściciela; dalsze dochodzą, bo spodziewał się „80, 90”.

## Kolory

- **Statusy spokojniejsze,** osobny zestaw dla jasnego i ciemnego trybu. Właściciel: czerwony „wypala oczy”, Badge „radioaktywne”.
- **Napis na kolorowym wypełnieniu biały,** ciemny tylko na amber, yellow i lime (próg kontrastu 2,2 w `scripts/palette.ts`). Wcześniejszy wybór właściciela: „białe lepiej wygląda”. Koszt: na zielonym kontrast wynosi 2,2:1, na pomarańczowym 2,9:1.
- **Kod:** cztery kolory o jednej jasności i jednym nasyceniu, różni je tylko odcień, więc żadne słowo nie krzyczy.
- **Zabarwiony alert w karcie i oknie** zabarwia tło, na którym stoi, zamiast mieć własne.

## Kształt

- **Matematyka kół należy do filaru.** Właściciel: „te zaokrąglenia powinny wejść do silnika zaokrągleń […] zrobione matematycznie, kółka”. Filar `shape` liczy teczkę zakładki (`--ts-shape-folder`, `--ts-shape-foot-…`) i róg wycięty dookoła znaku (`data-cut`, promień = pół znaku i odstęp), oba według filmów Haza.
- **Łączenie to jedna reguła filaru.** Właściciel: „automatyczne zaokrąglenia, automatyczne łączenia, na przykład button group”. Kontener z `data-join` mówi dzieciom, które rogi są wolne, a które stykają się z sąsiadem; róg styku to siódma część wysokości. Odrzucone: osobne reguły w każdym elemencie, bo tak było i każdy łączył się po swojemu.
- **Płynna reguła rogów zagnieżdżonych** (`data-nesting="smooth"`) stoi obok obecnej do wyboru właściciela: odejmowanie odstępu do połowy promienia, podłoga na połowie, potem płynnie do własnego rogu. Obecna przeskakuje przy odstępie 16 px. Wzór: Haz, https://x.com/diegohaz/status/2127073853612462480.
- **Powierzchnia luźno włożona w inną ma własny róg,** nie większy niż róg rodzica. Róg „zewnętrzny minus odstęp” obowiązuje tylko w ciasnych opakowaniach (odstęp poniżej 16 px). Wcześniej alert w karcie w oknie miał prawie kwadratowe rogi.

## Tekst

- **`hero`:** pierwszy napis strony internetowej, 34 do 56 px zależnie od okna. Właściciel, 15 października: największy nagłówek „raz na stronę”.
- **`lead`:** zdanie pod tytułem strony, 15 px.

## Budowa

- **Foldery:** jeden folder na element, wygląd w `recipes/`, liczby w `pillars/`. Właściciel: „Nie patrz na to, jaka struktura obecnie jest”.
- **ScrollArea własna, nie z Base UI:** Base UI ustawia uchwyt skryptem przy każdym przewinięciu i skacze po kliknięciu w tor. Pasek pojawia się od razu, gaśnie w 800 ms, jak w MangaShift.
- **Strażnik stylów:** `svg` prosto w slocie przepisu jest dozwolony ogólną regułą zamiast listy ośmiu wyjątków; zmienna lokalna z liczbą jest sprawdzana w swoim przepisie, bo przy 46 przepisach nazwy się powtarzają.
- **Budżety rozmiaru** podniesione do zmierzonych: Slider 7680 B, NumberField i Splitter 5632 B, Toolbar 4352 B, Tooltip 4096 B, Tree 3328 B. Reszta elementów mieści się w 3072 B.
- **Każdy element musi stać obok innych** poza własną stroną (`contracts.test.ts`), bo błędy kształtu i koloru wychodzą dopiero w złożeniu.

## Czeka na właściciela

- Tooltip (A–D), Toolbar (A–D), Button group (A–D), teczka z linią albo bez, na stronach tych elementów.
- Logo: trzy nowe (E–G) na `/docs/logo`, bo cztery pierwsze były „takie sobie”. Polecane i założone na stronie E: trzy kafelki, a fuga między nimi rysuje T.
- Breadcrumb: zwykłe linki czy przyciski; Toggle: jak mocno ma być widać włączenie.
- Ciemny tryb: jak jasny. Właściciel 2026-12-22: „taki za ciemny, ale to jeszcze dopracujemy”, więc polecana wcześniej głębsza czerń odpada, a dochodzą wersje jaśniejsze.

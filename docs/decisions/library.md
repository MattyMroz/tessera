# Biblioteka ze stroną: decyzje z grudnia 2026

Dziennik przebudowy Tessery w bibliotekę 47 elementów ze stroną dokumentacji. „Właściciel” oznacza jego słowa z 2026-12-21 (polecenie i przegląd na żywo, zapis w `docs/reviews/library-owner-2026-12-21.md`), „prowadzący” decyzję techniczną, którą właściciel może cofnąć jednym słowem. Status wszystkich elementów: gotowe do oceny.

## Sliding

- **Przednia krawędź jedzie pierwsza, tylna ją goni.** Właściciel: „na początku leci ten pierwsza krawędź, a potem za nią leci kolejna krawędź”. Każda krawędź pigułki ma sprężynę: 200 i 420 ms, hover 120 i 260 ms. W żadnym z 30 postów właściciela tylna krawędź nie goni przedniej, wartości wybrał prowadzący.
- **W pionie pigułka jedzie sztywno.** Właściciel: „góra-dół powinien być normalny taki, wiesz, żeby się nie rozszerzył”.
- **Cztery rodzaje:** `stretch`, `glide`, `bounce`, `off`, dla całej strony, fragmentu albo elementu (`data-sliding`, prop `sliding`). Właściciel: „ma różne włączniki, wyłączniki”.
- **Pigułka to okienko z dłuższym wypełnieniem.** Okienko trzyma jedną krawędź, wypełnienie drugą, oba tylko się przesuwają. Odrzucone: trzy kawałki obok siebie (przy skali ekranu 1,25 i 1,5 zaokrąglały się osobno i wyglądały jak dwa kółka, uwaga właściciela o Switchu), `clip-path` (maluje w każdej klatce), skala środka (zostawia szew).
- **Hover jest słabszy tam, gdzie obok stoi pigułka wyboru.** Dwa równe wypełnienia zlewały się w kształt z dwoma garbami (uwaga o Nav). Hover ma 4 %, wiersze stoją 2 px od siebie.

## Elementy po uwagach właściciela

- **Tooltip:** w pasku rozciąga się jak pigułka, strzałka jedzie z przodem. Wejście do wyboru z czterech: rośnie od strzałki (ustawione), wysuwa się, pojawia się, stoi od razu.
- **Tabs:** zakładki-teczki połączone z arkuszem, jak w Visual Studio Code. `track` i `line` zostają jako warianty.
- **Suwak:** wartość nad torem wpisuje się i przeciąga w bok, znak jednostki stoi w miejscu. Wariant z wartością w pigułce przyjęty przez właściciela 9 listopada zostaje jako `inside`.
- **Pola:** fokus to cienka linia i miękka poświata zamiast czarnej obwódki.
- **Textarea:** uchwyt w rogu z dymkiem i licznik; pisać można po przekroczeniu limitu, bo wklejony tekst nie może zniknąć po cichu.
- **Kbd:** skrót to jeden klawisz z cichym plusem w środku; osobne klawisze to warianty.
- **Radio i Checkbox:** kropka dzieli ramkę z kółkiem i w spoczynku nie ma transformacji (Chromium gubił ułamek piksela), ptaszek jest grubszy.
- **Okna i karty:** więcej miejsca między częściami (okno 20 px, karta 12 px przy najmniejszej gęstości).
- **Swatch:** nowy, 47. element, bo właściciel pytał, gdzie zmienia się kolory.

## Kolory

- **Statusy spokojniejsze,** osobny zestaw dla jasnego i ciemnego trybu. Właściciel: czerwony „wypala oczy”, Badge „radioaktywne”.
- **Napis na kolorowym wypełnieniu biały,** ciemny tylko na amber, yellow i lime (próg kontrastu 2,2 w `scripts/palette.ts`). Wcześniejszy wybór właściciela: „białe lepiej wygląda”. Koszt: na zielonym kontrast wynosi 2,2:1, na pomarańczowym 2,9:1.
- **Kod:** cztery kolory o jednej jasności i jednym nasyceniu, różni je tylko odcień, więc żadne słowo nie krzyczy.
- **Zabarwiony alert w karcie i oknie** zabarwia tło, na którym stoi, zamiast mieć własne.

## Kształt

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

- Wejście tooltipa (A–D na `/components/tooltip`) i logo (A–D na `/docs/logo`).
- Breadcrumb: zwykłe linki czy przyciski; Toggle: jak mocno ma być widać włączenie.
- Ciemny tryb: odcień czerni i to, czy wybrana pigułka ma być szara, czy biała.

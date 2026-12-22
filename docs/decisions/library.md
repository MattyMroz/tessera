# Biblioteka ze stroną: decyzje z grudnia 2026

Dziennik przebudowy Tessery w bibliotekę elementów ze stroną dokumentacji. „Właściciel” oznacza jego słowa z 2026-12-21 i 2026-12-22 (polecenia i dwa przeglądy na żywo, zapis w `docs/reviews/library-owner-2026-12-21.md` i `docs/reviews/library-owner-2026-12-22.md`), „prowadzący” decyzję techniczną, którą właściciel może cofnąć jednym słowem. Status wszystkich elementów: gotowe do oceny.

## Sliding

- **Przednia krawędź jedzie pierwsza, tylna ją goni.** Właściciel: „na początku leci ten pierwsza krawędź, a potem za nią leci kolejna krawędź”. Każda krawędź pigułki ma sprężynę: 200 i 420 ms, hover 120 i 260 ms. W żadnym z 30 postów właściciela tylna krawędź nie goni przedniej, wartości wybrał prowadzący.
- **W pionie pigułka jedzie sztywno i wolniej.** Właściciel: „góra-dół powinien być normalny taki, wiesz, żeby się nie rozszerzył”, a po obejrzeniu Menu i Tree: „ten sliding strasznie szybko chodzi […] czy on trochę nie powinien być taki, wiesz, slidingowy”. Pion ma własny czas: 320 ms wybór, 280 ms hover (było 200 i 120). Poziom bez zmian, bo Toggle group „tak powinno to wyglądać”. Odrzucone: wolniej wszędzie.
- **Cztery rodzaje:** `stretch`, `glide`, `bounce`, `off`, dla całej strony, fragmentu albo elementu (`data-sliding`, prop `sliding`). Właściciel: „ma różne włączniki, wyłączniki”.
- **Pigułka to okienko z dłuższym wypełnieniem.** Okienko trzyma jedną krawędź, wypełnienie drugą, oba tylko się przesuwają. Odrzucone: trzy kawałki obok siebie (przy skali ekranu 1,25 i 1,5 zaokrąglały się osobno i wyglądały jak dwa kółka, uwaga właściciela o Switchu), `clip-path` (maluje w każdej klatce), skala środka (zostawia szew).
- **Hover jest słabszy tam, gdzie obok stoi pigułka wyboru.** Dwa równe wypełnienia zlewały się w kształt z dwoma garbami (uwaga o Nav). Hover ma 4 % w obu trybach, w torze i obok wybranego wiersza. W ciemnym było 2,5 % i na czarnej stronie nie było go widać (kontrast 1,04:1, w jasnym 1,09:1); na nowej drabince 4 % daje 1,10:1. Wiersze stoją 2 px od siebie.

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
- **Kolumna boczna:** zwija się do ikon w jednej klatce, a żadna ikona nie zmienia miejsca, bo szyna ma szerokość jednej ikony z odstępem wiersza. Nazwy przechodzą do jednego dymka, który jedzie za kursorem. Wiersze to `Nav`, środek to `ScrollArea`, dymek to ten sam `TipBubble` co w `Tooltip`, więc nic nie powstało drugi raz. Odrzucone: animowana szerokość (shadcn robi to przez 200 ms), bo w każdej klatce przelicza układ całej strony.
- **Skrót klawiszowy aplikacji** to jedno zachowanie, `useShortcut` ze `shortcut-field`; używają go paleta poleceń i kolumna boczna. Rozpoznaje też cyfry pod Shiftem i inne układy klawiatury, więc drugi, prostszy mechanizm palety wypadł.
- **Na dotyku tekst pola ma co najmniej 16 px,** bo iPhone powiększa całą stronę po wejściu w pole z mniejszym tekstem. Pod myszą nic się nie zmienia.
- **Menu może otwierać się w bok** (`MenuContent side`), bo w szynie z ikonami zasłaniało ikony pod sobą.
- **Lista elementów:** 66, czyli części Base UI, lista shadcn i podstawowe grupy uiarc.dev razem ze wzorami z linków właściciela; dalsze dochodzą, bo spodziewał się „80, 90”.

## Liście (układ całej aplikacji)

Zbudowane 2026-12-22 według [planu](../plans/leaves.md). Warunek właściciela: „żeby aplikacja mogła na tych liściach bazować i ja mógłbym zmieniać układ całej aplikacji”.

- **Cała aplikacja stoi w jednym `Leaves`, środek też.** Panel główny rusza się jak każdy inny, tylko nie da się go zamknąć. Plan trzymał go w miejscu; odrzucone, bo wtedy właściciel nie zmieniałby układu całej aplikacji. Płótno bez paska ma u góry kreskę do ciągnięcia i menu.
- **Na środku liścia są dwa miejsca:** lewa połowa dodaje panel jako zakładkę, prawa zamienia oba panele miejscami. Przełącznik nad ręką mówi, co się stanie.
- **Układ pamięta więcej niż plan:** kto oddał miejsce (`from`), skąd wraca zamknięty panel (`closed`) i czy wymienia wszystkie panele (`complete`). Bez `complete` gotowy układ z mniejszą liczbą paneli po odświeżeniu otwierał resztę.
- **Panel przy boku środka dostaje swój zwykły rozmiar, nie połowę,** bo środek jest obszarem pracy.
- **Niezapisana zmiana to kropka na ikonie,** nie znak z `Tabs`, bo widać ją także w zwiniętym liściu.
- **Opór za granicą widać na kresce uchwytu, nie na wyspie,** bo wyspa jest przodkiem kotwicy menu, a kotwicy nie wolno przesuwać.
- **Trzy wyglądy do wyboru właściciela:** wyspy (polecane), sklejone, szuflady.

## Kolory

- **Ciemny tryb jaśniejszy, drabinka jak w edytorze kodu.** Właściciel 2026-12-22, dwa razy: „jest taki za ciemny”. Tor #0e0e0e, strona #181818, obszar pracy #1e1e1e, wyspa #232323, karta #292929, okno #333333: każdy stopień jest o 6 do 15 % jaśniejszy dla oka, więc nic nie świeci i nic nie znika. Wyspa i obszar pracy miały przez chwilę ten sam kolor, więc karta `base` na scenie ginęła; test porównuje teraz wyspę także z obszarem pracy. Okno stoi o 0,04 jasności nad kartą, tak jak wymaga decyzja o krawędzi nakładek (`e3-size-scale.md`, punkt 7). Było: strona #080808, wyspa #131313, karta #282828, okno #333333 i tor #121212, którego nie było widać na wyspie. Odrzucone: głębsza czerń (uwaga właściciela), węgiel #121212 (za mała zmiana), grafit #1c1c1c (bliżej szarości niż czerni). Dawne wartości stoją na `/docs/pillars/color` jako „As it was”.
- **Jasny tryb „mleko”.** Strona #fafafb, obszar pracy #f6f6f8, karty i wyspy czysto białe, więc karta wychodzi do przodu bez samego cienia. Było #fdfdfe i #f9f9fb, prawie ta sama biel co karta. Właściciel: „poprawny biały, który nie daje po oczach, ale nie jest zżółkły”.
- **Wybrane ma w ciemnym trybie jeden ton.** Pigułka w torze ma kolor wybranego wiersza na stronie (#3d3d3d, `--ts-state-selected-pill`). Wcześniej miała dokładnie kolor karty i trzymał ją tylko cień. Biała pigułka czeka w wyborze na stronie koloru, bo jest mocna jak główny przycisk.
- **Opis jest o ćwierć cichszy od tekstu, w obu trybach tak samo.** W ciemnym #c9c9c9 zamiast #b9b9b9 (według APCA było Lc 64 na stronie, jest 73), a komentarze w kodzie #b7b7b7 zamiast #a2a2a2 (na torze było 52, jest 63). W jasnym #60606a zamiast #64646d. Odrzucone: pełne Lc 75 dla opisów na każdej płaszczyźnie, bo w ciemnym opis zrównałby się z tekstem. Licznik w wybranym wierszu ma kolor napisu, bo szary miał na nim 3,98:1.
- **Kolory pilnuje specyfikacja par** (`src/theme/color-spec.ts`, 68 par, 160 motywów, `test/guards/colors.test.ts`). Bardzo słabe wypełnienia mierzy kontrast, nie OKLab, bo przy czerni OKLab zawyża kroki i przepuścił hover, którego nikt nie widział. Napisy mierzą dwa wzory: WCAG (4,5:1), bo pytają o niego audyty i prawo, i APCA (Lc 75 dla tekstu do czytania, Lc 60 dla reszty), bo w ciemnym trybie WCAG przepuszcza szary, który czyta się źle. Oba mają własną listę wyjątków z powodem.
- **Własny akcent wybiera ColorPicker** na końcu rzędu próbek, taki sam w panelu, na Theming i na stronie koloru. W czasie przeciągania zmienia się tylko jedna zmienna CSS, najwyżej 20 razy na sekundę, a wybór zapisuje się raz, na końcu: ruch kosztuje jedną trzecią tego, co dawniej (20,8 zamiast 60,9 ms przeliczania stylu). Odrzucone: systemowe okienko przeglądarki, bo wygląda inaczej w każdym systemie.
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

- **Zasady z https://interfaces.dev sprawdzone wobec dziewięciu filarów** (2026-12-22, wskazał właściciel: „dam ci jeszcze do tych 9 enginów takie zasady”). Prawie wszystkie filary już pilnują: róg wewnętrzny z zewnętrznego i odstępu, mniejszy odstęp po stronie ikony, cień zamiast obrysu, wciśnięcie 0,97, hover w jednej klatce, menu bez ruchu przy otwieraniu, brak przejść przy zmianie motywu, cyfry równej szerokości, nazwy kolorów od roli, osobna paleta ciemna. Weszło to, czego brakowało:

  - cienka krawędź tuszu na `Picture`, bo biały obraz zlewał się z białą kartą;
  - reguła wtyczki ESLint `no-rebuilt-elements`: natywny `<button>`, `<input>`, `<img>` i dziewięć innych znaczników wskazuje element Tessery. Właściciel: „Nie rób podwójnych tych elementów”. Wyjątki: ukryte pole i obraz podany jako `media`;
  - reguła `no-touching-controls`: rząd z dwoma przyciskami bez odstępu jest błędem. Właściciel: „robisz silnik odstępów, a tutaj batony się nachodzą na siebie”. Na stronie znalazła trzy takie miejsca.
  - Odrzucone: wchodzenie elementów małymi grupami i rozmycie przy znikaniu, bo filar `motion` nie animuje filtrów, a strona ma stać od razu.

## Czeka na właściciela

- Tooltip (A–D), Toolbar (A–D), Button group (A–D), teczka z linią albo bez, na stronach tych elementów.
- Logo, runda 3: cztery znaki (H–K) na `/docs/logo`. Właściciel o E i G: „Coś w tych jest […] Oba mi się tych w sumie nie podobają. Coś takiego z pomyślunkiem […] Chodzi o to, żeby ona reprezentowała, czym jest tessera”. Polecane H: kafelek robi miejsce drugiemu, a szczelina i duży róg mają wspólny środek, czyli ta sama reguła, którą filar `shape` zagnieżdża rogi. Do wyboru znak w nagłówku zostaje bez zmian. Odrzucone w tej rundzie: pomysły zbyt podobne do LangGraph i Flow Launcher (porównanie z 4924 znakami).
- Kolumna boczna: wyspa, przy krawędzi z linią albo szara, na stronie elementu.
- Liście: wyspy, sklejone albo szuflady, na `/leaves`.
- Breadcrumb: zwykłe linki czy przyciski; Toggle: jak mocno ma być widać włączenie.
- Kolory, na `/docs/pillars/color`: jak biały jasny tryb, jak czarny ciemny, wybrana pigułka w ciemnym (szara albo biała) i gdzie wolno użyć akcentu. Polecane wersje bieli, czerni i pigułki są już w bibliotece, dawne stoją obok jako „As it was”.

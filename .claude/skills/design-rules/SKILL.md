---
name: design-rules
description: 'Zasady dobrego ekranu złożonego z gotowych elementów Tessery: co widać najpierw, co należy do czego, czy da się to przeczytać, co jest klikalne, co się dzieje po kliknięciu i czy ruch pomaga. Używaj zawsze, gdy projektujesz, układasz albo oceniasz ekran, stronę, widok, panel, okno lub formularz (np. „zaprojektuj ekran ustawień”, „złóż z tego stronę”, „czy to dobrze wygląda”, „co jest nie tak z tym widokiem”, „oceń ten zrzut”), także przy krótkiej prośbie i przed oddaniem własnego ekranu. Nie używaj do budowy ani zmiany jednego elementu biblioteki (przycisk, przełącznik, nowy wariant), bo to robi skill `tessera-element`, ani do samego wykresu.'
---

# Zasady dobrego ekranu

**Ekran jest dobry, gdy człowiek w kilka sekund wie, po co tu jest, co może kliknąć i co się właśnie stało. Tessera daje wygląd elementów, a ty wybierasz, który element, jak ważny, gdzie i jak daleko od sąsiada.**

Poprawka ekranu to inny element, prop, kolejność, słowo albo odstęp. Własnego koloru, rozmiaru tekstu, cienia, rogu i czasu nie dopisujesz. Gdy inaczej się nie da, brakuje czegoś w filarze albo przepisie: zgłaszasz to jako zmianę biblioteki i nie łatasz na ekranie.

## Co jeszcze przeczytać

Przed układaniem albo oceną czytasz w całości:

- `references/forms.md`, gdy na ekranie jest choć jedno pole do wypełnienia albo ustawienie do zmiany;
- `references/data.md`, gdy ekran pokazuje tabelę, listę z liczbami, licznik, postęp albo wykres;
- `references/website.md`, gdy ekran jest publiczną stroną internetową.

## Co wygrywa przy sporze

1. Decyzja właściciela: sekcja niżej, potem `docs/decisions/` i punkty W w `docs/specification.md`. Spór, którego tam nie ma, pokazujesz mu w dwóch wersjach.
2. Użycie: czegoś nie widać, nie da się trafić albo nie wiadomo, co się stało.
3. Zasada z tego skilla.
4. Gust, który podajesz jako pytanie, nie jako błąd.

## Gdy projektujesz ekran

1. **Cel.** Jedno zdanie: kto tu przychodzi i co chce zrobić. Z niego wynika jedno główne działanie. Gdy zlecenie tego nie mówi, pytasz.
2. **Rodzaj ekranu** wyznacza układ (decyzje właściciela):
   - edytor i inne narzędzie: `Menubar` u góry, wszystkie panele w jednym odcieniu, w innym tylko obszar pracy, a `Toolbar` stoi w tym obszarze, nie w szynie z boku;
   - start i ustawienia: bez wysp, jedna wyśrodkowana i luźna kolumna.
3. **Elementy.** Treść dzielisz na grupy, a element do każdej rzeczy wybierasz po polach `use` i `avoid` w `apps/docs/content/<element>/doc.ts`.
4. **Sześć pytań** z sekcji „Zasady”, po kolei.
5. **Stany.** Ten sam ekran z niczym, z jedną rzeczą, z setką, z bardzo długą nazwą, w trakcie ładowania i po błędzie.
6. **Własna ocena** według następnej sekcji, zanim pokażesz wynik.

## Gdy oceniasz ekran

1. **Zrzuty** pierwszego okna i całej strony (1440 px, `deviceScaleFactor` 1,5), jasny i ciemny, i całej strony wąsko (375 px), obejrzane jako obraz; wątpliwe miejsce powiększasz. Do kodu zaglądasz dopiero potem. Playwright chowa paski przewijania, więc ich braku nie zgłaszasz.
2. **Pierwsze spojrzenie.** Zanim przejdziesz listę, zapisujesz trzy rzeczy, które widać najpierw, i porównujesz je z celem ekranu.
3. **Filtry** przez CDP, `Emulation.setEmulatedVisionDeficiency`: `blurredVision` pokazuje, co dominuje i gdzie są grupy, `achromatopsia`, czy ważność trzyma się bez koloru, `deuteranopia`, czy stany różnią się bez czerwieni i zieleni.
4. **Lista kontrolna**, każde pytanie z odpowiedzią „tak” albo „nie”. Otwarte okno to osobny widok.
5. **Każde „nie”** ma miejsce, to, co widać (liczbę, gdy da się zmierzyć), i poprawkę elementem, propem albo odstępem. Uwaga bez miejsca odpada.
6. **Kolejność uwag:** najpierw cel ekranu, potem użycie, na końcu wygląd. Osobno wymieniasz błędy biblioteki.

## Zasady

„Widok” to to, co widać naraz bez przewijania. Liczby w pikselach dotyczą domyślnej, najmniejszej gęstości.

### 1. Co ma być widoczne pierwsze

- **Jedno główne działanie w widoku**, obok najwyżej dwa słabsze, reszta cicha. Tessera: `Button` jest domyślnie `ghost`. Ty: jeden `solid`, do dwóch `outline` albo `soft`, a w powtarzanych kartach i wierszach żadnego `solid`.
- **Ważność to kilka sygnałów naraz:** wielkość, kontrast, miejsce, pustka dookoła. Ty: najpierw wyciszasz i odsuwasz sąsiadów, potem wzmacniasz tę jedną rzecz.
- **Stopień tekstu musi być widać:** co najmniej 1,2 raza większy albo o 200 grubszy od sąsiedniego. Tessera: `title` 15, `screen-title` 20, `display` 28, `hero` 34 do 56 px, wszystkie 600 przy tekście 400. Ty: `variant` wybiera wygląd, `level` miejsce w spisie treści, bez przeskoku. Nazwa grupy to `Heading`, bo `Text variant="label"` (500) ginie obok zwykłego tekstu.
- **W grupie wyróżnia się jedna rzecz**, bo druga odbiera siłę pierwszej. Ty: `tone` dostaje to, co wymaga uwagi, a stan zwykły zostaje neutralny.
- **Akcent zajmuje około 10% widoku** (60/30/10 albo 70/20/10). Tessera: tło jest białe albo czarne, a akcent sam wchodzi na `solid`, `Switch`, `Checkbox` i `Progress`. Ty: nie używasz go do ozdoby.

### 2. Co należy do czego

- **Odległość mówi, co jest razem:** przerwa między grupami jest 1,5 do 2 razy większa niż w środku. Tessera: nazwane odstępy, które rosną z gęstością. Ty: para `gap-inset` (4 px), rzeczy w grupie `gap-group` (8), grupy i karty `gap-card` (16), sekcje strony `gap-8` do `gap-16` (32 do 64).
- **Tytuł stoi bliżej swojej treści niż poprzedniej.** Mierzysz do rzeczy najcięższej (tabela, ramka, obraz), nie do opisu pod tytułem.
- **W środku jest luźniej niż na zewnątrz.** Tessera: karta ma około 22 px paddingu. Ty: karty jednej grupy stoją najwyżej `gap-card` od siebie.
- **Granicę robisz najsłabszym środkiem, który wystarcza:** pustka, potem nagłówek, potem `Separator`, na końcu `Card`. Karty w karcie nie ma.
- **Grupa ma 3 do 5 rzeczy, a powyżej 7 dostaje podział.** Ty: `NavGroup`, `MenuGroupLabel`, `Accordion`, nagłówki kart. Lista nazw, które człowiek zna, może być długa, jeśli ma stały porządek i wyszukiwanie.
- **Krawędzie trzymają się wspólnych linii.** Tessera: pola jednej `Card` dzielą kolumny. Ty: napisy, pola i kolumny kolejnych tabel zaczynasz w tych samych miejscach. Różnica kilku pikseli wygląda jak błąd, a wcięcie jak podrzędność.
- **Jedna rzecz ma jedną nazwę, wygląd i miejsce** na każdym ekranie, a jedna nazwa nie oznacza dwóch rzeczy.

### 3. Czy da się to przeczytać

- **Wiersz akapitu ma 45 do 75 znaków, najwyżej 80;** opis w jednej linii może być dłuższy. Tessera pilnuje tego tylko w `EmptyState`, `Toast`, `AlertDialog` i `Tooltip`. Ty: rodzic akapitu dostaje `max-w-[50ch]`, bo w Interze to około 66 znaków, a popularne `65ch` daje 86.
- **Tekst od lewej, na środku najwyżej 3 linie.** Tessera: sama środkuje `EmptyState` i `AlertDialog`. Ty: liczby w kolumnie idą do prawej przez `numeric`.
- **Kolor nie mówi sam**, bo około 8% mężczyzn myli czerwień z zielenią. Ty: `Badge` ma słowo, `Alert` ma `icon`, błąd ma zdanie. `Avatar status` podaje słowo tylko czytnikowi ekranu, więc piszesz je też obok.
- **Kolorem piszesz słowo, nie zdanie.** Tessera: tekst i opis mają co najmniej 5:1 na każdej powierzchni, a napis w kolorze tonu na swojej miękkiej płytce 3,3 do 5,9:1.
- **Długi tekst potrzebuje interlinii około 1,5.** Tessera: tekst główny ma 13/18 px, dość na etykiety i wąską kolumnę. Ty: roli do czytania artykułu biblioteka nie ma, więc zgłaszasz brak.
- **Wersaliki tylko w krótkich nazwach grup**, które Tessera zapisuje tak sama.

### 4. Czy widać, co jest klikalne

- **Klikalne ma płytkę, obrys, ikonę albo miejsce, które to mówi.** Ty: `ghost` zostawiasz paskom, menu i nagłówkom, bo sam wśród tekstu wygląda jak tekst. Tor (`ToggleGroup`, `Slider`, warianty `track`) ma szarość poziomu `sunken`, więc na takiej powierzchni znika.
- **Nieklikalne nie udaje przycisku.** Tessera: `Badge`, `Kbd` i wiersz `Table` nie reagują. Ty: lista do wybierania to `Nav`, `Tree` albo `Menu`.
- **Link prowadzi, przycisk robi,** a napis mówi, dokąd albo co („Delete chapter”, nie „OK”). Linku w środku zdania biblioteka nie ma: stawiasz go za zdaniem jako `Button href` z `iconEnd`.
- **Słowo wygrywa z ikoną.** Ty: sama ikona tylko dla znaku, który każdy zna, zawsze z `aria-label` i `Tooltip`. Tooltip nie otwiera się na dotyk, więc nie niesie niczego potrzebnego do zadania.
- **Im więcej opcji widać, tym wolniejszy wybór.** Ty: dwa stany `Switch`, do 5 krótkich opcji `ToggleGroup`, do 6 opisanych `Radio`, więcej `Select`, od około 10 `Combobox`.
- **Rzeczy stoją tam, gdzie się ich szuka,** i widać, gdzie jestem. Tessera: działania karty i okna na końcu. Ty: główne działanie ostatnie, logo w lewym górnym rogu, `current` na jednej pozycji `Nav`, która jest w widoku.
- **Palec potrzebuje miejsca.** Tessera: na dotyku żadna kontrolka nie jest niższa niż 24 px. Ty: na telefonie główne działania mają `size="xl"`, a sąsiedzi `gap-group`.

### 5. Co się dzieje po kliknięciu

- **Odpowiedź przychodzi od razu i w tym samym miejscu.** Tessera: hover i wciśnięcie. Ty: `busy` na przycisku, który pracuje, `Spinner` na kilka sekund w linii, `Skeleton` na treść do około 10 s, `Progress`, gdy znasz miarę.
- **Miejsce komunikatu zależy od jego wagi.** Ty: rzecz skończona albo do cofnięcia to `Toast` (znika po 4 s). Rzecz, której nie wolno przeoczyć, to `Alert` w treści, przy tym, czego dotyczy, bo zajęty człowiek nie patrzy w róg.
- **Błąd mówi, co się stało i co zrobić,** przy swoim miejscu: `FieldError`, `Alert tone="danger"`.
- **Odwracalne robisz od razu i dajesz „Undo” w `Toast`, o nieodwracalne pytasz** przez `confirm()` z `tone: 'danger'`, skutkiem w opisie i czasownikiem na przycisku.
- **Pustka mówi, co dalej:** `EmptyState` z `actions`.
- **Wybór domyślny to ten, który większość i tak zrobi,** bo mało kto go zmienia. Zgoda nigdy nie jest zaznaczona z góry.

### 6. Czy ruch pomaga

- **Ruch mówi, skąd i dokąd coś przeszło albo że coś trwa.** Tessera: wszystkie czasy i krzywe, jazda pigułki, wciśnięcie, tryb bez ruchu. Ty: nie dodajesz własnych animacji ani wejść.
- **Jedno czekanie ma jeden znak:** `Skeleton` albo `Spinner`, nie oba.
- **Ruch obok treści dłuższy niż 5 s da się zatrzymać,** a nic nie miga częściej niż 3 razy na sekundę.
- **Charakter ruchu jest jeden na aplikację:** `sliding`, `appear` tooltipa i `enter` toastu ustawiasz raz.

## Tego nie poprawiasz, bo pilnuje biblioteka

Rogi koncentryczne i padding zależny od rogu; wysokości 16, 20, 24, 28 i 36 px z dobranym tekstem, ikoną i kreską; środek napisu i ikony w kontrolce; kolory ról, statusów i napisu na wypełnieniu w obu trybach; cienie i pięć poziomów głębi; hover, wciśnięcie i wyłączenie; pierścień fokusu przy klawiaturze; czasy ruchu; wielokropek z pełną nazwą pod kursorem. Gdy coś z tego wygląda źle, to błąd biblioteki: powiększony zrzut i zgłoszenie.

## Decyzje właściciela silniejsze od zasad

- **Żywy kolor przed kontrastem.** Reguła chce 4,5:1, a napis na akcencie i statusie jest biały (na zielonym 2,2:1, na pomarańczowym 2,9:1). To nie błąd; domyślny akcent `contrast` ma 17:1.
- **Akcent jest ten sam w jasnym i ciemnym,** choć reguła każe go w ciemnym przygasić.
- **Karty, pola i okna bez obrysu:** oddziela je wypełnienie i cień.
- **Nigdy pionowa kreska koloru z boku.** Bieżącą pozycję pokazuje tło.
- **Tekst główny 13 px i kontrolki `xs`, `sm` przy myszy są przyjęte,** choć reguły mówią 16 i 24 px.
- **Za ciasno? Zwiększasz `density`, nie `size`:** rosną kontenery, kontrolki zostają.
- **Menu, listy i popovery otwierają się bez animacji,** a kursor w aplikacji to `default`, na stronie `pointer` (oś `platform`).
- **Bez brązu, kremu i wyblakłych barw;** szarość na kontrolkach, nie na dużych płaszczyznach.
- **Napisy UI po angielsku,** etykiety i tytuły bez kropki.

## Zależy od sytuacji

- **Ile pustki:** dużo na stronie WWW i przy jednej decyzji, mało w narzędziu otwartym cały dzień, bo tam przewijanie kosztuje więcej niż ścisk.
- **Środek czy lewa:** jedna rzecz (hero, pustka, pytanie) na środku; lista, formularz i tekst od lewej.
- **Karta czy bez:** osobna rzecz z własnym działaniem tak; treść czytana ciągiem nie.
- **Znany wzór czy pomysł:** odstępstwo tylko przy dużym zysku, nie dla odmiany.
- **Złoty podział, trójpodział, nieparzyste grupy i znaczenie barw** mają słabe dowody, więc nie są argumentem.

## Lista kontrolna

Odpowiedź „tak” albo „nie” po obejrzeniu zrzutu.

01. Czy na rozmytym zrzucie najmocniejsza jest rzecz, po którą się tu przychodzi?
02. Czy w widoku jest najwyżej jeden `solid`?
03. Czy strona ma jeden tytuł, a nagłówki maleją bez przeskoku i mówią, co jest pod nimi?
04. Czy grupy widać bez czytania, a każdy tytuł stoi bliżej swojej treści niż poprzedniej?
05. Czy żadna grupa nie ma ponad 7 równych rzeczy bez podziału albo wyszukiwania?
06. Czy krawędzie napisów, pól i kolumn trzymają się wspólnych linii?
07. Czy akapity mają wiersze do 80 znaków, a na środku stoją najwyżej 3 linie?
08. Czy każdy stan ma obok koloru widoczne słowo albo znak?
09. Czy kolor coś znaczy i zajmuje mały ułamek widoku?
10. Czy widać, co jest klikalne, a co nie?
11. Czy napis mówi, co się stanie, a jedna nazwa znaczy wszędzie jedną rzecz?
12. Czy czekanie, pustka i błąd mają po jednym znaku i następny krok?
13. Czy widać, gdzie jestem i że jest coś dalej?
14. Czy w ciemnym trybie i w wąskim oknie nic nie znika, nie rozpada się i nie jest ucięte?
15. Czy ekran nie łamie żadnej decyzji właściciela z tego skilla?

## Źródło

Zasady i progi: baza designparser (https://designparser.de, paczka npm `designparser-mcp` 2.4.0, © designparser), opisane tu własnymi słowami i dopasowane do Tessery. Progi dostępności sprawdzone w WCAG 2.2 (https://www.w3.org/TR/WCAG22/), liczby Tessery zmierzone w przeglądarce 2026-12-22. Licencja zabrania kopiowania reguł i podawania ich za własne, więc przy zmianie skilla piszesz własnymi słowami i zostawiasz to źródło.

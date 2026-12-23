# Decyzje właściciela obowiązujące w Tesserze

Stan źródeł: 2026-12-23, 01:21. Wiersz: decyzja | cytat | data (2026) | plik:linia. `—`: źródło oznacza decyzję jako właściciela, ale nie ma jego słów. `(…)`: wulgaryzm, `[…]`: skrót ze źródła. `≤31.10`: ustalenie bez daty, spisane do 31.10.

Pliki: `R21`, `R22`, `R23` to docs/reviews/library-owner-2026-12-21.md, -22.md, -23.md; `RA` docs/reviews/review-a-spec.md; `SP` docs/specification.md; `AG` AGENTS.md. W docs/decisions/: `LB` library.md, `OR` e3-owner-review-2026-11-01.md, a `CH`, `MO`, `SS`, `SL`, `SD`, `CC`, `MK`, `IC`, `SC`, `BU` to e3-choices, -motion, -size-scale, -slots, -slider, -choice-controls, -marks, -icons, -scroll-lock, -budgets (.md). W docs/plans/: `MP` masterplan.md, `LV` leaves.md. Dosłowne słowa w docs/session-logs/: `L1` 2026-12-21-2058-library-site.md, `L5` 2026-12-22-0311-library-last-elements.md.

**Werdykt 23.12:** elementy w obecnej postaci są odrzucone, a filary i elementy powstają od nowa (R23:9,50,55). Pochwały elementów są starsze niż ten werdykt i nie znaczą, że element jest przyjęty. Właściciel ogląda bibliotekę w ustawieniach: tryb jasny, akcent żółty, szarość `k1`, rogi `full`, `squircle`, gęstość `compact`, rozmiar `md`, sliding `stretch` (R23:14).

## Wszystkie filary

Obowiązuje:

- Niech wszystko się spina w jedną całość, z jednym źródłem prawdy albo standardem | „wszystko ma ze sobą się spinać […] ma mieć jedno źródło prawdy lub mieć odpowiednie standardy […] wszystko ma tworzyć tak naprawdę całość” | 23.12 | R23, „Jedna całość”
- Zbuduj filary od zera; stare to najwyżej materiał do porównania | „Nie, nie wracasz. Robisz filary od nowa” | 23.12 | R23:55
- Buduj każdy element na filarach, wyrzuć wszystko, co nadmierne | „Wszystkie elementy mają być zrobione na filarach” | 23.12 | R23:38
- Oprzyj filary i elementy na matematyce; jego źródła: interfaces.dev, designparser.de | „nie opiera się na matematyce” | 23.12 | R23:50; R22:67
- Zrób każdą rodzinę raz i dobrze, potem ją kopiuj | „Ona jest po prostu raz zrobiona, ale jest zrobiona dobrze” | 23.12 | R23:32
- Nie dawaj elementowi własnego przepisu wyglądu | „drugi raz nie wymyślamy tej rzeczy” | 23.12 | R23:32,60
- Podporządkuj każdy element tym samym zasadom | „będzie podlegał tym samym zasadom” | 23.12 | R23:45
- Daj każdemu filarowi ten sam kształt | „na jedno kopyto” | ≤31.10 | SP:52
- Styl aplikacji trzymaj tylko w motywie, czyli w wyborach filarów | „z tego musi wyjść nasz styl” | ≤31.10 | SP:55
- Uwzględnij wśród filarów układ, czyli bento i pudełka | „te bento, pudełkowe te rzeczy” | 22.12 | R22:68
- Z v2 bierz zachowania, padding i najmniejszą szerokość przycisku, nie wygląd | „wygląd komponentów v2 nie został przeze mnie zaakceptowany” | 02.11 | OR:83

## Kolor

Obowiązuje:

- Znajdź w internecie, jak wygląda dobry ciemny tryb, nie wymyślaj go | „Nie wymyślaj tego samoistnie, tylko szukaj w internecie” | 23.12 | R23:49
- Daj dużo kolorów wszędzie, gdzie wybiera się wygląd, i własny z ColorPickera | „Ja chcę mieć dużo kolorów do wybrania, nie tylko parę” | 22.12 | R22:29,51
- Oprzyj całość na bieli i czerni: czarny przycisk na bieli, w ciemnym odwrotnie | „Robić na razie w kolorystyce białej i czarnej” | 21.12 | L1:65; SP:91
- Zrób biel, która nie razi | „poprawny biały, który nie daje po oczach, ale nie jest zżółkły” | 21–22.12 | LB:49
- Uspokój czerwień i tony statusów | „wypala oczy” | 21.12 | R21:51; SP:91
- Pisz na kolorowym wypełnieniu na biało, ciemno tylko na bardzo jasnym | „białe lepiej wygląda” | 04.11 | SP:91
- Stawiaj żywe akcenty przed WCAG, kontrast wymuszaj w rolach neutralnych | „żywe kolory przed WCAG” | 01.11 | CH:58; SP:92
- Bierz kolory z Apple i Radix | „wartości ze źródeł (Apple / Radix), nie z własnych wzorów” | ≤31.10 | RA:48
- Zmień licznik pola po przekroczeniu limitu z pomarańczowego na czerwony | „czerwone powinno być” | 22.12 | R22:32

Pochwalone na żywo, nie psuć:

- Jasny tryb, całość | „White jest, myślę, że poprawnie zrobiony”, „Tryb jasny może już jeszcze być” | 23.12 | R23:23,49
- Button, kolory | „Kolory też są fajne tutaj w batonach” | 21.12 | R21:14

Odrzucone, nie pokazywać znowu:

- Ciemny tryb w każdej wersji: głęboka czerń, rozjaśniony i szkic `target-dark.png` | „tryb ciemny jest całkowicie w 100% brzydki” | 23.12 | R23:23,49; R22:30
- Badge w jaskrawych tonach | „kolorki są takie bardziej radioaktywne” | 21.12 | R21:52
- Toolbar z czarną płytką wybranego narzędzia | „takie super mocne kolory, tylko powinien być jakieś zblazowane” | 22.12 | R22:31
- Suwak wypełniony akcentem | „akcent strasznie dużo zabiera… za bardzo po oczach” | 09.11 | CH:217

## Pismo

Obowiązuje:

- Dołącz Inter i Cascadia Code, każdy wybór fontu pokazuj jego krojem | — | ≤31.10 | SP:98
- Wybieraj kroje zestawami, jak motyw; aplikacja ma jeden krój, strona może mieć kilka | — | 31.10 | SP:99
- Stawiaj największy nagłówek (`hero`) tylko jeden | „raz na stronę” | 15.10 | LB:68
- Pisz nagłówki grup menu wielkimi szarymi literami, a tekst UI po angielsku | — | ≤31.10 | SP:118

## Odstępy i zgranie

Obowiązuje:

- Zapisz w filarze, jak elementy ze sobą grają, nie same paddingi | „Ma się dostosować do tego, jak te elementy ze sobą współgrają” | 23.12 | R23:30
- Daj treści równy odstęp optyczny z góry i z boku, zależny od rogu | „by było symetrycznie do kontenera i średnicy zaokrąglenia” | 01.11 | SP:90
- Daj więcej miejsca między częściami okna i karty | „za małe paddingi pomiędzy elementami” | 21.12 | R21:50
- Nie pozwól, by kontrolki się stykały | „Robisz silnik odstępów, a tutaj batony się nachodzą na siebie” | 22.12 | R22:65
- Dopasuj padding listy i menu do v2; 9,5 i 5 px było za dużo | „za duży, nie tak jak w v2” | 01.11 | OR:23,78
- Weź padding tekstu w przycisku z v2 | „v2 ma najlepszy” | 01.11 | OR:80
- Zostaw 2 px między pigułkami w torze | — | 01.11 | SP:102
- Gęstością zmieniaj tylko kontenery z tekstem, nigdy kontrolki | — | ≤31.10 | SP:87

Odrzucone, nie pokazywać znowu:

- Obecne paddingi i elementy, które obok siebie nie pasują | „Paddingi są źle zrobione”, „One się tak trochę nie zgrywają razem” | 23.12 | R23:18,20

## Rozmiar

Obowiązuje:

- Daj kontrolkom domyślnie wielkość przełącznika „Daily / Weekly”, według pomiaru prowadzącego 32 px | „Wielkościowo powinno być takie, jak jest updates daily” | 23.12 | R23:29
- Wyrównaj w rzędzie wysokość pola, listy, batona i przełącznika | „Powinny być praktycznie równe, ale to nie oznacza, że powinny być małe” | 23.12 | R23:29
- Nie mieszaj wielkości tego samego elementu | „Nie może być, że jeden baton jest większy, drugi jest mniejszy” | 23.12 | R23:30
- Wyprowadź wielkość z wyglądu i zgrania, nie z pierwszej aplikacji | „Nie obchodzi cię, co jest pierwszą aplikacją” | 23.12 | R23:28
- Trzymaj jedną skalę xs–xl, w której każda wartość ściśle rośnie | „po to są rozmiary, żeby dostosowywać” | 01.11 | OR:84; SP:87
- Daj przyciskowi z napisem co najmniej 2,5 wysokości szerokości (z wyłącznikiem), a samej ikonie kwadrat albo koło | — | 01.11 | OR:80
- Daj segmentom równą szerokość, nie mniejszą niż wysokość | — | 31.10 | SP:94
- Trzymaj przy dotyku co najmniej 24 px wysokości | — | 01.11 | SP:86

## Układ

Obowiązuje:

- Buduj aplikacje na liściach, które właściciel sam przestawia | „ja mógłbym zmieniać układ całej aplikacji” | 22.12 | LB:36
- Pozwól przenieść panel do innego liścia i wyjąć go z zakładki | „że można przenosić” | 22.12 | R22:45
- Daj liściom jeden kolor, inny odcień tylko panelowi głównemu | — | 16.10 | LV:90
- Zachowaj styl wysp, ale ekrany Start i Settings rób bez nich | — | ≤31.10 | SP:100,114
- Przekładaj karty przy progach szerokości, jak we wzorze @davidm_ml | — | 22.12 | R22:46
- Daj podziałowi magnes na połowie, także na ćwiartce | „żeby też do połowy tak było takie przyciąganie” | 22.12 | R22:44
- Nie pozwól, by cokolwiek wyszło poza rodzica | „Komponenty muszą być odporne na overflow” | 01.11 | SL:11

Pochwalone na żywo, nie psuć:

- Splitter, przeciąganie podziału | „Bardzo mi się to podoba” | 22.12 | R22:14

Odrzucone, nie pokazywać znowu:

- Splitter, który się zacina | „taki bouncing. Czasem się blokuje, patrz” | 22.12 | R22:43
- Panel ustawień, który zmienia się pod kursorem | „To skacze” | 22.12 | R22:38

## Kształt

Obowiązuje:

- Licz zaokrąglenia matematycznie w filarze, wszędzie tak samo | „Tak powinny zaokrąglenia wszędzie działać” | 22.12 | R22:24
- Buduj zakładki według geometrii Haza, nie dawnych łuków | „to są matematycznie poprawne zakładki” | 22.12 | R22:23,25
- Łącz stykające się elementy jedną regułą filaru | „automatyczne zaokrąglenia, automatyczne łączenia” | 22.12 | LB:62; R22:53
- Rób przy `full` prawdziwą kapsułę z kontrolki, pigułki i toru | „full nie jest taki full” | 01.11 | OR:25
- Licz róg wewnętrzny koncentrycznie, a promień toru od pigułki | — | 31.10 | SP:88
- Używaj squircle i jednego kształtu dla wszystkich rozmiarów; radio to koło, switch kapsuła | — | ≤31.10 | SP:88

## Głębia

Obowiązuje:

- Oddzielaj powierzchnie wypełnieniem i cieniem, bez ramek | „bez borders wygląda lepiej w dużych układach” | 31.10 | CH:20; SP:100
- Pokazuj wybór wypukłą pigułką z cieniem, bez obrysu 1 px | „chcemy wypukłą pigułkę” | 01.11 | CH:15; OR:85
- Używaj szkła tylko w panelach i popupach, nigdy w karcie | — | ≤31.10 | SP:95
- Daj neon w trzech stopniach: brak, mały, pełny; nigdy na tekście | — | ≤31.10 | SP:96
- Nie stawiaj kresek akcentu z boku, stan pokazuj tłem | „NIGDY pionowych kresek akcentu z boku” | ≤31.10 | RA:46; SP:97
- Zostaw pole bez ramki, poza błędem i trybem wymuszonych kolorów | — | 01.11 | SP:94

## Stany

Obowiązuje:

- Włączaj hover od razu; gaś go w 150 ms na elemencie pojedynczym, a od razu na wierszu listy bez pigułki | „wygląda bardzo premium, smooth” | 02.11 | MO:380
- Trzymaj hover wyraźnie słabszy od wyboru i zawsze pod nim | „praktycznie się zlewają”, „Podwójny jest ten garb” | 21.12 | OR:21,22; R21:25
- Używaj jednej drabinki stanów dla kontrolek, pól i wierszy | — | ≤31.10 | SP:93
- Barw hover wiersza z tonem jego tonem | „nie ma sytuacji, w której jest to szare” | 04.11 | CH:45,102
- Kończ wciśnięcie razem z puszczeniem, także gdy otwiera się popup | — | 01.11 | OR:82
- Dawaj w aplikacji strzałkę, na stronie rączkę, a linkowi zawsze rączkę | — | 31.10 | SP:119

## Fokus

Obowiązuje:

- Pokazuj fokus pola cicho, bez czarnej obwódki | „nie podoba mi się ta czarna obwódka” | 21.12 | R21:41; SP:153
- Dopracuj filary fokusu i ruchu | „W ogóle focus i motion nie są zrobione” | 22.12 | R22:68

## Ruch

Obowiązuje:

- Daj ruchowi góra-dół jedną prędkość we wszystkich elementach | „to jest inna szybkość niż sliding góra-dół w liście rozwijanej” | 23.12 | R23:19
- Przesuwaj wszystko jednym mechanizmem | „żeby każdy element korzystał z jednego sposobu slidingów” | 21.12 | L1:58
- Puść w poziomie przednią krawędź pierwszą, tylna ma ją gonić | „na początku leci ten pierwsza krawędź, a potem za nią leci kolejna krawędź” | 21.12 | L1:58
- Jedź w pionie sztywno, bez rozciągania | „Góra-dół powinien być normalny, żeby się nie rozszerzył” | 21.12 | R21:24
- Zwolnij pigułkę w menu i drzewie | „Ten sliding strasznie szybko chodzi na tym menu i na tree” | 22.12 | R22:36
- Daj kilka rodzajów slidingu, które się włącza i wyłącza | „ma różne włączniki, wyłączniki” | 21.12 | L1:58; SP:104
- Wciskaj cały przycisk, bez przeskoku tekstu i ikony, do 0,97, w 50 i 224 ms | „Cały baton ma się skalować” | 02.11 | MO:22,364; OR:76
- Uginaj elementy z umiarem | „powinien być squishy, ale też nie powinien być za bardzo squishy” | 21.12 | L1:59
- Nigdy nie transformuj elementu, do którego przypięty jest popup | „cały czas się powtarza” | 01.11 | OR:15; AG:97
- Otwieraj i zamykaj menu, listę i popover bez przejścia | „1/10 sekundy razy 10 kliknięć to sekunda czekania” | 02.11 | MO:382; CH:118
- Daj krótkie wejście dialogowi, panelowi bocznemu i toastowi | „to się liczy jako animacja całości” | 02.11 | MO:383
- Zmieniaj liczbę od razu, a słowo z rozmyciem | „dla słów właśnie ma być rozmycie… dla liczb ma być normalnie” | 13.11 | CH:268
- Trzymaj pigułkę na ostatnim celu w szczelinie, gaś ją w miejscu po wyjściu z grupy | „to jest jedna animacja” | 07.11 | CH:155,156
- Przeprowadzaj szarą pigułkę pod wybraną, nie gaś jej w locie | „ona miała przelatywać pomiędzy, pod spodem” | 06.11 | CH:283
- Nie skaluj przycisku listy rozwijanej | „lista rozwijana w ogóle nie powinna się skalować” | 02.11 | MO:381
- Wyłącz razem z ruchem także ugięcie | „wyłączenie motion powinno być też wyłączenie kliknięcia” | 04.11 | CH:93

Pochwalone na żywo, nie psuć:

- Button, ugięcie całego przycisku | „fajnie squishy zrobione” | 21.12 | R21:14
- Pasek przewijania MangaShift: jest od razu, znika powoli | „Bardzo fajnie zrobiony” | 21.12 | R21:26
- Podmenu, droga kursora po skosie | „akceptuję, fajnie to działa” | 06.11 | CH:133

Odrzucone, nie pokazywać znowu:

- Ten sam ruch w 120, 200, 280 i 320 ms | „To jest śmieszne” | 23.12 | R23:19
- Zacinająca się pigułka w Nav | „się laguje” | 21.12 | R21:25
- Wciśnięcie samej płytki, gdy tekst stoi | „Płytka nie jest decyzją” | 02.11 | MO:23
- Próbka koloru i ikona w Appearance bez reakcji na klik | „powinno być bardziej squishy, że jak klikam, to coś się dzieje” | 22.12 | R22:37,66

## Elementy

Obowiązuje:

- Zacznij od batona | „Jeżeli baton jest źle zrobiony, to wszystko jest źle zrobione” | 23.12 | R23:21
- Weź Button A (Solid) i Progress D (Segments) | — | 23.12 | R23:13
- Zrób wszystkie podstawowe elementy, zaawansowane później | „wszystkie 80 parę elementów podstawowych i wszystkie filary” | 23.12 | R23:44; L1:64
- Nie twórz dwóch elementów do tego samego | „Nie rób podwójnych tych elementów” | 22.12 | R22:66
- Tabs: połącz zakładki z panelem jak w VS Code | „Ma wyglądać bardziej tak jak Visual Studio Code” | 21.12 | R21:49
- Slider: weź białą pigułkę z kreską (wariant E), jeden element z ustawieniami | „ten biały jest taki fajny” | 09.11 | CH:230,277
- Slider: postaw nazwę nad torem, a wartość po prawej | „w prawej góry rogu jest na przykład 100%” | 21.12 | L1:60
- Slider: pozwól wpisać wartość dwuklikiem i przeciągać ją w bok, w każdym suwaku | „Klikniesz 2 razy, to otwiera się” | 21.12 | R21:30,31
- Slider: nie wyprzedzaj kursora przy krokach, a klikiem ruszaj tylko pigułkę | „każdy piksel ma być przemyślany” | 09.11 | CH:232,250
- Switch: daj kciukowi 3/4 toru, rozciągaj sam kciuk, tor nie ma obrysu | „proporcjonalnie ma być” | 07.11 | CH:147; CC:20,21
- Checkbox i Radio: wciskaj całe pole, ptaszka rysuj kreską | „mają się skalować” | 03.11 | CC:18,19
- Używaj jednego znacznika w polu i w wierszu, przed tekstem | „nie rób tego od nowa, używaj istniejących animacji” | 04.11 | MK:3; CH:43
- Select: kładź listę tekstem na tekście przycisku, nową wartość wsuwaj z dołu; podmenu niech nachodzi na menu | — | 04.11 | SC:25,28; CH:44,49
- Menu, ContextMenu, Menubar: pokazuj bogate przykłady | „musi być bardzo rozbudowane, bardzo dużo rzeczy” | 21.12 | R21:60
- Menubar: pokazuj przy otwartym menu jedną pigułkę | „nie może być nakład tych dwóch” | 04.11 | CH:98,102
- Tooltip: niech jedzie jak pigułka w poziomie, w kolorze odwróconym | „działać tak, jak działa teraz ten sliding prawo-lewo” | 21.12 | R21:53; CH:155
- Tooltip: zamykaj po kliknięciu, Enterze i Spacji, tekstu nie ucinaj | „tooltip też powinien zniknąć, tak samo jak przy kliknięciu” | 08.11 | CH:187,189
- Code: pokoloruj składnię | „powinien mieć składnię kolorowaną” | 21.12 | R21:54
- Sprawdź znowu jego wzory: pole Summary, kreator reguł, graf gałęzi | „widzę, że nie stosujesz jakoś super, obsesyjnie” | 22.12 | R22:52

Pochwalone na żywo, nie psuć:

- ToggleGroup, wygląd i sliding prawo-lewo | „Bardzo mi się podoba. Tak powinno to wyglądać” | 21.12 | R21:13
- Select, całość; 22.12 znowu najwyższa pochwała | „Epic.” | 21.12 | R21:15; R22:18
- Tree, wygląd | „bardzo ładnie wygląda. Bardzo mi się podoba” | 21.12 | R21:16
- Toast, wygląd; kolor może później | „fajne są te toasty, podobają mi się” | 21.12 | R21:17
- Breadcrumb, wygląd | „fajnie to wygląda, podoba mi się to” | 21.12 | R21:18
- NumberField, strzałki góra-dół i klikanie | „te strzałeczki zrobiłeś góra-dół, podobają mi się” | 22.12 | R22:17; R21:19
- Dialog i Popover, okna „New project” i „Share” | „New project, ok. (…). Share. Tak (…) to jest” | 22.12 | R22:13
- Skeleton, ładowanie, i Separator | „Ładuje się. O (…), (…) to wygląda” | 22.12 | R22:15
- Field, wygląd; Input i Textarea | „ładne to jest”, „okej, fajnie” | 22.12 | R22:16
- Card, Separator, Progress, ProgressRing, Spinner, Splitter; Combobox bez uwag | „ok” | 21.12 | R21:15,19
- Slider E, całość, z odstępami wariantu B | „nie mam się do czego przyczepić” | 09.11 | CH:220,249
- Biblioteka, całość | „Przechodzisz samego siebie” | 22.12 | R22:19; R21:20

Odrzucone, nie pokazywać znowu:

- Wszystkie elementy w obecnej postaci | „jest w 100% błędne” | 23.12 | R23:50,38
- Field, ocena „Needs work” bez uwagi | — | 23.12 | R23:13
- Tooltip, każda wersja do 22.12 | „Nigdy mnie nie przekonał ten tooltip” | 22.12 | R22:39; R21:53
- Button group z 22.12 | „trudno mi powiedzieć, co tu nie gra” | 22.12 | R22:54
- Switch z przerwanym kciukiem i etykietą zaznaczaną dwuklikiem, Radio z krzywą kropką, Checkbox z cienkim ptaszkiem | „są 2 kółka, powinny być połączone” | 21.12 | R21:38,39,40,45
- Textarea bez uchwytu, Kbd z plusami poza klawiszem, Skeleton bez ruchu | „plusy takie dziwnie zrobione” | 21.12 | R21:42,43,44
- Slider ze skaczącym procentem i nachodzącymi ramkami zakresu | „Procent tak skacze, nie podoba mi się” | 21.12 | R21:32,33
- Slider z kulką, cienką szyną, linijką albo łapką | „ta kulka mi się nie podoba” | 09.11 | CH:207,215,216,253
- Tekst tooltipa, który wjeżdża, obraca się albo jest ucięty | „do wywalenia, brzydkie” | 08.11 | CH:173
- Za mało elementów i za mało pól liczbowych | „Jeszcze chyba mało jest tych elementów” | 22.12 | R22:50; R21:61

## Zachowanie

Obowiązuje:

- Przenieś zachowania z desktopu MangaShift 1:1 | „twoja rola to przepisać jeden do jednego” | ≤31.10 | RA:63; SP:166
- Nie zmieniaj układu strony i nie chowaj paska przewijania przy otwieraniu | — | 04.11 | SC:15
- Bierz zachowanie z Base UI, nie z Radix | — | 31.10 | SP:66
- Nie poszerzaj boku popupu rynną paska przewijania | — | 01.11 | SP:158

## API

Obowiązuje:

- Składaj element z części, które same wskakują na miejsce; złe miejsce blokuj | „nie piszemy stylów, tylko składamy” | 01.11 | SL:11
- Nie wbudowuj napisów, każdy podaje aplikacja | — | 01.11 | OR:81
- Buduj aplikacje i strony bez własnego CSS, tylko z części Tessery | — | 18.10 | RA:54; SP:116

## Wydajność

Obowiązuje:

- Pisz element od razu szybki i ładny, nie najpierw ładny | „będzie szybka, będzie zoptymalizowana, będzie ładnie wyglądała” | 23.12 | R23:45; AG:85
- Nie trzymaj w spoczynku warstw GPU | — | 02.11 | MO:28; SP:181
- Nie dopuść do zacięć na telefonie | — | 01.11 | MP:21
- Traktuj limit rozmiaru elementu jako miękki | „to jest soft limit” | 08.11 | BU:88

## Strona

Obowiązuje:

- Wzoruj stronę na uiarc.dev: trzy kolumny, biało-czarno | „po prawej stronie ma być on this page” | 21.12 | L1:63; SP:71
- Zrób logo jako część nazwy, kierunek wybierz sam | „logo ma być częścią nazwy tessera” | 23.12 | R23:22,31
- Pokaż znakiem, czym jest tessera, bez litery T | „reprezentowała, czym jest tessera” | 22.12 | LB:93; L5:49
- Zaproponuj dwadzieścia różnych, kreatywnych logo, które nawiązują do kafelka układającego się w mozaikę | „Możesz zaproponować mi tak 20 różnych wariantów […] zrób to pomysłem z jajem” | 23.12 | R23, „Logo”
- Zrób strony Installation, Theming, Changelog i MCP oraz listę komponentów | „będzie tam MCP, będzie changelog, będzie theming, installation, będzie lista komponentów” | 21.12 | L1:63
- Pokaż od razu, gdzie zmienia się kolory | „Gdzie ja mogę kolory zmieniać?” | 21.12 | R21:68
- Podawaj linki do inspiracji | „Inspiracje fajnie byłoby zamieszczać” | 22.12 | R22:59

Odrzucone, nie pokazywać znowu:

- Wszystkie dotychczasowe logo, A–K | „żadne z tych nie podoba” | 23.12 | R23:22; R22:58
- Logo w nagłówku jako przycisk | „Nie jestem zadowolony z tego, że tessera jest do klikania butonem” | 21.12 | R21:67
- Ocena literami pod podglądem | „Nie wiem, co to znaczy ABCD” | 21.12 | R21:69
- Próbka, w której tekst nie idzie za trybem | „tekst się nie zmienia, bo jest ustawiony na light mode” | 22.12 | R22:64
- Przełącznik slidingu bez skutku przy wyłączonym ruchu, systemowy pasek przewijania w kolumnie | „Nie mogę się przełączyć” | 21.12 | R21:66,70

## Proces

Obowiązuje:

- Wykonuj jego słowa tak, jak je mówi | „nie interpretuj moich słów inaczej niż ja to ci mówię” | 23.12 | R23:55
- Idź kolejno: specyfikacja, recenzja, próba obalenia, ocena subagentów, plan, trzy oceny planu, wzorzec, powielenie | „Plan ma być 3 razy oceniony” | 23.12 | R23:41,59
- Opisz w specyfikacji każdy standard | „co robi, dlaczego robi, jak powinien wyglądać” | 23.12 | R23:39
- Dopracuj jeden element do końca, zanim zaczniesz następny, potem go powiel | „zamiast zrobić jedną rzecz porządnie, to zacząłeś robić 300 beznadziejnie” | 23.12 | R23:41,50,51
- Oddawaj tylko to, co sam uważasz za dobre, i angażuj go jak najmniej | „Ja chcę mieć jak najmniejszy udział” | 23.12 | R23:42
- Pokazuj kilka wariantów tylko wtedy, gdy każdy jest poprawny | „Jeżeli uważasz, że dany wariant jest niepoprawny, nie pokazujesz mi go” | 23.12 | R23:43
- Commituj lokalnie, na GitHuba nic nie wysyłaj bez jego słowa | „chciałbym, żebyś też robił jakieś commity” | 21.12 | R21:75; R23:61
- Przeklikaj wszystko przed oddaniem | „trzeba przeklikiwać wszystko” | 21.12 | R21:34
- Oceniaj element obok innych; przyjmuje go tylko właściciel, każdy osobno | „Musisz mi pokazywać każdy element i ja akceptuję” | 21.12 | L1:66; SP:79
- Bierz rozwiązania uznanych bibliotek, poprawiaj tylko to, co gorsze | — | 02.11 | MP:23
- Szukaj brakujących elementów na X | „Jak nie masz jakichś elementów, to na X szukaj” | 21.12 | R21:76

## Sprzeczności

W każdej parze nowsza decyzja stoi po strzałce.

- Podstawa: „nie opiera się na tych, co zbudowaliśmy i na masterplanie” (23.12, R23:50), dotychczasowe filary i sześć przepisów (SP:50,53) → „Nie, nie wracasz. Robisz filary od nowa” (23.12, później, R23:55).
- Skala: 16/20/24/28/36 px z domyślnym 28 (01.11, SP:86) → domyślnie 32 px, którego ta skala nie ma (23.12, R23:29).
- Switch: tor ma 6/7 wysokości kontrolki (03.11, CC:20; SP:88) → równa wysokość w rzędzie (23.12, R23:29). Źródło nie mówi, czy „switche” to Switch, czy segmenty „Daily / Weekly”.
- Pion: wybór 320 ms, hover 280 ms (22.12, SP:103) → jedna prędkość (23.12, R23:19). Liczby nie podał; dawne 200 i 120 ms było za szybkie (R22:36, LB:8).
- Przepis: własny, gdy wygląd się nie składa (21.12, SP:53, AG:70) → żadnych własnych (23.12, R23:60).
- Warianty: co najmniej dwa z plusami i minusami (21.12, SP:71, L1:66), trzy po drugim odrzuceniu (31.10, SP:81) → tylko poprawne (23.12, R23:43).
- Tempo: wszystkie elementy naraz (21.12, MP:115) → jeden po kolei (23.12, R23:41,51).
- Udział: plan i każdy krok zatwierdza właściciel (03.11, AG:38,49) → „jak najmniejszy udział” (23.12, R23:42).
- Wykonawcy: „Dobrze, ale (…) 12”, oszczędzaj tokeny (22.12, R22:73,74) → „armię subagentów”, ale nad jednym elementem naraz (23.12, R23:41,51).
- Ciemny tryb: nie jaśniejszy niż #101012 (≤31.10, SP:91), „ciemnego nie ruszać” (01.11, CH:58) → „za ciemny” (22.12, R22:30) → także po rozjaśnieniu „kompletna katastrofa” (23.12, R23:23,49).
- Statusy: jedna wartość w obu trybach (01.11, CH:58) → osobny, spokojniejszy zestaw (21.12, SP:91).
- Pochwały elementów (21–22.12, R21:11, R22:11) → odrzucone wszystkie (23.12, R23:38); Field wprost: „ładne to jest” (R22:16) → „Needs work” (R23:13).
- Strzałka tooltipa: jeden grot, zawsze taki sam (09.11, CH:198) → kapsuła bez strzałki (22.12, LB:15). To wybór prowadzącego; właściciel tooltipa nie przyjął (R22:39).
- Wejście tooltipa: od razu (02.11, MO:383) → `Slide` (08.11, CH:168) → pokaż kilka wersji (21.12, R21:53).
- Strzałki przy liczbie: „mi się akurat nie podobają” (09.11, CH:202) → „podobają mi się” w NumberField (22.12, R22:17).
- Wybór ruchu: „albo mamy nasz styl, albo wyłączony” (03.11, MO:537) → cztery rodzaje slidingu (21.12, SP:104) → „jeden styl ruchu” (23.12, R23:64), czyli jeden sliding, który da się tylko wyłączyć.
- Zestawy krojów (31.10, SP:99), gęstość (≤31.10, SP:87) i odcienie szarości (22.12) → „jeden styl kolorystyczny […] jeden styl [wszystkich] rzeczy” (23.12, R23:64). Wypadają.
- Logo: kierunek wybiera prowadzący (23.12, R23:31) → dwadzieścia wariantów, z których wybiera właściciel (23.12, później).
- Tooltip: kapsuła Gracheva, która jedzie sztywno (08.11, CH:168) → „działać tak, jak działa teraz ten sliding prawo-lewo” (21.12, R21:53).
- Kolory ze źródeł Apple i Radix (≤31.10, RA:48) → w ciemnym trybie wzór z internetu (23.12, R23:49). Zasada „wartości ze źródeł, nie z głowy” zostaje.
- Wartość suwaka: w pigułce, „już idealny” (09.11, CH:249) → nad torem po prawej (21.12, L1:60).

Zmienione przez prowadzącego 23.12 z powodem, właściciel może to cofnąć jednym słowem:

- Bok batona z v2 (18 px przy wysokości 32) → 16 px, bo tylko pół wysokości daje ten sam bok batonowi, kafelkowi w torze i wierszowi listy na każdym poziomie zagnieżdżenia.
- Squircle przy każdych rogach → przy `full` łuki koła, bo okienko squircle ma wokół kapsuły w rogu dwa razy grubszą szczelinę niż na boku, a 22.12 właściciel kazał robić rogi „matematycznie, kółka”.
- Róg wewnętrzny zawsze o margines mniejszy → nie mniej niż połowa zewnętrznego, według Haza, którego właściciel wskazał 22.12.
- Puszczenie batona 224 ms → 240 ms, bo to jeden z czterech wspólnych czasów; różnica to jedna klatka.
- Powierzchnie i pola bez żadnej krawędzi → w ciemnym trybie włosowa krawędź światła, bo ma ją wzór uiarc.dev i dziewięć z trzynastu zmierzonych produktów, a cienia na czerni nie widać.
- Wybrany kafelek zawsze wypukły i biały → tylko w szarym torze, a w liście, wśród narzędzi i w torze bez tła krok drabinki stanów, bo biały kafelek na białym by zniknął (zasada G4).

Bez decyzji właściciela: Breadcrumb jako linki czy przyciski (R21:55; prowadzący: linki), siła włączonego Toggle (R21:56; prowadzący: krok 2 drabinki stanów), ostrzeżenie „raczej żółty” (OR:32), akcent na dużych płaszczyznach (OR:35), wybrana pigułka w ciemnym trybie szara czy biała (LB:97), wyrównanie tekstu do etykiety przycisku `ghost` (OR:34), układ, o którym chciał jeszcze mówić (R23:24).

## Decyzje prowadzącego z mocnym powodem technicznym

Uwaga na znacznik `[W, 02.11]` w SP:87, 89, 90, 93 i 100: dziennik (SS:9, OR:86) zapisuje te reguły jako wybór prowadzącego, bez słów właściciela.

- Pigułka to okienko z jednym dłuższym wypełnieniem | kawałki przy skali 1,25 i 1,5 zaokrąglały się osobno, a `clip-path` maluje w każdej klatce | LB:10; SP:105
- Stan to krok koloru, nie nakładka z `opacity` | hover wiersza spadł z 24,5 do 7–8 ms i z 5 warstw do 1 | SP:344
- Menu ma `modal={false}` | blokada na `<body>` przelicza układ całej strony przy otwarciu | SP:158
- Slider nie ma ukrytego `<input type="range">` | w przeciąganiu było 53 × `Layout` i 106 × `Paint`, jest 0 | SD:17,18
- ToggleGroup nie używa Base UI `RadioGroup` | każdy wybór renderował całą grupę | SP:66
- ScrollArea jest własna | Base UI ustawia uchwyt skryptem przy każdym przewinięciu | LB:75
- Zła kolejność części to błąd, nie przestawianie przez `order` | obraz rozjechałby się z Tab i czytnikiem | SL:40,44
- Długie słowo łamie `overflow-wrap: anywhere` | `break-word` nie zmniejsza najmniejszej szerokości, więc URL rozpycha rodzica | SL:86
- Zmiana motywu zeruje czasy ruchu na dwie klatki | bez tego ruszały 104 przejścia koloru | MO:514,515,517
- Modalność fokusu stoi na kontrolce, nie na `<html>` | zmiana kosztowała do 128 ms, teraz 1 ms | CC:34,35
- Tekst pola przy dotyku ma co najmniej 16 px | iPhone powiększa stronę po wejściu w mniejszy | LB:30
- Hover różni się od spoczynku o co najmniej 0,028 jasności OKLab | przy 0,024 był ledwo widoczny | SS:58,60
- Napisy mierzą dwa wzory, WCAG i APCA | w ciemnym trybie WCAG przepuszcza szary, który czyta się źle | LB:52
- Od 16 px odstępu kontrolka ma własny róg | wzór koncentryczny dawał 4 / 4 / 7,3 px zamiast 6,4 / 9,6 / 12,6 | OR:86
- Nakładka w ciemnym trybie ma jaśniejsze tło niż karta | przy tym samym ginęła | SS:33
- Ikony to lucide | kreska słucha filaru, a MangaShift ma je w 124 plikach | IC:15,16
- Kropka Radio i kciuk Switcha nie mają transformacji skali w spoczynku | Chromium gubi ułamek piksela | LB:25; CH:150
- Żadnego easingu `linear()` | stabilny Safari liczy go na głównym wątku | SP:182

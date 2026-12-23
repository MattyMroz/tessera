---
kind: specification
status: draft
updated: 2026-12-23
---

# Specyfikacja: Tessera, standardy

Stan: w toku, wersja 9, po pięciu rundach obalania, trzech ocenach planu, z których każda budowała z niej próbę, i pierwszym krytyku wyglądu na gotowym batonie.

Jedyne miejsce, w którym stoją zasady biblioteki. Znacznik **[W]** mówi, że zasada to słowa właściciela (cytat, data i plik: `docs/decisions/owner.md`). Wszystko bez znacznika to decyzja prowadzącego z upoważnienia („Ja chcę mieć jak najmniejszy udział”, 23.12), którą właściciel cofa jednym słowem.

## Cel

Biblioteka elementów React (`@mattymroz/tessera`), z której właściciel składa każdą swoją aplikację i stronę bez pisania stylów.

Najważniejsze: **wszystko tworzy jedną całość.** \[W: „wszystko ma ze sobą się spinać […] wszystko ma tworzyć tak naprawdę całość”\] Baton, pole, przełącznik i wiersz listy postawione obok siebie wyglądają jak jedna rzecz, a ta sama zasada daje ten sam wynik w każdym rozmiarze, trybie i na każdym ekranie.

Udało się, gdy właściciel patrzy na dowolny ekran złożony z elementów i nie ma się do czego przyczepić, a zbudowanie nowego elementu to złożenie gotowych części.

## Powód

23.12 właściciel odrzucił wszystkie 87 elementów: „One się tak trochę nie zgrywają razem”, „Kazałem ci budować na filarach”. Pomiar pokazał przyczynę: 62 elementy miały własny zestaw reguł wyglądu, więc wiersz listy miał 24, 28, 34, 36, 37 albo 44 px, pole 28 px stało obok przełącznika 37 px, a ten sam ruch góra-dół trwał 120, 200, 280 albo 320 ms.

## Nazwy

- **Filar:** reguły i liczby jednej sprawy (rozmiar, ruch…). Jedyne miejsce, w którym stoi liczba, kolor albo czas.
- **Klocek:** wspólna część wyglądu złożona z filarów (pudełko, tor, wiersz…). Ma **miejsca** (co można do niego włożyć) i **osie** (jak może wyglądać).
- **Element:** to, co importuje aplikacja. Składa klocki i dodaje zachowanie; własnego wyglądu nie ma.
- **Wzorzec:** element, na którym powstaje kod całej rodziny. Pozostałe elementy rodziny używają tego kodu.
- **Komórka:** kafelek o wysokości H: na początku ikona, potem napis, na końcu dodatek. Baton, pole, kafelek przełącznika i wiersz listy to komórki.
- **H:** wysokość komórki. **r:** promień komórki. **R:** promień powierzchni. **S:** odległość pierwszej rzeczy od brzegu komórki.
- **Tusz:** kolor treści, z którego robi się też wypełnienia i linie. **Podłoże:** poziom, na którym coś leży.
- **Powierzchnia:** karta, panel, okienko i okno razem. **Okienko:** menu, lista, popover, toast. **Okno:** dialog i panel boczny.
- **Piksel ekranu:** najmniejsza kropka monitora. Przy skali Windows 125 % to 0,8 piksela CSS.

## Zakres

- Dziesięć filarów, siedemnaście klocków na wspólnej podstawie `cell`, 104 elementy z listy niżej, liście (układ całej aplikacji), kompletne demo z dokumentacją, logo.
- Lista elementów obejmuje 87 dzisiejszych i każdy, który jest w co najmniej trzech z dwunastu zmierzonych bibliotek. [W: „wszystkie elementy, które są możliwe w UI”]

## Poza zakresem

- Edytor tekstu, kreator reguł i graf gałęzi (elementy zaawansowane), przełączenie MangaShift na Tesserę, wydanie paczki, wysyłka na GitHuba bez słowa właściciela.

# Jedno źródło prawdy

[W: „Jeżeli są dwa źródła prawdy, oznacza to, że cała tessera jest błędnie zrobiona”] Każdy fakt stoi raz. Kto go potrzebuje, czyta go stamtąd.

| Fakt                                          | Jedyne miejsce                | Kto czyta                                                                    |
| --------------------------------------------- | ----------------------------- | ---------------------------------------------------------------------------- |
| liczba, kolor, czas, krzywa                   | `pillars/<filar>/<filar>.css` | klocki; skrypt, strona filaru i testy przez przeglądarkę                     |
| zasada i jej powód                            | ta specyfikacja               | `AGENTS.md`, skille i plany tylko tu linkują; strona demo jej nie powtarza   |
| miejsca i osie klocka                         | typ w `<klocek>.tsx`          | element, strona klocka, test selektorów CSS                                  |
| propsy elementu, ich wartości i domyślne      | typ i kod w `<element>.tsx`   | strona elementu, dokument w paczce                                           |
| zdanie o elemencie i o każdym propsie         | `<element>.doc.ts`            | strona, dokument w paczce, lista dla agentów                                 |
| lista filarów, klocków i elementów            | foldery na dysku              | eksport paczki, menu demo, testy                                             |
| przykład                                      | `<nazwa>.demo.tsx`            | strona, testy, zrzuty                                                        |
| wyjątek elementu (pomiar DOM, limit rozmiaru) | jego `doc.ts`, z powodem      | testy                                                                        |
| wybory wyglądu i wartości domyślne            | `theme/choices.ts`            | skrypt motywu, panel Appearance; strażnik porównuje je z selektorami filarów |
| kolejność plików CSS i filarów na stronie     | `tessera.css`                 | budowanie, menu demo; strażnik porównuje ją z folderami                      |
| decyzje właściciela                           | `docs/decisions/owner.md`     | ta specyfikacja                                                              |
| wzory pokazane na stronie elementu            | `<element>.doc.ts`            | sekcja „Inspiracja” na stronie elementu                                      |

Tabele w tej specyfikacji to umowa: test czyta je z tego pliku i porównuje z przeglądarką (liczby) albo z typami (miejsca i osie), więc nie mogą się rozejść. Liczba stoi tylko w tabeli i tylko w jednej, a zdania używają jej nazwy.

# Model

- **M1.** Są trzy piętra: filar → klocek → element. Piętro czyta tylko piętra niższe. [W]
- **M2.** Liczba, kolor i czas istnieją tylko w filarze. Klocek liczy z nich wzorem, element nie zna żadnej. [W] Wyjątek z nazwy: mnożnik progu szerokości (U2), bo zapytanie kontenera nie czyta zmiennej; test porównuje go z filarem.
- **M3.** Element nie ma własnego pliku wyglądu, bez wyjątków. [W]
- **M4.** Gdy elementowi czegoś brakuje, klocek dostaje oś albo miejsce nazwane od rzeczy, nie od elementu. Oś ma co najmniej dwóch użytkowników. Rzecz, którą rysuje jeden element (linie gałęzi drzewa, pole barw), jest miejscem klocka; ona i oś jednego użytkownika (stos toastów, dwa chwyty suwaka) stoją z powodem na jawnej liście w teście. W filarze i klocku nie ma selektora z nazwą elementu.
- **M5.** Element rozstawia swoje klocki klockiem `group`, więc w folderze elementu nie ma pliku CSS.
- **M6.** Rzecz raz zrobiona nie powstaje drugi raz. [W: „Nie rób podwójnych”] Kontrolka w środku elementu to zawsze gotowy element (Button, Menu, Calendar), nigdy drugi raz złożony klocek. Elementy, które różni tylko rola, nazwa albo jeden prop, mają jeden kod: 18 kodów niesie 63 nazwy. Import idzie w jedną stronę, bez pętli.
- **M7.** Każda zasada ma strażnika: test, regułę lintera albo typ. Zasada bez strażnika jest życzeniem, a strażnik liczy się dopiero wtedy, gdy złapał błąd wstawiony celowo.
- **M8.** Aplikacja wybiera: tryb (jasny, ciemny), akcent, rogi, rozmiar, ruch (włączony, wyłączony) i platformę (aplikacja, strona). Nic więcej, bo ma być jeden styl. [W: „jeden styl kolorystyczny, jeden styl ruchu”]

# Filary

Każdy filar ma ten sam opis: co robi, dlaczego, zasady, jak to wygląda, wzór, kto pilnuje. [W: „każdy standard opisać, co robi, dlaczego robi, jak powinien wyglądać”]

## 1. Rozmiar (`size`)

**Co robi:** z jednej liczby H liczy wysokość i wnętrze każdej kontrolki i każdego wiersza.

**Dlaczego:** gdy wszystko jest ułamkiem jednej liczby, elementy są równe same z siebie, a proporcje zostają te same w każdym stopniu. Pięć na pięć zmierzonych bibliotek (shadcn, Radix, Primer, Mantine, uiarc) ma jedną wysokość pola, przycisku i przełącznika.

- **R1.** H ma cztery stopnie: `sm`, `md`, `lg`, `xl`. Domyślny jest `md`. [W: „takie, jak jest updates daily”, czyli 32] Avatar ma jeszcze `xs`, połowę z `md`.
- **R2.** Wszystko inne jest wzorem z H:

| Nazwa         | Wzór                    | sm   | md  | lg   | xl   | Co                                                                          |
| ------------- | ----------------------- | ---- | --- | ---- | ---- | --------------------------------------------------------------------------- |
| `cell`        | H                       | 24   | 32  | 40   | 48   | komórka                                                                     |
| `inner`       | H − 2 × ⅛ H             | 18   | 24  | 30   | 36   | kafelek w torze, baton i tag w polu, tor Switcha, tooltip, awatar w wierszu |
| `second`      | H − 4 × ⅛ H             | 12   | 16  | 20   | 24   | rzecz w rzeczy: krzyżyk w tagu                                              |
| `icon`        | H − 2 × ¼ H             | 12   | 16  | 20   | 24   | ikona, znak wyboru                                                          |
| `icon-small`  | `second` − 2 × 1⁄16 H   | 8    | 12  | 14   | 18   | ikona w `second`                                                            |
| `dot`         | `icon` − 2 × ⅛ H        | 6    | 8   | 10   | 12   | kropka                                                                      |
| `tip-down`    | ¼ `icon`                | 3    | 4   | 5    | 6    | puste miejsce w polu ikony za szewronem w dół                               |
| `tip-side`    | ⅜ `icon`                | 5    | 6   | 8    | 9    | to samo za szewronem w bok                                                  |
| `rail`        | ⅛ H                     | 3    | 4   | 5    | 6    | szyna postępu, kropka kroku                                                 |
| `bar`         | H + 2 × ⅛ H             | 30   | 40  | 50   | 60   | wiersze listy, w której choć jeden trzyma kontrolkę wysokości H; toast      |
| `tall`        | 1½ H                    | 36   | 48  | 60   | 72   | Tab bar                                                                     |
| `header`      | 2 H                     | 48   | 64  | 80   | 96   | nagłówek w Frame                                                            |
| `switch`      | 1¾ `inner`              | 32   | 42  | 53   | 63   | szerokość toru Switcha                                                      |
| `thumb`       | `inner` − 2 × ⅛ `inner` | 14   | 18  | 22   | 26   | kciuk Switcha                                                               |
| `stroke`      | 3⁄28 (¼ H + 6)          | 1,29 | 1,5 | 1,71 | 1,93 | kreska ikon i ptaszka, gruba jak noga litery w `label`                      |
| `scroll`      | ¼ H                     | 6    | 8   | 10   | 12   | pasek przewijania                                                           |
| `target`      | 24 px                   | 24   | 24  | 24   | 24   | najmniejszy cel kliknięcia                                                  |
| `label-min`   | 2½ H                    | 60   | 80  | 100  | 120  | najmniejsza szerokość batona z wypełnieniem                                 |
| `slack`       | 3 px                    | 3    | 3   | 3    | 3    | o ile może drgnąć kursor, zanim klik stanie się ciągnięciem                 |
| `slack-touch` | 8 px                    | 8    | 8   | 8    | 8    | to samo dla palca                                                           |
| `touch`       | H + 8 px                | 32   | 40  | 48   | 56   | H na dotyku                                                                 |

- **R3.** Większy stopień nigdy nie daje mniejszej wartości. [W: „po to są rozmiary, żeby dostosowywać”] Filar zaokrągla każdą długość poza kreską do piksela ekranu, więc nic nie rozmywa się także przy skali 125 i 150 % (monitor właściciela ma 125 %). Rzecz pośrodku innej to jej rozmiar minus dwa zaokrąglone marginesy, dlatego kafelek, ikona, kropka i kciuk stoją zawsze dokładnie pośrodku. [W: „kółko w radio jest krzywe”]
- **R4.** Element jednoliniowy ma na zewnątrz dokładnie H (wiersz listy z kontrolką `bar`, Z8): baton, pole, lista rozwijana, przełącznik, zakładki, pasek narzędzi, suwak, wiersz listy, menu i tabeli, nagłówek grupy. Krawędź leży w środku. [W] W rzędzie równa się kontrolka: nazwa pola stoi nad rzędem, podpowiedź pod nim, a rzecz po polu z nazwą (baton, znak, etykieta) stoi na linii jego kontrolki. Rzecz na końcu nazwy stoi na jej linii i nie przesuwa kontrolki.
- **R5.** Wiersz z dwiema liniami to linia nazwy, zaraz pod nią linia opisu i `gap` z góry i z dołu. Awatar i obraz mają w nim H, a w wierszu jednoliniowym `inner`.
- **R6.** Etykieta (Badge, Tag, Kbd, licznik) ma wysokość linii `body`, a w tekście `caption` jego linii, także w polu, w wierszu i obok tytułu, więc niczego nie rozpycha. Tag z krzyżykiem w polu jest kontrolką i ma `inner`.
- **R7.** Rozmiar ustawia tylko kontener: motyw, Group i powierzchnia. Kontrolka nie ma propa `size`. [W: „Nie może być, że jeden baton jest większy, drugi jest mniejszy”] Własny rozmiar mają tylko rzeczy, które nie trzymają rzędu: Avatar, Picture, Icon, Spinner.
- **R8.** Na dotyku (`pointer: coarse`) H to `touch`, a tekst do pisania nie jest mniejszy niż w `md` na dotyku, bo iPhone powiększa stronę po wejściu w mniejszy.
- **R9.** Żaden cel nie jest mniejszy niż `target`. [W: przy dotyku; WCAG 2.5.8] Znak z napisem jest klikalny w całej komórce, a mniejszy znak ma niewidoczne pole trafienia. Kafelek z samą ikoną jest tak szeroki, żeby razem ze szczeliną miał `target`. Wyjątki z nazwy: link w zdaniu i tekst pisany w miejscu (Inline edit), bo wysokość daje im linia tekstu, jak w WCAG, oraz para strzałek w Number field, bo to samo robią pisanie, klawisze i ciągnięcie. Po znaku, z napisem albo bez, w rzędzie jest `stack`, bo napis znaku nie ma brzegu i przy `near` zlewał się z następnym.
- **R10.** Sama ikona to kwadrat H × H. Baton z wypełnieniem ma co najmniej `label-min`, ale nigdy więcej niż rodzic; w torze, w polu i z ikoną na końcu ma szerokość treści, a gdzie indziej wyłącza to `hug`. Baton `ghost` ma szerokość treści. Kafelki jednego toru są równe, chyba że tor ma `share="content"`. [W]
- **R11.** W batonie szerszym niż jego treść ikona i napis stoją razem pośrodku, a ikona na końcu przy końcu.

**Jak to wygląda:** baton, pole, lista rozwijana i przełącznik w jednym rzędzie mają jedną górną i jedną dolną krawędź, a ich napisy stoją na jednej linii, w każdym stopniu.

**Wzór:** skala Radix Themes (24, 32, 40, 48).

**Kto pilnuje:** test umowy (tabela) i `fit.spec`: wszystkie elementy jednoliniowe w jednym rzędzie, każda para, każdy stopień, każde rogi, dotyk, prawdziwa skala 100, 125 i 150 %. Wysokość: różnica 0 px. Środek liter: do 0,5 px, a przy 150 % do 0,7, bo Chromium gubi tam pół piksela nad literą.

## 2. Zgranie (`fit`)

**Co robi:** mówi, gdzie elementy stoją względem siebie: obok, jeden w drugim i jeden pod drugim.

**Dlaczego:** [W] „Ten filar nie ma być tylko do paddingów. Ma się dostosować do tego, jak te elementy ze sobą współgrają”. Równa wysokość nie wystarczy, gdy odstęp i krawędź wybiera każdy element sam.

- **Z1.** Każdy odstęp ma jedno znaczenie. Rzeczy, które należą do siebie, stoją bliżej niż obce:

| Odstęp    | Wzór    | sm  | md  | lg  | xl  | Między czym                                                                                                                         |
| --------- | ------- | --- | --- | --- | --- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `seam`    | 2 px    | 2   | 2   | 2   | 2   | kafelki jednego toru, wiersze jednej listy [W], sklejone batony                                                                     |
| `inset`   | ⅛ H     | 3   | 4   | 5   | 6   | brzeg toru, pola i okienka a komórka w środku; tytuł i jego opis                                                                    |
| `gap`     | ¼ H − 2 | 4   | 6   | 8   | 10  | ikona i napis; nazwa pola, pole i podpowiedź; brzeg wiersza dwuliniowego                                                            |
| `near`    | ¼ H     | 6   | 8   | 10  | 12  | osobne kontrolki w rzędzie, akcje, panele; brzeg etykiety a jej napis; okienko a rzecz, która je otwiera, i brzeg okna przeglądarki |
| `stack`   | ½ H     | 12  | 16  | 20  | 24  | wiersze ustawień, akapity, napis i skrót w wierszu, znak i następna rzecz w rzędzie                                                 |
| `section` | H + 8   | 32  | 40  | 48  | 56  | sekcje strony                                                                                                                       |

- **Z2. Bok komórki i powierzchni** zależy od rogu (liczby dla `md`):

| Bok   | Wzór        | full | lg  | md  | sm  | none | Co                                                                                                    |
| ----- | ----------- | ---- | --- | --- | --- | ---- | ----------------------------------------------------------------------------------------------------- |
| S     | ⅜ H + ¼ r   | 16   | 15  | 14  | 13  | 12   | brzeg komórki a pierwsza rzecz                                                                        |
| `pad` | `inset` + S | 20   | 19  | 18  | 17  | 16   | brzeg powierzchni a treść; części powierzchni między sobą [W: „za małe paddingi pomiędzy elementami”] |

- **Z3. W komórce:** pierwsza rzecz, napis, ikona albo znak, stoi S od brzegu. Napis po ikonie stoi `gap` za nią. Na końcu napis, etykieta i kontrolka stoją S od drugiego brzegu, a ikona pośrodku kwadratu H. Szewron w wierszu i w polu ma na S swoje ostrze, więc kończy się tam, gdzie skróty i linie; w batonie stoi jak każda ikona. W polu etykieta na końcu stoi `gap` od brzegu, bo tyle samo ma z góry i z dołu. Baton i kafelek mają przy ikonie mniejszy bok, z przodu i z tyłu ten sam: S − `gap`, ale nie mniej, niż ma ikona pośrodku kwadratu H, bo ikona jest lżejsza od napisu i przy równych bokach baton wygląda na przesunięty. Powód ¼ r w Z2: łuk zabiera napisowi (1 − π/4) promienia, czyli prawie ćwierć ([Haz](https://x.com/diegohaz/status/2126399656791822658)); jest to też jedyny wzór, przy którym zgadza się Z5.
- **Z4. Jeden rząd:** wszystko ma H, litery stoją na jednej linii, między osobnymi kontrolkami jest `near`. [W]
- **Z5. Jeden w drugim:** to, co stoi w torze albo w polu, stoi `inset` od górnej, dolnej i bocznej krawędzi, a jego bok to bok miejsca minus `inset`, nigdy wzór z własnej wysokości. Dlatego napis w kafelku stoi od brzegu toru dokładnie tak daleko jak napis batona od brzegu batona, na dowolną głębokość. Tagi i inne rzeczy obok siebie w polu dzieli `inset`.
- **Z6. Linia treści:** przez powierzchnię idzie jedna pionowa linia z lewej i jedna z prawej, `pad` od brzegu. Stoją na niej tytuł, opis, pole, nagłówek grupy, komórka tabeli i pierwsza rzecz każdego wiersza. Górę i dół liczy się od liter, a w wierszu ze znakiem od znaku, więc są równe bokom. [W: „by było symetrycznie do kontenera i średnicy zaokrąglenia”] Akcja i krzyżyk w nagłówku stoją środkiem na środku liter tytułu: krzyżyk tak samo daleko od boku jak od góry, a akcja z tłem kończy się na linii treści; akcja bez tła wystaje o S, a sama ikona stoi jak krzyżyk. W nagłówku karty stoi `ghost`, sama ikona albo etykieta; pełny baton należy do akcji na dole, bo w rogu ma 10 od góry, a 20 od boku.
- **Z7. Komórka bez tła** wystaje poza linię treści o S, więc jej tło po najechaniu stoi `inset` od brzegu powierzchni, a napis zostaje na linii. Dotyczy listy oraz batona `ghost`, który stoi wprost w kolumnie albo na początku lub na końcu rzędu stojącego wprost w kolumnie, także gdy ten skraj jest osobnym rzędem; w środku rzędu `ghost` stoi jak każdy inny, a w akcjach ułożonych jedna pod drugą nie wystaje. Pierwsza akcja alertu, gdy jest `ghost`, ma napis na linii jego tekstu. Lista na początku i na końcu powierzchni wystaje tak samo w górę i w dół, więc okienko z samą listą ma `inset` z każdej strony. Na powierzchni bez tytułu krzyżyk stoi `inset` od góry i od boku.
- **Z8. Jedna lista:** gdy choć jeden wiersz ma ikonę albo znak, napisy wszystkich wierszy zaczynają się w tym samym miejscu. Gdy żaden nie ma, stoją na linii treści. Znak wyboru w wierszu to ten sam ptaszek co w Checkboxie, także gdy wybór jest jeden, i stoi w miejscu ikony, przed napisem. [W] Wiersz, który można zaznaczyć, trzyma to miejsce zawsze, bo inaczej pierwsze zaznaczenie przesunęłoby wszystkie napisy. Wszystkie jednoliniowe wiersze jednej listy mają tę samą wysokość: `bar`, gdy choć jeden trzyma kontrolkę wysokości H, inaczej H; Switch i znak mieszczą się w H. Nagłówek grupy ma H, a jego napis stoi przy dole, `inset` od brzegu, więc jest bliżej swoich wierszy niż cudzych.
- **Z9. Formularz:** każdy wiersz ma co najmniej H, także z checkboxem albo Switchem, więc odległości są równe. Pola z nazwą obok mają wspólną kolumnę nazw, więc wszystkie zaczynają się na jednej linii i kończą na linii treści; wartość suwaka i postępu stoi wtedy przy końcu kolumny nazw, więc każdy tor ma tę samą długość. W Form (dane wysyłane razem) pod każdą kontrolką jest wolna linia na podpowiedź albo błąd, wliczona w odstęp: `gap`, linia, `near`; po ostatnim polu samo `gap` i linia. Znaki pod jedną nazwą (Fieldset, grupa radia) to jedna kontrolka: ich wiersze dzieli `seam`, a wolna linia jest jedna, pod ostatnim. Ustawienia zapisywane od razu to Group z `stack` i wolnej linii nie mają.
- **Z10. Akcje** stoją przy prawej krawędzi, najważniejsza ostatnia. Poniżej progu `side` stoją jedna pod drugą na całą szerokość. Każdy rząd zawija się, zanim utnie jakikolwiek napis, a to, co się zawinęło, zostaje przy swojej krawędzi; wielokropek dostaje tylko baton, który nie mieści się w linii sam.
- **Z11.** Dwie osobne kontrolki nigdy się nie stykają. [W] Albo dzieli je `near`, albo należą do jednego toru, jednej listy albo jednej grupy znaków i dzieli je `seam`, albo stoją w jednym polu i dzieli je `inset`. Szczelina w torze i liście należy do sąsiada, więc podświetlenie nie mruga, a klik nie wpada w pustkę ([Haz](https://x.com/diegohaz/status/2129995311670051095)). Wyjątek z nazwy: para strzałek w Number field dzieli się bez szczeliny, bo nie ma na nią piksela.
- **Z12.** Nic nie wychodzi poza rodzica. [W] Długi napis urywa się wielokropkiem i pokazuje całość pod kursorem, a na dotyku po przytrzymaniu; akapit łamie słowo w dowolnym miejscu; tor się przewija. Tooltip nigdy nie jest ucięty. [W]
- **Z13.** Nic nie rusza się pod ręką. [W: „To skacze”] Po żadnej akcji kontrolka pod kursorem ani jej sąsiedzi nie zmieniają miejsca, chyba że to jest właśnie skutek akcji (rozwinięcie, przeciągnięcie) albo komunikat błędu jest dłuższy niż jedna linia. Zmieniające się słowo i liczba mają zarezerwowane miejsce na najdłuższą wartość.

**Jak to wygląda:** przez kartę z tytułem, polami, listą z ikonami i akcjami da się przeciągnąć jedną pionową linię z lewej i jedną z prawej, i dotyka ona każdej części.

**Wzór:** Linear (ikony i nagłówki grup w kolumnie bocznej na jednej linii).

**Kto pilnuje:** `fit.spec` (rząd, kolumna, zagnieżdżenie, linia treści), `edges.spec` (ramka 320 i 120 px), `still.spec` (po każdej akcji sąsiedzi stoją), `near.spec` (na każdym przykładzie i ekranie dwie osobne kontrolki poza jednym torem i jednym polem nie stoją bliżej niż `near`), linter `no-touching-controls` w jednym pliku.

## 3. Kształt (`shape`)

**Co robi:** liczy każdy róg z jednego wyboru „rogi”.

**Dlaczego:** [W] „Tak powinny zaokrąglenia wszędzie działać […] zrobione matematycznie, kółka”. Gdy róg wewnętrzny nie ma wspólnego środka z zewnętrznym, szczelina między nimi jest w rogu grubsza niż na boku.

- **K1.** Rogi mają pięć stopni, każdy to część wysokości k. Domyślny jest `full`, prawdziwa kapsuła. [W]
- **K2.** Wszystkie rogi biblioteki (liczby dla `md`):

| Róg       | Wzór                                         | full | lg   | md   | sm  | none | Gdzie                                   |
| --------- | -------------------------------------------- | ---- | ---- | ---- | --- | ---- | --------------------------------------- |
| k         |                                              | ½    | 5⁄16 | 3⁄16 | ⅛   | 0    | część wysokości                         |
| `cell`    | r = k · H                                    | 16   | 10   | 6    | 4   | 0    | komórka, także pole na wiele linii      |
| `inner`   | max(r − `inset`, ½ r)                        | 12   | 6    | 3    | 2   | 0    | komórka w komórce                       |
| `surface` | R = r + min(`inset`, r)                      | 20   | 14   | 10   | 8   | 0    | powierzchnia, także w innej powierzchni |
| `picture` | max(R − `pad`, ½ R)                          | 10   | 7    | 5    | 4   | 0    | obraz na linii treści powierzchni       |
| `joint`   | min(`inset`, r)                              | 4    | 4    | 4    | 4   | 0    | styk sklejonych komórek                 |
| `mark`    | min(k, 5⁄16) · `icon`                        | 5    | 5    | 3    | 2   | 0    | Checkbox                                |
| `label`   | k · linia `body`                             | 10   | 6    | 4    | 3   | 0    | Badge, Tag, licznik                     |
| `key`     | min(k, 5⁄16) · jak wyżej; w obu linia `body` | 6    | 6    | 4    | 3   | 0    | Kbd                                     |
| `ring`    | r + `away`, 0 przy 0                         | 18   | 12   | 8    | 6   | 0    | wewnętrzny brzeg pierścienia fokusu     |
| `curve`   |                                              | 1    | 1,6  | 1    | 1   | 1    | mnożnik promienia w krzywej squircle    |

- **K3.** Zawsze koło: Radio, kropka, awatar osoby, próbka koloru, spinner. Zawsze kapsuła: Switch. [W]
- **K4.** Przy `full` każdy róg jest łukiem koła, bo tylko wtedy okienko pasuje do kapsuły w środku. Przy `lg` róg ma krzywą squircle tam, gdzie przeglądarka ją zna, z promieniem × `curve` (najwyżej ½ wysokości), żeby wyglądał tak samo duży. [W: squircle] Przy `md` i `sm` zostaje łuk, bo w tak małym rogu krzywej nie widać, a Chromium rysuje ją schodkami.
- **K5.** Obraz odległy od brzegu powierzchni mniej niż o `pad` ma róg R minus ta odległość, ale nie mniej niż ½ R. Sklejone elementy mają na zewnątrz r, a w styku `joint`: robi to klocek toru sam. [W: „automatyczne łączenia”]
- **K6.** Zakładka teczkowa i jej wklęsła stopka mają promień r. Gdy do brzegu arkusza jest mniej niż dwa promienie, stopka ma pół szczeliny, a róg arkusza resztę ([Haz 1](https://x.com/diegohaz/status/2129685221671113043), [Haz 2](https://x.com/diegohaz/status/2122014119511703753)). Zakładka i arkusz mają jeden wspólny cień i krawędź, bez linii między nimi. Pierwsza zakładka ma bok `pad`, więc jej napis stoi na linii treści arkusza. [W]
- **K7.** Wycięcie wokół znaku ma wspólny środek ze znakiem i promień większy o `seam`.
- **K8.** Linia i krawędź mają jeden piksel ekranu przy każdej skali.

**Jak to wygląda:** przy `full` szczelina między torem a kafelkiem i między okienkiem a wierszem ma tę samą grubość na boku i w rogu.

**Wzór:** posty Haza z obliczeniami rogów.

**Kto pilnuje:** test umowy; `fit.spec`: przy `full` szczelina w rogu i na boku różni się o najwyżej 0,5 px, przy `lg` o 0,8 px; przy pozostałych róg z definicji jest grubszy, więc liczy się zgodność ze wzorem.

## 4. Pismo (`type`)

**Co robi:** daje role tekstu. Element wybiera rolę, nigdy wielkość.

**Dlaczego:** gdy każdy element dobiera wielkość sam, ten sam opis ma w dwóch miejscach dwie wielkości. Role rosną z H, bo inaczej w dużym stopniu tytuł karty jest mniejszy od tekstu pod nim.

- **P1.** Role (wielkość / linia w px):

| Rola      | Wzór                        | sm      | md      | lg      | xl      | Grubość | Gdzie                                                                                           |
| --------- | --------------------------- | ------- | ------- | ------- | ------- | ------- | ----------------------------------------------------------------------------------------------- |
| `label`   | ¼ H + 6                     | 12 / 16 | 14 / 20 | 16 / 24 | 18 / 28 | 500     | napis kontrolki, nazwa pola, tytuł toasta                                                       |
| `body`    | ¼ H + 6                     | 12 / 16 | 14 / 20 | 16 / 24 | 18 / 28 | 400     | tekst, wartość pola, wiersz listy, opis na karcie i w oknie                                     |
| `caption` | `label` − 2, od 12          | 12 / 16 | 12 / 16 | 14 / 20 | 16 / 24 | 400     | opis w wierszu i w toaście, podpowiedź, błąd, skrót, czas, Badge, Kbd, tooltip, nagłówek tabeli |
| `group`   | jak `caption`, wersaliki    | 12 / 16 | 12 / 16 | 14 / 20 | 16 / 24 | 500     | nagłówek grupy w liście, cichy [W]                                                              |
| `code`    | `label` − 1, od 12          | 12 / 16 | 13 / 20 | 15 / 24 | 17 / 28 | 350     | kod; przy 400 noga litery jest o ćwierć grubsza niż w Interze                                   |
| `title`   | `label` + 2                 | 14 / 20 | 16 / 24 | 18 / 28 | 20 / 28 | 600     | karta, okno                                                                                     |
| `lead`    | `label` + 2                 | 14 / 20 | 16 / 24 | 18 / 28 | 20 / 28 | 400     | zdanie pod tytułem strony                                                                       |
| `heading` | ½ H + 4                     | 16 / 24 | 20 / 28 | 24 / 32 | 28 / 36 | 600     | sekcja w aplikacji                                                                              |
| `display` | ¾ H + 4                     | 22 / 30 | 28 / 36 | 34 / 42 | 40 / 48 | 600     | tytuł strony, sekcja strony internetowej                                                        |
| `hero`    | 36 do 56 z szerokością okna |         |         |         |         | 600     | raz na stronie internetowej [W]; co najmniej 1¼ `display`, bo na telefonie były równe           |

- **P2.** Linię i odstęp liter liczą wzory. Linia napisu kontrolki zostawia nad sobą i pod sobą tyle samo pełnych pikseli ekranu, więc przy 125 % ma w `md` 19,2 zamiast 20: z resztą nieparzystą litery stały o pół piksela za nisko.

| Co                                     | Wzór                                     |
| -------------------------------------- | ---------------------------------------- |
| linia do 18 px                         | 2 × wielkość − 8                         |
| linia powyżej 18 px                    | wielkość + 8                             |
| linia `hero`                           | 1,08 × wielkość                          |
| linia `code`                           | linia tekstu, w którym stoi              |
| odstęp liter w em (wzór autora Intera) | −0,0223 + 0,185 · e^(−0,1745 · wielkość) |
| odstęp liter wersalików w em           | +0,05                                    |

- **P3.** Mniej ważny tekst jest cichszy kolorem, a dopiero potem mniejszy. Wybór nie zmienia grubości, więc napis się nie rusza.
- **P4.** Przycięte do liter są: napis, który stoi w komórce sam, oraz góra pierwszej i dół ostatniej linii powierzchni; przycięcie jest zaokrąglone do piksela ekranu. Teksty jeden pod drugim zachowują pełne linie, a odstęp z Z1 liczy się między liniami, więc ogonki nie dotykają liter pod spodem. Tekst do pisania stoi na tej samej linii co napis batona.

| Litera     | Wartość | Co                                                                                                                                          |
| ---------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `cap`      | 0,727   | wysokość wersalika Intera jako część wielkości pisma, do środka tytułu                                                                      |
| `ascent`   | 0,96875 | wysokość kroju nad linią; z `descent` mówi, kiedy Chromium stawia tekst w polu o piksel niżej niż napis obok, i o tyle go podnosi           |
| `descent`  | 0,2412  | głębokość kroju pod linią                                                                                                                   |
| `initials` | 0,375   | inicjały jako część wysokości awatara: dwie najszersze litery mieszczą się w kole; w `xs` stoi jedna litera i ma 0,5625, bo dwie miały 6 px |
| `rows`     | 3       | najmniej linii, które widać w polu na wiele linii                                                                                           |
| `tab`      | 2       | wcięcie w kodzie                                                                                                                            |

- **P5.** Liczby, które się zmieniają albo stoją w kolumnie, mają cyfry równej szerokości i zmieniają się od razu. [W: „dla liczb ma być normalnie”]
- **P6.** Kroje to Inter (plik `wght`) i Cascadia Code, dołączone do paczki. [W]
- **P7.** Jasne litery są o 50 cieńsze od swojej roli, bo ekran je pogrubia, a ciemne na jasnej płytce w ciemnym trybie o 50 grubsze, bo płytka je podjada. Przy jednej grubości różnią się o 30 % tuszu i w ciemnym główny baton wygląda na najsłabszy. Napis na akcencie liczy się od swojego koloru, tak samo jak na tuszu:

| Grubość        | Jasny | Ciemny | Co             |
| -------------- | ----- | ------ | -------------- |
| `grade`        | 0     | −50    | każdy tekst    |
| `grade-on-ink` | −50   | 50     | napis na tuszu |

**Jak to wygląda:** na rozmytym zrzucie widać kolejność: tytuł, treść, opis.

**Wzór:** Vercel Geist i skala autora Intera.

**Kto pilnuje:** test umowy, kontrakt źródeł (wielkość pisma tylko z roli), odstępy WCAG 1.4.12.

## 5. Barwa (`color`)

**Co robi:** daje role koloru. Element zna rolę („tusz”, „wypełnienie”), nigdy kolor.

**Dlaczego:** tryb i akcent zmieniają się w jednym miejscu, a każda para tekst–tło ma policzony kontrast.

- **B1.** Podstawa jest biało-czarna: główny baton jest czarny na jasnym i jasny na ciemnym. [W]
- **B2.** Role:

| Rola          | Jasny           | Ciemny         | Co                                                                                                       |
| ------------- | --------------- | -------------- | -------------------------------------------------------------------------------------------------------- |
| `ink`         | #141417         | #f2f2f2        | tusz: treść, ikony, główny baton, włączony znak                                                          |
| `quiet`       | #60606a         | #b4b4b4        | opis, podpowiedź, skrót, wartość pusta, ikona pola, krzyżyk etykiety, napis i ikona niewybranego kafelka |
| `on-ink`      | #ffffff         | #141414        | napis na tuszu                                                                                           |
| `accent`      | tusz            | tusz           | główny baton, włączony znak, postęp; tusz albo barwa z B6                                                |
| `on-accent`   | `on-ink`        | `on-ink`       | napis na akcencie, według B6                                                                             |
| `line`        | #e1e1e6         | 7 % bieli      | linia między treścią                                                                                     |
| `mark-edge`   | 50 % tuszu      | 42 % bieli     | krawędź pustego znaku (Checkbox, Radio)                                                                  |
| `fill-edge`   | brak            | 6 % bieli      | krawędź każdego wypełnienia, w każdym stanie                                                             |
| `success`     | #1b9247         | #52d678        | znak sukcesu                                                                                             |
| `warning`     | #db640e         | #ffbf4b        | znak ostrzeżenia                                                                                         |
| `info`        | #256fde         | #59a4ff        | znak informacji                                                                                          |
| `danger`      | #ad2626         | #ff7a7a        | znak, napis i płytka błędu i rzeczy niszczącej                                                           |
| `danger-edge` | brak            | 24 % czerwieni | krawędź czerwonej płytki, zamiast `fill-edge`                                                            |
| `error-edge`  | 100 % czerwieni | 24 % czerwieni | krawędź pola i toru z błędem, dopóki nie ma tam fokusu                                                   |
| `selection`   | 18 % tuszu      | 18 % tuszu     | tło zaznaczonego tekstu; litery zostają w swoim kolorze                                                  |
| `thin-edge`   | brak            | brak           | krawędź rzeczy cienkiej (B3); widać ją tylko w wymuszonych kolorach                                      |
| `knob`        | #ffffff         | #f2f2f2        | kciuk Switcha; `on-ink` tylko na włączonym w tuszu                                                       |
| `knob-off`    | #ffffff         | 40 % tuszu     | kciuk nieaktywnego Switcha, gdy jest wyłączony                                                           |
| `on-chosen`   | tusz            | tusz           | napis wybranego kafelka i wiersza; w wymuszonych kolorach systemowy                                      |
| `series-1`    | akcent          | akcent         | pierwsza seria wykresu i część miernika                                                                  |
| `series-2`    | 70 % tuszu      | 70 % tuszu     | druga; więcej niż trzy to osobny wykres                                                                  |
| `series-3`    | 50 % tuszu      | 50 % tuszu     | trzecia                                                                                                  |

- **B3.** Wypełnienie (pole, tor, baton `soft`, powierzchnia `flat`, Badge, Kbd) to krok 1 drabinki stanów (S1), a rzecz cienka (szyna, tor wyłączonego Switcha, szkielet) krok 3. Wypełnienie jest jedno i ma krycie, więc na każdym podłożu odcina się tak samo. Powód: trzy podobne szarości obok siebie wyglądają na pomyłkę. W tooltipie, który sam jest w tuszu, cichy tekst i wypełnienie mają kolory przeciwnego trybu.
- **B4.** Tekst ma dwa stopnie: tusz i cichy. Progi, które liczy test na każdym podłożu, na którym rola może stać:

| Para                                      | Próg                               |
| ----------------------------------------- | ---------------------------------- |
| tusz                                      | APCA Lc 75                         |
| cichy                                     | 4,5 : 1 i APCA Lc 55               |
| czerwony napis                            | 4,5 : 1, w chwili wciśnięcia 4 : 1 |
| pierścień, krawędź znaku i pola z fokusem | 3 : 1                              |
| najechanie i wybór                        | 0,028 jasności OKLab               |
| wciśnięcie                                | 0,02 jasności OKLab                |
| sąsiednie poziomy w ciemnym               | 0,02 jasności OKLab albo krawędź   |
| akcent, na którym napis jest biały        | jasność OKLCH poniżej 0,75         |
| każdy akcent poza czernią, także własny   | jasność OKLCH od 0,55 do 0,82      |

- **B5.** Akcent tylko wypełnia: główny baton, włączony znak, postęp. Suwaka nie wypełnia. [W: „akcent strasznie dużo zabiera”] Litery, linie, pierścień i wybór są w tuszu, więc biblioteka jest czytelna przy każdym akcencie; samej barwy akcentu nie przyciemnia się dla WCAG. [W: „żywe kolory przed WCAG”]
- **B6.** Akcentów jest dwadzieścia: czerń i dziewiętnaście barw z palety Tailwind 4 (stopień 500: siedemnaście barwnych, `slate` i `zinc`), do tego własny. [W: „Ja chcę mieć dużo kolorów do wybrania”] Napis na akcencie jest biały, a tylko na bardzo jasnym ciemny. [W: „białe lepiej wygląda”] Wybiera go jeden wzór w filarze, więc działa też dla własnego.
- **B7.** Status niesie znak: kropka albo ikona, zawsze ta sama (`circle-check`, `triangle-alert`, `info`, `circle-alert`). Napis jest w tuszu, tło to zwykłe wypełnienie. [W: czerwony „wypala oczy”, Badge „radioaktywne”] Wyjątkiem jest błąd i rzecz niszcząca: czerwony napis na płytce. Pełnego czerwonego batona nie ma.
- **B8.** Tryb jasny zostaje: „White jest, myślę, że poprawnie zrobiony”. [W] Tryb ciemny to wierne przełożenie uiarc.dev w wersji z 21.12, którą właściciel wskazał jako wzór strony. [W: „Nie wymyślaj tego samoistnie, tylko szukaj w internecie”] Pomiar i porównanie trzech wzorów: `docs/research/dark.md`.
- **B9.** Fragment strony może mieć własny tryb i akcent; tekst, tło i cień idą wtedy za nim razem. Tryb daje tylko powierzchnia z kryjącym tłem, nigdy `flat`, bo tekst musi mieć pod sobą tło tego samego trybu; akcent daje także Group. [W: „tekst się nie zmienia, bo jest ustawiony na light mode”]
- **B10.** W wymuszonych kolorach Windows filary podają kolory systemu: wypełnienie, rzecz cienka i powierzchnia dostają krawędź w kolorze tekstu, a wybór, główny baton i włączony znak tło zaznaczenia. Klocek nic o tym nie wie.
- **B11.** Składnia kodu ma barwy GitHuba:

| Składnia   | Jasny   | Ciemny  |
| ---------- | ------- | ------- |
| `keyword`  | #cf222e | #ff7b72 |
| `string`   | #0a3069 | #a5d6ff |
| `constant` | #0550ae | #79c0ff |
| `function` | #8250df | #d2a8ff |
| `comment`  | #59636e | #9198a1 |

**Jak to wygląda:** cały ekran jest szary, czarny i biały; barwa jest tylko tam, gdzie coś znaczy.

**Wzór:** uiarc.dev (ciemny), dzisiejszy jasny.

**Kto pilnuje:** `colors.spec` liczy każdą parę w każdym trybie i akcencie z kolorów, które oddała przeglądarka; css-layers: kolor stoi tylko w `color.css`.

## 6. Głębia (`depth`)

**Co robi:** mówi, co leży wyżej.

**Dlaczego:** [W] „bez borders wygląda lepiej w dużych układach”. Bez ramek tylko jasność, cień i włosowa krawędź mówią, gdzie kończy się powierzchnia.

- **G1.** Poziomy:

| Poziom   | Jasny                                                    | Ciemny                                            | Co                                                                 |
| -------- | -------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------ |
| `page`   | #fafafb                                                  | #141414                                           | strona                                                             |
| `canvas` | #f6f6f8                                                  | #242424                                           | obszar pracy: płótno, scena                                        |
| `card`   | #ffffff, cień 0 1 2 / 8 % i 0 2 8 / 6 %                  | #191919, krawędź 7 % bieli                        | karta, panel                                                       |
| `tile`   | #ffffff, cień 0 1 2 / 10 % i 0 2 6 / 5 %                 | 10 % bieli, światło u góry 6 %, cień 0 1 2 / 40 % | wybrany kafelek toru                                               |
| `raised` | #ffffff, cień 0 0 2 / 18 % i 0 1 2 / 10 % i 0 2 6 / 5 %  | 10 % bieli, światło u góry 6 %, cień 0 1 2 / 40 % | podniesiony baton; stoi też na białej karcie, więc ma cień dookoła |
| `popup`  | #ffffff, cień 0 0 2 / 12 % i 0 1 3 / 8 % i 0 4 16 / 10 % | #1f1f1f, krawędź 7 %, cień 0 10 28 −8 / 45 %      | okienko, rzecz w ręku; jak `raised` ma cień dookoła                |
| `window` | #ffffff, cień 0 4 12 / 8 % i 0 16 48 / 16 %              | #1f1f1f, krawędź 7 %, cień 0 18 44 −10 / 60 %     | okno                                                               |
| `scrim`  | czerń 18 %                                               | czerń 50 %                                        | zasłona pod oknem                                                  |

- **G2.** Powierzchni nie obwodzi ramka. [W] Krawędź w ciemnym to część głębi: cienia na czerni nie widać, więc tę samą pracę robi światło na brzegu. W jasnym jej nie ma. Linia dzieli tylko treść w jednej powierzchni.
- **G3.** Światło pada z góry, więc cień ma zawsze przesunięcie w dół.
- **G4.** Wybór ma trzy postacie i każda swój powód. W szarym torze, gdzie zawsze coś jest wybrane: wypukły kafelek z cieniem, bez obrysu. [W] W torze bez szarego tła, w liście i wśród narzędzi: krok drabinki stanów, bo biały kafelek na białym by zniknął. Wartość w siatce (dzień): pełny tusz. Zakładka teczkowa ma kolor arkusza (K6). Kreski akcentu z boku nie ma nigdy. [W]
- **G5.** Nad przewijaną treścią i obrazem nic nie leży na samym wypełnieniu, bo treść by prześwitywała. Tor pływa tam na poziomie `popup`, a `tile` w ciemnym jest kolorem kryjącym, policzonym z podłoża. Rzecz przyklejona na całą szerokość ma kryjące tło podłoża i linię od strony treści. Rzecz, która pływa przy brzegu (Selection bar, Affix, a toast według U10), stoi `near` od niego albo od paska, który już tam jest. Margines bezpieczny telefonu omija każda z nich, a tło paska go wypełnia.

**Jak to wygląda:** kartę widać na stronie, okienko nad kartą i okno nad wszystkim, w obu trybach, bez żadnej ramki.

**Wzór:** uiarc.dev w ciemnym, dzisiejsze cienie w jasnym.

**Kto pilnuje:** `colors.spec` (sąsiednie poziomy), css-layers (cień i krawędź tylko z filaru).

## 7. Stany (`state`)

**Co robi:** pokazuje, co się dzieje z elementem, tak samo we wszystkich.

**Dlaczego:** gdy każdy element ma własny hover, użytkownik uczy się każdego od nowa.

- **S1.** Wszystkie stany to jedna drabinka:

| Krok          | Jasny         | Ciemny         | Co                                                                                                                     |
| ------------- | ------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `1`           | 6 % tuszu     | 4,3 % bieli    | wypełnienie                                                                                                            |
| `2`           | 11 % tuszu    | 8 % bieli      | o jeden mocniej                                                                                                        |
| `3`           | 16 % tuszu    | 12 % bieli     | o dwa mocniej                                                                                                          |
| `danger-1`    | 6 % czerwieni | 12 % czerwieni | płytka czerwona                                                                                                        |
| `danger-2`    | 12 %          | 18 %           | o jeden mocniej                                                                                                        |
| `danger-3`    | 18 %          | 22 %           | o dwa mocniej                                                                                                          |
| `full-hover`  | 11 %          | 11 %           | domieszka na pełnym wypełnieniu pod kursorem, przeciwna do napisu; bieli na jasnym akcencie dwa razy tyle              |
| `full-press`  | 18 %          | 18 %           | domieszka na pełnym wypełnieniu wciśniętym, tak samo; przy 16 % żółty ciemniał o mniej niż próg z B4                   |
| `press-scale` | 0,97          | 0,97           | ugięcie                                                                                                                |
| `press-rest`  | 0,99999       | 0,99999        | skala każdej komórki, tekstu i inicjałów w spoczynku; bez niej litery skaczą przy wciśnięciu i różnią się wygładzeniem |
| `muted`       | 40 % tuszu    | 40 % tuszu     | napis i znak nieaktywny                                                                                                |

| Co                                           | Spoczynek | Pod kursorem       | Wciśnięty              | Wybrany albo włączony |
| -------------------------------------------- | --------- | ------------------ | ---------------------- | --------------------- |
| bez wypełnienia: `ghost`, wiersz, pusty znak | nic       | krok 1             | krok 2                 | krok 2, kryjący       |
| tor wyłączonego Switcha                      | krok 3    | domieszka tuszu    | domieszka tuszu        |                       |
| z wypełnieniem: `soft`, pole, karta wyboru   | krok 1    | krok 2             | krok 3, pole bez zmian | krok 3, kryjący       |
| kafelek w szarym torze                       | nic       | krok 1             | krok 2                 | poziom `tile`         |
| `raised`                                     | `raised`  | `raised` i krok 1  | `raised` i krok 2      |                       |
| pełny tusz                                   | tusz      | domieszka `on-ink` | domieszka `on-ink`     |                       |
| pełny akcent z białym napisem                | akcent    | domieszka czerni   | domieszka czerni       |                       |
| pełny akcent z ciemnym napisem               | akcent    | domieszka bieli    | domieszka bieli        |                       |

- **S2.** Czerwień zmienia barwę kroków, nie ich liczbę: `soft` ma płytkę zawsze, `ghost` i wiersz dopiero pod kursorem, a napis jest czerwony zawsze. Opis i skrót obok niego są ciche, jak wszędzie.
- **S3.** Hover jest zawsze słabszy od wyboru i jedzie pod nim. [W] Wybór jest kolorem kryjącym, policzonym z podłoża, więc przejeżdżający hover go nie przyciemnia. Hover pojawia się od razu i gaśnie w czasie `out`; wiersz bez jadącego podświetlenia gaśnie od razu. [W] Hover elementu z tonem ma jego ton. [W] Rzecz, która po kliknięciu nic nie robi (Badge, Tag, Kbd), pod kursorem stoi. Na dotyku hovera nie ma, a dotknięty wiersz nie zostaje podświetlony; miejsce fokusu widać tam dopiero, gdy prowadzi klawiatura.
- **S4.** Niewybrany kafelek i zakładka mają napis i ikonę ciche, a pod kursorem i po wyborze w tuszu. Na poziomie `tile`, w kroku 3 i na wypełnieniu, które leży na kroku 2 albo mocniejszym, cały napis jest w tuszu, bo cichy nie miałby kontrastu. Nazwa wiersza menu, listy, drzewa i Nav jest zawsze w tuszu. Rzecz, z której otwarto okienko, wygląda jak pod kursorem, dopóki okienko stoi.
- **S5.** Wciśnięcie ugina wnętrze: tło, ikonę i napis razem. [W: „Cały baton ma się skalować”] Zewnętrzne pudełko stoi, więc klik przy brzegu nie ginie, a okienko i tooltip nie skaczą. Uginają się batony, znaki i próbki; Switch stoi, a rozciąga się jego kciuk. [W] Lista rozwijana [W], sklejone batony, wiersze i kafelki toru tylko zmieniają kolor. Wciśnięcie kończy się razem z puszczeniem, także gdy otwiera się okienko. [W]
- **S6.** Nieaktywny (`disabled`) ma napis i znak `muted`. Wypełnienie, jeśli je ma, to krok 1; `solid`, `raised` i czerwony też dostają krok 1 z samą krawędzią wypełnienia, bez cienia, żeby nie były mocniejsze od aktywnych. Z tego samego powodu tor nieaktywnego Switcha to krok 2 z kciukiem `knob-off`, a włączony ma tor `muted`, więc nadal widać, czy jest włączony. Przezroczystość całego elementu jest zakazana.
- **S7.** Błąd pola i toru: krawędź `error-edge` i czerwona płytka, czerwony komunikat pod spodem, a wartość zostaje w tuszu. Znak (Checkbox, Radio, Switch) ma krawędź `danger`, bo sama płytka tej wielkości ginie. Fokus daje polu pełną czerwień i poświatę.
- **S8.** Zajęty: spinner w miejscu ikony, a gdy ikony nie ma, pośrodku zamiast napisu; ukryty napis trzyma szerokość i nazwę. Drugi klik nic nie robi. Czeka na dane: szkielet w kształcie treści. W ręku: poziom `popup`, a miejsce po rzeczy zostaje.
- **S9.** Nad rzeczą do klikania kursor to strzałka w aplikacji i rączka na stronie; link w tekście ma zawsze rączkę [W], a link, który wygląda jak baton albo wiersz, ma kursor batona. Nad tekstem do pisania stoi kursor tekstowy, nad krawędzią do ciągnięcia i nad liczbą, którą ciągnie się w bok, podwójna strzałka. [W] Suwak ma zawsze zwykłą strzałkę. [W: „łapka jest jednak do dupy”]

**Jak to wygląda:** w liście z wybranym wierszem najechanie na inny daje jaśniejszy cień tego samego kształtu, który sunie pod wybranym.

**Wzór:** poziomy wypełnień Apple (słabsze dla dużych, mocniejsze dla cienkich).

**Kto pilnuje:** `states.spec`: każdy element w każdym stanie, kolejność mocy, progi z B4.

## 8. Fokus (`focus`)

**Co robi:** pokazuje, gdzie jest klawiatura.

**Dlaczego:** bez niego nie da się obsłużyć aplikacji klawiaturą, a za głośny przeszkadza myszą.

- **O1.** Liczby fokusu:

| Fokus         | Grubość         | Kolor      | Co                                                                                                  |
| ------------- | --------------- | ---------- | --------------------------------------------------------------------------------------------------- |
| `ring`        | 2 px            | 60 % tuszu | pierścień                                                                                           |
| `ring-chosen` |                 | `ring`     | pierścień na wybranym kafelku i na uchwycie: ten sam, a w wymuszonych kolorach w kolorze ich napisu |
| `away`        | 2 px            |            | przerwa między elementem a pierścieniem                                                             |
| `edge`        | 1 piksel ekranu | 50 % tuszu | krawędź pola z fokusem                                                                              |
| `glow`        | 3 px            | 6 % tuszu  | poświata wokół pola z fokusem                                                                       |

- **O2.** Pierścień widać tylko po klawiaturze. Pole, także z segmentami, i lista rozwijana nie mają go nigdy: mają krawędź i poświatę, także po myszy. Bez czarnej obwódki. [W]
- **O3.** W liście i torze miejsce fokusu pokazuje jadące podświetlenie, a pierścień stoi przy krawędzi kafelka od środka, bez przerwy, i ma jego promień. Rzecz w pełnym tuszu albo akcencie (wybrany dzień, sklejony `solid`) ma pierścień na zewnątrz, jak samotny baton, bo od środka byłby niewidoczny.
- **O4.** Karta wyboru ma jeden pierścień na całości, a pole z segmentami jedną krawędź. Pierścień znaczy tylko fokus, nigdy wybór.
- **O5.** Pierścienia nic nie przycina. Po usunięciu rzeczy z fokusem (tag, wiersz, toast, zakładka) fokus idzie do następnej, a gdy jej nie ma, do poprzedniej.

**Jak to wygląda:** po naciśnięciu Tab widać jeden wyraźny pierścień; po kliknięciu myszą nie ma żadnego.

**Wzór:** Base UI (kolejność i powrót fokusu).

**Kto pilnuje:** `focus.spec`: Tab przez wszystkie elementy, pierścień albo krawędź pola widoczne, nieprzycięte, z progiem z B4.

## 9. Ruch (`motion`)

**Co robi:** daje każdemu ruchowi czas i krzywą z jednej krótkiej listy.

**Dlaczego:** [W] „to jest inna szybkość niż sliding góra-dół w liście rozwijanej. To jest śmieszne”. Jedenaście czasów różniło się o jedną lub dwie klatki; cztery wystarczają.

- **D1.** Czasy ruchu:

| Czas     | ms  | Co                                                                                                                                                                                                                     |
| -------- | --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| od razu  | 0   | hover się pojawia; menu, lista i popover [W]; zmiana rozmiaru, liczba, zamknięcie akordeonu; podświetlenie przy przytrzymanym klawiszu                                                                                 |
| `press`  | 50  | ugięcie [W]                                                                                                                                                                                                            |
| `out`    | 150 | wszystko, co znika: hover [W], okno, panel, toast, stare słowo, ptaszek                                                                                                                                                |
| `move`   | 240 | wszystko, co się pojawia albo zmienia miejsce: sliding w pionie, okno, panel, toast, treść akordeonu, znak wyboru, nowe słowo, wypełnienie, szewron, przestawiany wiersz, rzecz puszczona z ręki, powrót po wciśnięciu |
| `lead`   | 160 | przednia krawędź slidingu w poziomie: ⅔ `move`                                                                                                                                                                         |
| `trail`  | 336 | tylna krawędź slidingu w poziomie: 1,4 `move`                                                                                                                                                                          |
| `linger` | 800 | pasek przewijania znika; pojawia się od razu [W]                                                                                                                                                                       |

- **D2.** Krzywe są dwie:

| Krzywa   | Wartość                                                         | Co               |
| -------- | --------------------------------------------------------------- | ---------------- |
| `spring` | sprężyna bez odbicia; w CSS `cubic-bezier(0.25, 0.25, 0.12, 1)` | położenie, skala |
| `fade`   | `ease-out`                                                      | krycie i kolor   |

- **D3.** Czekanie to nie ruch: ma własną tabelę i wyłączony ruch go nie zmienia.

| Czekanie       | ms   | Co                                                                           |
| -------------- | ---- | ---------------------------------------------------------------------------- |
| `busy-wait`    | 240  | zanim pojawi się spinner albo szkielet                                       |
| `busy-stay`    | 480  | najkrócej, jak stoi spinner albo szkielet                                    |
| `busy-turn`    | 1200 | obrót spinnera, przebieg światła szkieletu                                   |
| `tooltip-wait` | 400  | zanim otworzy się pierwszy tooltip                                           |
| `tooltip-warm` | 400  | jak długo następny otwiera się od razu                                       |
| `tooltip-stay` | 100  | jak długo tooltip stoi po zejściu kursora, żeby zdążył przejechać na sąsiada |
| `typing`       | 500  | jak długo kolejne litery pisane w liście składają się na jedno słowo         |
| `preview-wait` | 600  | zanim otworzy się karta podglądu                                             |
| `submenu-wait` | 100  | zanim otworzy się podmenu                                                    |
| `hold-wait`    | 400  | zanim przytrzymana strzałka zacznie powtarzać krok                           |
| `hold-repeat`  | 60   | między powtórzonymi krokami                                                  |
| `done-stay`    | 1400 | jak długo stoi „Saved”                                                       |
| `toast-stay`   | 5000 | jak długo stoi toast; stoi dłużej pod kursorem, a błąd do zamknięcia         |

- **D4.** Skąd startuje to, co się pojawia:

| Start    | Wartość            | Co                                          |
| -------- | ------------------ | ------------------------------------------- |
| `window` | skala 0,97         | dialog                                      |
| `side`   | zza swojego brzegu | panel boczny, toast                         |
| `rest`   | przezroczystość 0  | wszystko inne, w swoim miejscu              |
| `word`   | 2 px               | rozmycie słowa, które zmienia się w miejscu |

- **D5. Sliding** to jeden mechanizm dla wyboru, hovera i fokusu, w torze, liście, siatce i kalendarzu. [W] Lewa i prawa krawędź mają własne sprężyny: przednia rusza pierwsza, tylna ją goni. [W] Góra i dół mają jedną wspólną, więc w pionie podświetlenie jedzie sztywno. [W] Tam i z powrotem jedzie tak samo szybko. Osobnych rodzajów nie ma, jest tylko włączony i wyłączony.
- **D6.** Tak samo jedzie tooltip: tło rozciąga się jak podświetlenie, a napis stoi pośrodku i nie jest ściskany. [W: „działać tak, jak działa teraz ten sliding prawo-lewo”] Sztywno, za ręką, jedzie tylko rzecz przenoszona.
- **D7.** Sliding przerwany w locie zaczyna nowy z miejsca i prędkości, które ma. Podświetlenie, które w szczelinie nie ma celu, zostaje na ostatnim, a po wyjściu z grupy gaśnie w miejscu. [W] Cel, który przesunął się sam (filtr, rozwinięcie), dostaje podświetlenie od razu.
- **D8.** W ruchu zmienia się tylko położenie, skala, obrót i przezroczystość. Wypełnienie nie zmienia rozmiaru: przesuwa się jego krawędź. Wyjątki z nazwy: gaśnięcie koloru hovera, rysowanie ptaszka, rozmycie słowa. Rozmiar zmienia się w jednej klatce.
- **D9.** Niczego, do czego przypięte jest okienko albo tooltip, nie przekształca się, ani tej rzeczy, ani jej przodka. [W]
- **D10.** Wyłączony ruch zeruje `press`, `move`, `lead`, `trail` i `linger`, a zostawia gaśnięcie. [W: wyłącza też ugięcie] Spinner kręci się dalej, bo mówi, że coś trwa, a światło szkieletu stoi, bo jest ozdobą. `prefers-reduced-motion` robi to samo. Zmiana motywu nie uruchamia żadnego ruchu.
- **D11.** Słowo zmienia się z rozmyciem, liczba od razu, a wartość listy rozwijanej wsuwa się z dołu bez rozmycia. [W]

**Jak to wygląda:** podświetlenie w menu, w drzewie, w liście rozwijanej i w przełączniku porusza się tak, jakby było jedną rzeczą.

**Wzór:** Eli Akuratli (jedno tło hover), Emil Kowalski (czego nie animować), krótkie listy czasów Carbon i Fluent.

**Kto pilnuje:** test umowy; `motion.spec`: czas każdej animacji każdego elementu równa się jednemu z odczytanych z filaru, a po podwojeniu `move` podwajają się tylko ruchy z tej grupy.

## 10. Układ (`layout`)

**Co robi:** ustawia elementy na ekranie: kolumny, kafle, okienka, panele i całą aplikację.

**Dlaczego:** [W] „ja mógłbym zmieniać układ całej aplikacji”. Układ złożony ręcznie rozjeżdża się przy każdej szerokości.

- **U1.** Szerokości mają nazwy; żadna nie jest większa niż okno przeglądarki bez dwóch `near`, a `page` bez dwóch `pad`, bo strona jest jak powierzchnia: jej treść stoi `pad` od brzegu okna, a lista `inset`:

| Szerokość | Wzór          | sm  | md   | lg   | xl   | Co                                                                   |
| --------- | ------------- | --- | ---- | ---- | ---- | -------------------------------------------------------------------- |
| `rail`    | 2 `pad` + ½ H | 42  | 56   | 70   | 84   | zwinięta kolumna boczna; ikony stoją w niej tam, gdzie w rozwiniętej |
| `tile`    | 5 H           | 120 | 160  | 200  | 240  | najwęższy kafel siatki, karta w rzędzie i menu                       |
| `input`   | 6 H           | 144 | 192  | 240  | 288  | pole w rzędzie                                                       |
| `side`    | 7½ H          | 180 | 240  | 300  | 360  | kolumna boczna, panel                                                |
| `narrow`  | 10 H          | 240 | 320  | 400  | 480  | popover, toast, karta podglądu, najszersze menu                      |
| `medium`  | 15 H          | 360 | 480  | 600  | 720  | dialog, panel boczny                                                 |
| `wide`    | 22½ H         | 540 | 720  | 900  | 1080 | duże okno, paleta poleceń                                            |
| `page`    | 36 H          | 864 | 1152 | 1440 | 1728 | treść strony                                                         |
| `text`    | 48 znaków     |     |      |      |      | akapit; znak to szerokość zera, więc w linii jest około 65 liter     |

- **U2.** Element reaguje na szerokość treści powierzchni, w której stoi, nie okna przeglądarki. Progi to `side` (poniżej: jedna kolumna), `narrow` (od niego: nazwa obok pola), `medium` i `wide` (od niego: dwie kolumny). Kontenerem jest karta, okno, panel, kolumna i okienko o stałej szerokości; jego `font-size` równa się H, a próg stoi w `em`, więc rośnie razem z H.
- **U3.** W kolumnie pole, lista rozwijana, suwak, przełącznik i zakładki w rynnie wypełniają kolumnę, a baton i każdy inny tor mają szerokość treści. W rzędzie pole i lista rozwijana mają `input`, więc nie rosną przy pisaniu ani po wyborze. Obok nazwy kolumna nazw ma `tile`, ale najwyżej `names` treści, i `stack` przerwy; pole, lista rozwijana i suwak wypełniają resztę, a rzecz od niej węższa (Switch, znak, baton, etykieta, krótki przełącznik, rząd takich rzeczy) stoi przy jej końcu, na linii treści. Kilka znaków jeden pod drugim zaczyna się tam, gdzie pola:

| Nazwa obok | Wartość | Co                                         |
| ---------- | ------- | ------------------------------------------ |
| `names`    | 40 %    | najwięcej, ile treści zajmuje kolumna nazw |

- **U4.** Kafle przekładają się same: kolumna ma co najmniej `tile`, odstęp `near`. \[W: wzór [@davidm_ml](https://x.com/davidm_ml/status/2131830099188371942)\]
- **U5.** Panele aplikacji (Frame, Sidebar, Leaves) stoją `near` od siebie i od brzegu okna i mają róg R; Card na stronie jest jej treścią i stoi według U1. Wszystkie panele mają jeden kolor, inny ma tylko panel główny. [W]
- **U6.** Całą aplikację układa się z liści: panel przenosi się do innego liścia, wyjmuje z zakładki, dzieli i zwija, a układ się zapisuje. [W] Podgląd miejsca pokazuje dokładnie to, co powstanie po puszczeniu. Krawędź do ciągnięcia ma magnes na ¼, ½ i ¾. [W]
- **U7. Okienko** stoi `near` od rzeczy, która je otwiera, wyrównane do jej początku, i co najmniej `near` od brzegu okna przeglądarki; gdy się nie mieści, przechodzi na drugą stronę i dostaje przewijanie. Menu ma szerokość treści od `tile` do `narrow`, ale nie mniejszą niż rzecz, która je otwiera; lista rozwijana kładzie wybrany napis na napisie pola i wystaje wtedy poza pole z obu stron, co najmniej o `inset`, a gdy nic nie wybrano, gdy się tak nie mieści i na dotyku, stoi pod polem i ma jego boki. Otwarcie nie rusza strony i nie chowa jej paska przewijania. [W]
- **U8. Podmenu** zachodzi na menu o `inset`, a jego pierwszy wiersz leży na wysokości wiersza, który je otworzył. Droga kursora po skosie go nie zamyka. [W] Gdy obok nie ma miejsca, kładzie się na menu przesunięte o S; na dotyku otwiera je stuknięcie.
- **U9. Kolejność warstw:** okienka i okna leżą w kolejności otwarcia, więc lista otwarta w oknie leży nad nim:

| Warstwa       | Wartość | Co                 |
| ------------- | ------- | ------------------ |
| `order-stuck` | 1       | rzeczy przyklejone |
| `order-open`  | 2       | okienka i okna     |
| `order-toast` | 3       | toast              |
| `order-tip`   | 4       | tooltip            |

- **U10. Toasty** stoją w prawym dolnym rogu, a gdy okno przeglądarki jest węższe niż `medium`, pośrodku u dołu (mierzy je kontener stosu), `near` od brzegu albo od rzeczy przyklejonej do tego brzegu:

| Stos toastów | Wartość | Co                                                        |
| ------------ | ------- | --------------------------------------------------------- |
| `seen`       | 3       | ile widać naraz                                           |
| `peek`       | `near`  | o ile wystaje starszy; tyle samo dzieli je po rozsunięciu |
| `shrink`     | 5 %     | o ile mniejszy jest każdy starszy                         |

- **U11.** Pasek przewijania jest nasz wszędzie: cienki, bez rynny. Ściemnienie krawędzi mówi, że jest coś dalej; ma długość H, więc zawsze dotyka ostatniego napisu, który widać.

**Jak to wygląda:** ta sama aplikacja na 1440, 800 i 390 px wygląda, jakby każdą wersję ułożono osobno.

**Wzór:** Visual Studio Code (panele i zakładki), @davidm_ml (przekładanie kafli).

**Kto pilnuje:** test umowy (szerokości i progi), `edges.spec`, `layers.spec` (okienko w czterech rogach okna, lista i menu w dialogu), `leaves.spec`.

# Klocki

Klocek to kawałek wyglądu, z którego składa się elementy. `cell` jest podstawą: `box` i `row` to ta sama komórka, raz stojąca sama, raz na całą szerokość listy.

| Klocek    | Jak wygląda                                                                                                                                                                               | Kto używa                                                        |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `cell`    | wysokość, ikona na początku, przycięty napis, dodatek na końcu; bez tła                                                                                                                   | `box`, `row`                                                     |
| `box`     | komórka stojąca sama: kapsuła pełna, szara, wypukła albo bez tła; może mieć w środku pole do pisania i mniejsze komórki                                                                   | batony, pola, tooltip, etykiety                                  |
| `track`   | szara rynna wysokości H, w niej kafelki co `seam`; sklejony rząd batonów to ta sama rynna bez tła                                                                                         | przełącznik, zakładki, pasek narzędzi, kalendarz                 |
| `row`     | komórka na całą szerokość, napisy w jednej kolumnie; linia opisu, wcięcie z gałęziami, panel pod spodem, kolumny tabeli                                                                   | menu, listy, drzewo, tabela, akordeon                            |
| `surface` | płaszczyzna z rogiem R i treścią `pad` od brzegu                                                                                                                                          | karty, okienka, okna, panele                                     |
| `message` | ikona, tytuł, opis, akcje i krzyżyk w jednym układzie, od lewej albo pośrodku                                                                                                             | karta, alert, toast, pusty stan, dialog                          |
| `view`    | przewijana treść z naszym paskiem i ściemnieniem krawędzi; także przeskakiwanie co stronę                                                                                                 | listy, okna, karuzela                                            |
| `layer`   | miejsce poza układem: przy kotwicy, pośrodku, z boku, w rogu, przyklejone; zasłona i stos                                                                                                 | okienka, okna, tooltip, toast                                    |
| `mark`    | znak: ptaszek, kreska, kropka, liczba, ikona, spinner; bez ramki, w kwadracie, kole albo kapsule z kciukiem                                                                               | checkbox, radio, switch, status, gwiazdka                        |
| `bar`     | droga i jej wypełnienie: szyna albo tor wysokości H, prosta albo pierścień, w odcinkach albo ciągła                                                                                       | suwak, postęp, miernik, kreator kroków                           |
| `pill`    | jadące podświetlenie pod treścią: hover, wybrany, wypukły kafelek, zakładka teczkowa                                                                                                      | tory, listy, siatki                                              |
| `swap`    | kilka treści w jednym miejscu o szerokości najdłuższej; stara gaśnie, nowa się pojawia                                                                                                    | baton akcji, licznik, lista rozwijana, tooltip                   |
| `text`    | role z filaru pisma; ucinanie, cichy, link, ukryty dla oka, składnia kodu, pisanie w miejscu                                                                                              | każdy tekst                                                      |
| `media`   | przycięty obraz albo rysunek z miejscem zarezerwowanym przed wczytaniem; wycięcie na znak; gdy czeka, zamiast treści stoją jej kształty; dwa obrazy pod jedną linią; pole barw z uchwytem | awatar, obraz, wykres, szkielet, porównanie obrazów, pole koloru |
| `split`   | linia między treścią albo dwie treści i krawędź do ciągnięcia między nimi, w odstępie `near` albo na linii                                                                                | separator, podział paneli                                        |
| `group`   | rząd, kolumna albo siatka z nazwanym odstępem; zawijanie, rozsunięcie, przełożenie poniżej progu                                                                                          | każdy układ w elemencie i na ekranie                             |
| `field`   | nazwa, wartość, kontrolka, podpowiedź i błąd; jedno pod drugim albo nazwa obok                                                                                                            | pola, suwak, postęp                                              |
| `ring`    | pierścień fokusu; `edge` to krawędź i poświata pola, w którym się pisze                                                                                                                   | wszystko, co przyjmuje fokus                                     |

Miejsca i osie. Oś bez wartości jest włącznikiem. Wykonawca elementu ich nie dodaje sam: brak zgłasza prowadzącemu, a tabela, typ i CSS zmieniają się jednym commitem.

| Klocek    | Miejsca                                                                                                        | Osie i wartości                                                                                                                                                                                                                                                         |
| --------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cell`    | `icon`, `label`, `input`, `end`, `iconEnd`, `cells`, `cellsEnd`                                                |                                                                                                                                                                                                                                                                         |
| `box`     | jak `cell`; `corner`                                                                                           | `look`: solid, soft, raised, ghost, field, bare; `tone`: danger; `height`: cell, inner, line, tall; `shape`: cell, label, key; `lines`: one, many; `axis`: row, column; `hug`; `busy`; `invalid`                                                                        |
| `track`   | kafelki, `more`                                                                                                | `look`: well, float, none; `share`: equal, content; `axis`: row, column; `columns`: liczba; `joint`; `wrap`; `hug`                                                                                                                                                      |
| `row`     | jak `cell`; `toggle`, `description`, `actions`, `panel`, `branches`, `column`; lista: wiersze i nagłówek grupy | `tone`: danger; `level`: liczba; `lines`: one, many; `head`; `numeric`; `columns`: lista z hug, fill i udziałów 0–1; `height`: cell, bar                                                                                                                                |
| `surface` | treść, `media`, `bar`, `corner`                                                                                | `level`: flat, canvas, card, popup, window; `tone`: danger; `inset`: pad, inset, none; `width`: nazwa z U1; `joined`: top; `edge`: round, flush; `cut`; `size`: stopień z R1; `mode`: light, dark; `accent`: nazwa z B6 albo własny kolor                               |
| `message` | `icon`, `title`, `description`, `actions`, `close`                                                             | `flow`: row, column; `align`: start, center                                                                                                                                                                                                                             |
| `view`    | treść                                                                                                          | `axis`: x, y, both; `snap`; `count`: liczba wierszy albo lista z line, lines, bar, title                                                                                                                                                                                |
| `layer`   | treść                                                                                                          | `place`: anchor, over, tip, center, side, corner, sticky; `side`: top, right, bottom, left; `align`: start, center, end; `scrim`; `stack`                                                                                                                               |
| `mark`    | ikona albo liczba                                                                                              | `look`: check, dash, dot, icon, number, spinner; `frame`: square, circle, capsule; `tone`: danger, success, warning, info; `height`: dot, icon, inner, cell; `quiet`; `share`: 0–1; `paint`: barwa z danych                                                             |
| `bar`     | `grip`, `gripStart`, `value`                                                                                   | `look`: rail, well; `shape`: line, ring, link; `height`: cell, header; `axis`: row, column; `below`: medium; `from`, `to`: 0–1; `parts`: liczba albo lista udziałów 0–1; `dots`: lista udziałów 0–1; `unknown`                                                          |
| `pill`    |                                                                                                                | `look`: hover, chosen, raised, full, knob, folder, line; `tone`: danger; `range`                                                                                                                                                                                        |
| `swap`    | treść                                                                                                          | `longest`: napisy, na które rezerwuje miejsce; `flow`: fade, slide; `align`: start, center, end                                                                                                                                                                         |
| `text`    | treść, `input`                                                                                                 | `kind`: nazwa z P1; `quiet`; `tone`: danger; `lines`: liczba; `numeric`; `link`; `spoken`; `drag`; `language`: język                                                                                                                                                    |
| `media`   | `photo`, `drawing`, `fallback`, `over`, `grip`                                                                 | `ratio`: liczba; `fit`: cover, contain; `shape`: round, circle, none; `size`: xs, sm, md, lg, xl; `pile`; `cut`; `share`, `down`: 0–1; `paints`, `shades`: lista, barwa z danych; `waiting`                                                                             |
| `split`   | `label`, `grip`                                                                                                | `axis`: row, column; `look`: line, none; `drag`; `share`: 0–1; `least`: nazwa z U1; `closed`: start, end                                                                                                                                                                |
| `group`   | dzieci                                                                                                         | `axis`: row, column; `gap`: nazwa z Z1 albo Z2; `columns`: liczba, fit, pairs albo lista z hug, fill i udziałów 0–1; `span`: liczba; `align`: start, center, end, stretch; `spread`; `below`: nazwa progu; `size`: stopień z R1; `accent`: nazwa z B6 albo własny kolor |
| `field`   | `label`, `value`, `control`, `hint`, `error`                                                                   | `aside`                                                                                                                                                                                                                                                                 |
| `ring`    |                                                                                                                | `place`: around, inside, edge                                                                                                                                                                                                                                           |

- **C1.** Klocek zna swoje miejsce. Miejsce (wnętrze toru, pola, okienka) podaje, ile daje, a klocek w środku bierze z tego swoją wysokość, róg i bok, na dowolną głębokość. Element niczego nie podaje. Klocek i miejsce to zawsze dwa osobne znaczniki, bo na jednym zmienne wskazują same na siebie. Sprawdzone na prototypie w Chromium i WebKit.
- **C2.** Komórka w liście, w torze i osobno ma ten sam napis, tę samą ikonę i ten sam bok napisu od brzegu listy, toru i pudełka. Mniejszy bok przy ikonie (Z3) mają tak samo baton i kafelek w torze.
- **C3.** Klocek nie szuka treści selektorem `:has()`: mówi mu o niej atrybut, który ustawia jego komponent. Powód: przeglądarka przelicza wtedy mniej.
- **C4.** Klocek ma najwyżej 300 linii CSS, a wszystkie razem najwyżej 4000 (przepisy i układy dawnych 87 elementów miały 13 313). Wagę dla przeglądarki trzyma Q5.
- **C5.** Każda oś ma regułę w CSS i każda reguła ma oś w typie; test sprawdza obie strony. Stany z S1 (wybrany, nieaktywny, otwarty) to atrybuty, które stawia zachowanie, nie osie.
- **C6.** Okienko w portalu nie stoi w swoim kontenerze, więc `layer` przenosi do niego tryb, akcent, rogi i rozmiar miejsca, z którego je otwarto.
- **C7.** Gdy w komórce stoją obok siebie dwie kontrolki (zakładka i jej krzyżyk, wiersz i jego akcja), komórka jest zwykłym pudełkiem, a główna to goły znacznik w miejscu napisu, którego pole trafienia klocek rozciąga na całą komórkę. Przycisk w przycisku nie powstaje.

# Elementy

104 elementy. Każdy ma zdanie o wyglądzie. Wzory z adresami i pułapkami na czas budowy leżą w `docs/research/patterns.md`; gdy rodzina powstanie, przechodzą do `doc.ts` i tam znikają. W nawiasie stoją klocki. **Wzorzec** rodziny jest pogrubiony i powstaje pierwszy.

## Batony

- **Button** (`box`): kapsuła z napisem pośrodku. `solid` pełny tusz albo akcent, `soft` szare wypełnienie, `raised` biały kafelek, `ghost` tło dopiero pod kursorem. Sama ikona to koło. Bez podanego wyglądu jest `solid`. [W] Z `href` jest linkiem.
- Toggle: Button `ghost` albo `soft`, który zostaje włączony według S1; ikona w tuszu, napis bez zmian.
- Action button (`swap`): ikona i słowo zmieniają się w miejscu, „Save”, spinner, ptaszek „Saved”; szerokość stoi.
- Cycle button (`swap`): po kliknięciu wchodzi następna wartość z ikoną, szerokość najdłuższej.
- File button: Button, który otwiera systemowy wybór pliku.

## Tory

- **Toggle group** (`track`, `box`, `pill`): szara rynna, w niej równe kafelki; biały wypukły kafelek jedzie do wybranego. [W: „Tak powinno to wyglądać”]
- Chip group (`group`, `box`): osobne kapsuły `soft` co `near`, które się zawijają; wybrana według S1, z ptaszkiem w miejscu ikony, jeśli ją ma; reszta chowa się pod „+3”.
- Button group: batony sklejone w jedną kapsułę, `seam` i małe rogi w stykach, jedno wspólne podświetlenie.
- Toolbar (`split`): pływający tor z ikonami i krótkimi kreskami między grupami; wybrane narzędzie według S1, bez białego kafelka. [W: „zblazowane”] Nadmiar chowa się w menu.
- Selection bar (`layer`, `surface`): pasek pływający u dołu listy: cicha liczba zaznaczonych, akcje `ghost`, krzyżyk; czego nie mieści jedna linia, schodzi do następnej. Pojawia się z pierwszą zaznaczoną rzeczą i znika z ostatnią, a wiersz z fokusem nie zostaje pod nim.
- Tabs (`pill`, `surface`): `folder` to zakładki teczkowe zlane z arkuszem, z wklęsłymi stopkami. [W: jak Visual Studio Code] Zakładka może mieć krzyżyk, a kropka niezapisanej zmiany stoi w jego miejscu i ustępuje mu pod kursorem i przy fokusie. `track` to kafelki w rynnie. Strzałka od razu wybiera.
- Pagination: strzałki i numery równej szerokości; podświetlenie bieżącego jedzie.
- Breadcrumb: ciche linki z szewronami, bieżący w tuszu; środek długiej drogi zwija się do „…” z menu.
- Stepper (`mark`, `bar`): kółka z numerem albo ptaszkiem połączone szyną; bieżące w tuszu.
- Tab bar: pasek u dołu telefonu, ikona nad podpisem.

## Pola

- **Input** (`box`): szara kapsuła bez obrysu, tekst na tej samej linii co napis batona obok; w środku ikona, jednostka albo mały baton. [W: bez czarnej obwódki]
- Textarea: to samo wypełnienie i róg, rośnie z treścią, ma uchwyt w rogu, a licznik czerwienieje po przekroczeniu limitu. [W]
- Password field: Input z okiem na końcu.
- Search field: Input z lupą; po wpisaniu skrót znika, a pojawia się krzyżyk, tekst stoi.
- Number field: `arrows` ma na końcu parę strzałek góra-dół [W], `ends` ma „−” i „+” po bokach. Liczbę bez fokusu ciągnie się w bok: krok na 2 px, z Shift ×10, z Alt ÷10; klik stawia kursor.
- Shortcut field: Input, który pokazuje naciskane klawisze jako Kbd.
- One-time code (`track`): równe okienka na znaki, w grupach po trzy; krawędź fokusu jedzie.
- Date field: Input z segmentami dnia, miesiąca i roku oraz Calendar w okienku; także sama godzina i zakres.
- Duration field: Input z segmentami godzin i minut i skrótami.
- Select (`surface`, `row`, `layer`): szara kapsuła z wartością i szewronem; lista kładzie wybrany wiersz tekstem na tekście pola, a gdy nie ma miejsca, otwiera się pod nim; nowa wartość wsuwa się z dołu. [W: „Epic”]
- Combobox: Select, w którym się pisze, a lista się zawęża; także wolny tekst.
- Tag field: Input z tagami w środku i miejscem na następny.
- Link field: Input z adresem: domena w tuszu, reszta cicha, po wklejeniu ikona strony.
- Mention field: Textarea, w której „@” otwiera listę przy kursorze.
- Inline edit (`text`): tekst, który po kliknięciu staje się polem bez przesunięcia o piksel.
- **Field** (`field`): nazwa, pole, podpowiedź; od progu `narrow` nazwa stoi obok pola, a krótka kontrolka przy prawej linii. Błąd staje w miejscu podpowiedzi. [W: „Needs work”, więc od nowa]
- Fieldset: tytuł grupy i pola pod nim, jedna nazwa dla czytnika.
- Form: kolumna pól z wolną linią pod każdym i akcjami na końcu; błąd wysłania na górze.

## Wybór i wartość

- **Checkbox** (`mark`): kwadrat z ptaszkiem rysowanym kreską tej samej grubości co ikony; pusty ma samą krawędź. [W: ptaszek grubszy, wciska się całe pole]
- Radio: koło z kropką dokładnie pośrodku. [W]
- Switch (`mark`): kapsuła z kciukiem; kciuk rozciąga się w locie jako jeden kształt, a na włączonym torze nie ma cienia, bo na białym torze w ciemnym brudziłby; tor bez obrysu. [W: kciuk ¾ toru, „switche powinny być też takie większe”] Klik w napis przełącza i nie zaznacza tekstu.
- Choice card (`surface`, `message`): karta wybierana w całości, z wypełnieniem i stanami z S1; znak w rogu z wycięciem Haza. Znak stoi w samym rogu, nie wystaje poza kartę i ugina się razem z nią.
- Rating: rząd gwiazdek, wypełnione tuszem; podgląd pod kursorem.
- Swatch: kółka kolorów, wybrane ma w środku ptaszka; uginają się. [W]
- **Slider** (`bar`, `field`): tor wysokości H, w nim biały wypukły kafelek; kreska szerokości `seam` i wysokości ikony stoi `near` od jego krawędzi, a najkrótszy kafelek jest kwadratem. Nazwa nad torem, wartość po prawej, wpisywana dwuklikiem i ciągnięta w bok. [W: „nie mam się do czego przyczepić”] Kafelek jedzie za ręką jeden do jednego, przy krokach nie wyprzedza kursora, a klik rusza tylko kafelek. [W] Za krańcem tor ustępuje coraz mniej, najwyżej o `near`, i wraca. [W] Wartość ciągnięta w bok rusza kafelkiem tak samo jak ręka na torze. Zakres ma dwa uchwyty i dwie wartości, a kreska między nimi stoi `inset` od obu, bo dalej wygląda jak minus; odpowiada bliższy uchwyt. Kropki kroków stoją dokładnie tam, gdzie stanie kreska. `bare` zostawia sam tor.
- Level field: odcinki między „−” i „+”.
- Color picker: pole barw, pasek odcienia i krycia, pole z zapisem, próbki. [W]
- Wheel (`view`): koło wyboru, które zatrzymuje się na wierszu.
- Calendar (`track`): siatka dni wysokości H, dziś ma kropkę, wybrany jest w tuszu, zakres to jedna kapsuła na tydzień; zawsze sześć rzędów.
- Dropzone: duże wypełnienie z ikoną i zdaniem; podczas przeciągania ma krawędź pola z fokusem; pod spodem pliki z postępem.

## Listy

- **Menu** (`surface`, `row`, `pill`, `layer`): biała karta, wiersze z ikoną, nazwą i cichym skrótem; jedno podświetlenie jedzie. [W] Linia między grupami idzie od linii treści do linii treści i ma `inset` z góry i z dołu. Zaznaczony wiersz ma ptaszka w miejscu ikony, bez tła.
- Context menu: to samo Menu pod kursorem.
- Menubar: rząd batonów `ghost`, z których każdy otwiera Menu; przy otwartym jedno podświetlenie. [W]
- Listbox: lista z Menu stojąca w stronie, jeden albo wiele wyborów, sąsiednie wybrane sklejają się w blok.
- Command (`view`): okno z polem u góry, listą pod spodem i podpowiedzią klawiszy; wysokość stoi przy pisaniu.
- Tree: wiersze z szewronem, ikoną i cienkimi liniami gałęzi. [W: „bardzo ładnie wygląda”] Wcięcie to ikona i `gap`, więc szewron dziecka stoi pod ikoną rodzica, a linia pod środkiem szewronu; wcięcie przestaje rosnąć, gdy napisowi zostaje szerokość H. Klik w wiersz gałęzi wybiera i rozwija, klik w szewron tylko rozwija. Kontrolki wiersza stają pod kursorem i w fokusie w miejscu cichego napisu na końcu, a na dotyku obok niego.
- Nav: lista miejsc; bieżące według S1. Także spis treści „On this page” i poziomy pasek.
- Navigation menu: pasek z jednym panelem, który jedzie i zmienia treść.
- Sidebar: panel z nagłówkiem, przewijaną Nav i stopką; zwinięty zostawia same ikony w tym samym miejscu.
- Item: wiersz z obrazem, tytułem, opisem i akcjami.
- Sortable list: Item, który przeciąga się za cały wiersz, na dotyku po `hold-wait`; sąsiedzi robią miejsce. Spacja podnosi, strzałki niosą, Spacja kładzie, Escape oddaje.
- Accordion: wiersze z szewronem na końcu, pod nimi treść na tej samej linii, akapit nie szerszy niż `text`; jeden albo wiele otwartych. Długi tytuł łamie się, zamiast być ucięty. Collapsible: jeden taki wiersz.
- Timeline: wiersze ze znakami na wspólnej pionowej linii i czasem po prawej.
- Table (`view`): wiersze i nagłówek na wspólnych kolumnach, linie poziome, liczby do prawej; sortowanie, zaznaczanie, przyklejony nagłówek. To `div` z rolami tabeli, bo wiersz ma dwa znaczniki. Wiersz ma wysokość `bar`. Tytuły są ciche, a ten, po którym się sortuje, stoi w tuszu ze strzałką; w kolumnie liczb strzałka stoi przed nim, żeby kończył się tam, gdzie liczby. Klika się go w całej komórce, a trzeci klik wraca do kolejności danych. Wiersz reaguje na kursor tylko wtedy, gdy coś robi: otwiera się w całości przez swoją pierwszą komórkę albo zaznacza.

## Powierzchnie

- **Card** (`surface`, `message`): płaszczyzna; tytuł, opis, treść i akcje na jednej linii treści; akcja albo krzyżyk w rogu.
- Alert: Card w wypełnieniu, z ikoną statusu przy pierwszej linii.
- Banner: Alert na całą szerokość, w jednej linii.
- Toast (`layer`): okienko z układem wiersza: ikona, zdanie, akcja `ghost` i krzyżyk w wysokości `bar`, z opisem wyższe o jego linię. Zdanie i opis łamią się najwyżej do dwóch linii, a toast rośnie, zamiast je uciąć. [W: „podobają mi się”] Przy błędzie też zostaje białe.
- Empty state: ikona, tytuł, zdanie i jedna akcja pośrodku.
- Stat: nazwa, duża liczba, zmiana ze strzałką.
- Bento: siatka kart o różnych rozpiętościach, która przekłada się sama. [W]
- **Dialog** (`layer`): okno pośrodku nad zasłoną; części oddziela `pad`, akcje na dole po prawej. \[W: „New project […] zajebiście”\]
- Alert dialog: Dialog z pytaniem i dwiema akcjami; klik w tło go nie zamyka.
- Sheet: Dialog przy boku albo u dołu, z uchwytem na telefonie. W oknie przeglądarki węższym niż `medium` panel z prawej staje u dołu, a panel z lewej zostaje przy boku.
- Popover: okienko przy batonie z tytułem i dowolną treścią. [W: „Share”]
- Preview card: okienko z obrazem i opisem po zatrzymaniu się na linku.
- Tooltip (`box`, `swap`, `layer`): kapsuła `inner` w tuszu, `near` pod elementem; na sąsiada w tym samym rzędzie przejeżdża według D6, a napis przy jej brzegu gaśnie miękko; klik, Enter i Spacja ją zamykają. [W] Wzór: [Grachev](https://x.com/23grach/status/2118005504228069731). Ten sam jeden Tooltip pokazuje ucięte napisy z Z12 (nad rzeczą, żeby nie zakryć następnego wiersza) i nazwę każdej kontrolki, która ma samą ikonę; najszerszy ma `narrow`, a dłuższy tekst łamie. Klik przechodzi przez niego na wylot.

## Rama i układ

- Frame: rama aplikacji albo strony: nagłówek, kolumny boczne, treść; kolumna staje się Sheet, gdy treści zostałoby mniej niż `medium`.
- Leaves (`surface`, `split`, `track`, `pill`): panele jak wyspy, które się przenosi, łączy w zakładki, dzieli i zwija. [W] Ekrany Start i Settings są bez wysp. [W]
- **Splitter** (`split`, `group`): dwie treści i krawędź do ciągnięcia z krótką kreską po najechaniu. [W: „Bardzo mi się to podoba”] Kreska stoi tam, gdzie kursor. Strona, która może się schować, chowa się, gdy ręka przejdzie połowę jej najmniejszego rozmiaru, i wraca taka, jaka była; dwuklik oddaje udział początkowy, a Alt omija magnes.
- Scroll area: przewijana treść z cienkim paskiem, który gaśnie powoli. [W]
- Separator: linia, także z napisem pośrodku.
- Affix (`layer`): dowolna rzecz przyklejona do brzegu albo rogu, na przykład baton „w górę”, który pojawia się po jednym ekranie przewijania.
- **Group** (`group`): rząd, kolumna albo siatka z nazwanym odstępem; aplikacja nie pisze odstępów sama.
- Tessera: korzeń aplikacji. Ustawia motyw i trzyma jeden Tooltip, stos toastów i okno pytania; jego napisy podaje aplikacja.

## Treść

- **Text** (`text`): akapit w roli z filaru; ucinanie, cichy, tylko dla czytnika.
- Heading: nagłówek, którego poziom i wielkość wybiera się osobno.
- Link: tusz z cienkim podkreśleniem odsuniętym od liter o 0,3 ich wielkości, więc nie tnie „g” i „y”.
- Prose: gotowy układ dłuższego tekstu: akapity, listy, cytat, tabela, kod.
- Code (`surface`): płytka z kolorowaną składnią, nazwą pliku i kopiowaniem. [W]
- Expandable text: kilka linii i „Show more”, tylko gdy tekst się nie mieści.
- Description list: ciche nazwy w jednej kolumnie, wartości w drugiej.
- **Badge** (`box`, `mark`): szara etykieta wysokości linii, z kropką albo ikoną statusu.
- Tag: etykieta z krzyżykiem.
- Status dot: kropka ze słowem, każdy stan ma też inny kształt.
- Counter: liczba o stałej szerokości, powyżej granicy „99+”.
- Kbd: klawisz jako mała płytka; skrót to osobne płytki obok siebie, bez plusów między nimi. [W]
- Icon: znak z lucide w rozmiarze i kolorze tekstu obok.
- **Avatar** (`media`): koło ze zdjęciem albo inicjałami; stos z odstępem w kolorze tła; status w wycięciu.
- Picture: obraz z podpisem, miejsce ma proporcję przed wczytaniem.
- Image compare: dwa obrazy pod jedną linią do ciągnięcia. Uchwyt jest zawsze cały w obrazie, także gdy widać tylko jeden z nich, i w obu trybach jasny, bo obraz nie zmienia się z trybem.
- Carousel (`view`): rząd obrazów albo kart, sąsiednie wystają; strzałki i kropka-kapsuła bieżącego zamiast paska przewijania, a gdy rzeczy jest więcej niż osiem, zamiast kropek stoi ich liczba.
- Chart: linia, pole, słupki i pierścień w barwach serii z B2; podpisy osi ciche, wartość pod kursorem.

## Czekanie

- **Progress** (`bar`, `field`): nazwa i liczba nad szyną; szyna w odcinkach jest pierwsza [W], druga ciągła. Odcinek jest cały albo pusty, bo kawałek wyglądał jak błąd: wypełnia się najbliższa liczba odcinków, co najmniej jeden, gdy coś zrobiono, a ostatni dopiero, gdy zrobiono wszystko; dokładną liczbę mówi napis. Progress ring: to samo jako pierścień.
- Meter: szyna podzielona na części w barwach serii z B2, z legendą, ile zajęte i ile zostało.
- Spinner: łuk w rozmiarze ikony.
- Skeleton (`media`): aplikacja daje prawdziwy widok, a szkielet mierzy go i rysuje jego kształty w miejscu treści: każdą linię napisu, koło awatara, baton, pole. Powierzchnie i linie zostają, więc po wczytaniu nic się nie przesuwa. Napis bez słów ma szerokość krótkiej nazwy, a z `lines` tyle linii, ile podano. Przez wszystkie szkielety na ekranie jedzie jedno światło. [W: „zajebiście to wygląda”] Na początku kształty czekają `busy-wait`, a po treści stają od razu.

# Struktura folderów

Jedna zasada: **ścieżka mówi, czym jest rzecz, a wszystko o jednej rzeczy leży w jednym folderze.** Filar, klocek i element mają w środku te same rodzaje plików. [W: „na jedno kopyto”]

```text
tessera/
├── docs/
│   ├── specification.md          zasady (ten plik)
│   ├── decisions/                owner.md: decyzje właściciela; log.md: decyzje prowadzącego
│   ├── research/                 patterns.md: wzory elementów; dark.md: ciemny tryb
│   ├── plans/                    bieżący plan
│   └── reviews/                  słowa właściciela i recenzje
├── packages/tessera/             jedyna paczka
│   ├── src/
│   │   ├── pillars/              1. FILARY: jedyne miejsce liczb, kolorów i czasów
│   │   │   └── size/ fit/ shape/ type/ color/ depth/ state/ focus/ motion/ layout/
│   │   ├── blocks/               2. KLOCKI: wygląd złożony z filarów
│   │   │   └── cell/ box/ track/ row/ surface/ message/ view/ layer/ mark/ bar/
│   │   │       pill/ swap/ text/ media/ split/ group/ field/ ring/
│   │   ├── components/           3. ELEMENTY: to, co importuje aplikacja
│   │   │   └── button/ select/ …     jeden folder na element, bez plików CSS
│   │   ├── behavior/             zachowanie bez wyglądu: sliding, wciśnięcie, klawiatura, ciągnięcie, wybór
│   │   ├── theme/                wybory wyglądu, ich zapis i skrypt przed pierwszą klatką
│   │   ├── eslint/               reguły, które pilnują aplikacji
│   │   ├── mcp/                  serwer, z którego agent czyta opisy elementów
│   │   ├── doc.ts                typ opisu elementu
│   │   └── tessera.css           jedno wejście stylów i kolejność plików
│   ├── docs/                     czyta typy i pisze dokument konsumenta przy budowaniu
│   └── test/
│       ├── browser/              strona testowa bez Next i testy wszystkich elementów naraz
│       └── guards/               strażnicy źródeł: warstwy, kontrakty, paczka
└── apps/demo/                    kompletne demo, zbudowane tylko z Tessery, bez Tailwinda
    ├── app/                      adresy stron
    ├── site/                     rama: nagłówek, kolumny, strona filaru, klocka i elementu
    └── screens/                  gotowe ekrany złożone z elementów
```

W środku każdego folderu:

| Plik               | Filar                                            | Klocek              | Element                            |
| ------------------ | ------------------------------------------------ | ------------------- | ---------------------------------- |
| `<nazwa>.css`      | liczby i wzory                                   | wygląd z filarów    | nie istnieje                       |
| `<nazwa>.tsx`      | nie istnieje                                     | znacznik i typ osi  | kod i typ propsów                  |
| `<nazwa>.doc.ts`   | tytuł, po zdaniu o filarze i o dwóch przykładach | jedno zdanie        | zdania, klawiatura, wzory, wyjątki |
| `<nazwa>.demo.tsx` | żywa próbka, dobry i zły przykład                | rysunek z wymiarami | przykłady                          |
| `<nazwa>.test.ts`  | nie istnieje                                     | nie istnieje        | czysta logika, gdy jest            |
| `<nazwa>.spec.ts`  | nie istnieje                                     | nie istnieje        | klawisze i wartość, gdy jest co    |

- **F1.** Nowy element to nowy folder: eksport, strona i testy czytają listę z dysku, bez generatora i bez rejestru. Pliki `doc`, `demo`, `test` i `spec` nie trafiają do paczki, a dokument dla konsumenta powstaje przy budowaniu.
- **F2.** Element, który potrzebuje pomocniczego modułu, trzyma go w swoim folderze pod nazwą rzeczy, którą robi. Folderów `utils`, `helpers`, `lib` i `common` nie ma.
- **F3.** Klocki są wystawione jako `@mattymroz/tessera/blocks/<nazwa>`, żeby aplikacja mogła złożyć własny element, który też się zgrywa.
- **F4.** Stary kod nie zostaje obok nowego. Biblioteka powstaje w pustym drzewie w osobnej kopii roboczej, a stare zachowania i pułapki czyta się z historii gita i z `AGENTS.md`. Znikają: `recipes/`, `parts/`, `sliding/`, `styles/`, `scripts/`, `apps/docs`, `docs/structure.md`, stare plany oraz zdania w `AGENTS.md` i skillach, które opisują dawny model.

# TypeScript

[W: „przepisać każdy element TypeScripta, żeby wyglądał według najlepszych zasad TypeScriptowych”, „bez żadnych komentarzy”] Każdy plik `.ts` i `.tsx` powstaje od nowa. Ze starego kodu przechodzi wiedza o zachowaniu i jego testy, nie tekst. W tym repozytorium J2 i J3 wygrywają ze skillem `coding`.

- **J1.** Tryb ścisły z `noUncheckedIndexedAccess` i `exactOptionalPropertyTypes`. Zero `any`, zero `!`, zero wyłączeń reguł. `as` tylko `as const` i po sprawdzeniu wartości z zewnątrz.
- **J2.** Zero komentarzy każdego rodzaju, także nagłówków części, dyrektyw i JSDoc. Pilnuje tego linter. `'use client'` nie jest komentarzem. Powód, którego nie wyraża nazwa, stoi w tej specyfikacji albo w `docs/decisions/log.md`.
- **J3.** Plik robi jedną rzecz i ma najwyżej 200 linii, funkcja najwyżej 50. Kolejność w pliku: importy, typy, stałe, główna rzecz, jej części.
- **J4.** Typ propsów nie przyjmuje błędnych połączeń: sama ikona wymaga nazwy, czerwony baton jest tylko `soft` albo `ghost`. Typ jest wystawiony i nazywa się jak element: `ButtonProps`.
- **J5.** Lista wartości to stała tablica `as const`, a typ się z niej wyprowadza, więc strona i test mają tę samą listę. Bez `enum`, bez `interface`.
- **J6.** Stan pochodny liczy się w renderze. Efekt służy tylko rozmowie z czymś spoza Reacta. Zapamiętywanie robi React Compiler, ręcznego nie ma.
- **J7.** Obliczenie jest czystą funkcją z testem, a dotykanie DOM stoi osobno: wspólne w `behavior/`, a potrzebne jednemu elementowi w `<element>-drive.ts` w jego folderze, z wpisem w `doc.ts`. Gdy użyje go drugi element, prowadzący przenosi go do `behavior/`. Najpierw wszystkie odczyty, potem wszystkie zapisy. Liczbę z filaru skrypt czyta jedną funkcją, która rzuca błąd, gdy jej nie znajdzie.
- **J8.** Eksport ma nazwę; domyślny tylko tam, gdzie wymaga go Next. Pliki mają nazwy z łącznikami, funkcja zaczyna się od czasownika, typ i komponent od rzeczownika.
- **J9.** Kierunek importów (filar, zachowanie, klocek, element, demo) i brak pętli pilnuje linter; nieużywany eksport i plik wykrywa Knip.

# Odporność na błędy

[W: „kompletnej demo tessery, która będzie odporna na wszelkie błędy”] Błąd ma być niemożliwy do zrobienia, a dopiero gdy się nie da, wykryty testem.

| Błąd                                                                  | Co go zatrzymuje                                                                                                                                      |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| elementy w rzędzie mają różne wysokości                               | H dziedziczy się z kontenera, kontrolka nie ma `size`; `fit.spec` mierzy każdą parę                                                                   |
| kontrolki się stykają albo mają przypadkowy odstęp                    | rząd robi `group` albo `track`, odstęp ma nazwę, nie liczbę; `near.spec` mierzy każdy przykład i ekran                                                |
| napis, adres albo liczba wychodzi poza element                        | ucinanie i łamanie są w klocku; `edges.spec`: 320 i 120 px, słowo bez spacji, pusty napis, tekst powiększony dwa razy                                 |
| coś zjeżdża pod wciśniętą myszą i klik ginie                          | miejsce na błąd, słowo i licznik jest zarezerwowane; `still.spec` po każdej akcji                                                                     |
| klik przy brzegu ginie przez ugięcie                                  | ugina się wnętrze, pudełko stoi; test kliku 1 px od brzegu                                                                                            |
| drugi klik w trakcie pracy wysyła drugi raz                           | stan zajęty odrzuca akcję, a fokus zostaje                                                                                                            |
| część stoi w złym miejscu albo kolejności                             | tytuł, opis, ikona i akcje wchodzą propsami, więc kolejności nie da się zepsuć; część podana jako dziecko w złym miejscu zgłasza błąd po uruchomieniu |
| element bez nazwy dla czytnika, napis wbudowany w bibliotekę          | nazwę daje `label` albo Field, brak zgłasza uruchomienie i axe na każdym przykładzie; kontrakt źródeł                                                 |
| własny kolor, wielkość albo styl w aplikacji                          | typ ich nie przyjmuje, a element i tak je zdejmuje; reguły lintera w paczce                                                                           |
| ta sama rzecz zrobiona drugi raz                                      | zamknięta lista klocków; reguła `no-rebuilt-elements`                                                                                                 |
| okienko poza ekranem, pod innym albo ucięte                           | portal, kolejność z U9, wysokość wolnego miejsca; `layers.spec`                                                                                       |
| okienko traci tryb, akcent albo rozmiar fragmentu, z którego wyszło   | przenosi je `layer`; test w ciemnym fragmencie jasnej strony                                                                                          |
| podświetlenie mruga, klik wpada w szczelinę                           | szczelina należy do sąsiada; jeden mechanizm slidingu                                                                                                 |
| szybkie klikanie zostawia element w połowie ruchu                     | przerwany ruch zaczyna z bieżącego miejsca; test 20 zmian w sekundę                                                                                   |
| przeciąganie przerwane przez utratę okna zawiesza element             | jedna droga ciągnięcia, która kończy się przy każdej utracie wskaźnika; test                                                                          |
| usunięcie rzeczy z fokusem gubi klawiaturę                            | O5; test w Tag field, zakładkach, liście i Toaście                                                                                                    |
| wartość poza zakresem, `NaN`, pusta lista                             | jedna funkcja zakresu dla suwaka, liczby, postępu i podziału; test wartości skrajnych                                                                 |
| lista z tysiącami wierszy zacina stronę                               | `view` renderuje tylko widoczne wiersze; próba na 10 000                                                                                              |
| strona mignie w złym motywie albo React zgłosi niezgodność z serwerem | skrypt motywu przed pierwszą klatką; test eksportu statycznego                                                                                        |
| rozmycie i szpary przy skali 125 i 150 %                              | R3; pomiar w przeglądarce z prawdziwą skalą, bo zwykły zrzut tylko powiększa obraz                                                                    |
| układ od prawej do lewej, wyłączony ruch, wymuszone kolory            | te same testy w każdym z tych trybów                                                                                                                  |
| jeden zepsuty przykład wywraca stronę                                 | zepsuty przykład zatrzymuje budowę, a właściciel ogląda ostatnią udaną: podgląd podaje gotowe pliki, nie serwer w trakcie pracy                       |

- **E1.** Błąd znaleziony przez właściciela albo krytyka najpierw dostaje test, który go pokazuje, a dopiero potem poprawkę w filarze albo klocku, więc znika we wszystkich elementach naraz.

# Zachowanie i API

- **A1.** Każdy element działa klawiaturą według wzorców WAI-ARIA i ma nazwę dla czytnika.
- **A2.** Zachowanie bierze Base UI [W], a własny kod tylko tam, gdzie Base UI łamie wymaganie, z powodem w dzienniku; na pewno Slider, bo Base UI ustawia go szerokością. Zachowania z desktopu MangaShift przechodzą bez zmian. [W] Z v2 przechodzą zachowania, nie wygląd. [W]
- **A3.** Części same wskakują na miejsce, a złe miejsce jest zablokowane. [W: „nie piszemy stylów, tylko składamy”] Stałe części wchodzą propsami. Dziećmi są treść i rzeczy wpisane ręcznie, których jest wiele (wiersze menu, kafelki). Lista z danych i rzecz rysowana w dwóch miejscach to tablica.
- **A4.** Element nie ma wbudowanych napisów. [W] Napisy, które ma Base UI, element nadpisuje napisem od aplikacji.
- **A5.** Aplikacja nie poda `className`, `style` ani wielkości w pikselach. Wybiera wygląd, ton i kontener. [W]
- **A6.** Ta sama rzecz ma wszędzie tę samą nazwę:

| Nazwa                                                           | Co                                                                                             |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `variant`                                                       | wygląd: w Button solid, soft, raised, ghost; w Tabs folder, track; w Number field arrows, ends |
| `tone`                                                          | danger, success, warning, info; kontrolka przyjmuje tylko danger                               |
| `label`                                                         | nazwa elementu: widoczna albo dla czytnika                                                     |
| `<co>Label`                                                     | każdy inny napis, którego element potrzebuje sam: `closeLabel`, `increaseLabel`                |
| `icon`, `iconEnd`, `title`, `description`, `actions`, `trigger` | stałe części                                                                                   |
| `hint`, `error`                                                 | podpowiedź i błąd pola                                                                         |
| `value`, `defaultValue`, `onValueChange`                        | wartość sterowana i niesterowana                                                               |
| `onValueCommit`                                                 | wartość po puszczeniu ręki albo klawisza: Slider, Number field, Color picker, Splitter         |
| `bare`                                                          | element bez widocznej nazwy i wartości; nazwę dostaje czytnik: Slider, Progress                |
| `open`, `defaultOpen`, `onOpenChange`                           | okienko i okno                                                                                 |
| `openItems`, `defaultOpenItems`, `onOpenItemsChange`            | rozwinięte gałęzie i sekcje                                                                    |
| `items`, `tabs`                                                 | lista z danych; rzecz ma `id`, `title`, `icon`, `end`, `disabled`                              |
| `onSelect`, `onRemove`, `onClose`                               | akcja wiersza, usunięcie rzeczy, zamknięcie                                                    |
| `busy`, `disabled`, `required`, `name`, `format`                | stan i formularz                                                                               |
| `checked`, `defaultChecked`, `onCheckedChange`                  | włączone albo nie: Checkbox, Switch, Toggle, Choice card, wiersz menu                          |
| `chosenItems`, `defaultChosenItems`, `onChosenItemsChange`      | wiele wybranych rzeczy, lista `id`                                                             |
| `order`, `defaultOrder`, `onOrderChange`                        | kolejność, lista `id`                                                                          |
| `sort`, `defaultSort`, `onSortChange`                           | sortowanie: `{ column, direction }`                                                            |
| `columns`, `cell`, `numeric`, `compare`                         | kolumny Table                                                                                  |
| `shortcut`                                                      | skrót w wierszu, w tooltipie i na batonie                                                      |
| `empty`                                                         | zdanie pustej listy                                                                            |

- **A7.** Grupa w `items` to `{ title, items }`. Część pisana ręcznie nazywa się `<Element><Rzecz>`, na przykład `MenuItem`. Napis o jednej rzeczy z listy to funkcja `(item) => string`. Element przekazuje na główny znacznik `ref` i atrybuty natywne.
- **A8.** Element działa sterowany i niesterowany, w formularzu wysyła wartość jak pole natywne i pokazuje komunikat błędu przeglądarki.

# Wymagania jakościowe

Maszyna pomiaru to komputer właściciela, scena to strona testowa „Load” z 500 kontrolkami, przeglądarka to Chromium; „×4” znaczy procesor zwolniony czterokrotnie.

- **Q1.** Ruch, który biegnie sam, nie ma w klatce pracy głównego wątku, poza wyjątkami z D8. Ruch za ręką (podział, suwak, przenoszenie) mieści się w 16 ms na klatkę przy ×4.
- **Q2.** Hover i wciśnięcie nie renderują Reacta, poza listami Base UI, które same oznaczają wskazany wiersz (sześć wierszy myszą kosztuje 0,8 ms przy ×4), i kontrolką formularza, której wciśnięcie daje fokus (jeden render). Wybór renderuje raz. Zmiana motywu nie renderuje wcale.
- **Q3.** W spoczynku element nie ma warstwy kompozytora [W], a liczba nasłuchów na dokumencie nie rośnie z liczbą elementów.
- **Q4.** Na scenie: zmiana trybu do 50 ms i 250 ms przy ×4, zmiana rozmiaru do 50 i 250 ms, odpowiedź na klik do 200 ms przy ×4. Zmiana trybu układa tekst od nowa, bo P7 zmienia grubość liter.
- **Q5.** Style całej biblioteki mają najwyżej 30 kB po gzipie, element z własnym kodem najwyżej 3 kB, wyjątki z powodem w `doc.ts`. [W: limit jest miękki]
- **Q6.** Aktualne Chrome, Edge, Safari i Firefox. Główny cel to WebView2 na Windows. Funkcja tylko z jednej przeglądarki ma wersję zapasową.
- **Q7.** Telefon nie zacina się przy przewijaniu i otwieraniu. [W] Sprawdzane w emulacji dotyku przy ×4, a na prawdziwym urządzeniu przez właściciela.

# Demo

- **T1.** Trzy kolumny jak uiarc.dev, biało-czarno, wszystko zbudowane tylko z elementów Tessery. [W] Teksty po angielsku. [W] Logo w nagłówku jest zwykłym odnośnikiem, nie batonem. [W]
- **T2.** Demo jest kompletne [W] i ma części:
  - **Start:** jedno zdanie i pod nim działająca aplikacja złożona z liści.
  - **Installation, Theming, Changelog, MCP.** [W]
  - **Filary:** strona na filar: tabela wartości odczytana z CSS, przykład dobry i zły, próbka, na której przesuwa się H, rogi albo czas. Zmienia się próbka, nie strona pod kursorem. [W: „To skacze”]
  - **Klocki:** strona na klocek: rysunek z wymiarami, miejsca i osie odczytane z typu.
  - **Elementy:** strona na element według T5.
  - **Zgranie:** wszystkie elementy jednoliniowe w jednym rzędzie, w jednej kolumnie i w jednej karcie. To ten sam ekran, który mierzy `fit.spec`.
  - **Ekrany:** ustawienia, edytor z panelami, lista z filtrami, pulpit, logowanie.
  - **Review:** oceny właściciela.
- **T3.** Wszystko z M8 zmienia się w górnym pasku, z każdej strony. [W: „Gdzie ja mogę kolory zmieniać?”] Panel nie zmienia miejsca, gdy zmienia się strona pod nim.
- **T4.** Przełącznik „Measures” rysuje na każdym przykładzie wysokość H, linię treści, odstępy i środki rogów, zmierzone na żywo.
- **T5.** Strona elementu: podgląd, wyglądy, użycie, przykłady w zestawie z innymi elementami, API, klawiatura, klocki (odczytane z importów), inspiracja z linkami. [W] Przykłady menu są rozbudowane: grupy, ikony, skróty, znaki, podmenu. [W]
- **T6.** Na liście stoją tylko elementy, które przeszły „Oddanie”. [W: „nie pokazujesz mi go”] Kilka wyglądów widać tylko wtedy, gdy każdy jest poprawny i różny. [W]
- **T7.** Ocena właściciela to „Good” albo „Needs work” z uwagą; prowadzący czyta ją z przeglądarki.
- **T8.** Logo wybiera właściciel z dwudziestu wariantów. [W] Jest częścią nazwy „tessera” i pokazuje, czym jest: kafelek, który układa się w mozaikę. [W]

# Oddanie

Element trafia do właściciela dopiero wtedy, gdy wszystkie punkty są spełnione. [W: „człowiek może na to spojrzeć i powiedzieć, że jest dobre”]

1. Obejrzane wzory z `docs/research/patterns.md` i nazwane, co z nich wzięto.
2. Złożony tylko z klocków; wszyscy strażnicy zieloni.
3. Obejrzany w powiększeniu: cztery rozmiary, pięć rodzajów rogów, dwa tryby, skala 100, 125 i 150 %.
4. Obejrzany obok pięciu innych elementów w rzędzie, w kolumnie i w karcie.
5. Każdy ruch obejrzany klatka po klatce.
6. Klawiatura, czytnik, długi napis, pusty stan, błąd i dotyk sprawdzone.
7. Dwóch niezależnych krytyków (wygląd; zachowanie i kod) nie ma już uwag, a prowadzący obejrzał go sam na końcu.
8. Budżet z Q1–Q5 zmierzony.

# Zakazane

- Szkic, słaby wariant albo niedokończony element pokazany właścicielowi.
- Powielanie, zanim wzorzec rodziny przejdzie „Oddanie”.
- Wygląd wymyślony bez obejrzanego wzoru.
- Wysyłka na GitHuba bez słowa właściciela.

# Warunki sukcesu

- Każda para elementów jednoliniowych jest równa: `fit.spec` zielony w każdym rozmiarze, rogach i skali.
- Zero własnych plików wyglądu, zero selektorów z nazwą elementu, zero liczb poza filarem: css-layers.
- Tabele tej specyfikacji zgadzają się z przeglądarką i z typami: test umowy.
- Zmiana H z 32 na 40 w jednym miejscu zmienia całą stronę bez jednej poprawki: próba na żywo.
- Nowy element (na przykład „File row”) powstaje z klocków w jednym folderze: próba z wykonawcą, który nie zna rozmowy.
- Właściciel ocenia każdy element na jego stronie; przyjęty jest tylko na jego słowo.

# Odłożone

- Neon i szkło, bo podstawą jest biel i czerń. Gdy wrócą: szkło tylko w panelach i okienkach, nigdy w karcie [W]; neon w trzech stopniach (brak, mały, pełny) i nigdy na tekście [W].
- Edytor tekstu, bo wymaga zewnętrznego silnika.
- Kwestie układu, o których właściciel chciał porozmawiać (23.12), bo ich jeszcze nie powiedział.

# Odrzucone

- Własny przepis elementu, bo z sześciu wspólnych zrobiło się 68.
- Tor, który rośnie na zewnątrz kafelka, bo był o 9 px wyższy od pola obok.
- Skala wysokości co 4 px, bo ¾ i ⅛ z 28 i 36 wypadają na pół piksela, a stopnie obok siebie wyglądają na pomyłkę.
- Ikona bliżej brzegu niż napis w wierszu i w polu, bo w karcie tytuł, ikona i napis stały na trzech liniach. W batonie jest bliżej (Z3), bo tam nie ma linii treści, a decyduje równowaga dwóch boków.
- Czerń dodawana do żółtego akcentu pod kursorem, bo robił się musztardowy.
- Biały kafelek z toru jako podniesiony baton, bo na białej karcie znikał.
- Bok batona 18 px z v2, bo tylko ½ H daje przy `full` ten sam bok batonowi, kafelkowi i wierszowi.
- Squircle przy `full`, bo okienko miało w rogu dwa razy grubszą szczelinę niż na boku.
- Dwie szarości wypełnień (pole i tor), bo obok siebie wyglądały na pomyłkę.
- Akcent na linkach, pierścieniu i wybranym wierszu, bo żółty miał 1,9 : 1, a czerwony wyglądał jak błąd.
- Sliding 300 ms, bo kursor wyprzedzał podświetlenie o dwa wiersze; 120 ms, bo właściciel: „strasznie szybko chodzi”.
- Skala całego batona, bo klik przy brzegu ginął.
- Gęstość, odcienie szarości, rodzaje slidingu i zestawy krojów, bo ma być jeden styl.
- Ciemny tryb narysowany przez prowadzącego („kompletna katastrofa”), tło #080808 („za ciemny”) oraz wzory Apple, Linear i shadcn, porównane w `docs/research/dark.md`.

# Otwarte

- Nic. Każda następna wątpliwość trafia tutaj, zanim ktoś ją rozstrzygnie.

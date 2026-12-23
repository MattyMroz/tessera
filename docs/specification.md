---
kind: specification
status: draft
updated: 2026-12-23
---

# Specyfikacja: Tessera, standardy

Stan: w toku, wersja 3, po pierwszej rundzie obalania.

Jedyne miejsce, w którym stoją zasady biblioteki. Znacznik **[W]** mówi, że zasada to słowa właściciela (cytat, data i plik: `docs/decisions/owner.md`). Wszystko bez znacznika to decyzja prowadzącego z upoważnienia („Ja chcę mieć jak najmniejszy udział”, 23.12), którą właściciel cofa jednym słowem.

## Cel

Biblioteka elementów React (`@mattymroz/tessera`), z której właściciel składa każdą swoją aplikację i stronę bez pisania stylów.

Najważniejsze: **wszystko tworzy jedną całość.** \[W: „Wszystko ma ze sobą się spinać […] ma mieć jedno źródło prawdy […] ma tworzyć tak naprawdę całość”\] Baton, pole, przełącznik i wiersz listy postawione obok siebie wyglądają jak jedna rzecz, a ta sama zasada daje ten sam wynik w każdym rozmiarze, trybie i na każdym ekranie.

Udało się, gdy właściciel patrzy na dowolny ekran złożony z elementów i nie ma się do czego przyczepić, a zbudowanie nowego elementu to złożenie gotowych części.

## Powód

23.12 właściciel odrzucił wszystkie 87 elementów: „One się tak trochę nie zgrywają razem”, „Kazałem ci budować na filarach”. Pomiar pokazał przyczynę: 62 elementy miały własny zestaw reguł wyglądu, więc wiersz listy miał 24, 28, 34, 36, 37 albo 44 px, pole 28 px stało obok przełącznika 37 px, a ten sam ruch góra-dół trwał 120, 200, 280 albo 320 ms.

## Nazwy

- **Filar:** reguły i liczby jednej sprawy (rozmiar, ruch…). Jedyne miejsce, w którym stoi liczba, kolor albo czas.
- **Klocek:** wspólna część wyglądu złożona z filarów (pudełko, tor, wiersz…).
- **Element:** to, co importuje aplikacja. Składa klocki i dodaje zachowanie; własnego wyglądu nie ma.
- **Wzorzec:** element, na którym powstaje kod całej rodziny. Pozostałe elementy rodziny używają tego kodu.
- **Komórka:** kafelek o wysokości H: na początku ikona, potem napis, na końcu dodatek. Baton, pole, kafelek przełącznika i wiersz listy to komórki.
- **H:** wysokość komórki. **r:** promień komórki. **R:** promień powierzchni. **S:** odległość pierwszej rzeczy od brzegu komórki.
- **Tusz:** kolor treści, z którego robi się też wypełnienia i linie. **Podłoże:** poziom, na którym coś leży.
- **Okienko:** menu, lista, popover, toast. **Okno:** dialog i panel boczny. **Powierzchnia:** karta, panel, okienko i okno razem.

## Zakres

- Dziesięć filarów, siedemnaście klocków na wspólnej podstawie `cell`, 103 elementy z listy niżej, liście (układ całej aplikacji), kompletne demo z dokumentacją, logo.
- Lista elementów obejmuje 87 dzisiejszych i każdy, który jest w co najmniej trzech z dwunastu zmierzonych bibliotek. [W: „wszystkie elementy, które są możliwe w UI”]

## Poza zakresem

- Edytor tekstu, kreator reguł i graf gałęzi (elementy zaawansowane), przełączenie MangaShift na Tesserę, wydanie paczki, wysyłka na GitHuba bez słowa właściciela.

# Jedno źródło prawdy

[W: „Jeżeli są dwa źródła prawdy, oznacza to, że cała tessera jest błędnie zrobiona”] Każdy fakt stoi raz. Kto go potrzebuje, czyta go stamtąd.

| Fakt                                          | Jedyne miejsce                | Kto czyta                                                                    |
| --------------------------------------------- | ----------------------------- | ---------------------------------------------------------------------------- |
| liczba, kolor, czas, krzywa                   | `pillars/<filar>/<filar>.css` | klocki; skrypt, strona filaru i testy przez przeglądarkę                     |
| zasada i jej powód                            | ta specyfikacja               | `AGENTS.md`, skille i plany tylko tu linkują                                 |
| miejsca i osie klocka, propsy elementu        | typ w `<nazwa>.tsx`           | strona, test porównujący typ z selektorami CSS                               |
| lista filarów, klocków i elementów            | foldery na dysku              | eksport paczki, menu demo, testy                                             |
| opis elementu                                 | `<nazwa>.doc.ts`              | strona, dokument w paczce, lista dla agentów                                 |
| przykład                                      | `<nazwa>.demo.tsx`            | strona, testy, zrzuty                                                        |
| wyjątek elementu (pomiar DOM, limit rozmiaru) | jego `doc.ts`, z powodem      | testy                                                                        |
| wybory wyglądu i wartości domyślne            | `theme/choices.ts`            | skrypt motywu, panel Appearance; strażnik porównuje je z selektorami filarów |
| kolejność plików CSS                          | `tessera.css`                 | budowanie; strażnik porównuje ją z folderami                                 |
| decyzje właściciela                           | `docs/decisions/owner.md`     | ta specyfikacja                                                              |
| wzory z adresami                              | `docs/research/patterns.md`   | wykonawcy, sekcja „Inspiracja” na stronie elementu                           |

Liczba stoi w tej specyfikacji tylko w tabeli, a zdania używają jej nazwy. Test czyta tabele z tego pliku i porównuje je z przeglądarką, więc specyfikacja i filar nie mogą się rozejść. Kopii liczb w TypeScripcie nie ma, bo ktoś musiałby liczyć te same wzory drugi raz.

# Model

- **M1.** Są trzy piętra: filar → klocek → element. Piętro czyta tylko piętra niższe. [W]
- **M2.** Liczba, kolor i czas istnieją tylko w filarze. Klocek liczy z nich wzorem, element nie zna żadnej. [W] Wyjątek z nazwy: progi szerokości (U2), bo zapytanie kontenera nie czyta zmiennej; test porównuje je z filarem.
- **M3.** Element nie ma własnego pliku wyglądu, bez wyjątków. [W]
- **M4.** Gdy elementowi czegoś brakuje, klocek dostaje oś albo miejsce nazwane od rzeczy, nie od elementu. Oś ma co najmniej dwóch użytkowników; oś jednego użytkownika to własny przepis pod inną nazwą. W filarze i klocku nie ma selektora z nazwą elementu.
- **M5.** Element rozstawia swoje klocki klockiem `group`, więc w folderze elementu nie ma pliku CSS.
- **M6.** Rzecz raz zrobiona nie powstaje drugi raz. [W: „Nie rób podwójnych”] Elementy, które różni tylko rola, nazwa albo jeden prop, mają jeden kod: 18 kodów niesie 63 nazwy. Pochodny importuje wzorzec, nigdy odwrotnie.
- **M7.** Każda zasada ma strażnika: test, regułę lintera albo typ. Zasada bez strażnika jest życzeniem, a strażnik liczy się dopiero wtedy, gdy złapał błąd wstawiony celowo.
- **M8.** Aplikacja wybiera: tryb (jasny, ciemny), akcent, rogi, rozmiar, ruch (włączony, wyłączony) i platformę (aplikacja, strona). Nic więcej. [W: „jeden styl kolorystyczny, jeden styl ruchu”] Gęstość, odcień szarości, rodzaj slidingu, krzywa rogu i zestaw krojów wypadają.

# Filary

Każdy filar ma ten sam opis: co robi, dlaczego, zasady, jak to wygląda, wzór, kto pilnuje. [W: „każdy standard opisać, co robi, dlaczego robi, jak powinien wyglądać”]

## 1. Rozmiar (`size`)

**Co robi:** z jednej liczby H liczy wysokość i wnętrze każdej kontrolki i każdego wiersza.

**Dlaczego:** gdy wszystko jest ułamkiem jednej liczby, elementy są równe same z siebie, a proporcje zostają te same w każdym stopniu. Pięć na pięć zmierzonych bibliotek (shadcn, Radix, Primer, Mantine, uiarc) ma jedną wysokość pola, przycisku i przełącznika.

- **R1.** H ma pięć stopni co 8 px: `xs` 16, `sm` 24, `md` 32, `lg` 40, `xl` 48. Domyślny jest `md`. [W: „takie, jak jest updates daily”, czyli 32] Kontrolki mają stopnie od `sm`; `xs` służy tylko znakom i etykietom, bo w 16 px nie mieści się ani palec, ani ogonek litery „y”.
- **R2.** Wszystko inne jest wzorem z H:

| Część                                              | Wzór          | xs  | sm  | **md** | lg  | xl  |
| -------------------------------------------------- | ------------- | --- | --- | ------ | --- | --- |
| komórka                                            | H             | 16  | 24  | **32** | 40  | 48  |
| margines środka `inset`                            | ⅛ H           | 2   | 3   | **4**  | 5   | 6   |
| środek: kafelek w torze, baton i tag w polu        | H − 2 `inset` | 12  | 18  | **24** | 30  | 36  |
| drugi poziom: krzyżyk w tagu                       | H − 4 `inset` | 8   | 12  | **16** | 20  | 24  |
| ikona i znak wyboru                                | ½ H           | 8   | 12  | **16** | 20  | 24  |
| kropka                                             | ¼ H           | 4   | 6   | **8**  | 10  | 12  |
| szyna postępu                                      | ⅛ H           | 2   | 3   | **4**  | 5   | 6   |
| pasek z kontrolkami, wiersz ustawienia z kontrolką | H + 2 `inset` | 20  | 30  | **40** | 50  | 60  |
| ikona na drugim poziomie                           | ⅜ H           | 6   | 9   | **12** | 15  | 18  |
| Switch: tor                                        | środek        |     | 18  | **24** | 30  | 36  |
| Switch: szerokość toru                             | 1¾ toru       |     | 32  | **42** | 53  | 63  |
| Switch: kciuk                                      | ¾ toru        |     | 14  | **18** | 22  | 27  |
| najmniejszy cel kliknięcia                         | 24 px         |     | 24  | **24** | 24  | 24  |
| najmniejsza szerokość batona z napisem             | 2,5 H         |     | 60  | **80** | 100 | 120 |
| H na dotyku                                        | H + 8 px      | 24  | 32  | **40** | 48  | 56  |

- **R3.** Każda wartość rośnie ze stopniem [W: „po to są rozmiary, żeby dostosowywać”] i stoi na pełnym pikselu ekranu, także przy skali Windows 125 i 150 % (monitor właściciela ma 125 %). Filar zaokrągla do piksela ekranu H, marginesy, odstępy, S i ikonę, a środek to H minus dwa zaokrąglone marginesy, więc góra i dół są zawsze równe. Kciuk Switcha to tor minus dwa zaokrąglone marginesy, więc zawsze jest kołem.
- **R4.** Element jednoliniowy ma na zewnątrz dokładnie H: baton, pole, lista rozwijana, przełącznik, zakładki, pasek narzędzi, suwak, wiersz listy, menu i tabeli, nagłówek grupy. Krawędź leży w środku. [W] Wiersz z dwiema liniami ma wysokość treści i `gap` z góry i z dołu, czyli 48 w `md`.
- **R5.** Znak mniejszy od H stoi pośrodku komórki H i nie zmienia rytmu. Checkbox i Radio mają rozmiar ikony. Switch ma tor wysoki jak środek. [W: kciuk ¾ toru, „switche powinny być też takie większe”: rośnie z 21 × 37 do 24 × 42]
- **R6.** Etykieta (Badge, Tag, Kbd, licznik) ma wysokość linii tekstu, w którym stoi: 20 w `md`. Zawsze, także w polu i w wierszu, więc niczego nie rozpycha. Etykieta z krzyżykiem w polu jest kontrolką i ma wysokość środka.
- **R7.** Rozmiar ustawia tylko kontener: motyw, Group i powierzchnia. Kontrolka nie ma propa `size`. [W: „Nie może być, że jeden baton jest większy, drugi jest mniejszy”] Własny rozmiar mają tylko rzeczy, które nie trzymają rzędu: Avatar, Picture, Icon, Spinner.
- **R8.** Na dotyku (`pointer: coarse`) H rośnie w każdym stopniu, a tekst w polu ma wielkość z `md` na dotyku albo większą, bo iPhone powiększa stronę po wejściu w mniejszy.
- **R9.** Żaden cel nie jest mniejszy niż w tabeli. [W: przy dotyku; WCAG 2.5.8] Znak z napisem jest klikalny w całej komórce, a mniejszy znak ma niewidoczne pole trafienia. Wyjątek z nazwy: para strzałek w Number field, bo to samo robią pisanie, klawisze i ciągnięcie.
- **R10.** Sama ikona to kwadrat H × H. Baton z napisem ma najmniejszą szerokość z tabeli, ale nigdy więcej niż rodzic; wyłącza to `hug`. Kafelki jednego toru są równe, chyba że tor ma `share="content"` (zakładki, filtry). [W]

**Jak to wygląda:** baton, pole, lista rozwijana i przełącznik w jednym rzędzie mają jedną górną i jedną dolną krawędź, a ich napisy stoją na jednej linii, w każdym stopniu.

**Wzór:** skala Radix Themes (24, 32, 40, 48).

**Kto pilnuje:** `fit.spec`: wszystkie elementy jednoliniowe w jednym rzędzie, każda para, każdy stopień, każde rogi, dotyk, skale 100, 125 i 150 %. Wysokość: różnica 0 px. Środek liter: do 0,5 px.

## 2. Zgranie (`fit`)

**Co robi:** mówi, gdzie elementy stoją względem siebie: obok, jeden w drugim i jeden pod drugim.

**Dlaczego:** [W] „Ten filar nie ma być tylko do paddingów. Ma się dostosować do tego, jak te elementy ze sobą współgrają”. Równa wysokość nie wystarczy, gdy odstęp i krawędź wybiera każdy element sam.

- **Z1.** Odstępów jest siedem i każdy ma jedno znaczenie. Rzeczy, które należą do siebie, stoją bliżej niż obce:

| Nazwa     | Wzór        | md  | Między czym                                                                                           |
| --------- | ----------- | --- | ----------------------------------------------------------------------------------------------------- |
| `seam`    | 2 px        | 2   | kafelki jednego toru, wiersze jednej listy, sklejone batony [W]                                       |
| `inset`   | ⅛ H         | 4   | brzeg toru, pola i okienka a komórka w środku; tytuł i jego opis                                      |
| `gap`     | ¼ H − 2     | 6   | ikona i napis; nazwa pola, pole i podpowiedź; brzeg wiersza dwuliniowego                              |
| `near`    | ¼ H         | 8   | osobne kontrolki w rzędzie, akcje, panele                                                             |
| `stack`   | ½ H         | 16  | wiersze formularza, akapity                                                                           |
| `pad`     | `inset` + S | 20  | brzeg powierzchni a treść; części powierzchni między sobą [W: „za małe paddingi pomiędzy elementami”] |
| `section` | H + 8       | 40  | sekcje strony                                                                                         |

- **Z2. Bok komórki** S zależy od rogu (liczby dla `md`):

| Nazwa | Wzór        | full | lg  | md  | sm  | none |
| ----- | ----------- | ---- | --- | --- | --- | ---- |
| S     | ⅜ H + ¼ r   | 16   | 15  | 14  | 13  | 12   |
| `pad` | `inset` + S | 20   | 19  | 18  | 17  | 16   |

Pierwsza rzecz w komórce, napis, ikona albo znak, stoi S od brzegu. Napis po ikonie stoi `gap` za nią. Ostatni napis stoi S od drugiego brzegu, a ikona na końcu stoi pośrodku kwadratu H. Powód ¼ r: łuk zabiera napisowi (1 − π/4) promienia, czyli prawie ćwierć ([Haz](https://x.com/diegohaz/status/2126399656791822658)).

- **Z3. Jeden rząd:** wszystko ma H, litery stoją na jednej linii, między osobnymi kontrolkami jest `near`. [W]
- **Z4. Jeden w drugim:** to, co stoi w torze albo w polu, stoi `inset` od górnej, dolnej i bocznej krawędzi. Wzór na S jest samopodobny: napis w kafelku stoi od brzegu toru dokładnie tak daleko jak napis batona od brzegu batona, więc żaden poziom nie wymaga osobnej liczby.
- **Z5. Linia treści:** przez powierzchnię idzie jedna pionowa linia z lewej i jedna z prawej, `pad` od brzegu. Stoją na niej tytuł, opis, pole, nagłówek grupy, komórka tabeli i pierwsza rzecz każdego wiersza. Górę liczy się od wersalików, więc góra i bok są równe. [W: „by było symetrycznie do kontenera i średnicy zaokrąglenia”]
- **Z6. Komórka bez tła** (wiersz listy, cichy baton, krzyżyk w rogu) wystaje poza linię treści o S, więc jej tło po najechaniu stoi `inset` od brzegu powierzchni, a napis zostaje na linii. Lista na końcu powierzchni wystaje tak samo w dół. Okienko z listą to ten sam układ bez tytułu.
- **Z7. Jedna lista:** gdy choć jeden wiersz ma ikonę albo znak, napisy wszystkich wierszy zaczynają się w tym samym miejscu. Gdy żaden nie ma, stoją na linii treści.
- **Z8. Formularz:** każdy wiersz ma co najmniej H, także z checkboxem albo Switchem, więc odległości są równe. Błąd staje w miejscu podpowiedzi, a pole bez podpowiedzi ma na niego wolną linię, więc nic pod nim nie zjeżdża.
- **Z9. Akcje** stoją przy prawej krawędzi, najważniejsza ostatnia. W kontenerze węższym niż `narrow` stoją jedna pod drugą na całą szerokość.
- **Z10.** Dwie osobne kontrolki nigdy się nie stykają. [W] Albo dzieli je `near`, albo należą do jednego toru i dzieli je `seam`.
- **Z11.** Szczelina między kafelkami i wierszami należy do sąsiada, więc podświetlenie nie mruga, a klik nie wpada w pustkę ([Haz](https://x.com/diegohaz/status/2129995311670051095)).
- **Z12.** Nic nie wychodzi poza rodzica. [W] Długi napis urywa się wielokropkiem i pokazuje całość pod kursorem, akapit łamie słowo w dowolnym miejscu, tor się przewija.
- **Z13.** Nic nie rusza się pod ręką. [W: „To skacze”] Po żadnej akcji kontrolka pod kursorem ani jej sąsiedzi nie zmieniają miejsca, chyba że właśnie to jest skutkiem akcji (rozwinięcie, przeciągnięcie). Zmieniające się słowo i liczba mają zarezerwowane miejsce na najdłuższą wartość.

**Jak to wygląda:** przez kartę z tytułem, polami, listą z ikonami i akcjami da się przeciągnąć jedną pionową linię z lewej i jedną z prawej, i dotyka ona każdej części.

**Wzór:** Linear (ikony i nagłówki grup w kolumnie bocznej na jednej linii).

**Kto pilnuje:** `fit.spec` (rząd, kolumna, zagnieżdżenie, linia treści), `edges.spec` (`narrow` i 120 px), `still.spec` (po każdej akcji sąsiedzi stoją), `near.spec` (na każdym przykładzie i ekranie żadne dwie kontrolki spoza jednego toru nie stoją bliżej niż `near`), linter `no-touching-controls` w jednym pliku.

## 3. Kształt (`shape`)

**Co robi:** liczy każdy róg z jednego wyboru „rogi”.

**Dlaczego:** [W] „Tak powinny zaokrąglenia wszędzie działać […] zrobione matematycznie, kółka”. Gdy róg wewnętrzny nie ma wspólnego środka z zewnętrznym, szczelina między nimi jest w rogu grubsza niż na boku.

- **K1.** Rogi mają pięć stopni, każdy to część wysokości k: `full` ½, `lg` 5⁄16, `md` 3⁄16, `sm` ⅛, `none` 0. Domyślny jest `full`, prawdziwa kapsuła. [W]
- **K2.** Wszystkie rogi biblioteki (liczby dla `md`):

| Gdzie                                          | Wzór                  | full | lg  | md  | sm  | none |
| ---------------------------------------------- | --------------------- | ---- | --- | --- | --- | ---- |
| komórka r, także pole na wiele linii           | k · H                 | 16   | 10  | 6   | 4   | 0    |
| komórka w komórce                              | max(r − `inset`, ½ r) | 12   | 6   | 3   | 2   | 0    |
| powierzchnia R, także w innej powierzchni      | r + min(`inset`, r)   | 20   | 14  | 10  | 8   | 0    |
| obraz w powierzchni, odległy o d od jej brzegu | max(R − d, ½ R)       |      |     |     |     | 0    |
| styk sklejonych komórek                        | min(`inset`, r)       | 4    | 4   | 4   | 4   | 0    |
| Checkbox                                       | min(k, 5⁄16) · ½ H    | 5    | 5   | 3   | 2   | 0    |
| etykieta (Badge, Tag, licznik)                 | k · linia             | 10   | 6   | 4   | 3   | 0    |
| Kbd                                            | min(k, 5⁄16) · linia  | 6    | 6   | 4   | 3   | 0    |
| pierścień fokusu wokół komórki                 | r + `seam`, 0 przy 0  | 18   | 12  | 8   | 6   | 0    |
| mnożnik promienia w krzywej squircle           |                       | 1    | 1,6 | 1,6 | 1,6 | 1    |

- **K3.** Zawsze koło: Radio, kropka, awatar osoby, próbka koloru, spinner. Zawsze kapsuła: Switch. [W]
- **K4.** Przy `full` każdy róg jest łukiem koła, bo tylko wtedy okienko pasuje do kapsuły w środku. Przy `lg`, `md` i `sm` róg ma krzywą squircle tam, gdzie przeglądarka ją zna, z promieniem powiększonym mnożnikiem z tabeli (najwyżej ½ wysokości), żeby wyglądał tak samo duży. [W: squircle]
- **K5.** Sklejone elementy mają na zewnątrz r, a w miejscu styku mały róg z K2. Robi to klocek toru sam, element nie wie, że jest sklejony. [W: „automatyczne łączenia”]
- **K6.** Zakładka teczkowa ma jeden promień dla rogu wypukłego i wklęsłej stopki, a gdy do brzegu arkusza jest mniej niż dwa promienie, stopka ma pół szczeliny, a róg arkusza resztę ([Haz 1](https://x.com/diegohaz/status/2129685221671113043), [Haz 2](https://x.com/diegohaz/status/2122014119511703753)). Pierwsza zakładka ma bok `pad`, więc jej napis stoi na linii treści arkusza. [W]
- **K7.** Wycięcie wokół znaku ma wspólny środek ze znakiem i promień większy o `seam`.
- **K8.** Linia ma jeden piksel ekranu przy każdej skali.

**Jak to wygląda:** przy `full` szczelina między torem a kafelkiem i między okienkiem a wierszem ma tę samą grubość na boku i w rogu.

**Wzór:** posty Haza z obliczeniami rogów.

**Kto pilnuje:** `fit.spec`: przy `full` i `lg` szczelina w rogu i na boku różni się o najwyżej 0,5 px; przy pozostałych wynik równa się wzorowi, bo tam róg z definicji jest grubszy.

## 4. Pismo (`type`)

**Co robi:** daje role tekstu. Element wybiera rolę, nigdy wielkość.

**Dlaczego:** gdy każdy element dobiera wielkość sam, ten sam opis ma w dwóch miejscach dwie wielkości. Role rosną z H, bo inaczej w dużym stopniu tytuł karty jest mniejszy od tekstu pod nim.

- **P1.** Role (wielkość / linia w px):

| Rola      | Wzór                       | sm      | **md**      | lg      | xl      | Grubość | Gdzie                                                         |
| --------- | -------------------------- | ------- | ----------- | ------- | ------- | ------- | ------------------------------------------------------------- |
| `label`   | ¼ H + 6                    | 12 / 16 | **14 / 20** | 16 / 24 | 18 / 28 | 500     | napis kontrolki, nazwa pola                                   |
| `body`    | ¼ H + 6                    | 12 / 16 | **14 / 20** | 16 / 24 | 18 / 28 | 400     | tekst, wartość pola, wiersz listy                             |
| `caption` | `label` − 2, od 12         | 12 / 16 | **12 / 16** | 14 / 20 | 16 / 24 | 400     | podpowiedź, skrót, czas, Badge, Kbd, tooltip, nagłówek tabeli |
| `group`   | jak `caption`, wersaliki   | 12 / 16 | **12 / 16** | 14 / 20 | 16 / 24 | 500     | nagłówek grupy w liście [W]                                   |
| `code`    | `label` − 1, od 12         | 12 / 16 | **13 / 20** | 15 / 24 | 17 / 28 | 400     | kod                                                           |
| `title`   | `label` + 2                | 14 / 20 | **16 / 24** | 18 / 28 | 20 / 28 | 600     | karta, okno                                                   |
| `lead`    | `label` + 2                | 14 / 20 | **16 / 24** | 18 / 28 | 20 / 28 | 400     | zdanie pod tytułem strony                                     |
| `heading` | ½ H + 4                    | 16 / 24 | **20 / 28** | 24 / 32 | 28 / 36 | 600     | sekcja w aplikacji                                            |
| `display` | ¾ H + 4                    | 22 / 30 | **28 / 36** | 34 / 42 | 40 / 48 | 600     | tytuł strony, sekcja strony internetowej                      |
| `hero`    | 36 do 56, zależnie od okna |         |             |         |         | 600     | raz na stronie internetowej [W]                               |

- **P2.** Linię i odstęp liter liczą wzory:

| Co                                     | Wzór                                     |
| -------------------------------------- | ---------------------------------------- |
| linia do 18 px                         | 2 × wielkość − 8                         |
| linia powyżej 18 px                    | wielkość + 8                             |
| linia `hero`                           | 1,08 × wielkość                          |
| linia `code`                           | linia tekstu, w którym stoi              |
| odstęp liter w em (wzór autora Intera) | −0,0223 + 0,185 · e^(−0,1745 · wielkość) |
| odstęp liter wersalików                | +0,05 em                                 |

- **P3.** Mniej ważny tekst jest cichszy kolorem, a dopiero potem mniejszy. Wybór nie zmienia grubości, więc napis się nie rusza.
- **P4.** Każdy napis w jednej linii i pierwsza linia powierzchni są przycięte do wersalików, więc odległość liczy się od liter; przycięcie jest zaokrąglone do piksela ekranu, żeby nic pod nim nie stało na ułamku. Pola do pisania przyciąć się nie da, więc dostaje podpórkę linii pisma i jego tekst stoi na tej samej linii co napis batona.
- **P5.** Liczby, które się zmieniają albo stoją w kolumnie, mają cyfry równej szerokości i zmieniają się od razu. [W: „dla liczb ma być normalnie”]
- **P6.** Akapit ma najwyżej 65 znaków w wierszu.
- **P7.** Kroje to Inter (plik `wght`) i Cascadia Code, dołączone do paczki. [W]

**Jak to wygląda:** na rozmytym zrzucie widać kolejność: tytuł, treść, opis.

**Wzór:** Vercel Geist i skala autora Intera.

**Kto pilnuje:** test umowy (tabela wyżej kontra przeglądarka), kontrakt źródeł (wielkość pisma tylko z roli), odstępy WCAG 1.4.12.

## 5. Barwa (`color`)

**Co robi:** daje role koloru. Element zna rolę („tusz”, „wypełnienie”), nigdy kolor.

**Dlaczego:** tryb i akcent zmieniają się w jednym miejscu, a każda para tekst–tło ma policzony kontrast.

- **B1.** Podstawa jest biało-czarna: główny baton jest czarny na jasnym i jasny na ciemnym. [W]
- **B2.** Role:

| Rola                                                      | Jasny                     | Ciemny                          |
| --------------------------------------------------------- | ------------------------- | ------------------------------- |
| tusz: treść, ikony, główny baton, włączony znak           | #141417                   | #f2f2f2                         |
| cichy: opis, podpowiedź, skrót, wartość pusta             | #60606a                   | #b4b4b4                         |
| napis na tuszu                                            | #ffffff                   | #141414                         |
| wypełnienie: pole, tor, cichy baton, Badge, Kbd           | 6 % tuszu                 | 4,3 % bieli i krawędź 6 % bieli |
| cienkie: szyna postępu, tor wyłączonego Switcha, szkielet | 16 % tuszu                | 12 % bieli                      |
| linia                                                     | #e1e1e6                   | 7 % bieli                       |
| krawędź pustego znaku (Checkbox, Radio)                   | 50 % tuszu                | 42 % bieli                      |
| sukces, ostrzeżenie, informacja: tylko znak               | #1b9247 #db640e #256fde   | #52d678 #ffbf4b #59a4ff         |
| błąd i rzecz niszcząca: znak i napis                      | #b52b2b na 10 % czerwieni | #ff6e6e na 12 % czerwieni       |

- **B3.** Wypełnienie jest jedno i ma krycie, więc na karcie, w okienku i na obszarze pracy odcina się tak samo. Powód: pole, tor i cichy baton w trzech podobnych szarościach wyglądają na pomyłkę.
- **B4.** Tekst ma dwa stopnie: tusz i cichy. Progi, które liczy test na każdym podłożu, na którym rola może stać:

| Para                                      | Próg                                       |
| ----------------------------------------- | ------------------------------------------ |
| tusz                                      | APCA Lc 75                                 |
| cichy                                     | 4,5 : 1 i APCA Lc 55                       |
| pierścień, krawędź znaku i pola z fokusem | 3 : 1                                      |
| krok stanu, sąsiednie poziomy w ciemnym   | 0,028 jasności OKLab                       |
| napis biały na akcencie                   | akcent ciemniejszy niż 0,75 jasności OKLCH |
| najjaśniejszy własny akcent               | 0,82 jasności OKLCH                        |

- **B5.** Akcent tylko wypełnia: główny baton, włączony znak, postęp. Litery, linie, pierścień i wybór są w tuszu, więc biblioteka jest czytelna przy każdym akcencie, także własnym. [W: „akcent strasznie dużo zabiera”] Dziś przy żółtym link i pierścień miały 1,9 : 1.
- **B6.** Akcentów jest dwadzieścia: czerń i dziewiętnaście barw, do tego własny, nie jaśniejszy niż próg. [W: „Ja chcę mieć dużo kolorów do wybrania”] Napis na akcencie jest biały, a tylko na bardzo jasnym (żółty, bursztynowy, limonkowy) ciemny. [W: „białe lepiej wygląda”] Wybiera go jeden wzór w filarze, więc działa też dla własnego.
- **B7.** Status niesie znak: kropka albo ikona. Napis jest w tuszu, tło to zwykłe wypełnienie. [W: czerwony „wypala oczy”, Badge „radioaktywne”] Wyjątkiem jest błąd i rzecz niszcząca: czerwony napis na płytce. Pełnego czerwonego batona nie ma.
- **B8.** Tryb jasny zostaje: „White jest, myślę, że poprawnie zrobiony”. [W] Tryb ciemny to wierne przełożenie uiarc.dev w wersji z 21.12, którą właściciel wskazał jako wzór strony. [W: „Nie wymyślaj tego samoistnie, tylko szukaj w internecie”] Powód wersji jaśniejszej: tło #080808 właściciel nazwał „za ciemnym”. Pomiar i porównanie trzech wzorów: `docs/research/dark.md`.
- **B9.** Fragment strony może mieć własny tryb i akcent; tekst, tło i cień idą wtedy za nim razem. [W: „tekst się nie zmienia, bo jest ustawiony na light mode”]

**Jak to wygląda:** cały ekran jest szary, czarny i biały; barwa jest tylko tam, gdzie coś znaczy.

**Wzór:** uiarc.dev (ciemny), dzisiejszy jasny.

**Kto pilnuje:** `colors.spec` liczy każdą parę w każdym trybie i akcencie z kolorów, które oddała przeglądarka; css-layers: kolor stoi tylko w `color.css`.

## 6. Głębia (`depth`)

**Co robi:** mówi, co leży wyżej.

**Dlaczego:** [W] „bez borders wygląda lepiej w dużych układach”. Bez ramek tylko jasność, cień i włosowa krawędź mówią, gdzie kończy się powierzchnia.

- **G1.** Poziomy:

| Poziom                                      | Jasny                                       | Ciemny                                            |
| ------------------------------------------- | ------------------------------------------- | ------------------------------------------------- |
| strona                                      | #fafafb                                     | #141414                                           |
| obszar pracy (płótno, scena)                | #f6f6f8                                     | #242424                                           |
| powierzchnia: karta, panel                  | #ffffff, cień 0 1 2 / 8 % i 0 2 8 / 6 %     | #191919, krawędź 7 % bieli                        |
| kafelek: wybrany w torze, podniesiony baton | #ffffff, cień 0 1 2 / 10 % i 0 2 6 / 5 %    | 10 % bieli, światło u góry 6 %, cień 0 1 2 / 40 % |
| okienko i rzecz w ręku                      | #ffffff, cień 0 1 3 / 8 % i 0 4 16 / 10 %   | #1f1f1f, krawędź 7 %, cień 0 10 28 −8 / 45 %      |
| okno                                        | #ffffff, cień 0 4 12 / 8 % i 0 16 48 / 16 % | #1f1f1f, krawędź 7 %, cień 0 18 44 −10 / 60 %     |
| zasłona pod oknem                           | czerń 18 %                                  | czerń 50 %                                        |

- **G2.** Powierzchni nie obwodzi ramka. [W] Krawędź 7 % w ciemnym to część głębi: cienia na czerni nie widać, więc tę samą pracę robi światło na brzegu. W jasnym jej nie ma. Linia dzieli tylko treść w jednej powierzchni.
- **G3.** Światło pada z góry, więc cień ma zawsze przesunięcie w dół.
- **G4.** Wybór w torze pokazuje wypukły kafelek z cieniem, bez obrysu. Kreski akcentu z boku nie ma nigdy. [W]

**Jak to wygląda:** kartę widać na stronie, okienko nad kartą i okno nad wszystkim, w obu trybach, bez żadnej ramki.

**Wzór:** uiarc.dev w ciemnym, dzisiejsze cienie w jasnym.

**Kto pilnuje:** `colors.spec`: w ciemnym sąsiednie poziomy różnią się jasnością albo krawędzią; css-layers: cień i krawędź tylko z filaru.

## 7. Stany (`state`)

**Co robi:** pokazuje, co się dzieje z elementem, tak samo we wszystkich.

**Dlaczego:** gdy każdy element ma własny hover, użytkownik uczy się każdego od nowa.

- **S1.** Wszystkie stany to jedna drabinka trzech kroków. Każdy różni się od poprzedniego o co najmniej próg z B4, więc widać go zawsze.

| Nazwa                          | Jasny      | Ciemny      |
| ------------------------------ | ---------- | ----------- |
| krok 1                         | 6 % tuszu  | 4,3 % bieli |
| krok 2                         | 11 % tuszu | 8 % bieli   |
| krok 3                         | 16 % tuszu | 12 % bieli  |
| pełne wypełnienie pod kursorem | 11 %       | 11 %        |
| pełne wypełnienie wciśnięte    | 16 %       | 16 %        |
| ugięcie                        | 0,97       | 0,97        |
| napis i znak wyłączony         | 40 % tuszu | 40 % tuszu  |

| Co                                        | Spoczynek   | Pod kursorem                                      | Wciśnięty                 | Wybrany albo włączony |
| ----------------------------------------- | ----------- | ------------------------------------------------- | ------------------------- | --------------------- |
| bez wypełnienia: `ghost`, wiersz, kafelek | nic         | krok 1                                            | krok 2                    | krok 2, kolor kryjący |
| z wypełnieniem: `soft`, pole              | krok 1      | krok 2                                            | krok 3, pole bez zmian    | krok 2, kolor kryjący |
| kafelek w torze                           | nic         | krok 1                                            | krok 2                    | wypukły kafelek z G1  |
| `raised`                                  | kafelek     | kafelek i krok 1                                  | kafelek i krok 2          |                       |
| pełny tusz                                | tusz        | koloru napisu na wierzchu tyle, ile mówi drabinka | jeszcze więcej            |                       |
| pełny akcent                              | akcent      | tak samo, ale czerni                              | jeszcze więcej            |                       |
| czerwony                                  | płytka z B2 | płytka i krok 1 czerwieni                         | płytka i krok 2 czerwieni |                       |

- **S2.** Hover jest zawsze słabszy od wyboru i jedzie pod nim. [W] Wybór jest kolorem kryjącym, policzonym z podłoża, więc przejeżdżający hover go nie przyciemnia.
- **S3.** Hover pojawia się od razu i gaśnie w czasie `out`. [W] Hover elementu z tonem ma jego ton. [W] Na dotyku hovera nie ma.
- **S4.** Wciśnięcie ugina wnętrze: tło, ikonę i napis razem. [W: „Cały baton ma się skalować”] Zewnętrzne pudełko stoi, więc klik przy brzegu nie ginie, a okienko i tooltip nie skaczą. Uginają się batony, znaki i próbki. Lista rozwijana, sklejone batony, wiersze i kafelki toru tylko zmieniają kolor. [W: lista rozwijana] Wciśnięcie kończy się razem z puszczeniem, także gdy otwiera się okienko. [W]
- **S5.** Wyłączony ma przygaszony napis i znak, a wypełnienie w kroku 1; pełny baton traci swoje wypełnienie, żeby nie był mocniejszy od włączonego. Przezroczystość całego elementu jest zakazana.
- **S6.** Błąd: włosowa krawędź i napis w czerwieni, płytka z B2. Czeka na wynik: spinner w miejscu ikony, szerokość stoi, drugi klik nic nie robi. Czeka na dane: szkielet w kształcie treści. W ręku: cień okienka, a miejsce po rzeczy zostaje.
- **S7.** Kursor to strzałka w aplikacji i rączka na stronie; link ma zawsze rączkę. [W]

**Jak to wygląda:** w liście z wybranym wierszem najechanie na inny daje jaśniejszy cień tego samego kształtu, który sunie pod wybranym.

**Wzór:** poziomy wypełnień Apple (słabsze dla dużych, mocniejsze dla cienkich).

**Kto pilnuje:** `states.spec`: każdy element w każdym stanie, kolejność mocy, krok co najmniej równy progowi.

## 8. Fokus (`focus`)

**Co robi:** pokazuje, gdzie jest klawiatura.

**Dlaczego:** bez niego nie da się obsłużyć aplikacji klawiaturą, a za głośny przeszkadza myszą.

- **O1.** Pierścień widać tylko po klawiaturze. Liczby fokusu:

| Nazwa                    | Grubość         | Kolor      |
| ------------------------ | --------------- | ---------- |
| pierścień                | 2 px            | 60 % tuszu |
| przerwa pod pierścieniem | 2 px            |            |
| krawędź pola z fokusem   | 1 piksel ekranu | 50 % tuszu |
| poświata pola z fokusem  | 3 px            | 6 % tuszu  |

- **O2.** Pole ma cichy fokus także po myszy: samą krawędź i poświatę, bez czarnej obwódki. [W]
- **O3.** W liście i torze fokus pokazuje jadące podświetlenie, a pierścień stoi w środku kafelka.
- **O4.** Element złożony (pole z segmentami, karta wyboru) ma jeden pierścień na całości.
- **O5.** Pierścienia nic nie przycina. Po usunięciu rzeczy z fokusem (tag, wiersz, toast) fokus idzie do sąsiada, nie na początek strony.

**Jak to wygląda:** po naciśnięciu Tab widać jeden wyraźny pierścień; po kliknięciu myszą nie ma żadnego.

**Wzór:** Base UI (kolejność i powrót fokusu), pole fokusu na `dark-target.png`.

**Kto pilnuje:** `focus.spec`: Tab przez wszystkie elementy, pierścień widoczny, nieprzycięty, 3 : 1.

## 9. Ruch (`motion`)

**Co robi:** daje każdemu ruchowi czas i krzywą z jednej krótkiej listy.

**Dlaczego:** [W] „to jest inna szybkość niż sliding góra-dół w liście rozwijanej. To jest śmieszne”. Jedenaście czasów różniło się o jedną lub dwie klatki; cztery wystarczają.

- **D1.** Czasy:

| Nazwa    | ms  | Co                                                                                                                                                                                                            |
| -------- | --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| od razu  | 0   | hover się pojawia; menu, lista i popover [W]; zmiana rozmiaru, liczba, zamknięcie akordeonu; podświetlenie przy przytrzymanym klawiszu                                                                        |
| `press`  | 50  | ugięcie [W]                                                                                                                                                                                                   |
| `out`    | 150 | wszystko, co znika: hover [W], okno, panel, toast, stare słowo, ptaszek                                                                                                                                       |
| `move`   | 240 | wszystko, co się pojawia albo zmienia miejsce: sliding, okno, panel, toast, treść akordeonu, znak wyboru, nowe słowo, wypełnienie, szewron, przestawiany wiersz, rzecz puszczona z ręki, powrót po wciśnięciu |
| `linger` | 800 | pasek przewijania znika; pojawia się od razu [W]                                                                                                                                                              |

- **D2.** Z `move` liczy się resztę:

| Co                                        | Wzór       | ms   |
| ----------------------------------------- | ---------- | ---- |
| przednia krawędź slidingu                 | ⅔ `move`   | 160  |
| tylna krawędź slidingu                    | 1,4 `move` | 336  |
| zanim pojawi się spinner albo szkielet    | 1 `move`   | 240  |
| najkrócej, jak stoi spinner albo szkielet | 2 `move`   | 480  |
| obrót spinnera                            | 5 `move`   | 1200 |

- **D3.** Krzywe są dwie: ruch ma sprężynę bez odbicia, krycie i kolor zwalniają na końcu.
- **D4. Sliding** to jeden mechanizm dla wyboru, hovera i fokusu, w torze, liście, siatce i kalendarzu. [W] Lewa i prawa krawędź mają własne sprężyny: przednia rusza pierwsza, tylna ją goni. [W] Góra i dół mają jedną wspólną, więc w pionie podświetlenie jedzie sztywno. [W] Prędkość w obu kierunkach jest ta sama. Osobnych rodzajów slidingu nie ma, jest tylko włączony i wyłączony.
- **D5.** Sztywno, bez rozciągania, jedzie to, co ma treść: tooltip i panel w ręku.
- **D6.** Sliding przerwany w locie zaczyna nowy z miejsca i prędkości, które ma. Podświetlenie, które w szczelinie nie ma celu, zostaje na ostatnim, a po wyjściu z grupy gaśnie w miejscu. [W]
- **D7.** W ruchu zmienia się tylko położenie, skala, obrót i przezroczystość. Wyjątki z nazwy: gaśnięcie koloru hovera, rysowanie ptaszka, rozmycie słowa. Rozmiar zmienia się w jednej klatce.
- **D8.** Niczego, do czego przypięte jest okienko albo tooltip, nie przekształca się, ani tej rzeczy, ani jej przodka. [W]
- **D9.** Wyłączony ruch zeruje `press`, `move` i `linger`, a zostawia gaśnięcie. [W: wyłącza też ugięcie] `prefers-reduced-motion` robi to samo. Zmiana motywu nie uruchamia żadnego ruchu.
- **D10.** Słowo zmienia się z rozmyciem, liczba od razu. [W]

**Jak to wygląda:** podświetlenie w menu, w drzewie, w liście rozwijanej i w przełączniku porusza się tak, jakby było jedną rzeczą.

**Wzór:** Eli Akuratli (jedno tło hover), Emil Kowalski (czego nie animować), krótkie czasy Carbon i Fluent.

**Kto pilnuje:** `motion.spec`: czas każdej animacji każdego elementu równa się jednemu z czterech odczytanych z filaru; po podwojeniu `move` podwajają się tylko ruchy z tej grupy.

## 10. Układ (`layout`)

**Co robi:** ustawia elementy na ekranie: kolumny, kafle, panele i całą aplikację.

**Dlaczego:** [W] „ja mógłbym zmieniać układ całej aplikacji”. Układ złożony ręcznie rozjeżdża się przy każdej szerokości.

- **U1.** Szerokości mają nazwy:

| Nazwa    | Wzór          | md        | Co                                                     |
| -------- | ------------- | --------- | ------------------------------------------------------ |
| `rail`   | 2 `pad` + ½ H | 56        | zwinięta kolumna boczna, ikony stoją jak w rozwiniętej |
| `tile`   | 5 H           | 160       | najwęższy kafel siatki                                 |
| `input`  | 6 H           | 192       | pole w rzędzie                                         |
| `side`   | 7,5 H         | 240       | kolumna boczna, panel                                  |
| `narrow` | 10 H          | 320       | popover, toast, karta podglądu; próg jednej kolumny    |
| `medium` | 15 H          | 480       | dialog, panel boczny; próg nazwy obok pola             |
| `wide`   | 22,5 H        | 720       | duże okno, paleta poleceń; próg dwóch kolumn           |
| `page`   | 36 H          | 1152      | treść strony                                           |
| `text`   |               | 65 znaków | akapit                                                 |

- **U2.** Element reaguje na szerokość powierzchni, w której stoi, nie okna. Progi to `narrow`, `medium` i `wide`. Kontenerem jest tylko karta, okno, panel i kolumna.
- **U3.** Kontrolka w kolumnie wypełnia kolumnę, w rzędzie ma szerokość treści, a pole `input`, więc nie rośnie przy pisaniu.
- **U4.** Kafle przekładają się same: kolumna ma co najmniej `tile`, odstęp `near`. \[W: wzór [@davidm_ml](https://x.com/davidm_ml/status/2131830099188371942)\]
- **U5.** Panele stoją `near` od siebie i od brzegu okna i mają róg R. Wszystkie mają jeden kolor, inny ma tylko panel główny. [W] Pasek panelu ma wysokość paska z R2.
- **U6.** Całą aplikację układa się z liści: panel przenosi się do innego liścia, wyjmuje z zakładki, dzieli i zwija, a układ się zapisuje. [W] Podgląd miejsca pokazuje dokładnie to, co powstanie po puszczeniu. Krawędź do ciągnięcia ma magnes na ¼, ½ i ¾. [W]
- **U7.** Okienko ma co najmniej szerokość tego, z czego się otwiera, zawsze mieści się w oknie i samo dostaje przewijanie. Otwarcie nie rusza strony i nie chowa jej paska przewijania. [W]
- **U8.** Kolejność warstw: przyklejone, okienko, okno i jego zasłona, toast, tooltip.
- **U9.** Pasek przewijania jest nasz wszędzie: cienki, bez rynny. Ściemnienie krawędzi mówi, że jest coś dalej.

**Jak to wygląda:** ta sama aplikacja na 1440, 800 i 390 px wygląda, jakby każdą wersję ułożono osobno.

**Wzór:** Visual Studio Code (panele i zakładki), @davidm_ml (przekładanie kafli).

**Kto pilnuje:** `edges.spec` (320 i 120 px), `leaves.spec`, test umowy progów.

# Klocki

Klocek to kawałek wyglądu, z którego składa się elementy. `cell` jest podstawą: `box` i `row` to ta sama komórka, raz stojąca sama, raz na całą szerokość listy.

| Klocek    | Co rysuje i jak wygląda                                                                                                 | Kto używa                                        |
| --------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `cell`    | wysokość, ikona na początku, przycięty napis, dodatek na końcu; bez tła                                                 | `box`, `row`                                     |
| `box`     | komórka stojąca sama: kapsuła pełna, szara, wypukła albo bez tła; może mieć w środku pole do pisania i mniejsze komórki | batony, pola, tooltip, etykiety                  |
| `track`   | szara rynna wysokości H, w niej równe kafelki co `seam`; sklejony rząd batonów to ta sama rynna bez tła                 | przełącznik, zakładki, pasek narzędzi, kalendarz |
| `row`     | komórka na całą szerokość, napisy w jednej kolumnie; druga linia opisu, wcięcie, rozwijany środek                       | menu, listy, drzewo, tabela, akordeon            |
| `surface` | biała płaszczyzna z rogiem R i treścią `pad` od brzegu                                                                  | karty, okienka, okna, panele                     |
| `message` | ikona, tytuł, opis i akcje w jednym układzie, od lewej albo pośrodku                                                    | karta, alert, toast, pusty stan, dialog          |
| `view`    | przewijana treść z naszym paskiem i ściemnieniem krawędzi; także przeskakiwanie co stronę                               | listy, okna, karuzela                            |
| `layer`   | miejsce poza układem: przy kotwicy, pośrodku, z boku, w rogu, przyklejone; zasłona i stos                               | okienka, okna, tooltip, toast                    |
| `mark`    | znak w kwadracie: ptaszek, kreska, kropka, liczba, ikona, spinner; w ramce, w kole albo bez                             | checkbox, radio, status, gwiazdka                |
| `bar`     | droga i jej wypełnienie: szyna albo cały tor, prosta albo pierścień, w odcinkach albo ciągła                            | suwak, postęp, miernik, kreator kroków           |
| `pill`    | jadące podświetlenie pod treścią: hover, wybrany, wypukły kafelek, zakładka teczkowa                                    | tory, listy, siatki                              |
| `swap`    | kilka treści w jednym miejscu o szerokości najdłuższej; stara gaśnie, nowa się pojawia                                  | baton akcji, licznik, lista rozwijana, tooltip   |
| `text`    | role z filaru pisma; ucinanie, liczba linii, cichy, link, ukryty dla oka, składnia kodu                                 | każdy tekst                                      |
| `media`   | przycięty obraz albo rysunek z miejscem zarezerwowanym przed wczytaniem; wycięcie na znak                               | awatar, obraz, wykres                            |
| `split`   | linia między treścią albo krawędź do ciągnięcia                                                                         | separator, podział paneli                        |
| `group`   | rząd, kolumna albo siatka z nazwanym odstępem i nazwanymi kolumnami; zawijanie, rozsunięcie, przełożenie poniżej progu  | każdy układ w elemencie i na ekranie             |
| `field`   | nazwa, kontrolka, wartość, podpowiedź i błąd; jedno pod drugim albo nazwa obok                                          | pola, suwak, postęp                              |
| `ring`    | pierścień fokusu                                                                                                        | wszystko, co przyjmuje fokus                     |

- **C1.** Klocek zna swoje miejsce. Miejsce (wnętrze toru, pola, okienka) podaje, ile daje, a klocek w środku liczy z tego swoją wysokość, róg i bok, na dowolną głębokość. Element niczego nie podaje. Klocek i miejsce to zawsze dwa osobne znaczniki, bo na jednym zmienne wskazują same na siebie. Sprawdzone na prototypie w Chromium i WebKit.
- **C2.** Komórka w liście, w torze i osobno ma ten sam napis, tę samą ikonę i ten sam bok.
- **C3.** Klocek nie szuka treści selektorem `:has()`: mówi mu o niej atrybut, który ustawia jego komponent. Powód: przeglądarka przelicza wtedy mniej.
- **C4.** Klocek ma najwyżej 300 linii CSS, a wszystkie razem najwyżej 3000 (dziś przepisy i układy elementów mają 13 313).
- **C5.** Miejsca i osie klocka są w jego typie. Test porównuje typ z selektorami w CSS w obie strony: oś bez reguły i reguła bez osi to błąd.
- **C6.** Okienko w portalu nie stoi w swoim kontenerze, więc `layer` przenosi do niego tryb, akcent, rogi i rozmiar miejsca, z którego je otwarto.

# Elementy

103 elementy. Każdy ma jedno zdanie o wyglądzie. Wzory z adresami i pułapkami każdego: `docs/research/patterns.md`. W nawiasie stoją klocki. **Wzorzec** rodziny jest pogrubiony i powstaje pierwszy.

## Batony

- **Button** (`box`): kapsuła z napisem pośrodku. `solid` pełny tusz, `soft` szare wypełnienie, `raised` biały kafelek, `ghost` tło dopiero pod kursorem. Sama ikona to koło. Solid jest pierwszy. [W]
- Toggle: Button, który zostaje włączony: krok 2 i ikona w tuszu, napis bez zmian.
- Action button (`swap`): ikona i słowo zmieniają się w miejscu, „Save”, spinner, ptaszek „Saved”; szerokość stoi.
- Cycle button (`swap`): po kliknięciu wchodzi następna wartość z ikoną, szerokość najdłuższej.
- File button: Button, który otwiera systemowy wybór pliku.

## Tory

- **Toggle group** (`track`, `box`, `pill`): szara rynna, w niej równe kafelki; biały wypukły kafelek jedzie do wybranego. [W: „Tak powinno to wyglądać”]
- Chip group: osobne kapsuły, które się zawijają; wybrana ma krok 2 i ptaszka w zarezerwowanym miejscu, reszta chowa się pod „+3”.
- Button group: batony sklejone w jedną kapsułę, szczelina 2 px, małe rogi w stykach, jedno wspólne podświetlenie.
- Toolbar (`split`): pływający tor z ikonami i krótkimi kreskami między grupami; wybrane narzędzie ma cichy krok 2. [W: „zblazowane”] Nadmiar chowa się w menu.
- Selection bar (`layer`): tor przyklejony u dołu: liczba zaznaczonych, akcje, krzyżyk.
- Tabs (`pill`, `surface`): zakładki teczkowe zlane z arkuszem, z wklęsłymi stopkami, zamykaniem i kropką niezapisanej zmiany. [W: jak Visual Studio Code] Drugi wygląd: kafelki w rynnie.
- Pagination: strzałki i numery równej szerokości; podświetlenie bieżącego jedzie.
- Breadcrumb: ciche linki z szewronami, bieżący w tuszu; środek długiej drogi zwija się do „…” z menu. [W: „fajnie to wygląda”; linki, nie batony]
- Stepper (`mark`, `bar`): kółka z numerem albo ptaszkiem połączone szyną; bieżące w tuszu.
- Tab bar: pasek u dołu telefonu, ikona nad podpisem.

## Pola

- **Input** (`box`): szara kapsuła bez obrysu, tekst na tej samej linii co napis batona obok; w środku ikona, jednostka albo mały baton. [W: bez czarnej obwódki]
- Textarea: to samo wypełnienie i róg, rośnie z treścią, ma uchwyt w rogu, a licznik czerwienieje po przekroczeniu limitu. [W]
- Password field: Input z okiem na końcu.
- Search field: Input z lupą; po wpisaniu skrót znika, a pojawia się krzyżyk, tekst stoi.
- Number field: Input z parą strzałek góra-dół na końcu; drugi wygląd „− liczba +”; ciągnięcie w bok zmienia wartość. \[W: „te strzałeczki […] podobają mi się”\]
- Shortcut field: Input, który pokazuje naciskane klawisze jako Kbd.
- One-time code (`track`): równe okienka na znaki, w grupach po trzy; krawędź fokusu jedzie.
- Date field: Input z segmentami dnia, miesiąca i roku oraz kalendarzem; także sama godzina i zakres.
- Duration field: Input z segmentami godzin i minut i skrótami.
- Select (`surface`, `row`, `layer`): szara kapsuła z wartością i szewronem; lista kładzie wybrany wiersz tekstem na tekście, nowa wartość wsuwa się z dołu. [W: „Epic”]
- Combobox: Select, w którym się pisze, a lista się zawęża; także wolny tekst.
- Tag field: Input z tagami w środku i miejscem na następny.
- Link field: Input z adresem: domena w tuszu, reszta cicha, po wklejeniu ikona strony.
- Mention field: Textarea, w której „@” otwiera listę przy kursorze.
- Inline edit: tekst, który po kliknięciu staje się polem bez przesunięcia o piksel.
- **Field** (`field`): nazwa, pole, podpowiedź; od `medium` nazwa stoi obok pola. Błąd staje w miejscu podpowiedzi. [W: „Needs work”, więc od nowa]
- Fieldset: tytuł grupy i pola pod nim, jedna nazwa dla czytnika.
- Form: kolumna pól z jednym odstępem i akcjami na końcu; błąd wysłania na górze.

## Wybór i wartość

- **Checkbox** (`mark`): kwadrat ½ H z ptaszkiem rysowanym kreską tej samej grubości co ikony; pusty ma samą krawędź. [W: ptaszek grubszy, wciska się całe pole]
- Radio: koło z kropką dokładnie pośrodku. [W]
- Switch: kapsuła z kciukiem ¾ jej wysokości; kciuk rozciąga się w locie jako jeden kształt, tor bez obrysu. [W]
- Choice card (`surface`, `message`): karta wybierana w całości, znak w rogu z wycięciem Haza; wybrana ma krawędź w tuszu.
- Rating: rząd gwiazdek, wypełnione tuszem; podgląd pod kursorem.
- Swatch: kółka kolorów, wybrane ma pierścień; ugina się. [W]
- **Slider** (`bar`, `field`): tor wysokości H, w nim biały wypukły kafelek z kreską przy krawędzi; nazwa nad torem, wartość po prawej, wpisywana dwuklikiem i ciągnięta w bok. [W: „nie mam się do czego przyczepić”] Także zakres i kropki kroków.
- Level field: odcinki między „−” i „+”.
- Color picker: pole 2D, pasek odcienia i krycia, pole z zapisem, próbki. [W]
- Wheel (`view`): koło wyboru, które zatrzymuje się na wierszu.
- Calendar (`track`): siatka dni wysokości H, dziś ma kropkę, wybrany jest w tuszu, zakres to jedna kapsuła na tydzień; zawsze sześć rzędów.
- Dropzone: duże wypełnienie z ikoną i zdaniem; podczas przeciągania krawędź; pod spodem pliki z postępem.

## Listy

- **Menu** (`surface`, `row`, `pill`, `layer`): biała karta, wiersze z ikoną, nazwą i skrótem; jedno podświetlenie jedzie; podmenu zachodzi na menu i wytrzymuje drogę kursora po skosie. [W]
- Context menu: to samo Menu pod kursorem.
- Menubar: rząd cichych batonów, z których każdy otwiera Menu; przy otwartym jedno podświetlenie. [W]
- Listbox: Menu bez okienka: lista w stronie, jeden albo wiele wyborów, sąsiednie wybrane sklejają się w blok.
- Command (`view`): okno z polem u góry, listą pod spodem i podpowiedzią klawiszy; wysokość stoi przy pisaniu.
- Tree: wiersze z szewronem, wcięciem i cienkimi liniami gałęzi. [W: „bardzo ładnie wygląda”]
- Nav: lista miejsc; bieżące ma krok 2. Także spis treści „On this page” i poziomy pasek.
- Navigation menu: pasek z jednym panelem, który jedzie i zmienia treść.
- Sidebar: panel z nagłówkiem, przewijaną Nav i stopką; zwinięty zostawia same ikony w tym samym miejscu.
- Item: wiersz z obrazem, tytułem, opisem i akcjami.
- Sortable list: Item, który się przeciąga; sąsiedzi robią miejsce, klawiatura też działa.
- Accordion: wiersze z szewronem, pod nimi treść; jeden albo wiele otwartych. Collapsible: jeden taki wiersz.
- Timeline: wiersze ze znakami na wspólnej pionowej linii i czasem po prawej.
- Table (`view`): wiersze i nagłówek na wspólnych kolumnach, linie poziome, liczby do prawej; sortowanie, zaznaczanie, przyklejony nagłówek.

## Powierzchnie

- **Card** (`surface`, `message`): biała płaszczyzna; tytuł, opis, treść i akcje na jednej linii treści; akcja albo krzyżyk w rogu.
- Alert: Card w wypełnieniu, z ikoną statusu przy pierwszej linii.
- Banner: Alert na całą szerokość, w jednej linii.
- Toast (`layer`): okienko w rogu z ikoną, zdaniem i akcją; starsze chowają się pod spodem, czas stoi pod kursorem. [W: „podobają mi się”]
- Empty state: ikona, tytuł, zdanie i jedna akcja pośrodku.
- Stat: nazwa, duża liczba, zmiana ze strzałką.
- Bento: siatka kart o różnych rozpiętościach, która przekłada się sama. [W]
- **Dialog** (`layer`): okno pośrodku nad zasłoną; części oddziela `pad`, akcje na dole po prawej. \[W: „New project […] zajebiście”\]
- Alert dialog: Dialog z pytaniem i dwiema akcjami; klik w tło go nie zamyka.
- Sheet: Dialog przyklejony do boku albo dołu, z uchwytem na telefonie.
- Popover: okienko przy batonie z tytułem i dowolną treścią. [W: „Share”]
- Preview card: okienko z obrazem i opisem po zatrzymaniu się na linku.
- Tooltip (`box`, `swap`, `layer`): niska kapsuła w tuszu tuż pod elementem; sąsiednia nie otwiera nowej, tylko cała jedzie i zmienia szerokość, jeden napis naraz; klik, Enter i Spacja ją zamykają. \[W; wzór [Grachev](https://x.com/23grach/status/2118005504228069731)\]

## Rama i układ

- Frame: rama aplikacji albo strony: nagłówek, kolumny boczne, treść; na telefonie kolumna staje się Sheet.
- **Leaves** (`surface`, `split`, `track`, `pill`): panele jak wyspy, które się przenosi, łączy w zakładki, dzieli i zwija. [W] Ekrany Start i Settings są bez wysp. [W]
- Splitter: dwie treści i krawędź do ciągnięcia z krótką kreską po najechaniu. [W: „Bardzo mi się to podoba”]
- Scroll area: przewijana treść z cienkim paskiem, który gaśnie powoli. [W]
- Separator: jednopikselowa linia, także z napisem pośrodku.
- Affix: dowolna rzecz przyklejona do brzegu albo rogu, na przykład baton „w górę”.
- **Group** (`group`): rząd, kolumna albo siatka z nazwanym odstępem; aplikacja nie pisze odstępów sama.

## Treść

- **Text** (`text`): akapit w roli z filaru; ucinanie, cichy, tylko dla czytnika.
- Heading: nagłówek, którego poziom i wielkość wybiera się osobno.
- Link: tusz z podkreśleniem 0,1 em odsuniętym od liter; podkreślenie nie tnie „g” i „y”.
- Prose: gotowy układ dłuższego tekstu: akapity, listy, cytat, tabela, kod.
- Code (`surface`): ciemniejsza płytka z kolorowaną składnią, nazwą pliku i kopiowaniem. [W]
- Expandable text: kilka linii i „Show more”, tylko gdy tekst się nie mieści.
- Description list: ciche nazwy w jednej kolumnie, wartości w drugiej.
- **Badge** (`box`, `mark`): szara etykieta wysokości linii, z kropką albo ikoną statusu.
- Tag: etykieta z krzyżykiem.
- Status dot: kropka ze słowem, każdy stan ma też inny kształt.
- Counter: liczba o stałej szerokości, powyżej granicy „99+”.
- Kbd: klawisz jako mała płytka; skrót to osobne płytki obok siebie, bez plusów między nimi. [W]
- Icon: znak z lucide w rozmiarze ½ H i w kolorze tekstu.
- **Avatar** (`media`): koło ze zdjęciem albo inicjałami; stos z odstępem w kolorze tła; status w wycięciu.
- Picture: obraz z podpisem, miejsce ma proporcję przed wczytaniem.
- Image compare: dwa obrazy pod jedną linią do ciągnięcia.
- Carousel (`view`): rząd obrazów, sąsiednie wystają; strzałki i kropka-kapsuła bieżącego.
- Chart: linia, pole, słupki i pierścień w tuszu i akcencie, z podpisami osi i wartością pod kursorem.

## Czekanie

- **Progress** (`bar`, `field`): nazwa i liczba nad szyną; szyna w odcinkach jest pierwsza [W], druga ciągła. Progress ring: to samo jako pierścień.
- Meter: szyna podzielona na części z legendą, ile zajęte i ile zostało.
- Spinner: łuk w rozmiarze ikony.
- Skeleton: kształty treści w dokładnym wymiarze, przez wszystkie jedzie jedno światło. [W: „zajebiście to wygląda”]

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
│   │   ├── doc.ts                typ opisu elementu
│   │   └── tessera.css           jedno wejście stylów i kolejność plików
│   └── test/
│       ├── browser/              strona testowa bez Next i testy wszystkich elementów naraz
│       └── guards/               strażnicy źródeł: warstwy, kontrakty, paczka
└── apps/demo/                    kompletne demo, zbudowane tylko z Tessery, bez Tailwinda
    ├── app/                      adresy stron
    ├── site/                     rama: nagłówek, kolumny, strona filaru, klocka i elementu
    └── screens/                  gotowe ekrany złożone z elementów
```

W środku każdego folderu:

| Plik               | Filar                        | Klocek               | Element                         |
| ------------------ | ---------------------------- | -------------------- | ------------------------------- |
| `<nazwa>.css`      | liczby i wzory               | wygląd z filarów     | nie istnieje                    |
| `<nazwa>.tsx`      | nie istnieje                 | znacznik, typ miejsc | kod i typ propsów               |
| `<nazwa>.doc.ts`   | tytuł i kolejność na stronie | jedno zdanie         | opis, warianty, propsy, wyjątki |
| `<nazwa>.demo.tsx` | żywy pokaz zasady            | rysunek z wymiarami  | przykłady                       |
| `<nazwa>.test.ts`  | umowa: tabela kontra CSS     | miejsca i osie       | czysta logika, gdy jest         |
| `<nazwa>.spec.ts`  | nie istnieje                 | nie istnieje         | zachowanie w przeglądarce       |

- **F1.** Nowy element to nowy folder: eksport, strona i testy czytają listę z dysku, bez generatora i bez rejestru. Zmiana klocka jest potrzebna tylko wtedy, gdy brakuje osi (M4). Pliki `doc`, `demo`, `test` i `spec` nie trafiają do paczki, a dokument dla konsumenta powstaje z `doc.ts` przy budowaniu.
- **F2.** Element, który potrzebuje pomocniczego modułu, trzyma go w swoim folderze pod nazwą rzeczy, którą robi. Folderów `utils`, `helpers`, `lib` i `common` nie ma.
- **F3.** Klocki są wystawione jako `@mattymroz/tessera/blocks/<nazwa>`, żeby aplikacja mogła złożyć własny element, który też się zgrywa.
- **F4.** Stary kod nie zostaje obok nowego. Biblioteka powstaje w pustym drzewie w osobnej kopii roboczej, a stare zachowania czyta się z historii gita. Znikają: `recipes/`, `parts/`, `sliding/`, `styles/`, `scripts/`, `apps/docs`, `docs/structure.md`, stare plany oraz zdania w `AGENTS.md` i skillach, które opisują dawny model.

# TypeScript

[W: „przepisać każdy element TypeScripta, żeby wyglądał według najlepszych zasad TypeScriptowych”, „bez żadnych komentarzy”] Każdy plik `.ts` i `.tsx` powstaje od nowa. Ze starego kodu przechodzi wiedza o zachowaniu i jego testy, nie tekst.

- **J1.** Tryb ścisły z `noUncheckedIndexedAccess` i `exactOptionalPropertyTypes`. Zero `any`, zero `!`, zero wyłączeń reguł. `as` tylko `as const` i po sprawdzeniu wartości z zewnątrz.
- **J2.** Zero komentarzy każdego rodzaju, także nagłówków części, dyrektyw i JSDoc. Pilnuje tego linter. Powód, którego nie wyraża nazwa, stoi w tej specyfikacji albo w `docs/decisions/log.md`.
- **J3.** Plik robi jedną rzecz i ma najwyżej 200 linii, funkcja najwyżej 50. Kolejność w pliku: importy, typy, stałe, główna rzecz, jej części.
- **J4.** Typ propsów nie przyjmuje błędnych połączeń: sama ikona wymaga nazwy, czerwony baton nie może być pełny, pole ma nazwę albo wskazanie na nią. Typ jest wystawiony i nazywa się jak element: `ButtonProps`.
- **J5.** Lista wartości to stała tablica `as const`, a typ się z niej wyprowadza, więc strona i test mają tę samą listę. Bez `enum`, bez `interface`.
- **J6.** Stan pochodny liczy się w renderze. Efekt służy tylko rozmowie z czymś spoza Reacta. Zapamiętywanie robi React Compiler, ręcznego nie ma.
- **J7.** Obliczenie jest czystą funkcją z testem, a dotykanie DOM stoi osobno, w `behavior/`. Najpierw wszystkie odczyty, potem wszystkie zapisy.
- **J8.** Eksport ma nazwę; domyślny tylko tam, gdzie wymaga go Next. Pliki mają nazwy z łącznikami, funkcja zaczyna się od czasownika, typ i komponent od rzeczownika.
- **J9.** Kierunek importów (filar, klocek, zachowanie, element, demo) i brak pętli pilnuje linter; nieużywany eksport i plik wykrywa Knip.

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
| element bez nazwy dla czytnika, napis wbudowany w bibliotekę          | typ wymaga nazwy, pustą nazwę łapie axe na każdym przykładzie; kontrakt źródeł                                                                        |
| własny kolor, wielkość albo styl w aplikacji                          | typ ich nie przyjmuje, a element i tak je zdejmuje; reguły lintera w paczce                                                                           |
| ta sama rzecz zrobiona drugi raz                                      | zamknięta lista klocków; reguła `no-rebuilt-elements`                                                                                                 |
| okienko poza ekranem, pod innym albo ucięte                           | portal, kolejność z U8, wysokość wolnego miejsca; test w czterech rogach okna                                                                         |
| okienko traci tryb, akcent albo rozmiar fragmentu, z którego wyszło   | przenosi je `layer`; test w ciemnym fragmencie jasnej strony                                                                                          |
| podświetlenie mruga, klik wpada w szczelinę                           | szczelina należy do sąsiada; jeden mechanizm slidingu                                                                                                 |
| szybkie klikanie zostawia element w połowie ruchu                     | przerwany ruch zaczyna z bieżącego miejsca; test 20 zmian w sekundę                                                                                   |
| przeciąganie przerwane przez utratę okna zawiesza element             | jedna droga ciągnięcia, która kończy się przy każdej utracie wskaźnika; test                                                                          |
| usunięcie rzeczy z fokusem gubi klawiaturę                            | fokus idzie do sąsiada; test w Tag field, liście i Toaście                                                                                            |
| wartość poza zakresem, `NaN`, pusta lista                             | jedna funkcja zakresu dla suwaka, liczby, postępu i podziału; test wartości skrajnych                                                                 |
| lista z tysiącami wierszy zacina stronę                               | `view` renderuje tylko widoczne wiersze; próba na 10 000                                                                                              |
| strona mignie w złym motywie albo React zgłosi niezgodność z serwerem | skrypt motywu przed pierwszą klatką; test eksportu statycznego                                                                                        |
| rozmycie i szpary przy skali 125 i 150 %                              | pełne piksele z filaru rozmiaru; pomiar w przeglądarce z prawdziwą skalą, bo zwykły zrzut tylko powiększa obraz                                       |
| układ od prawej do lewej, wyłączony ruch, wymuszone kolory            | te same testy w każdym z tych trybów                                                                                                                  |
| jeden zepsuty przykład wywraca stronę                                 | zepsuty przykład zatrzymuje budowę, a właściciel ogląda ostatnią udaną: podgląd podaje gotowe pliki, nie serwer w trakcie pracy                       |

- **E1.** Błąd znaleziony przez właściciela albo krytyka najpierw dostaje test, który go pokazuje, a dopiero potem poprawkę w filarze albo klocku, więc znika we wszystkich elementach naraz.

# Zachowanie i API

- **A1.** Każdy element działa klawiaturą według wzorców WAI-ARIA i ma nazwę dla czytnika.
- **A2.** Zachowanie bierze Base UI [W], a własny kod tylko tam, gdzie Base UI łamie wymaganie, z powodem w dzienniku. Zachowania z desktopu MangaShift przechodzą bez zmian. [W]
- **A3.** Części same wskakują na miejsce, a złe miejsce jest zablokowane. [W: „nie piszemy stylów, tylko składamy”] Stałe części wchodzą propsami: `icon`, `iconEnd`, `title`, `description`, `actions`, `trigger`. Dziećmi są tylko treść i rzeczy, których jest wiele: wiersze menu, zakładki, kafelki.
- **A4.** Element nie ma wbudowanych napisów. [W]
- **A5.** Aplikacja nie poda `className`, `style` ani wielkości w pikselach. Wybiera wygląd, ton i kontener. [W]
- **A6.** Ta sama rzecz ma wszędzie tę samą nazwę: `variant` (wygląd), `tone`, `icon`, `iconEnd`, `busy`, `disabled`, `value`, `defaultValue`, `onValueChange`, `open`, `onOpenChange`.
- **A7.** Element działa sterowany i niesterowany, w formularzu wysyła wartość jak pole natywne i pokazuje komunikat błędu przeglądarki.

# Wymagania jakościowe

Maszyna pomiaru to komputer właściciela, scena to strona „Load” z 500 kontrolkami, przeglądarka to Chromium; „×4” znaczy procesor zwolniony czterokrotnie.

- **Q1.** Ruch, który biegnie sam, nie ma w klatce żadnej pracy głównego wątku. Ruch za ręką (podział, suwak, przenoszenie) mieści się w 16 ms na klatkę przy ×4.
- **Q2.** Hover i wciśnięcie nie renderują Reacta. Wybór renderuje raz. Zmiana motywu nie renderuje wcale.
- **Q3.** W spoczynku element nie ma warstwy kompozytora [W], a liczba nasłuchów na dokumencie nie rośnie z liczbą elementów.
- **Q4.** Na scenie: zmiana trybu do 16 ms i 100 ms przy ×4, zmiana rozmiaru do 32 i 200 ms, odpowiedź na klik do 200 ms przy ×4.
- **Q5.** Style całej biblioteki mają najwyżej 30 kB po gzipie, element z własnym kodem najwyżej 3 kB, wyjątki z powodem w `doc.ts`. [W: limit jest miękki]
- **Q6.** Aktualne Chrome, Edge, Safari i Firefox. Główny cel to WebView2 na Windows. Funkcja tylko z jednej przeglądarki ma wersję zapasową.
- **Q7.** Telefon nie zacina się przy przewijaniu i otwieraniu. [W] Sprawdzane w emulacji dotyku przy ×4, a na prawdziwym urządzeniu przez właściciela.

# Demo

- **T1.** Trzy kolumny jak uiarc.dev, biało-czarno, wszystko zbudowane tylko z elementów Tessery. [W]
- **T2.** Demo jest kompletne [W] i ma części:
  - **Start:** jedno zdanie i pod nim działająca aplikacja złożona z liści.
  - **Installation, Theming, Changelog, MCP.** [W]
  - **Filary:** strona na filar: zasada, tabela wartości odczytana z CSS, przykład dobry i zły, próbka, na której przesuwa się H, rogi albo czas. Zmienia się próbka, nie strona pod kursorem. [W: „To skacze”]
  - **Klocki:** strona na klocek: rysunek z wymiarami, miejsca i osie.
  - **Elementy:** strona na element według T5.
  - **Zgranie:** wszystkie elementy jednoliniowe w jednym rzędzie, w jednej kolumnie i w jednej karcie. To ten sam ekran, który mierzy `fit.spec`.
  - **Ekrany:** ustawienia, edytor z panelami, lista z filtrami, pulpit, logowanie.
  - **Review:** oceny właściciela.
- **T3.** Tryb, akcent, rogi, rozmiar i ruch zmienia się w górnym pasku, z każdej strony. [W: „Gdzie ja mogę kolory zmieniać?”] Panel nie zmienia miejsca, gdy zmienia się strona pod nim.
- **T4.** Przełącznik „Measures” rysuje na każdym przykładzie wysokość H, linię treści, odstępy i środki rogów, zmierzone na żywo.
- **T5.** Strona elementu: podgląd, wyglądy, użycie, przykłady w zestawie z innymi elementami, API, klawiatura, filary, inspiracja z linkami. [W]
- **T6.** Na liście stoją tylko elementy, które przeszły „Oddanie”. [W: „nie pokazujesz mi go”] Kilka wyglądów widać tylko wtedy, gdy każdy jest poprawny i różny. [W]
- **T7.** Ocena właściciela to „Good” albo „Needs work” z uwagą; prowadzący czyta ją z przeglądarki.
- **T8.** Logo wybiera właściciel z dwudziestu wariantów (`tmp/logo/`). [W] Nawiązuje do kafelka, który układa się w mozaikę, i nie wygląda jak baton. [W]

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

- Własny plik wyglądu elementu i selektor z nazwą elementu w filarze albo klocku.
- Liczba, kolor albo czas poza filarem. Ten sam fakt w dwóch miejscach.
- Szkic, słaby wariant albo niedokończony element pokazany właścicielowi.
- Powielanie, zanim wzorzec rodziny przejdzie „Oddanie”.
- Kreski akcentu z boku, ramki wokół powierzchni, czarna obwódka pola, jaskrawe statusy.
- Wygląd wymyślony bez obejrzanego wzoru.
- Wysyłka na GitHuba bez słowa właściciela.

# Warunki sukcesu

- Każda para elementów jednoliniowych jest równa: `fit.spec` zielony w każdym rozmiarze, rogach i skali.
- Zero własnych plików wyglądu, zero selektorów z nazwą elementu, zero liczb poza filarem: css-layers.
- Tabele tej specyfikacji zgadzają się z przeglądarką: test umowy.
- Zmiana H z 32 na 40 w jednym miejscu zmienia całą stronę bez jednej poprawki: próba na żywo.
- Nowy element (na przykład „File row”) powstaje z klocków w jednym folderze: próba z wykonawcą, który nie zna rozmowy.
- Właściciel ocenia każdy element na jego stronie; przyjęty jest tylko na jego słowo.

# Odłożone

- Neon i szkło, bo podstawą jest biel i czerń; wracają jako poziomy głębi po przyjęciu podstaw.
- Edytor tekstu, bo wymaga zewnętrznego silnika.
- Kwestie układu, o których właściciel chciał porozmawiać (23.12), bo ich jeszcze nie powiedział.

# Odrzucone

- Własny przepis elementu, bo z sześciu wspólnych zrobiło się 68.
- Tor, który rośnie na zewnątrz kafelka, bo był o 9 px wyższy od pola obok.
- Skala wysokości co 4 px, bo ¾ i ⅛ z 28 i 36 wypadają na pół piksela, a stopnie obok siebie wyglądają na pomyłkę.
- Ikona bliżej brzegu niż napis, bo w karcie tytuł, ikona i napis stały na trzech liniach.
- Squircle przy `full`, bo okienko miało w rogu dwa razy grubszą szczelinę niż na boku.
- Dwie szarości wypełnień (pole i tor), bo obok siebie wyglądały na pomyłkę.
- Akcent na linkach, pierścieniu i wybranym wierszu, bo żółty miał 1,9 : 1, a czerwony wyglądał jak błąd.
- Sliding 300 ms, bo kursor wyprzedzał podświetlenie o dwa wiersze; 120 ms, bo właściciel: „strasznie szybko chodzi”.
- Skala całego batona, bo klik przy brzegu ginął.
- Ciemny tryb narysowany przez prowadzącego („kompletna katastrofa”) oraz wzory Apple, Linear i shadcn, porównane w `docs/research/dark.md`.

# Otwarte

- Nic. Każda następna wątpliwość trafia tutaj, zanim ktoś ją rozstrzygnie.

---
kind: specification
status: draft
updated: 2026-12-23
---

# Specyfikacja: Tessera, standardy

Stan: w toku, wersja 2 do recenzji.

Jedyne źródło ustaleń. Zastępuje specyfikację v3 z października (zostaje w historii gita). Znacznik przy ustaleniu mówi, czyje jest: **[W]** słowa właściciela, **[P]** decyzja prowadzącego z upoważnienia właściciela („Ja chcę mieć jak najmniejszy udział”, 23.12), którą właściciel cofa jednym słowem. Słowa właściciela z datami są w `docs/reviews/`.

## Cel

Biblioteka elementów React (`@mattymroz/tessera`), z której właściciel składa każdą swoją aplikację i stronę bez pisania stylów. Każdy element stoi na tych samych filarach, więc pasuje do każdego innego.

Najważniejsze: **elementy zgrywają się ze sobą.** Baton, pole, przełącznik i wiersz listy postawione obok siebie wyglądają jak jedna rzecz. Bez tego reszta nie ma sensu.

Udało się, gdy właściciel patrzy na dowolny ekran złożony z elementów i nie ma się do czego przyczepić, a zbudowanie nowego elementu to złożenie gotowych części.

## Powód

23.12 właściciel odrzucił wszystkie 87 elementów: „One się tak trochę nie zgrywają razem”, „Kazałem ci budować na filarach”, „zamiast zrobić jedną rzecz porządnie, to zacząłeś robić 300 beznadziejnie”. Pomiar pokazał przyczynę:

- 62 elementy miały własny zestaw reguł wyglądu, bo wykonawcy dostali zakaz zmiany wspólnych plików i pusty plik na własne;
- wiersz listy miał 24, 28, 34, 36, 37 albo 44 px, a pole 28 px stało obok przełącznika 37 px;
- odstęp w powierzchni wynosił 9,5, 14,5, 18, 22,5 albo 26,5 px;
- ten sam ruch góra-dół trwał 120, 200, 280 albo 320 ms.

## Nazwy

- **Filar:** reguły i liczby jednej sprawy (rozmiar, ruch…). Jedyne miejsce, w którym stoi liczba albo kolor.
- **Klocek:** wspólna część wyglądu złożona z filarów (pudełko, tor, wiersz…). Lista klocków jest zamknięta.
- **Element:** to, co konsument importuje. Składa klocki i dodaje zachowanie; własnego wyglądu nie ma.
- **Komórka:** podstawowy kafelek biblioteki: wysokość H, z przodu ikona, potem napis, na końcu dodatek. Baton, pole, kafelek przełącznika i wiersz listy to komórki.
- **H:** wysokość komórki. **r:** promień komórki. **R:** promień powierzchni. **S:** odległość napisu od brzegu komórki.

## Zakres

- Dziesięć filarów, czternaście klocków, 82 elementy podstawowe z listy niżej, liście (układ całej aplikacji), kompletne demo z dokumentacją, logo.

## Poza zakresem

- Elementy zaawansowane (edytor, kreator reguł, graf gałęzi), przełączenie MangaShift na Tesserę, wydanie paczki, wysyłka na GitHuba bez słowa właściciela.

# Model

- **M1.** Są trzy piętra: filar → klocek → element. Piętro czyta tylko piętra niższe. [W]
- **M2.** Liczba, kolor i czas istnieją tylko w filarze. Klocek liczy z nich wzorem, element nie zna żadnej. [W]
- **M3.** Klocków jest czternaście i lista jest zamknięta. Element nie ma własnego pliku wyglądu, bez wyjątków. [W]
- **M4.** Gdy elementowi czegoś brakuje, klocek dostaje oś albo miejsce o nazwie rzeczy, nie elementu, dostępne dla wszystkich. W filarze i klocku nie ma selektora z nazwą elementu. Powód: sam zakaz pliku nie wystarczył, bo ponad jedna trzecia wspólnych plików opisywała pojedyncze elementy. [P]
- **M5.** Element ustawia swoje klocki klockiem `group` (rząd, kolumna, siatka), więc w folderze elementu nie ma żadnego pliku CSS. [P]
- **M6.** Rzecz raz zrobiona nie powstaje drugi raz: jeden baton, jeden znak wyboru, jeden ruch, jedno przeciąganie, jeden układ komunikatu. [W]
- **M7.** Każda reguła z tej specyfikacji ma strażnika: test, który ją liczy na wszystkich elementach naraz. Reguła bez strażnika jest życzeniem. [P]
- **M8.** Oś wyglądu istnieje, gdy zmienia ją właściciel albo aplikacja. Zostają: tryb, akcent, szarość, rogi, rozmiar, gęstość, ruch, rodzaj slidingu, platforma. Wypadają: krzywa rogu (jest jedna), zestaw krojów (jest jeden) i dwa z pięciu stopni gęstości. Neon i szkło wracają po przyjęciu podstaw. [P]

# Filary

Każdy filar ma ten sam opis: co robi, dlaczego, reguły, jak to wygląda, kto pilnuje.

## 1. Rozmiar

**Co robi:** z jednej liczby H liczy wysokość i wnętrze każdej kontrolki i każdego wiersza.

**Dlaczego:** gdy wszystko jest prostym ułamkiem jednej liczby, elementy są równe same z siebie, a proporcje zostają te same w każdym stopniu. Pięć na pięć zmierzonych bibliotek (shadcn, Radix, Primer, Mantine, uiarc) ma jedną wysokość pola, przycisku i przełącznika.

- **R1.** H ma pięć stopni co 8 px: `xs` 16, `sm` 24, `md` 32, `lg` 40, `xl` 48. Domyślny jest `md`. [W: „takie, jak jest updates daily”, czyli 32 px] 32 px to też domyślna wysokość w shadcn, Radix i Primer, a skok o 8 px ma Radix. Powód skoku: różnica jest widoczna i zamierzona, a każdy ułamek H jest liczbą całkowitą. [P]
- **R2.** Wszystko inne to ułamek H albo prosty wzór z H:

| Część                                                             | Wzór    | xs  | sm  | **md** | lg  | xl  |
| ----------------------------------------------------------------- | ------- | --- | --- | ------ | --- | --- |
| komórka                                                           | H       | 16  | 24  | **32** | 40  | 48  |
| środek: kafelek w torze, baton i tag w polu, tor Switcha, tooltip | ¾ H     | 12  | 18  | **24** | 30  | 36  |
| ikona, znak wyboru                                                | ½ H     | 8   | 12  | **16** | 20  | 24  |
| kropka                                                            | ¼ H     | 4   | 6   | **8**  | 10  | 12  |
| szyna postępu, margines środka                                    | ⅛ H     | 2   | 3   | **4**  | 5   | 6   |
| tekst                                                             | ¼ H + 6 | 10  | 12  | **14** | 16  | 18  |
| linia tekstu                                                      | ½ H + 4 | 12  | 16  | **20** | 24  | 28  |
| ikona od brzegu, rogi `full`                                      | ¼ H + 2 | 6   | 8   | **10** | 12  | 14  |
| odstęp ikona–napis, rogi `full`                                   | ¼ H − 2 | 2   | 4   | **6**  | 8   | 10  |
| napis od brzegu S, rogi `full`                                    | ½ H     | 8   | 12  | **16** | 20  | 24  |
| napis po ikonie, od brzegu                                        | H       | 16  | 24  | **32** | 40  | 48  |

- **R3.** Każda wartość rośnie ze stopniem [W: „po to są rozmiary, żeby dostosowywać”] i jest liczbą całkowitą, więc przy skali ekranu 100 % nic nie stoi na pół piksela. Wyjątek: kciuk Switcha, u którego proporcja jest ważniejsza od piksela. [W]
- **R4.** Element jednoliniowy ma na zewnątrz dokładnie H: baton, pole, trigger listy, przełącznik segmentowy, zakładki, pasek narzędzi, suwak, wiersz listy, menu i tabeli, nagłówek grupy. Obrys leży w środku i nie dodaje się do wymiaru. [W]
- **R5.** Znak mniejszy od H stoi pośrodku komórki H i nie zmienia rytmu. Checkbox i radio mają ½ H. Switch ma tor ¾ H i kciuk ¾ toru: 24 × 42 i 18, tyle samo co uiarc. [W: kciuk ¾ toru; P: tor]
- **R6.** Etykieta w zdaniu (Badge, Kbd, Link) ma wysokość linii tekstu, w którym stoi: 20 px w `md`. Nie rozpycha wiersza. [P]
- **R7.** Rozmiar dziedziczy się z kontenera. Elementy jednego rzędu nie dostają własnego `size`. [W: „Nie może być, że jeden baton jest większy, drugi jest mniejszy”]
- **R8.** Na dotyku (`pointer: coarse`) każdy stopień przesuwa się o jeden w górę: `md` ma 40 px i tekst 16 px. Powód: palec potrzebuje większego celu (Apple i Primer: 44), a iPhone powiększa stronę po wejściu w pole z tekstem mniejszym niż 16 px. [P]
- **R9.** Każdy cel ma co najmniej 24 × 24 px (WCAG 2.5.8). Znak z napisem jest klikalny w całej komórce, a mniejszy cel ma niewidoczne pole trafienia. `xs` służy etykietom i znakom, nie celom. [W: 24 px przy dotyku; P: także przy myszy]
- **R10.** Sama ikona to kwadrat H × H. Baton z napisem ma co najmniej 2,5 H szerokości, wyłącza to `hug`. Kafelki jednego toru są równe. [W]

**Jak to wygląda:** baton, pole, lista rozwijana i przełącznik w jednym rzędzie mają jedną górną i jedną dolną krawędź, a ich napisy stoją na jednej linii, w każdym z pięciu stopni.

**Kto pilnuje:** test zgrania `fit.spec.ts`: wszystkie elementy jednoliniowe w jednym rzędzie, każda para, pięć stopni, pięć rodzajów rogów, dotyk. Różnica wysokości 0 px, środek liter do 0,5 px.

## 2. Zgranie

**Co robi:** mówi, gdzie elementy stoją względem siebie: obok, jeden w drugim i jeden pod drugim.

**Dlaczego:** [W] „Ten filar nie ma być tylko do paddingów. Ma się dostosować do tego, jak te elementy ze sobą współgrają”. Równa wysokość nie wystarczy, gdy odstęp i krawędź wybiera każdy element sam.

- **Z1.** Odstępów jest siedem i każdy ma jedno znaczenie. To, co należy do siebie, stoi bliżej niż to, co obce, bo siła grupy spada z odległością:

| Nazwa     | Wzór        | md  | Między czym                                                     |
| --------- | ----------- | --- | --------------------------------------------------------------- |
| `seam`    | 2 px        | 2   | kafelki jednego toru, wiersze jednej listy, sklejone batony [W] |
| `inset`   | ⅛ H         | 4   | brzeg toru, okienka i pola a to, co stoi w środku; tytuł i opis |
| `gap`     | ¼ H − 2     | 6   | ikona i napis; nazwa, pole i podpowiedź                         |
| `near`    | ¼ H         | 8   | osobne kontrolki w jednym rzędzie, akcje obok siebie            |
| `stack`   | ½ H         | 16  | wiersze formularza, części jednej powierzchni                   |
| `pad`     | `inset` + S | 20  | brzeg powierzchni a treść                                       |
| `section` | 40 px       | 40  | sekcje strony                                                   |

- **Z2.** Gęstość zmienia tylko powierzchnie, kontrolek nie rusza nigdy \[W\]: `compact` ma `stack` 12, `default` 16, `spacious` 24 i `pad` większy o 8. [P: wartości]
- **Z3. Jeden rząd:** wszystko ma H, litery stoją na jednej linii, między osobnymi kontrolkami jest `near`. [W]
- **Z4. Jedna kolumna:** pudełka mają wspólną lewą i prawą krawędź. W liście, w której choć jeden wiersz ma ikonę albo znak, każdy napis zaczyna się w odległości H, a w liście bez ikon w odległości S. [P]
- **Z5. Jeden w drugim:** kafelek w torze, baton, tag i licznik w polu mają ¾ H i stoją `inset` od górnej, dolnej i bocznej krawędzi. Drugi poziom, czyli krzyżyk w tagu, ma ½ H. [P]
- **Z6. Linia treści:** w powierzchni treść stoi `pad` od każdej krawędzi. Górę liczy się od wersalików, nie od pudełka linii, więc góra i bok są równe. [W: „by było symetrycznie do kontenera i średnicy zaokrąglenia”]
- **Z7. Komórka na linii treści:** `pad` to `inset` + S, więc wiersz listy postawiony `inset` od brzegu ma napis dokładnie pod tytułem powierzchni. Tak samo cichy baton i krzyżyk w rogu: ich tło wystaje poza linię, a napis albo znak stoi na niej. [P]
- **Z8. Formularz:** każdy wiersz ma co najmniej H, także z checkboxem albo Switchem, więc odległości między wierszami są równe. [P]
- **Z9. Akcje:** stoją przy prawej krawędzi, najważniejsza ostatnia, `near` między nimi. W kontenerze węższym niż 320 px stoją jedna pod drugą na całą szerokość. [P]
- **Z10.** Dwie osobne kontrolki nigdy się nie stykają. Albo dzieli je `near`, albo należą do jednego toru i dzieli je `seam`. [W]
- **Z11.** Szczelina między kafelkami i wierszami należy do sąsiada, więc podświetlenie nie mruga, a klik nie wpada w pustkę ([Haz, 7.12](https://x.com/diegohaz/status/2129995311670051095)). [P]
- **Z12.** Nic nie wychodzi poza rodzica: długi napis urywa się wielokropkiem i pokazuje całość pod kursorem, akapit łamie słowo w dowolnym miejscu, tor się przewija. Sprawdzane w ramce 320 i 120 px. [W]

**Jak to wygląda:** przez kartę z tytułem, polami, listą i akcjami da się przeciągnąć jedną pionową linię z lewej i jedną z prawej, i dotyka ona każdej części.

**Kto pilnuje:** `fit.spec.ts` (rząd, kolumna, zagnieżdżenie, linia treści), `edges.spec.ts` (320 i 120 px), reguła lintera `no-touching-controls`.

## 3. Kształt

**Co robi:** liczy każdy róg z jednego wyboru `rogi`.

**Dlaczego:** [W] „Tak powinny zaokrąglenia wszędzie działać […] zrobione matematycznie, kółka”. Gdy róg wewnętrzny nie ma wspólnego środka z zewnętrznym, szczelina między nimi jest w rogu grubsza niż na boku.

- **K1.** Rogi mają pięć stopni, każdy to część wysokości: `full` ½, `lg` 5⁄16, `md` 3⁄16, `sm` ⅛, `none` 0. Domyślny jest `full`, prawdziwa kapsuła. [W]
- **K2.** Są cztery przypadki i nie ma piątego (liczby dla `md`):

| Gdzie                                       | Wzór                       | full | lg  | md  | sm  | none |
| ------------------------------------------- | -------------------------- | ---- | --- | --- | --- | ---- |
| komórka r                                   | k · H                      | 16   | 10  | 6   | 4   | 0    |
| to, co stoi `inset` od brzegu komórki       | r − ⅛ H, nie mniej niż ½ r | 12   | 6   | 3   | 2   | 0    |
| powierzchnia R: karta, okienko, okno, panel | r + ⅛ H                    | 20   | 14  | 10  | 8   | 0    |
| powierzchnia albo obraz w powierzchni       | ½ R                        | 10   | 7   | 5   | 4   | 0    |

Róg wewnętrzny to zewnętrzny minus odstęp, a gdy odstęp przekracza połowę promienia, zostaje połowa ([Haz, 29.11](https://x.com/diegohaz/status/2127073853612462480)). Kontrolka w karcie stoi daleko od rogu, więc ma zawsze swój róg.

- **K3.** Treść zaczyna się tam, gdzie kończy się łuk: przy `full` napis stoi r od brzegu komórki, a treść R od brzegu powierzchni. Ogólnie S = ⅜ H + ¼ r, czyli 16, 14,5, 13,5, 13 i 12 px. [P]
- **K4.** Ikona stoi pośrodku kwadratu H, a przy `full` przesuwa się o 2 px w stronę napisu, bo łuk zabiera jej miejsce od brzegu; przy mniejszych rogach przesunięcie maleje do zera. Napis po ikonie zaczyna się w odległości H zawsze. [P]
- **K5.** Sklejone elementy mają na zewnątrz r, a w miejscu styku ⅛ H. Robi to klocek toru sam, element nie wie, że jest sklejony. [W: „automatyczne łączenia”]
- **K6.** Radio, kropka, awatar osoby i spinner to zawsze koło, Switch to zawsze kapsuła. Checkbox ma róg 5 px przy `full` i `lg`, 3 przy `md`, 2 przy `sm`. [W: kształty; P: liczby]
- **K7.** Zakładka teczkowa ma jeden promień dla rogu wypukłego i wklęsłej stopki, a gdy do brzegu arkusza jest mniej niż dwa promienie, stopka ma pół szczeliny (Haz, [6.12](https://x.com/diegohaz/status/2129685221671113043) i [15.11](https://x.com/diegohaz/status/2122014119511703753)). [W]
- **K8.** Wycięcie wokół znaku ma wspólny środek ze znakiem i promień o `seam` większy. [P]
- **K9.** Róg inny niż kapsuła ma krzywą squircle tam, gdzie przeglądarka ją zna, a zwykły łuk o tej samej wielkości gdzie indziej. [W]
- **K10.** Linia ma jeden piksel ekranu przy każdej skali. [P]

**Jak to wygląda:** szczelina między torem a kafelkiem i między okienkiem a wierszem ma tę samą grubość na boku i w rogu.

**Kto pilnuje:** `fit.spec.ts` mierzy szczelinę w rogu i na boku (różnica do 0,5 px) dla każdej pary rodzic–dziecko i każdego stopnia rogów.

## 4. Pismo

**Co robi:** daje role tekstu. Element wybiera rolę, nigdy wielkość.

**Dlaczego:** gdy każdy element dobiera wielkość sam, ten sam opis ma w dwóch miejscach dwie wielkości.

- **P1.** Role:

| Rola      | Wielkość / linia       | Grubość | Odstęp liter | Gdzie                             |
| --------- | ---------------------- | ------- | ------------ | --------------------------------- |
| `hero`    | 36–56 / 1,08           | 600     | −0,022 em    | raz na stronie internetowej [W]   |
| `display` | 28 / 36                | 600     | −0,021 em    | tytuł strony                      |
| `heading` | 20 / 28                | 600     | −0,017 em    | sekcja                            |
| `title`   | 16 / 24                | 600     | −0,011 em    | karta, okno                       |
| `lead`    | 16 / 24                | 400     | −0,011 em    | zdanie pod tytułem strony         |
| `label`   | z H (14 / 20)          | 500     | −0,006 em    | napis kontrolki                   |
| `body`    | z H (14 / 20)          | 400     | −0,006 em    | tekst, wartość pola, wiersz listy |
| `caption` | 12 / 16                | 400     | 0            | podpis, podpowiedź, skrót, czas   |
| `group`   | 12 / 16, wersaliki     | 500     | +0,04 em     | nagłówek grupy w liście [W]       |
| `code`    | 13 / 20, Cascadia Code | 400     | 0            | kod                               |

- **P2.** Do 16 px linia to 2 × wielkość − 8, powyżej wielkość + 8, więc zawsze jest parzysta. Odstęp liter liczy wzór autora kroju Inter: −0,0223 + 0,185 · e^(−0,1745 · wielkość) ([źródło](https://d.rsms.me/inter-website/v3/dynmetrics/)). [P]
- **P3.** Mniej ważny tekst jest cichszy kolorem, nie mniejszy. Mniejszy jest tylko `caption`. [P]
- **P4.** Tekst w komórce i na początku powierzchni jest przycięty do wersalików, więc odległość liczy się od liter. [P]
- **P5.** Liczby, które się zmieniają albo stoją w kolumnie, mają cyfry równej szerokości i zmieniają się od razu. [W: „dla liczb ma być normalnie”]
- **P6.** Akapit ma najwyżej 65 znaków w wierszu. [P]
- **P7.** Kroje to Inter i Cascadia Code, dołączone do paczki. [W]

**Kto pilnuje:** contracts (wielkość pisma tylko z roli), test nadpisanych odstępów WCAG 1.4.12.

## 5. Barwa

**Co robi:** daje role koloru. Element zna rolę („tekst”, „wypełnienie”), nigdy kolor.

**Dlaczego:** tryb, akcent i szarość zmieniają się w jednym miejscu, a każda para tekst–tło ma policzony kontrast.

- **B1.** Podstawa jest biało-czarna: główny baton jest czarny na jasnym i jasny na ciemnym. Kolor niesie znaczenie, nie ozdobę. [W]
- **B2.** Jedna szarość wypełnia wszystko, co się klika albo wypełnia: pole, cichy baton, tor, Badge i Kbd. Powód: trzy podobne szarości obok siebie wyglądają na pomyłkę. [P]
- **B3.** Tekst ma trzy stopnie: treść, cichy (opisy), blady (podpowiedź w pustym polu). Treść i cichy mają kontrast WCAG 4,5 : 1 oraz APCA Lc 75 i 60, blady co najmniej 3 : 1. [P]
- **B4.** Akcentów jest dwadzieścia i dowolny własny. [W: dużo kolorów] Akcent wolno położyć na: głównym batonie, włączonym znaku, wypełnieniu postępu, linku, pierścieniu fokusu i wybranym wierszu (cienka barwa). Nigdzie indziej, bo „akcent strasznie dużo zabiera”. [P: lista miejsc]
- **B5.** Żywy akcent wygrywa z kontrastem. Napis na nim jest biały, ciemny tylko na bardzo jasnym. [W]
- **B6.** Statusy (błąd, ostrzeżenie, sukces, informacja) są spokojne: barwny tekst na tle z domieszką 8–10 % barwy, osobne wartości w każdym trybie. [W: czerwony „wypala oczy”, Badge „radioaktywne”]
- **B7. Tryb jasny** zostaje taki, jaki jest: „White jest, myślę, że poprawnie zrobiony”. [W] Strona #fafafb, obszar pracy #f6f6f8, powierzchnia i okienko #ffffff, treść #141417, cichy #60606a, linia #e1e1e6.
- **B8. Tryb ciemny** to wierne przełożenie jednego uznanego produktu na nasze role, z wartościami ze źródła. [W: „Nie wymyślaj tego samoistnie, tylko szukaj w internecie”] Wzór i wartości: zobacz „Otwarte”.
- **B9.** Fragment strony może mieć własny tryb, akcent i szarość; bierze wtedy wszystkie trzy naraz. [P]

**Kto pilnuje:** `colors.test.ts` liczy każdą parę w każdym trybie, szarości i akcencie.

## 6. Głębia

**Co robi:** mówi, co leży wyżej.

**Dlaczego:** [W] „bez borders wygląda lepiej w dużych układach”. Bez ramek tylko wypełnienie i cień mówią, gdzie kończy się powierzchnia.

- **G1.** Poziomy od najniższego: wypełnienie (tor, pole), obszar pracy (płótno, scena), strona, powierzchnia (karta, wyspa), kafelek (wybrany w torze, podniesiony baton), okienko, okno.
- **G2.** Powierzchnie rozdziela wypełnienie i cień, nie ramka. Linia dzieli tylko treść w jednej powierzchni. [W]
- **G3.** Światło pada z góry, więc cień ma zawsze przesunięcie w dół i dwie warstwy: bliską i daleką. Im wyżej, tym większe rozmycie. W trybie jasnym: powierzchnia 0 1 2 / 8 % i 0 2 8 / 6 %; kafelek 0 1 2 / 10 % i 0 2 6 / 5 %; okienko 0 1 3 / 8 % i 0 4 16 / 10 %; okno 0 4 12 / 8 % i 0 16 48 / 16 %. [W: jasny zostaje]
- **G4.** Głębię w trybie ciemnym bierze się z tego samego wzoru co kolory (B8). [W]
- **G5.** Wybór w torze pokazuje wypukła pigułka z cieniem, bez obrysu. Kreski akcentu z boku nie ma nigdy. [W]

**Kto pilnuje:** `colors.test.ts` (sąsiednie poziomy różnią się o próg), css-layers (obrys tylko w `split` i `box look=outline`).

## 7. Stany

**Co robi:** pokazuje, co się dzieje z elementem, tak samo we wszystkich.

**Dlaczego:** gdy każdy element ma własny hover, użytkownik uczy się każdego od nowa.

- **S1.** Stan to krok koloru tej samej barwy, nigdy nakładka z przezroczystością ani nowy kolor:

| Stan                        | Co widać                                         | Jasny                         |
| --------------------------- | ------------------------------------------------ | ----------------------------- |
| spoczynek                   | wypełnienie                                      | 4 % tuszu                     |
| pod kursorem                | mocniejsze wypełnienie, od razu; gaśnie w 150 ms | 8 %                           |
| wciśnięty                   | mocniejsze wypełnienie i skala 0,97              | 12 %                          |
| wybrany w torze             | wypukły kafelek                                  | kafelek z G3                  |
| wybrany w liście            | wypełnienie                                      | 10 % tuszu albo barwa akcentu |
| pod kursorem obok wybranego | słabsze niż wybrany                              | 4 %                           |
| wyłączony                   | krycie 40 %, bez reakcji                         |                               |
| błąd                        | obrys i napis w barwie błędu                     |                               |
| zajęty                      | spinner w miejscu ikony, szerokość stoi          |                               |
| czeka na dane               | szkielet w kształcie treści                      |                               |
| w ręku                      | cień okienka, miejsce po nim zostaje             |                               |

- **S2.** Hover jest widoczny w każdym trybie i zawsze słabszy od wyboru. [W]
- **S3.** Hover elementu z tonem ma jego ton. [W]
- **S4.** Kursor to strzałka w aplikacji i rączka na stronie; link ma zawsze rączkę. [W]

**Kto pilnuje:** `states.spec.ts`: każdy element w każdym stanie, kolejność mocy spoczynek < hover < wciśnięcie, hover < wybór.

## 8. Fokus

**Co robi:** pokazuje, gdzie jest klawiatura.

**Dlaczego:** bez niego nie da się obsłużyć aplikacji klawiaturą, a za głośny przeszkadza myszą.

- **O1.** Pierścień widać tylko po klawiaturze: 2 px, 2 px od elementu, róg o 2 px większy. Kontrast z tłem co najmniej 3 : 1 (WCAG 2.4.13). [P]
- **O2.** Pole ma cichy fokus także po myszy: linia 1 px w środku i miękka poświata, bez czarnej obwódki. [W]
- **O3.** W liście i torze fokus pokazuje ta sama jadąca pigułka, a pierścień stoi w środku kafelka. [P]
- **O4.** Element złożony (pole z segmentami, karta wyboru) ma jeden pierścień na całości, nie na części. [P]
- **O5.** Pierścienia nic nie przycina. [P]

**Kto pilnuje:** `focus.spec.ts`: Tab przez wszystkie elementy, pierścień widoczny, nieprzycięty, 3 : 1.

## 9. Ruch

**Co robi:** daje każdemu rodzajowi ruchu jeden czas i jedną krzywą.

**Dlaczego:** [W] „to jest inna szybkość niż sliding góra-dół w liście rozwijanej. To jest śmieszne”.

- **D1.** Ruch ma jeden czas na rodzaj, wszędzie:

| Ruch                                | Czas                                          | Uwagi                                                 |
| ----------------------------------- | --------------------------------------------- | ----------------------------------------------------- |
| hover się pojawia                   | 0                                             | [W]                                                   |
| hover gaśnie                        | 150 ms                                        | [W]                                                   |
| wciśnięcie i puszczenie             | 50 i 224 ms, skala 0,97                       | cały baton z napisem i ikoną [W]                      |
| sliding w bok                       | przednia krawędź 200, tylna 420 ms            | przednia pierwsza, tylna ją goni [W]; czasy [P]       |
| sliding góra-dół                    | 300 ms                                        | sztywno, bez rozciągania, jeden czas [W]; wartość [P] |
| znak wyboru                         | 220 ms                                        | ptaszek się rysuje, kropka rośnie                     |
| wypełnienie                         | 260 ms                                        | postęp, suwak po kliknięciu                           |
| okno, panel boczny, toast, akordeon | 250 ms wejście, 150 ms wyjście                | krótkie wejście [W]; czasy [P]                        |
| menu, lista, popover                | 0                                             | [W]                                                   |
| podmiana słowa                      | 220 ms, z rozmyciem                           | [W]                                                   |
| pasek przewijania znika             | 800 ms                                        | pojawia się od razu [W]                               |
| spinner i szkielet                  | pokazują się po 200 ms, na co najmniej 400 ms | krótkie czekanie nie mruga [P]                        |

- **D2.** Sliding to jeden mechanizm dla wyboru, hovera i fokusu, w torze, liście, siatce i kalendarzu. Kierunek bierze się z drogi pigułki, nie z ustawienia elementu, więc ruch w dół trwa tyle samo wszędzie. [W]
- **D3.** Rodzaje slidingu: `stretch` (domyślny), `glide`, `bounce`, `off`; dla strony, fragmentu albo elementu. [W]
- **D4.** W ruchu zmienia się tylko położenie, skala, obrót i przezroczystość. Wyjątki z nazwy: gaśnięcie koloru hovera, rysowanie ptaszka, rozmycie słowa. Rozmiar zmienia się w jednej klatce. [P]
- **D5.** Ruch przerwany zaczyna nowy z miejsca i prędkości, które ma. [P]
- **D6.** Odbicie dostaje tylko położenie, nigdy kolor ani przezroczystość. [P]
- **D7.** Elementu, do którego przypięte jest okienko, i jego przodka nie przekształca nic. Trigger listy rozwijanej się nie skaluje. [W]
- **D8.** Wyłączony ruch wyłącza też ugięcie. [W] `prefers-reduced-motion` zostawia gaśnięcie koloru i zdejmuje przesuwanie. [P]

**Kto pilnuje:** `motion.spec.ts`: zapisuje czas każdej animacji każdego elementu i porównuje z tabelą.

## 10. Układ

**Co robi:** ustawia elementy na ekranie: kolumny, kafle, panele i całą aplikację.

**Dlaczego:** [W] „ja mógłbym zmieniać układ całej aplikacji”. Układ złożony ręcznie rozjeżdża się przy każdej szerokości.

- **U1.** Kontrolka w kolumnie formularza wypełnia kolumnę, w rzędzie ma szerokość treści. [P]
- **U2.** Element reaguje na szerokość miejsca, w którym stoi, nie okna. Progi: 320 (jedna kolumna), 480 (nazwa obok pola), 720 (dwie kolumny kart). [P]
- **U3.** Kafle przekładają się same: kolumna ma co najmniej 160 px, odstęp `near`. \[W: [wzór @davidm_ml](https://x.com/davidm_ml/status/2131830099188371942)\]
- **U4.** Panele stoją `near` od siebie i od brzegu okna i mają róg R. Pasek u góry i u dołu panelu ma H + 2 × `inset`, czyli 40 px. Kreska do ciągnięcia ma długość H. [P]
- **U5.** Całą aplikację układa się z liści: panel przenosi się do innego liścia, wyjmuje z zakładki, dzieli i zwija, a układ się zapisuje. [W]
- **U6.** Krawędź do ciągnięcia ma magnes na ¼, ½ i ¾. [W]
- **U7.** Okienko ma co najmniej szerokość tego, z czego się otwiera, i zawsze mieści się w oknie. [P]
- **U8.** Kolumna boczna ma 240 px. [P]

**Kto pilnuje:** `edges.spec.ts` (320 i 120 px), `leaves.spec.ts`.

# Klocki

Czternaście i ani jednego więcej. Box, kafelek toru i wiersz to ta sama komórka, zapisana raz.

| Klocek    | Co rysuje                                            | Miejsca                                                                                        | Osie                                                                                                                                                                    |
| --------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `box`     | komórka stojąca sama                                 | start, label albo input albo segments, end, fill, handle                                       | look (solid, soft, outline, raised, ghost, field, inverse), tone, fit (H, line), lines (one, many), quiet, on, fold                                                     |
| `track`   | tor z kafelkami, na zewnątrz H                       | kafelki, separator, more                                                                       | look (well, raised, none), axis, joint, fit (equal, content), scroll, wrap, columns                                                                                     |
| `row`     | komórka na całą szerokość                            | guide, handle, start, label, description, end, actions, panel                                  | look (none, soft), joint, lines, quiet, tone, level, grid, names                                                                                                        |
| `surface` | powierzchnia                                         | top, media, icon, title, description, view (scroll, snap, rows), actions, bottom, close, arrow | level, inset (pad, inset, none), edge (round, flush), tone, align, place (flow, anchor, center, side, corner, cover, measured), dock (edge, text, row, pointer), stored |
| `mark`    | znak w polu ikony                                    |                                                                                                | sign (check, dash, dot, number, glyph, ring, chevron, busy), shape, fill (tone, color, share), live                                                                     |
| `bar`     | wypełniana droga                                     | fill, marks, grip, inside                                                                      | size (⅛ H, ¾ H, H), shape (line, ring), axis, segments, parts, range, unknown, thumb, paint                                                                             |
| `pill`    | jadące podświetlenie                                 |                                                                                                | look (hover, chosen, raised, solid, line, folder, ghost), range                                                                                                         |
| `stack`   | kilka treści w jednym miejscu, szerokość najdłuższej | twarze                                                                                         | motion (none, fade)                                                                                                                                                     |
| `text`    | role z filaru pisma                                  |                                                                                                | role, quiet, lines, numeric, token (składnia kodu), hidden, waiting                                                                                                     |
| `media`   | przycięty obraz                                      | photo, fallback, over                                                                          | ratio, fit, size, shape (circle, square), pile, cut (wycięcie dla znaku), waiting                                                                                       |
| `split`   | linia albo krawędź do ciągnięcia                     | dash, label                                                                                    | look (gap, line), drag, folded, axis, place (flow, measured)                                                                                                            |
| `group`   | kilka rzeczy obok siebie albo pod sobą               | dowolne                                                                                        | axis (row, column, grid), gap (nazwa odstępu z filaru zgrania), columns, align                                                                                          |
| `field`   | układ nazwy, kontrolki, podpowiedzi i błędu          | label, description, control, count, error, choice                                              | aside                                                                                                                                                                   |
| `ring`    | pierścień fokusu                                     |                                                                                                | place (outside, inside, within, field)                                                                                                                                  |

- **C1.** Klocek zna swoje miejsce: `box` w polu albo w torze sam bierze ¾ H, `inset` i róg wewnętrzny. Element niczego nie podaje. `measured` znaczy, że miejsce liczy zachowanie (liście, tooltip, rzecz niesiona w ręku), a klocek tylko je czyta. [P]
- **C2.** Komórka w liście, torze i osobno ma ten sam napis, tę samą ikonę i ten sam bok. [P]
- **C3.** Klocek nie szuka treści selektorem `:has()`: element mówi atrybutem, co włożył. Powód: przeglądarka przelicza wtedy mniej. [P]
- **C4.** Klocek ma najwyżej 300 linii, wszystkie razem najwyżej 2600 (dziś 11 022). [P]

# Elementy

82 elementy. „Wzorzec” to element, na którym powstaje klocek; reszta rodziny go powiela. Po myślniku stoją rzeczy szczególne.

**Batony i tory**, wzorce: Button (`box`), Toggle group (`track`, `pill`)

- Button: box. — Solid jest pierwszy [W]; soft, outline i ghost to role w hierarchii.
- Toggle: box z `on`. Toggle group: track z box i pill. — sliding w bok taki, jaki jest [W: „Tak powinno to wyglądać”]; tryb wielokrotny zastępuje Chip group.
- Button group: track z `joint`. Toolbar: track raised albo none z separatorami. — wybrane narzędzie ciche [W].
- Tabs: track, pill folder, surface. — zakładki połączone z arkuszem jak w Visual Studio Code [W]; także pigułka i linia.
- Pagination: track z box i stack. Breadcrumb: komórki w rzędzie. Link: text z `end`.
- Action button, Cycle button: box ze stack. Selection bar: track raised ze stack.

**Pola**, wzorce: Input (`box field`), Field (`field`)

- Input, Textarea (uchwyt i licznik [W]), Password field, Search field: box field.
- Number field: box field z krokami ¾ H. — strzałki góra-dół i klikanie zostają [W]; także sam licznik i przeciąganie.
- Select, Combobox, Tag field: box, surface, row, mark, pill. — Select to wzór listy [W: „Epic”].
- Date field, Duration field: box z segments. Calendar: track z columns. Shortcut field, One-time code: box z input.
- Inline edit: tekst z input. Field: układ `field`, nazwa obok pola od 480 px.

**Wybór i wartość**, wzorce: Checkbox (`mark`), Switch, Slider (`bar`)

- Checkbox, Radio: mark z napisem. Switch: tor ¾ H i kciuk. Choice card: surface ze znakiem. Rating: mark glyph. Swatch: mark color.
- Slider: bar w torze H. — biała pigułka z kreską, nie kulka i nie cienka szyna; nazwa nad torem, wartość po prawej, wpisywanie dwuklikiem i ciągnięcie w bok [W].
- Color picker: surface z media, bar i swatch. Dropzone: surface z media i row. Stepper: track z mark i bar.

**Listy**, wzorzec: Menu (`row`)

- Menu, Context menu, Menubar: surface z row i pill. — bogate przykłady z podmenu [W].
- Listbox, Command, Tree, Nav, Navigation menu, Sidebar: row i pill. — Tree bez zmian w wyglądzie [W].
- Item, Sortable list, Accordion, Table: row.

**Powierzchnie**, wzorce: Card (`surface`), Dialog

- Card, Alert (także na całą szerokość zamiast Bannera), Bento, Stat, Empty state: surface.
- Dialog, Alert dialog, Sheet, Popover, Preview card: surface z place. — jeden zestaw części: tytuł, opis, akcje, zamknięcie.
- Toast: surface w rogu ze stosem. Tooltip: box inverse ¾ H. — jedzie w bok jak pigułka [W]; wygląd od nowa, bo żaden dotąd nie przekonał [W].
- Leaves, Splitter, Scroll area, Separator: surface, split.

**Treść i czekanie**, wzorce: Text, Avatar (`media`), Progress (`bar`)

- Heading, Text, Code (składnia w kolorze [W]), Expandable text, Description list: text.
- Badge (także kropka stanu i licznik), Kbd: box fit line.
- Avatar, Picture, Image compare, Carousel: media.
- Progress (segmenty [W], ciągły, pierścień), Meter, Spinner, Skeleton: bar, mark, waiting.

**Układ**, wzorzec: Group (`group`)

- Group: rząd, kolumna albo siatka z nazwanym odstępem. — aplikacja nie pisze odstępów sama, więc nie może ich zepsuć.

**Połączone, bo robiły to samo:** Status dot i Counter → Badge, Chip group → Toggle group, Banner → Alert, Progress ring → Progress. Link field wypada, bo to złożenie trzech innych. [P, na podstawie W: „Nie rób podwójnych tych elementów”]

# Struktura folderów

Jedna zasada: **ścieżka mówi, czym jest rzecz, a wszystko o jednej rzeczy leży w jednym folderze.** Filar, klocek i element mają w środku te same rodzaje plików. [W: „na jedno kopyto”; P: kształt]

```text
tessera/
├── docs/                         specyfikacja, plan, decyzje, przeglądy właściciela
├── packages/tessera/             jedyna paczka
│   ├── src/
│   │   ├── pillars/              1. FILARY: jedyne miejsce liczb, kolorów i czasów
│   │   │   ├── size/   fit/   shape/   type/   color/
│   │   │   ├── depth/  state/ focus/   motion/ layout/
│   │   │   └── pillars.css       kolejność filarów
│   │   ├── blocks/               2. KLOCKI: wygląd złożony z filarów
│   │   │   ├── box/    track/  row/    surface/ mark/  bar/   pill/
│   │   │   ├── stack/  text/   media/  split/   group/ field/ ring/
│   │   │   └── blocks.css        kolejność klocków
│   │   ├── components/           3. KOMPONENTY: to, co importuje aplikacja
│   │   │   └── button/  select/  …   jeden folder na element, bez plików CSS
│   │   ├── behavior/             zachowanie bez wyglądu: wciśnięcie, klawiatura, ciągnięcie, jeden wybór
│   │   ├── theme/                wybory wyglądu, ich zapis i skrypt przed pierwszą klatką
│   │   ├── eslint/               reguły, które pilnują aplikacji
│   │   └── tessera.css           jedno wejście stylów
│   └── test/                     strażnicy bez przeglądarki: warstwy, kolory, kontrakty, paczka
└── apps/demo/                    kompletne demo, zbudowane tylko z Tessery
    ├── app/                      adresy stron
    ├── site/                     rama: nagłówek, kolumny, strona filaru, klocka i elementu
    ├── screens/                  gotowe ekrany złożone z elementów
    └── tests/                    strażnicy w przeglądarce: fit, motion, states, focus, edges, wydajność
```

W środku każdego folderu:

| Plik               | Filar                     | Klocek              | Element                |
| ------------------ | ------------------------- | ------------------- | ---------------------- |
| `<nazwa>.css`      | liczby i wzory            | wygląd z filarów    | nie istnieje           |
| `<nazwa>.tsx`      | tylko `motion` i `layout` | znacznik i miejsca  | kod                    |
| `<nazwa>.doc.ts`   | co robi, dlaczego, reguły | miejsca i osie      | opis, warianty, propsy |
| `<nazwa>.demo.tsx` | żywy pokaz reguły         | rysunek z wymiarami | przykłady              |
| `<nazwa>.spec.ts`  | test wzorów               | test miejsc         | test w przeglądarce    |

- **F1.** Nowy element to nowy folder i żadnej zmiany gdzie indziej: eksport, strona i testy czytają listę z dysku. [P]
- **F2.** Opis jest jeden: z `doc.ts` powstaje strona, dokument w paczce i lista dla agentów. [P]
- **F3.** Przykład jest jeden: ten sam `demo.tsx` pokazuje strona i mierzą testy. [P]
- **F4.** Klocki są wystawione jako `@mattymroz/tessera/blocks/<nazwa>`, żeby aplikacja mogła złożyć własny element, który też się zgrywa. [P]

# Odporność na błędy

[W: „kompletnej demo tessery, która będzie odporna na wszelkie błędy”] Błąd ma być niemożliwy do zrobienia, a dopiero gdy się nie da, wykryty testem.

| Błąd                                                                  | Co go zatrzymuje                                                                                                      |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| elementy w rzędzie mają różne wysokości                               | H dziedziczy się z kontenera; `fit.spec` mierzy każdą parę                                                            |
| kontrolki się stykają albo mają przypadkowy odstęp                    | rząd robi `group` albo `track`, odstęp ma nazwę, nie liczbę; linter odrzuca rząd bez nich                             |
| napis, adres albo liczba wychodzi poza element                        | ucinanie i łamanie są w klocku; `edges.spec`: 320 i 120 px, słowo bez spacji, pusty napis, tekst powiększony dwa razy |
| część stoi w złym miejscu albo kolejności                             | typ jej nie przyjmuje, a uruchomiona zgłasza błąd z nazwą części i miejsca                                            |
| element bez nazwy dla czytnika, napis wbudowany w bibliotekę          | typ wymaga nazwy; kontrakt źródeł                                                                                     |
| własny kolor, wielkość albo styl w aplikacji                          | element nie ma takich propów; reguły lintera w paczce                                                                 |
| ta sama rzecz zrobiona drugi raz                                      | zamknięta lista klocków; reguła `no-rebuilt-elements`                                                                 |
| okienko poza ekranem, pod innym albo ucięte                           | portal, poziomy głębi, wysokość wolnego miejsca; test w czterech rogach okna                                          |
| podświetlenie mruga, klik wpada w szczelinę                           | szczelina należy do sąsiada; jeden mechanizm pigułki                                                                  |
| szybkie klikanie zostawia element w połowie ruchu                     | przerwany ruch zaczyna z bieżącego miejsca; test 20 zmian w sekundę                                                   |
| wartość poza zakresem, `NaN`, pusta lista                             | jedna funkcja zakresu dla suwaka, liczby, postępu i podziału; test wartości skrajnych                                 |
| strona mignie w złym motywie albo React zgłosi niezgodność z serwerem | skrypt motywu przed pierwszą klatką; test eksportu statycznego                                                        |
| rozmycie i szpary przy skali 125 i 150 %                              | pełne piksele z filaru rozmiaru; zrzuty przy czterech skalach                                                         |
| układ od prawej do lewej, wyłączony ruch, wysoki kontrast             | te same testy w każdym z tych trybów                                                                                  |
| jeden zepsuty przykład wywraca stronę                                 | każdy przykład ma osłonę, która pokazuje błąd w jego miejscu                                                          |

- **E1.** Błąd znaleziony przez właściciela albo krytyka najpierw dostaje test, który go pokazuje, a dopiero potem poprawkę w filarze albo klocku, więc znika we wszystkich elementach naraz. [W]

# Zachowanie i API

- **A1.** Każdy element działa klawiaturą według wzorców WAI-ARIA i ma nazwę dla czytnika.
- **A2.** Zachowanie bierze Base UI, a własny kod tylko tam, gdzie Base UI łamie wymaganie, z powodem w dzienniku. [W]
- **A3.** Element składa się z części, które same wskakują na miejsce; część w złym miejscu zgłasza błąd. [W]
- **A4.** Element nie ma wbudowanych napisów. [W]
- **A5.** Konsument nie poda `className`, `style` ani wielkości w pikselach. Wybiera wariant, ton i rozmiar kontenera. [W]
- **A6.** Ta sama rzecz ma wszędzie tę samą nazwę propa: `variant`, `tone`, `size`, `icon`, `iconEnd`, `busy`, `disabled`.

# Wymagania jakościowe

- **Q1.** W klatce ruchu nie ma pracy głównego wątku (układ, malowanie, skrypt).
- **Q2.** Hover i wciśnięcie nie renderują Reacta więcej niż raz. Zmiana motywu nie renderuje go wcale.
- **Q3.** W spoczynku element nie ma warstwy kompozytora ani nasłuchu na dokumencie. [W]
- **Q4.** Zmiana motywu na ekranie z 500 kontrolkami: do 16 ms, przy procesorze zwolnionym czterokrotnie do 100 ms. Odpowiedź na akcję (INP) do 100 ms przy ×4.
- **Q5.** Style całej biblioteki mają najwyżej 30 kB po gzipie; element z własnym kodem najwyżej 3 kB, wyjątki z powodem. [W: limit jest miękki]
- **Q6.** Aktualne Chrome, Edge, Safari i Firefox. Główny cel to WebView2 na Windows. Funkcja tylko z jednej przeglądarki ma wersję zapasową.
- **Q7.** Tryb wymuszonych kolorów Windows pokazuje każdy stan.
- **Q8.** Skale ekranu 100, 125, 150 i 200 % bez szpar i skoków tekstu.

# Demo

- **T1.** Trzy kolumny jak uiarc.dev, biało-czarno, wszystko zbudowane tylko z elementów Tessery. [W]
- **T7.** Demo jest kompletne [W] i ma siedem części \[P\]:
  - **Start:** jedno zdanie i pod nim działająca aplikacja złożona z liści.
  - **Filary:** strona na filar: reguła, żywy wzór (przesuwasz H, rogi albo czas i zmienia się cała strona), tabela wartości, przykład dobry i zły.
  - **Klocki:** strona na klocek: rysunek z wymiarami, miejsca i osie.
  - **Komponenty:** strona na element według T4.
  - **Zgranie:** wszystkie elementy jednoliniowe w jednym rzędzie, w jednej kolumnie i w jednej karcie, w pięciu rozmiarach. To żywy dowód i ten sam ekran, który mierzy `fit.spec`.
  - **Ekrany:** ustawienia, edytor z panelami, lista z filtrami, pulpit, logowanie.
  - **Review:** oceny właściciela.
- **T8.** Przełącznik „Measures” w górnym pasku rysuje na każdym przykładzie linie i liczby: wysokość H, linię treści, odstępy i środki rogów. Matematykę widać, nie trzeba w nią wierzyć. [P]
- **T2.** Na liście stoją tylko elementy, które przeszły „Oddanie”. Reszta wraca, gdy będzie gotowa. [W: „nie pokazujesz mi go”]
- **T3.** Wariant jest na stronie tylko wtedy, gdy jest poprawny i wygląda inaczej niż pozostałe. Element z jednym dobrym rozwiązaniem ma jedno. [W]
- **T4.** Strona elementu: podgląd, warianty, użycie, przykłady w zestawie z innymi elementami, API, klawiatura, filary, inspiracja. [W]
- **T5.** Ocena właściciela to „Good” albo „Needs work” z uwagą; prowadzący czyta ją z przeglądarki. [W]
- **T6.** Logo to logotyp: słowo „tessera”, w którym litera jest złożona z kafelków policzonych tymi samymi filarami, a ta litera sama jest ikoną. [W: „logo ma być częścią nazwy”, „twoja praca kreatywna”; P: kształt]

# Oddanie

Element trafia do właściciela dopiero wtedy, gdy wszystkie punkty są spełnione. [W: „człowiek może na to spojrzeć i powiedzieć, że jest dobre”]

1. Wzór: obejrzane co najmniej trzy najlepsze wykonania tej rzeczy, z adresami, i nazwane, co z nich wzięto.
2. Złożony tylko z klocków; strażnicy zieloni.
3. Obejrzany w powiększeniu w pięciu rozmiarach, pięciu rodzajach rogów, dwóch trybach i przy skali 100, 125 i 150 %.
4. Obejrzany obok pięciu innych elementów w rzędzie, w kolumnie i w karcie.
5. Każdy ruch obejrzany klatka po klatce; czasy zgodne z tabelą.
6. Klawiatura, czytnik, długi napis, pusty stan i błąd sprawdzone.
7. Dwóch niezależnych krytyków (wygląd; zachowanie i kod) nie ma już uwag, a prowadzący obejrzał go sam na końcu.
8. Ślad wydajności nie gorszy niż zwykły baton.

# Zakazane

- Własny plik wyglądu elementu i selektor z nazwą elementu w filarze albo klocku.
- Liczba, kolor albo czas poza filarem.
- Szkic, słaby wariant albo niedokończony element pokazany właścicielowi.
- Następny element, zanim poprzedni przejdzie „Oddanie”; powielanie, zanim wzorzec rodziny je przejdzie.
- Kreski akcentu z boku, ramki wokół powierzchni, czarna obwódka pola, jaskrawe statusy.
- Wygląd wymyślony bez obejrzanego wzoru.
- Wysyłka na GitHuba bez słowa właściciela.

# Warunki sukcesu

- Test zgrania przechodzi dla każdej pary elementów jednoliniowych: `bunx playwright test fit.spec.ts`.
- Zero własnych plików wyglądu i zero selektorów z nazwą elementu: strażnik `css-layers`.
- Każdy ruch trwa tyle, ile w tabeli: `motion.spec.ts`.
- Zmiana H z 32 na 40 w jednym miejscu zmienia całą stronę bez jednej poprawki: próba na żywo.
- Nowy element (na przykład „File row”) powstaje z klocków w jednym pliku bez zmiany filaru: próba z wykonawcą, który nie zna rozmowy.
- Właściciel ocenia każdy element na jego stronie; przyjęty jest tylko na jego słowo.

# Odłożone

- Neon i szkło, bo podstawą jest biel i czerń; wracają jako poziomy głębi po przyjęciu podstaw.
- Kwestie układu, o których właściciel chciał porozmawiać (23.12), bo ich jeszcze nie powiedział.
- Telefon jako osobny profil pomiarów i ocena w Safari na prawdziwym urządzeniu.

# Odrzucone

- Własny przepis elementu „gdy wygląd się nie składa” (reguła U10 z 21.12), bo z sześciu wspólnych zrobiło się 68.
- Tor, który rośnie na zewnątrz kafelka, bo był o 9 px wyższy od pola obok.
- Róg liczony łańcuchem czterech poziomów zagnieżdżenia, bo wystarczają cztery przypadki z K2.
- Odstęp powierzchni wybierany osobno w każdym elemencie, bo dawał pięć różnych wartości.
- Skala wysokości co 4 px (24, 28, 32, 36, 40), bo ¾ i ⅛ z 28 i 36 wypadają na pół piksela, a stopnie obok siebie wyglądają na pomyłkę.
- Ciemny tryb narysowany przez prowadzącego, bo „kompletna katastrofa”.

# Otwarte

- Wzór i wartości trybu ciemnego: rozstrzyga badanie prawdziwych produktów, potem ocena obrazów obok wzoru.

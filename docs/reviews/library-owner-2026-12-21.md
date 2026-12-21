---
kind: review
status: in-progress
updated: 2026-12-21
---

# Przegląd właściciela na żywo: strona biblioteki, 2026-12-21

Właściciel przeklikał http://localhost:4450 i podyktował uwagi. Poniżej każda uwaga jego słowami i to, co z niej wynika. Stan: `[ ]` do zrobienia, `[x]` zrobione i sprawdzone, `[?]` do rozmowy.

## Co się podoba (nie psuć)

- ToggleGroup: „bardzo ładnie zrobiony. Bardzo mi się podoba. Tak powinno to wyglądać.”
- Button: „fajnie squishy zrobione. Kolory też są fajne tutaj w batonach.”
- Select: „zajebiście. Epic.” Combobox: bez uwag.
- Tree: „bardzo ładnie wygląda. Bardzo mi się podoba.”
- Toast: „fajne są te toasty, podobają mi się”; kolor może później.
- Breadcrumb: „fajnie to wygląda, podoba mi się to”.
- NumberField: „fajnie to wygląda”. Card, Separator, Progress, ProgressRing, Spinner, Splitter: „ok”.
- Całość: „wykonałeś więcej pracy niż ja przez tego. Zajebiste to wygląda”, „to już zaczyna wyglądać”.

## Sliding

- [x] „Ten sliding góra-dół nie powinien być taki rozszerzający. Góra-dół powinien być normalny, żeby się nie rozszerzył.” Pigułka pionowa jedzie sztywno.
- [x] „Podwójny jest ten garb”, „się laguje” (Nav, zrzut z pigułką na dwóch wierszach naraz). To samo: ogon pigułki hover w pionie. Zmierzyć też klatki.
- [x] W MangaShift pasek przewijania „jak się go oddaje, to powoli znika, a jak się szybko na niego zrobi, to od razu się pojawia. Bardzo fajnie zrobiony”. ScrollArea robi to samo: pojawia się od razu, gaśnie w 800 ms.

## Suwak

- [x] „Klikniesz 2 razy, to otwiera się i można sobie edytować”: edycja wartości w każdym suwaku, nie tylko w wybranych.
- [x] „Mogę prawo-lewo to przeciągać”: wartość nad torem przeciąga się w bok jak NumberField.
- [x] „Procent tak skacze, nie podoba mi się”: znak zostaje na miejscu, przy wejściu w edycję nic się nie rusza.
- [x] „One się nachodzą na siebie” (zakres, ramka edycji na kresce między liczbami).
- „Trzeba zwracać na takie szczegóły uwagę i trzeba przeklikiwać wszystko.”

## Błędy elementów

- [x] Switch: „są 2 kółka, powinny być połączone”. Rozciągnięty kciuk nie ma środka.
- [x] Radio: „kółko w radio jest krzywe, zależy pewnie od przybliżenia”.
- [x] Checkbox: „czy ten znaczek nie powinien być troszkę grubszy”, w porównaniu z Combobox cienki.
- [x] Input: „nie podoba mi się ta czarna obwódka”. Cichszy fokus pola.
- [x] Textarea: „nie mogę powiększać”, potrzebny wariant z uchwytem. Uchwyt w rogu, dwuklik wraca do wysokości tekstu.
- [x] Kbd: „plusy takie dziwnie zrobione. Może też powinny być w tych kółeczkach”. Skrót to jeden klawisz z plusem w środku.
- [x] Skeleton: „nie ma animacji”. Światło przechodzi przez wszystkie kreski naraz.
- [x] Tekst etykiety Switcha zaznacza się po dwukliku (zrzut).

## Wygląd

- [x] Tabs: „nie ma tak wyglądać. Ma wyglądać bardziej tak jak Visual Studio Code”: zakładki-teczki połączone z panelem, wzór z linku o zewnętrznych łukach.
- [x] Dialog i okna: „za małe paddingi pomiędzy elementami, wszystko na siebie nachodzi”.
- [x] Czerwony przycisk „Delete project”: „wypala oczy”.
- [x] Badge: „kolorki są takie bardziej radioaktywne”.
- [x] Tooltip: „źle zrobiony”; ma „działać tak, jak działa teraz ten sliding prawo-lewo”, a pojawianie się pokazać w kilku wersjach. Cztery wejścia na `/components/tooltip`.
- [x] Code: „powinien mieć składnię kolorowaną, ale na razie może być taka”.
- [?] Breadcrumb: „czy tutaj powinny być zwykłe linki, a nie batony, to trzeba przedyskutować”. Oba na `/components/breadcrumb`, polecane linki.
- [?] Toggle: „trzeba byłoby tutaj pogadać”. Cztery wersje na `/components/toggle`.

## Podglądy za małe, żeby je przetestować

- [x] Menu, ContextMenu, Menubar: „musi być bardzo rozbudowane, bardzo dużo rzeczy”. Podmenu w podmenu, skróty, zaznaczenia.
- [x] NumberField: „powinno być więcej tych number fieldów”.
- [x] Toolbar, ScrollArea: jeszcze ich nie było.

## Strona

- [x] Kolumna boczna ma systemowy, gruby pasek przewijania, także poziomy (zrzut).
- [x] „Nie jestem zadowolony z tego, że tessera jest do klikania butonem”: logo ma być zwykłym odnośnikiem.
- [x] „Gdzie ja mogę kolory zmieniać?”: przycisk wyglądu w górnym pasku.
- [x] „Nie wiem, co to znaczy ABCD”: ocena pod podglądem jest niezrozumiała.
- [x] Theming: „Motion on, off. Sliding. Nie mogę się przełączyć”. Przełączniki działały, ale przy wyłączonym ruchu rodzaj slidingu niczego nie zmieniał; teraz jest wtedy wyłączony i mówi dlaczego.
- [x] „Nowe logo”: cztery propozycje na http://localhost:4450/docs/logo, strona nosi na razie A.

## Praca

- Commity: „chciałbym, żebyś też robił jakieś commity”; lokalne, bez wysyłki.
- „Wszystkie podstawowe elementy powinny być zrobione. Jak nie masz jakichś elementów, to na X szukaj”.

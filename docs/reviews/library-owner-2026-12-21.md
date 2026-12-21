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
- [ ] W MangaShift pigułka „jak się go oddaje, to powoli znika, a jak się szybko na niego zrobi, to od razu się pojawia. Bardzo fajnie zrobiony”. Porównać czas gaśnięcia.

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
- [ ] Textarea: „nie mogę powiększać”, potrzebny wariant z uchwytem.
- [ ] Kbd: „plusy takie dziwnie zrobione. Może też powinny być w tych kółeczkach”.
- [ ] Skeleton: „nie ma animacji”.
- [ ] Tekst etykiety Switcha zaznacza się po dwukliku (zrzut).

## Wygląd

- [x] Tabs: „nie ma tak wyglądać. Ma wyglądać bardziej tak jak Visual Studio Code”: zakładki-teczki połączone z panelem, wzór z linku o zewnętrznych łukach.
- [x] Dialog i okna: „za małe paddingi pomiędzy elementami, wszystko na siebie nachodzi”.
- [x] Czerwony przycisk „Delete project”: „wypala oczy”.
- [x] Badge: „kolorki są takie bardziej radioaktywne”.
- [ ] Tooltip: „źle zrobiony”; ma „działać tak, jak działa teraz ten sliding prawo-lewo”, a pojawianie się pokazać w kilku wersjach.
- [ ] Code: „powinien mieć składnię kolorowaną, ale na razie może być taka”.
- [?] Breadcrumb: „czy tutaj powinny być zwykłe linki, a nie batony, to trzeba przedyskutować”. Pokazać oba.
- [?] Toggle: „trzeba byłoby tutaj pogadać”.

## Podglądy za małe, żeby je przetestować

- [ ] Menu, ContextMenu, Menubar: „musi być bardzo rozbudowane, bardzo dużo rzeczy”.
- [ ] NumberField: „powinno być więcej tych number fieldów”.
- [ ] Toolbar, ScrollArea: jeszcze ich nie było.

## Strona

- [ ] Kolumna boczna ma systemowy, gruby pasek przewijania, także poziomy (zrzut).
- [x] „Nie jestem zadowolony z tego, że tessera jest do klikania butonem”: logo ma być zwykłym odnośnikiem.
- [x] „Gdzie ja mogę kolory zmieniać?”: przycisk wyglądu w górnym pasku.
- [x] „Nie wiem, co to znaczy ABCD”: ocena pod podglądem jest niezrozumiała.
- [ ] Theming: „Motion on, off. Sliding. Nie mogę się przełączyć”.
- [x] „Nowe logo”: cztery propozycje na http://localhost:4450/docs/logo, strona nosi na razie A.

## Praca

- Commity: „chciałbym, żebyś też robił jakieś commity”; lokalne, bez wysyłki.
- „Wszystkie podstawowe elementy powinny być zrobione. Jak nie masz jakichś elementów, to na X szukaj”.

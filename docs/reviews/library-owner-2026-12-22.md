---
kind: review
status: in-progress
updated: 2026-12-22
---

# Przegląd właściciela na żywo, runda 2: 2026-12-22

Druga runda po [pierwszej](library-owner-2026-12-21.md). Uwagi podyktowane w trakcie oglądania http://localhost:4450. Stan: `[ ]` do zrobienia, `[~]` w toku, `[x]` zrobione i sprawdzone, `[?]` do rozmowy.

## Co się podoba (nie psuć)

- Dialog i Popover: „New project, ok. Zajebiście. Share. Tak zajebiście to jest.”
- Splitter: „ale ty zajebiste to zrobiłeś z tym splitterem […] Bardzo mi się to podoba”.
- Skeleton i ładowanie: „Ładuje się. O kurwa, zajebiście to wygląda.” Separatory: „fajnie”.
- Field: „ładne to jest”. Input i Textarea: „okej, fajnie”.
- Number field: „zajebisty ten klikacz […] te strzałeczki zrobiłeś góra-dół, podobają mi się. Ten number field, zajebiste to jest.”
- Select: najwyższa pochwała.
- Całość: „Przechodzisz samego siebie.”

## Kształt

- [x] Tabs: „coś nie tak jest z zaokrągleniami tymi […] Tam była matematyka związana z tym tabs, jak tabsy powinny poprawnie wyglądać”. Wzór: https://x.com/diegohaz/status/2129685221671113043, „to są matematycznie poprawne zakładki […] też matematycznie do tego musisz podchodzić”.
- [x] Filar zaokrągleń: „jak robić poprawne zaokrąglenia i to powinno wejść do silnika zaokrągleń. Tak powinny zaokrąglenia wszędzie działać […] zrobione matematycznie, kółka”. Wzór: https://x.com/diegohaz/status/2130820943236730979.
- [x] „Jeżeli ten Haz ma jakieś tam jeszcze rzeczy, to warto było, żeby sobie to zobaczył”: dziesięć pozycji w `tmp/ref/patterns/haz.md`, najważniejsza (płynny róg zagnieżdżony) w filarze do wyboru.

## Kolor

- [~] „Ja chcę mieć dużo kolorów do wybrania, nie tylko parę. Wcześniej było tu bardzo dużo kolorów”: wszystkie 20 akcentów i własny kolor wszędzie, gdzie wybiera się wygląd.
- [~] „Dark theme trochę mi się nie podoba, bo jest taki za ciemny. Ale to jeszcze dopracujemy”: jaśniejsze wersje ciemnego trybu; polecane wcześniej B (głębsza czerń) odpada.
- [x] Toolbar: nie „takie super mocne kolory, tylko powinien być jakieś zblazowane”: wybrane narzędzie na cichej szarej pigułce, nie na czarnej.
- [x] Textarea, licznik po przekroczeniu: „z tym pomarańczowym […] czerwone powinno być”. Sprawdzone: pomarańczowy w ostatniej dziesiątej części, czerwony z ramką i komunikatem po przekroczeniu, jak we wzorze.

## Ruch

- [x] „Ten sliding strasznie szybko chodzi na tym menu i na tree. Zastanawiam się, czy on trochę nie powinien być taki, wiesz… slidingowy taki”: wolniejsza pigułka hover w listach.
- [x] Theming: „powinno być bardziej squishy, że jak klikam, to coś się dzieje”: wciśnięcie próbek i kart wyboru widoczniejsze.
- [x] „To skacze”: panel ustawień zmieniał własne odstępy razem ze stroną, suwak uciekał o 11 do 28 px na krok; teraz stoi w miejscu przy 35 sprawdzonych wyborach.
- [x] Tooltip: „jeszcze mnie nie przekonuje. Nie wiem, co tam jest nie tak. Nigdy mnie nie przekonał ten tooltip”: od nowa, od wzorów z gwiazdką w jego bazie.

## Układ

- [~] Splitter: „taki bouncing. Czasem się blokuje, patrz”: błąd do odtworzenia.
- [~] Splitter: „najlepiej, żeby też do połowy tak było takie przyciąganie […] Albo na przykład taki do 1/4, też fajnie byłoby. A to też zależy”: magnesy na połowie i ćwiartkach.
- [~] Liście: „że można wziąć jeden z tych kawałków i przejść jeden na drugi, albo zmienić na przykład, że layers jest w posters, że można przenosić”: to system liści, w budowie.
- [ ] Responsywność: https://x.com/davidm_ml/status/2131830099188371942 jako wzór układu kart, które przekładają się przy progach.

## Elementy

- [ ] „Jeszcze chyba mało jest tych elementów, to nie powinno być ich 90, z 80?”: rozszerzyć listę ponad 66.
- [~] „Color picker by się też przydał”. Dodatkowy wzór: https://x.com/Volorf/status/2126272845973967125 („To jest ciekawe, takie. Nie wiem, czy to jest to, co chcemy osiągnąć”).
- [ ] Ponownie wskazane wzory, „widzę, że nie stosujesz jakoś super, obsesyjnie”: pole tekstu „Summary” https://x.com/Jamie_Merrill/status/2128781667150266440, kreator reguł https://x.com/Jamie_Merrill/status/2082323480981221495, graf gałęzi z jadącym dymkiem https://x.com/builtbysasha/status/2128905924794622075. Sprawdzić element po elemencie, czego z tych wzorów u nas brakuje.
- [x] Automatyczne łączenia, „na przykład button group”: jedna reguła filaru, kafelki z fugą.
- [x] Button group: „trudno mi powiedzieć, co tu nie gra. […] Ja będę przechodził każdy z tych elementów osobno”. Przejrzeć surowo i uprościć przed jego oceną.

## Strona

- [x] Logo: „takie sobie, moim zdaniem […] musimy wymyślić jakieś nowe”: trzy nowe, E–G.
- [x] „Inspiracje fajnie byłoby zamieszczać też, tam linki”: `/docs/inspiration` i sekcja Inspiration na stronie elementu.
- [x] „Jakie są te silniki?”: dziewięć filarów (kolor, pismo, ruch, odstępy, rozmiar, kształt, głębia, stany, fokus), stale na `/docs/pillars`.

## Praca

- „Ile ty tych opusów odpaliłeś? […] Dobrze, ale kurwa 12”: nie dokładać kolejnych, dopóki obecni nie skończą.

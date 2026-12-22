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

- [x] „Ja chcę mieć dużo kolorów do wybrania, nie tylko parę. Wcześniej było tu bardzo dużo kolorów”: wszystkie 20 akcentów i własny kolor wszędzie, gdzie wybiera się wygląd.
- [x] „Dark theme trochę mi się nie podoba, bo jest taki za ciemny. Ale to jeszcze dopracujemy”: jaśniejsza drabinka „jak edytor kodu” jest domyślna, dawna stoi obok jako „As it was”.
- [x] Toolbar: nie „takie super mocne kolory, tylko powinien być jakieś zblazowane”: wybrane narzędzie na cichej szarej pigułce, nie na czarnej.
- [x] Textarea, licznik po przekroczeniu: „z tym pomarańczowym […] czerwone powinno być”. Sprawdzone: pomarańczowy w ostatniej dziesiątej części, czerwony z ramką i komunikatem po przekroczeniu, jak we wzorze.

## Ruch

- [x] „Ten sliding strasznie szybko chodzi na tym menu i na tree. Zastanawiam się, czy on trochę nie powinien być taki, wiesz… slidingowy taki”: wolniejsza pigułka hover w listach.
- [x] Theming: „powinno być bardziej squishy, że jak klikam, to coś się dzieje”: wciśnięcie próbek i kart wyboru widoczniejsze.
- [x] „To skacze”: panel ustawień zmieniał własne odstępy razem ze stroną, suwak uciekał o 11 do 28 px na krok; teraz stoi w miejscu przy 35 sprawdzonych wyborach.
- [x] Tooltip: „jeszcze mnie nie przekonuje. Nie wiem, co tam jest nie tak. Nigdy mnie nie przekonał ten tooltip”: od nowa, od wzorów z gwiazdką w jego bazie.

## Układ

- [x] Splitter: „taki bouncing. Czasem się blokuje, patrz”: błąd odtworzony i naprawiony.
- [x] Splitter: „najlepiej, żeby też do połowy tak było takie przyciąganie […] Albo na przykład taki do 1/4, też fajnie byłoby. A to też zależy”: magnesy na połowie i ćwiartkach.
- [x] Liście: „że można wziąć jeden z tych kawałków i przejść jeden na drugi, albo zmienić na przykład, że layers jest w posters, że można przenosić”: `/leaves`, zapis układu, gotowe układy, panel wyjmowany z zakładki.
- [x] Responsywność: https://x.com/davidm_ml/status/2131830099188371942 jako wzór układu kart, które przekładają się przy progach: element Bento, liczba kolumn liczy się sama z szerokości.

## Elementy

- [x] „Jeszcze chyba mało jest tych elementów, to nie powinno być ich 90, z 80?”: 87 elementów.
- [x] „Color picker by się też przydał”. Dodatkowy wzór: https://x.com/Volorf/status/2126272845973967125 („To jest ciekawe, takie. Nie wiem, czy to jest to, co chcemy osiągnąć”).
- [ ] Ponownie wskazane wzory, „widzę, że nie stosujesz jakoś super, obsesyjnie”: pole tekstu „Summary” https://x.com/Jamie_Merrill/status/2128781667150266440, kreator reguł https://x.com/Jamie_Merrill/status/2082323480981221495, graf gałęzi z jadącym dymkiem https://x.com/builtbysasha/status/2128905924794622075. Sprawdzić element po elemencie, czego z tych wzorów u nas brakuje.
- [x] Automatyczne łączenia, „na przykład button group”: jedna reguła filaru, kafelki z fugą.
- [x] Button group: „trudno mi powiedzieć, co tu nie gra. […] Ja będę przechodził każdy z tych elementów osobno”. Przejrzeć surowo i uprościć przed jego oceną.

## Strona

- [?] Logo: „takie sobie, moim zdaniem […] musimy wymyślić jakieś nowe”: E–G ocenione („Coś w tych jest […] Oba mi się tych w sumie nie podobają”), cztery nowe H–K czekają na wybór.
- [x] „Inspiracje fajnie byłoby zamieszczać też, tam linki”: `/docs/inspiration` i sekcja Inspiration na stronie elementu.
- [x] „Jakie są te silniki?”: dziesięć filarów (kolor, pismo, odstępy, rozmiar, układ, kształt, głębia, stany, fokus, ruch), stale na `/docs/pillars`.

## Uwagi z dalszej części dnia

- [x] „Dark mode […] tekst się nie zmienia, bo jest ustawiony na light mode”: próbki mają własny tryb razem z kolorami.
- [x] „Robisz silnik odstępów, a tutaj batony się nachodzą na siebie”: nagłówek na Nav w rzędzie, strażnik `spacing.spec.ts` i reguła lintera `no-touching-controls`.
- [x] „Dlaczego w appearance nie skaluje się ikonka, jak klikam? […] Nie rób podwójnych tych elementów”: ten sam Button wszędzie, ikona ściska się razem z nim; reguła lintera `no-rebuilt-elements`.
- [x] https://interfaces.dev i https://designparser.de jako zasady dla filarów, oraz „więcej takich linków […] które bazują na matematyce”: 40 źródeł w `docs/research/interface-rules-sources.md`, osiem na `/docs/inspiration`.
- [x] „W ogóle focus i motion nie są zrobione […] Może jakiś jeszcze filar wymyślisz […] te bento, pudełkowe te rzeczy”: strony focus i motion, dziesiąty filar `layout`.
- [ ] „Ship i commit są przetestowane […] te hooki […] Wszystko to możesz kopiować”: hooki ze standardu `agents` osobnym commitem.

## Praca

- „Ile ty tych opusów odpaliłeś? […] Dobrze, ale kurwa 12”: nie dokładać kolejnych, dopóki obecni nie skończą.
- „Idę spać. Tylko nie przepal mi wszystkich tokenów, please.”: bez nowych wykonawców, tylko domknięcie zaczętego.

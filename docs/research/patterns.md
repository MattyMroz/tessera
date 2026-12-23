# Wzory elementów

Najlepsze wykonania każdego elementu, z adresami i tym, co łatwo zgubić. Materiał do oglądania, nie projekt. Zasady stoją w `docs/specification.md`; gdy wzór im przeczy, wygrywają zasady.

## Część 1: batony, pola i wybór

Skróty adresów: `ua/x` = `https://uiarc.dev/components/x` · `bu/x` = `https://base-ui.com/react/components/x` · `sh/x` = `https://ui.shadcn.com/docs/components/x` · `mt/x` = `https://mantine.dev/core/x` · `rx/x` = `https://www.radix-ui.com/themes/docs/components/x` · `x/a/n` = `https://x.com/a/status/n`.
Ścieżki: `X/` = `tmp/ref/x/` (karty `cards-a..f.md`, klatki w `<folder posta>/sheets/`) · `P/` = `tmp/ref/patterns/` (pełne pomiary) · `W/` = `tmp/spec/wzory/` (nowe zrzuty i klatki, 23.12).

Dotyczy wszystkiego: 23.12 właściciel odrzucił elementy w obecnej postaci (pochwały niżej są starsze); wysokość kontrolki domyślnie 32 i równa w rzędzie; jeden ruch góra-dół; ciemny tryb z uznanych produktów.
Wymiary bibliotek (sh, Radix, Primer, Mantine, uiarc) z pomiaru: `tmp/spec/references.md`.

### Sprzeczności wzorów ze słowami właściciela

- Toolbar: wzór ★!!! ma wybrane narzędzie na czarnej płytce; właściciel 22.12 (nowsze) chce cichej szarej.
- Counter i cyfry w polach: `P/counter.md`, uiarc i Malay rolują cyfry; właściciel 13.11 przy suwaku: liczby zmieniają się od razu, rozmycie tylko dla słów.
- Haz radzi pionową kreskę przy aktywnej pozycji nawigacji (`P/haz.md`, koniec); właściciel kresek z boku zakazał.
- Switch: tor 6/7 wysokości (03.11) kontra równa wysokość w rzędzie (23.12); nie wiadomo, czy „switche” to Switch.

### Button

1. x/HeyAnantJ/2129296602762551708 (`cards-e`): pełny promień, pad 0,44 H, strona ikony 0,42 H, gap 0,23 H; hover ok. 130 ms, wciśnięcie 0,96 ok. 145 ms. `X/2026-12-05-x-anant-*/sheets/A-rest.png`.
2. ua/button: warianty primary/secondary/ghost/danger, `loading` przez `aria-busy` bez utraty fokusu, wciśnięcie ok. 0,97. `W/button/uiarc.png`.
3. x/diegohaz/2126399656791822658: kapsuła z odstępem optycznym: strona tekstu dostaje `r × (1 − π/4) × r / pill`, ikona stoi w środku koła (py 8, px 16: tekst 20, ikona 8, gap 10).
   Wspólne: domyślnie 32, tekst 14, ikona 16, gap 8; stała szerokość przy zmianie stanu.
   Łatwo zgubić: mniejszy pad po stronie ikony (`pad ikony = pad tekstu − gap`).
   Właściciel: „fajnie squishy zrobione. Kolory też są fajne”; wybrał wariant A (Solid); „Jeżeli baton jest źle zrobiony, to wszystko jest źle zrobione”.

### Action button

1. ua/action-button: stan w trakcie i po sukcesie w tym samym przycisku, `role="status"`, ptaszek rysowany, `aria-disabled` zamiast `disabled`.
2. ua/copy-button: etykieta rezerwuje szerokość najdłuższego z 3 stanów; stare gaśnie ok. 100 ms, nowe wchodzi ok. 160 ms bez rozmycia.
3. HeyAnantJ (jw.): „Save changes” → „Saving” → „Saved” ok. 200–270 ms, „Saved” stoi 1,4 s; `X/2026-12-05-x-anant-*/sheets/B-save-states.png`.
   Wspólne: jedno naciśnięcie, trzy stany w miejscu, ogłoszenie dla czytnika, układ stoi.
   Łatwo zgubić: słowo podmienia się jako całość; w Anant przez 2 klatki oba napisy leżą na sobie (błąd).
   Właściciel: brak osobnych słów.

### Cycle button

1. x/pmalay694/2129837716343017784 (`cards-c`, `P/cycle-button.md`): bęben ok. 270 ms, hover pokazuje sąsiednie nazwy; wciśnięcie 0,97, 130 ms; wys. 40 (strona uibrik.com/components/visibility-toggle, to ten sam projekt).
2. ua/action-swap: etykieta przenika jako słowo, szerokość i ton jedną sprężyną, `aria-label` równy napisowi.
3. ua/theme-switch: cykl ikon (słońce/księżyc) z obrotem i skalą, `aria-pressed`.
   Wspólne: klik przechodzi dalej, stan niesiony ikoną i słowem, nie samym kolorem.
   Łatwo zgubić: Malay w locie ucina tekst („Privat”); szerokość ma być stała (najdłuższa etykieta).
   Właściciel: brak (Malay „na później” w bazie).

### Button group

1. ua/button-group: segmenty w jednej powierzchni, włosowe separatory gasną obok podświetlenia, które sunie pod kursorem; 34/42 px; przy 320 px zostają ikony z tooltipem. `W/button-group/uiarc.png`.
2. ua/floating-button-group: osobne miękkie przyciski w cichej tacce, jedno wspólne tło.
3. x/eliakuratli/2131676445084983698: jedno tło hover jedzie także przez separator, 90% po 200 ms, promienie koncentryczne (36 − 13 = 22).
   Wspólne: jedno tło hover na grupę; każdy segment to zwykły przycisk (osobny Tab).
   Łatwo zgubić: segment z menu nie skaluje się, bo jest kotwicą.
   Właściciel 22.12: „trudno mi powiedzieć, co tu nie gra” (przejrzeć i uprościć).

### Toggle

1. x/Jamie_Merrill/2133857409185484899 (`cards-a`): włączony wygląda na wciśnięty (tło #f5f5f5 + cień wewnętrzny), ikona szara → czarna z wypełnieniem, segment stoi.
2. bu/toggle: `aria-pressed`, stan kontrolowany i nie, ikona zależna od stanu.
3. ua/toggle-group (tryb wielokrotny): wypełnienie wchodzi 180 ms od skali 0,86; wciska się ikona 0,92, pudełko nie.
   Wspólne: etykieta nie zmienia się ze stanem, stan niesie wypełnienie.
   Łatwo zgubić: hover i włączony muszą się różnić wyraźnie (u Jamiego #fbfbfb vs #f5f5f5: za mało).
   Właściciel 21.12: „trzeba byłoby tutaj pogadać” (siła włączonego nierozstrzygnięta).

### Toggle group

1. x/Jamie_Merrill/2133857409185484899: tekst, B/I/U i kciuki; dymek jeden na grupę z oknem ciepła (375 ms, potem 50 ms). `X/2026-12-18-*/sheets/toggle-group-rest.png`.
2. ua/toggle-group i ua/segmented-control: jedna pigułka jedzie; przy wyborze wielu sąsiednie włączone sklejają się w jeden kształt. `W/toggle-group/`.
3. x/CJfromJBW/2112532936847139122: tor z licznikami, hover = sam kolor tekstu, jedzie tylko wybrana; ikony i liczniki włączane. `W/tabs/cjfromjbw.png`.
   Wspólne: tor = wysokość kontrolki, kafelek cofnięty o 2–4, promień kafelka mniejszy.
   Łatwo zgubić: przerwa między segmentami ma być klikalna (x/diegohaz/2129995311670051095).
   Właściciel: „Bardzo mi się podoba. Tak powinno to wyglądać”; o CJfromJBW „on jest też poprawny”.

### Toolbar

1. x/rezailmi/2020667598170452244 (★!!!): pływająca szyna z uchwytem, separator, „⋮” z menu, przeciąganie i dokowanie (pion/poziom/pigułka), tooltip z klawiszami. `W/toolbar/rezailmi.png`.
2. x/eliakuratli/2131676445084983698: poziomy, pionowy i akcji; przycisk 0,78 H paska, odstęp 13, separator pół wysokości.
3. bu/toolbar: jeden Tab, strzałki, pole i link w środku, wyłączone nadal osiągalne.
   Wspólne: ikony kwadratowe, separatory grup, tooltip z nazwą i skrótem.
   Łatwo zgubić: tło włączonego leży osobno pod tłem hover.
   Właściciel: „to jest to: rail jako pasek narzędzi”; wybrane ma być „zblazowane”, nie czarne.

### Tabs

1. x/diegohaz/2129685221671113043 (teczki): promień wklęsły = wypukły (12), pierwsza zakładka bez łuku; hover 8 = 12 − 4. Do tego x/diegohaz/2122014119511703753: łuk `min(r, szczelina/2)`.
2. VS Code https://code.visualstudio.com/docs/editing/getting-started/userinterface: karta podglądu (jedno kliknięcie, używana ponownie, dwuklik utrwala), opcja zawijania kart, etykiety rozróżniające pliki o tej samej nazwie.
3. ua/tabs i bu/tabs: pigułka, panel zsuwa się 8 px w kierunku zmiany, strzałki przewijania; Base UI: `Indicator`, domyślnie aktywacja Enterem. `W/tabs/uiarc.png`.
   Wspólne: strzałki + Home/End; treść nie skacze (liczniki mają zarezerwowane miejsce, x/emilkowalski/2128144147479708045).
   Łatwo zgubić: przy przewijaniu strzałka na końcu zostaje blada, póki stoi na niej kursor (x/diegohaz/2122396486835020227).
   Właściciel: „bardziej tak jak Visual Studio Code”; „to są matematycznie poprawne zakładki”.

### Pagination

1. ua/pagination: stałe okno 5 numerów, znacznik jedzie, numery przesuwają się jak taśma; stała szerokość. `W/pagination/uiarc.png`.
2. x/emilkowalski/2128144147479708045 (`cards-f`): „‹ 1–20 of 1,284 ›”, liczba w polu o stałej szerokości, więc „›” nie ucieka spod kursora.
3. mt/pagination: `siblings` i `boundaries` z wielokropkami, stała liczba pozycji.
   Wspólne: `nav` z etykietą, `aria-current="page"`, wyłączone końce.
   Łatwo zgubić: cyfry tabelaryczne i stała szerokość przy 9 → 10.
   Właściciel: brak.

### Breadcrumb

1. ua/breadcrumb: ostatni to `span` z `aria-current`, nowe okruchy wsuwają się 8 px, obecne stoją; lista zawija. `W/breadcrumb/uiarc.png`.
2. sh/breadcrumb: `BreadcrumbEllipsis` z menu dla długiej ścieżki, własny separator.
3. VS Code (adres przy Tabs, sekcja Breadcrumbs): ścieżka pliku i symboli, okruchy służą do przechodzenia po folderach, plikach i symbolach.
   Wspólne: szewrony `aria-hidden`, bieżący nie jest linkiem.
   Łatwo zgubić: zwijanie środka, nie końca; ua go nie ma.
   Właściciel: „fajnie to wygląda, podoba mi się to”; linki czy batony nierozstrzygnięte (polecane linki).

### Link

1. x/andreaskruszaki/2129160854302323172: `text-underline-offset: 0.2em`, kreska 0,1 em nie tnie „g p y”.
2. rx/link: `underline` sterowany (w tym hover), `highContrast`, `truncate`, kolor z akcentu.
3. mt/anchor: link jako tekst z wariantami podkreślenia i dowolnym elementem.
   Wspólne: dziedziczy pismo, odróżnia się kolorem lub podkreśleniem.
   Łatwo zgubić: u Andreasa w spoczynku link wygląda jak zwykły tekst (błąd); zawsze rączka.
   Właściciel: linkowi zawsze rączkę.

### Selection bar

1. ua blok https://uiarc.dev/components/blocks/selection-toolbar (`P/selection-bar.md`): 376×46, r20, pad 6, akcje 32/r14; liczba tabelaryczna, `aria-live`.
2. x/roostmail/2128236962209538107 (`cards-e`): panel akcji z klawiszami i „esc Clear selection”; sąsiednie zaznaczone wiersze sklejają się w blok.
3. Znalazłem tylko 2.
   Wspólne: liczba, akcje, czyszczenie (Escape); pojawia się kryciem.
   Łatwo zgubić: region ogłaszający istnieje przed paskiem; etykieta rezerwuje szerokość, akcje stoją.
   Właściciel: brak.

### Input

1. x/buninux/2127691969023611068: H 36, ikona = interlinia 18, pad boczny (H − ikona)/2 = 9, etykieta wcięta 8, pierścień: przerwa 2 + grubość 2, promień rośnie o obie.
2. ua/input: etykieta, pomoc i błąd w `aria-describedby`; 38/r14/pad 12. `W/input/uiarc.png`.
3. x/flornkm/2079230601224216823: formularz reaguje na szerokość kontenera (dwie kolumny → jedna), nie okna.
   Wspólne: wysokość i promień = przycisk; pad 12; na dotyku tekst min. 16.
   Łatwo zgubić: etykieta równo z tekstem w polu (1 px optyczne).
   Właściciel: „okej, fajnie”; „nie podoba mi się ta czarna obwódka”; pole bez ramki.

### Textarea

1. x/Jamie_Merrill/2128781667150266440 (`cards-d`): licznik szary → ostrzeżenie (90%) → błąd z liczbą nadmiaru; samorośnięcie; uchwyt z dymkiem „Drag to resize · Double-click to fit”. `X/2026-12-04-*/sheets/textarea-error-wide.png`.
2. ua/textarea: min. 110, uchwyt pionowy, licznik roluje tylko zmienione cyfry. `W/textarea/uiarc.png`.
3. sh/textarea: przykłady z `Field`: opis, wyłączone, błąd, przycisk wysyłania pod polem.
   Wspólne: natywne `textarea`, opis i błąd pod polem.
   Łatwo zgubić: można pisać ponad limit, komunikat mówi o ile („1 character”).
   Właściciel: chciał uchwytu; „czerwone powinno być”; 22.12 wskazał wzór Jamiego ponownie.

### Field

1. ua/form-field: wiersz pod polem zawsze zarezerwowany, błąd i podpowiedź zamieniają się w tym samym miejscu (240 ms w górę, 120 ms wyjście); Required/Optional po prawej. `W/field/uiarc.png`.
2. bu/field: `validationMode` (submit, blur, change), debounce, komunikaty per rodzaj błędu.
3. sh/field: orientacja pionowa/pozioma/responsywna, `FieldSet`, `FieldGroup`, opis.
   Wspólne: etykieta → 4–8 → pole → 4–8 → opis 12; etykieta w rozmiarze tekstu pola.
   Łatwo zgubić: błąd nie przesuwa formularza; pola obok siebie równane do góry.
   Właściciel: „ładne to jest” (22.12), potem „Needs work” bez uwagi (23.12).

### Number field

1. bu/number-field: przyciski, `ScrubArea` z własnym kursorem, `snapOnStep`, kółko, małe i duże kroki.
2. ua/number-field: przytrzymanie po 400 ms, 150 → 40 ms; na granicy wartość „napina się” i mówi limit („10 seats, maximum”); md 196 px. ua/scrub-input: działania `12*2`, Shift ×10, Alt ÷10. `W/number-field/uiarc.png`.
3. x/pmalay694/2133150924776644945: kapsuła „− 1h30m +”, przyciski 0,76 H wcięte 0,12 H.
   Wspólne: `spinbutton`, wpisywanie, przeciąganie i ±; cyfry tabelaryczne.
   Łatwo zgubić: Escape cofa szkic; wpis poza zakresem przycina dopiero Enter/blur.
   Właściciel: „zajebisty ten klikacz… strzałeczki góra-dół podobają mi się” (09.11 był przeciw strzałkom; nowsze wygrywa); chce więcej wariantów.

### Password field

1. ua/password-field: 38/r14, oko 30×32 3 od krawędzi, kreska oka rysowana, `aria-pressed` (`P/password-field.md`).
2. bu/password-field (preview): `Toggle`, `data-revealed`, wysłanie formularza chowa hasło.
3. ua/password-strength: 4 segmenty 4 px, słowo obok, lista reguł, `role="meter"`.
   Wspólne: przycisk oka w polu, osobny Tab, wymagane etykiety Show/Hide.
   Łatwo zgubić: przełączenie nie gubi kursora; miejsce na ikonę menedżera haseł.
   Właściciel: brak.

### Search field

1. ua/search-field: 255×38, lupa 16, „×” 32 koncentrycznie z zarezerwowanym miejscem (`P/search-field.md`).
2. ua/expanding-search: ikona → pole, wyniki w grupach z podtytułami (ruch szerokości drogi).
3. x/roostmail/2128236962209538107: pole nad listą z ⌘K w środku.
   Wspólne: Escape czyści (najpierw zamyka listę), „×” wraca fokusem do pola.
   Łatwo zgubić: `Kbd` znika po wpisaniu, a tekst się nie przesuwa.
   Właściciel: brak.

### Select

1. bu/select: `alignItemWithTrigger` kładzie wybraną opcję tekstem na tekście spustu (tylko mysz, wyłącza się bez miejsca), strzałki przewijania, `multiple`.
2. ua/select i ua/morph-select: nowa wartość wjeżdża od strony wyboru, typeahead, spust się nie skaluje, długa etykieta z wielokropkiem. `W/select/uiarc.png`.
3. x/Jamie_Merrill/2082323480981221495: kontrolka 32/r8 w wierszu z odstępem 4, róg 8 + 4 = 12.
   Wspólne: lista min. na szerokość spustu, ptaszek przy wybranym, otwarcie bez przejścia (decyzja właściciela).
   Łatwo zgubić: tekst opcji ląduje piksel w piksel na tekście spustu.
   Właściciel: „zajebiście. Epic.”; wartość ma się wsuwać z dołu; spust nie skaluje się.

### Combobox

1. ua/combobox: spust 1 linia z avatarem, „×” i szewron, pusty stan `role="status"`. `W/combobox/uiarc.png`.
2. bu/combobox: `autoHighlight`, `Empty`, `Status` (asynchronicznie), wirtualizacja, chipy.
3. sh/combobox (https://ui.shadcn.com/docs/components/base/combobox): grupy, czyszczenie, wiele z chipami, przycisk jako spust.
   Wspólne: `aria-activedescendant`, filtr, strzałki z zawijaniem, Escape.
   Łatwo zgubić: stan „szukam” i „brak wyników” ogłaszane, lista nie skacze wysokością.
   Właściciel: bez uwag („ok”).

### Tag field

1. https://uibrik.com/components/tag-input (`P/tag-field.md`): 40/r12, tag 28/r8; duplikat podświetla istniejący; Backspace dwa razy.
2. ua/tag-input i ua/multi-select: Enter i przecinek, blur zatwierdza, ogłoszenia; wybór wielu w 1 linii z „+N”.
3. x/Jamie_Merrill/2082323480981221495: pole 32/r8, tag 24/r4, odstęp 4.
   Wspólne: tag 0,64–0,75 wysokości pola, „×” z nazwą, pole wpisu min. 80.
   Łatwo zgubić: koncentryczność `r_tag = r_pola − padding`.
   Właściciel: brak.

### Date field

1. https://react-aria.adobe.com/DateField: segmenty `spinbutton` (dzień, miesiąc, rok), wpis cyframi przeskakuje dalej.
2. ua/date-picker i ua/date-range-picker (`P/date-field.md`): pole 340×38; zakres z presetami, „7 days”, Cancel/Apply; od 712 px dwa miesiące.
3. https://uibrik.com/components/date-picker: segmenty przeciągane jak bęben (bez ARIA).
   Wspólne: format z `Intl`, kalendarz w popoverze, Escape wraca na spust.
   Łatwo zgubić: w połowie zakresu stopka mówi, czego brakuje, Apply wyłączone.
   Właściciel: brak.

### Duration field

1. x/pmalay694/2133150924776644945 (`cards-a`, `P/duration-field.md`): kapsuła 272×56, pierścień minut, dwa `spinbutton` (↑ = +5 min, PageUp +1 h), skróty 15m–2h; to samo na https://uibrik.com/components/duration-field.
2. ua/time-picker: lista godzin co 15 min wyśrodkowana na bieżącej (pomocniczy, inny element).
3. https://react-aria.adobe.com/DateField: te same segmenty dla czasu (pomocniczy). Świetny wzór tylko 1.
   Wspólne: segmenty z jednostkami, kolumny stoją (tabelaryczne).
   Łatwo zgubić: pierścień przy 1h05 → 15m domyka pełne koło i myli.
   Właściciel: brak słów; w bazie „wzór dla NumberField”.

### Link field

1. x/pmalay694/2132884757394718768 (`cards-a`, `P/link-field.md`): „Add link” → pole z „Paste” → pigułka z domeną → karta; „Release to remove”, „Undo”. To samo: https://uibrik.com/components/link-field.
2. ua/link-unfurl (Pro): wklejony adres z połyskiem rozwija się w kartę i zwija; `aria-live`, nieudany podgląd ma stan.
3. Znalazłem tylko 2.
   Wspólne: protokół i ścieżka szare, domena ciemna; ładowanie widoczne bez koloru.
   Łatwo zgubić: błędny adres; u Malaya Enter nic nie robi i nie ma komunikatu.
   Właściciel: brak („na później” w bazie).

### Shortcut field

1. ua/shortcut-recorder (`P/shortcut-field.md`): 378×38, kapsle 26/r8 „na żywo” przy trzymaniu, konflikt „Use anyway/Cancel”, Esc anuluje, Backspace czyści, Tab wychodzi.
2. https://code.visualstudio.com/docs/configure/keybindings: okienko „naciśnij klawisze”, konflikty, filtr po skrócie.
3. ua/kbd: kapsle per platforma, wciskają się z klawiszem (pomocniczy).
   Wspólne: kapsle, nie tekst z plusami.
   Łatwo zgubić: nie więzić fokusu w nagrywaniu.
   Właściciel (o Kbd): „plusy takie dziwnie zrobione”.

### One-time code

1. x/pmalay694/2131288254213480757 (`cards-c`): komórki 48×60, odstęp 8, r14; tło aktywnej jedzie (87% po 100 ms); błąd trzęsie, sukces fala ptaszków co 60 ms. `X/2026-12-11-x-malay-dash-*/sheets/otp-success-checks.png`.
2. bu/otp-field: wklejanie, `validationType`, `mask`, `autoSubmit`, zgłoszenie odrzuconych znaków.
3. sh/input-otp: grupy z separatorem (3+3), sloty.
   Wspólne: jedno logiczne pole, autouzupełnianie kodu, Backspace cofa.
   Łatwo zgubić: szybkie pisanie przejmuje ruch pigułki w locie.
   Właściciel: brak („na później”).

### Inline edit

1. ua/inline-edit (`P/inline-edit.md`): tekst staje się polem bez przesunięcia (pad wychodzi 8 poza kolumnę), Enter/blur zapisuje, błąd przywraca.
2. https://atlassian.design/components/inline-edit/examples: przyciski ✓ i ×, `hideActionButtons`, `keepEditViewOpenOnBlur`, widok odczytu na szerokość kontenera.
3. VS Code, zmiana nazwy w drzewie (F2): bez przycisków, Enter/Escape; adresu z opisem nie sprawdziłem, więc liczę tylko 2.
   Wspólne: spoczynek to przycisk, fokus wraca po zapisie.
   Łatwo zgubić: to samo pudełko i metryki pisma, zero skoku.
   Właściciel: brak.

### Checkbox

1. ua/checkbox: wypełnienie ze skalą, ptaszek rysowany, kreska stanu mieszanego z tej samej ścieżki; cel = pełna wysokość kontrolki. `W/checkbox/uiarc.png`.
2. bu/checkbox: `indeterminate`, grupa z rodzicem „zaznacz wszystko”.
3. x/diegohaz/2117930076243185814: kontrast 3:1 na krawędzi zaznaczonego, nie na wypełnieniu.
   Wspólne: box 16 (do 20), r3–5, etykieta 8–12 dalej, równo z pierwszą linią.
   Łatwo zgubić: grubość ptaszka taka jak w liście (jeden znacznik).
   Właściciel: „ten znaczek… troszkę grubszy”; wciskać całe pole, ptaszek kreską.

### Radio

1. ua/radio-group: wiersze z opisem, jedno tło jedzie, stara kropka maleje, nowa wyskakuje; natywne radio. `W/radio/uiarc.png`.
2. bu/radio-group: wspólny stan grupy, `readOnly`, `required`, składanie z `Field` i `Fieldset`; klawiatura jak w ua (strzałki zaznaczają, jeden Tab).
3. rx/radio-group: rozmiary 14/16/20, warianty surface/classic/soft.
   Wspólne: koło = box checkboxa, kropka ok. 0,4 (ua 17/7).
   Łatwo zgubić: kropka idealnie centrowana przy 1,25 i 1,5.
   Właściciel: „kółko w radio jest krzywe”.

### Switch

1. ua/switch: trzymanie rozciąga kciuk w stronę celu, puszczenie przerzuca; 42×24, kciuk 18; etykieta częścią celu. `W/switch/uiarc.png`.
2. x/yui540/2064886835420271004: squash and stretch kciuka w locie przez `scaleX`.
3. x/keviduk/2115445879725256843: checkbox, switch, stepper, segmented na jednej geometrii 36×20, r4, inset 2.
   Wspólne: tor h ok. 20–24, kciuk cofnięty 1–3, `role="switch"`.
   Łatwo zgubić: rozciągnięty kciuk to jeden kształt, nie dwa koła.
   Właściciel: „są 2 kółka, powinny być połączone”; kciuk 3/4 toru, tor bez obrysu; większy (23.12).

### Slider

1. x/Jamie_Merrill/2132209388937171436 (`cards-a`, główny): tor 32/r8, pigułka 28, kreska 2×14; nazwa lewo, edytowalna wartość prawo, kropki, zakres; ciągnięcie 1:1, klik ok. 380 ms.
2. x/Jamie_Merrill/2131851716190523519 i x/Jamie_Merrill/2130612513469276398: wartość w torze i zakres; kreska gaśnie przed tekstem.
3. ua/slider i bu/slider: etykieta i wartość, PageUp/Shift, `thumbAlignment="edge"`, minimalny odstęp chwytów. `W/slider/uiarc.png`.
   Wspólne: nazwa i wartość nad torem, hover całego toru pokazuje chwyt.
   Łatwo zgubić: kropki stoją dokładnie tam, gdzie stanie kreska.
   Właściciel: wariant E, biała pigułka z kreską („nie mam się do czego przyczepić”); nie chce kulki; dwuklik edytuje; liczby bez animacji.

### Rating

1. ua/rating: komórki 36, gwiazdka 24, słowo przenika 80 ms i ma rezerwę na najdłuższe; podgląd nad zapisaną (`P/rating.md`).
2. https://uibrik.com/components/rating-feedback: iskry i dalsze pytanie po ocenie.
3. mt/rating: ułamki i tylko do odczytu. Świetne są tylko 2.
   Wspólne: role radio, przeciąganie palcem.
   Łatwo zgubić: brak martwych szczelin między gwiazdkami.
   Właściciel: brak.

### Choice card

1. x/diegohaz/2130820943236730979 (`cards-c`): róg karty wycięty kołem wokół ptaszka (r = ptaszek/2 + gap). `X/2026-12-10-x-haz-*/sheets/card-final.png`.
2. ua/radio-cards: jeden pierścień jedzie i zmienia rozmiar, cena i opis, powód wyłączenia. `W/choice-card/uiarc.png`.
3. rx/checkbox-cards i rx/radio-cards: cała karta klikalna, siatka responsywna.
   Wspólne: cała karta to kontrolka; wybór = obrys + znacznik, nie sam kolor.
   Łatwo zgubić: ikona i tekst z równym odstępem od brzegu (x/diegohaz/2125355755851153836).
   Właściciel: „bardziej squishy” przy wyborze kart; wskazał Haza jako matematykę rogów.

### Chip group

1. ua/chip-group (`P/chip-group.md`): 32, pełny promień, pad 12, gap 8; „+N more”, wybrane nigdy nie schowane, „Clear”.
2. x/Jamie_Merrill/2082323480981221495: chipy koncentryczne w polu.
3. x/roostmail/2128236962209538107: pigułki z licznikami „All 5 / Work 3”.
   Wspólne: zawijanie, `aria-pressed`, liczniki.
   Łatwo zgubić: miejsce na ptaszek zarezerwowane, sąsiedzi nie skaczą.
   Właściciel: brak.

### Swatch

1. https://uibrik.com/components/color-picker (`P/color-picker.md`): 28, gap 8; wybrana: pierścień 34 wokół kropki 23, układ stoi.
2. ua/color-picker: 30 (kropka 26 → 20), `listbox` z jednym Tab, Alt+strzałki przestawiają, Delete usuwa.
3. mt/color-swatch: wewnętrzny cień, żeby jasny kolor nie ginął; kolory półprzezroczyste; jako przycisk z ptaszkiem.
   Wspólne: koło, nazwa koloru dla czytnika.
   Łatwo zgubić: biała próbka na bieli i czarna w ciemnym mają mieć krawędź.
   Właściciel: dużo kolorów; „powinno być bardziej squishy, że jak klikam, to coś się dzieje”.

### Color picker

1. https://uibrik.com/components/color-picker (baza): 280×398, płytki r18/12/6, pole 256×160, tory 12, pigułka formatu (`P/color-picker.md`).
2. ua/color-picker: spust kółko + nazwa + hex, kontrast „Aa 4.50:1”, pipeta.
3. x/pqoqubbw/2082123145763344492: jedno pole przyjmuje każdy zapis CSS, osobne krycie. Film w `P/media/color-picker/`.
   Wspólne: pole 2D, odcień, krycie, hex, próbki.
   Łatwo zgubić: klawiatura na polu 2D (Shift = 10) i opis „Saturation 76%, brightness 96%”.
   Właściciel: „Color picker by się też przydał”.

### Calendar

1. x/insporadesign/2091528207962947664: zakres jako kapsuła na tydzień (36 przy rzędzie 40), czarne końce, podgląd rośnie za kursorem (`P/calendar.md`, film w `P/media/calendar/`).
2. ua/calendar: koło wyboru jedzie sztywno (ok. 300 ms), cyfra bieleje po dojechaniu.
3. https://uibrik.com/components/range-calendar: dwa miesiące, presety, stopka, zajęte przekreślone.
   Wspólne: `grid` APG, PageUp/Down, dziś z kropką, komórka min. 40 na dotyku.
   Łatwo zgubić: zawsze 6 rzędów, żeby wysokość nie skakała.
   Właściciel: w bazie z gwiazdką; słów o elemencie brak.

### Dropzone

1. x/flohoeller/2108852654957011295 (★): rama → płytka → strefa; „Release to upload 4 files”, wachlarz kartek ok. 350 ms, kolejka, błąd per plik, stopka. Film w `P/media/dropzone/`.
2. https://uibrik.com/components/file-dropzone: pierścień postępu nad listą, pauza, ponów.
3. ua/file-dropzone: natywny przycisk, fokus po usunięciu na sąsiada, poniżej 300 px bez ikony (`P/dropzone.md`).
   Wspólne: przeciąganie = tło i ciągły obrys; postęp w wierszu.
   Łatwo zgubić: błąd walidacji bez „ponów”, błąd sieci z „ponów” i paskiem w miejscu zatrzymania.
   Właściciel: brak słów poza gwiazdką.

### Stepper

1. ua/stepper (`P/stepper.md`): znak 28 (pierścień 36), łącznik 2 px z odstępem 8; poniżej 30rem same znaki i jeden podpis.
2. ua/timeline: pion z dniami, czasem i rozwijanymi wierszami.
3. x/insporadesign/2094766257690005998: kroki przebiegu, aktywny wiersz na tle, spinner → ptaszek i czas w ms.
   Wspólne: zrobiony/bieżący/przyszły/błąd kształtem, `aria-current="step"`.
   Łatwo zgubić: przy skoku o kilka łączniki wypełniają się po kolei.
   Właściciel: brak (to kroki procesu; `+n` to u MangaShift inny „Stepper”).

### Kbd

1. ua/kbd: kapsel na „półce”, wciska się 50 ms, wraca 260 ms; ⌘/Ctrl wg platformy, ukryte nazwy klawiszy. `W/kbd/uiarc.png`.
2. x/roostmail/2128236962209538107: kapsel ok. 22×22 r5 po prawej w panelu akcji.
3. x/rezailmi/2020667598170452244: klawisze w ciemnym tooltipie i w menu skrótów. `W/toolbar/rezailmi.png`.
   Wspólne: h 20–22, tekst 12, osobny kapsel na klawisz.
   Łatwo zgubić: natywne zagnieżdżone `kbd`, czytane „Command Shift P”.
   Właściciel: „plusy takie dziwnie zrobione… w tych kółeczkach”.

### Badge

1. ua/badge: soft/outline, tony z ikoną, licznik, avatar, „×”. `W/badge/uiarc.png`.
2. x/flohoeller/2128535042196709726: tony: tło 10–15% barwy, obrys 40%, mocny tekst, jasny i ciemny.
3. x/alvish/2131375068093845790: cichy chip statusu (#ebf2ec / #006318) z menu; zmiana od człowieka bez fajerwerków.
   Wspólne: h20, tekst 12, pad 6–10, pełny promień.
   Łatwo zgubić: stan czyta się ze słowa i ikony, nie z koloru.
   Właściciel: „kolorki… radioaktywne” (odrzucone jaskrawe).

### Counter

1. ua/animated-counter (`P/counter.md`): kolumna na cyfrę, kierunek całej liczby, ukryta kopia tekstowa.
2. x/pmalay694/2133150924776644945: rolują tylko zmienione cyfry, 250–300 ms.
3. x/jakubkrehel/2068715109065613564: `tabular-nums`, 1006 → 1019 bez skoku, bez animacji.
   Wspólne: cyfry tabelaryczne, szerokość rezerwowana, `Intl`.
   Łatwo zgubić: zaznaczenie i kopiowanie daje liczbę, nie taśmy 0–9.
   Właściciel: „dla liczb ma być normalnie” (patrz sprzeczności).

### Status dot

1. ua/status-dot (`P/status-dot.md`): kształt na każdy stan (koło, obrączka, kwadrat, romb, minus, księżyc), 8 px, halo 2,8 s dla „na żywo”.
2. x/alvish/2131375068093845790: stan w chipie z menu zmiany.
3. x/flohoeller/2128535042196709726: czeka (wyblakły) → spinner → zielona kropka „Done”.
   Wspólne: zawsze słowo (widoczne lub dla czytnika).
   Łatwo zgubić: kropka w osi wersalików, stała kolumna w liście.
   Właściciel: brak.

## Część 2: listy, powierzchnie, treść, postęp

Materiał do oglądania, nie projekt. Skróty: `ua:` https://uiarc.dev/components/ · `bu:` https://base-ui.com/react/components/ · `sh:` https://ui.shadcn.com/docs/components/base/ · `rx:` https://www.radix-ui.com/themes/docs/components/ · `mt:` https://mantine.dev/core/ · `apg:` https://www.w3.org/WAI/ARIA/apg/patterns/ · `karty:` tmp/ref/x/cards- · `wz:` tmp/ref/patterns/.
Elementy są odrzucone od 23.12, więc starsze pochwały to wskazówka, nie przyjęcie.

### Listy i nawigacja

#### Menu

1. `ua:dropdown-menu`: pigułka jedzie za myszą, dla klawiatury skacze; typeahead, wyłączone pomijane.
2. https://x.com/bestdesignsonx/status/2129486002326831425 (`karty:d.md`): wiersz h, odstęp okna 0,17 h, promienie 0,21 h i 0,39 h (koncentryczne), ikony w kolumnie, skróty szare z prawej.
3. `bu:menu`: grupy, checkbox i radio, podmenu, wiele wyzwalaczy jednego menu.

- Wspólne: podmenu wyrównane wierszem do wyzwalacza, który zostaje podświetlony.
- Łatwo zgubić: hover nie jedzie przy strzałkach (https://emilkowal.ski/ui/you-dont-need-animations).
- Właściciel: „musi być bardzo rozbudowane, bardzo dużo rzeczy”; otwarcie bez przejścia.

#### Context menu

1. Karta „Safe context menu” (link wyżej): trójkąt bezpieczeństwa; nowe podmenu wchodzi samym kryciem w 50–65 ms. Klatki w `karty:d.md`.
2. `ua:context-menu`: rośnie od kursora także po dociśnięciu do krawędzi; cel fokusowalny, fokus wraca; ponowne otwarcie gasi stare w miejscu.
3. `bu:context-menu`: te same części co Menu.

- Wspólne: identyczny wiersz jak w Menu.
- Łatwo zgubić: trójkąt z limitem ok. 300 ms, żeby zatrzymany kursor przełączył pozycję (komentarz z filmem w karcie).
- Właściciel: „akceptuję, fajnie to działa” (droga po skosie).

#### Menubar

1. `apg:menubar`: ←/→ po pasku z zawijaniem, także z wnętrza podmenu; typeahead.
2. `bu:menubar`: gotowe zachowanie paska.
3. `sh:menubar`: najbogatszy skład: grupy z nagłówkiem, checkboxy, radio, podmenu, skróty.

- Wspólne: po otwarciu pierwszego menu sąsiednie otwierają się najechaniem.
- Łatwo zgubić: jedna pigułka przy otwartym menu.
- Właściciel: „nie może być nakład tych dwóch”.

#### Command

1. https://uibrik.com/components/command-menu (`wz:command.md`): panel r24 pad 8, biała płytka listy r18, wiersz 40 r12, filtry z licznikami, stopka klawiszy; wejście 120 ms samym kryciem.
2. https://uiarc.dev/components/blocks/command-palette: ikona, nazwa, szary opis, klawisze; szuka też po słowach kluczowych i grupie.
3. https://emilkowal.ski/ui/you-dont-need-animations: Raycast nie animuje otwarcia.

- Wspólne: fokus w polu, zawsze dokładnie jeden aktywny wiersz, strzałki zawijają.
- Łatwo zgubić: stała wysokość panelu, lista nie skacze przy filtrowaniu.
- Właściciel: brak słów.

#### Listbox

1. MangaShift `ScrollList` (`wz:listbox.md`, `tmp/ref/mangashift/components.md`): pigułka hover i aktywna, fade 14 px, pasek 8 px, bez jazdy przy pierwszym pokazaniu.
2. Roost https://x.com/roostmail/status/2128236962209538107 (`karty:e.md`): zaznaczone sąsiednie wiersze sklejają się w jeden blok, róg tylko na zewnątrz.
3. https://react-aria.adobe.com/ListBox: wybór, sekcje, przeciąganie z linią wstawienia.

- Wspólne: jeden Tab do listy, strzałki, Home/End, typeahead.
- Łatwo zgubić: przy przewijaniu pod stojącym kursorem pigułka hover nie goni.
- Właściciel: padding listy „za duży, nie tak jak w v2”.

#### Tree

1. `ua:tree-view`: wiersz 36, wcięcie 18, linie gałęzi, jadące zaznaczenie, szewron się obraca, długie nazwy z wielokropkiem.
2. https://x.com/disarto_max/status/2112944618559910363: te same wiersze w pełnym sidebarze i panelu drzewa, linie zagnieżdżenia, liczniki w pigułkach.
3. https://react-aria.adobe.com/Tree + `apg:treeview`: dociąganie dzieci, przeciąganie; → otwiera, potem schodzi; typeahead.

- Wspólne: szewron w stałej kolumnie, liść wyrównany z gałęzią.
- Łatwo zgubić: fokus z niknącej gałęzi idzie na widocznego przodka (`ua:tree-table`).
- Właściciel: „bardzo ładnie wygląda”; pigułka w tree „strasznie szybko chodzi”.

#### Nav

1. https://x.com/eliakuratli/status/2131676445084983698 (`karty:b.md`): jedno tło hover jedzie przez cały pasek, także nad separatorem; koncentryczne płytki; płytka włączonego osobno pod hoverem.
2. https://x.com/rezailmi/status/2020667598170452244: szyna narzędzi z uchwytem, dokowana do krawędzi, tooltip ze skrótem.
3. MangaShift `Nav` (`tmp/ref/mangashift/components.md`): rząd i kolumna z jednego elementu (bez kreski akcentu z boku).

- Wspólne: bieżący to wypełnienie, hover słabszy i pod nim.
- Łatwo zgubić: ikony nie ruszają się przy zmianie orientacji i zwijaniu.
- Właściciel: „się laguje”, „Podwójny jest ten garb”.

#### Navigation menu

1. `ua:mega-menu-morph` (`wz:navigation-menu.md`): jeden panel jedzie i zmienia rozmiar, treść wjeżdża 36 px od strony ruchu, dziobek i pigułka jadą.
2. `bu:navigation-menu`: 350 ms `cubic-bezier(.22,1,.36,1)`, delay 50.
3. https://uiarc.dev/components/blocks/site-header: na wąsko arkusz z akordeonem.

- Wspólne: linki to linki (disclosure, nie `menu`), Esc oddaje fokus.
- Łatwo zgubić: stopka-pas i karta wyróżniona koncentryczna z panelem (odsunięta 11 px).
- Właściciel: brak słów.

#### Sidebar

1. https://x.com/disarto_max/status/2109014020535767360: szyna, pełny, szyna + panel; badge, linie drzewa, pasek zużycia, karta konta.
2. https://ui.shadcn.com/view/new-york-v4/sidebar-07 (`wz:sidebar.md`): 256/48, Ctrl+B, arkusz na telefonie; animuje `width` (nie brać).
3. https://x.com/PixelJanitor/status/2082151940478398497: opór gumki za min/max, powrót 200–300 ms.

- Wspólne: nagłówek i stopka stoją, przewija się środek; wszystkie stany z tych samych wierszy.
- Łatwo zgubić: ikony w tej samej osi X w szynie i w pełnym.
- Właściciel: systemowy gruby pasek w kolumnie odrzucony.

#### Item

1. `sh:item` (`wz:item.md`): media, tytuł, opis, akcje; 66/42 px, pad 10×12, odstęp 10.
2. Material 3 (tokeny w `wz:item.md`): 56/72/88 dla 1/2/3 linii.
3. https://x.com/diegohaz/status/2125355755851153836 (`wz:haz.md` §3): ikona na pierwszej linii, równy odstęp z góry i z boku.

- Wspólne: stała szerokość slotu media, akcje się nie kurczą.
- Łatwo zgubić: akcja o stanach w jednym slocie o szerokości najdłuższego.
- Właściciel: brak słów.

#### Accordion

1. `ua:accordion`: wysokość na sprężynie bez odbicia, treść zjeżdża 6 px z rozmyciem, klik w locie przejmuje z bieżącego miejsca.
2. `bu:accordion` + `apg:accordion`: nagłówki jako headingi, jeden lub wiele.
3. Szewron: https://x.com/23grach/status/2080652219792122322.

- Wspólne: cały rząd klikalny, szewron z prawej.
- Łatwo zgubić: szerokość tekstu odpowiedzi ograniczona (`ua`: 62ch).
- Właściciel: o obrocie trójkącika z (3): „ta animacja jest lepsza”.

#### Sortable list

1. `ua:reorderable-list` (`wz:sortable-list.md`): wiersz 56, uchwyt 40, ↑/↓ przenosi i ogłasza „Position 2 of 3”.
2. https://react-aria.adobe.com/dnd: linia wstawienia, pełna klawiatura i czytnik, sam uchwyt jako cel.
3. https://dndkit.com: czujniki (mysz, dotyk, klawiatura), modyfikatory.

- Wspólne: DOM przestawiany po puszczeniu, sąsiedzi robią miejsce.
- Łatwo zgubić: droga bez przeciągania (menu „Move up/down”) i `touch-action: none` tylko na uchwycie.
- Właściciel: w MangaShift cały wiersz jest uchwytem, bez kropek i pustych placeholderów (zapis w `tmp/ref/mangashift/leaves.md`).

#### Table

1. `ua:sortable-data-table`: wiersze jadą na nowe miejsca po sortowaniu, licznik zaznaczonych się przewija, poniżej 620 px wiersz łamie się na dwie linie.
2. https://react-aria.adobe.com/Table: zmiana szerokości kolumn, przyklejony nagłówek, doczytywanie, przeciąganie.
3. `mt:table`: `stickyHeader`, pasy, hover, `tabularNums`.

- Wspólne: liczby tabelaryczne, `aria-sort`, stan mieszany w „zaznacz wszystko”.
- Łatwo zgubić: przewija się tabela, nie strona.
- Właściciel: brak słów.

### Powierzchnie i nakładki

#### Card

1. `sh:card`: header (tytuł, opis, akcja w rogu), treść, stopka; jedna zmienna odstępu `--card-spacing`.
2. https://x.com/diegohaz/status/2130820943236730979: róg wycięty kołem wokół ptaszka, wszystko z dwóch liczb (`karty:c.md`).
3. `ua:card`: przyciskiem jest tylko tytuł, więc akcje w środku działają osobno; hover przybliża obraz, karta stoi.

- Wspólne: tytuł–opis ok. 4, wnętrze koncentryczne.
- Łatwo zgubić: góra optycznie równa bokom (przycięta interlinia).
- Właściciel: „ok” (21.12); (2) wskazał jako matematykę rogów.

#### Alert

1. `ua:alert`: danger `role=alert`, reszta `status`; zmiana tonu przemienia ikonę; przycisk „Dismiss: tytuł”.
2. `rx:callout`: ikona + tekst, soft, surface, outline.
3. https://x.com/diegohaz/status/2125355755851153836: równy odstęp ikona–brzeg–tekst przy każdym rozmiarze.

- Wspólne: ikona na pierwszej linii, ton nigdy samym kolorem.
- Łatwo zgubić: zmiana treści w miejscu bez przesunięcia ikony.
- Właściciel: czerwień „wypala oczy”.

#### Alert dialog

1. `apg:alertdialog` + `bu:alert-dialog`: nie zamyka się klikiem w tło.
2. `rx:alert-dialog`: Cancel cichy, akcja wyraźnie inna; czasownik w przycisku („Revoke access”).
3. `ua:confirm-popover`: potwierdzenie przy przycisku, przepisanie frazy, postęp i błąd w tym samym okienku.

- Wspólne: opis mówi skutek; fokus wraca na wyzwalacz.
- Łatwo zgubić: trwająca akcja trzyma okno i fokus (`aria-busy`).
- Właściciel: „!!!” przy przepływie usuwania konta https://x.com/kshvbgde/status/2117502283894362219 (nieobejrzany).

#### Banner

1. `ua:announcement-bar` (`wz:banner.md`): 57 px, tekst 13, przycisk 32, „×” w prawym rogu; pauza rotacji.
2. https://uibrik.com (pasek na własnej stronie): jedna linia, kod, przycisk, „×”.
3. Znalazłem tylko 2.

- Wspólne: jedna linia, jedna akcja, zamknięcie.
- Łatwo zgubić: na wąsko akcja spada pod tekst, „×” zostaje w rogu.
- Właściciel: brak słów.

#### Dialog

1. `bu:dialog`: zagnieżdżone (rodzic dostaje `--nested-dialogs`), `initialFocus`/`finalFocus`, przewijanie w środku lub na zewnątrz.
2. `ua:dialog`: wjazd 8 px i skala 0,96, wyjście krótsze; zmiana tytułu z rozmyciem.
3. https://x.com/nexvyn/status/2127648003834187987: blokada przewijania bez skoku strony; tło i okno ok. 100 ms samym kryciem.

- Wspólne: tytuł i opis nazywają okno, Esc, fokus w pułapce.
- Łatwo zgubić: od ok. 16 px odstępu kontrolki mają własny róg (https://x.com/diegohaz/status/2117004745047228730).
- Właściciel: „New project, ok”, „Share” pochwalone; „za małe paddingi”.

#### Popover

1. `bu:popover`: wiele wyzwalaczy jednego okna, strzałka, strona z miejscem.
2. `ua:popover`: 5 px i 0,97 w stronę wyzwalacza, wyjście 140 ms; ponowne otwarcie w locie odwraca.
3. https://x.com/koppkev/status/2115799686166495598: przycisk rozrasta się w menu, kierunek z położenia (rozmycie drogie).

- Wspólne: fokus do środka i z powrotem, origin przy kotwicy.
- Łatwo zgubić: kotwicy nie transformować.
- Właściciel: „Share” pochwalony; popover bez przejścia.

#### Sheet

1. `ua:bottom-sheet` (`wz:sheet.md`): dwa detenty, uchwyt 36×5 obsługiwany klawiaturą, przewijanie dopiero po pełnym otwarciu.
2. `ua:drawer`: bok 352, róg 22 tylko od strony strony; wejście 90% w 200 ms, wyjście 170 ms.
3. `bu:drawer` (+ https://github.com/emilkowalski/vaul): gesty, 450 ms `cubic-bezier(.32,.72,0,1)`, próg 0,25 wysokości.

- Wspólne: przeciąganie nigdy jedyną drogą zamknięcia; stopka stoi.
- Łatwo zgubić: krycie tła liczone z położenia palca.
- Właściciel: panel boczny ma mieć krótkie wejście.

#### Toast

1. `ua:toast-stack`: starsze wystają 14 px i maleją co 0,05, rozwijają się na hover; rzut w prawo z prędkością, w lewo gumka.
2. https://sonner.emilkowal.ski: stos, promise, gest zależny od rogu.
3. `bu:toast`: `--toast-index`, `data-expanded`, limit, globalny manager.

- Wspólne: czas stoi przy hover i fokusie; fokus z zamkniętego idzie do następnego.
- Łatwo zgubić: aktualizacja przemienia ikonę i treść w tym samym toaście.
- Właściciel: „fajne są te toasty, podobają mi się” (21.12).

#### Tooltip

Cel właściciela: https://x.com/23grach/status/2118005504228069731 („tak powinien slajd wyglądać”). Film i arkusze: `tmp/spec/wzory/tooltip/` (`sheet-target.png` Tab i Esc, `sheet-state.png` zmiany stanu, `sheet-slide.png` przelot co 1/30 s).

1. Grachev: ciemna kapsuła bez strzałki, o wiele niższa niż przycisk, tuż pod nim. Przelot „Close”→„Mute”: cała kapsuła jedzie i zmienia szerokość, stary napis gaśnie przez ok. 100 ms, przez 1–2 klatki jest pusta lub blada, nowy pojawia się w locie z miękką prawą krawędzią, na miejscu po ok. 200–250 ms. Jeden napis naraz.
2. Ten sam autor, https://x.com/23grach/status/2117361661442920551: napis idzie za stanem („Mute”→„Unmute”, „Copy link”→„Copied!”, „Delete”→czerwone „Hold to delete”), kapsuła dopasowuje szerokość pod tym samym przyciskiem; ikona zmienia się równocześnie.
3. https://x.com/eliakuratli/status/2131676445084983698 (`karty:b.md`): odwrócony (jasny na ciemnym), opóźnienie 230–250 ms, wejście 120 ms (krycie, 0,95→1, kilka px), po kliknięciu znika od razu.

- Pomocniczo: https://x.com/Jamie_Merrill/status/2133857409185484899 (skrót w osobnej kostce; pierwszy po ok. 375 ms, następny 50 ms; obie krawędzie razem; dwa napisy naraz to błąd); `ua:tooltip` (250 ms, 3 px, w oknie 300 ms od razu); `bu:tooltip`; https://x.com/builtbysasha/status/2128905924794622075 (dzióbek rusza pierwszy, dymek goni).
- Wspólne: odwrócony kolor, jedno zdanie, grupa z oknem ciepła, klawiatura pokazuje to samo, Esc chowa bez ruszania fokusu.
- Łatwo zgubić: przy Tab dymek też jedzie jak przy myszy; napis nigdy nie jest cięty twardą krawędzią ani ściskany.
- Właściciel: „Nigdy mnie nie przekonał ten tooltip”; ma „działać tak, jak działa teraz ten sliding prawo-lewo”, w kolorze odwróconym; tekst wjeżdżający i wałek „do wywalenia, brzydkie”. Kapsułę z (1) odtworzono 22.12 i nie ma jego oceny tej wersji; dymek ściskający litery i ten ze strzałką nie przekonały.

#### Preview card

1. `ua:hover-card` (`wz:preview-card.md`): 296 px, r20, awatar 48, liczby; 250 ms opóźnienia, skala 0,96; druga w 300 ms po 80 ms samym kryciem.
2. `bu:preview-card`: delay 600, closeDelay 300, jedna karta dla wielu wyzwalaczy.
3. Znalazłem tylko 2.

- Wspólne: nic, czego nie ma pod linkiem; kursor może wejść na kartę.
- Łatwo zgubić: na dotyku tap prowadzi do strony, nie otwiera karty.
- Właściciel: brak słów.

#### Empty state

1. `sh:empty`: media (ikona lub awatar), tytuł, opis, akcje; wariant z obrysem.
2. `ua:empty-state`: opis do 18rem, akcje się zawijają, zmiana tekstu w miejscu.
3. Roost (link w Listbox): „All done” z liczbą („Nothing left in 5 inboxes”) i ilustracją.

- Wspólne: wyśrodkowane, jedna główna akcja.
- Łatwo zgubić: tekst mówi, dlaczego pusto (filtr, brak danych, wszystko zrobione).
- Właściciel: brak słów.

### Układ

#### Bento

1. https://x.com/davidm_ml/status/2131830099188371942 (`wz:bento.md`): nazwane obszary dla 4/3/2/1 kolumn, karta zmienia proporcje; FLIP 200–250 ms (ściska tekst, nie brać).
2. https://magicui.design/docs/components/bento-grid: żywe tło w karcie (marquee, lista), akcja na karcie.
3. https://ui.aceternity.com/components/bento-grid (treści nie oceniłem).

- Wspólne: różne rozpiętości, jeden odstęp i róg.
- Łatwo zgubić: kolejność DOM równa kolejności czytania w każdym układzie.
- Właściciel: (1) wskazany dwa razy jako wzór responsywności.

#### Leaves (dokowanie paneli)

1. https://x.com/ArthurMonnet/status/2127842584005362088 (`karty:f.md`): czat robi miejsce przed puszczeniem, blady duch kolumny, chwycony panel 0,96 z cieniem; jest też przycisk dokowania.
2. https://code.visualstudio.com/docs/configure/custom-layout: grupy edytorów, przenoszenie widoków i paneli, układ pamiętany, reset.
3. https://dockview.dev: zakładki, grupy, panele pływające i osobne okna; MangaShift `tmp/ref/mangashift/leaves.md` (strefy upuszczania, lista błędów).

- Wspólne: zakładka przenoszalna, podgląd miejsca przed puszczeniem.
- Łatwo zgubić: podgląd pokazuje dokładnie wynik (w MangaShift 30% kontra 50%).
- Właściciel: „że można przenosić”; „mógłbym zmieniać układ całej aplikacji”.

#### Splitter

1. `ua:resizable-panels`: 1:1, gumka za limitem, rzut zwija panel, dwuklik resetuje, ściśnięta treść blednie i pojawia się zakładka przywrócenia.
2. `apg:windowsplitter`: `separator` z wartością, strzałki, Enter zwija, Home/End.
3. https://x.com/rezailmi/status/2117627221812875415 i .../2116835254560522404: uchwyt niewidoczny do hovera, krótka kreska.

- Wspólne: szerokie pole trafienia, cienka linia.
- Łatwo zgubić: magnesy na połowie i ćwiartkach.
- Właściciel: „Bardzo mi się to podoba”; potem „taki bouncing. Czasem się blokuje”.

#### Scroll area

1. `ua:scroll-area`: fade tylko przy przepełnieniu, kciuk grubieje pod kursorem, klik w tor przewija o 90%, pisze prosto do DOM.
2. `bu:scroll-area`: zmienne `--scroll-area-overflow-*` do maski.
3. MangaShift: pasek jest od razu, znika powoli.

- Wspólne: przewijanie natywne.
- Łatwo zgubić: fade rośnie z odległością od krawędzi i znika na końcu.
- Właściciel: „Bardzo fajnie zrobiony” (3).

#### Separator

1. `bu:separator`: poziomy i pionowy między linkami.
2. `rx:separator`: cztery długości, domyślnie dekoracyjny.
3. `mt:divider`: z napisem w środku.

- Wspólne: 1 px, cichy kolor.
- Łatwo zgubić: pionowy niższy od rzędu (w pasku Elii ok. połowa przycisku) z większym światłem po bokach.
- Właściciel: separatory „fajnie”.

### Treść

#### Description list

1. `rx:data-list`: poziomo i pionowo (responsywnie), `minWidth` etykiety, Badge, Code i kopiowanie w wartości.
2. https://ant.design/components/descriptions: kolumny zależne od szerokości, `span`, wariant z obrysem.
3. MangaShift (`wz:description-list.md`): natywne `dl`, szara etykieta, linia bazowa.

- Wspólne: etykiety w jednej kolumnie.
- Łatwo zgubić: długie ścieżki łamią się lub skracają w środku, z kopiowaniem.
- Właściciel: brak słów.

#### Stat

1. `ua:metric-card` (`wz:stat.md`): 300×147, etykieta 13, liczba 24, chip zmiany w rogu, kontekst 12.
2. https://ant.design/components/statistic: prefiks, sufiks, precyzja, ładowanie.
3. MangaShift `StatusCard` (`wz:stat.md`): klikalna jako jeden cel.

- Wspólne: etykieta nad liczbą, cyfry tabelaryczne.
- Łatwo zgubić: zmiana ma znak i strzałkę, nie sam kolor; liczby nie ucina się wielokropkiem.
- Właściciel: liczby zmieniają się od razu, słowa z rozmyciem.

#### Text

1. `rx:text`: `trim` (przycina interlinię, żeby góra równała się bokom), `truncate`, `wrap` balance/pretty.
2. `sh:typography`: gotowy zestaw ról tekstu.
3. https://x.com/jakubkrehel/status/2068715109065613564: balance/pretty, cyfry tabelaryczne, przed i po.

- Wspólne: mała skala ról.
- Łatwo zgubić: przycięcie interlinii.
- Właściciel: wzór stylu tekstu https://aiforui.dev/lab.

#### Heading

1. `rx:heading`: te same `trim`, `truncate`, `wrap`; poziom niezależny od rozmiaru.
2. `mt:title`: h1–h6 z jednej skali.
3. `sh:typography`: hierarchia nagłówków w tekście.

- Wspólne: semantyka oddzielona od wyglądu, ujemny tracking przy dużych.
- Łatwo zgubić: `text-wrap: balance`.
- Właściciel: hero „raz na stronę” (zapis w `tmp/spec/decisions.md`).

#### Code

1. `ua:code-block`: nazwa pliku, kopiuj, zwijanie ze sprężystą wysokością; długie linie przewijają się w bloku, `pre` fokusowalne.
2. https://shiki.style: kolory jak w VS Code liczone przed wysłaniem, zero JS; transformery (podświetlone linie, diff).
3. `rx:code`: kod w linii: solid, soft, outline, ghost.

- Wspólne: font mono, kopiuj w rogu.
- Łatwo zgubić: po skopiowaniu ptaszek w tym samym miejscu, bez zmiany szerokości.
- Właściciel: „powinien mieć składnię kolorowaną”.

#### Expandable text

1. `ua:expandable-text` (`wz:expandable-text.md`): przycisk tylko przy przepełnieniu, zanik ostatniej linii, przycisk wysunięty o 8, żeby tekst stał w osi.
2. `mt:spoiler`: `maxHeight`, kontrolka znika, gdy treść się mieści, wersja sterowana.
3. Znalazłem tylko 2.

- Wspólne: „Show more/less” pod tekstem.
- Łatwo zgubić: fokus na ukrytym linku rozwija; czytnik dostaje całość.
- Właściciel: brak słów.

#### Avatar

1. `bu:avatar`: fallback z `delay` (bez mignięcia inicjałów), działa z obrazem Next.
2. `ua:avatar`: obraz wyostrza się po doczytaniu (z cache od razu), kropka statusu, nazwa „Maya, online”.
3. `ua:avatar-group`: „+N” z przewijaną liczbą, awatary nie drgają na hover, tylko pierścień i imię.

- Wspólne: koło, inicjały jako zapas, stały rozmiar.
- Łatwo zgubić: pierścień w kolorze tła rozdziela nachodzące.
- Właściciel: brak słów.

#### Picture

1. https://nextjs.org/docs/app/api-reference/components/image: `sizes`, `fill`, `placeholder`, miejsce zarezerwowane z góry.
2. `mt:image`: `fallbackSrc`, `fit` cover/contain.
3. `ua:lightbox-gallery`: zdjęcie leci z siatki do podglądu, zoom, licznik, miniatury.

- Wspólne: proporcja znana przed załadowaniem.
- Łatwo zgubić: szkielet ma dokładny wymiar obrazu (https://x.com/emilkowalski/status/2128144147479708045).
- Właściciel: brak słów.

#### Image compare

1. `ua:image-compare` (`wz:image-compare.md`): linia 2 px, uchwyt 40, `role=slider`, Shift+→ o 10, dwuklik centruje, podpisy gasną pod linią.
2. https://github.com/nerdyman/react-compare-slider: dowolna treść po obu stronach, pion i poziom, klawiatura, `boundsPadding`.
3. https://img-comparison-slider.sneas.io: lekki web component ze strzałkami.

- Wspólne: przeciąganie, podpisy w rogach.
- Łatwo zgubić: `touch-action: pan-y`, żeby strona dalej się przewijała.
- Właściciel: brak słów.

#### Carousel

1. `ua:carousel` (`wz:carousel.md`): sąsiedzi 0,9 i krycie 0,5, kropka-pigułka 22×6 odmierza czas, 90% ruchu w 230 ms.
2. `apg:carousel`: role, pauza jako pierwsza, `aria-live` tylko po zatrzymaniu.
3. https://www.embla-carousel.com: próg przeciągania 10 px, przypięcie, bez pętli domyślnie.

- Wspólne: strzałki i kropki, palec 1:1.
- Łatwo zgubić: nieaktywne slajdy `inert`.
- Właściciel: brak słów.

### Ładowanie i postęp

#### Skeleton

1. https://x.com/emilkowalski/status/2128144147479708045: wymiar dokładnie jak treść, także licznik w zakładce; podmiana w jednej klatce (`karty:f.md`).
2. `ua:skeleton`: fala, każdy klocek chwilę po górnym; treść wchodzi 4 px.
3. `rx:skeleton`: owija prawdziwe dziecko i bierze jego wymiar, wyłącza interakcję.

- Wspólne: `aria-busy`, kształty ukryte dla czytnika.
- Łatwo zgubić: zero przesunięcia układu po załadowaniu.
- Właściciel: „nie ma animacji” (21.12), potem światło przez wszystkie kreski pochwalone (22.12).

#### Progress

1. `ua:progress`: jedna sprężyna dla paska i liczby; wypełnienie wsuwa się, więc koniec zostaje okrągły; przy 100% ptaszek.
2. `bu:progress`: `value=null` to nieokreślony; `data-complete`, `data-indeterminate`.
3. https://x.com/insporadesign/status/2094766257690005998: pasek + lista kroków ze spinnerem, ptaszkiem i czasem.

- Wspólne: etykieta i liczba nad torem.
- Łatwo zgubić: `translate`, nie `scaleX` ani `width`.
- Właściciel: wybrał Progress D (Segments) 23.12.

#### Progress ring

1. `mt:ring-progress`: sekcje, grubość, okrągłe końce, etykieta w środku.
2. https://x.com/pmalay694/status/2133150924776644945: mały pierścień w polu, dojazd ok. 450 ms (`karty:a.md`; przejście przez pełne koło myli).
3. `ua:activity-rings`: zmiana rusza z tego, co na ekranie; powyżej 100% drugie okrążenie; legenda przełącza.

- Wspólne: tor pełny blady, start od góry.
- Łatwo zgubić: czytnik dostaje liczbę, nie rysunek.
- Właściciel: „ok” (21.12).

#### Meter

1. `ua:usage-meter` (`wz:meter.md`): segmenty z przerwą 2 px, legenda, „2.6 GB free”, kreskowana nadwyżka ponad limit.
2. `ua:gauge`: łuk 270°, próg nazwany słowem.
3. `bu:meter`: `format`, `locale`, `getAriaValueText`.

- Wspólne: wartość słowami i liczbą.
- Łatwo zgubić: próg zmienia słowo, nie tylko kolor.
- Właściciel: brak słów.

#### Spinner

1. `rx:spinner`: `loading` owija dziecko, zachowuje wymiar i blokuje je.
2. `mt:loader`: oval, bars, dots, w CSS.
3. https://x.com/HeyAnantJ/status/2129296602762551708: spinner w przycisku o stałej szerokości, obrót ok. 0,75 s, „Saving”→„Saved” (`karty:e.md`); w linii: `sh:spinner`.

- Wspólne: łuk, stała prędkość, rozmiar ikony.
- Łatwo zgubić: nic obok nie skacze po pojawieniu się.
- Właściciel: „ok” (21.12).

## Część 3: elementy, których dotąd nie było

Układ i skróty jak w `docs/research/patterns.md`: `ua/x` = `https://uiarc.dev/components/x` · `ub/x` = `https://uibrik.com/components/x` · `bu/x` = `https://base-ui.com/react/components/x` · `ra/x` = `https://react-aria.adobe.com/x` · `mt/x` = `https://mantine.dev/core/x` · `pr/x` = `https://primer.style/product/x` · `apg/x` = `https://www.w3.org/WAI/ARIA/apg/patterns/x/`. „Pomiar” = Chromium 1200×900, 23.12.

#### File button

1. ra/FileTrigger: baton bez własnego wyglądu, wyzwalaczem jest dowolny przycisk albo link; `onSelect`, `allowsMultiple`, `acceptedFileTypes`, `acceptDirectory`, `defaultCamera`.
2. mt/file-button: funkcja oddaje `props` batonowi, ukryty `input`, `resetRef` do wyczyszczenia wyboru.
   Wspólne: wygląd to zwykły Button; wybór pliku robi natywny `input type=file`. Wzorów wyglądu brak (dwa wzory to samo API).
   Łatwo zgubić: po usunięciu pliku trzeba wyczyścić `value`, inaczej `input` trzyma stary wybór (mt).
   Klawiatura i czytnik: rola `button`, Enter i Spacja jak w przycisku; wyzwalacz musi mieć rolę interaktywną (ra/FileTrigger).

#### Tab bar

1. https://developer.apple.com/design/human-interface-guidelines/tab-bars: mało pozycji, etykieta jednym słowem, nie wyłączać ani nie chować pozycji, znaczek tylko dla rzeczy krytycznych; zwijanie przy przewijaniu tylko jako osobny wariant z akcesorium.
2. https://m3.material.io/components/navigation-bar/guidelines: 3–5 celów, ikona pełna = aktywna, konturowa = reszta, etykieta zawsze; ponowne dotknięcie przewija na górę. Wymiary (material-components-android, BottomNavigation.md): wys. 64, wskaźnik 56×32, ikona 24.
3. ub/morph-tab-bar (Pro): pigułka rozciąga się (tylna krawędź 0,5 s), da się ją przeciągać, ikona kontur → pełna; kafel 64 szer.; ze zrzutu bar ok. 325×52, pigułka ok. 64×44.
   Wspólne: równe kolumny, jedna aktywna, stan niesiony kształtem ikony i wskaźnikiem, nie samym kolorem.
   Łatwo zgubić: każda zakładka pamięta przewinięcie i stan (M3); pasek nie zasłania końca treści ani fokusu (safe area, `scroll-padding`: WCAG 2.4.11).
   Klawiatura i czytnik: to nawigacja, więc `nav` z linkami i `aria-current="page"`, Tab i Enter (wniosek z HIG i M3); `tablist` ze strzałkami tylko dla paneli jednej strony (apg/tabs).

#### Mention field

1. ua/mention-input: wzmianka to jeden żeton (Backspace usuwa całość), lista przy karetce, do 6 pozycji, licznik wyników w live region; pomiar: lista 258 szer., wiersz 50 (awatar + 2 linie), pierwszy od razu aktywny; po wyborze „Notifies 1 person”.
2. https://ariakit.com/examples/combobox-textarea: lista zakotwiczona w znaku `@` (nie w polu), przeliczana przy pisaniu i przewijaniu, mieści się w oknie; kliknięcie i strzałki w bok ją zamykają.
3. https://ant.design/components/mentions: kilka znaków wyzwalających, `loading`, pusty stan, `validateSearch`, błąd i ostrzeżenie.
   Wspólne: `@` otwiera, pisanie filtruje, wybór wstawia tekst w miejscu i stawia karetkę za nim; fokus zostaje w polu.
   Łatwo zgubić: `@` w adresie e-mail nie powinno otwierać listy (domysł, niesprawdzone u wzorów); w wartości trzymać id, nie samo imię (ua: `<@id>`).
   Klawiatura i czytnik: `textarea` z `role="combobox"`, `aria-activedescendant` (pomiar ua); strzałki, Enter lub Tab wybiera, Escape zamyka (ua/mention-input).

#### Fieldset

1. bu/fieldset: natywny `fieldset`, `Legend` jako `div` powiązany z grupą, `disabled` idzie też na legendę; w środku `Field`.
2. https://design-system.service.gov.uk/components/fieldset/: kiedy grupować (adres, data), legenda pierwsza, jako pytanie albo nazwa; przy jednym pytaniu na stronę legenda jest nagłówkiem.
3. https://ui.shadcn.com/docs/components/field: `FieldSet`, `FieldLegend`, `FieldGroup`, opis pod legendą.
   Wspólne: bez ramki przeglądarki; legenda, opis, pola w kolumnie; odstęp grup wyraźnie większy niż pól.
   Łatwo zgubić: `fieldset` ma domyślnie `min-inline-size: min-content` i rozpycha układ (MDN fieldset); krótka legenda, bo czytnik może ją czytać przy każdym polu (w3.org/WAI/tutorials/forms/grouping).
   Klawiatura i czytnik: rola `group` z nazwą z legendy, bez własnych klawiszy; `disabled` wyłącza wszystkie kontrolki poza tymi w legendzie (MDN).

#### Form

1. https://design-system.service.gov.uk/components/error-summary/: „There is a problem” nad formularzem, fokus na podsumowanie, każdy błąd linkuje do pola i ma to samo brzmienie co pod polem; także przy jednym błędzie.
2. ra/Form: po wysłaniu fokus na pierwsze błędne pole (można przejąć na alert u góry), `validationErrors` z serwera po nazwach pól.
3. pr/ui-patterns/forms: jedna kolumna, przycisk wysyłania nie jest wyłączany, po błędzie zapisu pola zostają wypełnione; bu/form: `errors` po `name`, walidacja po wysłaniu, potem przy zmianie.
   Wspólne: błąd przy polu z `aria-invalid`, błędy serwera trafiają w te same miejsca.
   Łatwo zgubić: jedna zasada fokusu (pierwsze pole albo podsumowanie, przy długim formularzu podsumowanie); Primer odradza live region dla walidacji.
   Klawiatura i czytnik: natywny `form`, Enter wysyła; po błędzie fokus przenosi się jak wyżej (ra/Form, GOV.UK).

#### Level field

1. https://x.com/Volorf/status/2126272845973967125 (`tmp/ref/x/2026-11-27-*/sheets/overview.png`): „−”, odcinki, „+”; pełna kapsuła dzieli się na 2, 3 koła, 4, 5 węższych: przy małej liczbie czytasz wypełnienie, przy dużej liczysz sztuki.
2. ub/volume-dot (Pro): poziom jako wypełnienie kształtu, zwinięty do kropki z liczbą; krok 5%, grubość 48, długość 252. Krewny, nie odcinki.
   Wspólne: przyciski okrągłe w wysokości toru, wypełnienie cięte prostą krawędzią. Dobry wzór tego układu jest jeden.
   Łatwo zgubić: liczba odcinków rośnie bez zmiany szerokości całości; na granicy przycisk wygasa, ale nie znika.
   Klawiatura i czytnik: `spinbutton` z `aria-valuenow/min/max/valuetext`, strzałki, Home/End, PageUp/Down (apg/spinbutton); „−” i „+” z nazwami.

#### Wheel

1. https://react-wheel-picker.chanhdai.com/: bęben z bezwładnością i pętlą, pas wyboru pod środkiem, kolumny godzina/minuta/AM; wiersz 30, wysokość 192, tekst 14, w pasie 16 (pomiar); przeciąganie, kółko, pisanie liter.
2. https://developer.apple.com/design/human-interface-guidelines/pickers: wartości w przewidywalnej kolejności, listy średnie i długie (krótkie lepiej w menu), minuty co 5 albo 15, obsługa klawiatury.
   Wspólne: wiersze maleją i bledną ku krawędziom, jeden pas wyboru, zatrzask na wierszu.
   Łatwo zgubić: w pomiarze (1) fokusowalny bęben nie ma roli ARIA; ogłaszać wartość dopiero po zatrzymaniu; przewijanie koła nie może przewijać strony.
   Klawiatura i czytnik: kolumna jako `listbox` z nazwą, strzałki, Home/End, pisanie liter (apg/listbox).

#### Collapsible

1. bu/collapsible: `--collapsible-panel-height` do animacji, `hiddenUntilFound` (Ctrl+F otwiera panel), `keepMounted`, `data-panel-open` na batonie.
2. ra/Disclosure: wysokość 250 ms, szewron 90°, wciśnięcie 0,97, `prefers-reduced-motion` bez przejścia; obok nagłówka mogą stać inne przyciski, nie w nim.
   Wspólne: cały wiersz nagłówka klikalny, ikona pokazuje stan, treść nie wystaje w czasie ruchu.
   Łatwo zgubić: Ctrl+F w zamkniętej treści; w Tesserze rozmiar zmienia się w jednej klatce (AGENTS.md), więc animacji wysokości od wzorów nie przenosić.
   Klawiatura i czytnik: `button` z `aria-expanded` i `aria-controls`, Enter i Spacja (apg/disclosure).

#### Timeline

1. ua/timeline: od najnowszych, dni jako przyklejone nagłówki, czas po prawej, wiersz rozwija się w miejscu; pomiar: wiersz 63, awatar ok. 32, linia z przerwami wokół znaku; poniżej 420 px ciaśniej.
2. pr/components/timeline: `ol`, znak (badge) z ikoną i tonem, wariant `condensed`, przerwa `Break`, akcje; czas względny wyszarzony, link czasu podkreślony.
3. mt/timeline: `active` koloruje linię do bieżącej pozycji, `bulletSize`, `lineWidth`, linia przerywana, układ naprzemienny.
   Wspólne: oś przez środki znaków, znak wyrównany do pierwszej linii tytułu, ostatnia pozycja bez linii.
   Łatwo zgubić: nowy wpis ogłoszony bez przeskoku przewinięcia; stan czytelny bez koloru i linii (pr).
   Klawiatura i czytnik: lista uporządkowana (pr); przy rozwijanych wierszach przyciski z `aria-expanded`, strzałki, Home/End (ua/timeline).

#### Frame

1. mt/app-shell: `header`, `navbar`, `main`, `aside`, `footer`; osobny stan zwinięcia telefon/komputer, poniżej progu kolumna na 100% szer.; uchwyt zmiany szerokości `separator` (strzałki 10, Shift 50, Home/End).
2. pr/components/page-layout: Pane (przy treści) kontra Sidebar (pełna wysokość), min. 256, `fullscreen` poniżej 768, szerokość zapamiętana (przy SSR skacze).
3. https://ui.shadcn.com/docs/components/sidebar: 16rem, na telefonie panel (Sheet) 18rem, Ctrl/⌘+B.
   Wspólne: na telefonie kolumna znika z układu i wraca jako panel.
   Łatwo zgubić: safe area (mt jej nie opisuje); nie zagnieżdżać drugiego `main`.
   Klawiatura i czytnik: punkty orientacyjne `banner`, `navigation`, `main`, `complementary`, `contentinfo` z nazwami (pr, mt).

#### Affix

1. mt/affix: `position` (np. 20 od rogu), portal; przycisk „do góry” wjeżdża po przewinięciu.
2. https://ant.design/components/float-button: koło albo kwadrat, dymek, znaczek, grupa rozwijana klikiem, BackTop z progiem i pierścieniem postępu.
3. M3 FAB (material-components-android, FloatingActionButton.md): 56, duży 96, przykładowy margines 16, obowiązkowy opis.
   Wspólne: stały odstęp od brzegu, cień lub obrys, jedna akcja główna, pojawia się tylko gdy ma sens.
   Łatwo zgubić: nie może w całości zakryć elementu z fokusem (WCAG 2.4.11, `scroll-padding`); toast i safe area w tym samym rogu.
   Klawiatura i czytnik: sam Affix bez roli; w środku zwykły przycisk z nazwą, w kolejności Tab zgodnej z DOM (portal ją przestawia).

#### Group

1. pr/components/stack: `direction`, nazwane odstępy (`none`, `tight`, `condensed`, `cozy`, `normal`, `spacious`), `wrap` także `balance`, wartości responsywne.
2. mt/group: rząd z `gap` xs–xl, `grow` z `preventGrowOverflow` (domyślnie równe udziały).
3. https://www.radix-ui.com/themes/docs/overview/layout: układ osobno od treści (`Box`, `Flex`, `Grid`).
   Wspólne: tylko `gap`, bez marginesów na dzieciach; kierunek i zawijanie jako propsy; nazwy zamiast liczb.
   Łatwo zgubić: długa treść (URL) wymaga `min-inline-size: 0` u dzieci; kolejność wizualna równa kolejności w DOM.
   Klawiatura i czytnik: bez roli i klawiszy; znaczenie daje element z `as` (pr/components/stack), a nazwaną grupę robi Fieldset.

#### Prose

1. https://github.com/tailwindlabs/tailwindcss-typography: tekst 16/1,75, akapit 1,25em, h2 2em nad i 1em pod, h3 1,6em i 0,6em; pięć rozmiarów z własną szerokością miary, `not-prose` jako wyjście.
2. mt/typography: jeden pojemnik dla obcego HTML: nagłówki, listy, cytat, tabela, `code`, `pre`, `kbd`, obrazy, `hr`.
   Wspólne: ograniczona szerokość wiersza, więcej miejsca nad nagłówkiem niż pod, styl po natywnych znacznikach.
   Łatwo zgubić: pierwszy i ostatni element bez marginesu; szeroka tabela i `pre` przewijają się same; komponent osadzony w tekście nie dziedziczy stylów.
   Klawiatura i czytnik: bez roli; zostają natywne nagłówki, listy i tabele (mt/typography), Tab tylko po linkach i przewijanych blokach.

#### Tag

1. pr/components/token: wys. 16/20/24/32, pad boczny 4/6/8/12 (TokenBase.module.css), „×” przez `onRemove`, Backspace i Delete na żetonie, jeden rozmiar w grupie.
2. ra/TagGroup: lista z klawiaturą, zaznaczaniem i usuwaniem, „×” tylko przy `allowsRemoving`, `renderEmptyState`.
3. https://ant.design/components/tag: wys. 22, tekst 12, promień 4 (pomiar pierwszego na stronie).
   Wspólne: jedna linia, ikona z przodu opcjonalna, „×” z tyłu w tym samym kształcie.
   Łatwo zgubić: po usunięciu fokus idzie na sąsiada (nie na `body`); „×” ma większy obszar trafienia niż rysunek i nazwę z treścią etykiety.
   Klawiatura i czytnik: Backspace/Delete usuwa (pr/components/token); grupa z nazwą i strzałkami między etykietami (ra/TagGroup).

#### Icon

1. https://lucide.dev/guide/design/icon-design-guide: płótno 24, kreska 2, margines min. 1, róg 2 (1 dla małych), przerwy min. 2; `nonScalingStroke` trzyma grubość.
2. https://developer.apple.com/design/human-interface-guidelines/icons: jeden rozmiar, szczegół i waga w całym zestawie, waga jak tekst obok, korekta optyczna paddingiem.
   Wspólne: rysunek w stałej ramce, kolor z tekstu.
   Łatwo zgubić: przy skalowaniu kreska rośnie razem z ikoną (16 i 32 wyglądają jak z dwóch zestawów); asymetryczne glify środkować optycznie.
   Klawiatura i czytnik: ozdobna ukryta, nazwa stoi na przycisku, nie na ikonie; samodzielna znacząca dostaje etykietę (https://lucide.dev/guide/advanced/accessibility).

#### Chart

1. ua/line-chart: 1–3 serie, wys. 220, celownik, legenda przełącza serie, poprzedni okres przerywany, oś Y po prawej, włosowa siatka; `role="slider"` (strzałki, PageUp/Down, Home/End, Escape) i ukryta tabela. ua/bar-chart: wys. 176, słupek do 28, aktywny pełny, reszta blada, linia średniej z podpisem.
2. ua/donut-chart: 208, pierścień 24 z przerwami, suma w środku, 2–6 części i „Other”, legenda z wartością i % jako droga klawiatury.
3. https://ui.shadcn.com/docs/components/chart: `config` (nazwa i kolor serii), tooltip z kropką, linią albo kreską, `accessibilityLayer`.
   Wspólne (ze skillem `dataviz`): jedna oś Y, kolor za serią w stałej kolejności i sprawdzony walidatorem, tekst nigdy w kolorze serii, legenda od 2 serii, linia 2, pole ok. 10% krycia, słupek od zera z rogiem 4 na końcu, siatka pełna włosowa, przerywana tylko linia odniesienia.
   Łatwo zgubić: przerwa 2 w kolorze tła między stykającymi się częściami; tooltip nie jest jedyną drogą do wartości (podpisy albo tabela).
   Klawiatura i czytnik: krótka nazwa i tekstowa wersja danych (https://www.w3.org/WAI/tutorials/images/complex/), fokus chodzi po punktach jak w ua/line-chart.

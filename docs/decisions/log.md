# Dziennik decyzji prowadzącego

Decyzje techniczne, których powodu nie wyraża kod. Zasady biblioteki stoją w `docs/specification.md`, a decyzje właściciela w `docs/decisions/owner.md`; tu trafia to, czego nie ma w żadnym z nich: co wybrano, dlaczego, co odpadło, dowód.

## 2026-12-23

- **Slider ma własny kod zamiast Base UI.** Base UI ustawia wypełnienie i uchwyt przez `width` i `inset-inline-start`, więc ruch po kliknięciu animowałby rozmiar. Dowód: kod `@base-ui/react` 1.10.0 i żywy komponent (`tmp/spec/round2-dry-run.md`).
- **Ciągnięcie liczby w Number field jest własne.** `ScrubArea` z Base UI wokół pola odbiera klik w tekst: kursor staje na początku, nie w miejscu kliknięcia. Dowód: pomiar w Chromium i WebKit, tamże.
- **Klocek i miejsce to dwa znaczniki.** Na jednym zmienne `--ts-own-*` i `--ts-place-*` wskazują na siebie nawzajem i wymiary przepadają. Dowód: prototyp, `tmp/spec/refute-build.md`.
- **Strona testowa bez Next.** Jeden mały serwer Buna składa wszystkie przykłady ze źródeł w pół sekundy; 152 testy w dwóch przeglądarkach trwają 18 s, a stara droga czekała na budowę 38 s przed pierwszym testem. Next sprawdza jeden test: każda strona się otwiera.
- **Skala ekranu w testach** idzie przez `--force-device-scale-factor` i `viewport: null`, bo `deviceScaleFactor` w Playwright liczy układ przy 100 % i tylko powiększa obraz.
- **Tailwind znika z demo i z wymaganych zależności.** Odstępy i układ robi klocek `group`, więc klasy układu nie mają już zadania.
- **Serwer MCP (`tessera-mcp`) jest własny i nie ma zależności.** Oficjalny pakiet ściągałby do każdej aplikacji 95 paczek dla trzech narzędzi, które czytają pliki. Rozumie obie epoki protokołu: `initialize` (2025) i wersję w każdym żądaniu (2026-07-28). Dowód: oficjalne klienty `sdk` 1.30.0 i `client` 2.6.0 w trybach domyślnym, `auto`, `legacy` i przypiętym do 2026-07-28 wywołały wszystkie narzędzia na zbudowanej paczce.

### Filary

- **Zmienne trybów są wypisane osobno dla jasnego i ciemnego, bez `light-dark()`.** Lightning CSS w Next zamienia je na zmienne, które psują zagnieżdżony tryb.
- **Akcent idzie przez prywatne zmienne z tuszem jako wartością zapasową,** a własny przez `--ts-axis-accent` (`theme/accent.ts`), więc fragment strony bierze albo nazwę, albo kolor, nigdy oba.
- **Linia napisu ma parzystość komórki:** H − 2 × round((H − linia) / 2). Przy 125 % linia 25 px ekranu w komórce 40 dawała resztę nieparzystą i litery stały 0,66 px za nisko. Dowód: pomiar w czterech stopniach i czterech skalach.
- **Tekst w polu podnosi nieparzysty piksel.** Chromium zaokrągla połówkę linii nad literą w `<input>` w dół, a w zwykłym tekście w górę, więc w `md` przy 100 % pole stało o cały piksel niżej niż baton. Wzór bierze `ascent` i `descent` Intera (P4). Dowód: po poprawce różnica 0,00 px we wszystkich szesnastu przypadkach.
- **Domieszka na pełnym wypełnieniu** to jeden wzór (`--ts-state-full-hover-solid`, `-press-solid`), a przy wciśnięciu 18 %, bo przy 16 % żółty zmieniał jasność o 0,018 przy progu 0,02.
- **W wymuszonych kolorach rzecz na kafelku bierze barwy z podłoża `tile`,** a nie z samego kafelka, bo pierwszy uchwyt zakresu leży poza nim. Pierścień na wybranej rzeczy ma rolę `ring-chosen`, a rzecz cienka `thin-edge`; w zwykłych trybach obie niczego nie zmieniają. Odpadło `GrayText` w kroku 3, bo napis wciśniętego batona miałby na nim 1,5 : 1. Dowód: `forced.spec`.
- **Zmiana trybu układa tekst od nowa,** bo P7 zmienia grubość liter, i kosztuje 22–75 ms na 500 kontrolkach. P7 zostaje, bo bez niego główny baton w ciemnym wygląda najsłabiej, a Q4 ma próg 50 ms.

### Klocki

- **`data-slot` ma tylko miejsce z tabeli, `data-part` część, którą klocek rysuje dla siebie.** Dzięki temu strażnik porównuje miejsca z tabelą bez listy wyjątków. Element, który musi postawić taki znacznik na części Base UI, bierze go stałą z klocka (`TYPED`, `LAYER_CONTENT`, `ring()`, `fade()`).
- **Rzecz w torze bierze wygląd z miejsca** (`--ts-place-ink`, `-bend`, `-under`, `-out`, `-chosen`, `-chosen-edge`, `-chosen-ink`, `-least`); zeruje je `[data-place]`, a ustawiają `track` i `pill`. Element niczego nie przekazuje.
- **Bok przy ikonie:** `max(S − gap, środek kwadratu)`. Napis szerokiego batona z ikoną na końcu stoi pośrodku dzięki pustemu wspornikowi, a nie przesunięciu.
- **`group`: `align` znaczy zawsze poziom,** `stretch` równe wysokości albo szerokości; rząd zawija się zawsze, a `spread` trzyma ostatnią rzecz przy końcu także po zawinięciu.
- **Okno ma wysokość parzystej liczby pikseli** (`calc-size`, w przeglądarce bez niego zostaje zwykła). Środek nieparzystej wysokości wypada między pikselami i litery w oknie skakały o 0,7 px.
- **Fokus pola rysuje osobna część za miejscem do pisania** (`ring('edge')`), bo `:has()` jest zakazane, a baton w polu ma własny pierścień. W selektorze stoi dwa razy `:focus-within`, bo WebKit nie odświeża sąsiada samego `:focus-within`.
- **`[dir='rtl']`, nie `:dir(rtl)`:** Lightning CSS u konsumenta zamienia drugie na listę języków.
- **Lista stanów w `:is()` ma równą wagę.** `[aria-haspopup][aria-expanded]` w środku podnosiło całość i zagłuszało stan lotu.
- **Każdy klocek i element zaczyna się od `'use client'`.** Kod po React Compilerze woła hak klienta, więc bez tej linii strona serwerowa w Next nie buduje się; pilnuje tego linter.

### Elementy

- **Toggle group to jeden wybór** na RadioGroup z Base UI. Kilka włączonych naraz robi Toggle w Toolbar albo Chip group. Pisanie litery nie przenosi wyboru, bo wzorzec radia tego nie ma.
- **Po wyborze najechanego kafelka szara płytka gaśnie w miejscu** pod nadjeżdżającym białym: rzecz, do której leci wybór, nie liczy się jako najechana.
- **Field sprawdza wartość przy wyjściu z pola.** W zwykłym `<form>` przeglądarka pokazuje własny dymek zamiast słów pod polem; formularz robi element Form.
- **Field obejmuje cały rząd** (`Group columns`), a nie stoi w nim. Linia tekstu nie wyrówna batona z samą ikoną, a komunikat poza układem nachodzi na treść.
- **Kolumna nazw przy `aside` ma stałą szerokość `tile`,** więc kontrolki zaczynają się na jednej linii bez wspólnej siatki rodzica.
- **Inline edit jest zawsze polem, które wygląda jak tekst wokół.** Nic się nie podmienia, więc nic nie może się przesunąć. Enter i wyjście zapisują, Escape oddaje.
- **`spec.ts` ma tylko element z klawiaturą w `doc.ts`.** Element bez zachowania sprawdzają testy przekrojowe.

### Znaki, etykiety i tooltip

- **Znak z napisem to `box` z `look="bare"` jako `<label>`, a rolę i fokus nosi sam znak.** Nazwę daje zawsze `aria-labelledby`, bo w Field Base UI podpisuje każdy znak nazwą pola.
- **Wyłączenie z grupy i z Field niesie `OffScope`,** z którego czytają też kontrolki spoza Base UI (Slider, Date field, Dropzone).
- **Pudełko z własną mniejszą wysokością (`inner`, `line`, `tall`) ma rolę `caption`,** więc Tag i Tooltip są jednym pismem.
- **Tooltip ma własny silnik,** a Base UI daje mu tylko portal, położenie i przejścia. Base UI wymaga zarejestrowanego wyzwalacza (ucięty napis go nie ma), skacze między wyzwalaczami i przy każdym stawia nasłuchy.
- **W locie tooltipa zamienia się cała treść naraz,** tło rysuje ruszająca się ramka, a brzegi gasną gradientem w kolorze kapsuły. Lot przez osobny `Pill` odpadł, bo napis trzeba by przycinać drugi raz.
- **Rzecz w pełnym pudełku stoi na podłożu `ink`:** filary podają tam tusz, cichy, krawędź i kroki z przeciwnego trybu, więc Kbd i Badge w pełnym batonie są czytelne bez własnych reguł.

### Listy

- **Stany `box` i `row` mają jeden zapis w `cell.css`,** dlatego ten plik stoi w `tessera.css` po obu.
- **Kolumny listy robi `subgrid`,** więc napisy stoją na jednej linii bez liczenia ikon w skrypcie.
- **Wybór w wierszu ma tło tylko z `<Pill look="chosen" />`.** W Menu i Select zostaje sam znak, bo tło wyboru obok jadącego podświetlenia czytało się jak dwa kursory.
- **Rzecz w tekście stoi na wysokości linii** (`vertical-align: top` i margines z różnicy linii), bo wyrównanie do linii pisma podnosiło wiersz o piksel. Klawisze (`group`) stoją w zdaniu jak słowo.
- **Kontrolka w komórce siatki nie rośnie z wierszem,** bo jej pierścień i pole trafienia odstawały od kapsuły. Dowód: `heights.spec`.
- **Kolory wybranej rzeczy idą w parze z jej tłem:** napis i pierścień wybranego wiersza podaje `pill`, który daje tło. Wiersz z samym ptaszkiem zostaje przy zwykłych, bo w wymuszonych kolorach miał napis w kolorze zaznaczenia na zwykłym tle (1,1 : 1).
- **Podmenu prowadzi własny nasłuch,** bo trójkąt Base UI zamyka po czasie i blokuje wiersze po drodze.
- **Lista Select liczy miejsce z pełnej wysokości treści.** Wysokość, którą przycina samo położenie, wracała do wzoru i lista skakała co klatkę między trzema miejscami. Dowód: pole w dolnej części okna 700 × 720.
- **Wiersz dotknięty palcem nie zostaje podświetlony.** Base UI zostawia `data-highlighted` na wierszu z fokusem, więc przy `hover: none` liczy się ono tylko z `:focus-visible`; tak samo czyta je `pill`, więc nie leci do dotkniętego wiersza.
- **Nieaktywny wiersz pokazuje tylko pierścień klawiatury,** bez tła, bo S3 każe mu stać pod kursorem.
- **`text-wrap-style` zamiast `text-wrap`.** Skrót włącza zawijanie i kasuje `nowrap` z komórki, więc pusty Select w wąskim polu łamał napis na cztery linie.

### Rzędy, które się zawijają

- **Tytuł karty i nazwa pola mają co najmniej szerokość najdłuższego słowa** (`flex-basis: min-content`, `overflow-wrap: break-word`), a reszta rzędu schodzi niżej. Próg szerokości odpadł, bo o tym, czy słowo się zmieści, decyduje treść.

### Suwak i postęp

- **Kafelek to ramka i wypełnienie, które się tylko przesuwają,** więc zmiana wartości nie liczy układu. W zakresie obie krawędzie dają dwa przesunięcia o tym samym czasie.
- **W ręku widać surowy udział, a wartość idzie po krokach.** Krok od `near` pikseli jest widoczny: kafelek dojeżdża przejściem i rusza dopiero, gdy kursor dojdzie do kroku; drobniejszy idzie za ręką. Klik wybiera najbliższy krok.
- **Czas przejścia skrypt skraca przez `--ts-motion-move` na torze,** więc lot po wciśnięciu kończy się pod kursorem po `move`, także gdy ręka już jedzie. Wyłączenie przejścia przy pierwszym ruchu dawało skok.
- **Palec niczego nie rusza, dopóki nie wiadomo, że nie przewija strony.** Escape i utrata wskaźnika oddają wartość sprzed ciągnięcia.
- **Wpisywana wartość to cały napis z zaznaczoną liczbą,** więc jednostka i cyfry stoją przy otwarciu. Osobne części przed i za liczbą odpadły.
- **Fokus zakresu:** tor bierze go od myszy i oddaje uchwytowi, bo fokus ustawiony skryptem pokazuje pierścień także po kliknięciu (Chromium nie zna `focusVisible: false`).
- **Szyna w odcinkach to okna na jedno wspólne wypełnienie.** Osobne wypełnienie w każdym oknie ruszało trzy odcinki naraz.

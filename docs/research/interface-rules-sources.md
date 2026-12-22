---
kind: research
status: draft
updated: 2026-12-22
---

# Źródła zasad interfejsu opartych na liczbach

Pytanie: skąd wziąć liczbę, wzór albo pomiar do jednego z dziewięciu filarów Tessery. Adresy sprawdzone 2026-12-22 na surowym tekście (`curl` i konwersja). Nie ma tu nic z trzech adresów właściciela ani z `apps/docs/content/inspiration.ts`. Apple HIG (172 strony) i WWDC25 356 leżą już w `D:/cold/tessera-tmp/ref/apple/`.

Oznaczenie **nowy**: adresu nie było w materiałach ani w `docs/`. Oznaczenie **znany**: sam adres gdzieś tam już stoi, ale nie jest to powód, żeby go pominąć. Wszystkie źródła są darmowe.

## Dziesięć najlepszych

### 1. Vercel, Web Interface Guidelines (nowy)

- https://vercel.com/design/guidelines ; zespół Vercel, żywy dokument bez daty. Filary: rozmiar, pismo, ruch, głębia.
- Cel dotyku: element mniejszy niż 24 px dostaje pole trafienia co najmniej 24 px, na telefonie 44 px. Tessera ma 24 px tylko na dotyku (`size.css`), przy myszy nie.
- Pole tekstowe na telefonie ma czcionkę co najmniej 16 px, bo inaczej iOS Safari powiększa stronę. Tessera ma 13 px i nie ma reguły dla dotyku.
- Spinner i szkielet: opóźnienie pokazania 150 do 300 ms i czas minimalny 300 do 500 ms. Tego Tessera nie ma (`spinner.css` i `skeleton.css` bez opóźnienia).

### 2. Daniel Holden, „Spring-It-On” (nowy)

- https://theorangeduck.com/page/spring-roll-call ; programista animacji gier, 2021. Filar: ruch.
- Wygładzanie niezależne od klatek: `lerp(x, cel, 1 - 2^(-dt / halflife))`, gdzie `halflife` to czas połowicznego dojścia.
- Sprężyna: `damping = 4 ln 2 / halflife`, `stiffness = (2π · frequency)^2`; tłumienie krytyczne, gdy `stiffness = damping^2 / 4`.
- Pełne rozwiązanie zachowuje pozycję i prędkość przy zmianie celu. Tessera ma własne sprężyny z czasem dojazdu i tłumieniem (`sliding/edges.ts`), więc to kontrola wzorów, a nie brak.

### 3. ARC Bronze, kryterium czytelności APCA (znany)

- https://readtech.org/ARC/tests/bronze-simple-mode/ ; Andrew Somers, APCA-W3. Filary: kolor, pismo. APCA daje kontrast jako liczbę Lc i nie jest wymogiem prawnym; WCAG 2.2 nadal obowiązuje osobno.
- Tekst czytany ciągiem: Lc co najmniej 75, zalecane 90. Pozostała treść: Lc 60. Tekst powyżej 36 px: Lc 45, najwyżej 90.
- Poziom Silver (https://readtech.org/ARC/) podaje najmniejszą treść 13 px przy x-height 0,5, a tekst niebędący treścią 10 px.
- Tessera testuje tylko WCAG (4,5 i 3, `theme/color-spec.ts`). Policzone dziś wzorem APCA: ciemny `secondary-label` #bababa na #181818 ma Lc 64, a `hint-label` #a2a2a2 na #282828 ma Lc 49. Jasny `secondary-label` ma Lc 78.

### 4. Björn Ottosson, Okhsv i Okhsl (nowy; sam OKLab znany)

- https://bottosson.github.io/posts/colorpicker/ ; twórca OKLab, 2021. Filar: kolor.
- Jasność `L` w OKLab źle odpowiada jasności widzianej przy białym punkcie odniesienia, więc poprawia ją funkcja `L_r` z `k1 = 0,206`, `k2 = 0,03`, `k3 = (1 + k1) / (1 + k2)`.
- `L_r = (k3·L - k1 + sqrt((k3·L - k1)^2 + 4·k2·k3·L)) / 2`, w połowie skali zgodne z CIELab `L*`.
- Tessera podaje kolory w OKLCH (`scripts/palette.ts`) bez tej poprawki. Przydaje się, gdy kroki szarości mają wyglądać na równe.

### 5. Lea Verou, automatyczny kolor tekstu na tle (znany)

- https://lea.verou.me/blog/2024/contrast-color/ ; współautorka specyfikacji CSS Color, 2024. Filar: kolor.
- W OKLCH biały albo czarny tekst można wybrać samym progiem jasności tła.
- Próg zgodny z WCAG to 62,3%; gdy liczy się czytelność według APCA, próg leży między 68,7% a 71,6%.
- Tessera wybiera kolor napisu na własnym akcencie z progu luminancji 0,427 (`color.css`), więc biel zostaje na jaśniejszych tłach. To zgodne z decyzją „żywy kolor przed kontrastem”.

### 6. Rasmus Andersson, Inter Dynamic Metrics (znany, formuła zapisana już w v2)

- https://d.rsms.me/inter-website/v3/dynmetrics/ ; autor kroju Inter, wersja 3 (archiwum). Filar: pismo.
- Odstęp liter w `em`: `-0,0223 + 0,185 · e^(-0,1745 · rozmiar)`.
- Interlinia: `1,4 × rozmiar`.
- Tessera ma tracking tylko dla `hero` i wersalików. Formuła dotyczy Intera 3, a Inter 4 ma inne metryki i oś `opsz`, więc wartości trzeba obejrzeć.

### 7. Apple, „Animate with springs”, WWDC23 (znany adres, treści brak w materiałach)

- https://developer.apple.com/videos/play/wwdc2023/10158/ ; zespół SwiftUI, 2023. Filar: ruch.
- Sprężynę opisują dwie liczby: czas odczuwalny i odbicie. `mass = 1`, `stiffness = (2π / czas)^2`.
- Odbicie 0 jako domyślne; około 15% daje żywszy ogon, 30% widać jako odbicie, powyżej 40% to za dużo dla interfejsu.
- Transkrypcja podaje `damping = 1 - 4π · odbicie / czas`, co nie zgadza się wymiarowo; z definicji tłumienia krytycznego wychodzi `4π · (1 - odbicie) / czas`. To mój wniosek, nie cytat. Tessera `bounce` ma tłumienie 0,62, czyli odbicie około 38%.

### 8. Material 3, tokeny w kodzie (nowy)

- https://github.com/androidx/androidx/tree/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens i https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-state.scss ; Google. Filary: ruch, stany.
- Sprężyny „expressive” (tłumienie/sztywność): przestrzenne 0,6/800, 0,8/380, 0,8/200; dla koloru i krycia 1,0 przy 3800, 1600, 800 (`ExpressiveMotionTokens.kt`). „Standard” ma przestrzenne 0,9 przy 1400, 700, 300.
- Warstwy stanu w v0.192: hover 0,08, fokus 0,12, wciśnięcie 0,12, przeciąganie 0,16. Tessera ma hover 0,08 i wciśnięcie 0,12 w jasnym, więc się zgadza.
- Zasada do wzięcia: ruch położenia może odbijać, ruch koloru i krycia nigdy. Tessera ma to w praktyce (hover bez odbicia).

### 9. Anthony Hobday, „Visual design rules you can safely follow” (nowy)

- https://anthonyhobday.com/sideprojects/saferules/ ; projektant, bez daty. Filary: głębia, kształt, odstępy. To praktyczne reguły autora, częściowo bez dowodu.
- Rozmycie cienia to dwukrotność przesunięcia, a im wyżej element, tym mniejsze krycie.
- Jasność HSB pojemnika różni się od tła najwyżej o 12% w ciemnym i 7% w jasnym (autor: z przeglądu około 100 stron).
- Autor odradza cienie w ciemnych interfejsach. Tessera je ma (`depth.css`); to spór gustu, nie pomiaru.

### 10. W3C, WCAG 2.2 „Understanding” (znany)

- Cel: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html ; fokus: https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html ; W3C, data aktualizacji na stronie fokusa: 16.11.2026. Filary: rozmiar, fokus.
- 2.5.8 (AA): cel 24 × 24 px, chyba że koło o średnicy 24 px na mniejszym celu nie zahacza o sąsiada.
- 2.4.13 (AAA): wskaźnik fokusu ma pole co najmniej obwodu grubości 2 px i zmianę kontrastu 3:1.
- Tessera ma pierścień 2 px z odsunięciem 2 px i test 3:1 („Keyboard ring”). Z samej geometrii: dwie wąskie kontrolki 16 px (sama ikona) z przerwą mniejszą niż 8 px nie spełniają wyjątku odstępu; na ekranie tego nie mierzyłem.

**Gdy liczby się kłócą (cel dotyku):** 24 px to minimum WCAG AA dla każdego wskaźnika (też mysz), z wyjątkiem odstępu. 44 pt u Apple (HIG, w materiałach) i 44 px u Primera oraz Vercela to zalecenie dla palca. 9,2 mm (pojedyncze) i 9,6 mm (seria) z pomiaru Parhi dotyczą kciuka na telefonie z 2006 roku.

## Reszta, według filarów

### Kolor

- https://www.w3.org/TR/css-color-4/ (znany; CRD 17.12.2026): mapowanie poza gamut przez obniżanie chromy z lokalnym przycinaniem. Tessera: własny akcent `oklch(from …)` bez jawnego mapowania.
- https://www.w3.org/TR/css-color-5/ (znany): `contrast-color()` i `light-dark()`. Tessera jeszcze liczy napis na akcencie sama.
- https://matthewstrom.com/writing/generating-color-palettes/ (nowy; Matthew Ström, 2024): skala z funkcji, na przykład nasycenie `S(n) = -4n² + 4n` i jasność `L(n) = 1 - n` w OKHsl. Tessera ma generator; to drugi wzór do porównania.
- https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl (znany; aktualizacja 17.09.2025): zapis OKLCH i pułapki gamutu. Tessera już w OKLCH.

### Pismo

- https://developer.apple.com/videos/play/wwdc2020/10175/ (znany; 2020): rozmiary optyczne i tracking zależny od rozmiaru; SF przechodzi z Text do Display między 17 a 28 pt. Tessera ładuje tylko `wght.css`, choć paczka Intera ma `opsz.css`.
- https://pielot.org/pubs/Rello2016-Fontsize.pdf (nowy; Rello, Pielot, Marcos, CHI 2016): 104 osoby z eye trackingiem; 18 pt i większe czyta się najlepiej, a interlinia 0,8 do 1,8 miała tylko słaby wpływ na skrajach. Dotyczy artykułów (Wikipedia), nie etykiet w narzędziu.
- https://practicaltypography.com/summary-of-key-rules.html (nowy; Matthew Butterick): wiersz 45 do 90 znaków, interlinia 120 do 145%, wersaliki z dodatkowym trackingiem 5 do 12%. Tessera: `44ch`, 0,04em.
- https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html (znany): treść nie może się psuć przy interlinii 1,5, odstępie liter 0,12em, słów 0,16em i akapitów 2em. Tessera nie ma takiego testu.
- https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html (nowy): AAA, wiersz do 80 znaków, interlinia 1,5.
- https://design-system.service.gov.uk/styles/type-scale/ (nowy; GOV.UK): interlinie jako wielokrotność 5 px.

### Odstępy

- https://pmc.ncbi.nlm.nih.gov/articles/PMC8142711 (nowy; przegląd przytaczający Kubovy i Wagemansa): siła grupowania spada w przybliżeniu wykładniczo ze względną odległością. Uzasadnia drabinę odstępów, ale nie daje gotowej liczby w pikselach; oryginału nie czytałem.
- https://atlassian.design/foundations/spacing (znany): baza 8 px z krokami 2, 4, 6, 8, 12, 16, 24. Tessera: 4, 8, 16 w gęstości `compact`.

### Rozmiar

- https://www.cs.umd.edu/hcil/trs/2006-11/2006-11.htm (nowy; Parhi, Karlson, Bederson, 2006): 9,2 mm dla pojedynczych trafień i 9,6 mm dla serii kciukiem.
- https://www.yorku.ca/mack/hhci2018.html (nowy; MacKenzie, 2018): prawo Fittsa `MT = a + b·log2(A/W + 1)`; czas rośnie z logarytmem odległości przez szerokość celu.
- https://research.google/pubs/ffitts-law-modeling-finger-touch-with-fitts-law/ (nowy; Bi, Li, Zhai): dla palca zwykłe prawo Fittsa źle opisuje małe cele. Przeczytałem tylko streszczenie.
- https://github.com/primer/primitives/blob/main/src/tokens/functional/size/size.json5 (znany): `minTarget` 44 px dla wskaźnika zgrubnego (palec), 16 px dla dokładnego (mysz). Tessera ma 24 px dla zgrubnego, a przy myszy 16.

### Kształt

- https://www.figma.com/blog/desperately-seeking-squircles/ (nowy; Daniel Furse, 2018): ciągła krzywizna rogu; wygładzanie ξ = 0,6 niemal trafia w kształt iOS. Tessera używa `superellipse(2)`, czyli innej rodziny krzywych.
- https://drafts.csswg.org/css-borders-4/ (znany; wersja robocza 21.12.2026): `squircle` to `superellipse(2)`, `round` to `superellipse(1)`. Tessera to ma.
- https://cloudfour.com/thinks/the-math-behind-nesting-rounded-corners/ (znany; Paul Hebert, 26.10.2022): promień wewnętrzny to zewnętrzny minus odstęp. Tessera to ma.
- https://github.com/material-components/material-components-android/blob/master/docs/theming/Shape.md (nowy): skala 0, 4, 8, 12, 16, 20, 28, 32, 48 dp i pełny. Tessera: promień proporcjonalny do wysokości kontrolki.

### Głębia

- https://www.joshwcomeau.com/css/designing-shadows/ (nowy; Josh Comeau, 2021): jedno źródło światła, więc stały stosunek przesunięć x:y (u autora 1:2); wyżej to większe przesunięcie i rozmycie, mniejsze krycie; kilka warstw. Tessera: x = 0, dwie warstwy.
- https://tobiasahlin.com/blog/layered-smooth-box-shadows/ (nowy; Tobias Ahlin): warstwy 1, 2, 4, 8, 16 px z kryciem 0,12 każda. Więcej warstw kosztuje malowanie.
- https://jakub.kr/writing/details-that-make-interfaces-feel-better (nowy; Jakub Krehel, autor interfaces.dev): obrys obrazka 1 px o kryciu 10% z `outline-offset: -1px` i promień zewnętrzny = wewnętrzny + odstęp. Tessera ma obie rzeczy (obrys `Picture` z kryciem hovera, czyli 8 lub 12%).

### Stany i fokus

- https://sarasoueidan.com/blog/focus-indicators/ (nowy; Sara Soueidan, 2021, aktualizacja 12.12.2026): jak liczyć pole i kontrast wskaźnika fokusu przy obrysie wewnętrznym, ramce i cieniu; `outline` przetrwa tryb wymuszonych kolorów, cień nie. Tessera ma `forced-colors` w przepisach.
- https://design-system.service.gov.uk/get-started/focus-states/ (nowy; GOV.UK): żółte tło i czarna gruba krawędź, żeby fokus był widać na każdym tle bez liczenia par.

### Ruch i odpowiedź

- https://developer.apple.com/videos/play/wwdc2018/803/ (znany adres; 2018): tłumienie 100% domyślnie, 80% gdy gest miał rozpęd; cel po puszczeniu liczy się z prędkości (projekcja); próg rozpoznania przeciągnięcia zwykle 10 pt. W Sheet i Toast nie znalazłem projekcji prędkości (szukałem słów `velocity` i `project`).
- https://www.joshwcomeau.com/animation/linear-timing-function/ (nowy; 10.2025): sprężyna w `linear()` potrzebuje zwykle ponad 40 punktów, a przerwane przejście CSS skraca ją i przestaje wyglądać fizycznie. Tessera liczy sprężyny pigułki w JS, więc to omija.
- https://www.nngroup.com/articles/response-times-3-important-limits/ (znany; Jakob Nielsen, 1993): 0,1 s wygląda na natychmiast, 1 s nie przerywa myśli, 10 s to granica uwagi.
- https://web.dev/articles/inp (znany; 09.2025): INP (czas od akcji do następnej klatki) dobry do 200 ms, zły powyżej 500 ms. Tessera mierzy ostrzej, przy CPU ×4.
- https://github.com/raunofreiberg/interfaces (znany; Rauno Freiberg): animacja interakcji do 200 ms, wciśnięcie skaluje do około 0,96 lub 0,9, nie do 0,8. Tessera: 0,97; `scene` 250 ms (dialog, akordeon) i `fill` 260 ms przekraczają próg.

## Czego Tesserze brakuje

Od najważniejszego. To propozycje do decyzji właściciela, nie zmiany.

01. **Pismo:** tracking zależny od rozmiaru. Z formuły Intera 3: 10 px +0,010em, 11 px +0,005em, 13 px -0,003em, 15 px -0,009em, 20 px -0,017em, 28 px -0,021em. Źródło 6.
02. **Kolor:** podnieść drugorzędny i pomocniczy tekst w ciemnym trybie (dziś Lc 64 i 49) do co najmniej Lc 75 dla czytanego i 60 dla reszty. Źródło 3.
03. **Kolor:** drugi próg w `color-spec.ts` w Lc obok WCAG, żeby punkt 2 nie wrócił. Źródło 3.
04. **Pismo:** na dotyku pola tekstowe co najmniej 16 px. Źródło 1.
05. **Rozmiar:** niewidoczne pole trafienia 24 px przy myszy dla małych kontrolek (16 px, także 20 px). Właściciel przyjął ich wygląd, a to go nie zmienia. Źródła 1 i 10.
06. **Ruch:** `Spinner` i `Skeleton` z opóźnieniem 150 do 300 ms i czasem minimalnym 300 do 500 ms (albo sama wskazówka w dokumencie elementu). Źródło 1.
07. **Pismo:** test nadpisanych odstępów (1,5 / 0,12em / 0,16em / 2em) na stronie skrajności; stałe wysokości kontrolek mogą ucinać tekst. WCAG 1.4.12.
08. **Rozmiar:** na dotyku cel 44 px zamiast 24 (pole trafienia, nie wygląd). Primer, Apple, Vercel.
09. **Pismo:** sprawdzić `opsz.css` Intera zamiast `wght.css`; koszt wagi fontu do zmierzenia. WWDC20 10175.
10. **Ruch:** przeciąganie (`Sheet`, `Toast`, liście) wybiera cel z prędkości puszczenia i wtedy dopuszcza tłumienie 0,8 zamiast 1,0. WWDC18 803.
11. **Kolor:** poprawka jasności `L_r` przy kładzeniu kroków szarości. Źródło 4.
12. **Ruch:** opisać regułę, że odbicie dostaje tylko położenie, nigdy kolor ani krycie, a `bounce` nie przekracza 0,4. Źródła 7 i 8.
13. **Kształt:** porównać na zrzutach `superellipse(2)` z krzywą ξ = 0,6, zanim „squircle” uznamy za wygląd Apple. Figma.

## Odrzucone

- https://lawsofux.com/fittss-law/ : streszcza cudze prawa bez liczb.
- https://ui.land/ : galeria, bez reguł.
- https://devouringdetails.com/ i https://animations.dev/ : płatne kursy; darmowej części z liczbami nie sprawdziłem poza stroną główną.
- https://www.userinterface.wiki/ : strona główna to sam interfejs, tekstu z zasadami przez `curl` nie dostałem.
- https://detail.design/ : zbiór pomysłów z podglądami, lista bez liczb.
- https://open-props.style/ : gotowe zmienne bez uzasadnień.
- https://www.viget.com/articles/the-line-length-misconception/ : streszcza cudze badania.
- https://www.a11yproject.com/posts/never-use-maximum-scale/ : jedna reguła z 2013 roku, powtórzona w źródle 1.
- https://polaris-react.shopify.com/tokens/motion : przekierowuje do innej dokumentacji, liczb ruchu nie ma w tekście.

## Nie sprawdzone

- Badania opóźnienia: Jota i in. (CHI 2013) oraz Deber i in. (CHI 2015) są za paywallem; progów nie podaję.
- Długość wiersza: Dyson i Haselgrove nieprzeczytane (strona z artykułem nie oddała tekstu).
- Fluent 2 (ruch, kształty) i Carbon (równanie skali pisma) renderują wartości tak, że w surowym tekście ich nie ma.
- Kontrast APCA policzyłem tylko dla 9 par z `color.css`, bez wszystkich powierzchni i tonów; tabel rozmiar/waga ARC nie przeglądałem.
- Żadnej propozycji nie obejrzałem w przeglądarce.

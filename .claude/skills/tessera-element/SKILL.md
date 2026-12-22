---
name: tessera-element
description: 'Proces budowy albo przebudowy jednego elementu Tessery (komponent, część, wariant): co budujemy z referencji, warianty na żywo, plan z wartości filarów, kod, dowody, ocena właściciela, zapis. Używaj, gdy właściciel każe zrobić, poprawić albo przerobić element UI Tessery ("zrób baton", "popraw switch"), i po każdym /compact w trakcie takiej pracy.'
---

# Element Tessery

**Jeden element naraz, siedem kroków po kolei. Każdy krok kończy się tym, co pokazujesz właścicielowi, i jego decyzją. Kroku nie przeskakujesz.**

## Zawsze obowiązuje

- **Jeden element.** Gdy właściciel wymieni kilka, robisz pierwszy; następny dopiero po jego akceptacji i `/compact`.
- **Pytanie to nie polecenie.** Na pytanie odpowiadasz krótko (tak / nie i dowód). Nic nie zmieniasz, o co nie poprosił, także w elemencie, o który tylko pyta.
- **Status.** Przed oceną właściciela na żywo element jest najwyżej „gotowy do oceny”. Nigdy „zrobione”, „gotowe”, „poprawne” bez jego słów.
- **Dwie porażki to stop.** Druga nieudana poprawka tej samej rzeczy (wygląd, ruch, piksel) kończy łatanie: szukasz przyczyny w filarze albo przepisie, piszesz hipotezę i wracasz do kroku 3 z nowym planem do akceptacji. Trzeciej łatki nie ma.
- **Zmiana jest globalna.** Wartość pochodzi z wyjścia filaru; brakującą dopisujesz do filaru jako wspólną dla całej klasy elementów, nigdy dla jednego elementu.
- **Podział pracy.** Sonnet (`model: sonnet`) robi mechanikę: zbieranie referencji ze źródłami, pomiary, zrzuty, przegląd, powtarzalne testy. Ty (Opus) robisz wygląd, ruch, plan i decyzje. Subagent nie wykonuje komend git.
- **Bez szkód.** Usuwasz tylko pliki wymienione z nazwy, nigdy katalog. Nie zmieniasz kodu w trakcie `bun run check`. Commit tylko na słowo właściciela.
- Zwracasz się „Generale”, krótko.

## Skille do wczytania

Wczytujesz je narzędziem Skill, nie z pamięci. Skill, którego brak w hoście, zgłaszasz właścicielowi.

- **Na starcie, razem z tym skillem:** `workflow` (pętla pracy i powrót uwagi do właściwego poziomu), `subagent` (brief i odbiór pracy Sonneta), `intent` (po co element i co naprawdę budujemy). `simple` obowiązuje zawsze z instrukcji globalnych.
- **Krok 1:** `research` (źródła do twierdzeń), `download` (brakujący post albo film).
- **Krok 3:** `planning`.
- **Krok 4:** `coding`; przed pierwszą edycją pliku danego typu jego referencja w całości: `references/typescript-javascript.md` (`.ts`, `.tsx`).
- **Koniec kroku 4 i krok 5:** `review` (świeży Sonnet sprawdza diff wobec planu, bez Twojego rozumowania).
- **Krok 7:** `save-session`.

## 1. Co budujemy

Cel: wiedzieć, z czego element się składa i jakie ma stany, zanim cokolwiek zaprojektujesz.

1. Sonnet przeszukuje referencje i zwraca karty z linkami, zrzutami i klatkami filmów:
   - `python -I D:/cold/tessera-tmp/search.py "<element>"` po całym `D:/cold/tessera-tmp/` (pamięć, rozmowy, v1, v2);
   - X i inspiracje: `docs/research/inspiration.md`, `D:/cold/tessera-tmp/ref/insp/index.md`, `D:/cold/tessera-tmp/v2/docs/inspiration-posts.md`;
   - w `D:/cold/tessera-tmp/ref/`: Apple `apple/` (HIG, WWDC, Figma), kod shadcn `code/`, aplikacje `islands/`, `vscode/`, `layout/`;
   - v2: `D:/cold/tessera-tmp/v2/` i galeria v2 na żywo (`tessera/apps/gallery` na gałęzi `refactor/tessera-motion` repo MangaShift, `bunx vite preview --port 4451 --host 127.0.0.1`), mierzona na ekranie; v2 jest wzorem ze znanymi błędami, nazwij je;
   - strony shadcn, Radix, Material mierzone na żywo, nie z dokumentów; brakujący post pobierz skillem `download`.
2. Z kart składasz **kartę elementu**:
   - cel: który ekran albo komponent złożony go potrzebuje;
   - części (DOM, sloty, część Base UI);
   - stany: spoczynek, hover, gaśnięcie hovera, wciśnięcie, wybór i ruch w obie strony, fokus, wyłączenie, błąd, mieszany, jeśli istnieje;
   - rozmiary `xs`–`xl`, osie motywu (`corners`, `curve`, `density`, `motion`, jasny i ciemny), dotyk;
   - przy każdej pozycji źródło (referencja albo istniejący filar) i znany błąd wzorca.

**Pokazujesz:** kartę elementu. **Właściciel:** zatwierdza albo poprawia.

## 2. Warianty

1. 2–4 wersje wyglądu i ruchu na żywo w laboratorium (`/lab/proposals`, `next dev` na 4450), zbudowane z istniejących filarów i stylów ruchu biblioteki (sliding, squishy, elastic, rysowanie, skala czasów `motion`). Ruch tylko dla jednego elementu jest błędem.
2. Warianty to próby: szybko, bez dopracowania, wyrzucane po wyborze.
3. Przy każdym wariancie: czym się różni, jego wady i kompromisy, Twoja rekomendacja.

**Pokazujesz:** link, co kliknąć, na co patrzeć; zrzuty i klatki spowolnione. **Właściciel:** wybiera. Wybór idzie od razu do `docs/decisions/library.md` ze zrzutem.

## 3. Plan

Plik `docs/plans/<element>.md`:

- każda wartość (wymiar, odstęp, kolor, promień, obrys, cień, czas, krzywa) z nazwanego wyjścia filaru (`size`, `shape`, `state`, `color`, `depth`, `motion`) albo przepisu (`control`, `indicator`, `surface`, `row`, `focus`, `text`); brakująca jako nowe wyjście istniejącego filaru liczone z rozmiaru;
- części DOM i dostawca;
- ruch: właściwości tylko `transform`, `translate`, `scale`, `rotate`, `opacity`; każdy inny przypadek to nazwany wyjątek z powodem;
- dowody z kroku 5 dla tego elementu;
- decyzje do podjęcia przez właściciela z Twoją rekomendacją.

**Pokazujesz:** plan. **Właściciel:** akceptuje. Bez akceptacji nie ma kodu.

## 4. Kod

- Według planu, bez prób. Odchylenie od planu to stop i pytanie, nie cicha zmiana.
- Model warstw i strażnicy z `AGENTS.md`; zero komentarzy, zero legacy.
- Po kodzie przegląd własnego diffu (świeży Sonnet bez Twojego rozumowania).

## 5. Dowody

Raport dopiero, gdy wszystko poniżej przeszło; błąd to poprawka i ponowny pomiar (z regułą dwóch porażek).

- pomiar wobec karty i planu dla każdego rozmiaru i ustawienia osi: części w środku (do 0,01 px), pełne piksele, odstępy;
- zrzuty z bliska przy DSF 1 / 1,25 / 1,5, jasny i ciemny;
- klatki każdego ruchu w obie strony;
- hover, gaśnięcie i wciśnięcie z drabinki przepisu, sprawdzone na żywo;
- ślad Chromium przy CPU ×4: zero pracy głównego wątku w klatce ruchu, porównanie z batonem;
- testy Playwright elementu i `bun run check` zielony.

**Pokazujesz:** raport „gotowe do oceny”: co zrobione, liczby, zrzuty, komendy z wynikiem, czego nie sprawdzono.

## 6. Ocena właściciela

- Link do podglądu, co kliknąć, na co patrzeć; zrzuty przez SendUserFile.
- Uwaga właściciela wraca do kroku 1 (zła karta), 3 (zły plan) albo 4 (kod niezgodny z planem). Nigdy do łatania na ślepo.
- Element jest przyjęty tylko na słowo właściciela.

## 7. Zapis

- Decyzje do `docs/decisions/` w chwili podjęcia; `packages/tessera/docs/<element>.md`, strona `apps/docs/content/<element>/`, sekcja `apps/docs/app/lab/edges/sections/<element>.tsx`, testy.
- Każdy rozwiązany błąd trafia do fundamentu: filar, przepis, strażnik albo pułapka w `AGENTS.md`, żeby nie wrócił w następnym elemencie.
- Porażka procesu wraca jako poprawka tego skilla.
- Punkt wznowienia (`save-session`), potem przypomnienie o `/compact`.

## Pułapki z poprzednich elementów

- **Środek i proporcja.** Część wewnątrz pola (znak, kropka, kciuk) bez własnego rozmiaru w pikselach: wypełnia pole i dostaje proporcję z `viewBox` albo `scale`; własne zaokrąglenia przesuwają środek o pół piksela.
- **Proporcja przed pełnym pikselem.** Część wewnątrz pola ma tę samą proporcję w każdym rozmiarze (kciuk Switcha = 3/4 toru, odstęp tor / 8 bez zaokrąglania). Zaokrąglanie do pełnego piksela CSS rozjeżdża proporcje między rozmiarami, a przy powiększeniu przeglądarki i tak nie trafia w piksel ekranu (właściciel, 07.11).
- **Spoczynek z CSS.** Część, która stoi na miejscu (kciuk), dostaje miejsce z CSS i jest widoczna przed JS; JS tylko leci. Pomiar JS w spoczynku daje część pojawiającą się po reszcie.
- **Pomiar pikseli.** Zrzut z `clip` zaokrągla do pikseli CSS (fałszywe przesunięcie stałe dla skali), sąsiedni element w marginesie wchodzi w pomiar, cień zafałszowuje środek ciężkości. Mierz na pełnym zrzucie okna, licz odstępy na dwóch zrzutach (z częścią i bez) i najpierw sprawdź przyrząd na surowym zrzucie pikseli.
- **Drabinka stanów.** Hover, gaśnięcie 150 ms i wciśnięcie z przepisu; spoczynek = hover = wciśnięcie to błąd.
- **Skala wciśnięcia** to decyzja właściciela per klasa elementu (baton, Checkbox, Radio: tak; Switch: nie, tylko kciuk). Nie zmieniaj jej bez niego.
- **Główny wątek.** Pomiar DOM po zmianie stanu albo atrybut na `<html>` przelicza cały dokument; sprawdzaj ślad, nie zgaduj.
- **Ukryte pole Base UI** (`input[aria-hidden][tabindex=-1]`, `FORM_PROXY` w `apps/docs/tests/helpers.ts`) nie jest elementem interaktywnym.
- **Podgląd.** Po buildzie paczki w trakcie `next dev` błąd 500: zatrzymaj podgląd, usuń `apps/docs/.next`, postaw od nowa.

## Przykład: baton (przyjęty)

1. Karta: przycisk z etykietą i ikonami, warianty i tony, stany z drabinki `state`, wciśnięcie całego przycisku, kotwica popupu stoi.
2. Warianty wciśnięcia pokazane na żywo; właściciel wybrał TE (02.11): cała kontrolka 0,97, spoczynek 0,99999, warstwa tylko przy `[data-pressing]`.
3. Plan i wartości z filaru `motion` (50 / 224 ms) i przepisu `control`; decyzja w `docs/decisions/e3-motion.md`.
4. Kod w przepisie `control` i `behavior/press.ts`, nie w komponencie.
5. Dowody: `jump.spec.ts` (obraz spoczynku = obraz ruchu przy DSF 1 / 1,25 / 1,5 / 2), `button.spec.ts`, `interaction.spec.ts`.
6. Właściciel przyjął podstawowy baton na żywo.
7. Błędy (skok tekstu, popup skaczący z kotwicą) trafiły jako pułapki do `AGENTS.md` ze strażnikami.

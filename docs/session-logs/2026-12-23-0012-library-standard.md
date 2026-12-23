---
kind: session
status: in-progress
updated: 2026-12-23T00:12:06Z
transcript: C:/Users/MattyMroz/.claude/projects/c--Users-MattyMroz-Desktop-PROJECTS-tessera/830dd584-267c-4e2e-827d-0940b9bed8c1.jsonl
---

# Punkt wznowienia: Tessera od nowa na filarach, etap specyfikacji standardów

Zastępuje wszystkie wcześniejsze zapisy; czyta się tylko ten.

## Cel

Właściciel 2026-12-23 odrzucił wszystkie elementy i kazał zbudować bibliotekę od nowa na filarach. Pełne słowa, w kolejności poleceń: `docs/reviews/library-owner-2026-12-23.md` (REQUIRED, najpierw). Skrót kolejności, której nie wolno zmienić: specyfikacja standardów → recenzja → próba obalenia każdego standardu → ocena subagentów → plan → trzy oceny planu → jeden element dopracowany do końca → powielenie przez wielu wykonawców → komplet 80 kilku elementów i wszystkie filary. Właściciel jest nieobecny przez noc, chce jak najmniejszego udziału i ma dostać tylko to, co prowadzący sam uważa za dobre.

Cel z `/goal` (hook Stop ocenia go po każdej turze): „komplet wszystkich komponentów podstawowych do oceny właściciela […] + system liści system kolorów system zaokrągleń i inne systemu filarowe”.

## Skille do wczytania

1. `simple`, `coding`, `commit`, `ship`, `subagent` (behawioralne): w kontekście od startu.
2. `specification` przy pisaniu specyfikacji, `planning` przy planie, `review` dla recenzentów, `agents-md` przed zmianą `AGENTS.md`, `tessera-element` przy pracy nad elementem.
3. Przed zmianą `.ts` albo `.tsx` hook wymaga przeczytania w całości `C:/Users/MattyMroz/Desktop/PROJECTS/agents/skills/coding/references/typescript-javascript.md`.

## Czytaj przy wznowieniu

1. `docs/reviews/library-owner-2026-12-23.md` (REQUIRED): polecenie i odpowiedzi Q1–Q5.
2. `docs/specification.md` (REQUIRED, gdy ma już nową treść; stara miała 109 KB i nagłówek „Specyfikacja: Tessera v3”).
3. `tmp/spec/` (poza gitem): `decisions.md`, `anatomy-controls.md`, `anatomy-surfaces.md`, `references.md`, `dark.md` to raporty zbierających fakty; `target-light.png`, `target-dark.png`, `target.html` to docelowy wygląd narysowany przez prowadzącego.
4. `docs/research/interface-rules-sources.md` (ON DEMAND): powody liczb.

## Stan na 01:40 czasu lokalnego

- Specyfikacja napisana i zapisana: commity `0bcb284` i `11cb603`. Sekcje: model, 10 filarów, 14 klocków, 82 elementy, struktura folderów, odporność na błędy, demo, oddanie. Otwarte: tryb ciemny (B8, G4).
- Stopnie H to 16, 24, 32, 40, 48 (nie 24–40 co 4, jak niżej), bo ¾ i ⅛ wychodzą wtedy całkowite.
- Runda 1 recenzji i obalania w toku, sześciu recenzentów (Opus), wyniki w `tmp/spec/`: `a847c20db785222da` → `review-owner.md`; `a5bde1b7d2de1ad5c` → `refute-geometry.md`; `a59f900cba8d25c36` → `refute-look.md`; `ab05fdbaf6328600c` → `refute-motion.md`; `a7eb2dcf43106bbbd` → `refute-parts.md`; `ac04fe894c6a8d8e2` → `refute-build.md`. Ciemny tryb: `a787f3d9f1bef2976` → `dark.md`.
- Po nich: poprawić specyfikację, ocena przez nowych recenzentów, plan z trzema ocenami, potem pierwszy wzorzec (Button).

## Wykonawcy pierwszej tury (uruchomieni 01:01, skończeni poza ciemnym trybem)

- `ad5e0d5ab8a90990e` (Opus): decyzje właściciela → `tmp/spec/decisions.md`.
- `ab3b5d6d6fd5f5d54` (Opus): anatomia kontrolek i pól → `tmp/spec/anatomy-controls.md`.
- `ae1eabd8ed4a17059` (Opus): anatomia list, okien i treści → `tmp/spec/anatomy-surfaces.md`.
- `a622322d920192f2e` (Sonnet): pomiar obcych bibliotek → `tmp/spec/references.md`.
- `a787f3d9f1bef2976` (Opus): ciemna drabinka → `tmp/spec/dark.md`, `dark.png`.

Po wyniku: przeczytać w całości i wpisać do specyfikacji.

## Sprostowania właściciela po 01:12 (wygrywają z resztą tego pliku)

- Filary powstają od nowa, od zera; nie wracać do filarów i sześciu przepisów z listopada. „Nie interpretuj moich słów inaczej niż ja to ci mówię.”
- Ciemny tryb brać z prawdziwych produktów w internecie, nie z pomysłu prowadzącego; szkic `tmp/spec/target-dark.png` odrzucony („kompletna katastrofa”). Zlecenie ciemnej drabinki zostało zmienione na odtworzenie wzoru.
- Jeden element naraz, dopracowany do końca; szkiców nie pokazywać.
- Dysk D: jest niepodłączony, więc archiwum `D:/cold/tessera-tmp` jest teraz niedostępne.

## Decyzje prowadzącego do specyfikacji (z powodem)

- Przyczyna rozjazdu: reguła U10 z 21.12 pozwoliła elementowi mieć własny przepis; z 6 przepisów zrobiło się 68, z tego 62 własne. Nowa zasada: zero własnych przepisów, brakująca rzecz wchodzi do wspólnego klocka jako oś albo slot.
- Rozmiar: jedna liczba H, stopnie 24, 28, 32, 36, 40 (xs do xl), domyślny `md` = 32. Wszystko liniowo z H: tekst = H/4 + 6, linia = H/2 + 4, ikona i znak wyboru = H/2, odstęp ikona–tekst = H/4 − 2, bok = 3H/8 + r/4, bok przy ikonie = H/4 + 4k, kafelek w torze = H − 8. Każda część stoi na pełnym pikselu w każdym rozmiarze (sprawdzone na `proto.png`). Na dotyku H rośnie o 8, więc tekst pola ma 16 px.
- Zgranie: w rzędzie wszystko ma H i jedną linię tekstu; tor, okno i pole trzymają kafelek 4 px od krawędzi; odstępy 2, 4, 6, 8, 16, 20, 40; wiersz formularza ma co najmniej H; w kolumnie jedna lewa krawędź.
- Kształt: r = k·H, k = 0,5 / 0,3125 / 0,1875 / 0,125 / 0; kafelek r − 4, okno z wierszami i karta r + 4, powierzchnia w powierzchni połowa promienia. Bez łańcucha czterech poziomów.
- Ruch: jeden czas slidingu góra-dół dla wyboru i hovera wszędzie.
- Klocki (kandydaci): box, track, row, surface, mark, bar, inline, media, pill, focus, text, field, scroll, split.

## Narzędzia zrobione tej nocy (poza gitem)

- `tmp/scripts/bench.ts`: buduje jeden element ze źródeł bez serwera i robi arkusz zrzutów w 3 s; `bun tmp/scripts/bench.ts --help`. Ma `--root` dla kopii roboczej.
- `tmp/scripts/heavy.mjs`: kolejka jednego ciężkiego zadania naraz dla wszystkich wykonawców; `node tmp/scripts/heavy.mjs <kto> -- "<polecenie>"`.
- Pamięć: 32 GB, wolne około 4 GB, więc wykonawcy nie uruchamiają własnych serwerów.

## Stan repo

- `feat/slider`, HEAD `340578e`, 35 commitów niewysłanych, PR #8 otwarty. Niezapisane: ten plik i `docs/reviews/library-owner-2026-12-23.md`.
- Podgląd właściciela działa na http://localhost:4450 (proces 24068, uruchomiony przez `bun x next dev`); w jego Chromie otwarta jest karta z tą stroną. Oceny właściciela leżą w `localStorage['tessera-review']` tej strony.
- `.worktrees/feat-display-elements` moja i nieużyta; `.worktrees/build-bun-1-5` i `stash@{0}` cudze.

## Reguły, które muszą przetrwać

- Wysyłka na GitHuba, pull request i merge tylko na wyraźne słowo właściciela; nie padło.
- Subagent w głównym folderze nie używa gita; kilku piszących naraz dostaje kopie robocze z `ship.py worktree`.
- Zapis plików tylko Write, Edit, `file-replace`; zapis z powłoki blokuje hook.
- Właściciel dostaje tylko warianty, które są poprawne; słabego wariantu się nie pokazuje.
- „Generale”, krótko, bez tabel; na końcu trzy liczby: zrobione, ocenione, przyjęte.

## Następny krok

1. Odebrać pięć raportów, napisać nową `docs/specification.md` (filary: co robi, dlaczego, reguły z liczbami, jak wygląda, strażnik; klocki; zgranie; karta każdego elementu; wydajność; oddanie).
2. Trzy niezależne recenzje i próba obalenia każdego standardu, poprawki, druga ocena; potem plan z trzema ocenami.

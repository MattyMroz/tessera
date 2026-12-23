# Archiwum: co gdzie leży

Stan na 2026-12-23. Właściciel odrzucił całą pracę z 21–23 grudnia: starą stronę, nową wersję, specyfikację i oba plany. Wszystko zostaje w gicie jako materiał do wersji 0.2. Tych gałęzi nikt nie rozwija.

Wszystkie gałęzie są na GitHubie od 2026-12-23. `main` ma stan z listopada i ten plik, a pull request nr 8 (`feat/slider`) jest otwarty. Ścieżki niżej dotyczą `feat/slider`, chyba że stoi przy nich inna gałąź.

## Wersje

- **Listopad, `93e7144`:** pierwsze elementy, w tym baton z okresu, w którym właściciel go przyjął. Do sprawdzenia: ikona w batonie bywała przesunięta w prawo, więc to też nie jest gotowy wzór.
- **Stara strona, `feat/slider`:** 87 elementów i cała strona, folder `apps/docs`. Baton przebudowany 21 grudnia (`794d98a`), inny niż listopadowy. Od niej zaczyna się wersja 0.2. Znane wady: elementy mają własne reguły zamiast wspólnych, różne wysokości i prędkości ruchu, zły ciemny tryb, wolna zmiana motywu, Safari i telefon niesprawdzone.
- **Nowa wersja, `feat/standards`:** 10 filarów, 18 klocków, 53 elementy ze 104, szkic strony w `apps/demo`. Odrzucona.

## Gałęzie nowej wersji

`feat/standards` ma w historii wszystkie gałęzie niżej, ale **nie ma w plikach** zmian, które do niej nie weszły. Po nie trzeba wejść na daną gałąź. Końcowego stanu żadnej z nich nikt nie przetestował.

- `feat/standards` (`2a6ebce`): całość. Niedokończone: 51 elementów (liście, Number field, Textarea, Combobox, pole daty, Sidebar i inne), strona, paski Progress i Meter wychodzą poza kartę w zbudowanej stronie, test `pillar-rows` czerwony.
- `feat/axes-rows` (`1b670ce`): Splitter, Tree, Table. Ostatnie zmiany niepołączone.
- `feat/axes-layers` (`78f7ab7`): Sheet, Toast, Carousel, miejsca okien.
- `feat/axes-signs` (`5eba9cd`): Code, Skeleton, Stepper, znaki i obrazy.
- `feat/axes-folders` (`40be4fb`): Tabs jako teczki, Toolbar, Calendar, Button group. Niesprawdzone wcięcie przy pierwszej zakładce w ciemnym trybie.
- `feat/contract` (`516559e`): wspólne testy wszystkich elementów. Ostatni przebieg w Chromium: 618 zielonych, 65 czerwonych; część czerwonych to luki testów.
- `feat/fix-values` (`1bc6871`): poprawki pól, formularzy i okien. Łączenie gałęzi urwane w połowie.
- `feat/fix-theme` (`9107bd4`): kierunek pisma, motyw, linki.
- `feat/fix-look` (`a996f1f`): 28 poprawek wyglądu, urwane w połowie.

## Inne gałęzie

- `build/bun-1-5` (`d7e2a87`): aktualizacja Bun i Next.js, praca spoza tej przebudowy.
- `feat/e2-foundation`, `feat/e3-motion`, `worktree-agent-a9f03d34eae780e80`: praca sprzed grudnia.
- `stash@{0}`: laboratorium odrzucone 4 listopada.

## Dokumenty

- `docs/specification.md`, `docs/structure.md`, `docs/plans/`: odrzucone. Nie są źródłem prawdy.
- `docs/reviews/`, `docs/decisions/owner.md`: słowa i decyzje właściciela. Nadal ważne.
- `docs/research/`: zebrane wzory i linki.
- `git show feat/standards:<ścieżka>`: dokumenty nowej wersji, w tym ostatni zapis stanu `docs/session-logs/2026-12-23-1218-library-merges.md`.

## Sesje

Zapisy leżą w `~/.claude/projects/c--Users-MattyMroz-Desktop-PROJECTS-tessera/<numer>.jsonl`. Daty są z zapisów. Tematu sesji oznaczonych „?” nikt nie sprawdził.

- `830dd584-267c-4e2e-827d-0940b9bed8c1`, 21–23 grudnia: stara strona, 87 elementów, specyfikacja i nowa wersja. **To ta sesja odpowiada za odrzuconą pracę.** Około 6,3 miliarda tokenów, z tego 5,3 miliarda subagenci.
- `84377e75-e0af-4219-9928-beeb156ecd51`, 2–16 listopada: główna sesja listopadowa (245 MB).
- `ba3bda92-8764-4009-bd16-88e31a109271`, 9 listopada: ?
- `8aaf5d4f-a345-4b61-9a76-6aca2c1adcd3`, 9 listopada: ?
- `3516cf15-fda2-4bd1-a979-29763e7a0c2f`, 9–16 listopada: ?
- `7e53bc58-b687-4ce2-829d-27b3a3cd3c0f`, 14 grudnia: ?
- `a7550d07-71e0-4a7b-bbdd-aebd6b21579a`, 14 grudnia: ?
- `ffa0f5bd-8d58-4ead-9d72-cdab99955911`, 14 grudnia: ?

Subagenci nowej wersji, uruchomieni przez `830dd584`, zatrzymani 23 grudnia (zapisy w folderze tej sesji):

- `ad1982a0faf771260`: `feat/axes-rows`
- `ae27076a7d8f463a0`: `feat/axes-layers`
- `aa8edb506cf07ce09`: `feat/axes-signs`
- `a28a148a96d5b10b9`: `feat/axes-folders`
- `ab96d49b5b4a5106b`: `feat/contract`
- `a5da192d81d3f7f5c`: `feat/fix-values`
- `a21284b3dee85b264`: `feat/fix-theme`
- `a8168ec9741f99871`: `feat/fix-look`

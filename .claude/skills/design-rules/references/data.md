# Tabela, liczby i wykres

Czytasz, gdy ekran pokazuje tabelę, listę z liczbami, licznik, postęp albo wykres. Zasady z `SKILL.md` obowiązują dalej.

## Który element

- **Te same fakty o wielu rzeczach, do porównania:** `Table`. **Nazwy i wartości jednej rzeczy:** `Table` z nagłówkami z boku (`scope="row"`), czytelna też na telefonie.
- **Każda rzecz otwierana osobno:** lista `Card` z `href`. **Rzeczy na poziomach:** `Tree`. Wiersz `Table` nie ma hovera ani wyboru.
- **Dużo wierszy:** `Pagination`, gdy ktoś wraca w to samo miejsce; doładowanie przy przewijaniu, gdy nikt nie czyta do końca.

## Kolumny

- **Pierwsza kolumna nazywa wiersz, druga niesie to, po co się tu przychodzi, działania są ostatnie.** W wąskim oknie widać tylko początek.
- **Liczby idą do prawej, z tą samą dokładnością i jednostką:** `numeric` na `TableHeader` i `TableCell`. Numer, który tylko nazywa (faktura, rozdział), zostaje po lewej.
- **Kolejne tabele o tych samych kolumnach mają je w tych samych miejscach.** Szerokość kolumn liczy treść, więc zamiast kilku tabel bierzesz jedną z wierszami, które nazywają grupy.
- **Wiersze mają porządek, który odpowiada na pytanie ekranu:** najnowsze, największe, alfabet.
- **Za szeroka tabela** przewija się w swojej ramce, nie cała strona. Tessera: ramka, pasek i strzałki.

## Stan

- **`Badge size="sm" dot` ze słowem.** Jedno słowo ma jeden ton na wszystkich ekranach: `warning` w toku, `success` gotowe, `info` krok pośredni, `neutral` nie zaczęte, `danger` błąd.
- **Słowo i barwa mówią to samo,** bo sprzeczne czyta się wolniej.
- **Gdy prawie każdy wiersz ma ten sam dobry stan,** zostaje neutralny, a kolor dostają wyjątki.

## Liczniki i postęp

- **Do 4 rzeczy widać bez liczenia.** Powyżej podajesz liczbę: „+3” na końcu `AvatarGroup`, „3 of 8” przy `Progress segments`.
- **Licznik, który tylko woła o uwagę, kończy się na „9+”.** Liczba, na której ktoś coś opiera, jest dokładna.
- **Każdy wskaźnik ma widoczną nazwę, a jedna sprawa jeden wskaźnik.** `ProgressRing` bez napisu zostawiasz małym miejscom, a kilka wartości porównujesz w `Progress`, bo długość czyta się łatwiej niż kąt.

## Wykres

Tessera nie ma elementu wykresu: zgłaszasz brak i nie rysujesz go stylem na ekranie. Kształt wybierasz tak:

- **porównanie:** słupki od wspólnej linii, posortowane, z wartością przy słupku zamiast legendy;
- **część całości:** koło tylko wtedy, gdy jeden kawałek wyraźnie dominuje, a wszystkich jest najwyżej 5; pierścień ma tę samą wadę;
- **kategorie:** najwyżej 5 naraz, reszta zebrana w jedną, każda z nazwą obok barwy.

Kolory wykresu to sprawa skilla wykresów, gdy host go ma.

## Pytania kontrolne

1. Czy liczby w kolumnie da się porównać wzrokiem?
2. Czy stan jest słowem, a ton zgadza się z jego znaczeniem?
3. Czy w wąskim oknie widać kolumnę, po którą się tu przychodzi?
4. Czy każda liczba i każdy wskaźnik mają widoczną nazwę i jednostkę?

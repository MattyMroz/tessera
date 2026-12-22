# Publiczna strona internetowa

Czytasz, gdy ekran jest stroną WWW, którą ktoś otwiera pierwszy raz. Zasady z `SKILL.md` obowiązują dalej.

## Pierwszy ekran

- **Mówi trzy rzeczy:** co to jest (`Heading variant="hero"`, raz na witrynę), po co (`Text variant="lead"`, do 3 linii) i co teraz zrobić (`solid`, obok najwyżej jeden `outline`, oba `size="xl"`).
- **Pustka robi z tego najważniejszą rzecz:** 64 do 160 px nad i pod, na telefonie mniej.
- **Wszystko poniżej jest cichsze.** Osadzony przykład produktu nie ma własnego `solid`, który widać razem z głównym.

## Sekcje

- **Jedna sekcja mówi jedną rzecz i ma `Heading`.** Między sekcjami `gap-16` albo więcej, w środku `gap-card` do `gap-6`.
- **Sekcję do czytania składasz od lewej;** na środku zostaje krótki napis.
- **Nawigacja ma 5 do 7 pozycji** w tej samej kolejności na każdej stronie, a logo prowadzi na początek.
- **Kolorowe paski u góry i ramki z prawej ludzie omijają jak reklamę,** więc ważna wiadomość stoi w toku treści.
- **`<title>` nazywa stronę i witrynę,** a napis linku mówi, dokąd prowadzi, także wyrwany ze zdania.

## Obrazy

- **Obraz pokazuje to, o czym mówi tekst obok.** Ładny, ale nie na temat, osłabia pamięć treści.
- **W jednym rzędzie jest jeden format,** na przykład `aspect-video` z `object-cover`. Kadr człowieka nie kończy się na szyi ani na stawie.
- **Tekst nie jest częścią obrazu.** `alt` przekazuje to samo co obraz, a przy ozdobie jest pusty.
- **Dookoła logo zostaje pustka co najmniej wysokości znaku;** w małym miejscu stoi sam znak.

## Ceny i zgody

- **Plany mają te same wiersze w tej samej kolejności, a wyróżniony jest jeden.**
- **Bez planu-wabika, sztucznej pilności i losowej nagrody:** baza designparser opisuje te mechanizmy, ale to manipulacja, nie hierarchia.
- **Zgoda na ciasteczka i reklamy zaczyna odznaczona.**

## Ruch

Wejść sekcji przy przewijaniu nie dodajesz sam: to możliwa opcja części Tessery (W16), której jeszcze nie ma. Paralaksa i samoczynna karuzela odpadają, a wideo dłuższe niż 5 s ma pauzę.

## Pytania kontrolne

1. Czy po kilku sekundach wiadomo, co to jest i co kliknąć?
2. Czy pierwszy ekran ma jeden `solid`, także razem z osadzonym przykładem?
3. Czy każda sekcja mówi jedną rzecz i zaczyna się nagłówkiem?
4. Czy obraz mówi to samo, co tekst obok?

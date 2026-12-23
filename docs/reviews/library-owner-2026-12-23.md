---
kind: review
status: in-progress
updated: 2026-12-23
---

# Przegląd właściciela na żywo, runda 3: 2026-12-23

Trzecia runda po [drugiej](library-owner-2026-12-22.md). Werdykt: **elementy w obecnej postaci są odrzucone**, biblioteka powstaje od nowa na filarach. Stan: `[ ]` do zrobienia, `[~]` w toku, `[x]` zrobione i sprawdzone.

## Oceny ze strony Review (odczytane z przeglądarki właściciela)

- Button: wybrany wariant A (Solid). Progress: wybrany wariant D (Segments). Field: „Needs work”, bez uwagi.
- Ustawienia, w których właściciel ogląda bibliotekę: tryb jasny, akcent żółty, szarość `k1`, rogi `full`, krzywa `squircle`, gęstość `compact`, rozmiar `md`, sliding `stretch`.

## Uwagi przed pytaniami

- [ ] „One się tak trochę nie zgrywają razem, co nie? I to jest problem.”
- [ ] „Mamy ten sliding góra-dół i to jest inna szybkość niż sliding góra-dół w liście rozwijanej. […] To jest śmieszne.” Pomiar: 120, 200, 280 i 320 ms dla tego samego ruchu.
- [ ] „Paddingi są źle zrobione.”
- [ ] „Jeżeli baton jest źle zrobiony, to wszystko jest źle zrobione.”
- [ ] Logo: „żadne z tych nie podoba. […] bardziej wyrafinowane logo. […] logo ma być częścią nazwy tessera”.
- [ ] Kolor: „White jest, myślę, że poprawnie zrobiony. Dark mi się nie podoba […] jest trochę dziwne”.
- Layout: „mam jeszcze parę kwestii, które chciałbym omówić” (nie padły).

## Odpowiedzi na pytania Q1–Q5

- **Q1, pierwsza aplikacja:** „Nie obchodzi cię, co jest pierwszą aplikacją, obchodzi cię, jak to wygląda i czy komponenty są wszystkie poprawnie zrobione.” Skutek: wielkość wynika z wyglądu i zgrania, nie z pierwszego konsumenta.
- **Q2, równa wysokość:** „Powinny być praktycznie równe, ale to nie oznacza, że powinny być małe. […] Wielkościowo powinno być takie, jak jest updates daily […] większe te inputy tekstowe. A switche powinny być też takie większe. […] trzeba ustandaryzować to.” Skutek: jedna wspólna wysokość kontrolek, domyślnie 32 px (tyle ma przełącznik „Daily / Weekly” na próbce `tmp/quest/equal-heights.png`, strona „Dziś”); pola, listy rozwijane, batony i przełączniki rosną do niej.
- **Q3, paddingi:** „Ten filar nie ma być tylko do paddingów. Ma się dostosować do tego, jak te elementy ze sobą współgrają. […] Nie może być, że jeden baton jest większy, drugi jest mniejszy. One mają ze sobą współgrać.” Skutek: zgranie elementów (wysokość, linia tekstu, odstęp, róg) jest częścią filarów, nie osobną poprawką elementu.
- **Q4, logo:** „To może być logotyp, nie wiem. To twoja praca kreatywna, nie moja.” Skutek: kierunek wybiera prowadzący.
- **Q5, rodziny:** „No tak, rodziny, o to nam cały czas chodziło. Że piszemy jakieś coś i ten coś jest ustandaryzowany. Że drugi raz nie wymyślamy tej rzeczy. Ona jest po prostu raz zrobiona, ale jest zrobiona dobrze. Potem można ją kopiować i ona wpisuje się w standardy wszystkich.”

## Polecenie

Dosłownie, w kolejności wypowiedzi:

1. „Wszystkie elementy są do [wyrzucenia]. Kazałem ci budować na filarach. […] Wszystkie elementy mają być zrobione na filarach. Masz to usystematyzować, [wyrzucić] każdą rzecz, która jest nadmierna. Nie akceptuję tego.”
2. „Masz na początku po pierwsze zrobić plan, ustandaryzować wszystkie standardy, spisać specyfikację, każdy standard opisać, co robi, dlaczego robi, jak powinien wyglądać, spisać to wszystko.”
3. „Potem zrobić z tego recenzję z tego spisu. Kolejna rzecz, zrobić burzę mózgów i próbować obalić każdy element. Kolejna rzecz, ocena przez subagentów.”
4. „Dopiero wtedy, gdy specyfikacja będzie zrobiona, będą spisane wszystkie rzeczy, co chcemy osiągnąć, robisz plan. Plan ma być 3 razy oceniony i potem ten plan wykonujesz przez armię subagentów i robisz jeden element po kolei, iteracyjnie, aż będzie tak wypieszczony, że jego duplikacja będzie zrobiona.”
5. „Ja chcę mieć jak najmniejszy udział w to, co oznacza, że gdy coś oddajesz, uważasz, że to jest na tyle dobre, że człowiek może na to spojrzeć i powiedzieć, że jest dobre.”
6. „Jeżeli uważasz, że coś […] ma warianty i oba warianty są poprawne, dajesz mi 2 warianty lub więcej. Jeżeli uważasz, że dany wariant jest niepoprawny, nie pokazujesz mi go. Jeżeli pokażesz mi coś, co nie jest poprawne, wytknę ci to i każę ci [przepisać] dany element od nowa.”
7. „Iteruj tak, aż zrobisz wszystkie 80 parę elementów podstawowych i wszystkie filary. Masz całą noc i cały czas świata.”
8. „Chciałbym, żebyś zrobił poprawną tesserę […] która będzie szybka, będzie zoptymalizowana, będzie ładnie wyglądała oraz każdy element będzie częścią większej całości i będzie podlegał tym samym zasadom, co oznacza, że budowanie w takim gronie będzie prostą igraszką.”

## Po obejrzeniu szkicu ciemnego ekranu (`tmp/spec/target-dark.png`)

- „Dark mode to jest kompletna katastrofa. Nie wymyślaj tego samoistnie, tylko szukaj w internecie, jak powinno to wyglądać. […] Tryb jasny może już jeszcze być, ale tryb ciemny jest całkowicie w 100% brzydki.” Skutek: ciemny tryb bierze się z wartości i zrzutów uznanych produktów, nie z pomysłu prowadzącego.
- „To, co zrobiłeś w tej tesserze, jest w 100% błędne, bo po pierwsze nie opiera się na matematyce, po drugie nie opiera się na filarach, po trzecie nie opiera się na tych, co zbudowaliśmy i na masterplanie […] zamiast zrobić jedną rzecz porządnie, to zacząłeś robić 300 beznadziejnie. Nie akceptuję tego po prostu.”
- „Robisz każdy element po kolei, aż będzie dopieszczone tak, że będę w stanie […] to pokazać.” Skutek: następny element zaczyna się dopiero po dopracowaniu poprzedniego; wielu wykonawców pracuje nad jednym elementem, nie jeden wykonawca nad dziesięcioma.

## Sprostowanie właściciela

- Prowadzący napisał, że wraca do filarów i sześciu przepisów przyjętych 1 listopada. Odpowiedź: „Nie, nie wracasz. Robisz filary od nowa i na podstawie nich budujesz to, co ma być poprawnie zbudowane. […] nie interpretuj moich słów inaczej niż ja to ci mówię.” Skutek: filary powstają od zera, a elementy dopiero na nich. Stare filary i przepisy są najwyżej materiałem do porównania, nie podstawą.

## Demo i struktura folderów

- „Twoim zadaniem jest zrobienie kompletnej demo tessery, która będzie odporna na wszelkie błędy. Elementy będą matematycznie wyliczane, a specyfika tego problemu będzie poprawnie rozwiązana. Wymyśl, jaka ma być struktura folderowa, jak to ma wyglądać, gdzie są filary, gdzie są komponenty, jak ma wyglądać wszystko.” Skutek: sekcje „Struktura folderów”, „Odporność na błędy” i „Demo” w `docs/specification.md`.

## Cel na noc (`/goal`)

- „Nie wracaj do mnie, dopóki nie stworzysz poprawnych filarów i na podstawie tych filarów nie zrobisz kolejnych elementów, wszystkich elementów, wszystkie elementy mają być [zrobione] poprawne. I mają mieć jedno źródło prawdy. Jeżeli są dwa źródła prawdy, oznacza to, że cała tessera jest błędnie zrobiona. Nie akceptuję tego. Testy mają być poprawnie zrobione […] Iterujesz przez całą noc, aż dozrobisz tesserę jednolitym monolitem, które opiera się na filarach.”
- „Masz zrobić wszystkie komponenty, które istnieją teraz, ale masz zrobić, żeby one wszystkie były spójne i poddawały się tym samym zasadom w każdej sytuacji, w każdej rozdzielczości, w każdym wszystkim. Po prostu za każdym razem ma być przewidywalny wynik. Czy to jest zaokrąglenie, czy to jest matematyka, czy to jest kolory, tło itd. […] Masz robić jeden styl kolorystyczny, jeden styl ruchu, jeden styl [wszystkich] rzeczy itd.”

Skutek:

- Zostaje wszystkie 87 istniejących elementów; żaden nie znika, a te, które robiły to samo, dzielą jeden kod.
- Każda liczba, opis i lista stoi raz. Skrypt, strona i testy czytają ją ze źródła.
- Jeden styl koloru (jedna szarość, jeden jasny, jeden ciemny) i jeden styl ruchu (jeden sliding, który da się tylko wyłączyć). Akcenty zostają jako wybór wartości, bo właściciel chciał wielu kolorów (22.12).
- Prowadzący nie wraca z pytaniami ani szkicami; wraca z gotową całością.

## Obalanie do skutku i TypeScript od nowa

- „Specyfikacja ma być obalona przez osobnego agenta i masz tak obalać ją, aż […] będzie idealna, nie będzie czego […] obalać. Potem możesz pisać plan.” Skutek: rundy obalania z nowym, niezależnym agentem, aż runda nie znajdzie nic, co łamie cel albo kosztuje. Plan powstaje dopiero po takiej rundzie.
- „Masz kompletną strukturę folderową wymyśleć, jak to ma wyglądać i przepisać każdy element TypeScripta, żeby wyglądał według najlepszych zasad TypeScriptowych. Wszystko tam ma być w 100% poprawne, pisane super, bez żadnych komentarzy, nie obchodzą mnie komentarze.” Skutek: każdy plik `.ts` i `.tsx` powstaje od nowa, bez żadnego komentarza, także bez nagłówków części pliku.
- „Chcę, żeby ta seria była piękna, chcę, żeby to było wzorowane na wszystkich filarach i chcę, żeby to miało najlepsze możliwe, wszystkie elementy, które są możliwe w UI.” Skutek: lista elementów obejmuje wszystko, co mają najlepsze biblioteki, a nie tylko to, co istnieje dziś.

## Jedna całość

- „Masz się wzorować na zasadach, które [są] poprawnie zrobione, czyli wszystko ma ze sobą się spinać […] Wszystko ma mieć jedno źródło prawdy lub mieć odpowiednie standardy […] Chodzi o to, że wszystko ma tworzyć tak naprawdę całość.” Skutek: pierwsza zasada specyfikacji i sekcja „Jedno źródło prawdy”.

## Logo: dwadzieścia wariantów

- „Możesz zaproponować mi tak 20 różnych wariantów. Nie jeden. Agent ma się tym zająć. Ma zrobić taki […] super kreatywny. Nie patrz na nic. Wejdź po prostu na Pinterest, [znajdź] fajne logotypy, zrób to pomysłem z jajem.” Skutek: osobny agent, najpierw oglądanie prawdziwych znaków, potem 20 różnych pomysłów na jednej planszy.
- „Tak jak panele [mangi]. Taka terakota. [Tessera] to jest taka terakota, która się układa w ładną mozaikę, to znaczy to, że musimy […] do tego nawiązywać.” Skutek: znak nawiązuje do kafelka, mozaiki albo paneli mangi.
- „Jak nie wiesz, jak robić kreatywne logotypy, to niech agent na początku sobie zrobi [rozpoznanie], jak podchodzić do tej kreatywnej rzeczy.”

## Co z tego wynika dla pracy

- Kolejność jest poleceniem: specyfikacja → recenzja → próba obalenia → ocena subagentów → plan → trzy oceny planu → wzorzec → powielenie. Żaden etap nie rusza przed zamknięciem poprzedniego.
- Reguła U10 z 21.12 („element, którego wygląd się nie składa, ma własny przepis”) jest przyczyną rozjazdu i przestaje obowiązywać: z 6 wspólnych przepisów zrobiło się 68, z tego 62 własne.
- Właściciel jest nieobecny przez noc. Decyzje odwracalne podejmuje prowadzący i zapisuje z powodem; na GitHuba nic nie wychodzi, bo słowo na wysyłkę nie padło.

# Formularz i ustawienia

Czytasz, gdy na ekranie jest choć jedno pole do wypełnienia albo ustawienie do zmiany. Zasady z `SKILL.md` obowiązują dalej.

## Który element przyjmuje odpowiedź

- **Dwa stany:** `Switch`, gdy działa od razu; `Checkbox`, gdy czeka na wysłanie albo jest zgodą.
- **Jedna z kilku:** do 5 krótkich `ToggleGroup`; do 6, które trzeba porównać albo opisać, `Radio`; więcej `Select`; od około 10 nazw, które człowiek zna, `Combobox`.
- **Kilka naraz:** `CheckboxGroup`.
- **Liczba:** dokładna to `NumberField`; przybliżona, gdy liczy się miejsce w zakresie, to `Slider`. Cyfry, które nie są ilością (telefon, kod), idą do `Input`.
- **Tekst:** do jednego zdania `Input`, dłuższy `Textarea`. **Kolor** z krótkiego zestawu: `Swatch`.

## Nazwa, opis i błąd

- **Nazwę pola widać cały czas:** `FieldLabel`. `placeholder` pokazuje tylko przykład formatu, bo po pierwszej literze już go nie ma.
- **Wymaganie, którego nie da się zgadnąć, stoi przed błędem:** `FieldDescription` z formatem, jednostką albo skutkiem.
- **Błąd stoi pod swoim polem i mówi, jak go naprawić.** Tessera: obrys, ogłoszenie i powiązanie z polem. Ty: własny tekst w `FieldError`, bo bez niego przeglądarka wstawia swój, w swoim języku. Błąd pola nie idzie do `Toast`.
- **Sprawdzanie po wyjściu z pola jest domyślne.** Na `validationMode="onChange"` zmieniasz je tylko tam, gdzie wynik pomaga pisać.
- **Limit długości** to `limit` w `Textarea`: licznik ostrzega, a wklejony tekst nie znika.

## Kolejność i grupy

- **3 do 5 pól w grupie, każda grupa z nagłówkiem,** od najczęściej zmienianych do rzadkich.
- **O to samo pytasz raz.** Imię, e-mail, adres i hasło dostają `autoComplete`, a wklejania nie blokujesz.
- **Wartość początkowa to wybór, który większość i tak zrobi.** Zgoda, powiadomienia i płatny dodatek zaczynają wyłączone.
- **Pola zapisywane razem stoją w jednej `Card`.** Tessera: układa je w dwie kolumny o wspólnych liniach. Ty: inna treść takiej karty idzie do nagłówka albo akcji.
- **Rzadkie opcje chowasz w `Accordion`,** nigdy pole wymagane.

## Wysłanie

- **Jeden `solid` na końcu, z czasownikiem i rzeczą** („Create project”), a przed nim ciche „Cancel”.
- **Ustawienie działa od razu albo czeka na „Save”.** W jednej grupie wybierasz jeden sposób.
- **`busy` od kliknięcia do odpowiedzi** blokuje drugie wysłanie i trzyma szerokość przycisku.
- **Po sukcesie widać wynik, a po błędzie formularz zostaje z tym, co wpisano.**
- **Długi formularz i kilka kroków dostają własną stronę,** nie `Dialog`.
- **Logowanie** działa z menedżerem haseł i nie zależy od samej zagadki.

## Ekran ustawień

Decyzja właściciela: bez wysp, jedna wyśrodkowana i luźna kolumna. Sekcje mają `Heading`, a kontrolka stoi po prawej swojej nazwy (robi to `Field` od 400 px szerokości).

## Pytania kontrolne

1. Czy każde wypełnione pole nadal ma widoczną nazwę?
2. Czy z każdego błędu wiadomo, co wpisać?
3. Czy element pasuje do liczby opcji?
4. Czy widać, kiedy zmiana zaczyna działać?
5. Czy żadna zgoda nie jest zaznaczona z góry?

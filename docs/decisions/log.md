# Dziennik decyzji prowadzącego

Decyzje techniczne, których powodu nie wyraża kod. Zasady biblioteki stoją w `docs/specification.md`, a decyzje właściciela w `docs/decisions/owner.md`; tu trafia to, czego nie ma w żadnym z nich: co wybrano, dlaczego, co odpadło, dowód.

## 2026-12-23

- **Slider ma własny kod zamiast Base UI.** Base UI ustawia wypełnienie i uchwyt przez `width` i `inset-inline-start`, więc ruch po kliknięciu animowałby rozmiar. Dowód: kod `@base-ui/react` 1.10.0 i żywy komponent (`tmp/spec/round2-dry-run.md`).
- **Ciągnięcie liczby w Number field jest własne.** `ScrubArea` z Base UI wokół pola odbiera klik w tekst: kursor staje na początku, nie w miejscu kliknięcia. Dowód: pomiar w Chromium i WebKit, tamże.
- **Klocek i miejsce to dwa znaczniki.** Na jednym zmienne `--ts-own-*` i `--ts-place-*` wskazują na siebie nawzajem i wymiary przepadają. Dowód: prototyp, `tmp/spec/refute-build.md`.
- **Strona testowa bez Next.** Jeden mały serwer Buna składa wszystkie przykłady ze źródeł w pół sekundy; 152 testy w dwóch przeglądarkach trwają 18 s, a stara droga czekała na budowę 38 s przed pierwszym testem. Next sprawdza jeden test: każda strona się otwiera.
- **Skala ekranu w testach** idzie przez `--force-device-scale-factor` i `viewport: null`, bo `deviceScaleFactor` w Playwright liczy układ przy 100 % i tylko powiększa obraz.
- **Tailwind znika z demo i z wymaganych zależności.** Odstępy i układ robi klocek `group`, więc klasy układu nie mają już zadania.

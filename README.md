# Sztuka palenia żywic
Statyczna strona HTML/CSS/JavaScript bez frameworków. Otwórz plik index.html dwuklikiem. Nie trzeba instalować zależności ani uruchamiać serwera. Opcjonalnie można uruchomić lokalny serwer:

```sh
python3 -m http.server 8000 --directory .
```

Otwórz http://localhost:8000. Skrypty są rozdzielone na pliki i ładowane z defer, bez importów ES; działają także z file://. Treść wszystkich kroków jest zapisana bezpośrednio w HTML.
- index.html: struktura i treści
- css/base.css: typografia, zmienne i reset
- css/layout.css: responsywny układ
- css/components.css: komponenty
- css/motion.css: animacje i ograniczenie ruchu
- js/app.js: kompozycja
- assets/: ikony z maila i ilustracje
Treść adaptowano z widocznych fragmentów listu Sacrasoul. Dodano humor oraz uściślono bezpieczeństwo.

## Podgląd czynności
- js/photos.js: dane zdjęć, źródła i opisy.
- js/photo-modal.js: dialog, nawigacja, obsługa klawiatury.
- css/modal.css: układ i responsywność dialogu.
Zdjęcia 1, 2 i 4 pochodzą z [poradnika only-goods.de](https://www.only-goods.de/raeucherwerk/weihrauch/raeucherkohle-anleitung). Wizualizacje dawkowania i gaszenia są wygenerowane.

## Kolejna wersja projektu
Układ redakcyjny: masthead, ilustracja i spis treści, ciągły tekst instrukcji z podglądami.
Fonty Bodoni Moda i DM Sans są przechowywane lokalnie z licencjami OFL.
Wspólna ilustracja: Pszczółka, spaniel i Snoop Dogg. Moduł navigation.js obsługuje podświetlenie spisu treści.
Inspiracja: kompozycja redakcyjna i siatka z projektów wyróżnionych przez Awwwards, w tym Grids (Obys), bez kopiowania układu.

## Jak uruchomić

1. Rozpakować cały folder.
2. Otworzyć plik `index.html` w przeglądarce.

W folderze `bez-wzorcow` jest ten sam sklep napisany bez wzorców, żeby można było porównać kod.

## Gdzie są wzorce

| Wzorzec | Plik | Do czego służy w sklepie |
| --- | --- | --- |
| Strategy | `js/dostawa.js` | różne sposoby liczenia kosztu dostawy |
| Observer | `js/zamowienie.js` | reakcje na zmianę statusu zamówienia |
| Factory Method | `js/powiadomienia.js` | tworzenie wiadomości e-mail i SMS |
| Adapter | `js/platnosc.js` | dopasowanie zewnętrznego API płatności |
| Facade | `js/sklep.js` | złożenie zamówienia jedną metodą |
| Singleton | `js/konfiguracja.js` | wspólne ustawienia sklepu |

Pozostałe pliki: `js/strona.js` (obsługa strony), `js/wspolne.js` (produkty i funkcje pomocnicze), `js/api-platnosci.js` (udawane API płatności).

## Co sprawdzić

- Zmienić sposób dostawy albo produkt - zmienia się koszt dostawy (Strategy).
- Kliknąć "Zamawiam" - w dzienniku widać, które wzorce zadziałały.
- Odznaczyć SMS i złożyć drugie zamówienie - obserwatorów jest mniej (Observer).
- Kliknąć "Zmień status" - klient dostaje e-mail i SMS (Observer, Factory Method).
- Zamówić 2 krzesła - kwota przekracza limit 1000 zł, płatność jest odrzucona, a towar wraca do magazynu (Facade).

Płatności i wiadomości są udawane, a zamówienia znikają po odświeżeniu strony.

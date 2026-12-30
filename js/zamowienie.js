// Wzorzec Observer
// Zamówienie po zmianie statusu powiadamia wszystkich obserwatorów z listy.
// Nie wie, kim są - każdy z nich ma po prostu metodę aktualizuj().

class Zamowienie {
  constructor(dane) {
    this.produkt = dane.produkt;
    this.ilosc = dane.ilosc;
    this.dostawa = dane.dostawa;
    this.email = dane.email;
    this.telefon = dane.telefon;
    this.numer = 0;
    this.status = "nowe";
    this.obserwatorzy = [];
  }

  kosztDostawy() {
    const wartosc = this.produkt.cena * this.ilosc;
    if (wartosc >= Konfiguracja.pobierz().darmowaDostawaOd) {
      return 0;
    }
    const waga = this.produkt.waga * this.ilosc;
    return this.dostawa.koszt(waga);
  }

  razem() {
    return this.produkt.cena * this.ilosc + this.kosztDostawy();
  }

  dodajObserwatora(obserwator) {
    this.obserwatorzy.push(obserwator);
  }

  zmienStatus(status) {
    this.status = status;
    wypisz("Observer: status \"" + status + "\", liczba obserwatorów: " + this.obserwatorzy.length);

    for (const obserwator of this.obserwatorzy) {
      obserwator.aktualizuj(this);
    }
  }
}

// Statystyki też są obserwatorem
class Statystyki {
  liczba = 0;
  suma = 0;

  aktualizuj(zamowienie) {
    if (zamowienie.status === "przyjęte") {
      this.liczba++;
      this.suma += zamowienie.razem();
      wypisz("Statystyki: zamówień " + this.liczba + ", sprzedaż " + cena(this.suma));
    }
  }
}

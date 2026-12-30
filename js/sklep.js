// Wzorzec Facade
// Strona wywołuje tylko zlozZamowienie(), a klasa Sklep zajmuje się resztą.

class Magazyn {
  wydaj(zamowienie) {
    if (zamowienie.produkt.sztuk < zamowienie.ilosc) {
      return false;
    }
    zamowienie.produkt.sztuk -= zamowienie.ilosc;
    return true;
  }

  oddaj(zamowienie) {
    zamowienie.produkt.sztuk += zamowienie.ilosc;
  }
}

class Sklep {
  constructor() {
    this.magazyn = new Magazyn();
    this.platnosc = new AdapterPlatnosci(new ApiPlatnosci());
    this.statystyki = new Statystyki();
    this.zamowienia = [];
  }

  zlozZamowienie(zamowienie) {
    if (!this.magazyn.wydaj(zamowienie)) {
      return "Brak towaru w magazynie";
    }

    zamowienie.numer = this.zamowienia.length + 1;
    const kwota = zamowienie.razem();
    if (!this.platnosc.zaplac(zamowienie.numer, kwota)) {
      this.magazyn.oddaj(zamowienie);
      return "Płatność odrzucona";
    }

    this.zamowienia.push(zamowienie);
    zamowienie.dodajObserwatora(this.statystyki);
    zamowienie.zmienStatus("przyjęte");
    return "Zamówienie przyjęte";
  }
}

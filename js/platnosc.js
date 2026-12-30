// Wzorzec Adapter
// Sklep używa metody zaplac(), a adapter zamienia ją na wywołanie zewnętrznego API.

class AdapterPlatnosci {
  constructor(api) {
    this.api = api;
  }

  zaplac(numer, kwota) {
    const grosze = Math.round(kwota * 100);
    wypisz("Adapter: " + cena(kwota) + " zamienione na " + grosze + " gr");
    const odpowiedz = this.api.makePayment({
      order_id: numer,
      amount: grosze
    });
    return odpowiedz.status === "OK";
  }
}

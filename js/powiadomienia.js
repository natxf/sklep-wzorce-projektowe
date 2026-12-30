// Wzorzec Factory Method
// Powiadamiacz wie, jak wysłać wiadomość, a podklasa decyduje, jaka to będzie wiadomość.

class Email {
  constructor(zamowienie) {
    this.odbiorca = zamowienie.email;
    this.tresc = "Dzień dobry! Zamówienie nr " + zamowienie.numer +
      " ma status: " + zamowienie.status;
  }
}

class Sms {
  constructor(zamowienie) {
    this.odbiorca = zamowienie.telefon;
    this.tresc = "Zam. " + zamowienie.numer + ": " + zamowienie.status;
  }
}

class Powiadamiacz {
  // metoda wytwórcza, każda podklasa ma swoją wersję
  utworzWiadomosc(zamowienie) {
    throw new Error("Podklasa musi mieć tę metodę");
  }

  // wspólna wysyłka dla wszystkich podklas
  aktualizuj(zamowienie) {
    const wiadomosc = this.utworzWiadomosc(zamowienie);
    wypisz("Factory Method: " + wiadomosc.odbiorca +
      " - " + wiadomosc.tresc);
  }
}

class PowiadamiaczEmail extends Powiadamiacz {
  utworzWiadomosc(zamowienie) {
    return new Email(zamowienie);
  }
}

class PowiadamiaczSms extends Powiadamiacz {
  utworzWiadomosc(zamowienie) {
    return new Sms(zamowienie);
  }
}

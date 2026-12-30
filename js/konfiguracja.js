// Wzorzec Singleton
// Cała aplikacja korzysta z jednego obiektu z ustawieniami.

class Konfiguracja {
  static instancja = null;

  constructor() {
    this.darmowaDostawaOd = 300;
  }

  static pobierz() {
    if (Konfiguracja.instancja === null) {
      Konfiguracja.instancja = new Konfiguracja();
    }
    return Konfiguracja.instancja;
  }
}

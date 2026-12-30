// Wzorzec Strategy
// Każdy sposób dostawy to osobna klasa z tymi samymi polami i metodą koszt().

class Kurier {
  nazwa = "Kurier";
  czas = "1 dzień";

  koszt(waga) {
    return waga > 10 ? 24.99 : 14.99;
  }
}

class AutomatPaczkowy {
  nazwa = "Automat paczkowy";
  czas = "2 dni";

  koszt(waga) {
    return 11.99;
  }
}

class OdbiorOsobisty {
  nazwa = "Odbiór osobisty";
  czas = "dzisiaj";

  koszt(waga) {
    return 0;
  }
}

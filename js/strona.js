// Obsługa strony: formularz, tabela zamówień i przyciski

const sklep = new Sklep();
const dostawy = [new Kurier(), new AutomatPaczkowy(), new OdbiorOsobisty()];
const statusy = ["przyjęte", "wysłane", "dostarczone"];

const formularz = document.getElementById("formularz");
const listaProduktow = document.getElementById("produkt");
const listaDostaw = document.getElementById("dostawa");

for (const produkt of produkty) {
  listaProduktow.add(new Option(produkt.nazwa + " - " + cena(produkt.cena)));
}
for (const dostawa of dostawy) {
  listaDostaw.add(new Option(dostawa.nazwa));
}
document.getElementById("info").textContent =
  "Darmowa dostawa od " + cena(Konfiguracja.pobierz().darmowaDostawaOd);

function zamowienieZFormularza() {
  return new Zamowienie({
    produkt: produkty[listaProduktow.selectedIndex],
    ilosc: Number(document.getElementById("ilosc").value),
    dostawa: dostawy[listaDostaw.selectedIndex],
    email: document.getElementById("email").value,
    telefon: document.getElementById("telefon").value
  });
}

function pokazPodsumowanie() {
  const zamowienie = zamowienieZFormularza();
  document.getElementById("podsumowanie").textContent =
    "Dostawa: " + cena(zamowienie.kosztDostawy()) +
    " (" + zamowienie.dostawa.czas + "), razem: " + cena(zamowienie.razem()) +
    ", w magazynie: " + zamowienie.produkt.sztuk;
}

function pokazZamowienia() {
  const tabela = document.getElementById("zamowienia");
  tabela.innerHTML = "";

  for (const zamowienie of sklep.zamowienia) {
    const wiersz = tabela.insertRow();
    wiersz.insertCell().textContent = zamowienie.numer;
    wiersz.insertCell().textContent = zamowienie.produkt.nazwa + " x " + zamowienie.ilosc;
    wiersz.insertCell().textContent = cena(zamowienie.razem());
    wiersz.insertCell().textContent = zamowienie.status;

    const przycisk = document.createElement("button");
    przycisk.textContent = "Zmień status";
    przycisk.disabled = zamowienie.status === "dostarczone";
    przycisk.onclick = function () {
      const nastepny = statusy[statusy.indexOf(zamowienie.status) + 1];
      zamowienie.zmienStatus(nastepny);
      pokazZamowienia();
    };
    wiersz.insertCell().append(przycisk);
  }
}

formularz.addEventListener("input", pokazPodsumowanie);

// przycisk "Zamawiam"
formularz.addEventListener("submit", function (event) {
  event.preventDefault();
  const zamowienie = zamowienieZFormularza();
  wypisz("Strategy: " + zamowienie.dostawa.nazwa + ", koszt " + cena(zamowienie.kosztDostawy()));

  if (document.getElementById("chceEmail").checked) {
    zamowienie.dodajObserwatora(new PowiadamiaczEmail());
  }
  if (document.getElementById("chceSms").checked) {
    zamowienie.dodajObserwatora(new PowiadamiaczSms());
  }

  const wynik = sklep.zlozZamowienie(zamowienie);
  wypisz("Facade: " + wynik);
  pokazPodsumowanie();
  pokazZamowienia();
});

pokazPodsumowanie();

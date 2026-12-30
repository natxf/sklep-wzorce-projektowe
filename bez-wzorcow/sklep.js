// Ten sam sklep bez wzorców projektowych, wszystko w jednym pliku.
// Służy do porównania z kodem w folderze js.

const api = new ApiPlatnosci();
const zamowienia = [];
const statusy = ["przyjęte", "wysłane", "dostarczone"];
let liczbaZamowien = 0;
let sumaSprzedazy = 0;

// ---- dostawa ----

function kosztDostawy(dostawa, waga) {
  if (dostawa === "kurier") {
    return waga > 10 ? 24.99 : 14.99;
  } else if (dostawa === "automat") {
    return 11.99;
  } else {
    return 0;
  }
}

function czasDostawy(dostawa) {
  if (dostawa === "kurier") {
    return "1 dzień";
  } else if (dostawa === "automat") {
    return "2 dni";
  } else {
    return "dzisiaj";
  }
}

// ---- powiadomienia ----

function wyslijWiadomosc(kanal, zamowienie) {
  if (kanal === "email") {
    const odbiorca = zamowienie.email;
    const tresc = "Dzień dobry! Zamówienie nr " +
      zamowienie.numer + " ma status: " +
      zamowienie.status;
    wypisz(odbiorca + " - " + tresc);
  } else if (kanal === "sms") {
    const odbiorca = zamowienie.telefon;
    const tresc = "Zam. " + zamowienie.numer +
      ": " + zamowienie.status;
    wypisz(odbiorca + " - " + tresc);
  }
}

// ---- zamówienie ----

function zmienStatus(zamowienie, status) {
  zamowienie.status = status;

  if (zamowienie.chceEmail) {
    wyslijWiadomosc("email", zamowienie);
  }
  if (zamowienie.chceSms) {
    wyslijWiadomosc("sms", zamowienie);
  }
  if (status === "przyjęte") {
    liczbaZamowien++;
    sumaSprzedazy += zamowienie.razem;
    wypisz("zamówień " + liczbaZamowien + ", sprzedaż " + cena(sumaSprzedazy));
  }
}

function zamowienieZFormularza() {
  const produkt = produkty[document.getElementById("produkt").selectedIndex];
  const ilosc = Number(document.getElementById("ilosc").value);
  const dostawa = document.getElementById("dostawa").value;

  let koszt = kosztDostawy(dostawa, produkt.waga * ilosc);
  if (produkt.cena * ilosc >= 300) {
    koszt = 0;
  }

  return {
    produkt: produkt,
    ilosc: ilosc,
    dostawa: dostawa,
    kosztDostawy: koszt,
    razem: produkt.cena * ilosc + koszt,
    email: document.getElementById("email").value,
    telefon: document.getElementById("telefon").value,
    chceEmail: document.getElementById("chceEmail").checked,
    chceSms: document.getElementById("chceSms").checked,
    numer: 0,
    status: "nowe"
  };
}

// ---- strona ----

const formularz = document.getElementById("formularz");

for (const produkt of produkty) {
  document.getElementById("produkt").add(new Option(produkt.nazwa + " - " + cena(produkt.cena)));
}

function pokazPodsumowanie() {
  const zamowienie = zamowienieZFormularza();
  document.getElementById("podsumowanie").textContent =
    "Dostawa: " + cena(zamowienie.kosztDostawy) +
    " (" + czasDostawy(zamowienie.dostawa) + "), razem: " + cena(zamowienie.razem) +
    ", w magazynie: " + zamowienie.produkt.sztuk;
}

function pokazZamowienia() {
  const tabela = document.getElementById("zamowienia");
  tabela.innerHTML = "";

  for (const zamowienie of zamowienia) {
    const wiersz = tabela.insertRow();
    wiersz.insertCell().textContent = zamowienie.numer;
    wiersz.insertCell().textContent = zamowienie.produkt.nazwa + " x " + zamowienie.ilosc;
    wiersz.insertCell().textContent = cena(zamowienie.razem);
    wiersz.insertCell().textContent = zamowienie.status;

    const przycisk = document.createElement("button");
    przycisk.textContent = "Zmień status";
    przycisk.disabled = zamowienie.status === "dostarczone";
    przycisk.onclick = function () {
      const nastepny = statusy[statusy.indexOf(zamowienie.status) + 1];
      zmienStatus(zamowienie, nastepny);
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

  if (zamowienie.produkt.sztuk < zamowienie.ilosc) {
    wypisz("Brak towaru w magazynie");
    return;
  }
  zamowienie.produkt.sztuk -= zamowienie.ilosc;

  zamowienie.numer = zamowienia.length + 1;
  const odpowiedz = api.makePayment({
    order_id: zamowienie.numer,
    amount: Math.round(zamowienie.razem * 100)
  });
  if (odpowiedz.status !== "OK") {
    zamowienie.produkt.sztuk += zamowienie.ilosc;
    wypisz("Płatność odrzucona");
    return;
  }

  zamowienia.push(zamowienie);
  zmienStatus(zamowienie, "przyjęte");
  wypisz("Zamówienie przyjęte");
  pokazPodsumowanie();
  pokazZamowienia();
});

pokazPodsumowanie();

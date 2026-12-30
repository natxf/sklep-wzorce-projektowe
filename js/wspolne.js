// Dane i funkcje używane w obu wersjach sklepu

// cena w złotych, waga w kilogramach
const produkty = [
  { nazwa: "Kubek", cena: 39, waga: 0.4, sztuk: 10 },
  { nazwa: "Plecak", cena: 189, waga: 0.9, sztuk: 5 },
  { nazwa: "Hantle", cena: 159, waga: 12, sztuk: 5 },
  { nazwa: "Krzesło", cena: 549, waga: 14, sztuk: 5 }
];

function cena(kwota) {
  return kwota.toFixed(2).replace(".", ",") + " zł";
}

// dopisuje linię do dziennika zdarzeń na stronie
function wypisz(tekst) {
  const linia = document.createElement("li");
  linia.textContent = tekst;
  document.getElementById("dziennik").append(linia);
}

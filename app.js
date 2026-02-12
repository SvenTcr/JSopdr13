const BTW = 0.21;
let bedrag = 0;
function bereken(prijs, aantal) {
return prijs * aantal * (1 + BTW);
}

const prijsInput = document.querySelector("#prijs");
const aantalInput = document.querySelector("#aantal");
const berekenBtn = document.querySelector("#bereken");
const meldingEl = document.querySelector("#melding");
const totaalEl = document.querySelector("#totaal");

berekenBtn.addEventListener("click", () => {

  if (!prijsInput.value || !aantalInput.value) {
    meldingEl.textContent = "Vul alles in.";
    totaalEl.textContent = "";
    return;
  }

  const prijs = Number(prijsInput.value);
  const aantal = Number(aantalInput.value);

  if (Number.isNaN(prijs) || Number.isNaN(aantal) || prijs < 0 || aantal <= 0) {
    meldingEl.textContent = "Gebruik geldige nummers (prijs >= 0, aantal > 0).";
    totaalEl.textContent = "";
    return;
  }

  const totaal = bereken(prijs, aantal);

  meldingEl.textContent = "";
  totaalEl.textContent = "Totaal (incl. btw): €" + totaal.toFixed(2);

  const Berekening = {
    prijs,
    aantal,
    BTWpercentage: BTW,
    totaalinclBTW: Number(totaal.toFixed(2))
  };

  console.log("Berekening:(JSON)", JSON.stringify(Berekening));

});
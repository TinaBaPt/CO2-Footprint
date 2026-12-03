let alledaten = [];
async function ladeDaten() {
    try {
        alledaten = await fetch("data/emissions.json");
        if (!alledaten.ok) throw new Error("Status " + alledaten.status);
        alledaten = await alledaten.json();
        zeigeTabelle(alledaten);
        console.log(alledaten);
    }   catch (fehler) {
        console.error("Laden fehlgeschlagen:", fehler); 
    }
}
ladeDaten();
function zeigeTabelle(liste) {
    const tabellenkoerper = document.getElementById("tablebody");

    tabellenkoerper.textContent ="";
    for (const eintrag of liste) {
        const zeile = document.createElement("tr");

        const zelleCountry = document.createElement("td");
        zelleCountry.textContent = eintrag.country;
        zeile.appendChild(zelleCountry);

        const zelleCompany = document.createElement("td");
        zelleCompany.textContent = eintrag.company;
        zeile.appendChild(zelleCompany);

        const zelleSector = document.createElement("td");
        zelleSector.textContent = eintrag.sector;
        zeile.appendChild(zelleSector);

        const zelleYear = document.createElement("td");
        zelleYear.textContent = eintrag.year;
        zeile.appendChild(zelleYear);

        const zelleEmission = document.createElement("td");
        zelleEmission.textContent = eintrag.emissionsMt;
        zeile.appendChild(zelleEmission);

        tabellenkoerper.appendChild(zeile);
    }
}
const filterFeld = document.getElementById("tabellenSuche");

filterFeld.addEventListener("input", function () { 
    
    const suchtext = filterFeld.value.toLowerCase();
    const treffer = alledaten.filter(function(eintrag) {
        return eintrag.country.toLowerCase().includes(suchtext) ||
                eintrag.company.toLowerCase().includes(suchtext);
});
  zeigeTabelle(treffer);
 
    console.log(treffer);
    console.log ("Eingabe:", filterFeld.value);
});
const sortButtonLand = document.getElementById("sortiereLand");
  
  sortButtonLand.addEventListener("click", function (){
    alledaten.sort(function(a, b){
        return a.country.localeCompare(b.country);
  });
  zeigeTabelle(alledaten);
  });
  const sortButtonUnternehmen = document.getElementById("sortiereUnternehmen");
  
  sortButtonUnternehmen.addEventListener("click", function (){
    alledaten.sort(function(a, b){
        return a.company.localeCompare(b.company);
  });
  zeigeTabelle(alledaten);
  });
const rtlSprachen = ["ar","he","fa","ur"];
const sprachcode = navigator.language.slice(0, 2);

if (rtlSprachen.includes(sprachcode)) {
    document.documentElement.dir = "rtl";
}
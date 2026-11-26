let alledaten = [];
async function ladeDaten() {
    try {
        alledaten = await fetch("data/emissions.json");
        if (!alledaten.ok) throw new Error("Status " + alledaten.status);
        alledaten = await alledaten.json();
        zeigeTabelle();
        console.log(alledaten);
    }   catch (fehler) {
        console.error("Laden fehlgeschlagen:", fehler); 
    }
}
ladeDaten();
function zeigeTabelle() {
    const tabellenkoerper = document.getElementById("tablebody");

    for (const eintrag of alledaten) {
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
    
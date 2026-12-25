// ==UserScript==
// @name         LSS-Statistiken
// @description  Statistiken für das Leitstellenspiel
// @author       Martente
// @match        https://www.leitstellenspiel.de/
// @match        https://leitstellenspiel.de/
// @match        https://polizei.leitstellenspiel.de/
// @icon         none
// @version      1.0.0
// @updateURL    https://raw.githubusercontent.com/Martente/LSS-Statistiken/main/LSS-Statistiken.user.js
// @downloadURL  https://raw.githubusercontent.com/Martente/LSS-Statistiken/main/LSS-Statistiken.user.js
// @supportURL   https://github.com/Martente/LSS-Statistiken/issues
// @grant        none
// ==/UserScript==

(async function () {
    'use strict';

    let datenGeladen = false;
    let datenLaden = false;

    // Navbar suchen
    const navbar = document.querySelector('.navbar-nav');
    if (navbar === null) {
        return
    }

    // Knopf erstellen
    const button = document.createElement("li");
    button.className = "nav-item";

    const link = document.createElement("a")
    link.className = "nav-link statistik-link";
    link.textContent = "Statistiken";
    link.href = "#";

    navbar.appendChild(button).appendChild(link);

    //div erstellen
    const dashboard = document.createElement("div")
    dashboard.id = "lss-statistik";

    //HTML
    dashboard.innerHTML = `
    <h2>LSS-Statistiken</h2>
    <nav class="lss-tabs">
        <button class="lss-tab active">Gebäude</button>
        <button class="lss-tab">Fahrzeuge</button>
        <button class="lss-tab">Ausrüstung</button>
    </nav>
    <div id="lss-lade-status" hidden></div>
    <button id="lss-neu-laden" hidden>Erneut versuchen</button>
    <div id="lss-gebaeude-inhalt"></div>
    <div id="lss-fahrzeuge-inhalt" hidden></div>
    <div id="lss-ausruestung-inhalt" hidden></div>
`;

    //Gebäude-Tabelle bauen
    const gebaeudeInhalt = dashboard.querySelector("#lss-gebaeude-inhalt");

    const tabelle = document.createElement("table");
    tabelle.className = "lss-statistik-tabelle";

    const kopf = document.createElement("thead");
    const kopfZeile = document.createElement("tr");
    const nameUeberschrift = document.createElement("th");
    nameUeberschrift.textContent = "Name";
    const anzahlUeberschrift = document.createElement("th");
    anzahlUeberschrift.textContent = "Anzahl";
    const tabellenkörper = document.createElement("tbody")

    kopfZeile.appendChild(nameUeberschrift);
    kopfZeile.appendChild(anzahlUeberschrift)
    kopf.appendChild(kopfZeile);
    tabelle.appendChild(kopf);
    tabelle.appendChild(tabellenkörper);
    gebaeudeInhalt.appendChild(tabelle);

    const fahrzeugTabelle = document.createElement("table");
    fahrzeugTabelle.classList.add("lss-statistik-tabelle");

    const fahrzeugKopf = document.createElement("thead");
    const fahrzeugKopfZeile = document.createElement("tr");

    const fahrzeugTypUeberschrift = document.createElement("th");
    fahrzeugTypUeberschrift.textContent = "Fahrzeugtyp";

    const fahrzeugAnzahlUeberschrift = document.createElement("th");
    fahrzeugAnzahlUeberschrift.textContent = "Anzahl";

    fahrzeugKopfZeile.appendChild(fahrzeugTypUeberschrift);
    fahrzeugKopfZeile.appendChild(fahrzeugAnzahlUeberschrift);
    fahrzeugKopf.appendChild(fahrzeugKopfZeile);

    const fahrzeugTabellenkoerper = document.createElement("tbody");

    fahrzeugTabelle.appendChild(fahrzeugKopf);
    fahrzeugTabelle.appendChild(fahrzeugTabellenkoerper);
    dashboard.querySelector("#lss-fahrzeuge-inhalt").appendChild(fahrzeugTabelle);

    //Ausrüstung-Tabelle bauen
    const ausruestungsTabelle = document.createElement("table");
    ausruestungsTabelle.className = "lss-statistik-tabelle";

    const ausruestungsKopf = document.createElement("thead");
    const ausruestungsKopfZeile = document.createElement("tr");

    const ausruestungsNameUeberschrift = document.createElement("th");
    ausruestungsNameUeberschrift.textContent = "Ausrüstung";

    const ausruestungsAnzahlUeberschrift = document.createElement("th");
    ausruestungsAnzahlUeberschrift.textContent = "Anzahl";

    ausruestungsKopfZeile.appendChild(ausruestungsNameUeberschrift);
    ausruestungsKopfZeile.appendChild(ausruestungsAnzahlUeberschrift);

    ausruestungsKopf.appendChild(ausruestungsKopfZeile);

    const ausruestungsTabellenkoerper = document.createElement("tbody");

    ausruestungsTabelle.appendChild(ausruestungsKopf);
    ausruestungsTabelle.appendChild(ausruestungsTabellenkoerper);
    dashboard.querySelector("#lss-ausruestung-inhalt").appendChild(ausruestungsTabelle);

    //Verschiedene Tabs aktivieren
    const tabs = dashboard.querySelectorAll(".lss-tab");

    const inhaltsbereiche = [
        dashboard.querySelector("#lss-gebaeude-inhalt"),
        dashboard.querySelector("#lss-fahrzeuge-inhalt"),
        dashboard.querySelector("#lss-ausruestung-inhalt")
    ];

    tabs.forEach(function(tab, index) {
        tab.addEventListener("click", function() {

            tabs.forEach(function(otherTab) {
                otherTab.classList.remove("active");
            });

            tab.classList.add("active");

            inhaltsbereiche.forEach(function(bereich) {
                bereich.hidden = true;
            });

            inhaltsbereiche[index].hidden = false;
        });
    });

    //Schließen Button
    const closeButton = document.createElement("button");
    closeButton.textContent = "×";
    closeButton.className = "lss-close-button";
    dashboard.appendChild(closeButton);

    closeButton.addEventListener ("click", function () {
        dashboard.remove();
    });

    //CSS Bereich
    const style = document.createElement("style");
    style.textContent = `
#lss-statistik {
width: 1550px;
height: 800px;
max-width: 95vw;
max-height: 90vh;
position: fixed;
top: 50%;
left: 50%;
transform: translate(-50%, -50%);
background-color: #4e4e4e;
border: 1px solid #ffffff;
padding: 15px;
box-sizing: border-box;
overflow: hidden;
display: flex;
flex-direction: column;
z-index: 999999;
}

#lss-lade-status {
    position: absolute;
    top: 22%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    text-align: center;
}

#lss-neu-laden {
    position: absolute;
    top: 26%;
    left: 50%;
    transform: translateX(-50%);
    margin: 0;
    padding: 8px 16px;
    background-color: #6596D8;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

.statistik-link:hover {
background-color: rgba(255, 255, 255, 0.1);
color: #6596D8;
}

.statistik-link:focus {
    outline: thin dotted;
    outline: 5px auto -webkit-focus-ring-color;
    outline-offset: -2px;
}

#lss-gebaeude-inhalt,
#lss-fahrzeuge-inhalt,
#lss-ausruestung-inhalt {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
}

.lss-close-button {
border: 1px solid #ffffff;
background: none;
color: #ffffff;
font-size: 24px;
position: absolute;
right: 10px;
top: 10px;
}

.lss-tab {
background-color: #4e4e4e;
color: #ffffff;
border: 1px solid #111111;
padding: 8px 14px;
border-radius: 5px 5px 0 0;
}

.lss-tab.active {
background-color: #cc3333;
}

.lss-statistik-tabelle {
    width: 100%;
    border-collapse: collapse;
    color: #ffffff;
    font-size: 14px;
}

.lss-statistik-tabelle th {
    background-color: #303030;
    padding: 9px 8px;
    text-align: left;
}

.lss-statistik-tabelle td {
    padding: 9px 8px;
    border-top: 1px solid #cccccc;
}

.lss-statistik-tabelle td[colspan="2"]:last-child {
    text-align: center;
    padding: 10px;
}

.lss-statistik-tabelle tbody tr:nth-child(odd) {
    background-color: #4e4e4e;
}

.lss-statistik-tabelle tbody tr:nth-child(even) {
    background-color: #383838;
}

.lss-statistik-tabelle td:last-child,
.lss-statistik-tabelle th:last-child {
    text-align: right;
}
    `;
    document.head.appendChild(style);

    //Öffnen der Seite der Knopf
    link.addEventListener("click", function(event) {
        event.preventDefault();

        if (!document.body.contains(dashboard)) {
        document.body.appendChild(dashboard);
    }

        ladeDaten();
    });

    async function fetchMitRetry(url, versuche = 3) {
        for (let i = 1; i <= versuche; i++) {
            try {
                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`HTTP-Fehler: ${response.status}`);
                }

                return await response.json();

            } catch (error) {
                if (i === versuche) {
                    throw error;
                }

                await new Promise(resolve => setTimeout(resolve, 1500));
            }
        }
    }

    async function ladeDaten() {

        if (datenGeladen || datenLaden) {
            return;
        }

        datenLaden = true;

        const ladeStatus = dashboard.querySelector("#lss-lade-status");
        ladeStatus.textContent = "Statistiken werden geladen ...";
        ladeStatus.hidden = false;
        dashboard.querySelector("#lss-neu-laden").hidden = true;

        try {
            const [gebaeude, gebaeudetypen, fahrzeugAntwort, fahrzeugtypen] = await Promise.all([
                fetchMitRetry("/api/buildings"),
                fetchMitRetry("https://api.lss-manager.de/de_DE/buildings"),
                fetchMitRetry("/api/v2/vehicles"),
                fetchMitRetry("https://api.lss-manager.de/de_DE/vehicles"),
            ]);

            const ausruestung = await fetchMitRetry("/api/equipments");

            const fahrzeuge = fahrzeugAntwort.result;

            //Gebäude Mathe-Man und der kann Mathe, mann!
            const gebaeudeAnzahl = {};

            gebaeude.forEach(function(gebaeude) {
                const typ = gebaeude.building_type;

                if (gebaeudeAnzahl[typ] === undefined) {
                    gebaeudeAnzahl[typ] = 0;
                }

                gebaeudeAnzahl[typ]++;
            });

            //Fahrzeug Mathe-Man und der kann Mathe, mann!
            const fahrzeugAnzahl = {};

            fahrzeuge.forEach(function(fahrzeug) {
                const typ = fahrzeug.vehicle_type;

                if (fahrzeugAnzahl[typ] === undefined) {
                    fahrzeugAnzahl[typ] = 0;
                }

                fahrzeugAnzahl[typ]++;
            });

            const sortierteFahrzeuge = Object.entries(fahrzeugAnzahl).sort(function(a, b) {
                return b[1] - a[1];
            });

            //Gebäude sortieren
            const sortierteGebaeude = Object.entries(gebaeudeAnzahl).sort(function(a, b) {
                return b[1] - a[1];
            });

            //Gebäude-Tabelle befüllen

            if (sortierteGebaeude.length === 0) {
                const zeile = document.createElement("tr");
                const zelle = document.createElement("td");

                zelle.colSpan = 2;
                zelle.textContent = "Keine Gebäude vorhanden.";

                zeile.appendChild(zelle);
                tabellenkörper.appendChild(zeile);
            }

            sortierteGebaeude.forEach(function(eintrag) {
                const [typ, anzahl] = eintrag;
                const name = gebaeudetypen[typ]?.caption ?? `Unbekannter Gebäudetyp (${typ})`;

                const zeile = document.createElement("tr");

                const nameZelle = document.createElement("td");
                nameZelle.textContent = name;

                const anzahlZelle = document.createElement("td");
                anzahlZelle.textContent = anzahl;

                zeile.appendChild(nameZelle);
                zeile.appendChild(anzahlZelle);

                tabellenkörper.appendChild(zeile);
            });

            if (sortierteFahrzeuge.length === 0) {
                const zeile = document.createElement("tr");
                const zelle = document.createElement("td");

                zelle.colSpan = 2;
                zelle.textContent = "Keine Fahrzeuge vorhanden.";

                zeile.appendChild(zelle);
                fahrzeugTabellenkoerper.appendChild(zeile);
            }

            sortierteFahrzeuge.forEach(function(eintrag) {
                const [typ, anzahl] = eintrag;
                const name = fahrzeugtypen[typ]?.caption ?? `Unbekannter Fahrzeugtyp (${typ})`;

                const zeile = document.createElement("tr");

                const nameZelle = document.createElement("td");
                nameZelle.textContent = name;

                const anzahlZelle = document.createElement("td");
                anzahlZelle.textContent = anzahl;

                zeile.appendChild(nameZelle);
                zeile.appendChild(anzahlZelle);

                fahrzeugTabellenkoerper.appendChild(zeile);
            });

            //Ausrüstung Mathe-Man und der kann Mathe, mann!
            const ausruestungsAnzahl = {};

            ausruestung.forEach(function(ausrüstung) {
                const typ = ausrüstung.equipment_type;

                if (ausruestungsAnzahl[typ] === undefined) {
                    ausruestungsAnzahl[typ] = {
                        anzahl: 0,
                        name: ausrüstung.caption
                    };
                }

                ausruestungsAnzahl[typ].anzahl++;
            });

            //Ausrüstung sortieren
            const sortierteAusruestung = Object.entries(ausruestungsAnzahl).sort(function(a, b) {
                return b[1].anzahl - a[1].anzahl;
            });

            //Ausrüstungs-Tabelle befüllen
            if (sortierteAusruestung.length === 0) {
                const zeile = document.createElement("tr");
                const zelle = document.createElement("td");

                zelle.colSpan = 2;
                zelle.textContent = "Keine Ausrüstung vorhanden.";

                zeile.appendChild(zelle);
                ausruestungsTabellenkoerper.appendChild(zeile);
            }

            sortierteAusruestung.forEach(function(eintrag) {
                const daten = eintrag[1];

                const zeile = document.createElement("tr");

                const nameZelle = document.createElement("td");
                nameZelle.textContent = daten.name;

                const anzahlZelle = document.createElement("td");
                anzahlZelle.textContent = daten.anzahl;

                zeile.appendChild(nameZelle);
                zeile.appendChild(anzahlZelle);

                ausruestungsTabellenkoerper.appendChild(zeile);
            });

            datenGeladen = true;
            dashboard.querySelector("#lss-neu-laden").hidden = true;
            ladeStatus.hidden = true;

        } catch (error) {
            console.error("Fehler beim Laden der Statistiken:", error);
            ladeStatus.textContent = "Statistiken konnten nicht geladen werden.";
            ladeStatus.hidden = false;
            dashboard.querySelector("#lss-neu-laden").hidden = false;

        } finally {
            datenLaden = false;
        }
    }

    dashboard.querySelector("#lss-neu-laden").addEventListener("click", function() {
        ladeDaten();
    });
})();
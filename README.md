# LSS-Statistiken

Ein Tampermonkey-Skript, das Statistiken zum eigenen Account im Leitstellenspiel übersichtlich in einem Dashboard darstellt.

## Funktionen

- Gebäudeübersicht
- Fahrzeugübersicht
- Ausrüstungsübersicht
- Sortierte Tabellen
- Automatisches Laden der Daten beim Öffnen
- Fehlerbehandlung mit erneuter Lademöglichkeit

## Installation

1. Installiere [Tampermonkey](https://www.tampermonkey.net/).
2. Öffne das Skript auf GitHub.
3. Klicke auf `Raw`.
4. Tampermonkey sollte die Installation automatisch anbieten.
5. Bestätige die Installation.

Anschließend findest du im Leitstellenspiel den Menüpunkt **Statistiken**.

## Voraussetzungen

- Ein aktueller Browser (z. B. Firefox oder Chrome)
- Tampermonkey
- Ein Account beim [Leitstellenspiel](https://www.leitstellenspiel.de/)

## Verwendete APIs

Das Skript verwendet folgende APIs zur Abfrage und Darstellung der Statistiken:

### Leitstellenspiel
- `/api/buildings` – Gebäude
- `/api/v2/vehicles` – Fahrzeuge
- `/api/equipments` – Ausrüstung

### LSS-Manager
- `https://api.lss-manager.de/de_DE/buildings` – Gebäudetypen und Bezeichnungen
- `https://api.lss-manager.de/de_DE/vehicles` – Fahrzeugtypen und Bezeichnungen

## Lizenz

Dieses Projekt steht unter der MIT-Lizenz. Weitere Informationen findest du in der Datei [LICENSE](LICENSE).
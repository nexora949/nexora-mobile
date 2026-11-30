# NEXORA Mobile — Prototyp 0.1

## Schnellstart
1. ZIP entpacken.
2. `index.html` auf einem PC im Browser öffnen.
3. Für dein Handy: Die Dateien müssen auf einem HTTPS-Webserver liegen. Dann die Seite in Safari/Chrome öffnen und „Zum Home-Bildschirm“ / „App installieren“ wählen.

## Was funktioniert?
- Responsives, mobiloptimiertes Dashboard
- Aufgaben hinzufügen, abhaken und löschen
- Demo-Verbindungs-Schalter
- Chat-Oberfläche mit Demo-Antworten
- Lokale Speicherung im Browser
- PWA-Grundgerüst für Installation

## Was ist noch nicht verbunden?
- Keine echte KI / kein Backend
- Kein Zugriff auf Gmail, Kalender, Instagram, WhatsApp oder andere Apps
- Keine echten Automationen oder Hintergrundprozesse

Echte Kontoverbindungen benötigen offizielle Anbieter-APIs, OAuth-Anmeldung und ausdrückliche Freigabe. Niemals Passwörter in diese Demo eingeben. Die App verbindet sich nicht heimlich mit Konten.

## Nächster Entwicklungsschritt
Backend mit FastAPI + lokalem Modell (z. B. Ollama), danach OAuth-Integrationen. API-Schlüssel gehören ausschließlich auf den Backend-Server, niemals in die Browser-App.

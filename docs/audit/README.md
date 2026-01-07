# Accessibility Audit Anweisungen

Diese Kurzanleitung beschreibt, wie Sie die Seite mit den gängigen Tools prüfen:

1. Installieren Sie die Browser-Erweiterung axe DevTools oder verwenden Sie die WAVE-Webseite.
2. Öffnen Sie die Seite (z. B. `index.html` lokal oder den Produktions-Link).
3. Führen Sie ein Audit mit axe durch und notieren Sie alle Blocker (Severity: Critical / Violation).
4. Testen Sie manuell: Tab-Navigation, Skip-Link, Formvalidierung, Bild-Alt-Texte, Farbkontrast (mit Farbwähler).
5. Dokumentieren Sie Fehler in `docs/audit/results.md` mit Screenshots.

Beispiel-Befehle (CLI):
- `npx @axe-core/cli"` (falls Sie node-basiert testen möchten)

Hinweis: Diese Datei ist ein Template für die Übung; führen Sie ein vollständiges Audit vor Livegang durch.

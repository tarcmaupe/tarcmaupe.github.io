# NovaSoft - Statischer Webshop (Demo)

Dieses Repository enthält eine statische Demo-Website mit folgenden Seiten:

- `index.html` — Startseite mit Produktübersicht
- `about.html` — Firmen- und Markeninformationen
- `shop.html` — Shop-Informationen & Bezahlmodelle (Mock)
- `kontakt.html` — Kontaktformular (gemockt)
- `impressum.html` — Impressum
- `datenschutz.html` — Datenschutzerklärung (Beispieltext)
- `lizenz.html` — Lizenzinformationen und Haftungsbeschränkung (Muster)
- `zuganglichkeit.html` — Barrierefreiheitserklärung
- `credits.md` — Lizenzen & Quellen der Medien

Deployment: Diese Seite kann statisch auf GitHub Pages oder Cloudflare Pages gehostet werden.

Prüfhinweise (Barrierefreiheit):
- Benutzen Sie WAVE oder axe DevTools für ein vollständiges Audit vor Livegang.
- Testen Sie mit Tastatur, Screenreader (NVDA/VoiceOver) und verschiedenen Kontrast-/Vergrößerungseinstellungen.

Deployment (Beispiel GitHub Pages):
1. Neues Repository auf GitHub erstellen (z. B. `novasoft-webshop`).
2. Dateien committen und pushen: `git init && git add . && git commit -m "Initial" && git branch -M main && git remote add origin <URL> && git push -u origin main`.
3. In den Repository-Einstellungen GitHub Pages aktivieren (Branch `main` / `/ (root)`).

Testing & Audit:
- Führen Sie ein automatisiertes Audit mit axe (Browser Extension) durch und dokumentieren Sie die Fehlermeldungen.
- Manuelle Prüfungen: Tab-Reihenfolge, Form-Labels, Fokus-Indikatoren, kontrastarme Elemente.
- Erstellen Sie eine kurze Prüfliste und hängen Sie die Screenshots der Tools an (z. B. in `docs/audit/`).

# Teodora Klangmeditation

Website für Teodora Abels Klangstudio in Mülheim an der Ruhr. Die Seiten sind auf Deutsch; Termine werden telefonisch oder per E-Mail vereinbart.

## Lokal starten

Node.js ab Version 20.9 und npm werden benötigt.

```sh
npm ci
npm run dev
```

Die Entwicklungsseite läuft unter http://localhost:3000.

```sh
npm run lint
npm run build
npm start
```

`build` erstellt die Produktionsversion, `start` startet sie. Für Änderungen am Code vorab den Linter und den Build ausführen.

## Inhalte und Aufbau

- `src/data/site.js`: Kontaktdaten, Angebote, Preise, Ablauf, Kundenstimmen und FAQ.
- `src/pages/`: Seiten und Routen. Die sieben Angebotsseiten unter `klangmeditation/[slug]` entstehen aus den Angebotsdaten.
- `src/components/`: Layout, Navigation und wiederverwendbare UI-Elemente.
- `src/styles/`: Farbpalette und globale CSS-Regeln.
- `src/lib/`: strukturierte Daten und gemeinsame URL-Funktionen.
- `public/cert.jpg`: Ausbildungszertifikat.

Das Projekt nutzt Next.js mit dem Pages Router und Chakra UI. Die Inhaltsseiten werden beim Build erzeugt; `robots.txt` und `sitemap.xml` werden bei einem Aufruf ausgeliefert.

## Domain und Betrieb

Vor dem Produktionsbuild `NEXT_PUBLIC_SITE_URL` auf die vollständige Domain setzen, einschließlich `https://`. Sie wird für Canonical-URLs, strukturierte Daten und die Sitemap verwendet. Ohne diese Variable verwenden Sitemap und robots.txt die Adresse der Anfrage; Canonical-URLs entfallen.

Die Fotos werden von Unsplash geladen, das Zertifikat liegt lokal. Bei einem Wechsel auf lokale Fotos auch die Bildpfade und die Datenschutzhinweise anpassen.

Die Datenschutzerklärung enthält noch keinen konkreten Hosting-Anbieter. Diese Angaben müssen vor Veröffentlichung ergänzt werden.

# Smart Shopping Manager (React PWA)

Einkaufs-, Angebots-, Notiz- und Haushaltsverwaltung als installierbare
Web-App (PWA). Läuft im Browser und lässt sich auf dem Android-Startbildschirm
installieren. Aktuell umgesetzt: **Modul 1 – Einkaufslisten**.

## Voraussetzungen

- Node.js (bereits installiert: v24)

## Entwickeln

```powershell
cd smart-shopping-web
npm install      # nur beim ersten Mal
npm run dev      # Dev-Server mit Hot-Reload
```

Dann im Browser `http://localhost:5173/` öffnen.

> Hinweis: Das Projekt liegt auf einem Netzlaufwerk (Y:). Deshalb ist in
> `vite.config.ts` `server.watch.usePolling` aktiviert – sonst stürzt der
> Datei-Watcher ab. Auf einer lokalen Festplatte (C:) ist das nicht nötig.

## Produktions-Build

```powershell
npm run build    # TypeScript-Check + Build nach dist/
npm run preview  # gebaute App lokal testen (http://localhost:4173/)
```

## Auf dem Handy testen / als App installieren

1. PC und Handy im selben WLAN.
2. `npm run dev -- --host` starten – Vite zeigt eine Netzwerk-Adresse
   (z. B. `http://192.168.x.x:5173/`).
3. Diese Adresse im **Chrome auf dem Android-Handy** öffnen.
4. Menü → „Zum Startbildschirm hinzufügen" → die App erscheint mit eigenem
   Icon im Vollbild.

> Für die echte Installierbarkeit (Service-Worker/Manifest) am besten den
> Build per `npm run preview -- --host` oder ein späteres Hosting nutzen –
> PWA-Funktionen brauchen idealerweise HTTPS.

## Funktionsumfang Modul 1

- Beliebig viele Listen (Rewe, Lidl, Baumarkt …) mit Emoji
- Artikel mit Name, Menge, Kategorie, Priorität, Notiz, Fälligkeitsdatum
- Checkbox „erledigt", Löschen
- Favoriten & wiederkehrende Produkte
- Automatische Sortierung nach Kategorie
- „Erledigte archivieren" (wiederkehrende Produkte bleiben erhalten)
- Lokale Speicherung (offline-fähig)

## Projektstruktur

```
src/
  main.tsx, App.tsx          Einstieg & Navigation
  types.ts                   Datenmodelle & Kategorien/Prioritäten
  lib/items.ts               Sortierung & Gruppierung
  repositories/              Datenhaltung (lokal; später Supabase)
  store/useShoppingStore.ts  State (zustand)
  components/                ListsOverview, ListDetail, ItemEditor, ListItemRow
  index.css                  Styles (mobile-first)
```

Architektur & Roadmap für die weiteren Module: siehe `../ARCHITEKTUR-web.md`.

# Nicklas' historienoter

En simpel offentlig hjemmeside bygget med ren HTML, CSS og JavaScript.

## Sådan åbner du den

1. Pak ZIP-filen ud.
2. Dobbeltklik på `index.html`.
3. Siden åbner direkte i din browser.

## Filer

- `index.html` – sidens struktur
- `style.css` – design og mobiltilpasning
- `script.js` – noter, søgning, filtre, favoritter og mørk tilstand

## Tilføj en ny note

Åbn `script.js` og find listen:

```js
const notes = [
```

Tilføj et nyt objekt efter samme struktur:

```js
{
  id: "nyt-emne",
  title: "Nyt emne",
  category: "Mit forløb",
  period: "Årstal eller periode",
  summary: "Kort beskrivelse.",
  tags: ["begreb", "person", "årstal"],
  points: [
    "Første hovedpunkt.",
    "Andet hovedpunkt."
  ],
  exam: "Det vigtigste eksamensfokus."
}
```

Husk komma mellem noterne.

## Når siden skal online

Den kan uploades gratis til GitHub Pages.

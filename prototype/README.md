# @familia.cuccina – Prototyp

Klickbarer Prototyp (Variante 2: Web-App per QR-Code) für die Projektarbeit26, Gruppe 08.

- `index.html` – App (Explore-Grid → Post → @Profil → …), responsiv für Desktop, Tablet und Smartphone
- `data.js` – alle Profile, Posts und Kommentare (🔴 Siegel = Zustimmung, Stilett = Ablehnung, ✝ = aus dem Jenseits)
- `img/` – 13 Post-Zeichnungen (progressive JPGs, 1024 px; `img/thumb/` 600 px fürs Grid) und `painting_veronese-cuccina.jpg` (das Gemälde, gemeinfrei)

## Wahr oder erfunden?
- **Goldrahmen** = historisch belegt, **Silberrahmen** = frei nach der Geschichte, **ohne Rahmen** = frei erfunden (`truth` in `data.js`)
- Unter gerahmten Posts hängt ein Cartellino („📜 Historisch belegt“). Antippen öffnet zwei Sätze Hintergrund mit Quelle (`story`, `source`).

## Münze und Gemälde
- Das runde Profilbild dreht sich alle 5 Sekunden wie eine Münze. Auf der Rückseite: das Gesicht der Person im Gemälde.
- Antippen öffnet `#/bild/<profil>`: das echte Gemälde, die Person im Spotlight, alles andere abgedunkelt. Andere Figuren sind antippbar.
- Wer nicht im Bild ist, bekommt einen Spruch („Nicht im Bild. Natürlich nicht.“). Figuren und Sprüche stehen in `window.PAINTING` in `data.js`.

## Lokal ansehen
Im Ordner `prototype/`: `python3 -m http.server` und dann http://localhost:8000 öffnen.

## Klickpfad fürs Video (ca. 3:30 Min.)
Grid → Zuanna „Neues Zuhause“ → @alvise.cuccina → „Ladung“ → @paolo.veronese → „Planänderung“ → @zuanna.cuccina → „Familienbild“ → @veronica.franco → „Terze rime“ → @alvise.cuccina → „Geschenk“ → @inquisition_venezia → „Vorladung 1580“ → @veronica.franco → „Freigesprochen“ → @paolo.veronese → „Letztes Bild“ → @antonio.maria.cuccina → „Endlich adelig“ → @familia.cuccina → „stillgelegt 1748“ → @familia.cuccina (Profil) → Münze antippen → Gemälde: „Die ganze Familie. Fast.“
Der Startpost von Zuanna ist immer im Grid.

## GitHub Pages
Repo → Settings → Pages → Branch `main`, Ordner `/ (root)`. Die App liegt dann unter `https://ex0bit.github.io/Familia-Cuccina/prototype/`. Daraus den QR-Code erzeugen.

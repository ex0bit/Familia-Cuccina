# Konzept: @familia.cuccina

**Gruppe 08 ... Falk und Jens**
Projektarbeit26 ... Interaktive Museumsinstallation zu Paolo Veroneses „Die Madonna der Familie Cuccina“ (um 1571)

---

## 1. Leitidee

Das Gemälde war schon 1571 ein Statement: Die Familie Cuccina zeigt sich mit der Madonna, mit Tugenden, in kostbaren Stoffen. Das Kleid der Mutter ist mit Cochenille gefärbt, genau dem Farbstoff, mit dem die Familie ihr Geld verdient. Heute würde man so etwas posten.

**@familia.cuccina** erzählt die Geschichte des Bildes und der Familie als **Social-Media-Welt im Stil von Instagram**. Jede Person aus dem Bild und aus ihrem Umfeld hat ein eigenes Profil. Posts und Kommentare erzählen die Geschichte historisch, und die Beziehungen der Personen werden über den Ton der Kommentare spürbar: Freunde schicken Herzen und Lob, Rivalen liefern sich „beefy“ Kommentare.

Die Anwendung ist **rein virtuell**: eine Web-Oberfläche auf einem Screen im Museum (oder im Browser), ohne Kamera und ohne Fotos von Besuchern.

---

## 1a. Designentscheidungen

- **Name:** @familia.cuccina ... mit Betonung auf dem @. Inquisition, Kunstadel und venezianische Patrizier auf Social Media.
- **Ton:** so frech und „spicy“ wie möglich. Hashtags ausdrücklich erwünscht.
- **Sprache:** Deutsch mit heutiger Umgangssprache in Maßen: „Digga“, „Deine Mudda“, „Yo!“, „Oida“, „Bruder“. Englische Einsprengsel nur gezielt als Gag („You're welcome!“, „I can haz?“). Grammatik ist immer korrekt. Keine Gedankenstriche, Pausen werden mit „...“ gesetzt.
- **Story:** Aufstieg und Fall der Familie ist die Haupthandlung (Palazzo am Canal Grande ... Auftrag an Veronese ... Verkauf der Bilder für einen Adelstitel ... 1748 ausgestorben). Das erfundene Familiendrama (Affären, übermalte Kinder, Erbstreit) läuft als Nebenhandlung und befeuert den Fall.
- **Tote kommentieren weiter** ✝ ... z. B. Girolamo unter dem Verkaufspost seines Nachfahren. Kommentare aus dem Jenseits bekommen ein kleines ✝ am Namen.
- **Prominenz der Zeit:** echte Berühmtheiten mischen mit, z. B. **@veronica.franco**, Kurtisane und Dichterin in Venedig (Affäre mit Alvise ist erfunden).
- **Look:** kein Instagram-Klon, sondern eine Version von 1571 ... Pergament, Tinte, **Wachssiegel 🔴 statt Likes**. Das Gegenstück für negative Kommentare ist ein **Stilett 🗡️**.
- **Schrift:** Captions und Kommentare wirken frisch mit der Feder handgeschrieben (Kanzleischrift / Cancelleresca). Lesbarkeit beachten: Namen und Navigation in einer klaren Antiqua, z. B. EB Garamond.
- **Bilder:** keine Fotos, sondern Zeichnungen von Ereignissen. Die Bandbreite reicht von schlichter Linienkunst bis zu Kohle mit voller Schraffur und Textur (das Smartphone der Zeit).
- **Inhalte:** aus dem Gemälde stammen nur die Figuren und ihre Hintergründe. Die Social Story ist erfunden und lose an echte Ereignisse angelehnt.
- **Interaktion:** lesen und navigieren. Von @Name zu @Name springen, Posts und Kommentarverläufe ansehen. Keine eigenen Likes oder Kommentare der Besucher.

---

## 2. Bezug zur Aufgabe und zu den Personas

**Leitfrage des Kurses:** Wie machen wir das Gemälde und die Geschichte der Familie Cuccina interaktiv, verständlich und für unterschiedliche Besuchergruppen erreichbar?

| Persona-Typ | Bedürfnis | Antwort von @familia.cuccina |
|---|---|---|
| **Recharger** (schaut lieber, liest ungern lange Texte) | „Ich möchte nicht alles lesen müssen.“ | Kurze Posts und Kommentare statt Infotafeln, viel Bild, wenig Text |
| **Facilitator** (mit Kindern unterwegs) | „Ich möchte nach dem Besuch etwas Neues verstanden haben.“ | Bekanntes Format, das Kinder und Erwachsene sofort bedienen können, Humor als Einstieg |
| **Explorer** (will selbst entdecken) | Eigene Wege, Zusammenhänge finden | Freies Springen von @Name zu @Name, die Geschichte setzt sich aus Puzzleteilen zusammen |

**Abgrenzung zu den anderen Gruppen:** Mehrere Gruppen arbeiten mit „Figur anklicken, Info lesen“ (Gruppe 01, Gruppe 04) oder mit Restaurierung, Röntgen und Lupe (Gruppe 03, 04, 05). Unser Ansatz erzählt die Inhalte **über Beziehungen und Emotionen** statt über Infoboxen. Das Anklicken von Figuren bleibt als zweiter Einstieg in der Web-App (Variante 2), ist aber nur der Anfang.

---

## 3. Grundregeln der Inhalte

- Jede Person (Familie und Dritte) hat ein **eigenes Profil**.
- Jedes Profil hat **5 Posts**, chronologisch sortiert.
- Jeder Post hat **5 Kommentare** von anderen Profilen.
- Jeder **@Name** in einem Kommentar ist klickbar und führt zum Profil dieser Person.
- **Posts und Kommentare erzählen die Geschichte historisch.** Auch Alltägliches ist erlaubt (z. B. was die Mutter gestern gegessen hat: Steak oder doch nur Brot und ein Krug Wein), solange es in die Zeit passt und etwas über Stand, Reichtum oder Alltag verrät.
- **Der Ton zeigt die Beziehung:**
  - 🔴 **Wachssiegel** steht für **positive Kommentare** ... Lob, Zuneigung, Schwärmerei
  - 🗡️ **Stilett** steht für **negative Kommentare** ... Spott, Kritik, Neid („beefy“)
  - Das sind keine bloßen Likes oder Daumen runter, sondern echte Kommentare im Ton der Beziehung.
- Jeder Post trägt Ort und Jahr (z. B. „Venedig, 1571“), damit man sich zeitlich orientieren kann, egal wo man einsteigt.

---

## 4. Ablauf und Informationsarchitektur

```
Startscreen (3x3 Grid, 9 zufällige Posts)
        │  Klick auf einen Post
        ▼
Zoom-Übergang in den Post
        │
        ▼
Post-Ansicht im Feed (Bild, Caption, 5 Kommentare)
        │  Klick auf @Name
        ▼
Profil der Person (Bio, Highlights, 5 Posts chronologisch)
        │  Klick auf einen Post / @Name
        ▼
... beliebig weiter durch das Netzwerk
```

**Startscreen:** Wie die Explore-Seite von Instagram. Ein 3x3 Grid mit 9 zufällig ausgewählten Posts aus allen Profilen. Bei jedem Neustart (bzw. nach Inaktivität im Museum) wird neu gemischt.

**Zoom-Übergang:** Der angeklickte Post zoomt aus dem Grid heraus und füllt den Screen. Man ist „drin“ im Feed.

**Feed und Profil:** Im Post stehen Caption und 5 Kommentare. Über die @Namen wechselt man ins Profil. Profile laufen chronologisch, das Grid darf zufällig sein.

**Durch die Geschichte scrollen:** Jedes Profil läuft chronologisch. Wer durch einen Feed scrollt, scrollt durch die Zeit ... vom Grundstückskauf am Canal Grande über den Auftrag an Veronese bis zum Verkauf der Bilder nach Modena. Jeder Sprung über einen @Namen zeigt dieselbe Zeit aus einem anderen Blickwinkel. So entsteht die Familiengeschichte Stück für Stück beim Erkunden des Netzwerks.

**Zeitleiste:** Zwischen Bild und Kommentaren (am Handy unter dem Bild) läuft eine dünne Leiste von 1540 bis 1748. Ein Punkt pro Jahr, der aktuelle Post leuchtet Cochenille-Rot. Lange stille Phasen sind gepunktet. So weiß man immer, wo man in der Geschichte steht.

**Zurück ins Gemälde:** Das runde Profilbild dreht sich alle 5 Sekunden wie eine Münze, auf der Rückseite erscheint das Gesicht der Person im Gemälde. Antippen öffnet das echte Gemälde mit der Person im Spotlight, alles andere ist abgedunkelt. Weitere Figuren sind antippbar und führen zu ihren Profilen. Wer nicht im Bild ist, bekommt einen Spruch („Nicht im Bild. Natürlich nicht.“).

**Zurück:** Ein Home-Button führt jederzeit zurück zum Grid, Esc oder der Zurück-Pfeil einen Schritt zurück.

---

## 5. Zwei Varianten (Spalte 5 „Building“: Konzept mit 2 Varianten)

Beide Varianten nutzen dieselben Inhalte. Sie unterscheiden sich in der **Art der Nutzung**: passiv schauen oder aktiv erkunden.

### Variante 1 ... Großer Screen neben dem Gemälde

Ein Live-Feed läuft automatisch als Loop (ca. 3 bis 5 Minuten): Posts erscheinen, Kommentare poppen nacheinander auf, ab und zu baut sich ein 🔥 Streit auf. Besucher schauen den Feed an wie das Gemälde selbst. Der Loop erzählt die Geschichte in „Episoden“ von 1571 bis zum Verkauf.

| Vorteile | Nachteile |
|---|---|
| Ideal für Recharger: nur schauen, kein Lesedruck | Kein eigenes Erkunden, @Namen nicht klickbar |
| Gruppen können gemeinsam zuschauen | Inhalte müssen als Loop dramaturgisch geplant werden |
| Keine Erklärung, keine Bedienung nötig | Hardware im Museum nötig |

**Prototyp:** animierte Sequenz (Figma Smart Animate oder Video) im echten Screenformat, gezeigt neben einer Abbildung des Gemäldes, damit die Proportionen sichtbar sind.

### Variante 2 ... Web-App per QR-Code

Ein QR-Code neben dem Gemälde öffnet die Web-App auf dem eigenen Smartphone. Hier steckt das volle Konzept: 3x3 Grid mit zufälligen Posts, Zoom in den Post, @Name öffnet das Profil, Scrollen durch die Geschichte. Das Gemälde mit getaggten Figuren ist ein zweiter Einstieg (eigener Tab).

| Vorteile | Nachteile |
|---|---|
| Keine Hardware für das Museum | Blick aufs Handy statt aufs Bild |
| Jeder erkundet im eigenen Tempo | Braucht mobile Daten oder Museums-WLAN |
| Zum Mitnehmen: weiterlesen nach dem Besuch | |

**Gegenmittel gegen den Handy-Blick:** Die Münze im Profil führt zurück ins Gemälde und zeigt, wo die Person steht (siehe Abschnitt 4).

**Prototyp:** umgesetzt als echte Web-App statt Figma-Klickstrecke (siehe Abschnitt 13).

### Kombination

Der große Screen zeigt die „Trending“-Posts und einen QR-Code: „Willst du mitlesen?“ So wird Variante 1 zum Einstieg in Variante 2: erst schauen, dann selbst erkunden.

---

## 6. Cast (Profile)

> Fakten stammen aus der Recherche auf dem Miro-Board und dem Fragenkatalog zum Cuccina-Zyklus (2017). Punkte mit **(prüfen)** vor der Abgabe noch gegenchecken.

| Profil | Wer? | Rolle im Feed |
|---|---|---|
| **@zuanna.cuccina** | Zuanna Cuccina, geb. de Mutti, die Mutter im Bild | Stolz auf ihr Cochenille-Kleid, Mittelpunkt der Familie |
| **@alvise.cuccina** | Zuannas Ehemann, Kaufmann, 1572 Taufpate von Veroneses Tochter, starb 1592 | Familienoberhaupt, bester Freund von Veronese, „geschäftlich unterwegs“ (Affäre erfunden) |
| **@antonio.cuccina** | Alvises jüngerer Bruder, im Bild rechts, geführt von Fides und Caritas; starb im August 1572 mit 28 am Fieber | Archiv-Profil |
| **@zuanne.cuccina** | Sohn von Alvise und Zuanna | |
| **@girolamo.cuccina** | Vater von Zuan' Antonio, Alvise und Antonio; kaufte 14 Jahre lang Grundstücke am Canal Grande und ließ den Palazzo 1559 bis 1563 bauen | Palast-Content, Immobilien-Flex |
| **@francesco.dimutti** | Zuannas Vater, hielt mit einem Partner das Importmonopol für Cochenille | Business-Account, Konkurrenz-Beef |
| **@paolo.veronese** | Der Maler, wohnte in derselben Pfarrei (San Felice) | Atelier-Posts, Behind the Scenes |
| **@inquisition_venezia** (+ **@inquisizione.roma**) | Lud Veronese 1573 vor, weil sein „Abendmahl“ zu weltlich war; Veronese benannte es um in „Gastmahl im Hause des Levi“ | Der Hater im Netzwerk |
| **@antonio.maria.cuccina** | Sohn von Francesco, verkaufte den Zyklus an den Herzog von Modena für einen Adelstitel, starb 1644 | Bekommt erst nach dem Verkauf den blauen Haken |
| **@duca.di.modena** | Käufer des Cuccina-Zyklus | „Neu in meiner Sammlung 😍“ |
| **@august.iii** | Kaufte 1746 Gemälde aus Modena für Dresden **(prüfen)** | Letzter Besitzerwechsel |
| **@gemaeldegalerie.dresden** | Heute | Letzter Post: „Jetzt bei uns zu sehen“ |
| **@fides.official** / **@caritas.official** | Die Tugenden im Bild | Spaß-Accounts, kommentieren das Geschehen |
| **@la.balia** | Die Amme mit dem Baby Zuanne Battista | Blick „von unten“ auf die reiche Familie |


### Profil @inquisition_venezia (Sant'Uffizio)

Der Bösewicht im Netzwerk. Kalter Behördenton, alles als Protokoll, keine Nettigkeiten. In den Kommentaren reagieren alle ängstlich oder sarkastisch. Darstellung nur angedeutet (leerer Scheiterhaufen, Boot im Nebel), passend zum Zeichenstil und museumstauglich. Venedig-spezifisch, damit es nicht „zu lose“ wird: Die Inquisition stand hier unter staatlicher Kontrolle, öffentliche Verbrennungen waren selten, Steinigungen gab es nicht.

| # | Post | Grundlage |
|---|---|---|
| 1 | **Vorladung:** Paolo Veronese, Ihr „Abendmahl“ ist zu weltlich. Er benennt es um in „Gastmahl im Hause des Levi“. | Fakt, 1573 **(prüfen)** |
| 2 | **Bücherverbrennung** auf der Piazza San Marco (Talmud) | Fakt, 1553 **(prüfen)** |
| 3 | **Liste verbotener Bücher** ... Venedig als Druckhauptstadt Europas | Fakt (Index) **(prüfen)** |
| 4 | **„Nächtliche Bootsfahrt in die Lagune“** ... Häretiker wurden in Venedig teils heimlich ertränkt | Fakt **(prüfen)**, nur angedeutet |
| 5 | **„Auslieferung erfolgreich“** ... Giordano Bruno in Venedig verhaftet (1592), Repost von @inquisizione.roma zur Verbrennung in Rom (1600) | Fakt **(prüfen)** |

**Kinder** (aus dem Stammbaum auf dem Board): Girolamo, Andrea, Domenico, Francesco, Zuanne, Marc' Antonio, Zuanne Battista (Baby, bei der Amme), Marietta. Je nach Umfang einzelne Kinder als eigene Profile oder nur als Erwähnungen.

---

## 7. Beziehungsnetz (wer mag wen)

| Beziehung | Ton | Grundlage |
|---|---|---|
| Familie Cuccina ↔ Veronese | ❤️ herzlich, Lob | Fakt: gleiche Pfarrei, Altarbild 1562, Patenschaft 1572 |
| Veronese ↔ Inquisition | 🔥 beefy | Fakt: Verhör 1573 |
| Francesco di Mutti ↔ Konkurrenz im Farbhandel | 🔥 beefy | Plausible Fiktion (Monopol ist Fakt) |
| Ahnen ↔ Antonio Maria (Verkauf der Bilder) | 🔥 enttäuscht | Plausible Fiktion |
| Fides / Caritas ↔ alle | 😇 moralische Kommentare | Fiktion (Spaß-Accounts) |
| Veronese ↔ Fides | 😅 | Fakt: Veronese hat ihren Kopf beim Malen geändert |

---

## 8. Beispielinhalte (Stand Prototyp)

Die ersten Entwürfe stehen auf dem Board in Spalte 4. Hier die überarbeiteten Fassungen, wie sie im Prototyp laufen. 🔴 = Siegel (Zustimmung), 🗡️ = Stilett (Ablehnung), ✝ = Kommentar aus dem Jenseits, ➜ = Sprung im Klickpfad.

### @zuanna.cuccina ... „Gestern Abend“ (Palazzo Cuccina, 1570er)

> *[Kupferstich mit Schraffur: ein Laib Brot, eine Coppa Rotwein und eine Kerze auf dem Tisch]*
> 🔴 1.204 Siegel · 🗡️ 12 Stilette
> **Caption:** Gestern Abend: frisches Brot und eine Coppa Wein. Mehr braucht es nicht. #bescheiden #dolcevita

- 🔴 **@caritas.official:** Bescheidenheit steht dir! 😘
- 🔴 **@francesco.dimutti:** Brot?? Ich hab dir doch Rebhühner geschickt, Tochter. 😅
- 🔴 **@paolo.veronese:** Dieses Licht auf dem Wein... darf ich das malen?
- 🗡️ **@la.balia:** Und die Reste bekommt wieder die Amme.
- 🔴 **@alvise.cuccina:** Tut mir leid, dass ich nicht da war... geschäftlich unterwegs.

### @alvise.cuccina ... „Geschenk“ (Venedig, 1570er)

> *[Linienzeichnung: ein Seidenhemd mit feiner Spitze, sorgfältig gefaltet]*
> 🔴 87 Siegel · 🗡️ 1.204 Stilette
> **Caption:** Ein kleines Geschenk für eine gute Bekannte. Seide aus Lucca, nur das Beste. 😏 #geschäftlich

- 🔴 **@veronica.franco:** Passt perfekt, Tesoro 💋 Kann es kaum erwarten bis nächsten Sonntag 😘
- 🗡️ **@zuanna.cuccina:** WELCHE „Bekannte“, Alvise?? „Geschäftlich unterwegs“, ja?
- 🗡️ **@antonio.cuccina:** Oida... das sieht ganz Venedig.
- 🗡️ **@fides.official:** Ich stehe in eurem Familienbild. Nur zur Erinnerung. 😇
- 🗡️ **@inquisition_venezia:** Ehebruch? Notiert. 📝 ➜

### @paolo.veronese ... „Planänderung“ (Atelier, Venedig, um 1571)

> *[Kohlezeichnung mit dichter Schraffur: eine schwere, eisenbeschlagene Kellertür mit Vorhängeschloss]*
> 🔴 3.580 Siegel · 🗡️ 420 Stilette
> **Caption:** Kleine Planänderung beim Cuccina-Auftrag. Manchmal muss ein Kind weichen, damit die Komposition atmet. Keine Sorge, es ist jetzt an einem ... ruhigen Ort. #behindthescenes #übermalt

- 🔴 **@fides.official:** Und meinen Kopf hast du auch geradegerückt, danke 🙏
- 🔴 **@alvise.cuccina:** Meister, du machst das schon ❤️
- 🗡️ **@inquisition_venezia:** Wir behalten deine Bilder im Auge.
- 🗡️ **@paolo.veronese:** @inquisition_venezia, hat jemand die 0 gewählt? 🙄
- 🗡️ **@zuanna.cuccina:** Moment... hab ich mich schon wieder verzählt?? 😳😱 ➜

### @zuanna.cuccina ... „Familienbild fertig“ (Palazzo Cuccina, um 1571)

> *[Zeichnung: Veronese zeigt auf das fertige Familienbild, Zuannas rotes Kleid als einziger Farbfleck]*
> 🔴 2.310 Siegel · 🗡️ 58 Stilette
> **Caption:** Unser Familienbild ist fertig 🖼️ Vier Meter Cuccina, gemalt vom Meister persönlich. #veronese #familygoals

- 🔴 **@fides.official:** Ich steh in der Mitte. Die nächste Runde geht auf mich! 😎
- 🗡️ **@zuanna.cuccina:** Hab nachgezählt, @paolo.veronese. Da fehlt eins... 😤
- 🔴 **@veronica.franco:** Schönes Kleid, Signora. Ihr Mann hat Geschmack... das weiß ich aus erster Hand. 💋 ➜
- 🗡️ **@zuanna.cuccina:** @veronica.franco, was soll das heißen, du Kurtisane?! 😡 / Anwalt ist eingeschaltet! 📜
- 🔴 **@veronica.franco:** @zuanna.cuccina, und stolz drauf... sue me! 💋

### @antonio.maria.cuccina ... „Endlich adelig“ (Palazzo Cuccina, 1640er)

> *[Zeichnung: leere Wand mit hellen Flecken, wo die Bilder hingen, ein Schild „VENDUTO“]*
> 🔴 14 Siegel · 🗡️ 9.800 Stilette
> **Caption:** Endlich adelig! ✅ / Ein paar alte Bilder gegen einen Titel. Fairer Deal. #upgrade #venduto

- 🗡️ **@girolamo.cuccina ✝:** 14 Jahre Grundstücke gekauft. Und DU verkaufst die Bilder?! 😡
- 🗡️ **@zuanna.cuccina ✝:** Mein Kleid hängt jetzt in Modena. Danke für nichts.
- 🔴 **@paolo.veronese ✝:** Wenigstens werden sie noch angeschaut.
- 🔴 **@duca.di.modena:** Schmücken jetzt meinen Palast. 😌
- 🗡️ **@familia.cuccina:** Dieses Konto wird in Kürze stillgelegt. ➜

---

## 9. UI- und Designelemente

- **Instagram-Muster als Version von 1571:** Explore-Grid, Post-Ansicht, Kommentare, Profilkopf mit Bio, Gefolge und Siegeln ... alles auf Pergament und in Tinte
- **Wachssiegel 🔴 statt Likes, Stilett 🗡️ für Ablehnung**
- **Zeichnungen statt Fotos:** Linienkunst bis Kohle mit Schraffur
- **Schriften:** IM Fell English für Titel, EB Garamond für Text, Caveat als Handschrift in den Kommentaren (alle lokal eingebunden, funktioniert offline)
- **Gefolge-Zahlen als Statussymbol:** reich = viel Gefolge
- **Verifizierter Haken:** für echte Berühmtheiten (Veronese, Veronica Franco)
- **Datums- und Ortszeile:** an jedem Post („Rialto, Venedig · 1560er“)
- **Zeitleiste 1540 bis 1748** in jedem Post
- **Wahrheits-Rahmen und Cartellino** (siehe Abschnitt 10)
- **Münz-Profilbild mit Spotlight im Gemälde** (siehe Abschnitt 4)
- **Zoom-Animation:** vom Grid in den Post
- **Kommentare aus dem Jenseits:** ✝ am Namen, leicht verblasst
- **Visueller Stil:** vertraute Social-Media-Struktur im Look von 1571, Akzentfarben aus dem Gemälde (Cochenille-Rot, Gold)
- **Bedienung:** eigenes Handy per QR-Code (Variante 2), große Touch-Flächen, Home-Button immer sichtbar

---

## 10. Fakten und Fiktion

Der Feed mischt belegte Fakten mit erfundenem Alltag und Dialog. Damit Besucher dem Museum weiter vertrauen können, ist das sichtbar markiert:

| Rahmen | Bedeutung | Beispiele |
|---|---|---|
| 🟨 **Gold** | historisch belegt | übermaltes Kind, Familienbild um 1571, Verhör Veronese 1573, Terze rime 1575, Prozess gegen Veronica Franco 1580, Veroneses Tod 1588, Verkauf nach Modena, 1748 |
| ⬜ **Silber** | frei nach der Geschichte | Palazzo am Canal Grande, Cochenille-Ladung |
| ▫️ **Grau (blass)** | frei erfunden | Brot und Wein, Seidenhemd für Veronica |

- **Cartellino:** Unter gold und silber gerahmten Posts hängt ein kleines Pergament-Schild („📜 Historisch belegt“ bzw. „📜 Frei nach der Geschichte“). Antippen öffnet ein Popup mit **zwei Sätzen Hintergrund und Quelle**, kein Link nach außen.
- **Legende** unter dem Grid erklärt die drei Rahmen.
- **Fiktion** (Alltag, Tonfall, Streit, die Affäre) ist bewusst überzeichnet.
- **Noch zu prüfen:** 1748 (Ende der Blutlinie, Palazzo an die Familie Tiepolo), Verkauf an Modena für einen Adelstitel, Quellenangaben der Cartellini (Rosenthal 1992, Ridolfi 1648, Verhörprotokoll vom 18. Juli 1573).

---

## 11. Umfang für den Prototyp (bis Montag)

Vollständig: 8 Profile × 5 Posts × 5 Kommentare = **200 Kommentare**. Für den Prototyp reduziert:

- **3 bis 4 Profile komplett** (Vorschlag: @zuanna.cuccina, @paolo.veronese, @antonio.maria.cuccina, @francesco.dimutti)
- Übrige Profile mit Profilkopf und 1 bis 2 Posts, Rest als Platzhalter
- **Variante 1:** animierter Loop mit einigen Episoden (z. B. „Das Kleid“, „Planänderung“, „Neuer Titel“)
- **Variante 2 Screens:** Startscreen Grid, Gemälde-Tab mit getaggten Figuren, Post-Ansicht, Profil-Ansicht
- **Klickpfad:** Grid → Post → @Name → Profil → Post zum Vorführen

---

## 12. Offene Fragen

- ~~Figma-Prototyp oder Wireframes in Miro?~~ Entschieden: echte Web-App
- Welche Fakten mit **(prüfen)** müssen wir noch absichern? (Liste in Abschnitt 10)
- ~~Wie viel Fiktion ist für den Kurs in Ordnung?~~ Gelöst über die Wahrheits-Rahmen
- ~~Dürfen Bildausschnitte des Gemäldes verwendet werden?~~ Das Gemälde ist gemeinfrei (Google Art Project via Wikimedia Commons). Post-Bilder sind eigene, KI-unterstützte Zeichnungen.
- Wie lang soll eine durchschnittliche Nutzung dauern (Ziel z. B. 3 bis 5 Minuten)?

---

## 13. Prototyp-Plan (Spalte 6 „Prototype“)

**Aufgabe laut Board:** UX-Methode für die Umsetzung wählen und Prototyp bauen. Ein Videorecording (Screencast) reicht. Eine Mindest- oder Maximallänge ist auf dem Board nicht angegeben.

**Entscheidungen**

- **Umsetzung:** echte, kleine Web-App (HTML/CSS/JS), keine Figma-Klickstrecke
- **UX-Methode:** Rapid / High-Fidelity Prototyping
- **Variante:** Variante 2 ... Web-App per QR-Code
- **Format:** Bildschirmgröße 16:9 (Tablet quer bzw. Desktop), responsiv auch fürs Smartphone
- **Sprache:** Deutsch. Umgangssprache: „Digga“, „Deine Mudda“, „Yo!“, „Oida“, „Bruder“, Englisch nur gezielt als Gag
- **Bilder:** generierte und mit Gemini überarbeitete Zeichnungen (Linienkunst bis Kohle mit Schraffur), 13 Stück
- **Ablauf im Video:** frei durchklicken, auf jedem Screen ca. 30 Sekunden verweilen

**Cast**

| Profil | Rolle | Posts |
|---|---|---|
| @zuanna.cuccina | Hauptfigur | 3 |
| @alvise.cuccina | Hauptfigur | 2 |
| @paolo.veronese | Hauptfigur | 2 |
| @veronica.franco | Nebenfigur | 2 |
| @inquisition_venezia | Nebenfigur | 2 |
| @antonio.maria.cuccina | Nebenfigur (Verkauf, Kommentare aus dem Jenseits ✝) | 1 |
| @familia.cuccina | Familienkonto (stillgelegt 1748) | 1 |

Dazu 8 Archiv-Profile ohne eigene Posts (Girolamo, Antonio, Francesco di Mutti, die Amme, Fides, Caritas, ein Rivale, der Herzog von Modena). Insgesamt 13 Posts, davon 9 zufällig im Start-Grid.

---

## 14. Klickpfad fürs Video (4 Akte und Finale, ca. 3:30 Min.)

**Timing:** 11 Posts × ca. 15 Sek. lesen + 10 Übergänge × ca. 3 Sek. (Post → Profil → Post) + Finale ca. 15 Sek. ≈ 3:30 Min.

Ablauf pro Station: Post lesen → Kommentar mit @Name antippen → Profil → Post antippen. ➜ = Sprung-Kommentar. Rahmen: 🟨 Gold = belegt, ⬜ Silber = frei nach der Geschichte, ▫️ Grau = erfunden. Der Film endet nicht im Feed, sondern im Gemälde.

| # | Station | Bild | Rahmen | ➜ Sprung |
|---|---|---|---|---|
| 0 | Start-Grid | 9 zufällige Posts (Zuannas „Neues Zuhause“ ist immer dabei) | | Zuannas Post antippen |
| | **Akt 1 · Aufstieg** | | | |
| 1 | @zuanna.cuccina · „Neues Zuhause 🏛️“ (1560er) | zuanna_01_new-home | ⬜ Silber | 🔴 @alvise.cuccina: „Mein Palazzo, mein Kanal, meine Frau, mein Block...! 🎤“ |
| 2 | @alvise.cuccina · „Ladung angekommen 🚢“ (1560er) | alvise_01_shipment | ⬜ Silber | 🔴 @paolo.veronese: „Das teuerste Rot der Welt. I can haz? 🥹“ |
| | **Akt 2 · Höhepunkt** | | | |
| 3 | @paolo.veronese · „Planänderung“ (um 1571) | veronese_01_change-of-plans | 🟨 Gold | 🗡️ @zuanna.cuccina: „Moment... hab ich mich schon wieder verzählt?? 😳😱“ |
| 4 | @zuanna.cuccina · „Familienbild fertig 🖼️“ (um 1571) | zuanna_03_family-portrait | 🟨 Gold | 🔴 @veronica.franco: „Schönes Kleid, Signora. Ihr Mann hat Geschmack... das weiß ich aus erster Hand. 💋“ ← Auftritt der Kurtisane (danach: „du Kurtisane?!“ ... „und stolz drauf... sue me! 💋“) |
| | **Akt 3 · Risse (die Affäre eskaliert)** | | | |
| 5 | @veronica.franco · „Terze rime 📜“ (1575) | veronica_01_poetry-book | 🟨 Gold | 🔴 @alvise.cuccina: „Lese ich heute Nacht. Rein literarisch.“ |
| 6 | @alvise.cuccina · „Geschenk“ (1570er) | alvise_02_gift | ▫️ Grau | 🗡️ @inquisition_venezia: „Ehebruch? Notiert. 📝“ (dazu Veronica: „Passt perfekt, Tesoro 💋“, Zuanna: „WELCHE „Bekannte“, Alvise??“) |
| 7 | @inquisition_venezia · „Vorladung: Signora Veronica Franco“ (1580) | inquisition_01_summons-1580 | 🟨 Gold | 🗡️ @veronica.franco: „Ich komme. Und ich gehe auch wieder. 💅“ |
| 8 | @veronica.franco · „Freigesprochen 💅“ (1580) | veronica_02_acquitted | 🟨 Gold | 🔴 @paolo.veronese: „Glückwunsch! Ich hatte 1573 weniger Glück. 🙄“ |
| | **Akt 4 · Fall** | | | |
| 9 | @paolo.veronese · „Letztes Bild“ (1588) | veronese_02_last-painting | 🟨 Gold | 🔴 @antonio.maria.cuccina: „Keine Sorge, auf deine Bilder passe ich gut auf. 😇“ |
| 10 | @antonio.maria.cuccina · „Endlich adelig ✅“ (1640er) | antoniomaria_01_sold | 🟨 Gold | 🗡️ @familia.cuccina: „Dieses Konto wird in Kürze stillgelegt.“ |
| 11 | @familia.cuccina · „Dieses Konto wurde 1748 stillgelegt.“ (1748) | familia_01_account-closed | 🟨 Gold | @familia.cuccina im Kopf des Posts antippen |
| | **Finale · zurück ins Bild** | | | |
| 12 | Profil @familia.cuccina (Banner: „Dieses Konto wurde 1748 stillgelegt.“) | | | Warten, bis die Münze sich dreht (ca. 4 Sek.), dann antippen |
| 13 | Gemälde mit Spotlight auf der ganzen Familie: „Die ganze Familie. Fast.“ | painting_veronese-cuccina | | Ende. Ein paar Sekunden stehen lassen. |

### Abseits des Pfads (im Grid und in den Profilen entdeckbar)
- @zuanna.cuccina · „Gestern Abend“ (Brot und Wein, Alvise „geschäftlich unterwegs“): versteckter Hinweis auf die Affäre
- @inquisition_venezia · „Protokoll: Signor Veronese“ (1573, sein „Abendmahl“ zeigt Narren, Hunde und Betrunkene) · Bild: inquisition_02_record-1573

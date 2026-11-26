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
- **Sprache:** heutige Umgangssprache in Maßen. „gonna“ und „bro“ gehen, „bruh“ und „finna“ nicht. Grammatik ist immer korrekt (etwas basiert *auf* etwas, nicht „off of“).
- **Story:** Aufstieg und Fall der Familie ist die Haupthandlung (Palazzo am Canal Grande ... Auftrag an Veronese ... Verkauf der Bilder für einen Adelstitel ... 1748 ausgestorben). Das erfundene Familiendrama (Affären, übermalte Kinder, Erbstreit) läuft als Nebenhandlung und befeuert den Fall.
- **Tote kommentieren weiter** ✝ ... z. B. Girolamo unter dem Verkaufspost seines Nachfahren. Kommentare aus dem Jenseits bekommen ein kleines ✝ am Namen.
- **Prominenz der Zeit:** echte Berühmtheiten mischen mit, z. B. **@veronica.franco**, Kurtisane und Dichterin in Venedig (Affäre mit Antonio ist erfunden).
- **Look:** kein Instagram-Klon, sondern eine Version von 1571 ... Pergament, Tinte, **Wachssiegel 🔴 statt Likes**. Das Gegenstück für negative Kommentare ist noch offen (Ideen: gebrochenes schwarzes Siegel, Stilett, Daumenbiss).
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
  - ❤️ steht für **positive Kommentare** ... Lob, Zuneigung, Schwärmerei
  - 🔥 steht für **negative Kommentare** ... Spott, Kritik, Neid („beefy“)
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

**Zurück:** Ein Home-Button führt jederzeit zurück zum Grid.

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

**Gegenmittel gegen den Handy-Blick:** „Schau mal genau hin“-Hinweise in Posts führen zurück zu Details im Gemälde.

**Prototyp:** klickbarer Mobile-Prototyp in Figma.

### Kombination

Der große Screen zeigt die „Trending“-Posts und einen QR-Code: „Willst du mitlesen?“ So wird Variante 1 zum Einstieg in Variante 2: erst schauen, dann selbst erkunden.

---

## 6. Cast (Profile)

> Fakten stammen aus der Recherche auf dem Miro-Board. Punkte mit **(prüfen)** vor der Abgabe noch gegenchecken.

| Profil | Wer? | Rolle im Feed |
|---|---|---|
| **@zuanna.cuccina** | Zuanna Cuccina, geb. de Mutti, die Mutter im Bild | Stolz auf ihr Cochenille-Kleid, Mittelpunkt der Familie |
| **@antonio.cuccina** | Ehemann von Zuanna **(prüfen)** | Familienoberhaupt, Auftraggeber |
| **@alvise.cuccina** | Bruder **(prüfen)**, 1572 Taufpate von Veroneses Tochter | Bester Freund von Veronese |
| **@zuanne.cuccina** | Bruder **(prüfen)** | |
| **@girolamo.cuccina** | Kaufte 14 Jahre lang Grundstücke am Canal Grande für den Palast | Palast-Content, Immobilien-Flex |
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

## 8. Beispielinhalte (auch auf dem Board, Spalte 4)

### @zuanna.cuccina ... „Gestern Abend“ (Venedig, Palazzo Cuccina, 1571)

> *[Zeichnung mit Schraffur: Ein Laib Brot und eine Coppa Rotwein auf dem Tisch, Kerzenlicht]*
> 🔴 1.204 Siegel
> **Caption:** Gestern Abend: frisches Brot und eine Coppa Wein. Mehr braucht es nicht. #bescheiden #dolcevita

- ❤️ **@caritas.official:** Bescheidenheit steht dir!
- ❤️ **@francesco.dimutti:** Brot?? Ich hab dir doch Rebhühner geschickt, Tochter 😅
- ❤️ **@paolo.veronese:** Dieses Licht auf dem Wein ... darf ich das malen?
- 🔥 **@la.balia:** Und die Reste kriegt wieder die Amme.
- ❤️ **@antonio.cuccina:** Tut mir leid, dass ich nicht da war ... geschäftlich unterwegs.

### @antonio.cuccina ... „Geschenk“ (Venedig, 1571)

> *[Linienzeichnung: Ein Seidenhemd mit feiner Spitze, sorgfältig gefaltet]*
> 🔴 87 Siegel
> **Caption:** Ein kleines Geschenk für eine gute Freundin. Seide aus Lucca, nur das Beste. 😏 #geschäftlich

- ❤️ **@veronica.franco:** Passt perfekt, Tesoro 💋 Kann es kaum erwarten bis nächsten Sonntag 😘
- 🔥 **@zuanna.cuccina:** WELCHE Freundin, Antonio?? „Geschäftlich unterwegs“, ja?
- 🔥 **@alvise.cuccina:** Bruder ... das sieht ganz Venedig.
- 🔥 **@fides.official:** Ich stehe in eurem Familienbild. Nur zur Erinnerung. 😇
- ❤️ **@paolo.veronese:** Schöner Faltenwurf. Rein künstlerisch betrachtet.

### @paolo.veronese ... „Planänderung“ (Atelier, Venedig, um 1571)

> *[Kohlezeichnung mit dichter Schraffur: Eine schwere, eisenbeschlagene Holztür mit großem Vorhängeschloss in einem dunklen, modrigen Kellergewölbe]*
> 🔴 3.580 Siegel
> **Caption:** Kleine Planänderung beim Cuccina-Auftrag. Manchmal muss ein Kind weichen, damit die Komposition atmet. Keine Sorge, es ist jetzt an einem ... ruhigen Ort. #behindthescenes #übermalt

- 🔥 **@zuanna.cuccina:** Moment ... WELCHES Kind?? 😳
- ❤️ **@fides.official:** Und meinen Kopf hast du auch geradegerückt, danke 🙏
- ❤️ **@alvise.cuccina:** Meister, du machst das schon ❤️
- 🔥 **@inquisition_venezia:** Wir behalten deine Bilder im Auge.
- 🔥 **@paolo.veronese:** @inquisition_venezia schon wieder ihr 🙄

### @antonio.maria.cuccina ... „Neuer Titel“ (Idee, noch nicht auf dem Board)

> **Caption:** Endlich adelig ✅ Ein paar alte Bilder gegen einen Titel, fairer Deal. #upgrade

- ❤️ **@duca.di.modena:** Danke für die Bilder, schmücken jetzt meinen Palast 😌
- 🔥 **@girolamo.cuccina ✝:** 14 Jahre Grundstücke gekauft. Und DU verkaufst die Bilder?!
- 🔥 **@zuanna.cuccina ✝:** Mein Kleid hängt jetzt in Modena. Danke für nichts.
- ❤️ **@paolo.veronese ✝:** Wenigstens werden sie noch angeschaut.
- ❤️ **@gemaeldegalerie.dresden:** Wir sehen uns 1746 😉 **(prüfen)**

---

## 9. UI- und Designelemente

- **Instagram-Muster als Version von 1571:** Grid, Post-Ansicht, Kommentare, Profilkopf mit Bio, Follower, Story-Highlights ... alles auf Pergament und in Tinte
- **Wachssiegel 🔴 statt Likes**
- **Zeichnungen statt Fotos:** Linienkunst bis Kohle mit Schraffur
- **Follower-Zahlen als Statussymbol:** reich = viele Follower
- **Verifizierter Haken:** Antonio Maria bekommt ihn erst nach dem Kauf des Adelstitels
- **Story-Highlights pro Profil:** z. B. „Palazzo“, „Cochenille-Business“, „Unser Bild“
- **Datums- und Ortszeile:** an jedem Post („Venedig, 1571“)
- **Zoom-Animation:** vom Grid in den Post
- **Visueller Stil:** vertraute Social-Media-Struktur im Look von 1571, Akzentfarben aus dem Gemälde (Cochenille-Rot, Ultramarin)
- **Bedienung:** Touchscreen im Museum, große Touch-Flächen, Home-Button immer sichtbar, Auto-Reset nach Inaktivität

---

## 10. Fakten und Fiktion

Der Feed mischt belegte Fakten mit erfundenem Alltag und Dialog. Das sollte für Besucher erkennbar bleiben:

- **Fakten** (z. B. Cochenille-Monopol, Patenschaft 1572, Inquisition 1573, Verkauf an Modena) stehen in Captions und tragen Jahr und Ort.
- **Fiktion** (Alltag, Tonfall, Streit) ist bewusst überzeichnet.
- **Idee:** ein kleines „📜 Fakt“-Badge an Posts mit belegtem Inhalt. Ein Tap öffnet eine kurze Quelle oder Erklärung.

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

- Figma-Prototyp oder Wireframes in Miro?
- Welche Fakten mit **(prüfen)** müssen wir noch absichern?
- Wie viel Fiktion ist für den Kurs in Ordnung?
- Dürfen Bildausschnitte des Gemäldes als Post-Bilder verwendet werden (Rechte der Gemäldegalerie)?
- Wie lang soll eine durchschnittliche Nutzung dauern (Ziel z. B. 3 bis 5 Minuten)?

---

## 13. Prototyp-Plan (Spalte 6 „Prototype“)

**Aufgabe laut Board:** UX-Methode für die Umsetzung wählen und Prototyp bauen. Ein Videorecording (Screencast) reicht. Eine Mindest- oder Maximallänge ist auf dem Board nicht angegeben.

**Entscheidungen**

- **Umsetzung:** echte, kleine Web-App (HTML/CSS/JS), keine Figma-Klickstrecke
- **UX-Methode:** Rapid / High-Fidelity Prototyping
- **Variante:** Variante 2 ... Web-App per QR-Code
- **Format:** Bildschirmgröße 16:9 (Tablet quer bzw. Desktop), responsiv auch fürs Smartphone
- **Sprache:** Deutsch. Umgangssprache: „Digga“, „Deine Mudda“, „Yo!“ (statt englischer Einsprengsel)
- **Bilder:** generierte Zeichnungen (Linienkunst bis Kohle mit Schraffur), wie die ersten drei Beispiel-Posts
- **Ablauf im Video:** frei durchklicken, auf jedem Screen ca. 30 Sekunden verweilen

**Cast**

| Profil | Rolle | Posts |
|---|---|---|
| @zuanna.cuccina | Hauptfigur | 3 |
| @antonio.cuccina | Hauptfigur | 3 |
| @paolo.veronese | Hauptfigur | 3 |
| @veronica.franco | Nebenfigur | 1 bis 2 |
| @inquisition_venezia | Nebenfigur | 1 bis 2 |
| @antonio.maria.cuccina | Nebenfigur (Verkauf, Kommentare aus dem Jenseits ✝) | 1 bis 2 |

Insgesamt ca. 12 bis 15 Posts, davon 9 zufällig im Start-Grid.

---

## 14. Klickpfad fürs Video (4 Akte, ca. 3:15 Min.)

**Timing:** 11 Posts × ca. 15 Sek. lesen + 10 Übergänge × ca. 3 Sek. (Post → Profil → Post) ≈ 3:15 Min.

Ablauf pro Station: Post lesen → Kommentar mit @Name antippen → Profil → Post antippen. ➜ = Sprung-Kommentar.

### Akt 1 · Aufstieg
| # | Station | Bild | ➜ Sprung |
|---|---|---|---|
| 0 | Start-Grid | 9 zufällige Posts | Zuannas Post antippen |
| 1 | @zuanna.cuccina · „Neues Zuhause 🏛️“ | zuanna_01_palazzo | 🔴 @antonio.cuccina: „Mein Palazzo, meine Frau, mein Kanal. 😎“ |
| 2 | @antonio.cuccina · „Ladung angekommen 🚢“ | antonio_01_ladung | 🔴 @paolo.veronese: „Das teuerste Rot der Welt. Ich nehm alles.“ |

### Akt 2 · Höhepunkt
| 3 | @paolo.veronese · „Planänderung“ | Kellertür | 🧤 @zuanna.cuccina: „Moment ... WELCHES Kind?? 😳“ |
|---|---|---|---|
| 4 | @zuanna.cuccina · „Familienbild fertig 🖼️“ | zuanna_03_familienbild | 🔴 @veronica.franco: „Schönes Kleid, Signora. Ihr Mann hat Geschmack ... das weiß ich aus erster Hand. 💋“ ← Auftritt der Kurtisane |

### Akt 3 · Risse (die Affäre eskaliert)
| 5 | @veronica.franco · „Terze rime 📜“ (1575 **(prüfen)**) | veronica_01_terze-rime | 🔴 @antonio.cuccina: „Lese ich heute Nacht. Rein literarisch.“ |
|---|---|---|---|
| 6 | @antonio.cuccina · „Geschenk“ (Seidenhemd) | Seidenhemd | 🧤 @inquisition_venezia: „Ehebruch? Notiert. 📝“ (dazu Veronica: „Passt perfekt, Tesoro 💋 Kann es kaum erwarten bis nächsten Sonntag 😘“, Zuanna: „WELCHE Freundin, Antonio??“) |
| 7 | @inquisition_venezia · „Vorladung: Signora Veronica Franco“ (1580 **(prüfen)**) | inquisition_01_vorladung_1580 | 🧤 @veronica.franco: „Ich komme. Und ich gehe auch wieder. 💅“ |
| 8 | @veronica.franco · „Freigesprochen 💅“ | veronica_02_freigesprochen | 🔴 @paolo.veronese: „Glückwunsch! Ich hatte 1573 weniger Glück. 🙄“ |

### Akt 4 · Fall
| 9 | @paolo.veronese · „Letztes Bild“ (1588 **(prüfen)**) | veronese_03_letztes-bild | 🔴 @antonio.maria.cuccina: „Keine Sorge, auf eure Bilder passe ich gut auf. 😇“ |
|---|---|---|---|
| 10 | @antonio.maria.cuccina · „Endlich adelig ✅“ | antoniomaria_01_venduto | 🧤 @familia.cuccina: „Dieses Konto wird in Kürze stillgelegt.“ |
| 11 | @familia.cuccina · „Dieses Konto wurde 1748 stillgelegt.“ | familia_01_stillgelegt | Ende |

### Abseits des Pfads (im Grid und in den Profilen entdeckbar)
- @zuanna.cuccina · „Gestern Abend“ (Brot und Wein, Antonio „geschäftlich unterwegs“): versteckter Hinweis auf die Affäre
- @inquisition_venezia · „Protokoll: Signor Veronese“ (1573, sein „Abendmahl“ zeigt Narren, Hunde und Betrunkene) · Bild: inquisition_02_protokoll-hund

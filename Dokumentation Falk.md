# @familia.cuccina

**Konzept für eine interaktive Museumsinstallation zu Paolo Veroneses „Die Madonna der Familie Cuccina“**

Projektdokumentation · Falk · Gruppe 08 (Falk und Jens)

## 1. Einleitung und Motivation

Auf Paolo Veroneses Gemälde „Die Madonna der Familie Cuccina“ aus der Zeit um 1571 begegnet die Familie der Madonna mit dem Christuskind. Zugleich zeigt sie sich in kostbaren Gewändern und vor ihrem Palast. Mich interessierte, wie sich diese öffentliche Darstellung von Frömmigkeit und gesellschaftlichem Rang heute vermitteln lässt. Was würde die Familie von sich zeigen, wenn sie ihre Geschichte in einem sozialen Netzwerk erzählen könnte? [Objektdatensatz der Gemäldegalerie Alte Meister Dresden][skd]

Daraus entstand in unserer Gruppe die Idee zu **@familia.cuccina**. In einem fiktiven sozialen Netzwerk veröffentlichen die Familie, Veronese und Menschen aus dem Umfeld Beiträge. Die Posts greifen Details und Ereignisse aus der Geschichte des Gemäldes auf. Die Kommentare zeigen unterschiedliche Perspektiven auf dieselbe Situation und führen zu weiteren Figuren. Die Anwendung soll Besucherinnen und Besucher dabei unterstützen, Zusammenhänge zwischen dem Bild, der Familie und dem Venedig der Renaissance selbst zu entdecken.

## 2. Analyse

### 2.1 Informationen sammeln

Für die Informationssammlung nutzten wir **Sekundärrecherche**. Ausgangspunkt war das bereitgestellte Museums- und Fachmaterial. Der Fragenkatalog, das Informationsblatt zum Cuccina-Zyklus, die beschriftete Bildtafel und der Beitrag zur Maltechnik liefern unterschiedliche Zugänge zum Werk. Für die Installation waren vor allem Angaben interessant, die sich am Gemälde wiederfinden oder als Ausgangspunkt für einen kurzen Beitrag eignen.

| Recherchethema | Ergebnis für das Konzept |
| --- | --- |
| Bildaufbau und Figuren | Madonna, Kind und Heilige stehen der Familie gegenüber. Die theologischen Tugenden Glaube, Hoffnung und Liebe verbinden die Figurengruppen. Die beschriftete Vorlage hilft bei der Orientierung und weist unsichere Zuordnungen einzelner Kinder aus. [Informationsblatt][infoblatt], [Figurenübersicht][figuren] |
| Familie, Handel und Palazzo | Die Familie gelangte durch den Stoffhandel zu Wohlstand. Der Palazzo am Canal Grande und sein halböffentlicher Empfangssaal, der *portego*, zeigen, wie sie ihren gesellschaftlichen Rang sichtbar machte. [Informationsblatt][infoblatt], [Fragenkatalog][fragen] |
| Farbe und Malprozess | Im Farblack von Zuannas gemaltem Gewand ist Cochenille nachgewiesen. Ihr Vater Francesco di Mutti hielt mit einem Partner das Importmonopol für den Farbstoff. Die Untersuchung zeigt außerdem, dass Veronese die Kopfhaltung der Figur des Glaubens während des Malens änderte. [Giebe, Fuhrmann und Herm, S. 84–85 und 88][maltechnik] |
| Weg des Zyklus | Francesco I., Herzog von Modena, erwarb die Bilder 1645. 1746 gelangten sie nach Dresden. Der Besitzerwechsel eröffnet einen Erzählabschnitt nach der Entstehung des Gemäldes. [SKD, Jahresbericht 2015, S. 54][provenienz] |

![Beschriftete Reproduktion mit Madonna und Heiligen links, der Familie rechts und den Tugenden im Übergang](dokumentation-bilder/figuren-im-gemaelde.png)

*Abb. 1. Figurenübersicht zu Paolo Veroneses „Die Madonna der Familie Cuccina“, um 1571, Gal.-Nr. 224, mit Reproduktion vor der Restaurierung. Fragezeichen kennzeichnen unsichere Zuordnungen. Ausschnitt aus der [Projektunterlage „Familie Cuccina“][figuren].*

### 2.2 Informationen strukturieren

Beim **Affinity Diagramming** werden einzelne Notizen nach inhaltlicher Nähe gruppiert und die entstandenen Gruppen benannt. Auf dieser Ebene ließen sich Bild und Figuren, Familie und Handel, Malprozess sowie Besitzerwechsel als zusammengehörige Themen herausarbeiten. Abb. 2 fasst zusammen, wie sich die Themen in Beiträge und Einstiege übertragen lassen. [GOV.UK, Affinity Diagramming][affinity]

![Vier Themencluster verbinden Bild und Figuren, Familie und Handel, Malprozess sowie Besitzerwechsel mit möglichen Beiträgen](dokumentation-bilder/recherche-cluster.png)

*Abb. 2. Thematische Ordnung der Rechercheergebnisse und Übertragung in die geplante Web-App. Nachträgliche Darstellung des Affinity Diagramming anhand der Projektunterlagen.*

Das **Mind Mapping** macht Querverbindungen zwischen diesen Themen sichtbar. Abb. 3 zeigt das am Beispiel von Zuannas rotem Gewand. Vom Kleid führen Verbindungen zum Bild, zum Farblack, zum Cochenillehandel und zur Frage, wie sich die Familie öffentlich darstellte. Solche Bezüge liefern Anknüpfungspunkte für Posts und Profilwechsel. Eine zeitliche Ordnung vom Palazzo und Bildauftrag bis zum Verkauf ergänzt das Beziehungsnetz.

![Mindmap verbindet Zuannas rotes Gewand mit Gemälde, Farbmaterial, Handel und Repräsentation](dokumentation-bilder/mindmap-gewand.png)

*Abb. 3. Mindmap zu Zuannas rotem Gewand. Nachträgliche Darstellung anhand der recherchierten Zusammenhänge.*

## 3. Nutzeranalyse

### 3.1 Personas

Das Konzept orientiert sich an drei Besuchsmotiven. Ein **Recharger** sucht einen ruhigen, leicht zugänglichen Museumsbesuch und soll sich bereits über die Illustrationen und kurze Beiträge orientieren können. Ein **Facilitator**, etwa eine Begleitperson mit Kindern, braucht einen gemeinsamen Gesprächsanlass. Dafür eignen sich sichtbare Details wie Zuannas rotes Kleid, die sich am Original wiederfinden lassen. Ein **Explorer** möchte aus eigener Neugier Zusammenhänge erschließen. Für diese Nutzung bietet die Verlinkung der Profile mehrere Wege durch die Geschichte. Abb. 4 übersetzt die drei Besuchsmotive in Entwurfsannahmen für die Anwendung. [John H. Falk, *Identity and the Museum Visitor Experience*][besuchsmotive]

![Drei Persona-Karten mit Besuchssituationen und Gestaltungsanforderungen für Recharger, Facilitator und Explorer](dokumentation-bilder/personas.png)

*Abb. 4. Recharger, Facilitator und Explorer mit Beispielen für die Nutzung vor dem Gemälde. Nachträgliche Darstellung anhand der Personas im Projektkonzept.*

### 3.2 Card Sorting

**Card Sorting** dient dazu, Begriffe und Inhalte zu gruppieren und daraus Hinweise für eine verständliche Navigation abzuleiten. Für @familia.cuccina stellt sich dabei etwa die Frage, ob Besucherinnen und Besucher das Cochenille-Thema über eine Person, ein Bilddetail oder ein Ereignis suchen würden. Die Skizze in Abb. 5 zeigt eine mögliche Gruppierung mit Begriffen aus dem Projekt. Ein Protokoll mit den konkreten Sortierungen liegt für diese Dokumentation bislang nicht vor. Im Entwurf können unterschiedliche Einstiege zum gleichen Thema führen. Das rote Gewand ist beispielsweise sowohl über Zuannas Profil als auch über einen Beitrag zum Handel erreichbar. [GOV.UK, Card Sorting][cardsorting]

![Beispielkarten aus dem Projekt, sortiert in die Gruppen Personen, Bilddetails und Ereignisse](dokumentation-bilder/card-sorting.png)

*Abb. 5. Beispiel für ein Card Sorting mit Begriffen aus dem Projekt. Nachträgliche Methodenskizze.*

### 3.3 Designproblem

Wie können wir vor dem Gemälde einen kurzen Einstieg ermöglichen und zugleich genug Orientierung bieten, damit Interessierte die Geschichte der Familie eigenständig vertiefen können? Dazu muss jeder Beitrag auch einzeln verständlich sein. Wer weiterlesen möchte, soll über Figuren und Bilddetails weitere Zusammenhänge entdecken und jederzeit zum Ausgangspunkt zurückfinden.

## 4. Ideenfindung

Ein rückblickender Vergleich der Konzeptskizzen stellt drei Vermittlungsansätze aus dem Kurs gegenüber. Entscheidend sind dabei der Bezug zum Original, der Aufwand für den Einstieg und die Möglichkeit, selbst weiterzuentdecken. Den Figuren- und den Restaurierungszugang hält unser Konzept auch im Zusammenhang mit Entwürfen anderer Gruppen fest. [Projektkonzept][konzept]

| Vermittlungsansatz | Interaktion und Erkenntnisziel |
| --- | --- |
| Figuren im Gemälde erkunden | Markierungen am Bild öffnen Informationen zu einzelnen Figuren. Das erleichtert die Zuordnung von Personen und Tugenden und lenkt den Blick auf die Komposition. |
| Veränderungen am Gemälde entdecken | Eine digitale Lupe oder eine Gegenüberstellung mit einer Röntgenaufnahme macht Überarbeitungen während des Malprozesses sichtbar. Ein Beispiel ist die veränderte Kopfhaltung des Glaubens. |
| **Geschichte als soziales Netzwerk erzählen** | Posts und miteinander verlinkte Kommentare verbinden das Bild mit dem Alltag, Handel und Ansehen der Familie. Die Besucherinnen und Besucher entscheiden, welcher Figur sie weiter folgen. |

Der Social-Media-Ansatz wurde zum Favoriten, weil er einen kurzen, bildhaften Einstieg mit einer vertiefenden Erkundung verbindet. Ein Beitrag über das Familienporträt lässt sich für sich verstehen und kann zugleich auf den Farbhandel, den Maler oder eine andere Figur verweisen. Der Figurenansatz bleibt als geplanter zweiter Einstieg in das Netzwerk erhalten. Der Restaurierungsbefund liefert Stoff für einen Post aus Veroneses Atelier.

## 5. Entwicklung der Lösung

### 5.1 Ausarbeitung des Favoriten

Die fiktiven Konten geben den Figuren je eine eigene Stimme. Zuanna zeigt das Haus und das Familienbild. Veronese erzählt aus dem Atelier. Antonio Maria verbindet die Handlung mit dem späteren Verkauf. Bild, kurzer Text sowie Ort und Jahr bilden den Rahmen eines Posts. Wer einen verlinkten @Namen in den Kommentaren antippt, gelangt zu einem weiteren Profil. Die Profile ordnen ihre Posts chronologisch. Auf dem Startraster können Beiträge aus verschiedenen Zeitabschnitten nebeneinander stehen.

Auch die Gestaltung verbindet die Medienidee mit dem historischen Stoff. Pergamentoberflächen, Tintenzeichnungen und rote Wachssiegel prägen die Bildsprache. Das Konzept sieht eine klare Antiqua für Navigation und Profilnamen vor. Handschriftliche Anmutung soll in Beiträgen und Kommentaren sparsam eingesetzt werden, damit kurze Texte auch auf dem Smartphone lesbar bleiben. Die Installation ist als Lese- und Erkundungsangebot konzipiert. Die dargestellten Reaktionen gehören zur Erzählung.

![Schraffierte Zeichnung eines Schiffes mit Kisten, die mit Cochenille beschriftet sind](prototype/img/antonio_01_ladung.jpg)

*Abb. 6. „Ladung angekommen“. Die KI-generierte Illustration macht aus dem recherchierten Farbhandel eine fiktive Szene am Hafen.*

![Schraffierte Atelierszene mit Veronese vor dem Familienporträt und einem rot hervorgehobenen Gewand](prototype/img/zuanna_03_familienbild.jpg)

*Abb. 7. „Familienbild fertig“. Die KI-generierte Illustration setzt Zuannas rotes Gewand als Blickfang ein und bietet einen Anlass, es am Original zu suchen.*

Das fiktive Geschenk an Veronica Franco und die daraus entstehende Affäre sind dramaturgische Zusätze. Auch die verschlossene Kellertür im Beitrag „Planänderung“ ist eine erzählerische Zuspitzung. Der Fachbeitrag belegt die Überarbeitung der Figur des Glaubens. Er gibt der erfundenen Szene einen kunsthistorischen Anknüpfungspunkt. Für die Web-App ist eine Kennzeichnung vorgesehen, über die sich zu belegten Angaben kurze Quellenhinweise öffnen lassen. Ein Beitrag kann dabei sowohl einen belegten Befund als auch eine erfundene Szene enthalten. [Giebe, Fuhrmann und Herm, S. 84–85][maltechnik]

### 5.2 Zwei Gestaltvarianten

| | Variante 1 · Automatischer Feed am Gemälde | Variante 2 · Web-App per QR-Code |
| --- | --- | --- |
| Ablauf | Ein großer Bildschirm zeigt einen Feed als Schleife von etwa drei bis fünf Minuten. Beiträge und Kommentare erscheinen nacheinander. | Ein QR-Code öffnet auf dem eigenen Gerät ein 3×3-Raster. Von dort führen Beiträge und Kommentare in die Profile. Ein geplanter Gemälde-Tab ermöglicht den Einstieg über markierte Figuren. |
| Stärke | Mehrere Personen können gemeinsam zuschauen. Der Einstieg verlangt keine Bedienung und kein eigenes Gerät. | Besucherinnen und Besucher bestimmen Tempo und Reihenfolge selbst. Die Inhalte können nach dem Museumsbesuch weitergelesen werden. |
| Grenze | Die Abfolge ist vorgegeben. Wer mitten in der Schleife einsteigt, braucht Orientierung. Der Betrieb setzt einen Bildschirm im Ausstellungsraum voraus. | Die Nutzung setzt ein geeignetes Gerät und eine Verbindung voraus. Der Blick kann länger auf dem Smartphone bleiben. |

Für den Prototyp wurde **Variante 2** gewählt. Sie zeigt die Profilwechsel über Kommentare und damit die Interaktion, die den Entwurf ausmacht. Die geplanten Hinweise auf Bilddetails sollen den Blick anschließend wieder zum Original lenken. Der automatische Feed bleibt als möglicher gemeinsamer Einstieg denkbar, von dem aus ein QR-Code zum eigenen Erkunden führt.

![Skizze der Bildschirmvariante neben dem Gemälde und des Smartphone-Einstiegs über einen QR-Code](dokumentation-bilder/gestaltvarianten.png)

*Abb. 8. Schematische Darstellung der beiden Gestaltvarianten auf Grundlage des Projektkonzepts.*

## 6. Konzeptioneller Prototyp

### 6.1 Methode und Umfang

Die gewählte UX-Methode ist ein **Klickdummy**. Er verbindet die zentralen Ansichten zu einem bedienbaren Ablauf. Im Konzept ist dafür **Rapid Prototyping mit hoher Darstellungsnähe (High Fidelity)** vorgesehen. Die ausgewählte Variante soll als kleine Web-App mit HTML, CSS und JavaScript umgesetzt werden. Der Entwurf beschränkt sich auf rund ein Dutzend Beiträge, um die wesentlichen Profilwechsel mit ausgearbeiteten Bildern und Texten zeigen zu können. Zentral sind das Startraster, der geöffnete Post mit Kommentarbereich und die Profilansicht mit weiteren Beiträgen. Für die Vorführung ist ein Querformat von 16:9 vorgesehen. Für den Einstieg per QR-Code soll sich die Oberfläche schmalen Smartphone-Bildschirmen anpassen.

Der Nutzungspfad beginnt mit einem Post im Raster. Ein Kommentar führt zum Profil einer weiteren Figur. Dort lässt sich ein neuer Post öffnen. Orts- und Jahresangaben sollen helfen, Sprünge zwischen unterschiedlichen Zeitpunkten einzuordnen. Über die Startnavigation gelangt man wieder zum Raster. Abb. 9 skizziert diesen Ablauf an den ersten beiden Beiträgen des geplanten Videos. Im Projektmaterial liegen 13 Post-Illustrationen vor (Abb. 10). Der Klickdummy und der Screencast stehen noch aus.

![Ablaufskizze mit drei Ansichten. Vom Raster führt der Palazzo-Beitrag zu einem Kommentar von Antonio und weiter zu seinem Profil.](dokumentation-bilder/klickpfad.png)

*Abb. 9. Geplanter Klickpfad vom Startraster über den Palazzo-Post zu Antonios Profil. Schematische Darstellung mit vorhandenen Post-Motiven.*

![Auswahl von 13 schraffierten Post-Motiven, darunter Palazzo, Handelsware, Seidenhemd, Vorladung und gebrochenes Siegel](prototype/img/_uebersicht.jpg)

*Abb. 10. Übersicht der 13 vorhandenen KI-generierten Illustrationen für die Beiträge im Prototyp.*

### 6.2 Geplanter Ablauf des Videos

Für die Präsentation ist ein Screencast von etwa **3:15 Minuten** geplant. Der Klickpfad umfasst elf Posts in vier Akten. Die Übergänge über Kommentare sollen im Video sichtbar bleiben, damit die Navigation als Teil der Erzählung verständlich wird.

| Akt | Stationen |
| --- | --- |
| Aufstieg | Von Zuannas Palazzo-Post führt ein Kommentar zu Antonios Beitrag über eine Cochenille-Ladung. |
| Höhepunkt | Veroneses „Planänderung“ führt zu Zuannas Post über das fertige Familienbild. |
| Risse | Über Veronica Francos Gedichtband, das Geschenk und die Vorladung gelangt die Vorführung zu ihrem Beitrag über den Freispruch. Die Affäre gehört zur erfundenen Nebenhandlung. |
| Fall | Der Pfad führt über Veroneses letzten Atelierbeitrag zum Verkauf des Zyklus und endet bei der fiktiven Stilllegung des Familienkontos. |

### 6.3 Bewertung des Prototypenkonzepts

**Vorteile.** Kurze Beiträge und markante Illustrationen machen einzelne Episoden schnell zugänglich. Der Wechsel über Kommentare eröffnet die Sicht einer weiteren Figur auf das Geschehen. Eine begrenzte Zahl von Posts reicht aus, um dieses Prinzip im Video zu zeigen.

**Nachteile.** Ein zufälliges Raster kann mit einer späten Episode beginnen und es erschweren, die Familiengeschichte zeitlich einzuordnen. Die humorvollen Dialoge können als historische Aussagen gelesen werden, wenn Quellenhinweise und Fiktion erst auf den zweiten Blick erkennbar sind. Auf kleinen Bildschirmen konkurrieren Illustration und Kommentare um Platz. Der geplante Klickpfad beantwortet offen gebliebene Fragen zur freien Nutzung im Museum nur teilweise.

## 7. Fazit und Weiterführung

Die stärkste Verbindung zwischen Gemälde und digitaler Erzählung entsteht dort, wo ein Post den Blick auf ein konkretes Detail lenkt. Zuannas rotes Gewand verbindet optischen Eindruck, Handel und gesellschaftlichen Anspruch. Die Navigation über Kommentare kann von diesem Detail aus weitere Perspektiven öffnen. Für die Weiterentwicklung ist entscheidend, dass sich diese Verbindungen auch bei einem Einstieg mitten in der Geschichte erschließen.

Als nächstes würde ich einen kurzen Durchlauf mit Personen aus den vorgesehenen Besuchssituationen durchführen. Sie sollen ohne Erklärung einen Beitrag öffnen, über einen Kommentar ein Profil finden und anschließend ein erwähntes Detail am Gemälde zeigen. Danach würde ich fragen, was sie als historisch belegt und was sie als erfunden verstanden haben. So lässt sich prüfen, ob die App Orientierung bietet, zur Betrachtung des Originals anregt und ihre erzählerischen Zusätze verständlich kennzeichnet. Vor einem Einsatz im Museum sollten außerdem historische Rollen und Datierungen im Feed abgeglichen werden. Der Projektfragenkatalog nennt beispielsweise Alvise als Zuannas Ehemann. Ein Entwurf, der Antonio diese Rolle gibt, muss entsprechend überarbeitet oder als Fiktion deutlich kenntlich gemacht werden. [Fragenkatalog][fragen]

[konzept]: Konzept_familia-cuccina.md
[skd]: https://skd-online-collection.skd.museum/Details/Index/432952
[infoblatt]: Informationsblatt_Cuccina-Zyklus_portego.pdf
[figuren]: <Familie Cuccina.pdf>
[fragen]: 2017-06-22-Fragenkatalog-Cuccina-Zyklus.docx
[maltechnik]: 2018-01-25_Giebe-Fuhrmann-Herm-p083-094.pdf
[provenienz]: https://www.skd.museum/fileadmin/userfiles/SKD_allgemein/Publikationen/Jahresberichte/SKD-Jahresbericht-2015.pdf
[besuchsmotive]: https://www.routledge.com/Identity-and-the-Museum-Visitor-Experience/Falk/p/book/9781598741636
[affinity]: https://www.gov.uk/service-manual/user-research/analyse-a-research-session#group-similar-observations
[cardsorting]: https://analysisfunction.civilservice.gov.uk/policy-store/survey-development-toolkit/#card-sorting

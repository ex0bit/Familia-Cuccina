// @familia.cuccina – Inhalte für den Prototyp
// type: "seal" = Zustimmung (Wachssiegel), "dagger" = Ablehnung (Stilett)
// dead: true = Kommentar aus dem Jenseits (✝)
// truth: "gold" = historisch belegt (Goldrahmen), "silver" = frei nach der Geschichte (Silberrahmen), fehlt = erfunden (kein Rahmen)
// story + source: Hintergrund im Cartellino-Popup (2 Sätze)

window.PROFILES = {
  "familia.cuccina": {
    name: "Familia Cuccina", role: "Familienkonto", years: "1540–1748",
    bio: "Kaufleute, Cochenille-Händler, Auftraggeber von Paolo Veronese. Palazzo am Canal Grande.",
    followers: "1.748", color: "#a8162a", closed: true
  },
  "zuanna.cuccina": {
    name: "Zuanna Cuccina", role: "geb. de Mutti", years: "Venedig",
    bio: "Mamma von acht. Rot steht mir. Tochter des Cochenille-Königs. 💃",
    followers: "4.211", color: "#a8162a"
  },
  "alvise.cuccina": {
    name: "Alvise Cuccina", role: "Kaufmann", years: "Venedig",
    bio: "Wolle, Farbe, Familie. Meistens geschäftlich unterwegs. 😏 Pate von Veroneses Tochter (1572).",
    followers: "3.580", color: "#4a2f1c"
  },
  "paolo.veronese": {
    name: "Paolo Veronese", role: "Maler", years: "1528–1588",
    bio: "Paolo Caliari aus Verona. Große Leinwände, helle Farben, viele Hunde. 🎨",
    followers: "12.402", color: "#5b3a8a", verified: true
  },
  "veronica.franco": {
    name: "Veronica Franco", role: "Cortigiana onesta · Dichterin", years: "1546–1591",
    bio: "Gedichte, Briefe, Gesellschaft. Venedigs schärfste Feder. 💋",
    followers: "9.876", color: "#b03a5b", verified: true
  },
  "inquisition_venezia": {
    name: "Sant'Uffizio Venezia", role: "Heilige Inquisition", years: "seit 1547",
    bio: "Wir lesen mit. Wir sehen zu. Wir protokollieren.",
    followers: "∞", color: "#1b1410", verified: true
  },
  "antonio.maria.cuccina": {
    name: "Antonio Maria Cuccina", role: "Erbe", years: "† 1644",
    bio: "Letzter seiner Linie mit Plänen. Jetzt endlich adelig. ✅",
    followers: "311", color: "#6b5b3a"
  },
  // Archiv-Profile (nur Kommentare, keine eigenen Posts)
  "girolamo.cuccina": { name: "Girolamo Cuccina", role: "Vater von Zuan' Antonio, Alvise und Antonio", years: "Venedig", bio: "Hat 14 Jahre lang Grundstücke am Canal Grande zusammengekauft und 1559 bis 1563 den Palazzo gebaut.", followers: "1.402", color: "#3d4a2f", archive: true },
  "antonio.cuccina": { name: "Antonio Cuccina", role: "Alvises jüngerer Bruder", years: "† 1572", bio: "Der Jüngste der drei Brüder. Im Juli 1572 kam das Fieber, im August war ich weg. Mit 28.", followers: "988", color: "#2f3d4a", archive: true },
  "francesco.dimutti": { name: "Francesco di Mutti", role: "Zuannas Vater", years: "Venedig", bio: "Importmonopol für Cochenille. Rot ist mein Gold.", followers: "2.050", color: "#7a1a1a", archive: true },
  "la.balia": { name: "La Balia", role: "Amme", years: "Palazzo Cuccina", bio: "Trägt das Baby, putzt die Fenster, kriegt die Reste.", followers: "12", color: "#6b6050", archive: true },
  "fides.official": { name: "Fides", role: "Tugend · Der Glaube", years: "im Bild", bio: "Steh im Familienbild. Kopf wurde beim Malen gerade gerückt. 😇", followers: "777", color: "#8a7a3a", archive: true },
  "caritas.official": { name: "Caritas", role: "Tugend · Die Nächstenliebe", years: "im Bild", bio: "Denkt ihr auch an die Armen?", followers: "777", color: "#8a5a3a", archive: true },
  "mercante.rivale": { name: "Mercante Rivale", role: "Konkurrenz", years: "Rialto", bio: "Handelt auch mit Farbe. Weniger erfolgreich.", followers: "64", color: "#555", archive: true },
  "duca.di.modena": { name: "Duca di Modena", role: "Sammler", years: "Modena", bio: "Neu in meiner Sammlung: vier Veroneses. 😌", followers: "5.120", color: "#2a3a6a", archive: true }
};

window.POSTS = [
  { id: "z1", user: "zuanna.cuccina", img: "img/zuanna_01_new-home.jpg", place: "Canal Grande, Venedig", year: "1560er",
    truth: "silver", story: "Der Palazzo Cuccina am Canal Grande entstand Mitte des 16. Jahrhunderts nach Plänen von Giangiacomo de' Grigi, heute heißt er Palazzo Papadopoli. Veronese hat ihn mitgemalt: rechts im Hintergrund des Familienbilds.",
    source: "Informationsblatt Cuccina-Zyklus, Gemäldegalerie Alte Meister Dresden, 2017",
    caption: "Neues Zuhause 🏛️ Endlich fertig, direkt am Canal Grande. #palazzogoals",
    seals: 1204, daggers: 31,
    comments: [
      { u: "girolamo.cuccina", t: "seal", x: "14 Jahre Grundstücke zusammengekauft, Kinder. You're welcome! 😘" },
      { u: "paolo.veronese", t: "seal", x: "Den mal ich euch mal von der Gondel aus." },
      { u: "la.balia", t: "dagger", x: "Und wer putzt die 60 Fenster? Genau. 🤬" },
      { u: "caritas.official", t: "dagger", x: "Und an die Armen denkt ihr auch? 😇" },
      { u: "alvise.cuccina", t: "seal", x: "Mein Palazzo, mein Kanal, meine Frau, mein Block...! 🎤", jump: true }
    ] },
  { id: "a1", user: "alvise.cuccina", img: "img/alvise_01_shipment.jpg", place: "Rialto, Venedig", year: "1560er",
    truth: "silver", story: "Zuannas Vater Francesco di Mutti hielt mit seinem Partner Venturino Cornovì dalla Vecchia das Importmonopol für Cochenille, den teuersten roten Farbstoff der Zeit. Genau dieses Rot leuchtet in Zuannas Kleid.",
    source: "Giebe, Fuhrmann, Herm: Der Cuccina-Zyklus, Dresden 2018, S. 88",
    caption: "Ladung angekommen 🚢 Cochenille aus Übersee. Wer hat, der kann.\n Von wegen orange is the new black... #redisthenewgold",
    seals: 987, daggers: 112,
    comments: [
      { u: "francesco.dimutti", t: "seal", x: "Mein Monopol, mein Schwiegersohn, mein Stolz. 🤩" },
      { u: "mercante.rivale", t: "dagger", x: "Deine Mudda handelt mit Rost." },
      { u: "inquisition_venezia", t: "dagger", x: "Läuse aus der Neuen Welt. Wir prüfen das." },
      { u: "zuanna.cuccina", t: "seal", x: "Yo! Daraus wird mein Kleid fürs Familienbild 💃", jump: true },
      { u: "paolo.veronese", t: "seal", x: "Das teuerste Rot der Welt. I can haz? 🥹" }
    ] },
  { id: "v1", user: "paolo.veronese", img: "img/veronese_01_change-of-plans.jpg", place: "Atelier, Venedig", year: "um 1571",
    truth: "gold", story: "Infrarot und Röntgenbilder zeigen ein Kind vor Zuannas Rock, das sie ursprünglich umarmte. Veronese übermalte es mit dem Rot des Kleides und rückte auch den Kopf des Glaubens gerade.",
    source: "Giebe, Fuhrmann, Herm: Der Cuccina-Zyklus, Dresden 2018, S. 84 · M. Giebe, Bildentwicklung, 2018",
    caption: "Kleine Planänderung beim Cuccina-Auftrag. Manchmal muss ein Kind weichen, damit die Komposition atmet. Keine Sorge, es ist jetzt an einem ... ruhigen Ort. #behindthescenes #übermalt",
    seals: 3580, daggers: 420,
    comments: [
      { u: "fides.official", t: "seal", x: "Und meinen Kopf hast du auch geradegerückt, danke 🙏" },
      { u: "alvise.cuccina", t: "seal", x: "Meister, du machst das schon ❤️" },
      { u: "inquisition_venezia", t: "dagger", x: "Wir behalten deine Bilder im Auge." },
      { u: "paolo.veronese", t: "dagger", x: "@inquisition_venezia, hat jemand die 0 gewählt? 🙄" },
      { u: "zuanna.cuccina", t: "dagger", x: "Moment... hab ich mich schon wieder verzählt?? 😳😱", jump: true }
    ] },
  { id: "z3", user: "zuanna.cuccina", img: "img/zuanna_03_family-portrait.jpg", place: "Palazzo Cuccina", year: "um 1571",
    truth: "gold", story: "Veronese malte das Bild um 1571 für den Portego, die große Halle des Palazzo Cuccina: 167 mal 416 Zentimeter. Rechts kniet die Familie, links thront die Madonna, getrennt durch zwei Säulen.",
    source: "Giebe, Fuhrmann, Herm: Der Cuccina-Zyklus, Dresden 2018, S. 83",
    caption: "Unser Familienbild ist fertig 🖼️ Vier Meter Cuccina, gemalt vom Meister persönlich. #veronese #familygoals",
    seals: 2310, daggers: 58,
    comments: [
      { u: "fides.official", t: "seal", x: "Ich steh in der Mitte. Die nächste Runde geht auf mich! 😎" },
      { u: "zuanna.cuccina", t: "dagger", x: "Hab nachgezählt, @paolo.veronese. Da fehlt eins... 😤" },
      { u: "veronica.franco", t: "seal", x: "Schönes Kleid, Signora. Ihr Mann hat Geschmack... das weiß ich aus erster Hand. 💋", jump: true },
      { u: "zuanna.cuccina", t: "dagger", x: "@veronica.franco, was soll das heißen, du Kurtisane?! 😡 \n Anwalt ist eingeschaltet! 📜" },
      { u: "veronica.franco", t: "seal", x: "@zuanna.cuccina, und stolz drauf... sue me! 💋" }
    ] },
  { id: "vf1", user: "veronica.franco", img: "img/veronica_01_poetry-book.jpg", place: "Venedig", year: "1575",
    truth: "gold", story: "Veronica Franco war Kurtisane und eine der gefeiertsten Dichterinnen Venedigs. 1575 erschienen ihre „Terze rime“, Liebesgedichte im Versmaß Dantes.",
    source: "Veronica Franco: Terze rime, Venedig 1575",
    caption: "Mein Gedichtband ist raus 📜 Terze rime, frisch aus der Druckerei. #poesie #venezia",
    seals: 4402, daggers: 690,
    comments: [
      { u: "zuanna.cuccina", t: "dagger", x: "Yo, Alvise. Wir müssen reden..." },
      { u: "paolo.veronese", t: "seal", x: "Endlich jemand, der mit Worten malt. Schwester im Herzen... ❤️" },
      { u: "fides.official", t: "dagger", x: "So viel Leidenschaft ... ich bin raus." },
      { u: "inquisition_venezia", t: "dagger", x: "Interessante Lektüre. Wir lesen mit. 📝" },
      { u: "alvise.cuccina", t: "seal", x: "Lese ich heute Nacht. Rein literarisch.", jump: true }
    ] },
  { id: "a2", user: "alvise.cuccina", img: "img/alvise_02_gift.jpg", place: "Venedig", year: "1570er",
    caption: "Ein kleines Geschenk für eine gute Bekannte. Seide aus Lucca, nur das Beste. 😏 #geschäftlich",
    seals: 87, daggers: 1204,
    comments: [
      { u: "veronica.franco", t: "seal", x: "Passt perfekt, Tesoro 💋 Kann es kaum erwarten bis nächsten Sonntag 😘" },
      { u: "zuanna.cuccina", t: "dagger", x: "WELCHE „Bekannte“, Alvise?? „Geschäftlich unterwegs“, ja?" },
      { u: "antonio.cuccina", t: "dagger", x: "Oida... das sieht ganz Venedig." },
      { u: "fides.official", t: "dagger", x: "Ich stehe in eurem Familienbild. Nur zur Erinnerung. 😇" },
      { u: "inquisition_venezia", t: "dagger", x: "Ehebruch? Notiert. 📝", jump: true }
    ] },
  { id: "inq1", user: "inquisition_venezia", img: "img/inquisition_01_summons-1580.jpg", place: "Sant'Uffizio, Venedig", year: "1580",
    truth: "gold", story: "1580 wurde Veronica Franco vor der Inquisition der Hexerei beschuldigt, angezeigt vom Hauslehrer ihres Sohnes. Sie verteidigte sich selbst.",
    source: "M. F. Rosenthal: The Honest Courtesan, Chicago 1992",
    caption: "Vorladung. Signora Veronica Franco: Hexerei und unsittliches Leben werden Ihnen zur Last gelegt. Erscheinen Sie vor dem Tribunal. #protokoll",
    seals: 3, daggers: 2580,
    comments: [
      { u: "alvise.cuccina", t: "dagger", x: "Ich kenne die Dame kaum. Wirklich." },
      { u: "zuanna.cuccina", t: "seal", x: "Ich sag nix. Ich trink nur meinen Wein. 🍷" },
      { u: "paolo.veronese", t: "dagger", x: "Ihr schon wieder." },
      { u: "fides.official", t: "dagger", x: "Glaube bin immer noch ich." },
      { u: "veronica.franco", t: "dagger", x: "Ich komme. Und ich gehe auch wieder. 💅", jump: true }
    ] },
  { id: "vf2", user: "veronica.franco", img: "img/veronica_02_acquitted.jpg", place: "Venedig", year: "1580",
    truth: "gold", story: "Das Verfahren wurde eingestellt und Veronica Franco kam frei. Geholfen haben ihr wohl einflussreiche Freunde.",
    source: "M. F. Rosenthal: The Honest Courtesan, Chicago 1992",
    caption: "Freigesprochen 💅 Der Stuhl ist leer, die Rose bleibt. #nichtschuldig",
    seals: 6120, daggers: 404,
    comments: [
      { u: "inquisition_venezia", t: "dagger", x: "Wir sehen uns." },
      { u: "alvise.cuccina", t: "seal", x: "Wusste ich doch. 🌹" },
      { u: "zuanna.cuccina", t: "dagger", x: "@alvise.cuccina Du schläfst heute im Lager." },
      { u: "la.balia", t: "seal", x: "Respekt, Signora." },
      { u: "paolo.veronese", t: "seal", x: "Glückwunsch! Ich hatte 1573 weniger Glück. 🙄", jump: true }
    ] },
  { id: "v3", user: "paolo.veronese", img: "img/veronese_02_last-painting.jpg", place: "Venedig", year: "1588",
    truth: "gold", story: "Paolo Veronese starb am 19. April 1588 in Venedig. Begraben liegt er in San Sebastiano, der Kirche, die er selbst ausgemalt hatte.",
    source: "Carlo Ridolfi: Le maraviglie dell'arte, Venedig 1648",
    caption: "Letztes Bild. Pinsel liegen, Kerze ist aus. Danke, Venedig. #1588",
    seals: 18200, daggers: 1,
    comments: [
      { u: "zuanna.cuccina", t: "seal", x: "Ruhe in Farben, Paolo." },
      { u: "alvise.cuccina", t: "seal", x: "Dein Patenkind und ich vermissen dich." },
      { u: "inquisition_venezia", t: "dagger", x: "Akte geschlossen." },
      { u: "veronica.franco", t: "seal", x: "Venedig wird blasser ohne dich." },
      { u: "antonio.maria.cuccina", t: "seal", x: "Keine Sorge, auf deine Bilder passe ich gut auf. 😇", jump: true }
    ] },
  { id: "am1", user: "antonio.maria.cuccina", img: "img/antoniomaria_01_sold.jpg", place: "Palazzo Cuccina", year: "1640er",
    truth: "gold", story: "Antonio Maria Cuccina verkaufte den Zyklus an den Herzog von Modena, der Überlieferung nach für einen Adelstitel. 1746 kamen die Bilder nach Dresden, wo sie bis heute hängen.",
    source: "Giebe, Fuhrmann, Herm: Der Cuccina-Zyklus, Dresden 2018",
    caption: "Endlich adelig! ✅ \n Ein paar alte Bilder gegen einen Titel. Fairer Deal. #upgrade #venduto",
    seals: 14, daggers: 9800,
    comments: [
      { u: "girolamo.cuccina", t: "dagger", dead: true, x: "14 Jahre Grundstücke gekauft. Und DU verkaufst die Bilder?! 😡" },
      { u: "zuanna.cuccina", t: "dagger", dead: true, x: "Mein Kleid hängt jetzt in Modena. Danke für nichts." },
      { u: "paolo.veronese", t: "seal", dead: true, x: "Wenigstens werden sie noch angeschaut." },
      { u: "duca.di.modena", t: "seal", x: "Schmücken jetzt meinen Palast. 😌" },
      { u: "familia.cuccina", t: "dagger", x: "Dieses Konto wird in Kürze stillgelegt.", jump: true }
    ] },
  { id: "fam1", user: "familia.cuccina", img: "img/familia_01_account-closed.jpg", place: "Venedig", year: "1748",
    truth: "gold", story: "1748 endete die Blutlinie der Familie Cuccina, ihr Palazzo ging an die Familie Tiepolo. Heute heißt er Palazzo Papadopoli.",
    source: "Informationsblatt Cuccina-Zyklus, Gemäldegalerie Alte Meister Dresden, 2017",
    caption: "Dieses Konto wurde 1748 stillgelegt.",
    seals: 0, daggers: 0, comments: [], closed: true },
  // abseits des Pfads
  { id: "z2", user: "zuanna.cuccina", img: "img/zuanna_02_last-night.jpg", place: "Palazzo Cuccina", year: "1570er",
    caption: "Gestern Abend: frisches Brot und eine Coppa Wein. Mehr braucht es nicht. #bescheiden #dolcevita",
    seals: 1204, daggers: 12,
    comments: [
      { u: "caritas.official", t: "seal", x: "Bescheidenheit steht dir! 😘" },
      { u: "francesco.dimutti", t: "seal", x: "Brot?? Ich hab dir doch Rebhühner geschickt, Tochter. 😅" },
      { u: "paolo.veronese", t: "seal", x: "Dieses Licht auf dem Wein... darf ich das malen?" },
      { u: "la.balia", t: "dagger", x: "Und die Reste bekommt wieder die Amme." },
      { u: "alvise.cuccina", t: "seal", x: "Tut mir leid, dass ich nicht da war... geschäftlich unterwegs." }
    ] },
  { id: "inq2", user: "inquisition_venezia", img: "img/inquisition_02_record-1573.jpg", place: "Sant'Uffizio, Venedig", year: "1573",
    truth: "gold", story: "Am 18. Juli 1573 musste Veronese sein „Abendmahl“ vor der Inquisition verteidigen: Narren, Hunde, Betrunkene. Statt zu übermalen, gab er dem Bild einfach einen neuen Titel.",
    source: "Verhörprotokoll vom 18. Juli 1573, Archivio di Stato, Venedig",
    caption: "Protokoll. Signor Paolo Caliari, genannt Veronese: Ihr „Abendmahl“ zeigt Narren, Hunde und Betrunkene. Erklären Sie sich. #protokoll",
    seals: 2, daggers: 3011,
    comments: [
      { u: "paolo.veronese", t: "dagger", x: "Dann heißt es halt „Gastmahl im Hause des Levi“. Zufrieden?" },
      { u: "veronica.franco", t: "dagger", x: "Lasst den Mann malen. 🙄" },
      { u: "alvise.cuccina", t: "dagger", x: "@paolo.veronese Wir stehen hinter dir, Digga." },
      { u: "fides.official", t: "dagger", x: "Der Hund bleibt. Anweisung von oben... 💯" },
      { u: "zuanna.cuccina", t: "dagger", x: "Ihr wieder... 🤦‍♀️" }
    ] }
];

// Reihenfolge der Profil-Feeds = Chronologie
window.FEED_ORDER = ["z1","z2","z3","a1","a2","v1","inq2","vf1","inq1","vf2","v3","am1","fam1"];
// Start-Grid: z1 immer dabei (Einstieg für den Klickpfad), der Rest zufällig
window.GRID_ANCHOR = "z1";

// Das Gemälde: Figuren in Prozent (cx, cy = Mitte, rx, ry = Radien der Ellipse; head = Kopf für das Münz-Medaillon)
// u = verlinktes Profil, post = verlinkter Beitrag, hot: false = nicht antippbar
window.PAINTING = {
  img: "img/painting_veronese-cuccina.jpg", w: 1920, h: 754,
  caption: "Paolo Veronese · Die Madonna der Familie Cuccina, um 1571 · Gemäldegalerie Alte Meister, Dresden",
  figures: {
    madonna:   { name: "Madonna mit Kind", cx: 15, cy: 26, rx: 9, ry: 25, note: "Kein Account. Braucht keinen." },
    engel:     { name: "Engel", cx: 24.5, cy: 30, rx: 4.5, ry: 13 },
    johannes:  { name: "Hl. Johannes der Täufer", cx: 10, cy: 64, rx: 7, ry: 33 },
    hieronymus:{ name: "Hl. Hieronymus", cx: 24, cy: 60, rx: 7, ry: 30 },
    zuanantonio:{ name: "Zuan' Antonio Cuccina", cx: 45.5, cy: 20, rx: 4.5, ry: 13, note: "Ältester Bruder. Kein Account." },
    alvise:    { name: "Alvise Cuccina", u: "alvise.cuccina", cx: 44, cy: 46, rx: 6, ry: 20, head: [42.5, 33] },
    fides:     { name: "Fides · Der Glaube", u: "fides.official", cx: 54, cy: 22, rx: 8, ry: 20, head: [53, 11] },
    spes:      { name: "Spes · Die Hoffnung", cx: 65, cy: 22, rx: 5.5, ry: 16, note: "Hofft noch auf einen Account." },
    caritas:   { name: "Caritas · Die Liebe", u: "caritas.official", cx: 74, cy: 26, rx: 6, ry: 22, head: [72.7, 16] },
    zuanna:    { name: "Zuanna Cuccina", u: "zuanna.cuccina", cx: 55, cy: 58, rx: 9, ry: 38, head: [53, 32] },
    antonio:   { name: "Antonio Cuccina", u: "alvise.cuccina", cx: 78, cy: 64, rx: 10, ry: 32, head: [77.5, 40] },
    francesco: { name: "Francesco (?)", cx: 38.5, cy: 74, rx: 4.5, ry: 22, head: [37.3, 57] },
    domenico:  { name: "Domenico (?)", cx: 44.5, cy: 55, rx: 2.5, ry: 8 },
    marietta:  { name: "Marietta", cx: 48.5, cy: 49, rx: 3.3, ry: 13 },
    zuanne:    { name: "Zuanne (?)", cx: 50, cy: 63, rx: 2.8, ry: 10 },
    girolamo:  { name: "Girolamo (?)", cx: 64.5, cy: 46, rx: 4.5, ry: 16, head: [65, 35] },
    marcantonio:{ name: "Marc' Antonio (?)", cx: 68, cy: 80, rx: 3.5, ry: 9 },
    andrea:    { name: "Andrea (?)", cx: 89.5, cy: 55, rx: 4, ry: 19 },
    balia:     { name: "Amme mit Zuan' Battista (?)", u: "la.balia", cx: 96, cy: 30, rx: 4.5, ry: 26, head: [94.3, 13] },
    cane:      { name: "Ein Hund", post: "inq2", cx: 75.5, cy: 89, rx: 3, ry: 7, note: "Natürlich ein Hund. Es ist ein Veronese." },
    palazzo:   { name: "Palazzo Cuccina", post: "z1", cx: 94.5, cy: 70, rx: 4, ry: 13 },
    dress:     { name: "Cochenille von Francesco di Mutti", cx: 56, cy: 72, rx: 8, ry: 22, head: [56, 70], hot: false },
    family:    { name: "Familia Cuccina", cx: 67, cy: 52, rx: 30, ry: 52, hot: false }
  },
  // wer ist wo im Bild? fig = Figur, note = Spruch, fig "all" = ganzes Bild
  profiles: {
    "zuanna.cuccina": { fig: "zuanna" },
    "antonio.cuccina": { fig: "antonio" },
    "alvise.cuccina": { fig: "alvise" },
    "fides.official": { fig: "fides" },
    "caritas.official": { fig: "caritas" },
    "la.balia": { fig: "balia" },
    "paolo.veronese": { fig: "all", note: "Mein Werk." },
    "familia.cuccina": { fig: "family", note: "Die ganze Familie. Fast." },
    "veronica.franco": { note: "Nicht im Bild. Natürlich nicht." },
    "inquisition_venezia": { note: "Nicht im Bild. Zum Glück." },
    "antonio.maria.cuccina": { fig: "francesco", note: "Noch nicht geboren. Aber Papa Francesco steht schon da." },
    "girolamo.cuccina": { fig: "girolamo", note: "Nicht im Bild. Nur sein Enkel und Namensvetter." },
    "francesco.dimutti": { fig: "dress", note: "Nicht im Bild. Aber sein Rot." },
    "mercante.rivale": { note: "Nicht im Bild. Wer bist du überhaupt?" },
    "duca.di.modena": { note: "Nicht im Bild. Hatte es dafür hundert Jahre an der Wand." }
  }
};

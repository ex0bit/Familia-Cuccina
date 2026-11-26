// @familia.cuccina – Inhalte für den Prototyp
// type: "seal" = Zustimmung (Wachssiegel), "dagger" = Ablehnung (Stilett)
// dead: true = Kommentar aus dem Jenseits (✝)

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
  "antonio.cuccina": {
    name: "Antonio Cuccina", role: "Kaufmann", years: "Venedig",
    bio: "Wolle, Farbe, Familie. Meistens geschäftlich unterwegs. 😏",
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
    followers: "∞", color: "#1b1410"
  },
  "antonio.maria.cuccina": {
    name: "Antonio Maria Cuccina", role: "Erbe", years: "† 1644",
    bio: "Letzter seiner Linie mit Plänen. Jetzt endlich adelig. ✅",
    followers: "311", color: "#6b5b3a"
  },
  // Archiv-Profile (nur Kommentare, keine eigenen Posts)
  "girolamo.cuccina": { name: "Girolamo Cuccina", role: "Bruder", years: "Venedig", bio: "Hat 14 Jahre lang Grundstücke am Canal Grande zusammengekauft.", followers: "1.402", color: "#3d4a2f", archive: true },
  "alvise.cuccina": { name: "Alvise Cuccina", role: "Bruder", years: "Venedig", bio: "Pate von Veroneses Tochter (1572). Bester Freund des Meisters.", followers: "988", color: "#2f3d4a", archive: true },
  "francesco.dimutti": { name: "Francesco di Mutti", role: "Zuannas Vater", years: "Venedig", bio: "Importmonopol für Cochenille. Rot ist mein Gold.", followers: "2.050", color: "#7a1a1a", archive: true },
  "la.balia": { name: "La Balia", role: "Amme", years: "Palazzo Cuccina", bio: "Trägt das Baby, putzt die Fenster, kriegt die Reste.", followers: "12", color: "#6b6050", archive: true },
  "fides.official": { name: "Fides", role: "Tugend · Der Glaube", years: "im Bild", bio: "Steh im Familienbild. Kopf wurde beim Malen gerade gerückt. 😇", followers: "777", color: "#8a7a3a", archive: true },
  "caritas.official": { name: "Caritas", role: "Tugend · Die Nächstenliebe", years: "im Bild", bio: "Denkt ihr auch an die Armen?", followers: "777", color: "#8a5a3a", archive: true },
  "mercante.rivale": { name: "Mercante Rivale", role: "Konkurrenz", years: "Rialto", bio: "Handelt auch mit Farbe. Weniger erfolgreich.", followers: "64", color: "#555", archive: true },
  "duca.di.modena": { name: "Duca di Modena", role: "Sammler", years: "Modena", bio: "Neu in meiner Sammlung: vier Veroneses. 😌", followers: "5.120", color: "#2a3a6a", archive: true }
};

window.POSTS = [
  { id: "z1", user: "zuanna.cuccina", img: "img/zuanna_01_palazzo.jpg", place: "Canal Grande, Venedig", year: "1560er",
    caption: "Neues Zuhause 🏛️ Endlich fertig, direkt am Canal Grande. #palazzogoals",
    seals: 1204, daggers: 31,
    comments: [
      { u: "girolamo.cuccina", t: "seal", x: "14 Jahre Grundstücke zusammengekauft, Digga. Bitte." },
      { u: "paolo.veronese", t: "seal", x: "Den mal ich euch mal von der Gondel aus." },
      { u: "la.balia", t: "dagger", x: "Und wer putzt die 60 Fenster? Genau." },
      { u: "caritas.official", t: "dagger", x: "Und an die Armen denkt ihr auch? 😇" },
      { u: "antonio.cuccina", t: "seal", x: "Mein Palazzo, meine Frau, mein Kanal. 😎", jump: true }
    ] },
  { id: "a1", user: "antonio.cuccina", img: "img/antonio_01_ladung.jpg", place: "Rialto, Venedig", year: "1560er",
    caption: "Ladung angekommen 🚢 Cochenille aus Übersee. Wer hat, der hat. #redisthenewgold",
    seals: 987, daggers: 112,
    comments: [
      { u: "francesco.dimutti", t: "seal", x: "Mein Monopol, mein Schwiegersohn, mein Stolz." },
      { u: "mercante.rivale", t: "dagger", x: "Deine Mudda handelt mit Rost." },
      { u: "inquisition_venezia", t: "dagger", x: "Läuse aus der Neuen Welt. Wir prüfen das." },
      { u: "zuanna.cuccina", t: "seal", x: "Yo! Daraus wird mein Kleid fürs Familienbild 💃" },
      { u: "paolo.veronese", t: "seal", x: "Das teuerste Rot der Welt. Ich nehm alles.", jump: true }
    ] },
  { id: "v1", user: "paolo.veronese", img: "img/veronese_01_planaenderung.jpg", place: "Atelier, Venedig", year: "um 1571",
    caption: "Kleine Planänderung beim Cuccina-Auftrag. Manchmal muss ein Kind weichen, damit die Komposition atmet. Keine Sorge, es ist jetzt an einem ... ruhigen Ort. #behindthescenes #übermalt",
    seals: 3580, daggers: 420,
    comments: [
      { u: "fides.official", t: "seal", x: "Und meinen Kopf hast du auch geradegerückt, danke 🙏" },
      { u: "alvise.cuccina", t: "seal", x: "Meister, du machst das schon ❤️" },
      { u: "inquisition_venezia", t: "dagger", x: "Wir behalten deine Bilder im Auge." },
      { u: "paolo.veronese", t: "dagger", x: "@inquisition_venezia schon wieder ihr 🙄" },
      { u: "zuanna.cuccina", t: "dagger", x: "Moment ... WELCHES Kind?? 😳", jump: true }
    ] },
  { id: "z3", user: "zuanna.cuccina", img: "img/zuanna_03_familienbild.jpg", place: "Palazzo Cuccina", year: "um 1571",
    caption: "Unser Familienbild ist fertig 🖼️ Vier Meter Cuccina, gemalt vom Meister persönlich. #veronese #familygoals",
    seals: 2310, daggers: 58,
    comments: [
      { u: "paolo.veronese", t: "seal", x: "Bestes Rot meiner Karriere." },
      { u: "fides.official", t: "seal", x: "Ich steh in der Mitte. Endlich. 😇" },
      { u: "zuanna.cuccina", t: "dagger", x: "Moment ... wo ist eigentlich das Kind vor meinem Rock hin??" },
      { u: "veronica.franco", t: "seal", x: "Schönes Kleid, Signora. Ihr Mann hat Geschmack ... das weiß ich aus erster Hand. 💋", jump: true },
      { u: "zuanna.cuccina", t: "dagger", x: "@veronica.franco Was soll das heißen, Digga?!" }
    ] },
  { id: "vf1", user: "veronica.franco", img: "img/veronica_01_terze-rime.jpg", place: "Venedig", year: "1575",
    caption: "Mein Gedichtband ist raus 📜 Terze rime, frisch aus der Druckerei. #poesie #venezia",
    seals: 4402, daggers: 690,
    comments: [
      { u: "zuanna.cuccina", t: "dagger", x: "Yo, Antonio. Wir müssen reden." },
      { u: "paolo.veronese", t: "seal", x: "Endlich jemand, der mit Worten malt." },
      { u: "fides.official", t: "dagger", x: "So viel Leidenschaft ... ich bin raus." },
      { u: "inquisition_venezia", t: "dagger", x: "Interessante Lektüre. Wir lesen mit. 📝" },
      { u: "antonio.cuccina", t: "seal", x: "Lese ich heute Nacht. Rein literarisch.", jump: true }
    ] },
  { id: "a2", user: "antonio.cuccina", img: "img/antonio_02_geschenk.jpg", place: "Venedig", year: "1570er",
    caption: "Ein kleines Geschenk für eine gute Freundin. Seide aus Lucca, nur das Beste. 😏 #geschäftlich",
    seals: 87, daggers: 1204,
    comments: [
      { u: "veronica.franco", t: "seal", x: "Passt perfekt, Tesoro 💋 Kann es kaum erwarten bis nächsten Sonntag 😘" },
      { u: "zuanna.cuccina", t: "dagger", x: "WELCHE Freundin, Antonio?? „Geschäftlich unterwegs“, ja?" },
      { u: "alvise.cuccina", t: "dagger", x: "Bruder ... das sieht ganz Venedig." },
      { u: "fides.official", t: "dagger", x: "Ich stehe in eurem Familienbild. Nur zur Erinnerung. 😇" },
      { u: "inquisition_venezia", t: "dagger", x: "Ehebruch? Notiert. 📝", jump: true }
    ] },
  { id: "inq1", user: "inquisition_venezia", img: "img/inquisition_01_vorladung_1580.jpg", place: "Sant'Uffizio, Venedig", year: "1580",
    caption: "Vorladung. Signora Veronica Franco: Hexerei und unsittliches Leben werden Ihnen zur Last gelegt. Erscheinen Sie vor dem Tribunal. #protokoll",
    seals: 3, daggers: 2580,
    comments: [
      { u: "antonio.cuccina", t: "dagger", x: "Ich kenne die Dame kaum. Wirklich." },
      { u: "zuanna.cuccina", t: "seal", x: "Ich sag nix. Ich trink nur meinen Wein. 🍷" },
      { u: "paolo.veronese", t: "dagger", x: "Ihr schon wieder." },
      { u: "fides.official", t: "dagger", x: "Glaube bin immer noch ich." },
      { u: "veronica.franco", t: "dagger", x: "Ich komme. Und ich gehe auch wieder. 💅", jump: true }
    ] },
  { id: "vf2", user: "veronica.franco", img: "img/veronica_02_freigesprochen.jpg", place: "Venedig", year: "1580",
    caption: "Freigesprochen 💅 Der Stuhl ist leer, die Rose bleibt. #nichtschuldig",
    seals: 6120, daggers: 404,
    comments: [
      { u: "inquisition_venezia", t: "dagger", x: "Wir sehen uns." },
      { u: "antonio.cuccina", t: "seal", x: "Wusste ich doch. 🌹" },
      { u: "zuanna.cuccina", t: "dagger", x: "@antonio.cuccina Du schläfst heute im Lager." },
      { u: "la.balia", t: "seal", x: "Respekt, Signora." },
      { u: "paolo.veronese", t: "seal", x: "Glückwunsch! Ich hatte 1573 weniger Glück. 🙄", jump: true }
    ] },
  { id: "v3", user: "paolo.veronese", img: "img/veronese_03_letztes-bild.jpg", place: "Venedig", year: "1588",
    caption: "Letztes Bild. Pinsel liegen, Kerze ist aus. Danke, Venedig. #1588",
    seals: 18200, daggers: 1,
    comments: [
      { u: "zuanna.cuccina", t: "seal", x: "Ruhe in Farbe, Paolo." },
      { u: "alvise.cuccina", t: "seal", x: "Dein Patenkind und ich vermissen dich." },
      { u: "inquisition_venezia", t: "dagger", x: "Akte geschlossen." },
      { u: "veronica.franco", t: "seal", x: "Venedig wird blasser ohne dich." },
      { u: "antonio.maria.cuccina", t: "seal", x: "Keine Sorge, auf eure Bilder passe ich gut auf. 😇", jump: true }
    ] },
  { id: "am1", user: "antonio.maria.cuccina", img: "img/antoniomaria_01_venduto.jpg", place: "Palazzo Cuccina", year: "1640er",
    caption: "Endlich adelig ✅ Ein paar alte Bilder gegen einen Titel. Fairer Deal. #upgrade #venduto",
    seals: 14, daggers: 9800,
    comments: [
      { u: "girolamo.cuccina", t: "dagger", dead: true, x: "14 Jahre Grundstücke gekauft. Und DU verkaufst die Bilder?!" },
      { u: "zuanna.cuccina", t: "dagger", dead: true, x: "Mein Kleid hängt jetzt in Modena. Danke für nichts." },
      { u: "paolo.veronese", t: "seal", dead: true, x: "Wenigstens werden sie noch angeschaut." },
      { u: "duca.di.modena", t: "seal", x: "Schmücken jetzt meinen Palast. 😌" },
      { u: "familia.cuccina", t: "dagger", x: "Dieses Konto wird in Kürze stillgelegt.", jump: true }
    ] },
  { id: "fam1", user: "familia.cuccina", img: "img/familia_01_stillgelegt.jpg", place: "Venedig", year: "1748",
    caption: "Dieses Konto wurde 1748 stillgelegt.",
    seals: 0, daggers: 0, comments: [], closed: true },
  // abseits des Pfads
  { id: "z2", user: "zuanna.cuccina", img: "img/zuanna_02_gestern-abend.jpg", place: "Palazzo Cuccina", year: "1570er",
    caption: "Gestern Abend: frisches Brot und eine Coppa Wein. Mehr braucht es nicht. #bescheiden #dolcevita",
    seals: 1204, daggers: 12,
    comments: [
      { u: "caritas.official", t: "seal", x: "Bescheidenheit steht dir!" },
      { u: "francesco.dimutti", t: "seal", x: "Brot?? Ich hab dir doch Rebhühner geschickt, Tochter 😅" },
      { u: "paolo.veronese", t: "seal", x: "Dieses Licht auf dem Wein ... darf ich das malen?" },
      { u: "la.balia", t: "dagger", x: "Und die Reste kriegt wieder die Amme." },
      { u: "antonio.cuccina", t: "seal", x: "Tut mir leid, dass ich nicht da war ... geschäftlich unterwegs." }
    ] },
  { id: "inq2", user: "inquisition_venezia", img: "img/inquisition_02_protokoll-hund.jpg", place: "Sant'Uffizio, Venedig", year: "1573",
    caption: "Protokoll. Signor Paolo Caliari, genannt Veronese: Ihr „Abendmahl“ zeigt Narren, Hunde und Betrunkene. Erklären Sie sich. #protokoll",
    seals: 2, daggers: 3011,
    comments: [
      { u: "paolo.veronese", t: "dagger", x: "Dann heißt es halt „Gastmahl im Hause des Levi“. Zufrieden?" },
      { u: "veronica.franco", t: "dagger", x: "Lasst den Mann malen. 🙄" },
      { u: "antonio.cuccina", t: "seal", x: "@paolo.veronese Wir stehen hinter dir, bro." },
      { u: "fides.official", t: "dagger", x: "Der Hund bleibt. Ich hab nachgefragt." },
      { u: "zuanna.cuccina", t: "dagger", x: "Ihr schon wieder." }
    ] }
];

// Reihenfolge der Profil-Feeds = Chronologie
window.FEED_ORDER = ["z1","z2","z3","a1","a2","v1","inq2","vf1","inq1","vf2","v3","am1","fam1"];
// Start-Grid: z1 immer dabei (Einstieg für den Klickpfad), der Rest zufällig
window.GRID_ANCHOR = "z1";

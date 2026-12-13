/* horaxis.com/flagged - checks a product against the EU Safety Gate alerts.
   Everything runs in the browser: photos are read on the device and never uploaded. */
(function () {
  "use strict";
  var BASE = "/assets/flagged/";
  var DATA = BASE + "data/";
  var LANGS = ["en", "ro", "de", "fr"];
  var OCR_LANG = { en: "eng", ro: "ron", de: "deu", fr: "fra" };

  var T = {
    en: {
      foodH: "Food is not checked here",
      foodP: "These EU alerts cover non-food products only (toys, cosmetics, electrical goods, clothes and more). This barcode belongs to a food product, so the alerts cannot say anything about it.",
      badH: "Not a valid barcode",
      badP: "The number {c} does not add up as a barcode: a digit is probably missing or wrong. Check the digits under the bars (most barcodes have 13) or take a photo of the barcode.",
      idH: "This barcode is",
      idSrc: "Name from {s}, an open product database (ODbL). It knows only part of the market.",
      idBtn: "Check this name in the alerts too",
      h1: "Was it flagged?",
      lead: "Check a toy, charger, cosmetic or any other product against <b id=\"nAlerts\">{n}</b> official EU alerts for dangerous products since 2005.",
      btnBarcode: "Photo of the barcode", btnBox: "Photo of the box (brand and name)", btnSearch: "Check",
      phType: "Barcode, name or ingredients",
      privacy: "Your photo stays on your phone: the page reads it on the device and uploads nothing.",
      whyH: "Why check?",
      why1: "When an EU country finds a product dangerous, it acts on its own market and reports it to the others. In most alerts no other country reports acting on the same product, so it can still be on sale - or already in your home.",
      busy: "Reading the photo…", busyData: "Loading the EU alert list…", busyOcr: "Reading the text on the box… (the first time takes a few seconds)",
      back: "← New check",
      boxConfH: "Is this the brand and product name?",
      boxConfP: "The photo reader can misread logos and fancy fonts. Correct the name if needed, then search.",
      boxConfBtn: "Search the EU alerts",
      aboutH: "About this check",
      srcH: "Sources and licences",
      disclaimer: "We show what EU authorities published. We do not test products. \"Not on the list\" does not mean a product is safe.",
      mt: "", libs: "Software used:",
      by: "Built by Horaxis - we track where things come from and what can go wrong on the way.",
      dataDate: "Data up to {d}.",
      redH: "Flagged in the EU", redP: "This barcode appears in {n} official EU alert(s) for a dangerous product.",
      greyH: "Not on the EU list", greyP: "Barcode {c} is not in any of the {n} EU alerts since 2005.",
      greyShort: "Not on the list does not mean safe: it only holds products an authority tested.", moreH: "More: what this means, before you buy",
      greyWarn: "This does not mean it is safe: the list only holds products that an authority tested and found dangerous. Many dangerous products have no barcode in their alert - try a photo of the box or type the brand and name.",
      webH: "Search this code on the internet", webP: "Opens a Google search in a new tab. This page sends nothing.",
      brandOther: "The brand {b} has {n} EU alert(s), for other products. Open to compare.",
      gallery: "or choose a saved photo",
      mShot: "Take photo {n}", mCamOff: "Camera could not open. Use \u201cAdd from gallery\u201d.", vidUnroll: "Joining the round label into one flat picture…", stepFlat: "Photo {i} of {n}: straightening the round label… (the first time the phone also downloads the reader, so it can take a minute)", stepRead: "Photo {i} of {n}: reading the ingredients…", pickCam: "Take a photo", pickGal: "Choose from gallery", pickMulti: "Several photos (round bottle)", mHint: "Round bottle: take 3 photos. Each photo must show the whole list, top to bottom, close up and without glare. Photo 1: the start of the lines (left). Turn the bottle a little. Photo 2: the middle. Turn again. Photo 3: the end of the lines (right).", mCam: "Take a photo", mCam2: "Take the next photo", mGal: "Add from gallery", mGo: "Check the list", mN: "Photos: {n}", pickVid: "Film the list (round bottle)", pickVidG: "Choose a video from the gallery (best quality)", vidLoad: "Taking the sharpest pictures from the video…", vidBad: "This video could not be read on this phone. Try a shorter video (5–10 seconds), or take photos instead.", vidHint: "Film at 1× (no zoom). Hold the whole ingredient list in the picture, with every line whole from start to end, close up. Press Start, then turn the bottle slowly along the list. Only the ingredients are kept.", vidGo: "Start", vidStop: "Done", vidRec: "Filming… {n} sharp pictures", vidRead: "Reading picture {i} of {n}…", vidNoCam: "The camera could not be opened. Allow the camera for this page, or take photos instead.", vidNone: "No sharp picture. Hold the phone still for a moment and turn the bottle more slowly.", pickX: "Cancel",
      editRead: "correct it if something was misread",
      tipsH: "Before you buy, check:",
      tips: ["The CE mark and the maker's or importer's name and address in the EU", "The age label on toys (0-3 years: no small parts)", "A full ingredient list on cosmetics", "Buy from a seller you can find again if something goes wrong"],
      noCode: "No barcode found in the photo. Hold the phone closer, keep the barcode flat and in focus, or type the numbers under it.",
      noText: "No readable text found in the photo. Try a sharper photo of the front of the box, or type the brand and name.",
      candH: "Possible matches", candP: "These alerts share words with \"{q}\". Compare the brand, model and barcode with your product - a similar name is not proof it is the same product.",
      candNone: "No alert matches \"{q}\".",
      readH: "Text read from the photo",
      editAgain: "Edit the text above in the search box and check again.",
      reported: "Reported by", madeIn: "Made in", action: "Action taken", level: "Level", barcode: "Barcode", model: "Model / type", batch: "Batch", published: "Published",
      notOthers: "Found dangerous in {c}. Your country may not have acted - check whether it is still sold where you live.",
      euBtn: "See the photo and the full alert on the official EU page", share: "Share",
      shareText: "This product was flagged as dangerous in the EU: {p}. Check yours:",
      shareNone: "Check your products against 47,000+ EU dangerous-product alerts:",
      copied: "Link copied", online: "Also sold online",
      err: "Something went wrong. Please try again."
    },
    ro: {
      foodH: "Alimentele nu sunt verificate aici",
      foodP: "Aceste alerte UE acoperă doar produse nealimentare (jucării, cosmetice, aparate electrice, haine și altele). Acest cod de bare aparține unui aliment, deci alertele nu pot spune nimic despre el.",
      badH: "Nu e un cod de bare valid",
      badP: "Numărul {c} nu se potrivește ca un cod de bare: probabil lipsește o cifră sau una e greșită. Verifică cifrele de sub bare (cele mai multe coduri au 13) sau fă o poză codului de bare.",
      idH: "Acest cod de bare este",
      idSrc: "Numele vine din {s}, o bază de date deschisă de produse (ODbL). Ea cunoaște doar o parte din piață.",
      idBtn: "Verifică și acest nume în alerte",
      h1: "A fost semnalat?",
      lead: "Verifică o jucărie, un încărcător, un produs cosmetic sau orice alt produs în cele <b id=\"nAlerts\">{n}</b> alerte oficiale ale UE pentru produse periculoase, din 2005 încoace.",
      btnBarcode: "Poza codului de bare", btnBox: "Poza cutiei (marcă și nume)", btnSearch: "Verifică",
      phType: "Cod, nume sau ingrediente",
      privacy: "Poza rămâne pe telefonul tău: pagina o citește pe dispozitiv și nu încarcă nimic.",
      whyH: "De ce să verifici?",
      why1: "Când o țară din UE găsește un produs periculos, ia măsuri pe propria piață și le anunță pe celelalte. La cele mai multe alerte nicio altă țară nu raportează măsuri pentru același produs, așa că poate fi încă la vânzare - sau deja la tine acasă.",
      busy: "Citesc poza…", busyData: "Încarc lista alertelor UE…", busyOcr: "Citesc textul de pe cutie… (prima dată durează câteva secunde)",
      back: "← Verificare nouă",
      boxConfH: "Aceasta este marca și numele produsului?",
      boxConfP: "Cititorul de poze poate greși la logouri și litere decorative. Corectează numele dacă e nevoie, apoi caută.",
      boxConfBtn: "Caută în alertele UE",
      aboutH: "Despre această verificare",
      srcH: "Surse și licențe",
      disclaimer: "Arătăm ce au publicat autoritățile UE. Nu testăm produse. „Nu e pe listă” nu înseamnă că produsul e sigur.",
      mt: "Textele alertelor în română sunt traducerea automată a UE; versiunea în engleză prevalează.", libs: "Programe folosite:",
      by: "Realizat de Horaxis - urmărim de unde vin lucrurile și ce poate merge prost pe drum.",
      dataDate: "Date până la {d}.",
      redH: "Semnalat în UE", redP: "Acest cod de bare apare în {n} alertă(e) oficială(e) a UE pentru un produs periculos.",
      greyH: "Nu e pe lista UE", greyP: "Codul {c} nu apare în niciuna dintre cele {n} alerte UE din 2005.",
      greyShort: "Faptul că nu e pe listă nu înseamnă că e sigur: lista are doar produse testate de o autoritate.", moreH: "Mai mult: ce înseamnă, înainte să cumperi",
      greyWarn: "Asta nu înseamnă că e sigur: lista conține doar produse testate de o autoritate și găsite periculoase. Multe produse periculoase nu au cod de bare în alertă - încearcă o poză a cutiei sau scrie marca și numele.",
      webH: "Caută codul pe internet", webP: "Se deschide o căutare Google într-o filă nouă. Pagina aceasta nu trimite nimic.",
      brandOther: "Marca {b} are {n} alertă(e) UE, pentru alte produse. Deschide ca să compari.",
      gallery: "sau alege o poză salvată",
      mShot: "Fă poza {n}", mCamOff: "Camera nu s-a putut deschide. Folosește \u201eAdaugă din galerie\u201d.", vidUnroll: "Pun eticheta rotundă într-o singură imagine plană…", stepFlat: "Poza {i} din {n}: corectez curbura etichetei… (prima dată se descarcă și programul de citire, poate dura un minut)", stepRead: "Poza {i} din {n}: citesc ingredientele…", pickCam: "Fă o poză", pickGal: "Alege din galerie", pickMulti: "Mai multe poze (sticlă rotundă)", mHint: "Sticlă rotundă: fă 3 poze. În fiecare poză trebuie să se vadă toată lista, de sus până jos, de aproape și fără reflexii. Prima poză: începutul rândurilor (stânga). Rotește puțin sticla. A doua: mijlocul. Rotește iar. A treia: sfârșitul rândurilor (dreapta).", mCam: "Fă o poză", mCam2: "Fă următoarea poză", mGal: "Adaugă din galerie", mGo: "Verifică lista", mN: "Poze: {n}", pickVid: "Filmează lista (sticlă rotundă)", pickVidG: "Alege un video din galerie (cea mai bună calitate)", vidLoad: "Iau cele mai clare imagini din video…", vidBad: "Videoul nu a putut fi citit pe acest telefon. Încearcă un video mai scurt (5–10 secunde) sau fă poze.", vidHint: "Filmează la 1× (fără zoom). Ține toată lista de ingrediente în imagine, cu fiecare rând întreg, de la început până la capăt, de aproape. Apasă Start, apoi rotește încet sticla de-a lungul listei. Se păstrează doar ingredientele.", vidGo: "Start", vidStop: "Gata", vidRec: "Filmez… {n} imagini clare", vidRead: "Citesc imaginea {i} din {n}…", vidNoCam: "Camera nu s-a putut deschide. Permite camera pentru această pagină sau fă poze.", vidNone: "Nicio imagine clară. Ține telefonul nemișcat o clipă și rotește sticla mai încet.", pickX: "Renunță",
      editRead: "corectează dacă s-a citit greșit",
      tipsH: "Înainte să cumperi, verifică:",
      tips: ["Marcajul CE și numele și adresa producătorului sau importatorului din UE", "Vârsta de pe jucării (0-3 ani: fără piese mici)", "Lista completă de ingrediente la cosmetice", "Cumpără de la un vânzător pe care îl poți găsi din nou dacă apare o problemă"],
      noCode: "Nu am găsit niciun cod de bare în poză. Ține telefonul mai aproape, codul drept și clar, sau scrie cifrele de sub el.",
      noText: "Nu am găsit text lizibil în poză. Încearcă o poză mai clară a feței cutiei sau scrie marca și numele.",
      candH: "Potriviri posibile", candP: "Aceste alerte au cuvinte comune cu „{q}”. Compară marca, modelul și codul de bare cu produsul tău - un nume asemănător nu dovedește că e același produs.",
      candNone: "Nicio alertă nu se potrivește cu „{q}”.",
      readH: "Text citit din poză",
      editAgain: "Corectează textul în căsuța de căutare și verifică din nou.",
      reported: "Raportat de", madeIn: "Fabricat în", action: "Măsuri luate", level: "Nivel", barcode: "Cod de bare", model: "Model / tip", batch: "Lot", published: "Publicat",
      notOthers: "Găsit periculos în {c}. Țara ta poate nu a luat măsuri - verifică dacă se mai vinde unde locuiești.",
      euBtn: "Vezi poza și alerta completă pe pagina oficială a UE", share: "Distribuie",
      shareText: "Acest produs a fost semnalat ca periculos în UE: {p}. Verifică-le pe ale tale:",
      shareNone: "Verifică-ți produsele în peste 47.000 de alerte UE pentru produse periculoase:",
      copied: "Link copiat", online: "Vândut și online",
      err: "Ceva n-a mers. Te rog încearcă din nou."
    },
    de: {
      foodH: "Lebensmittel werden hier nicht geprüft",
      foodP: "Diese EU-Warnungen betreffen nur Non-Food-Produkte (Spielzeug, Kosmetik, Elektrogeräte, Kleidung und mehr). Dieser Barcode gehört zu einem Lebensmittel, daher sagen die Warnungen nichts darüber.",
      badH: "Kein gültiger Barcode",
      badP: "Die Nummer {c} ergibt keinen gültigen Barcode: Wahrscheinlich fehlt eine Ziffer oder eine ist falsch. Prüfe die Ziffern unter den Strichen (die meisten Barcodes haben 13) oder fotografiere den Barcode.",
      idH: "Dieser Barcode ist",
      idSrc: "Name aus {s}, einer offenen Produktdatenbank (ODbL). Sie kennt nur einen Teil des Marktes.",
      idBtn: "Diesen Namen auch in den Warnungen prüfen",
      h1: "Wurde es gemeldet?",
      lead: "Prüfe ein Spielzeug, ein Ladegerät, ein Kosmetikprodukt oder jedes andere Produkt gegen <b id=\"nAlerts\">{n}</b> offizielle EU-Warnmeldungen zu gefährlichen Produkten seit 2005.",
      btnBarcode: "Foto vom Barcode", btnBox: "Foto der Verpackung (Marke und Name)", btnSearch: "Prüfen",
      phType: "Barcode, Name oder Inhaltsstoffe",
      privacy: "Dein Foto bleibt auf deinem Handy: Die Seite liest es auf dem Gerät und lädt nichts hoch.",
      whyH: "Warum prüfen?",
      why1: "Wenn ein EU-Land ein Produkt als gefährlich einstuft, handelt es auf dem eigenen Markt und meldet es den anderen. Bei den meisten Meldungen berichtet kein anderes Land von Maßnahmen zum selben Produkt - es kann also noch verkauft werden oder schon bei dir zu Hause sein.",
      busy: "Foto wird gelesen…", busyData: "EU-Warnliste wird geladen…", busyOcr: "Text auf der Verpackung wird gelesen… (beim ersten Mal dauert es einige Sekunden)",
      back: "← Neue Prüfung",
      boxConfH: "Sind das Marke und Produktname?",
      boxConfP: "Das Lesen von Fotos kann Logos und verzierte Schriften falsch lesen. Korrigieren Sie den Namen bei Bedarf und suchen Sie dann.",
      boxConfBtn: "In den EU-Warnungen suchen",
      aboutH: "Über diese Prüfung",
      srcH: "Quellen und Lizenzen",
      disclaimer: "Wir zeigen, was EU-Behörden veröffentlicht haben. Wir testen keine Produkte. „Nicht auf der Liste“ heißt nicht, dass ein Produkt sicher ist.",
      mt: "Die Texte der Meldungen auf Deutsch sind die maschinelle Übersetzung der EU; die englische Fassung ist maßgeblich.", libs: "Verwendete Software:",
      by: "Erstellt von Horaxis - wir verfolgen, woher Dinge kommen und was unterwegs schiefgehen kann.",
      dataDate: "Daten bis {d}.",
      redH: "In der EU gemeldet", redP: "Dieser Barcode steht in {n} offiziellen EU-Warnmeldung(en) zu einem gefährlichen Produkt.",
      greyH: "Nicht auf der EU-Liste", greyP: "Barcode {c} steht in keiner der {n} EU-Meldungen seit 2005.",
      greyShort: "Nicht auf der Liste heißt nicht sicher: Sie enthält nur von Behörden geprüfte Produkte.", moreH: "Mehr: was das heißt, vor dem Kauf",
      greyWarn: "Das heißt nicht, dass es sicher ist: Die Liste enthält nur Produkte, die eine Behörde geprüft und als gefährlich eingestuft hat. Viele gefährliche Produkte haben keinen Barcode in ihrer Meldung - versuche ein Foto der Verpackung oder gib Marke und Namen ein.",
      webH: "Diesen Code im Internet suchen", webP: "Öffnet eine Google-Suche in einem neuen Tab. Diese Seite sendet nichts.",
      brandOther: "Die Marke {b} hat {n} EU-Meldung(en), für andere Produkte. Zum Vergleichen öffnen.",
      gallery: "oder ein gespeichertes Foto wählen",
      mShot: "Foto {n} aufnehmen", mCamOff: "Die Kamera ließ sich nicht öffnen. Nutzen Sie \u201eAus der Galerie\u201c.", vidUnroll: "Das runde Etikett wird zu einem flachen Bild zusammengesetzt…", stepFlat: "Foto {i} von {n}: das runde Etikett wird geglättet… (beim ersten Mal lädt das Handy auch die Lesesoftware, das kann eine Minute dauern)", stepRead: "Foto {i} von {n}: Inhaltsstoffe werden gelesen…", pickCam: "Foto aufnehmen", pickGal: "Aus der Galerie wählen", pickMulti: "Mehrere Fotos (runde Flasche)", mHint: "Runde Flasche: Machen Sie 3 Fotos. Auf jedem Foto muss die ganze Liste zu sehen sein, von oben bis unten, nah und ohne Spiegelung. Foto 1: der Anfang der Zeilen (links). Drehen Sie die Flasche ein wenig. Foto 2: die Mitte. Wieder drehen. Foto 3: das Ende der Zeilen (rechts).", mCam: "Foto aufnehmen", mCam2: "Nächstes Foto aufnehmen", mGal: "Aus der Galerie hinzufügen", mGo: "Liste prüfen", mN: "Fotos: {n}", pickVid: "Liste filmen (runde Flasche)", pickVidG: "Video aus der Galerie wählen (beste Qualität)", vidLoad: "Die schärfsten Bilder werden aus dem Video genommen…", vidBad: "Dieses Video ließ sich auf diesem Handy nicht lesen. Versuchen Sie ein kürzeres Video (5–10 Sekunden) oder machen Sie Fotos.", vidHint: "Mit 1× filmen (ohne Zoom). Die ganze Zutatenliste ins Bild, jede Zeile vollständig von Anfang bis Ende, nah heran. Start drücken, dann die Flasche langsam entlang der Liste drehen. Nur die Inhaltsstoffe werden übernommen.", vidGo: "Start", vidStop: "Fertig", vidRec: "Filme… {n} scharfe Bilder", vidRead: "Lese Bild {i} von {n}…", vidNoCam: "Die Kamera ließ sich nicht öffnen. Erlauben Sie die Kamera für diese Seite oder machen Sie Fotos.", vidNone: "Kein scharfes Bild. Halten Sie das Handy kurz still und drehen Sie langsamer.", pickX: "Abbrechen",
      editRead: "korrigiere, falls etwas falsch gelesen wurde",
      tipsH: "Vor dem Kauf prüfen:",
      tips: ["Das CE-Zeichen sowie Name und Anschrift des Herstellers oder Importeurs in der EU", "Die Altersangabe auf Spielzeug (0-3 Jahre: keine Kleinteile)", "Eine vollständige Inhaltsstoffliste bei Kosmetik", "Kaufe bei einem Händler, den du bei Problemen wiederfindest"],
      noCode: "Kein Barcode im Foto gefunden. Halte das Handy näher, den Barcode gerade und scharf, oder tippe die Zahlen darunter ein.",
      noText: "Kein lesbarer Text im Foto. Versuche ein schärferes Foto der Vorderseite oder gib Marke und Namen ein.",
      candH: "Mögliche Treffer", candP: "Diese Meldungen teilen Wörter mit „{q}“. Vergleiche Marke, Modell und Barcode mit deinem Produkt - ein ähnlicher Name beweist nicht, dass es dasselbe Produkt ist.",
      candNone: "Keine Meldung passt zu „{q}“.",
      readH: "Aus dem Foto gelesener Text",
      editAgain: "Korrigiere den Text im Suchfeld und prüfe erneut.",
      reported: "Gemeldet von", madeIn: "Hergestellt in", action: "Maßnahmen", level: "Stufe", barcode: "Barcode", model: "Modell / Typ", batch: "Charge", published: "Veröffentlicht",
      notOthers: "In {c} als gefährlich eingestuft. Dein Land hat vielleicht nicht gehandelt - prüfe, ob es bei dir noch verkauft wird.",
      euBtn: "Foto und vollständige Meldung auf der offiziellen EU-Seite ansehen", share: "Teilen",
      shareText: "Dieses Produkt wurde in der EU als gefährlich gemeldet: {p}. Prüfe deine:",
      shareNone: "Prüfe deine Produkte gegen über 47.000 EU-Warnmeldungen zu gefährlichen Produkten:",
      copied: "Link kopiert", online: "Auch online verkauft",
      err: "Etwas ist schiefgelaufen. Bitte versuche es erneut."
    },
    fr: {
      foodH: "Les aliments ne sont pas vérifiés ici",
      foodP: "Ces alertes de l'UE ne concernent que les produits non alimentaires (jouets, cosmétiques, appareils électriques, vêtements, etc.). Ce code-barres correspond à un aliment : les alertes ne peuvent donc rien en dire.",
      badH: "Code-barres non valide",
      badP: "Le numéro {c} ne correspond pas à un code-barres valide : il manque probablement un chiffre ou l'un d'eux est faux. Vérifiez les chiffres sous les barres (la plupart en ont 13) ou prenez le code-barres en photo.",
      idH: "Ce code-barres est",
      idSrc: "Nom issu de {s}, une base de produits ouverte (ODbL). Elle ne connaît qu'une partie du marché.",
      idBtn: "Vérifier aussi ce nom dans les alertes",
      h1: "A-t-il été signalé ?",
      lead: "Vérifiez un jouet, un chargeur, un cosmétique ou tout autre produit parmi les <b id=\"nAlerts\">{n}</b> alertes officielles de l'UE sur les produits dangereux depuis 2005.",
      btnBarcode: "Photo du code-barres", btnBox: "Photo de la boîte (marque et nom)", btnSearch: "Vérifier",
      phType: "Code, nom ou ingrédients",
      privacy: "Votre photo reste sur votre téléphone : la page la lit sur l'appareil et n'envoie rien.",
      whyH: "Pourquoi vérifier ?",
      why1: "Quand un pays de l'UE juge un produit dangereux, il agit sur son propre marché et le signale aux autres. Pour la plupart des alertes, aucun autre pays ne signale de mesure sur le même produit : il peut donc être encore en vente - ou déjà chez vous.",
      busy: "Lecture de la photo…", busyData: "Chargement de la liste des alertes de l'UE…", busyOcr: "Lecture du texte de la boîte… (la première fois prend quelques secondes)",
      back: "← Nouvelle vérification",
      boxConfH: "Est-ce la marque et le nom du produit ?",
      boxConfP: "La lecture de la photo peut se tromper sur les logos et les polices décoratives. Corrigez le nom si besoin, puis lancez la recherche.",
      boxConfBtn: "Chercher dans les alertes UE",
      aboutH: "À propos de cette vérification",
      srcH: "Sources et licences",
      disclaimer: "Nous montrons ce que les autorités de l'UE ont publié. Nous ne testons pas les produits. « Absent de la liste » ne veut pas dire qu'un produit est sûr.",
      mt: "Les textes des alertes en français sont la traduction automatique de l'UE ; la version anglaise fait foi.", libs: "Logiciels utilisés :",
      by: "Réalisé par Horaxis - nous suivons d'où viennent les choses et ce qui peut mal tourner en route.",
      dataDate: "Données jusqu'au {d}.",
      redH: "Signalé dans l'UE", redP: "Ce code-barres figure dans {n} alerte(s) officielle(s) de l'UE sur un produit dangereux.",
      greyH: "Absent de la liste de l'UE", greyP: "Le code {c} ne figure dans aucune des {n} alertes de l'UE depuis 2005.",
      greyShort: "Absent de la liste ne veut pas dire sûr : elle ne contient que des produits testés par une autorité.", moreH: "Plus : ce que cela veut dire, avant d’acheter",
      greyWarn: "Cela ne veut pas dire qu'il est sûr : la liste ne contient que les produits testés par une autorité et jugés dangereux. Beaucoup de produits dangereux n'ont pas de code-barres dans leur alerte - essayez une photo de la boîte ou tapez la marque et le nom.",
      webH: "Rechercher ce code sur internet", webP: "Ouvre une recherche Google dans un nouvel onglet. Cette page n'envoie rien.",
      brandOther: "La marque {b} a {n} alerte(s) de l'UE, pour d'autres produits. Ouvrez pour comparer.",
      gallery: "ou choisir une photo enregistrée",
      mShot: "Prendre la photo {n}", mCamOff: "Impossible d\u2019ouvrir la caméra. Utilisez \u00ab Ajouter depuis la galerie \u00bb.", vidUnroll: "Assemblage de l’étiquette ronde en une image plate…", stepFlat: "Photo {i} sur {n} : redressement de l’étiquette ronde… (la première fois, le téléphone télécharge aussi le lecteur, cela peut prendre une minute)", stepRead: "Photo {i} sur {n} : lecture des ingrédients…", pickCam: "Prendre une photo", pickGal: "Choisir dans la galerie", pickMulti: "Plusieurs photos (flacon rond)", mHint: "Bouteille ronde : prenez 3 photos. Chaque photo doit montrer toute la liste, de haut en bas, de près et sans reflet. Photo 1 : le début des lignes (à gauche). Tournez un peu la bouteille. Photo 2 : le milieu. Tournez encore. Photo 3 : la fin des lignes (à droite).", mCam: "Prendre une photo", mCam2: "Prendre la photo suivante", mGal: "Ajouter depuis la galerie", mGo: "Vérifier la liste", mN: "Photos : {n}", pickVid: "Filmer la liste (flacon rond)", pickVidG: "Choisir une vidéo dans la galerie (meilleure qualité)", vidLoad: "Extraction des images les plus nettes de la vidéo…", vidBad: "Cette vidéo n’a pas pu être lue sur ce téléphone. Essayez une vidéo plus courte (5 à 10 secondes) ou prenez des photos.", vidHint: "Filmez à 1× (sans zoom). Gardez toute la liste d’ingrédients dans l’image, chaque ligne entière du début à la fin, de près. Appuyez sur Démarrer, puis tournez lentement le flacon le long de la liste. Seuls les ingrédients sont gardés.", vidGo: "Démarrer", vidStop: "Terminé", vidRec: "Film en cours… {n} images nettes", vidRead: "Lecture de l’image {i} sur {n}…", vidNoCam: "La caméra n’a pas pu s’ouvrir. Autorisez la caméra pour cette page, ou prenez des photos.", vidNone: "Aucune image nette. Tenez le téléphone immobile un instant et tournez plus lentement.", pickX: "Annuler",
      editRead: "corrigez si quelque chose a été mal lu",
      tipsH: "Avant d'acheter, vérifiez :",
      tips: ["Le marquage CE et le nom et l'adresse du fabricant ou de l'importateur dans l'UE", "L'âge indiqué sur les jouets (0-3 ans : pas de petites pièces)", "Une liste complète d'ingrédients sur les cosmétiques", "Achetez chez un vendeur que vous pourrez retrouver en cas de problème"],
      noCode: "Aucun code-barres trouvé sur la photo. Approchez le téléphone, gardez le code bien à plat et net, ou tapez les chiffres en dessous.",
      noText: "Aucun texte lisible sur la photo. Essayez une photo plus nette de la face de la boîte, ou tapez la marque et le nom.",
      candH: "Correspondances possibles", candP: "Ces alertes ont des mots en commun avec « {q} ». Comparez la marque, le modèle et le code-barres avec votre produit - un nom proche ne prouve pas qu'il s'agit du même produit.",
      candNone: "Aucune alerte ne correspond à « {q} ».",
      readH: "Texte lu sur la photo",
      editAgain: "Corrigez le texte dans le champ de recherche et vérifiez à nouveau.",
      reported: "Signalé par", madeIn: "Fabriqué en", action: "Mesures prises", level: "Niveau", barcode: "Code-barres", model: "Modèle / type", batch: "Lot", published: "Publié",
      notOthers: "Jugé dangereux en/au {c}. Votre pays n'a peut-être pas agi - vérifiez s'il est encore vendu chez vous.",
      euBtn: "Voir la photo et l'alerte complète sur la page officielle de l'UE", share: "Partager",
      shareText: "Ce produit a été signalé comme dangereux dans l'UE : {p}. Vérifiez les vôtres :",
      shareNone: "Vérifiez vos produits parmi plus de 47 000 alertes de l'UE sur les produits dangereux :",
      copied: "Lien copié", online: "Vendu aussi en ligne",
      err: "Une erreur s'est produite. Veuillez réessayer."
    }
  };

  var lang = pickLang();
  var meta = null, bc = null, names = null, mini = null, ocrWorker = null, ocrWorkerLang = null;
  var shards = {};

  function pickLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS.indexOf(q) >= 0) return q;
    try { var s = localStorage.getItem("flagged_lang"); if (s && LANGS.indexOf(s) >= 0) return s; } catch (e) {}
    var n = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) >= 0 ? n : "en";
  }
  function t(k, v) {
    var s = (T[lang] && T[lang][k] !== undefined) ? T[lang][k] : T.en[k];
    if (typeof s !== "string") return s;
    return s.replace(/\{(\w+)\}/g, function (_, x) { return v && v[x] !== undefined ? v[x] : ""; });
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(n) { return Number(n).toLocaleString(lang === "en" ? "en-GB" : lang); }
  function $(id) { return document.getElementById(id); }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var k = el.getAttribute("data-t");
      if (k === "lead") el.innerHTML = t("lead", { n: fmt(meta ? meta.alerts : 48004) });
      else el.textContent = t(k);
    });
    document.querySelectorAll("[data-tp]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-tp")); });
    document.querySelectorAll(".langs button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
    if (meta) $("dataDate").textContent = t("dataDate", { d: meta.newest });
    if (meta && $("nAlerts2")) $("nAlerts2").textContent = fmt(meta.alerts);
    if ($("nBanned")) $("nBanned").textContent = fmt(1700) + "+";
    if ($("nFood")) $("nFood").textContent = fmt(320) + "+";
  }

  function show(view) {
    ["start", "busy", "result"].forEach(function (v) { $(v).hidden = v !== view; });
    window.scrollTo(0, 0);
  }
  function busy(key) { $("busyText").textContent = t(key); show("busy"); }

  // One page view per check: the result is shown under /flagged/result, which the
  // cookie-free visitor counter records as its own page. Back returns to the start.
  function showResult(html) {
    $("resultBody").innerHTML = html;
    show("result");
    if (location.pathname !== "/flagged/result") history.pushState({ v: "result" }, "", "/flagged/result" + (location.search || ""));
    else history.replaceState({ v: "result" }, "", location.href);
    bindResult();
  }
  // the phone's Back button: always the clean home page of the check, never a camera or gallery choice
  // left open behind the result, and no camera left running
  function closeAll() {
    homeAt = Date.now();
    try { if ($("vid") && !$("vid").hidden) closeVid(); } catch (e) {}
    try { if ($("multi") && !$("multi").hidden) closeMulti(); } catch (e) {}
    if ($("pick")) $("pick").hidden = true;
    if ($("busy")) $("busy").hidden = true;
  }
  window.addEventListener("popstate", function () {
    closeAll();
    if (location.pathname !== "/flagged/result") { if ($("resultBody")) $("resultBody").innerHTML = ""; show("start"); }
  });
  // a page brought back from the browser's memory (Back from another site) also starts clean
  window.addEventListener("pageshow", function (e) { if (e.persisted) { closeAll(); if (location.pathname !== "/flagged/result") show("start"); } });
  // "New check": always the home page of the check, with an empty search box, whatever the history
  var homeAt = 0;
  function goHome() {
    homeAt = Date.now();
    ["pick", "multi", "vid"].forEach(function (id) { if ($(id)) $(id).hidden = true; });
    history.replaceState(null, "", "/flagged" + (location.search || ""));
    if ($("inText")) $("inText").value = "";
    $("resultBody").innerHTML = "";
    show("start");
  }

  // one retry: shop Wi-Fi and mobile data drop requests now and then
  // and a request that hangs is given up after 45 s, so the page never keeps loading forever
  function getJSON(u, again) {
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 45000);
    return fetch(u, ctl ? { signal: ctl.signal } : {})
      .then(function (r) { if (!r.ok) throw new Error(u + " " + r.status); return r.json(); })
      .then(function (j) { clearTimeout(timer); return j; }, function (e) { clearTimeout(timer); throw e; })
      .catch(function (e) {
        if (again) throw e;
        return new Promise(function (ok) { setTimeout(ok, 700); }).then(function () { return getJSON(u, true); });
      });
  }
  function loadMeta() { return meta ? Promise.resolve(meta) : getJSON(DATA + "meta.json").then(function (m) { meta = m; applyLang(); return m; }); }
  function loadBc() { return bc ? Promise.resolve(bc) : getJSON(DATA + "bc.json").then(function (b) { bc = b; return b; }); }
  // Word index built on the server side: word -> alert numbers (same splitting as build_index.tokens)
  function loadWords() {
    if (names) return Promise.resolve(names);
    return getJSON(DATA + "words.json").then(function (w) { names = w; mini = Object.keys(w); return w; });
  }
  function tokens(text) {
    return text.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").split(/[^a-z0-9]+/).filter(function (w) { return w.length >= 2; });
  }
  var STOP = { the: 1, and: 1, for: 1, with: 1, de: 1, la: 1, le: 1, les: 1, des: 1, du: 1, et: 1, und: 1, der: 1, die: 1, das: 1, mit: 1, si: 1, cu: 1, pentru: 1, din: 1, ce: 1, made: 1, in: 1, ml: 1, cm: 1, kg: 1, pcs: 1, new: 1, ages: 1, age: 1, years: 1, ans: 1, ani: 1, jahre: 1, warning: 1, attention: 1, atentie: 1, achtung: 1 };
  function searchWords(q) {
    var N = meta.alerts, score = {}, seen = {};
    tokens(q).forEach(function (w) {
      if (STOP[w] || seen[w] || (w.length < 3 && !/\d/.test(w))) return;
      seen[w] = 1;
      var ids = names[w];
      if (!ids && w.length >= 4) {
        // prefix match for words cut short by the photo or by typing
        var keys = mini.filter(function (k) { return k.indexOf(w) === 0; }).slice(0, 20);
        var one = {};  // an alert counts once per typed word, even if several longer words match it
        keys.forEach(function (k) { names[k].forEach(function (i) { one[i] = 1; }); });
        ids = Object.keys(one).map(Number);
      }
      if (!ids || !ids.length || ids.length > 3000) return;
      var idf = Math.log(N / ids.length);
      ids.forEach(function (i) { score[i] = score[i] || { s: 0, n: 0 }; score[i].s += idf; score[i].n += 1; });
    });
    var nq = Object.keys(seen).length;
    return Object.keys(score).map(function (i) { return { id: +i, s: score[i].s, n: score[i].n }; })
      // 3 or more words typed: an alert must share at least 2 of them (one shared word like "tint" is no match)
      .filter(function (r) { return nq >= 3 ? r.n >= 2 : (r.n >= Math.min(2, nq) || r.s >= 7); })
      .sort(function (a, b) { return b.n - a.n || b.s - a.s; })
      // when some alerts share several words with the text, drop those that share only one
      .filter(function (r, _, all) { return r.n >= Math.min(all[0].n, 2); })
      // a clear best match (3+ shared words) hides alerts that share 2 or more words fewer
      .filter(function (r, _, all) { return all[0].n < 3 || r.n > all[0].n - 2; }).slice(0, 5);
  }
  function alerts(idx) {
    var need = {};
    idx.forEach(function (i) { need[Math.floor(i / meta.shard)] = 1; });
    return Promise.all(Object.keys(need).map(function (k) {
      var key = lang + "/" + k;
      if (shards[key]) return shards[key];
      shards[key] = getJSON(DATA + lang + "/" + k + ".json").catch(function () { return getJSON(DATA + "en/" + k + ".json"); });
      return shards[key];
    })).then(function () {
      return Promise.all(idx.map(function (i) {
        return shards[lang + "/" + Math.floor(i / meta.shard)].then(function (rows) {
          var r = rows[i % meta.shard], o = {};
          meta.fields.forEach(function (f, j) { o[f] = r[j]; });
          return o;
        });
      }));
    });
  }

  function normCode(s) {
    var d = String(s).replace(/\D/g, "");
    if (d.length === 12) d = "0" + d;
    if (d.length === 14 && d.charAt(0) === "0") d = d.slice(1);
    return d;
  }

  // GTIN check digit (EAN-8, UPC-12 padded to 13, EAN-13, GTIN-14)
  function gtinOk(c) {
    if (!/^(\d{8}|\d{13}|\d{14})$/.test(c)) return false;
    var s = 0, n = c.length;
    for (var i = 0; i < n - 1; i++) s += +c.charAt(i) * ((n - 1 - i) % 2 ? 3 : 1);
    return (10 - s % 10) % 10 === +c.charAt(n - 1);
  }
  function checkCode(raw) {
    var c = normCode(raw);
    if (!gtinOk(c)) {
      var typed = String(raw).replace(/\D/g, "");
      return Promise.resolve(showResult('<div class="verdict amber"><h2>' + esc(t("badH")) + "</h2><p>" + esc(t("badP", { c: typed })) + "</p></div>"));
    }
    busy("busyData");
    return Promise.all([loadMeta(), loadBc()]).then(function () {
      var hit = bc[c] || [];
      if (!hit.length) { showResult(greyHtml(c)); return lookupName(c); }
      return alerts(hit).then(function (list) { showResult(redHtml(list)); });
    });
  }

  // Name of a barcode that is in no alert: asked live from the open product databases
  // (Open Food Facts family, ODbL). Only the barcode number is sent, nothing else.
  var OPEN_DB = [
    ["Open Food Facts", "https://world.openfoodfacts.org"],
    ["Open Beauty Facts", "https://world.openbeautyfacts.org"],
    ["Open Products Facts", "https://world.openproductsfacts.org"]
  ];
  function askDb(db, code) {
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
    return fetch(db[1] + "/api/v2/product/" + code + ".json?fields=product_name,product_name_" + lang + ",brands,categories_tags,nutrition_grades,nutriments,ingredients_text,ingredients_text_" + lang + ",ingredients_text_en", ctl ? { signal: ctl.signal } : {})
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        clearTimeout(timer);
        var p = j && j.status === 1 && j.product;
        var name = p && (p["product_name_" + lang] || p.product_name);
        if (!name) return null;
        var brand = (p.brands || "").split(",")[0].trim();
        // anyone can add a product to Open Food Facts, also a shampoo: count it as food only when the
        // entry has real food details (food categories or nutrition values)
        var cats = (p.categories_tags || []).length, nut = p.nutriments && Object.keys(p.nutriments).some(function (k) { return /^(energy|fat|sugars|proteins|salt|carbohydrates)/.test(k); });
        var ing = (p["ingredients_text_" + lang] || p.ingredients_text || p.ingredients_text_en || "").trim();
        return { name: name.trim(), brand: brand, src: db[0], url: db[1] + "/product/" + code, ing: ing.length >= 15 ? ing : "", food: db[0] === "Open Food Facts" && (cats > 0 || !!nut || /^[a-e]$/.test(p.nutrition_grades || "")) };
      })
      .catch(function () { clearTimeout(timer); return null; });
  }
  // The open database also has the ingredient list of many products: check it straight away, so one
  // barcode scan gives the alert check and the ingredient check. The list was typed in by volunteers.
  var CHEV = '<svg class="gcv" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function ingFromDb(g, food) {
    if (!g || !g.ing) return;
    var sec = ingrSection(g.ing), mode = food ? "food" : detectKind(sec);
    if (splitIngredients(sec).length < 2) return;
    var job = mode === "food" ? checkFood(sec).then(function (list) { return list.map(function (x) { return { item: x.k, level: x.level === 3 ? 3 : x.level === 2 ? 2 : 1 }; }); })
      : checkIngredients(sec, false).then(function (out) { return out.res; });
    job.then(function (res) {
      var box = document.getElementById("idBox");
      if (!box || location.pathname !== "/flagged/result") return;
      var bad = res.filter(function (r) { return r.level === 3; }), chk = res.filter(function (r) { return r.level === 2; });
      var names = function (l) { return l.slice(0, 4).map(function (r) { return r.item; }).join(", ") + (l.length > 4 ? " …" : ""); };
      var cls = bad.length ? "red" : chk.length ? "amber" : "grey";
      var line = bad.length ? t("iaBan", { x: names(bad) }) : chk.length ? t("iaChk", { n: chk.length, x: names(chk) }) : t("iaOk");
      var d = document.createElement("div");
      d.className = "idrows";
      var dot = bad.length ? "d-ban" : chk.length ? "d-lim" : "d-ok";
      d.innerHTML = '<button class="idrow" type="button" id="iaBtn"><span class="gdot ' + dot + '"></span><span class="iname">' + esc(t("iaH")) +
        "<small>" + esc(line) + "</small></span>" + CHEV + '</button><p class="idsrc">' + esc(t("iaSrc", { s: g.src })) + "</p>";
      box.appendChild(d);
      $("iaBtn").addEventListener("click", function () { runIngredients(g.ing, mode).catch(fail); });
    }).catch(function () {});
  }
  function lookupName(code) {
    return Promise.all(OPEN_DB.map(function (db) { return askDb(db, code); })).then(function (all) {
      // a cosmetic or other-product entry wins over a food entry without food details
      var got = all.filter(Boolean), f = got.filter(function (x) { return x.food; })[0] || got.filter(function (x) { return x.src !== "Open Food Facts"; })[0] || got[0];
      var box = document.getElementById("idBox");
      if (!f || !box || location.pathname !== "/flagged/result") return;
      var full = (f.brand && f.name.toLowerCase().indexOf(f.brand.toLowerCase()) < 0 ? f.brand + " " : "") + f.name;
      box.innerHTML = '<p class="idk">' + esc(t("idH")) + '</p><p class="idname">' + esc(full) + '</p><p class="idsrc">' +
        esc(t("idSrc", { s: f.src })) + ' <a href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(f.src) + '</a></p>' +
        '<button class="idrow" type="button" id="idCheck"><svg class="gico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span class="iname">' + esc(t("idBtn")) + "</span>" + CHEV + "</button>";
      box.hidden = false;
      document.getElementById("idCheck").addEventListener("click", function () { checkName(full); });
      ingFromDb(f.ing ? f : got.filter(function (x) { return x.ing; })[0], f.food);
      if (f.food) {
        // the alerts are non-food only: "not on the list" would read like a safety answer
        var v = document.querySelector("#resultBody .verdict.grey");
        if (v) {
          v.innerHTML = "<h2>" + esc(t("foodH")) + "</h2><p>" + esc(t("foodP")) + '</p><button class="btn go small" type="button" id="foodIngr">' + esc(t("foodBtn")) + "</button>";
          $("foodIngr").addEventListener("click", function () { $("inIngr").click(); });
        }
        var b = document.getElementById("idCheck"); if (b) b.remove();
        document.querySelectorAll("#resultBody > .note, #resultBody > h3, #resultBody > .tips, #resultBody > .share, #resultBody > .more, #resultBody .acts .share").forEach(function (x) { x.remove(); });
      }
    });
  }

  // Brands in the alerts, written without spaces or signs: "lucabossi" -> alert numbers.
  var brandIdx = null, brandByLen = null;
  var idBrand = null;
  // true when (nearly) all these alerts are of one brand ("crest" and "crest3dwhite" count as one)
  function oneBrand(ids) {
    var keys = {};
    ids.forEach(function (i) { (idBrand[i] || []).forEach(function (k) { keys[k] = 1; }); });
    var ks = Object.keys(keys);
    if (!ks.length) return false;
    return ks.some(function (s0) {
      var n = ids.filter(function (i) { return (idBrand[i] || []).some(function (k) { return k.indexOf(s0) === 0; }); }).length;
      return n >= 0.8 * ids.length;
    });
  }
  function loadBrands() {
    if (brandIdx) return Promise.resolve(brandIdx);
    return getJSON(DATA + "brands.json").then(function (b) {
      brandIdx = b; brandByLen = {};
      idBrand = {};
      Object.keys(b).forEach(function (k) {
        (brandByLen[k.length] = brandByLen[k.length] || []).push(k);
        b[k].forEach(function (i) { (idBrand[i] = idBrand[i] || []).push(k); });
      });
      return b;
    });
  }
  function within1(a, b) {   // true when a and b differ by at most one letter (changed, missing or extra)
    if (a === b) return true;
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, d = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++d > 1) return false;
      if (la > lb) i++; else if (lb > la) j++; else { i++; j++; }
    }
    return d + (la - i) + (lb - j) <= 1;
  }
  // Which alert brands are in the text: one to three words joined ("GE ROVI TAL" -> "gerovital"),
  // exactly, or with one letter misread when the brand was split into pieces.
  function brandsIn(q) {
    var toks = tokens(q), found = {}, used = {};
    for (var n = 3; n >= 1; n--) {
      for (var i = 0; i + n <= toks.length; i++) {
        var key = toks.slice(i, i + n).join(""), hit = null;
        if (key.length < 4) continue;
        if (brandIdx[key]) hit = key;
        else if (key.length >= 7 && n > 1) {   // one letter off only for a brand split by the photo ("GE ROVI TAL"): a single misread word could be an ordinary word ("clearing" vs "Clearine")
          [key.length - 1, key.length, key.length + 1].some(function (L) {
            return (brandByLen[L] || []).some(function (k) { if (within1(key, k)) { hit = k; return true; } return false; });
          });
        }
        if (hit) { found[hit] = found[hit] || {}; for (var j = i; j < i + n; j++) { used[toks[j]] = 1; found[hit][toks[j]] = 1; } }
      }
    }
    return { keys: Object.keys(found), used: used, toks: found };
  }
  // Words that name a kind of product, not a product: never enough on their own.
  var KIND = { cream: 1, crema: 1, creme: 1, lotion: 1, lotiune: 1, treatment: 1, tratament: 1, soin: 1, solution: 1, solutions: 1,
    foam: 1, spuma: 1, mousse: 1, gel: 1, spray: 1, set: 1, kit: 1, toy: 1, toys: 1, jucarie: 1, spielzeug: 1, jouet: 1,
    product: 1, produs: 1, produit: 1, care: 1, anti: 1, step: 1, etape: 1, oil: 1, ulei: 1, huile: 1, face: 1, visage: 1,
    fata: 1, skin: 1, piele: 1, peau: 1, haut: 1, hair: 1, par: 1, cheveux: 1, body: 1, corp: 1, corps: 1, plus: 1, pro: 1,
    original: 1, classic: 1, eau: 1, parfum: 1, perfume: 1, toilette: 1, cologne: 1, edp: 1, edt: 1, edition: 1, collection: 1, black: 1, white: 1, red: 1, blue: 1, mini: 1, max: 1, spf: 1 };
  // A photo often glues words ("3DWHITESTRIPS", "1HOUR"): add the longest known word at the end of a glued word.
  function unglue(ws) {
    var out = [];
    ws.forEach(function (w) {
      out.push(w);
      if (names[w] || w.length < 7) return;
      for (var i = 1; i <= w.length - 4; i++) { var tail = w.slice(i); if (names[tail] && !/^\d+$/.test(tail)) { out.push(tail); break; } }
    });
    return out;
  }
  function checkName(q) {
    busy("busyData");
    return Promise.all([loadMeta(), loadWords(), loadBrands()]).then(function () {
      var hit = brandsIn(q);
      var all = unglue(tokens(q)).filter(function (w) { return !STOP[w] && !KIND[w] && w.length >= 3 && !/^\d+$/.test(w); });
      function rareWay() {
        // No brand read (a logo is often misread, "Crest" as "rest"): a rare product word that only
        // one brand's alerts use is still a strong sign ("whitestrips" is used only by Crest alerts).
        var rare = {};
        all.forEach(function (w) {
          var ids = names[w] || [];
          if (!hit.used[w] && w.length >= 8 && ids.length && ids.length <= 25 && oneBrand(ids)) ids.forEach(function (i) { rare[i] = (rare[i] || 0) + 1; });
        });
        var rids = Object.keys(rare).map(Number);
        if (!rids.length) return null;
        // the rare word finds the candidates; every other word read ("1 HOUR EXPRESS") ranks them
        var rs = {};
        rids.forEach(function (i) { rs[i] = rare[i] * 10; });
        all.forEach(function (w) { (names[w] || []).forEach(function (i) { if (rs[i] !== undefined) rs[i] += 1; }); });
        rids.sort(function (a, b) { return rs[b] - rs[a]; });
        var bestR = rare[rids[0]];
        return alerts(rids.filter(function (i) { return rare[i] === bestR; }).slice(0, 8)).then(function (list) { showResult(candHtml(q, list)); return true; });
      }
      if (!hit.keys.length) return rareWay() || showResult(candHtml(q, []));
      var own = {}, ownBrand = {};
      hit.keys.forEach(function (k) { brandIdx[k].forEach(function (i) { own[i] = 1; (ownBrand[i] = ownBrand[i] || []).push(k); }); });
      var ownIds = Object.keys(own).map(Number);
      // a word read as part of a brand does not count for that brand's own alerts, but it does for the
      // others ("EXPRESS" is also a brand name, and it is the product name of a Crest alert)
      var words = all;
      var score = {};
      words.forEach(function (w) {
        var ids = names[w] || [];
        if (!ids.length && w.length >= 5) mini.forEach(function (k) { if (k.indexOf(w) === 0) ids = ids.concat(names[k]); });
        var once = {};
        ids.forEach(function (i) {
          if (!own[i] || once[i]) return;
          if (ownBrand[i].some(function (k) { return hit.toks[k][w]; })) return;
          once[i] = 1; score[i] = (score[i] || 0) + 1;
        });
      });
      var pick = Object.keys(score).map(Number).sort(function (a, b) { return score[b] - score[a]; });
      var onlyBrand = !words.some(function (w) { return !hit.used[w]; });
      if (!pick.length && onlyBrand) return alerts(ownIds.slice(-20).reverse()).then(function (list) { showResult(candHtml(q, list)); });
      if (pick.length) {
        var top = score[pick[0]];
        pick = pick.filter(function (i) { return score[i] > top - 2; }).slice(0, 8);
        return alerts(pick).then(function (list) { showResult(candHtml(q, list)); });
      }
      // a word read as a brand ("EXPRESS") found nothing for that brand: a rare product word may still
      // point to the real product (its brand misread: "rest" for "Crest")
      var viaRare = rareWay();
      if (viaRare) return viaRare;
      // the brand was flagged, but for other products
      return alerts(ownIds.slice(-10).reverse()).then(function (list) {
        var name = (list[0] && (list[0].brand || [])[0]) || hit.keys[0];
        var bo = '<details class="brandother"><summary>' + esc(t("brandOther", { b: name, n: ownIds.length })) +
          '</summary><div class="cands">' + list.map(card).join("") + "</div></details>";
        var base = candHtml(q, []), cut = base.indexOf('<div class="acts">');
        showResult(cut >= 0 ? base.slice(0, cut) + bo + base.slice(cut) : base + bo);
      });
    });
  }

  // --- photos -------------------------------------------------------------
  function imageToCanvas(file, max) {
    return new Promise(function (ok, bad) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement("canvas");
        c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); ok(c);
      };
      img.onerror = function () { URL.revokeObjectURL(url); bad(new Error("image")); };
      img.src = url;
    });
  }
  var VER = "?v=2";
  var loaded = {};
  function loadScript(src) {
    src += VER;
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise(function (ok, bad) {
      var s = document.createElement("script"); s.src = src;
      var timer = setTimeout(function () { delete loaded[src]; s.remove(); bad(new Error("timeout " + src)); }, 30000);
      s.onload = function () { clearTimeout(timer); ok(); };
      s.onerror = function () { clearTimeout(timer); delete loaded[src]; s.remove(); bad(new Error("load " + src)); };
      document.head.appendChild(s);
    });
    return loaded[src];
  }
  function rotate(c) {
    var r = document.createElement("canvas"); r.width = c.height; r.height = c.width;
    var x = r.getContext("2d"); x.translate(r.width / 2, r.height / 2); x.rotate(Math.PI / 2); x.drawImage(c, -c.width / 2, -c.height / 2);
    return r;
  }
  // A picture turned by any angle (degrees), on a canvas big enough to hold it.
  function turn(c, deg, max) {
    var k = Math.min(1, (max || 99999) / Math.max(c.width, c.height)), a = deg * Math.PI / 180;
    var w = c.width * k, h = c.height * k, cs = Math.abs(Math.cos(a)), sn = Math.abs(Math.sin(a));
    var r = document.createElement("canvas"); r.width = Math.round(w * cs + h * sn); r.height = Math.round(w * sn + h * cs);
    var x = r.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, r.width, r.height);
    x.translate(r.width / 2, r.height / 2); x.rotate(a); x.drawImage(c, -w / 2, -h / 2, w, h);
    return r;
  }
  // The product's barcode number inside what a code holds: plain digits (striped barcodes),
  // GS1 square codes ("(01)" + 14 digits, often after a hidden separator) or a GS1 web link (".../01/...").
  function gtinIn(v) {
    if (!v) return null;
    var s = String(v).replace(/[\x1d\u001d]/g, "|").replace(/^\][A-Za-z]\d/, "");
    if (/^\d{8,14}$/.test(s)) return s;
    var m = s.match(/\/01\/(\d{14}|\d{13}|\d{12}|\d{8})(?!\d)/) || s.match(/^\|?\(?01\)?(\d{14})/) || s.match(/\|\(?01\)?(\d{14})/);
    if (m) { var d = m[1].replace(/^0(?=\d{13}$)/, ""); return d; }
    return null;
  }
  // Spots that look like a printed square code: cells of 12 px with strong light/dark changes,
  // joined into roughly square groups of 24-300 px.
  function squareSpots(canvas) {
    var C = 12, W = canvas.width, H = canvas.height, gw = Math.floor(W / C), gh = Math.floor(H / C);
    var d = canvas.getContext("2d").getImageData(0, 0, W, H).data, v = new Uint8Array(gw * gh);
    for (var gy = 0; gy < gh; gy++) for (var gx = 0; gx < gw; gx++) {
      var s = 0, s2 = 0, n = 0;
      for (var y = gy * C; y < gy * C + C; y += 2) for (var x = gx * C; x < gx * C + C; x += 2) {
        var i = (y * W + x) * 4, l = 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]; s += l; s2 += l * l; n++;
      }
      v[gy * gw + gx] = Math.sqrt(Math.max(0, s2 / n - (s / n) * (s / n))) > 45 ? 1 : 0;
    }
    var seen = new Uint8Array(gw * gh), out = [];
    for (var k = 0; k < v.length; k++) {
      if (!v[k] || seen[k]) continue;
      var st = [k], x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, cnt = 0; seen[k] = 1;
      while (st.length) {
        var c = st.pop(), cx = c % gw, cy = (c / gw) | 0; cnt++;
        x0 = Math.min(x0, cx); x1 = Math.max(x1, cx); y0 = Math.min(y0, cy); y1 = Math.max(y1, cy);
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (o) {
          var nx = cx + o[0], ny = cy + o[1];
          if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) return;
          var kk = ny * gw + nx; if (v[kk] && !seen[kk]) { seen[kk] = 1; st.push(kk); }
        });
      }
      var w = x1 - x0 + 1, h = y1 - y0 + 1;
      if (w >= 2 && h >= 2 && w <= 25 && h <= 25 && w / h < 2 && h / w < 2 && cnt >= 0.5 * w * h)
        out.push({ cx: (x0 + x1 + 1) / 2 * C, cy: (y0 + y1 + 1) / 2 * C, s: Math.max(w, h) * C, f: cnt / (w * h) });
    }
    return out.sort(function (a, b) { return b.f - a.f; });
  }
  var STRIPES = ["ean_13", "ean_8", "upc_a", "upc_e", "code_128", "itf"], SQUARES = ["data_matrix", "qr_code"];
  // Faint bars (dark green on cream, a little blur) defeat the readers; a grey copy with the
  // contrast stretched (darkest 2 % black, lightest 2 % white) reads where the photo does not.
  function stretch(c) {
    var o = document.createElement("canvas"); o.width = c.width; o.height = c.height;
    var x = o.getContext("2d"); x.drawImage(c, 0, 0);
    var im = x.getImageData(0, 0, o.width, o.height), d = im.data, n = d.length / 4, h = new Array(256).fill(0), i;
    for (i = 0; i < d.length; i += 4) { var g = (d[i] * 299 + d[i + 1] * 587 + d[i + 2] * 114) / 1000 | 0; d[i] = g; h[g]++; }
    var lo = 0, hi = 255, acc = 0;
    while (lo < 255 && (acc += h[lo]) < n * 0.02) lo++;
    acc = 0; while (hi > 0 && (acc += h[hi]) < n * 0.02) hi--;
    var span = Math.max(1, hi - lo);
    for (i = 0; i < d.length; i += 4) { var v = Math.max(0, Math.min(255, (d[i] - lo) * 255 / span)); d[i] = d[i + 1] = d[i + 2] = v; }
    x.putImageData(im, 0, 0);
    return o;
  }
  // A photo of a screen has wavy stripes over it (moire from the screen's pixels) that cross the bars.
  // A smaller copy with a little blur smooths the stripes away while the bars survive.
  function soften(c, w) {
    var k = Math.min(1, w / c.width), o = document.createElement("canvas");
    o.width = Math.round(c.width * k); o.height = Math.round(c.height * k);
    var x = o.getContext("2d"); x.filter = "blur(1.2px)"; x.drawImage(c, 0, 0, o.width, o.height);
    return stretch(o);
  }
  function decodeBarcode(canvas) {
    var formats = STRIPES.concat(SQUARES), native = Promise.resolve(null);
    if ("BarcodeDetector" in window) {
      native = window.BarcodeDetector.getSupportedFormats().then(function (sup) {
        var det = new window.BarcodeDetector({ formats: formats.filter(function (f) { return sup.indexOf(f) >= 0; }) });
        function pick(r) { for (var i = 0; i < r.length; i++) { var g = gtinIn(r[i].rawValue); if (g) return g; } return null; }
        return det.detect(canvas).then(pick).then(function (g) { return g || det.detect(stretch(canvas)).then(pick); })
          .then(function (g) { return g || det.detect(soften(canvas, 900)).then(pick); })
          .then(function (g) { return g || det.detect(soften(canvas, 600)).then(pick); });
      }).catch(function () { return null; });
    }
    return native.then(function (v) {
      if (v) return v;
      return loadScript(BASE + "lib/zxing.min.js").then(function () {
        var Z = window.ZXing, F = Z.BarcodeFormat;
        function read(c, fmts) {
          var hints = new Map(); hints.set(Z.DecodeHintType.TRY_HARDER, true); hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, fmts);
          try {
            var reader = new Z.MultiFormatReader(); reader.setHints(hints);
            return gtinIn(reader.decode(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(c)))).getText());
          } catch (e) { return null; }
        }
        var stripes = [F.EAN_13, F.EAN_8, F.UPC_A, F.UPC_E, F.CODE_128, F.ITF], squares = [F.DATA_MATRIX, F.QR_CODE];
        // striped codes: straight, then turned a quarter; square codes read in any direction,
        // but a small one in a big photo is found more easily on a smaller copy
        var hc = stretch(canvas);
        var s9 = soften(canvas, 900), s6 = soften(canvas, 600);
        var tries = [[canvas, stripes], [hc, stripes], [s9, stripes], [s6, stripes], [rotate(canvas), stripes], [rotate(hc), stripes], [rotate(s9), stripes], [canvas, squares]];
        for (var i = 0; i < tries.length; i++) { var g = read(tries[i][0], tries[i][1]); if (g) return g; }
        // This reader finds a square code only when it sits in the middle of the picture: first find
        // the small, busy, square-shaped spots (a printed code), then read each one cut out on its own.
        var spots = squareSpots(canvas);
        for (var k = 0; k < spots.length && k < 25; k++) {
          var b = spots[k], T = Math.max(160, Math.round(b.s * 2.2));
          var p = document.createElement("canvas"); p.width = T; p.height = T;
          var px = p.getContext("2d"); px.fillStyle = "#fff"; px.fillRect(0, 0, T, T);
          px.drawImage(canvas, b.cx - T / 2, b.cy - T / 2, T, T, 0, 0, T, T);
          var g2 = read(p, squares); if (g2) return g2;
        }
        return null;
      });
    });
  }
  // The text reader downloads ~10 MB the first time. If that fails (weak signal), its worker
  // reports the error outside the promise, so a time limit and an error hook end the wait.
  // Photo text reader: PaddleOCR models (Apache-2.0) run on the phone with ONNX Runtime Web (MIT).
  // Much better than the old reader on real photos (coloured labels, curved tubes, logos).
  // The old reader (Tesseract) stays as the fallback if the new one cannot load.
  var PADDLE = { det: "ppocr6_tiny_det.onnx", rec: "ppocr6_tiny_rec.onnx", dic: "tiny_dic.txt" };
  // ingredient lists: the bigger "small" model (reads small print far better on real labels);
  // box fronts: the tiny one (big letters, faster)
  var SMALL = { det: "ppocr6_small_det.onnx", rec: "ppocr6_small_rec.onnx", dic: "small_dic.txt" };
  // The reader runs in a worker; the worker is closed a few seconds after the last read of a photo,
  // so the phone has its memory back before the camera opens again.
  var ocrW = null, ocrSeq = 0, ocrWait = {}, ocrIdle = null;
  function worker() {
    if (ocrW) return ocrW;
    ocrW = new Worker(BASE + "ocr-worker.js?v=2");
    ocrW.onmessage = function (e) { var cb = ocrWait[e.data.id]; delete ocrWait[e.data.id]; if (cb) cb(e.data); };
    ocrW.onerror = function () { Object.keys(ocrWait).forEach(function (k) { ocrWait[k]({ error: "worker" }); }); ocrWait = {}; closeWorker(); };
    return ocrW;
  }
  function closeWorker() { if (ocrW) { ocrW.terminate(); ocrW = null; } }
  function workerRead(canvas, want) {
    clearTimeout(ocrIdle);
    var pick = (location.search.match(/[?&]reader=(\w+)/) || [])[1];
    var models = window.__paddleModels || { small: SMALL, tiny: PADDLE }[pick] || (want === "small" ? SMALL : PADDLE);
    var im = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height), id = ++ocrSeq;
    return new Promise(function (ok, bad) {
      var timer = setTimeout(function () { delete ocrWait[id]; closeWorker(); bad(new Error("paddle timeout")); }, 120000);
      ocrWait[id] = function (d) { clearTimeout(timer); if (d.error) bad(new Error(d.error)); else ok({ src: d.src }); };
      worker().postMessage({ id: id, base: new URL(BASE, location.href).href, models: models, buf: im.data.buffer, w: im.width, h: im.height }, [im.data.buffer]);
    }).then(function (r) { ocrIdle = setTimeout(closeWorker, 4000); return r; }, function (e) { ocrIdle = setTimeout(closeWorker, 4000); throw e; });
  }
  function paddleRead(canvas, want) {
    return workerRead(canvas, want).then(function (r) {
      // the model's dictionary also has Chinese/Japanese signs; labels in our four languages never need them
      (r.src || []).forEach(function (l) { if (l.text) l.text = l.text.replace(/[^\u0000-\u024F\u1E00-\u1EFF\u2000-\u206F\u20A0-\u20CF\u2100-\u214F]/g, "").replace(/\s{2,}/g, " "); });
      var lines = (r.src || []).filter(function (l) { return l.text && l.text.trim(); });
      // top to bottom, then left to right
      lines.sort(function (a, b) {
        var ay = (a.box[0][1] + a.box[2][1]) / 2, by = (b.box[0][1] + b.box[2][1]) / 2;
        return Math.abs(ay - by) > 12 ? ay - by : a.box[0][0] - b.box[0][0];
      });
      var mean = lines.length ? lines.reduce(function (s, l) { return s + (l.mean || 0); }, 0) / lines.length : 0;
      // Letter height of each line. A box front has its brand and name in big letters; small print far
      // below that size is often not the product at all (a photo of a screen catches the browser's
      // bookmarks and tabs), so "big" keeps only lines at least a fifth as tall as the tallest line.
      function hgt(b) { function d(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); } return Math.min(d(b[0], b[1]), d(b[1], b[2])); }
      var hs = lines.map(function (l) { return hgt(l.box); }), sorted = hs.slice().sort(function (x, y) { return y - x; });
      var ref = sorted[0] || 0;
      var big = lines.filter(function (l, k) { return hs[k] >= 0.2 * ref; }).map(function (l) { return l.text.trim(); }).join("\n");
      return { text: lines.map(function (l) { return l.text.trim(); }).join("\n"), big: big, confidence: mean * 100 };
    });
  }
  function ocr(canvas, only, raw, want) {
    return paddleRead(canvas, want).then(function (d) { return raw ? d : d.text; }, function (e) {
      if (window.console) console.warn("paddle failed, old reader used", e);
      return tessOcr(canvas, only, raw);
    });
  }
  function tessOcr(canvas, only, raw) {
    var want = only || (lang === "en" ? "eng" : "eng+" + OCR_LANG[lang]);
    var failNow = null;
    var guard = new Promise(function (_, bad) {
      failNow = bad;
      setTimeout(function () { bad(new Error("ocr timeout")); }, 120000);
    });
    var job = loadScript(BASE + "lib/tesseract.min.js").then(function () {
      if (ocrWorker && ocrWorkerLang === want) return ocrWorker;
      var old = ocrWorker; ocrWorker = null;
      return (old ? old.terminate() : Promise.resolve()).then(function () {
        return window.Tesseract.createWorker(want.split("+"), 1, {
          workerPath: BASE + "lib/worker.min.js" + VER, corePath: BASE + "lib/core", langPath: BASE + "lib/lang", workerBlobURL: false,
          errorHandler: function (e) { if (failNow) failNow(e); }
        });
      }).then(function (w) { ocrWorker = w; ocrWorkerLang = want; return w; });
    }).then(function (w) { return w.recognize(canvas); }).then(function (r) { return raw ? (r.data || {}) : (r.data && r.data.text) || ""; });
    return Promise.race([job, guard]).catch(function (e) {
      var w = ocrWorker; ocrWorker = null; ocrWorkerLang = "";   // start clean next time
      if (w) w.terminate().catch(function () {});
      throw e;
    });
  }

  // How much real text a reading holds: letters in words of 3+ letters, weighted by the reader's confidence.
  function textScore(d) {
    var words = ((d && d.text) || "").match(/\p{L}{3,}/gu) || [];
    var letters = words.reduce(function (n, w) { return n + (/[aeiouyăâîäöüéèàAEIOUYĂÂÎÄÖÜÉÈÀ]/.test(w) ? w.length : 0); }, 0);
    return letters * Math.max(0, (d && d.confidence) || 0) / 100;
  }
  // Box fronts often carry the name turned or slanted (a logo across a lid). Read the photo straight
  // first; if little real text comes back, try it turned, on a smaller copy to keep it quick,
  // and keep the best reading.
  function ocrTurned(c) {
    var angles = [90, -90, 60, -60, 180], best = null;
    return ocr(c, null, true).then(function (d) {
      best = { d: d, s: textScore(d) };
      var i = 0;
      function next() {
        if (best.s >= 12 || i >= angles.length) return best.d.big || best.d.text || "";
        var a = angles[i++];
        return ocr(turn(c, a, 1200), null, true).then(function (d2) {
          var s2 = textScore(d2);
          if (s2 > best.s) best = { d: d2, s: s2 };
          return next();
        });
      }
      return next();
    });
  }

  function onBarcodePhoto(file) {
    busy("busy");
    imageToCanvas(file, 1600).then(decodeBarcode).then(function (code) {
      if (!code) return showResult('<div class="verdict grey"><p>' + esc(t("noCode")) + "</p></div>");
      $("inText").value = code;
      return checkCode(code);
    }).catch(fail);
  }
  function onBoxPhoto(file) {
    busy("busyOcr");
    imageToCanvas(file, 1600).then(function (c) {
      return decodeBarcode(c).then(function (code) {
        if (code) { $("inText").value = code; return checkCode(code); }
        return ocrTurned(c).then(function (text) {
          var clean = text.replace(/[^\p{L}\p{N}\s\-]/gu, " ").replace(/\s+/g, " ").trim();
          if (clean.length < 3) return showResult('<div class="verdict grey"><p>' + esc(t("noText")) + "</p></div>");
          var digits = (clean.match(/\b\d{12,13}\b/) || [])[0];
          if (digits) { $("inText").value = digits; return checkCode(digits); }
          // the reader often misreads logos and decorative letters: show what it read and let the person
          // correct it before the alerts are searched
          var guess = clean.split(" ").slice(0, 8).join(" ");
          showResult('<div class="verdict grey boxconf"><h2>' + esc(t("boxConfH")) + "</h2><p>" + esc(t("boxConfP")) +
            '</p><form id="boxConf"><textarea id="boxName" rows="2" autocomplete="off">' + esc(guess) + "</textarea><button class=\"btn go\" type=\"submit\">" +
            esc(t("boxConfBtn")) + "</button></form></div>");
          $("boxName").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); $("boxConf").requestSubmit(); } });
          $("boxConf").addEventListener("submit", function (e) {
            e.preventDefault();
            var v = $("boxName").value.replace(/\s+/g, " ").trim();
            if (!v) return;
            $("inText").value = v.slice(0, 120);
            Promise.resolve(checkName(v.slice(0, 300))).catch(fail);
          });
        });
      });
    }).catch(fail);
  }
  function fail(e) {
    if (window.console) console.error(e);
    showResult('<div class="verdict grey"><p>' + esc(t("err")) + "</p></div>");
  }

  // --- result html ----------------------------------------------------------
  function card(a) {
    var title = a.name || a.product || "";
    var brand = (a.brand || []).join(", ");
    var dl = "";
    function row(k, v) { if (v && String(v).trim()) dl += "<dt>" + esc(t(k)) + "</dt><dd>" + esc(v) + "</dd>"; }
    row("barcode", (a.barcode || []).join(", "));
    row("model", (a.model || []).join(", "));
    row("batch", (a.batch || []).join(", "));
    row("madeIn", a.origin);
    row("reported", a.notifying);
    row("published", a.date);
    row("action", a.measures);
    row("level", a.level);
    var tags = (a.risk || []).map(function (r) { return '<span class="tag">' + esc(r) + "</span>"; }).join("");
    if (a.online) tags += '<span class="tag">' + esc(t("online")) + "</span>";
    var link = a.id ? "https://ec.europa.eu/safety-gate-alerts/screen/webReport/alertDetail/" + encodeURIComponent(a.id) + "?lang=" + lang : "https://ec.europa.eu/safety-gate-alerts";
    return '<article class="alert"><h3>' + esc(title) + "</h3>" +
      '<div class="sub">' + esc([brand, a.product !== title ? a.product : "", a.cat, a.case].filter(Boolean).join(" · ")) + "</div>" +
      "<div>" + tags + "</div>" +
      (a.danger ? '<p class="danger">' + esc(a.danger) + "</p>" : "") +
      "<dl>" + dl + "</dl>" +
      (a.notifying ? '<p class="note">' + esc(t("notOthers", { c: a.notifying })) + "</p>" : "") +
      '<a class="eu" href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(t("euBtn")) + "</a>" +
      '<button class="btn small share" data-share="' + esc([brand, title].filter(Boolean).join(" - ")) + '">' + esc(t("share")) + "</button>" +
      "</article>";
  }
  // an alert as one table row: name, brand and date in small grey, the risk on the right; tapping it
  // opens the full alert (danger, measures, official EU page, share)
  function alertRow(a, open) {
    var title = a.name || a.product || "";
    var sub = [(a.brand || []).join(", "), a.cat, a.date].filter(Boolean).join(" · ");
    var risk = (a.risk || [])[0] || "";
    return '<details class="irow arow"' + (open ? " open" : "") + '><summary><span class="iname">' + esc(title) + "<small>" + esc(sub) + '</small></span><span class="imax v-ban">' + esc(risk) + '</span></summary><div class="ilegal">' + card(a) + "</div></details>";
  }
  function alertTable(list) { return '<p class="gnote">' + esc(t("tapAlert")) + '</p><div class="itab">' + list.map(function (a) { return alertRow(a, list.length === 1); }).join("") + "</div>"; }
  function redHtml(list) {
    return '<div class="verdict red"><h2>' + esc(t("redH")) + "</h2><p>" + esc(t("redP", { n: list.length })) + "</p></div>" + alertTable(list);
  }
  // A plain link the user taps: the search runs in their own new tab, this page sends nothing.
  function webHtml(code) {
    return '<div class="web"><a class="btn go small" href="https://www.google.com/search?q=' + encodeURIComponent(code) +
      '" target="_blank" rel="noopener noreferrer">' + esc(t("webH")) + '</a><p class="webp">' + esc(t("webP")) + "</p></div>";
  }
  // "Not on the list": one calm card, two small buttons, the rest folded away
  function tipsHtml(code) {
    var acts = '<div class="acts">' + (code ? '<a class="btn ghost small" href="https://www.google.com/search?q=' + encodeURIComponent(code) +
      '" target="_blank" rel="noopener noreferrer" title="' + esc(t("webP")) + '">' + esc(t("webH")) + "</a>" : "") +
      '<button class="btn ghost small share" data-share="">' + esc(t("share")) + "</button></div>";
    return acts + '<details class="more"><summary>' + esc(t("moreH")) + "</summary><p>" + esc(t("greyWarn")) + "</p><h4>" + esc(t("tipsH")) +
      '</h4><ul class="tips">' + t("tips").map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
      (code ? '<p class="small">' + esc(t("webP")) + "</p>" : "") + "</details>";
  }
  function greyHtml(c) {
    return '<div class="verdict grey"><h2>' + esc(t("greyH")) + "</h2><p>" + esc(t("greyP", { c: c, n: fmt(meta.alerts) })) + '</p><p class="vsub">' + esc(t("greyShort")) + '</p></div><div class="idbox" id="idBox" hidden></div>' + tipsHtml(c);
  }
  function candHtml(q, list) {
    var short = q.length > 60 ? q.slice(0, 60) + "…" : q;
    if (!list.length) return '<div class="verdict grey"><h2>' + esc(t("greyH")) + "</h2><p>" + esc(t("candNone", { q: short })) + '</p><p class="vsub">' + esc(t("greyShort")) + "</p></div>" + tipsHtml();
    return '<div class="verdict amber"><h2>' + esc(t("candH")) + "</h2><p>" + esc(t("candP", { q: short })) + '</p></div><div class="cands">' + alertTable(list) + "</div>";
  }

  function bindResult() {
    document.querySelectorAll("[data-share]").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = b.getAttribute("data-share");
        var text = p ? t("shareText", { p: p }) : t("shareNone");
        var url = "https://horaxis.com/flagged";
        if (navigator.share) { navigator.share({ title: t("h1"), text: text, url: url }).catch(function () {}); return; }
        if (navigator.clipboard) navigator.clipboard.writeText(text + " " + url).then(function () { b.textContent = t("copied"); });
      });
    });
  }

  // --- ingredient check (cosmetics) ----------------------------------------
  // Rules from the EU CosIng annexes (Cosmetics Regulation 1223/2009). Only whole ingredient
  // names and CI colour numbers are compared, never parts of words.
  var IT = {
    en: {
      btnIngr: "Photo of the ingredient list",
      busyIngr: "Reading the ingredient list… (the first time takes a few seconds)",
      ingBanH: "Banned ingredient found",
      ingBanP: "{n} ingredient(s) on this list are banned in EU cosmetics.",
      ingCheckH: "Check these ingredients",
      ingCheckP: "Nothing banned. To check more closely: {n} (rules below).",
      ingOkH: "No banned ingredient found",
      ingOkP: "Nothing banned, nothing with a limit among the {n} ingredients.",
      addH: "Part of the list cut off (curved bottle)? Photograph the rest, held straight on, and it is added to this list:",
      addCam: "Take another photo",
      addGal: "From gallery",
      iaH: "Ingredient check",
      iaBan: "Banned ingredient on the list: {x}",
      iaChk: "Nothing banned; {n} allowed only with limits or conditions: {x}",
      iaOk: "No banned or restricted ingredient on this list.",
      iaSrc: "Ingredient list from {s}, typed in by volunteers: compare it with the label on your product.",
      iaBtn: "See the full ingredient check",
      dropNote: "{n} piece(s) of text that are no ingredient name (directions, warnings, slogans) were left out.",
      ingOkWarn: "This checks the EU ingredient rules only. It cannot tell the amounts, test the product, or know whether the list on the box is true.",
      ingShortH: "This does not look like a full ingredient list",
      ingShortP: "A full list has every ingredient, separated by commas, usually starting with \"Ingredients:\" (often Water/Aqua first). Highlights such as \"key ingredients\" cannot be checked. Take a photo of the full list on the back of the box.",
      kBan: "Banned in EU cosmetics",
      kCond: "On the EU banned list, with exceptions",
      kLim: "Allowed only with limits",
      kAlg: "Fragrance allergen: allowed, must be named on the label",
      kAlgP: "Allowed. It must be named in the list when above 0.001% in leave-on or 0.01% in rinse-off products, so people with allergies can avoid it.",
      kPre: "Allowed preservative, with a maximum amount",
      kUv: "Allowed UV filter, with a maximum amount",
      kCol: "Allowed colour",
      kColBad: "Colour not on the EU list of allowed colours",
      kColBadP: "Only colours on the EU list (Annex IV) may be used in cosmetics sold in the EU. {c} is not on it.",
      fType: "Product type", fMax: "Maximum", fOther: "Conditions", fWarn: "Label warning", fCmr: "Classified CMR (can cause cancer, damage genes or harm reproduction)",
      legalR: "EU legal text (English), REACH Annex XVII entry {r}",
      legal: "EU legal text (English), Annex {a} entry {r}",
      allowedH: "Allowed, with EU rules",
      plainH: "Not on any EU list ({n})",
      gBan: "Banned",
      gLim: "Allowed with limits",
      gFree: "No EU limit",
      mx: "max",
      anx: "Annex",
      sBan: "Banned",
      sCond: "Conditions",
      sLim: "Limits",
      sAlg: "Allergen",
      sPre: "Preservative",
      sUv: "UV filter",
      sCol: "Colour",
      sVar: "see rules",
      editH: "Text read: correct it and check again",
      tapRule: "Tap a row for the EU legal text.",
      plainP: "Most ingredients need no EU list: they are allowed as long as the product is safe.",
      editIngr: "Correct the text if the photo was misread, then check again:",
      checkAgain: "Check again",
      ingrSrc: "Ingredient rules: CosIng, the EU cosmetics ingredient database, Annexes II-VI of Regulation (EC) 1223/2009 (European Commission, CC BY 4.0), reshaped by Horaxis. Ingredient names: glossary of common ingredient names, Commission Decision (EU) 2019/701 (European Union, CC BY 4.0).",
      noIngr: "No ingredient list found in the photo. Take a sharp, straight photo of the list only, in good light - or type or paste the list into the box."
    },
    ro: {
      btnIngr: "Poza listei de ingrediente",
      busyIngr: "Citesc lista de ingrediente… (prima dată durează câteva secunde)",
      ingBanH: "Ingredient interzis găsit",
      ingBanP: "{n} ingredient(e) din această listă sunt interzise în cosmeticele din UE.",
      ingCheckH: "Verifică aceste ingrediente",
      ingCheckP: "Nimic interzis. De verificat mai atent: {n} (regulile mai jos).",
      ingOkH: "Niciun ingredient interzis",
      ingOkP: "Nimic interzis și nimic cu limită printre cele {n} ingrediente.",
      addH: "O parte din listă lipsește (sticlă rotundă)? Fotografiază restul, ținut drept, și se adaugă la această listă:",
      addCam: "Mai fă o poză",
      addGal: "Din galerie",
      iaH: "Verificarea ingredientelor",
      iaBan: "Ingredient interzis pe listă: {x}",
      iaChk: "Nimic interzis; {n} permise doar cu limite sau condiții: {x}",
      iaOk: "Niciun ingredient interzis sau restricționat pe această listă.",
      iaSrc: "Lista de ingrediente vine din {s}, introdusă de voluntari: compar-o cu eticheta produsului tău.",
      iaBtn: "Vezi verificarea completă",
      dropNote: "{n} bucăți de text care nu sunt nume de ingrediente (instrucțiuni, avertismente, sloganuri) au fost lăsate deoparte.",
      ingOkWarn: "Verificăm doar regulile UE pentru ingrediente. Nu putem ști cantitățile, nu testăm produsul și nu știm dacă lista de pe cutie e adevărată.",
      ingShortH: "Nu pare o listă completă de ingrediente",
      ingShortP: "O listă completă are toate ingredientele, separate prin virgulă, de obicei începând cu „Ingredients:” (adesea Water/Aqua primul). Textele de tip „ingrediente cheie” nu pot fi verificate. Fă o poză listei complete de pe spatele cutiei.",
      kBan: "Interzis în cosmeticele din UE",
      kCond: "Pe lista UE de interzise, cu excepții",
      kLim: "Permis doar cu limite",
      kAlg: "Alergen din parfum: permis, trebuie scris pe etichetă",
      kAlgP: "Permis. Trebuie trecut în listă peste 0,001% în produsele care rămân pe piele sau 0,01% în cele care se clătesc, ca persoanele alergice să-l poată evita.",
      kPre: "Conservant permis, cu cantitate maximă",
      kUv: "Filtru UV permis, cu cantitate maximă",
      kCol: "Colorant permis",
      kColBad: "Colorant care nu e pe lista UE de coloranți permiși",
      kColBadP: "În cosmeticele vândute în UE se pot folosi doar coloranții de pe lista UE (Anexa IV). {c} nu este pe ea.",
      fType: "Tip de produs", fMax: "Maxim", fOther: "Condiții", fWarn: "Avertisment pe etichetă", fCmr: "Clasificat CMR (poate provoca cancer, afecta genele sau reproducerea)",
      legalR: "Text legal UE (în engleză), REACH Anexa XVII, poziția {r}",
      legal: "Text legal UE (în engleză), Anexa {a}, poziția {r}",
      allowedH: "Permise, cu reguli UE",
      plainH: "Nu sunt pe nicio listă UE ({n})",
      gBan: "Interzise",
      gLim: "Permise cu limite",
      gFree: "Fără limită UE",
      mx: "max",
      anx: "Anexa",
      sBan: "Interzis",
      sCond: "Condiții",
      sLim: "Limite",
      sAlg: "Alergen",
      sPre: "Conservant",
      sUv: "Filtru UV",
      sCol: "Colorant",
      sVar: "vezi reguli",
      editH: "Textul citit: corectează-l și verifică din nou",
      tapRule: "Atinge un rând pentru textul legal UE.",
      plainP: "Majoritatea ingredientelor nu au nevoie de o listă UE: sunt permise atâta timp cât produsul e sigur.",
      editIngr: "Corectează textul dacă poza a fost citită greșit, apoi verifică din nou:",
      checkAgain: "Verifică din nou",
      ingrSrc: "Regulile pentru ingrediente: CosIng, baza de date UE a ingredientelor cosmetice, Anexele II-VI ale Regulamentului (CE) 1223/2009 (Comisia Europeană, CC BY 4.0), prelucrate de Horaxis. Numele ingredientelor: glosarul denumirilor comune ale ingredientelor, Decizia (UE) 2019/701 a Comisiei (Uniunea Europeană, CC BY 4.0).",
      noIngr: "Nu am găsit o listă de ingrediente în poză. Fă o poză clară și dreaptă doar listei, cu lumină bună - sau scrie ori lipește lista în căsuță."
    },
    de: {
      btnIngr: "Foto der Inhaltsstoffliste",
      busyIngr: "Lese die Inhaltsstoffliste… (beim ersten Mal dauert es einige Sekunden)",
      ingBanH: "Verbotener Inhaltsstoff gefunden",
      ingBanP: "{n} Inhaltsstoff(e) dieser Liste sind in Kosmetik in der EU verboten.",
      ingCheckH: "Diese Inhaltsstoffe prüfen",
      ingCheckP: "Nichts verboten. Genauer prüfen: {n} (Regeln unten).",
      ingOkH: "Kein verbotener Inhaltsstoff gefunden",
      ingOkP: "Nichts verboten, nichts mit Grenzwert unter den {n} Inhaltsstoffen.",
      addH: "Ein Teil der Liste fehlt (runde Flasche)? Fotografiere den Rest gerade von vorn, er wird zu dieser Liste hinzugefügt:",
      addCam: "Weiteres Foto aufnehmen",
      addGal: "Aus der Galerie",
      iaH: "Prüfung der Inhaltsstoffe",
      iaBan: "Verbotener Inhaltsstoff auf der Liste: {x}",
      iaChk: "Nichts verboten; {n} nur mit Grenzen oder Bedingungen erlaubt: {x}",
      iaOk: "Kein verbotener oder beschränkter Inhaltsstoff auf dieser Liste.",
      iaSrc: "Inhaltsstoffliste aus {s}, von Freiwilligen eingegeben: vergleiche sie mit dem Etikett deines Produkts.",
      iaBtn: "Vollständige Prüfung ansehen",
      dropNote: "{n} Textstück(e) ohne Inhaltsstoffnamen (Anwendung, Warnhinweise, Werbesätze) wurden weggelassen.",
      ingOkWarn: "Geprüft werden nur die EU-Regeln für Inhaltsstoffe. Mengen, Produkttests und ob die Liste auf der Packung stimmt, können wir nicht prüfen.",
      ingShortH: "Das sieht nicht nach einer vollständigen Inhaltsstoffliste aus",
      ingShortP: "Eine vollständige Liste nennt alle Inhaltsstoffe, durch Kommas getrennt, meist beginnend mit \"Ingredients:\" (oft zuerst Water/Aqua). Hervorhebungen wie \"Wirkstoffe\" lassen sich nicht prüfen. Fotografiere die vollständige Liste auf der Rückseite.",
      kBan: "In EU-Kosmetik verboten",
      kCond: "Auf der EU-Verbotsliste, mit Ausnahmen",
      kLim: "Nur mit Grenzwerten erlaubt",
      kAlg: "Duftstoff-Allergen: erlaubt, muss auf dem Etikett stehen",
      kAlgP: "Erlaubt. Muss ab 0,001 % in Produkten, die auf der Haut bleiben, oder ab 0,01 % in abzuspülenden Produkten genannt werden, damit Allergiker es meiden können.",
      kPre: "Erlaubter Konservierungsstoff, mit Höchstmenge",
      kUv: "Erlaubter UV-Filter, mit Höchstmenge",
      kCol: "Erlaubter Farbstoff",
      kColBad: "Farbstoff nicht auf der EU-Liste erlaubter Farbstoffe",
      kColBadP: "In der EU verkaufte Kosmetik darf nur Farbstoffe der EU-Liste (Anhang IV) enthalten. {c} steht nicht darauf.",
      fType: "Produktart", fMax: "Höchstmenge", fOther: "Bedingungen", fWarn: "Warnhinweis", fCmr: "Als CMR eingestuft (kann Krebs erzeugen, das Erbgut oder die Fortpflanzung schädigen)",
      legalR: "EU-Rechtstext (Englisch), REACH Anhang XVII, Eintrag {r}",
      legal: "EU-Rechtstext (Englisch), Anhang {a}, Eintrag {r}",
      allowedH: "Erlaubt, mit EU-Regeln",
      plainH: "Auf keiner EU-Liste ({n})",
      gBan: "Verboten",
      gLim: "Mit Grenzwerten erlaubt",
      gFree: "Kein EU-Grenzwert",
      mx: "max",
      anx: "Anhang",
      sBan: "Verboten",
      sCond: "Bedingungen",
      sLim: "Grenzwerte",
      sAlg: "Allergen",
      sPre: "Konservierer",
      sUv: "UV-Filter",
      sCol: "Farbstoff",
      sVar: "siehe Regeln",
      editH: "Gelesener Text: korrigieren und neu prüfen",
      tapRule: "Tippe auf eine Zeile für den EU-Rechtstext.",
      plainP: "Die meisten Inhaltsstoffe brauchen keine EU-Liste: Sie sind erlaubt, solange das Produkt sicher ist.",
      editIngr: "Korrigiere den Text, falls das Foto falsch gelesen wurde, und prüfe erneut:",
      checkAgain: "Erneut prüfen",
      ingrSrc: "Regeln für Inhaltsstoffe: CosIng, die EU-Datenbank für kosmetische Inhaltsstoffe, Anhänge II-VI der Verordnung (EG) 1223/2009 (Europäische Kommission, CC BY 4.0), von Horaxis aufbereitet. Namen der Inhaltsstoffe: Glossar der gemeinsamen Bezeichnungen, Beschluss (EU) 2019/701 der Kommission (Europäische Union, CC BY 4.0).",
      noIngr: "Keine Inhaltsstoffliste im Foto gefunden. Fotografiere nur die Liste, scharf, gerade und bei gutem Licht - oder tippe oder füge die Liste in das Feld ein."
    },
    fr: {
      btnIngr: "Photo de la liste des ingrédients",
      busyIngr: "Lecture de la liste des ingrédients… (la première fois prend quelques secondes)",
      ingBanH: "Ingrédient interdit trouvé",
      ingBanP: "{n} ingrédient(s) de cette liste sont interdits dans les cosmétiques de l'UE.",
      ingCheckH: "Vérifiez ces ingrédients",
      ingCheckP: "Rien d'interdit. À vérifier de plus près : {n} (règles ci-dessous).",
      ingOkH: "Aucun ingrédient interdit trouvé",
      ingOkP: "Rien d'interdit ni de limité parmi les {n} ingrédients.",
      addH: "Une partie de la liste manque (flacon rond) ? Photographiez le reste bien de face, il est ajouté à cette liste :",
      addCam: "Prendre une autre photo",
      addGal: "Depuis la galerie",
      iaH: "Contrôle des ingrédients",
      iaBan: "Ingrédient interdit dans la liste : {x}",
      iaChk: "Rien d'interdit ; {n} autorisé(s) seulement avec limites ou conditions : {x}",
      iaOk: "Aucun ingrédient interdit ou restreint dans cette liste.",
      iaSrc: "Liste d'ingrédients issue de {s}, saisie par des bénévoles : comparez-la avec l'étiquette de votre produit.",
      iaBtn: "Voir le contrôle complet",
      dropNote: "{n} morceau(x) de texte qui ne sont pas des noms d’ingrédients (mode d’emploi, avertissements, slogans) ont été écartés.",
      ingOkWarn: "Nous vérifions seulement les règles de l'UE sur les ingrédients. Nous ne connaissons pas les quantités, ne testons pas le produit et ne savons pas si la liste de la boîte est exacte.",
      ingShortH: "Cela ne ressemble pas à une liste complète d'ingrédients",
      ingShortP: "Une liste complète donne tous les ingrédients, séparés par des virgules, en général après « Ingredients: » (souvent Water/Aqua en premier). Les mises en avant comme « ingrédients clés » ne peuvent pas être vérifiées. Photographiez la liste complète au dos de la boîte.",
      kBan: "Interdit dans les cosmétiques de l'UE",
      kCond: "Sur la liste des interdits de l'UE, avec exceptions",
      kLim: "Autorisé seulement avec des limites",
      kAlg: "Allergène de parfum : autorisé, doit figurer sur l'étiquette",
      kAlgP: "Autorisé. Il doit être indiqué dans la liste au-delà de 0,001 % dans les produits sans rinçage ou de 0,01 % dans les produits rincés, pour que les personnes allergiques puissent l'éviter.",
      kPre: "Conservateur autorisé, avec une quantité maximale",
      kUv: "Filtre UV autorisé, avec une quantité maximale",
      kCol: "Colorant autorisé",
      kColBad: "Colorant absent de la liste des colorants autorisés de l'UE",
      kColBadP: "Seuls les colorants de la liste de l'UE (annexe IV) peuvent être utilisés dans les cosmétiques vendus dans l'UE. {c} n'y figure pas.",
      fType: "Type de produit", fMax: "Maximum", fOther: "Conditions", fWarn: "Avertissement sur l'étiquette", fCmr: "Classé CMR (peut provoquer le cancer, altérer les gènes ou nuire à la reproduction)",
      legalR: "Texte juridique de l'UE (en anglais), REACH annexe XVII, entrée {r}",
      legal: "Texte juridique de l'UE (en anglais), annexe {a}, entrée {r}",
      allowedH: "Autorisés, avec des règles de l'UE",
      plainH: "Sur aucune liste de l'UE ({n})",
      gBan: "Interdits",
      gLim: "Autorisés avec limites",
      gFree: "Sans limite UE",
      mx: "max",
      anx: "Annexe",
      sBan: "Interdit",
      sCond: "Conditions",
      sLim: "Limites",
      sAlg: "Allergène",
      sPre: "Conservateur",
      sUv: "Filtre UV",
      sCol: "Colorant",
      sVar: "voir règles",
      editH: "Texte lu : corrigez-le et vérifiez à nouveau",
      tapRule: "Touchez une ligne pour le texte légal de l'UE.",
      plainP: "La plupart des ingrédients n'ont pas besoin de liste de l'UE : ils sont autorisés tant que le produit est sûr.",
      editIngr: "Corrigez le texte si la photo a été mal lue, puis vérifiez à nouveau :",
      checkAgain: "Vérifier à nouveau",
      ingrSrc: "Règles sur les ingrédients : CosIng, la base de données de l'UE des ingrédients cosmétiques, annexes II-VI du règlement (CE) 1223/2009 (Commission européenne, CC BY 4.0), remaniées par Horaxis. Noms des ingrédients : glossaire des dénominations communes, décision (UE) 2019/701 de la Commission (Union européenne, CC BY 4.0).",
      noIngr: "Aucune liste d'ingrédients trouvée sur la photo. Photographiez seulement la liste, nette, droite et bien éclairée - ou tapez ou collez la liste dans la case."
    }
  };
  LANGS.forEach(function (l) { for (var k in IT[l]) T[l][k] = IT[l][k]; });

  var ingr = null;
  function loadIngr() { return ingr ? Promise.resolve(ingr) : getJSON(DATA + "ingr.json").then(function (d) { ingr = d; return d; }); }
  // the official EU glossary of ingredient names (Decision (EU) 2019/701), grouped by first letter
  var inci = null;
  function loadInci() {
    return inci ? Promise.resolve(inci) : getJSON(DATA + "inci.json").then(function (d) {
      var set = {}, by = {};
      var cmp = {};
      d.names.forEach(function (n) { set[n] = 1; cmp[n.replace(/[^A-Z0-9]/g, "")] = n; var k = n.charAt(0); (by[k] = by[k] || []).push(n); });
      inci = { set: set, by: by, cmp: cmp }; return inci;
    }).catch(function () { inci = { set: {}, by: {}, cmp: {} }; return inci; });
  }
  // Photo text: keep only real ingredient names. A name a letter or two off a glossary name is corrected
  // to it ("CTRAL" -> CITRAL); text that is no ingredient name at all (directions, slogans) is left out.
  function cleanItems(items, idx) {
    var dropped = 0, out = [], seen = {}, fz = {}, exact = {};
    function fuzzy(n) {
      if (n.length < 5) return null;
      var lim = n.length >= 14 ? 2 : 1, best = null, bd = lim + 1, groups = [inci.by[n.charAt(0)] || []];
      if (n.length >= 6) groups.push(null);   // a misread first letter: then all other letters
      for (var gi = 0; gi < groups.length && !best; gi++) {
        var g = groups[gi] || [].concat.apply([], Object.keys(inci.by).filter(function (c) { return c !== n.charAt(0); }).map(function (c) { return inci.by[c]; }));
        for (var q = 0; q < g.length; q++) {
          var k = g[q];
          // at most one letter more or less: a word cut at the photo edge ("ucose Distearate") must not
          // become another, longer name ("SUCROSE DISTEARATE")
          if (Math.abs(k.length - n.length) > 1) continue;
          // numbers are never guessed: "PEG/PPG-16/16" must not become "PEG/PPG-12/16"
          if (k.replace(/\D/g, "") !== n.replace(/\D/g, "")) continue;
          var dd = editDist(n, k, lim);
          if (dd < bd) { bd = dd; best = k; if (dd <= 1) break; }
        }
      }
      return best;
    }
    // a name cut at the photo edge ("ERGAMIA PEEL OIL", "THYLGLUCOSE DISTEARATE"): when exactly one EU
    // name ends (or starts) with the 12+ letters that are left, that is the name
    var allNames = null;
    function complete(n) {
      if (n.replace(/[^A-Z]/g, "").length < 12) return null;
      allNames = allNames || Object.keys(inci.set);
      var hit = null, count = 0;
      for (var q = 0; q < allNames.length && count < 2; q++) {
        var k = allNames[q];
        if (k.length > n.length && (k.slice(-n.length) === n || k.indexOf(n) === 0)) { hit = k; count++; }
      }
      return count === 1 ? hit : null;
    }
    function known(n) { return !!(inci.set[n] || idx[n] || inci.cmp[n.replace(/[^A-Z0-9]/g, "")]); }
    function canon(n) { return inci.set[n] || idx[n] ? n : inci.cmp[n.replace(/[^A-Z0-9]/g, "")] || n; }
    function add(n) { var k = n.replace(/[^A-Z0-9]/gi, "").toUpperCase(); if (!seen[k]) { seen[k] = 1; out.push(n); } }
    // a separator lost after a bracket at a line end: "Parfum (Fragrance) Triethanolamine" is two names
    items = [].concat.apply([], items.map(function (x) { return x.split(/\)\s+(?=[A-Za-z])/).map(function (p, i, all) { return i < all.length - 1 ? p + ")" : p; }); }));
    items.forEach(function (x) {
      if (/^\s*[\(\[][^\)\]]*[\)\]]?\s*$/.test(x)) { dropped++; return; }
      if (/CI\s?\d{5}/i.test(x)) { add(x); return; }
      var main = normName(x.replace(/[\(\[][^\)\]]*[\)\]]/g, " ")), inBr = (x.match(/[\(\[]([^\)\]]*)[\)\]]/g) || []).map(function (b) { return normName(b.replace(/[\(\)\[\]]/g, " ")); });
      // the name itself, or a short name with a known name in brackets ("FRAGRANCE (PARFUM)")
      if (known(main) || known(normName(x))) {
        var key = (known(main) ? canon(main) : canon(normName(x))).replace(/[^A-Z0-9]/g, "");
        var glued = !inci.set[main] && !idx[main] && !inci.set[normName(x)] && !idx[normName(x)] && inci.cmp[main.replace(/[^A-Z0-9]/g, "")];
        if (!seen[key] && glued && !/[\(\[]/.test(x)) { seen[key] = 1; out.push(glued); return; }
        exact[normName(known(main) ? canon(main) : canon(normName(x)))] = 1;
        if (!seen[key]) { seen[key] = 1; out.push(x.replace(/[.\s]+\d{1,3}\)$/, ")").replace(/[.\s]+$/, "").replace(/\(\s*\(+/g, "(").replace(/\)\s*\)+/g, ")").replace(/\s*[:.]+$/, "")); }
        return;
      }
      // names glued together where a comma was lost ("BUTANE ISOBUTANE", "SODIUM LAUROLY AOSE
      // COCAMIDOPROPYL BETAINE"): take the longest run of words that is a name (or one or two letters
      // from one), then go on after it; words that belong to no name are left out
      var whole = complete(main);
      if (whole) { add(whole); return; }
      var w = (main + " " + inBr.join(" ")).split(" ").filter(Boolean), got = 0;
      for (var p = 0; p < w.length;) {
        var hit = null, len;
        for (len = Math.min(6, w.length - p); len >= 1 && !hit; len--) {
          var c = w.slice(p, p + len).join(" ");
          if (known(c)) hit = canon(c);
        }
        if (!hit) { for (len = Math.min(4, w.length - p); len >= 1 && !hit; len--) { var raw = w.slice(p, p + len).join(" "); hit = fuzzy(raw); } if (hit) fz[normName(hit)] = raw; }
        if (hit) { add(hit); got++; p += len + 1; } else p++;
      }
      if (!got) dropped++;
    });
    // a name also read exactly somewhere is no guess, even when a misread word elsewhere was corrected to it
    // ("Tiocopherol" in a junk line must not make a correctly read "Tocopherol" look guessed)
    Object.keys(exact).forEach(function (k) { delete fz[k]; });
    // a word left over from a name split over two lines or two video frames ("BETAINE" after
    // "COCAMIDOPROPYL BETAINE", "ACETATE" after "TOCOPHERYL ACETATE") is not a second ingredient
    var has = function (w) { return out.some(function (n) { return normName(n).split(" ").indexOf(w) >= 0; }); };
    [["PARFUM", "FRAGRANCE"], ["AQUA", "WATER"]].forEach(function (p) {
      if (has(p[0]) && has(p[1])) out = out.filter(function (n) { var k = normName(n); if (k === p[1]) { dropped++; return false; } return true; });
    });
    var ws = function (n) { return normName(n).split(/[^A-Z0-9]+/).filter(Boolean).sort().join(" "); };
    var seenW = {};
    out = out.filter(function (n) {
      var k = normName(n), w = ws(n);
      if (seenW[w]) { dropped++; return false; }
      if (/^(PARFUM|FRAGRANCE|AQUA|WATER|EAU)$/.test(k) && out.some(function (o) { var ok = normName(o); return ok !== k && /\(/.test(ok) && ws(o).split(" ").indexOf(k) >= 0; })) { dropped++; return false; }
      seenW[w] = 1; return true;
    });
    var full = out.map(function (n) { return normName(n); });
    var PFX = { DI: 1, TRI: 1, TETRA: 1, PENTA: 1, HEXA: 1, ISO: 1 };
    out = out.filter(function (n, i) {
      var k = full[i];
      // the end of a longer name cut after a chemical prefix ("ISOPROPANOLAMINE" from "TRIISOPROPANOLAMINE",
      // "ERYTHRITOL" from "PENTAERYTHRITYL"); "GLYCERIN" next to "ETHYLHEXYLGLYCERIN" stays
      var kc = k.replace(/[^A-Z0-9]/g, "");
      if (kc.length >= 9 && full.some(function (o, j) {
        if (j === i) return false;
        // only the first word of the longer name, and the same word apart from an -YL/-OL ending
        // ("TRIGLYCERIDE" does not remove "GLYCERIN")
        var ow = o.split(/[^A-Z0-9]+/)[0];
        if (!ow || ow.length <= kc.length) return false;
        for (var p in PFX) if (ow.indexOf(p) === 0) {
          var tail = ow.slice(p.length);
          if (tail === kc || tail.replace(/YL$/, "OL") === kc.replace(/YL$/, "OL")) return true;
        }
        return false;
      })) { dropped++; return false; }
      // a guess from a misread word that is closer to a name already read correctly ("CARVONE" from a
      // misread "Carbomer" while "Carbomer" is on the list): the word was that name, not a new one
      if (fz[k] && full.some(function (o, j) { return j !== i && !fz[o] && editDist(fz[k], o, 2) <= 2; })) { dropped++; return false; }
      // a guess that shares a long last word with a name read correctly ("GLYCOL RICINOLEATE" guessed from
      // "Glyc... Ricinoleate" while "CETYL RICINOLEATE" is on the list): the same ingredient, misread
      var lw = k.split(" ").pop();
      if (fz[k] && k.indexOf(" ") > 0 && lw.length >= 9 && full.some(function (o, j) { return j !== i && !fz[o] && o !== k && o.indexOf(" ") > 0 && o.split(" ").pop() === lw; })) { dropped++; return false; }
      if (k.indexOf(" ") >= 0) return true;
      var rest = full.some(function (o, j) { return j !== i && o.indexOf(" ") > 0 && (o.slice(-k.length - 1) === " " + k || o.indexOf(k + " ") === 0 ||
        // a guessed correction of a word that is really the start or end of a longer name already on the list
        (fz[k] && o.split(" ").some(function (ow) { return ow.length > 6 && editDist(k, ow, 2) <= 2; }))); });
      if (rest) dropped++;
      return !rest;
    });
    // the end of a longer name on the list, cut at the picture edge ("...benzoy! Hexyl Benzoate" of
    // "Diethylamino Hydroxybenzoyl Hexyl Benzoate"): two or more whole words at its end are no own name
    var nn = out.map(function (x) { return " " + normName(x.replace(/[\(\[][^\)\]]*[\)\]]/g, " ")); });
    out = out.filter(function (x, i) {
      var me = nn[i].trim(); if (me.split(" ").length < 2) return true;
      for (var j = 0; j < nn.length; j++) if (j !== i && nn[j].length > nn[i].length && nn[j].slice(-nn[i].length) === nn[i]) { dropped++; return false; }
      return true;
    });
    return { items: out, dropped: dropped };
  }


  // Is the typed text an ingredient list, or a product name (which may also contain commas)?
  // Yes when it has E-numbers or an "Ingredients:" heading, or when at least 2 of its parts,
  // and at least 40 % of them, are known ingredient words (EU cosmetic or food lists, or common words).
  var COMMON_ING = /(^| )(WATER|AQUA|APA|WASSER|EAU|GLYCERINE?|GLICERINA|OIL|ULEI|OL|HUILE|ACID|SAURE|ACIDE|EXTRACT|EXTRAKT|EXTRAIT|SODIUM|SODIU|NATRIUM|POTASSIUM|POTASIU|KALIUM|SUGAR|ZAHAR|ZAHARURI|ZUCKER|SUCRE|SALT|SARE|SALZ|SEL|FLOUR|FAINA|MEHL|FARINE|MILK|LAPTE|MILCH|LAIT|STARCH|AMIDON|STARKE|ALCOHOL|ALKOHOL|ALCOOL|PARFUM|FRAGRANCE|BUTTER|UNT|BEURRE|PROTEIN|PROTEINE|VITAMIN|VITAMINA|VITAMINE|AROMA|AROME|AROMATE|CARNE|MEAT|FLEISCH|VIANDE|PORC|PORK|USTUROI|GARLIC|PIPER|PEPPER|PFEFFER|POIVRE|CONDIMENTE|SPICES|GEWURZE|EPICES|OUA|EGG|EGGS|EIER|OEUFS?|CACAO|COCOA|KAKAO|GRAU|WHEAT|WEIZEN|BLE|SOIA|SOY|SOJA|LECITHINE?|LECITINA|LECITINE|DIMETHICONE|GLYCOL|SULFATE|CETEARYL|TOCOPHEROL|TOCOPHERYL|CITRATE?|BENZOATE?|SORBATE?|EMULGATORI?|EMULSIFIER|EMULSIFIANT|CONSERVANTI?|PRESERVATIVE|ANTIOXIDANTI?|COLORANTI?|COLOUR|COLOR|SLANINA|SFECLA|CIMBRU|ARGILA|GLUCOZA|GLUCOSE|FRUCTOZA|FRUCTOSE|DEXTROZA|DEXTROSE|SIROP|SYRUP|SIRUP|DROJDIE|YEAST|HEFE|LEVURE|SMANTANA|CREAM|SAHNE|CREME|ZER|WHEY|MOLKE|LACTOSERUM|CI \d{5})( |$)/;
  // "Ingredients:" in the EU languages (and Bulgarian, Serbian, Ukrainian). A label often joins several:
  // "Ingredients/Ingrediente/Összetevők:", or gives a separate list per language ("HU: Összetevők: ...").
  var HW = "ingredients?|[1il]?n[gc]red[1il]?e?nts?|ingr[eé]dients?|ingredientes|ingredienti|ingrediente|ingredi[eë]nten|inhaltsstoffe|zutaten|bestandteile|composition|compozi[tț]i[ea]|compozi[tț]ie|inci|[öo]sszetev[őoö]k|sk[łl]adniki|slo[žz]en[íi]|zlo[žz]enie|sestavine|sastojci|sastav|sudedamosios dalys|sud[eė]tis|koostisosad|ainesosat|ingredienser|ingrediensen|ingrediënser|συστατικά|σύνθεση|съставки|състав|састојци|склад|состав|ingredjenti|sast[aā]vda[lļ]as";
  var CODE = "(?:RO|HU|BG|EN|GB|DE|AT|CH|FR|BE|LU|PL|CZ|SK|SI|HR|RS|BA|ME|MK|IT|ES|PT|GR|EL|CY|NL|LT|LV|EE|FI|SE|DK|NO|MD|UA|RU|MT|IE)";
  var HEAD_RE = new RegExp("(?:\\b" + CODE + "\\s*[:：\\-–/]?\\s*)?(?<!\\p{L})(?:" + HW + ")(?:\\s*[\\/|,]\\s*(?:" + CODE + "\\s*[:：]?\\s*)?(?:" + HW + "))*\\s*(?:\\([^)]{0,12}\\))?\\s*[:：]", "giu");
  var MY_HW = { en: /^ingredients?/i, ro: /^ingrediente|^compozi/i, de: /^zutaten|^inhaltsstoffe|^bestandteile/i, fr: /^ingr[eé]dients|^composition/i };
  // The part of a label that is the ingredient list: after the heading, up to the next heading (the same
  // list in another language). Without any heading: the run of lines with the most commas.
  function ingrSection(text) {
    var t = text.replace(/\r/g, ""), heads = [], m;
    HEAD_RE.lastIndex = 0;
    while ((m = HEAD_RE.exec(t))) heads.push({ at: m.index, end: m.index + m[0].length, h: m[0].replace(/^\s*[A-Z]{2}\s*[:：\-–/]?\s*/, "") });
    if (heads.length) {
      var pick = 0;
      if (heads.length > 1) for (var i = 0; i < heads.length; i++) if (MY_HW[lang] && MY_HW[lang].test(heads[i].h.trim())) { pick = i; break; }
      // several headings ("INGREDIENTE: pe ambalajul extern" on a sticker, "INGREDIENTS: AQUA, ..." on the
      // label): the one followed by the most short, name-like pieces is the list
      if (heads.length > 1) {
        var best = -1, bestAt = pick;
        for (var h2 = 0; h2 < heads.length; h2++) {
          var body = t.slice(heads[h2].end, heads[h2 + 1] ? heads[h2 + 1].at : t.length);
          var sc = body.split(/[,;\n]/).filter(function (p) { p = p.trim(); var w = p.split(/\s+/).length;
            return p.length >= 3 && w <= 5 && !/\d{3}/.test(p) && !notIng(p); }).length;
          if (sc > best) { best = sc; bestAt = h2; }
        }
        if (best >= 4) pick = bestAt;
      }
      var stop = heads[pick + 1] ? heads[pick + 1].at : t.length;
      var sec = t.slice(heads[pick].end, stop).trim();
      // the list is the lines that carry on with commas; the first line after it with no comma, after a
      // line that did not end with a comma, is other text ("FOLLOW US", warnings, directions)
      var ls = sec.split("\n"), keep = [];
      for (var q = 0; q < ls.length; q++) {
        // a line without a separator ends the list only when the next line has none either: a name
        // printed with wide gaps ("Bis-PEG/PPG-16/16   PEG/PPG-16/16   Dimethicone;") is read in pieces
        if (q > 0 && !/[,;:]/.test(ls[q]) && !/[,;:]\s*$/.test(ls[q - 1]) && !/[,;:]/.test(ls[q + 1] || "") && !/[,;:]/.test(ls[q + 2] || "")) break;
        keep.push(ls[q]);
      }
      sec = keep.join("\n").trim();
      // the list ends at its full stop when a new sentence follows ("... sucraloză). A se consuma, de
      // preferință, ...": storage text has commas too)
      // ... and at a footnote line ("* Absence de toxicité ...") or a code in brackets ("[EI 538]", "|B 538")
      var stop2 = sec.search(/\.\s+(?=[A-ZĂÂÎȘȚÄÖÜÉÈ][a-zăâîșțäöüéè])|\.[ \t]*(?:\n|\[|\*)|\n[ \t]*["'“‘]?\*|[\[|][ \t]*[A-Z]{0,2}[ \t]?\d{3}/);
      if (stop2 > 0) sec = sec.slice(0, stop2).trim();
      // a description after the heading has a long first piece before its first comma ("100% Ulei din
      // Nucă-de-Cocos ecologic presat ecologic este obținut din Sri Lanka, ..."); a list starts short
      var firstPiece = sec.split(/[,;]/)[0].replace(/\([^)]*\)/g, " ").trim().split(/\s+/).length;
      if (/[,;]/.test(sec) && firstPiece <= 8) return sec;
      // one ingredient written as a sentence ("Ingrediente: 100% Ulei din Nucă-de-Cocos ecologic presat la
      // rece. Uleiul de cocos ..."): the list is the first line after the heading, up to its full stop
      var one = (t.slice(heads[pick].end).trim().split("\n")[0] || "").split(/\.(?:\s|$)/)[0].replace(/^\s*\d+([.,]\d+)?\s*%\s*/, "").trim();
      if (one.length >= 3 && one.split(" ").length <= 10) return one;
    }
    var lines = t.split(/\n|\.\s+(?=[A-ZĂÂÎȘȚÄÖÜÉÈ][a-zăâîșțäöüéè])/), groups = [], cur = null;
    lines.forEach(function (l, i) {
      // a ":" inside the list is a misread ";" (the heading was handled above)
      var c = (l.match(/[,;:]/g) || []).length;
      // short pieces without a separator inside the list (a name printed with wide gaps, a cut line end)
      // do not split it, when the list carries on within the next two lines
      var inside = cur && l.length < 40 && (/[,;:]/.test(lines[i + 1] || "") || /[,;:]/.test(lines[i + 2] || ""));
      if (c || inside || (cur && /[,;:]\s*$/.test(cur.last))) {
        if (!cur) { cur = { text: [], commas: 0, last: "" }; groups.push(cur); }
        cur.text.push(l); cur.commas += c; cur.last = l;
      } else cur = null;
    });
    groups.sort(function (x, y) { return y.commas - x.commas; });
    return groups[0] && groups[0].commas >= 3 ? groups[0].text.join("\n").trim() : t.trim();
  }
  function looksLikeIngredients(q) {
    HEAD_RE.lastIndex = 0;
    if (/\bE\s?-?\d{3}/i.test(q) || HEAD_RE.test(q)) return Promise.resolve(true);
    var parts = splitIngredients(ingrSection(q));
    if (parts.length < 3) return Promise.resolve(false);
    return Promise.all([loadIngr(), loadFood()]).then(function (d) {
      var hit = 0;
      parts.forEach(function (p) {
        var f = foldText(p.replace(/\([^)]*\)|\[[^\]]*\]/g, " ").replace(/\d+([.,]\d+)?\s?%/g, " ")).replace(/[^A-Z0-9 \-']/g, " ").replace(/\s+/g, " ").trim();
        if (f && (d[0].index[f] || d[1].names[f] || COMMON_ING.test(f))) hit++;
      });
      return hit >= 2 && hit >= 0.4 * parts.length;
    });
  }

  function normName(s) {
    return s.toUpperCase().replace(/\u00a0/g, " ").replace(/[*†‡°º]+/g, "").replace(/\s+/g, " ").replace(/^[\s.;:•·\-]+|[\s.;:•·\-]+$/g, "");
  }
  // Split at commas/semicolons/bullets that are not inside brackets; keep bracket text as extra names.
  function splitIngredients(text) {
    // photo reading often turns "CI" into "Cl", "CJ" or "C1"
    // ... and a capital I at the start of a word into a small l ("lonone" for "Ionone", "lsopropyl")
    var s = text.replace(/\r/g, "").replace(/\b[CG][Il1|J]\s?(\d{5})\b/g, "CI $1")
      .replace(/\b[l1|](onone|sopropyl|sobutyl|sostearyl|sohexadecane|sododecane|sononyl|ron oxides?|midazolidinyl|sopentyldiol|soceteth)/gi, "I$1").replace(/[ \t]*\n+[ \t]*/g, "\n");
    HEAD_RE.lastIndex = 0;
    var m = HEAD_RE.exec(s);
    if (m) s = s.slice(m.index + m[0].length);
    // "AQUA/WATER/EAU" read glued ("AQUAWATERJEAU", "AQUAWATER/EAU") is Aqua
    s = s.replace(/\bA[QO]UA\s*[\/|]?\s*WATER(?:\s*[\/|J(]?\s*EAU\)?)?/gi, "Aqua (Water)");
    // a number prefix is one name: "1,2-HEXANEDIOL", "1,3-Propanediol"
    s = s.replace(/(\d)\s?,\s?(\d)(?=\s?-)/g, "$1\u201A$2");
    s = s.replace(/\b(may contain|peut contenir|kann enthalten|poate con[tț]ine)\s*[:：]?\s*/ig, ", ").replace(/\[\s*\+\/?-?\s*\]|\+\/-/g, ", ");
    var out = [], depth = 0, cur = "";
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (ch === "(" || ch === "[") {
        // a bracket counts only when it closes soon, with no ";" inside: a misread ")" must not swallow
        // the rest of the list into one name ("Parfum (Fragane propanolamine; Benzyl Alcohol; ...")
        var close = s.slice(i + 1, i + 42).search(ch === "(" ? /\)/ : /\]/);
        if (close >= 0 && !/;/.test(s.substr(i + 1, close))) depth++;
        else { cur += ch; continue; }
      }
      if (ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
      if (depth === 0 && /[,;•·]/.test(ch)) { if (cur.trim()) out.push(cur.trim()); cur = ""; continue; }
      cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    out = out.map(function (x) { return x.replace(/\u201A/g, ","); });
    // a line break inside an item: one name wrapped onto two lines, or a comma the photo lost
    var idx = (ingr && ingr.index) || {};
    out = [].concat.apply([], out.map(function (x) {
      if (x.indexOf("\n") < 0) return [x];
      var joined = x.replace(/\n/g, " "), parts = x.split("\n");
      if (idx[normName(joined)]) return [joined];
      return parts.some(function (p) { return idx[normName(p.replace(/[\(\[][^\)\]]*[\)\]]/g, " "))]; }) ? parts : [joined];
    }));
    // The list ends where the rest of the label starts: storage, producer, address, volume, warnings,
    // nutrition table. Everything from the first such text on is not an ingredient.
    var END = /\b(a se p[aă]stra|to be stored|store (at|in|below|away)|keep (at|in|away|out|cool)|a se conserva|conservare la|[aà] conserver|lagern|aufbewahren|best before|a se consuma|consumer de pr|mindestens haltbar|expir|valabil p|lot\s?(nr|no)?[:.]|iso ?\d{3,5}|produc[aă]tor|producer|produced by|producido|manufactur|hergestellt|fabricant|fabriqu[eé]|made in|fabricat [iî]n|distribu|www\.|https?:|tel[:. ]|e-?mail|aten[tț]ie|warning|avertisment|achtung|warnhinweis|attention|precau|mod de (utilizare|folosire)|how to use|directions|anwendung|utilisation|see package|vezi pe ambalaj|certified|valoare nutri|valori nutri|nutrition|n[aä]hrwert|valeurs? nutri|declara[tț]ie nutri)|@|\b\d+[.,]?\d*\s?(ml|fl\.? ?oz)\b/i;
    var kept = [];
    for (var e = 0; e < out.length; e++) {
      var mm = out[e].match(END);
      if (!mm) { kept.push(out[e]); continue; }
      var pre = out[e].slice(0, mm.index).replace(/[\s.;:,\-]+$/, "");
      if (/[a-z]{3}/i.test(pre)) kept.push(pre);
      break;
    }
    // A misread letter in a substance name ("Benzyl Salicyiate"): use the EU name it is one or two
    // letters away from (long names only, so short words never turn into something else)
    var keys = null;
    kept = kept.map(function (x) {
      var n = normName(x.replace(/[\(\[][^\)\]]*[\)\]]/g, " "));
      if (n.length < 9 || idx[n] || /CI\s?\d{5}/i.test(x)) return x;
      keys = keys || Object.keys(idx);
      var lim = n.length >= 16 ? 2 : 1, best = null, bd = lim + 1;
      for (var q = 0; q < keys.length; q++) {
        var k = keys[q];
        if (Math.abs(k.length - n.length) > lim || k.charAt(0) !== n.charAt(0)) continue;
        var dd = editDist(n, k, lim);
        if (dd < bd) { bd = dd; best = k; if (dd === 1) break; }
      }
      return best ? best.toLowerCase().replace(/(^|[\s\-\/(])([a-z])/g, function (_, p, c) { return p + c.toUpperCase(); }) : x;
    });
    return kept.map(function (x) { return x.replace(/\s*\n\s*/g, " "); }).filter(function (x) { return /[a-z]{2}/i.test(x) || /CI\s?\d{5}/i.test(x); }).slice(0, 120);
  }
  // edit distance, giving up once it is over the limit
  function editDist(a, b, lim) {
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i]; var lo = i;
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
        if (cur[j] < lo) lo = cur[j];
      }
      if (lo > lim) return lim + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  function namesFor(item) {
    var names = [], main = item.replace(/[\(\[][^\)\]]*[\)\]]/g, " ");
    names.push(normName(main));
    (item.match(/[\(\[]([^\)\]]*)[\)\]]/g) || []).forEach(function (p) {
      p.slice(1, -1).split(/[,/]/).forEach(function (x) { names.push(normName(x)); });
    });
    // "Aqua/Water" is two names for one thing; "Styrene/Acrylates Copolymer" is one substance made of both,
    // and its parts ("STYRENE", banned on its own) are not on the label
    if (!/POLYMER|COPOLYMER/i.test(main)) main.split(/\s\/\s|\//).forEach(function (x) { names.push(normName(x)); });
    return names.filter(function (n, i, a) { return n.length > 1 && a.indexOf(n) === i; });
  }

  function checkIngredients(text, photo) {
    return Promise.all([loadIngr(), photo ? loadInci() : null]).then(function (dd) {
      var d = dd[0], items = splitIngredients(text), ciOk = {}, dropped = 0;
      if (photo) { var cl = cleanItems(items, d.index); items = cl.items; dropped = cl.dropped; }
      d.ci.forEach(function (c) { ciOk[c] = 1; });
      var res = items.map(function (item) {
        var hits = [], seen = {}, cis = [];
        namesFor(item).forEach(function (n) {
          (d.index[n] || []).forEach(function (i) { if (!seen[i]) { seen[i] = 1; hits.push(d.entries[i]); } });
        });
        (item.match(/CI\s?(\d{5})/ig) || []).forEach(function (c) {
          var num = c.replace(/\D/g, "");
          if (cis.indexOf(num) < 0) cis.push(num);
          (d.index["CI " + num] || []).forEach(function (i) { if (!seen[i]) { seen[i] = 1; hits.push(d.entries[i]); } });
        });
        // a ban only of the nano form ("Styrene/Acrylates copolymer (nano)", Annex II): EU law makes the label
        // write "(nano)" after such a name, so without "nano" on the label it is the ordinary, allowed form
        if (!/nano/i.test(item)) hits = hits.filter(function (e) {
          if (e.k !== "ban") return true;
          var lines = String(e.n || "").split(/\n/).filter(function (x) { return x.trim(); });
          return !(lines.length && lines.every(function (x) { return /\(nano\)/i.test(x); }));
        });
        var isColour = hits.some(function (e) { return e.k === "col"; });
        // a colour on the allowed list: its hair-dye limit (Annex III) is about hair dyes, not this product
        if (isColour) hits = hits.filter(function (e) { return !(e.k === "lim" && /hair dye/i.test(e.t || "")); });
        var badCi = cis.filter(function (n) { return !ciOk[n]; });
        var level = 0;   // 0 plain, 1 allowed with rules, 2 check, 3 banned
        // on an EU allowed list (colour, preservative, UV filter): its other limits are shown, not alarmed
        var listed = hits.some(function (e) { return e.k === "col" || e.k === "pre" || e.k === "uv"; });
        hits.forEach(function (e) {
          var l = e.k === "ban" ? (e.c ? 2 : 3) : e.k === "lim" ? (listed ? 1 : 2) : 1;
          if (l > level) level = l;
        });
        if (badCi.length) level = 3;
        return { item: item, hits: hits, badCi: badCi, level: level };
      });
      return { items: items, res: res, dropped: dropped };
    });
  }

  function entryHtml(e) {
    var kind = e.k === "ban" ? (e.c ? "kCond" : "kBan") : e.k === "lim" ? "kLim" : e.k === "alg" ? "kAlg" : e.k === "pre" ? "kPre" : e.k === "uv" ? "kUv" : "kCol";
    var h = '<div class="rule ' + (e.k === "ban" && !e.c ? "r-ban" : (e.k === "ban" || e.k === "lim") ? "r-lim" : "r-ok") + '"><b>' + esc(t(kind)) + "</b>";
    if (e.k === "alg") return h + "<p>" + esc(t("kAlgP")) + '</p><p class="legal">' + esc(t("legal", { a: e.a, r: e.ref })) + "</p></div>";
    h += '<p class="legal">' + esc(t(e.law === "reach" ? "legalR" : "legal", { a: e.a, r: e.ref })) + ": " + esc(e.n) + "</p>";
    var dl = "";
    function row(k, v) { if (v) dl += "<dt>" + esc(t(k)) + "</dt><dd>" + esc(v) + "</dd>"; }
    row("fType", e.t); row("fMax", e.m); row("fOther", e.o); row("fWarn", e.w);
    if (dl) h += "<dl>" + dl + "</dl>";
    if (e.x) h += '<p class="note">' + esc(e.x) + "</p>";
    if (e.cmr) h += '<p class="note">' + esc(t("fCmr")) + " (" + esc(e.cmr) + ")</p>";
    return h + "</div>";
  }
  function ingCard(r) {
    var h = '<div class="alert ing"><h3>' + esc(r.item) + "</h3>";
    r.badCi.forEach(function (c) {
      h += '<div class="rule r-ban"><b>' + esc(t("kColBad")) + "</b><p>" + esc(t("kColBadP", { c: "CI " + c })) + "</p></div>";
    });
    var order = { ban: 0, lim: 1, alg: 2, pre: 3, uv: 3, col: 4 };
    r.hits.slice().sort(function (a, b) { return (order[a.k] - order[b.k]) || ((a.c ? 1 : 0) - (b.c ? 1 : 0)); }).forEach(function (e) { h += entryHtml(e); });
    return h + "</div>";
  }
  // one row per ingredient: name, the kind of rule and annex in small grey, the maximum big on the
  // right; tapping the row opens the EU legal text
  function shortMax(e) {
    var m = (e.m || "").trim();
    if (m && m.indexOf("\n") < 0 && m.length <= 24) { var p = m.match(/^[<≤]?\s*[\d.,]+\s*%/); if (p) return { big: p[0].replace(/\s+/g, ""), rest: m.slice(p[0].length).replace(/[()]/g, "").trim() }; }
    return null;
  }
  function kindShort(e) { return t(e.k === "ban" ? (e.c ? "sCond" : "sBan") : e.k === "lim" ? "sLim" : e.k === "alg" ? "sAlg" : e.k === "pre" ? "sPre" : e.k === "uv" ? "sUv" : "sCol"); }
  function ingRow(r) {
    var order = { ban: 0, lim: 1, alg: 2, pre: 3, uv: 3, col: 4 };
    var hits = r.hits.slice().sort(function (a, b) { return (order[a.k] - order[b.k]) || ((a.c ? 1 : 0) - (b.c ? 1 : 0)); });
    var e = hits[0], sub, big, cls;
    if (r.badCi.length && !e) { sub = "CI " + r.badCi.join(", "); big = t("sBan"); cls = "v-ban"; }
    else {
      sub = (e.law === "reach" ? "REACH" : t("anx") + " " + e.a) + " · " + kindShort(e);
      var sm = null; hits.some(function (h) { return (sm = shortMax(h)); });
      cls = e.k === "ban" && !e.c || r.badCi.length ? "v-ban" : r.level === 2 ? "v-lim" : "v-ok";
      if (e.k === "ban" && !e.c || r.badCi.length) big = t("sBan");
      else if (sm) { big = sm.big; if (sm.rest) sub += " · " + sm.rest; }
      else big = e.k === "alg" ? t("sAlg") : t("sVar");
    }
    var isPct = /%/.test(big);
    return '<details class="irow"><summary><span class="iname">' + esc(r.item) + '<small>' + esc(sub) + '</small></span><span class="imax ' + cls + '">' + esc(big) +
      (isPct ? "<small>" + esc(t("mx")) + "</small>" : "") + "</span></summary>" + ingCard(r).replace('<div class="alert ing"><h3>' + esc(r.item) + "</h3>", '<div class="ilegal">') + "</details>";
  }
  function about(html) { return '<details class="fine"><summary>' + esc(t("aboutH")) + "</summary><p>" + html + "</p></details>"; }
  function grp(cls, title, n, open, body) {
    if (!n) return '<div class="grp empty"><div class="gh"><span class="gdot ' + cls + '"></span>' + esc(title) + '<span class="gn">0</span></div></div>';
    return '<details class="grp"' + (open ? " open" : "") + '><summary class="gh"><span class="gdot ' + cls + '"></span>' + esc(title) + '<span class="gn">' + n + '</span><svg class="gcv" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></summary><div class="gb">' + body + "</div></details>";
  }
  function ingrHtml(text, out) {
    var res = out.res;
    var bad = res.filter(function (r) { return r.level === 3; });
    var lim = res.filter(function (r) { return r.level === 2; }).concat(res.filter(function (r) { return r.level === 1; }));
    var chk = res.filter(function (r) { return r.level === 2; });
    var plain = res.filter(function (r) { return r.level === 0; });
    var h = "";
    if (res.length < 5) h += '<div class="verdict amber"><h2>' + esc(t("ingShortH")) + "</h2><p>" + esc(t("ingShortP")) + "</p></div>";
    if (bad.length) h += '<div class="verdict red"><h2>' + esc(t("ingBanH")) + "</h2><p>" + esc(t("ingBanP", { n: bad.length })) + "</p></div>";
    else if (chk.length) h += '<div class="verdict amber"><h2>' + esc(t("ingCheckH")) + "</h2><p>" + esc(t("ingCheckP", { n: chk.length })) + "</p></div>";
    else if (res.length >= 5) h += '<div class="verdict grey"><h2>' + esc(t("ingOkH")) + "</h2><p>" + esc(t("ingOkP", { n: res.length })) + "</p></div>";
    h += grp("d-ban", t("gBan"), bad.length, true, '<div class="itab">' + bad.map(ingRow).join("") + "</div>");
    h += grp("d-lim", t("gLim"), lim.length, !bad.length, '<p class="gnote">' + esc(t("tapRule")) + '</p><div class="itab">' + lim.map(ingRow).join("") + "</div>");
    h += grp("d-ok", t("gFree"), plain.length, false, '<p class="gnote">' + esc(t("plainP")) + '</p><p class="gfree">' + plain.map(function (r) { return esc(r.item); }).join(", ") + "</p>");
    h += about(esc(t("ingOkWarn")) + (out.dropped ? "</p><p>" + esc(t("dropNote", { n: out.dropped })) : ""));
    return h;
  }

  // --- food labels: EU food additives ---------------------------------------
  var FT = {
    en: {
      asCosm: "Checked as a cosmetic ingredient list.", asFood: "Checked as a food or drink label.",
      toFood: "Check as food instead", toCosm: "Check as cosmetic instead",
      fBanH: "Additive not allowed in EU food", fBanP: "{n} additive(s) on this label are no longer allowed in food in the EU.",
      fChkH: "Check these additives", fChkP: "Nothing banned. {n} additive(s) need a closer look.",
      fOkH: "No banned additive found", fOkP: "All {n} additive(s) found are authorised in EU food.",
      fNoneH: "No additives recognised", fNoneP: "We found no E-number and no additive name we know on this label. Ordinary ingredients (sugar, flour, milk…) need no EU approval. If the photo was blurry or an additive is spelled differently, check the label for E-numbers.",
      foodWarn: "This checks food additives (E-numbers) only - not recalls, contamination, allergens or nutrition. Each additive is allowed only in certain foods and amounts; the official page shows which.",
      fWithdrawn: "Not allowed in EU food since {d}", fWithdrawnP: "Removed from the EU list of food additives by {a}.",
      fChild: "Authorised, but needs a warning", fChildP: "Food with this colour must carry the warning \"may have an adverse effect on activity and attention in children\" (Regulation (EC) 1333/2008, Annex V).",
      fOk: "Authorised food additive in the EU", fOkCats: "Allowed in {n} food categories, each with its own limits.",
      fUnknown: "Not in the EU list of additives allowed in foods", fUnknownP: "It may be allowed only in flavourings, enzymes or as a carrier, it may be misread, or it may not be allowed at all. Check the number on the label and the official EU list.",
      fOfficial: "Official EU page",
      fgBan: "Not allowed in EU food",
      fgChk: "Check these",
      fgOk: "Authorised in EU food",
      fsBan: "Banned",
      fsWarn: "Warning",
      fsUnk: "Not listed",
      fsOk: "Authorised",
      fsCats: "{n} food categories",
      tapAdd: "Tap a row for the details and the official EU page.",
      tapAlert: "Tap an alert for the danger, the measures and the official EU page.",
      foodSrc: "Food additive rules: EU food additives database, Regulation (EC) 1333/2008 (European Commission, CC BY 4.0), reshaped by Horaxis. Additive names in Romanian, German and French: Regulation (EU) No 1129/2011, EUR-Lex (© European Union)."
    },
    ro: {
      asCosm: "Verificată ca listă de ingrediente cosmetice.", asFood: "Verificată ca etichetă de aliment sau băutură.",
      toFood: "Verifică drept aliment", toCosm: "Verifică drept produs cosmetic",
      fBanH: "Aditiv interzis în alimentele din UE", fBanP: "{n} aditiv(i) de pe această etichetă nu mai sunt permiși în alimente în UE.",
      fChkH: "Verifică acești aditivi", fChkP: "Nimic interzis. {n} aditiv(i) de verificat.",
      fOkH: "Niciun aditiv interzis", fOkP: "Toți cei {n} aditivi găsiți sunt autorizați în alimentele din UE.",
      fNoneH: "Niciun aditiv recunoscut", fNoneP: "Nu am găsit pe etichetă niciun cod E și niciun nume de aditiv cunoscut. Ingredientele obișnuite (zahăr, făină, lapte…) nu au nevoie de aprobare UE. Dacă poza e neclară sau un aditiv e scris altfel, caută pe etichetă codurile E.",
      foodWarn: "Verificăm doar aditivii alimentari (codurile E) - nu retrageri, contaminări, alergeni sau valori nutritive. Fiecare aditiv e permis doar în anumite alimente și cantități; pagina oficială arată care.",
      fWithdrawn: "Interzis în alimentele din UE din {d}", fWithdrawnP: "Scos de pe lista UE a aditivilor alimentari prin {a}.",
      fChild: "Autorizat, dar cere un avertisment", fChildP: "Alimentele cu acest colorant trebuie să poarte avertismentul „poate avea efecte negative asupra activității și atenției copiilor” (Regulamentul (CE) 1333/2008, Anexa V).",
      fOk: "Aditiv alimentar autorizat în UE", fOkCats: "Permis în {n} categorii de alimente, fiecare cu limitele ei.",
      fUnknown: "Nu e pe lista UE a aditivilor permiși în alimente", fUnknownP: "Poate fi permis doar în arome, enzime sau ca suport, poate fi citit greșit sau poate să nu fie permis deloc. Verifică numărul de pe etichetă și lista oficială a UE.",
      fOfficial: "Pagina oficială UE",
      fgBan: "Interzise în alimentele din UE",
      fgChk: "De verificat",
      fgOk: "Autorizați în alimentele din UE",
      fsBan: "Interzis",
      fsWarn: "Avertisment",
      fsUnk: "Nelistat",
      fsOk: "Autorizat",
      fsCats: "{n} categorii de alimente",
      tapAdd: "Atinge un rând pentru detalii și pagina oficială UE.",
      tapAlert: "Atinge o alertă pentru pericol, măsuri și pagina oficială UE.",
      foodSrc: "Regulile pentru aditivi alimentari: baza de date UE a aditivilor alimentari, Regulamentul (CE) 1333/2008 (Comisia Europeană, CC BY 4.0), prelucrate de Horaxis. Numele aditivilor în română, germană și franceză: Regulamentul (UE) nr. 1129/2011, EUR-Lex (© Uniunea Europeană)."
    },
    de: {
      asCosm: "Als kosmetische Inhaltsstoffliste geprüft.", asFood: "Als Etikett eines Lebensmittels oder Getränks geprüft.",
      toFood: "Stattdessen als Lebensmittel prüfen", toCosm: "Stattdessen als Kosmetik prüfen",
      fBanH: "Zusatzstoff in EU-Lebensmitteln nicht erlaubt", fBanP: "{n} Zusatzstoff(e) auf diesem Etikett sind in Lebensmitteln in der EU nicht mehr erlaubt.",
      fChkH: "Diese Zusatzstoffe prüfen", fChkP: "Nichts verboten. {n} Zusatzstoff(e) genauer prüfen.",
      fOkH: "Kein verbotener Zusatzstoff gefunden", fOkP: "Alle {n} gefundenen Zusatzstoffe sind in EU-Lebensmitteln zugelassen.",
      fNoneH: "Keine Zusatzstoffe erkannt", fNoneP: "Auf diesem Etikett haben wir keine E-Nummer und keinen bekannten Zusatzstoffnamen gefunden. Gewöhnliche Zutaten (Zucker, Mehl, Milch…) brauchen keine EU-Zulassung. Wenn das Foto unscharf ist oder ein Zusatzstoff anders geschrieben ist, suche auf dem Etikett nach E-Nummern.",
      foodWarn: "Geprüft werden nur Lebensmittelzusatzstoffe (E-Nummern) - keine Rückrufe, Verunreinigungen, Allergene oder Nährwerte. Jeder Zusatzstoff ist nur in bestimmten Lebensmitteln und Mengen erlaubt; die offizielle Seite zeigt, in welchen.",
      fWithdrawn: "In EU-Lebensmitteln nicht erlaubt seit {d}", fWithdrawnP: "Von der EU-Liste der Lebensmittelzusatzstoffe gestrichen durch {a}.",
      fChild: "Zugelassen, aber mit Warnhinweis", fChildP: "Lebensmittel mit diesem Farbstoff müssen den Hinweis \"kann Aktivität und Aufmerksamkeit bei Kindern beeinträchtigen\" tragen (Verordnung (EG) 1333/2008, Anhang V).",
      fOk: "In der EU zugelassener Lebensmittelzusatzstoff", fOkCats: "Erlaubt in {n} Lebensmittelkategorien, jeweils mit eigenen Grenzen.",
      fUnknown: "Nicht auf der EU-Liste der in Lebensmitteln erlaubten Zusatzstoffe", fUnknownP: "Er ist vielleicht nur in Aromen, Enzymen oder als Trägerstoff erlaubt, wurde falsch gelesen oder ist gar nicht erlaubt. Prüfe die Nummer auf dem Etikett und die offizielle EU-Liste.",
      fOfficial: "Offizielle EU-Seite",
      fgBan: "In EU-Lebensmitteln nicht erlaubt",
      fgChk: "Prüfen",
      fgOk: "In EU-Lebensmitteln zugelassen",
      fsBan: "Verboten",
      fsWarn: "Warnhinweis",
      fsUnk: "Nicht gelistet",
      fsOk: "Zugelassen",
      fsCats: "{n} Lebensmittelkategorien",
      tapAdd: "Tippe auf eine Zeile für Details und die offizielle EU-Seite.",
      tapAlert: "Tippe auf eine Warnung für Gefahr, Maßnahmen und die offizielle EU-Seite.",
      foodSrc: "Regeln für Lebensmittelzusatzstoffe: EU-Datenbank für Lebensmittelzusatzstoffe, Verordnung (EG) 1333/2008 (Europäische Kommission, CC BY 4.0), von Horaxis aufbereitet. Namen der Zusatzstoffe auf Rumänisch, Deutsch und Französisch: Verordnung (EU) Nr. 1129/2011, EUR-Lex (© Europäische Union)."
    },
    fr: {
      asCosm: "Vérifiée comme liste d'ingrédients cosmétiques.", asFood: "Vérifiée comme étiquette d'aliment ou de boisson.",
      toFood: "Vérifier comme aliment", toCosm: "Vérifier comme cosmétique",
      fBanH: "Additif non autorisé dans les aliments de l'UE", fBanP: "{n} additif(s) de cette étiquette ne sont plus autorisés dans les aliments dans l'UE.",
      fChkH: "Vérifiez ces additifs", fChkP: "Rien d'interdit. {n} additif(s) à vérifier.",
      fOkH: "Aucun additif interdit trouvé", fOkP: "Les {n} additif(s) trouvés sont autorisés dans les aliments de l'UE.",
      fNoneH: "Aucun additif reconnu", fNoneP: "Nous n'avons trouvé sur cette étiquette aucun numéro E ni aucun nom d'additif connu. Les ingrédients ordinaires (sucre, farine, lait…) n'ont pas besoin d'autorisation de l'UE. Si la photo est floue ou si un additif est écrit autrement, cherchez les numéros E sur l'étiquette.",
      foodWarn: "Nous vérifions seulement les additifs alimentaires (numéros E) - pas les rappels, contaminations, allergènes ni la nutrition. Chaque additif n'est autorisé que dans certains aliments et quantités ; la page officielle indique lesquels.",
      fWithdrawn: "Interdit dans les aliments de l'UE depuis {d}", fWithdrawnP: "Retiré de la liste des additifs alimentaires de l'UE par {a}.",
      fChild: "Autorisé, mais avec un avertissement", fChildP: "Les aliments contenant ce colorant doivent porter la mention « peut avoir des effets indésirables sur l'activité et l'attention chez les enfants » (règlement (CE) 1333/2008, annexe V).",
      fOk: "Additif alimentaire autorisé dans l'UE", fOkCats: "Autorisé dans {n} catégories d'aliments, chacune avec ses limites.",
      fUnknown: "Absent de la liste des additifs autorisés dans les aliments de l'UE", fUnknownP: "Il peut n'être autorisé que dans les arômes, les enzymes ou comme support, avoir été mal lu, ou ne pas être autorisé du tout. Vérifiez le numéro sur l'étiquette et la liste officielle de l'UE.",
      fOfficial: "Page officielle de l'UE",
      fgBan: "Interdits dans les aliments de l'UE",
      fgChk: "À vérifier",
      fgOk: "Autorisés dans les aliments de l'UE",
      fsBan: "Interdit",
      fsWarn: "Avertissement",
      fsUnk: "Non listé",
      fsOk: "Autorisé",
      fsCats: "{n} catégories d'aliments",
      tapAdd: "Touchez une ligne pour les détails et la page officielle de l'UE.",
      tapAlert: "Touchez une alerte pour le danger, les mesures et la page officielle de l'UE.",
      foodSrc: "Règles sur les additifs alimentaires : base de données de l'UE des additifs alimentaires, règlement (CE) 1333/2008 (Commission européenne, CC BY 4.0), remaniées par Horaxis. Noms des additifs en roumain, allemand et français : règlement (UE) n° 1129/2011, EUR-Lex (© Union européenne)."
    }
  };
  LANGS.forEach(function (l) { for (var k in FT[l]) T[l][k] = FT[l][k]; });

  var food = null;
  function loadFood() { return food ? Promise.resolve(food) : getJSON(DATA + "food.json").then(function (d) { food = d; return d; }); }

  // Food or cosmetics? E-numbers and food words against INCI words.
  function detectKind(text) {
    var s = " " + text.toLowerCase() + " ", f = 0, c = 0;
    f += 2 * (s.match(/\be\s?-?\d{3,4}[a-z]?\b/g) || []).length;
    f += 2 * (s.match(/\b(sugar|zah[aă]r|zucker|sucre|salt|sare|salz|sel|flour|f[aă]in[aă]|mehl|farine|milk|lapte|milch|lait|cocoa|cacao|kakao|wheat|gr[aâ]u|weizen|bl[eé]|egg|ou[aă]?|eier|oeuf|starch|amidon|st[aä]rke|emulsifier|emulgator|emulsifiant|preservative|conservant|konservierungsstoff|conservateur|sweetener|[iî]ndulcitor|s[uü][sß]ungsmittel|[eé]dulcorant|acidity regulator|regulator de aciditate|s[aä]ureregulator|correcteur d.acidit[eé]|traces|urme|spuren|ap[aă]|dioxid de carbon|carbon dioxide|kohlens[aä]ure|cafein[aăe]?|caffeine|koffein)(?![a-z])/g) || []).length;
    // Romanian plural and article endings ("îndulcitori", "conservanți", "zahărul") count too
    f += 2 * (s.match(/(?:^|[^a-zăâîșț])(?:[iî]ndulcitor|conservan[tț]|emulgator|acidifiant)[a-zăâîșț]*\s*\(/g) || []).length;
    c += 3 * (s.match(/\b(aqua|parfum|fragrance|dimethicone|cetearyl|laureth|lauryl sulfate|phenoxyethanol|butylene glycol|propylene glycol|tocopheryl acetate|peg-\d+|ci \d{5}|carbomer|polysorbate-?\d*|caprylic)/g) || []).length;
    if (FOOD_LABEL.test(text)) return "food";
    return f > c ? "food" : "cosm";
  }

  // Same folding as tools/flagged/build_food.py fold(): upper case, no accents.
  function foldText(x) {
    return x.replace(/[șş]/g, "s").replace(/[ȘŞ]/g, "S").replace(/[țţ]/g, "t").replace(/[ȚŢ]/g, "T")
      .toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/′/g, "'").replace(/–/g, "-").replace(/\s+/g, " ");
  }
  function checkFood(text) {
    return loadFood().then(function (d) {
      var up = " " + text.toUpperCase().replace(/[\r\n]+/g, " ") + " ", found = {}, order = [];
      function add(k, how) { if (!found[k]) { found[k] = how; order.push(k); } }
      var re = /\bE\s?-?(\d{3,4})\s?([A-Z])?(\s?\(\s?[IVX]+\s?\))?(?![\dA-Z])/g, m;
      while ((m = re.exec(up))) {
        var k = "E" + m[1] + (m[2] || "");
        if (!d.codes[k] && !d.withdrawn[k] && m[2] && (d.codes["E" + m[1]] || d.withdrawn["E" + m[1]])) k = "E" + m[1];
        add(k, m[0].trim());
      }
      // additive names in English, Romanian, German or French, with or without accents;
      // longest names first, and a shorter name inside a longer one already found does not count
      var fx = foldText(up), used = [];
      if (!d._keys) d._keys = Object.keys(d.names).sort(function (a, b) { return b.length - a.length; });
      d._keys.forEach(function (n) {
        var i = fx.indexOf(n);
        while (i >= 0) {
          var end = i + n.length, before = fx.charAt(i - 1), after = fx.charAt(end);
          var free = used.every(function (u) { return end <= u[0] || i >= u[1]; });
          if (free && !/[A-Z0-9]/.test(before) && !/[A-Z0-9]/.test(after)) {
            used.push([i, end]);
            add(d.names[n], n.charAt(0) + n.slice(1).toLowerCase());
          }
          i = fx.indexOf(n, end);
        }
      });
      return order.map(function (k) {
        var w = d.withdrawn[k], c = d.codes[k], child = d.child.indexOf(k) >= 0;
        return { k: k, seen: found[k], w: w, c: c, child: child, level: w ? 3 : (!c || child) ? 2 : 1 };
      });
    });
  }
  function foodRow(x) {
    var name = x.c ? ((x.c.l && x.c.l[lang]) || x.c.n) : x.w ? ((x.w.l && x.w.l[lang]) || x.w.n) : "";
    var body = "", sub, big, cls;
    if (x.w) { body += '<div class="rule r-ban"><b>' + esc(t("fWithdrawn", { d: x.w.since })) + "</b><p>" + esc(t("fWithdrawnP", { a: x.w.act })) + "</p></div>"; sub = t("fWithdrawn", { d: x.w.since }); big = t("fsBan"); cls = "v-ban"; }
    else if (!x.c) { body += '<div class="rule r-lim"><b>' + esc(t("fUnknown")) + "</b><p>" + esc(t("fUnknownP")) + "</p></div>"; sub = t("fUnknown"); big = t("fsUnk"); cls = "v-lim"; }
    else {
      if (x.child) body += '<div class="rule r-lim"><b>' + esc(t("fChild")) + "</b><p>" + esc(t("fChildP")) + "</p></div>";
      body += '<div class="rule r-ok"><b>' + esc(t("fOk")) + "</b>" + (x.c.c ? "<p>" + esc(t("fOkCats", { n: x.c.c })) + "</p>" : "") + "</div>";
      sub = x.child ? t("fChild") : x.c.c ? t("fsCats", { n: x.c.c }) : t("fOk");
      big = x.child ? t("fsWarn") : t("fsOk"); cls = x.child ? "v-lim" : "v-ok";
    }
    if (x.c && x.c.u) body += '<a class="eu" href="' + esc(x.c.u) + '" target="_blank" rel="noopener">' + esc(t("fOfficial")) + "</a>";
    return '<details class="irow"><summary><span class="iname">' + esc(x.k) + (name ? " · " + esc(name) : "") + "<small>" + esc(sub) + '</small></span><span class="imax ' + cls + '">' + esc(big) + '</span></summary><div class="ilegal">' + body + "</div></details>";
  }
  function foodHtml(list) {
    var bad = list.filter(function (x) { return x.level === 3; }), chk = list.filter(function (x) { return x.level === 2; }), ok = list.filter(function (x) { return x.level === 1; });
    var h = "";
    if (!list.length) h += '<div class="verdict grey"><h2>' + esc(t("fNoneH")) + "</h2><p>" + esc(t("fNoneP")) + "</p></div>";
    else if (bad.length) h += '<div class="verdict red"><h2>' + esc(t("fBanH")) + "</h2><p>" + esc(t("fBanP", { n: bad.length })) + "</p></div>";
    else if (chk.length) h += '<div class="verdict amber"><h2>' + esc(t("fChkH")) + "</h2><p>" + esc(t("fChkP", { n: chk.length })) + "</p></div>";
    else h += '<div class="verdict grey"><h2>' + esc(t("fOkH")) + "</h2><p>" + esc(t("fOkP", { n: list.length })) + "</p></div>";
    if (list.length) {
      var tab = function (l) { return '<p class="gnote">' + esc(t("tapAdd")) + '</p><div class="itab">' + l.map(foodRow).join("") + "</div>"; };
      h += grp("d-ban", t("fgBan"), bad.length, true, tab(bad));
      h += grp("d-lim", t("fgChk"), chk.length, !bad.length, tab(chk));
      h += grp("d-ok", t("fgOk"), ok.length, !bad.length && !chk.length, tab(ok));
    }
    h += about(esc(t("foodWarn")));
    return h;
  }

  // What the photo reader saw, in a box the user can correct, with a button to check it again.
  function readForm(text) {
    return '<form class="again" id="readAgain"><label for="readText">' + esc(t("readH")) + " - " + esc(t("editRead")) +
      '</label><textarea id="readText" rows="4">' + esc(text) + '</textarea><button class="btn go small" type="submit">' + esc(t("checkAgain")) + "</button></form>";
  }
  function bindReadForm(run) {
    $("readAgain").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = $("readText").value.trim();
      if (!v) return;
      $("inText").value = v.replace(/\s+/g, " ").slice(0, 120);
      var p = /^[\d\s\-]{8,}$/.test(v) ? checkCode(v) : run(v);
      Promise.resolve(p).then(function () {
        if ($("readAgain")) return;
        $("resultBody").insertAdjacentHTML("afterbegin", readForm(v));
        bindReadForm(run);
      }).catch(fail);
    });
  }
  function againForm(text) {
    return '<details class="grp edit"><summary class="gh"><svg class="gico" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>' + esc(t("editH")) + '<svg class="gcv" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></summary><form class="again gb" id="ingrAgain"><textarea id="ingrText" rows="6" aria-label="' + esc(t("editIngr")) + '">' + esc(text) + "</textarea>" +
      '<button class="btn go" type="submit">' + esc(t("checkAgain")) + "</button></form></details>";
  }
  function runIngredients(text, mode, photo) {
    var formText = null, whole = text;
    text = ingrSection(text);
    // food or cosmetic is decided on the whole label: the nutrition table ("Declarație nutrițională",
    // "kcal") usually stands before "Ingredients:" and is cut away with the rest
    mode = mode || (detectKind(whole) === "food" || detectKind(text) === "food" ? "food" : "cosm");
    busy("busyData");
    var job = mode === "food" ? checkFood(text).then(foodHtml) : checkIngredients(text, photo).then(function (out) { if (photo) formText = out.items.join(", "); return ingrHtml(text, out); });
    return job.then(function (html) {
      var other = mode === "food" ? "cosm" : "food";
      var bar = '<p class="mode">' + esc(t(mode === "food" ? "asFood" : "asCosm")) + ' <button class="linkbtn" id="modeSwitch">' + esc(t(mode === "food" ? "toCosm" : "toFood")) + "</button></p>";
      showResult(bar + html + againForm(formText || text));
      $("modeSwitch").addEventListener("click", function () { runIngredients($("ingrText").value.trim() || text, other).catch(fail); });
      $("ingrAgain").addEventListener("submit", function (e) { e.preventDefault(); var v = $("ingrText").value.trim(); if (v) runIngredients(v, mode).catch(fail); });
    });
  }
  // Coloured print (red or orange on yellow) is faint in plain grey. Use the colour channel where the
  // text stands out most (for red on yellow: green), with the contrast stretched.
  function bestChannel(c) {
    var x = c.getContext("2d"), im = x.getImageData(0, 0, c.width, c.height), d = im.data, n = d.length / 4;
    var hs = [new Uint32Array(256), new Uint32Array(256), new Uint32Array(256)], i, ch;
    for (i = 0; i < d.length; i += 16) { hs[0][d[i]]++; hs[1][d[i + 1]]++; hs[2][d[i + 2]]++; }
    function pc(h, p) { var tot = 0, k; for (k = 0; k < 256; k++) tot += h[k]; var acc = 0; for (k = 0; k < 256; k++) { acc += h[k]; if (acc >= tot * p) return k; } return 255; }
    var best = -1, bi = 1, lo = 0, hi = 255;
    for (ch = 0; ch < 3; ch++) { var l = pc(hs[ch], 0.03), h = pc(hs[ch], 0.97); if (h - l > best) { best = h - l; bi = ch; lo = l; hi = h; } }
    var lum = 0;
    // only when one channel clearly beats plain grey (coloured print); black on white stays as it is
    var g = new Uint32Array(256); for (i = 0; i < d.length; i += 16) g[(d[i] * 299 + d[i + 1] * 587 + d[i + 2] * 114) / 1000 | 0]++;
    lum = pc(g, 0.97) - pc(g, 0.03);
    if (best < lum * 1.25) return c;
    var span = Math.max(1, hi - lo), o = document.createElement("canvas"); o.width = c.width; o.height = c.height;
    for (i = 0; i < d.length; i += 4) { var v = Math.max(0, Math.min(255, (d[i + bi] - lo) * 255 / span)); d[i] = d[i + 1] = d[i + 2] = v; }
    o.getContext("2d").putImageData(im, 0, 0);
    return o;
  }
  // --- "Film the list": a round bottle turned slowly in front of the camera. The page keeps the
  // sharpest picture of each half second (nothing is recorded or uploaded), reads them one by one and
  // joins the lists where they overlap.
  var vidStream = null, vidTimer = null, vidFrames = [], vidOn = false;
  function sharpness(c) {
    var w = 160, h = Math.round(c.height * w / c.width), o = document.createElement("canvas");
    o.width = w; o.height = h; var x = o.getContext("2d"); x.drawImage(c, 0, 0, w, h);
    var d = x.getImageData(0, 0, w, h).data, g = new Float32Array(w * h), i, sum = 0, sq = 0, n = 0;
    for (i = 0; i < w * h; i++) g[i] = d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11;
    for (var y = 1; y < h - 1; y++) for (var X = 1; X < w - 1; X++) {
      var k = y * w + X, l = 4 * g[k] - g[k - 1] - g[k + 1] - g[k - w] - g[k + w];
      sum += l; sq += l * l; n++;
    }
    var m = sum / n; return sq / n - m * m;
  }
  function stopStream() { if (vidStream) { vidStream.getTracks().forEach(function (tr) { tr.stop(); }); vidStream = null; } clearInterval(vidTimer); vidTimer = null; }
  function closeVid() { stopStream(); vidOn = false; $("vid").hidden = true; $("vidV").srcObject = null; }
  // The camera inside the page has no close-up mode like the phone's camera app: ask for continuous focus,
  // and a 1.5x zoom where the phone offers it, so the bottle can be held farther away (in focus) while the
  // letters stay large
  function camTune(st) {
    try {
      var tr = st.getVideoTracks()[0], cp = tr.getCapabilities ? tr.getCapabilities() : {}, adv = {};
      if (cp.focusMode && cp.focusMode.indexOf("continuous") >= 0) adv.focusMode = "continuous";
      // no zoom: at 1.5x the list lines run past both picture edges and names are cut in every picture
      if (Object.keys(adv).length) tr.applyConstraints({ advanced: [adv] }).catch(function () {});
    } catch (e) {}
  }
  function openVid() {
    vidFrames = []; vidOn = false; $("vidN").textContent = ""; $("vidGo").textContent = t("vidGo"); $("vidGo").disabled = false;
    $("vid").hidden = false;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false })
      .then(function (st) { vidStream = st; camTune(st); $("vidV").srcObject = st; })
      .catch(function () { closeVid(); showResult('<div class="verdict grey"><p>' + esc(t("vidNoCam")) + "</p></div>"); });
  }

  // Unrolling a round label from the video, like a panorama: from every frame only the narrow middle
  // strip is kept, where the label faces the camera and the text is flat. The turn and the up/down
  // movement between two frames are measured on the letter edges, so the strips join exactly; side by
  // side they give one flat picture of the whole label, read once more on top of the single frames.
  // The flat picture of the whole label ("unrolling") is switched off: on real bottles it doubled letters and
  // added no names, and it cost a few seconds per video. The code stays for a later try.
  var UNROLL = false;
  var U = null;
  // The turn is measured on small, fast pictures (KR), on every camera frame, so that the label moves only
  // a little between two of them; the strips are cut from the full picture (KC) for reading.
  function uReset() { U = { prev: null, strips: [], acc: 0, pend: 0, sh: [], vel: null, carry: 0 }; }
  // one copy of the middle of the camera picture per step: the turn is measured on it and the strip is
  // cut from it, so both come from the very same picture (on a slow phone the video moves on meanwhile)
  function uSnap(v) {
    var vw = v.videoWidth, vh = v.videoHeight, kc = Math.min(1, 1080 / vh), half = 280;
    var c = document.createElement("canvas"); c.width = half * 2; c.height = Math.round(vh * kc);
    c.getContext("2d").drawImage(v, vw / 2 - half / kc, 0, half * 2 / kc, vh, 0, 0, half * 2, c.height);
    return { c: c, kc: kc, half: half };
  }
  function uPatch(S) {
    var kr = Math.min(1, 480 / S.c.height) * S.kc, h = Math.round(S.c.height * kr / S.kc), cw = 200;
    var c = U.pc || (U.pc = document.createElement("canvas")); c.width = cw; c.height = h;
    var x = c.getContext("2d", { willReadFrequently: true });
    var sw = cw * S.kc / kr;
    x.drawImage(S.c, S.half - sw / 2, 0, sw, S.c.height, 0, 0, cw, h);
    var d = x.getImageData(0, 0, cw, h).data, g = new Float32Array(cw * h), e = new Float32Array(cw * h), i, sum = 0, sq = 0;
    for (i = 0; i < cw * h; i++) g[i] = d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11;
    // letter edges only: glare and shading stay put while the letters move with the label
    for (i = 0; i < cw * h - cw - 1; i++) { e[i] = Math.abs(g[i + 1] - g[i]) + Math.abs(g[i + cw] - g[i]); sum += e[i]; sq += e[i] * e[i]; }
    var n = cw * h, m = sum / n;
    return { e: e, w: cw, h: h, k: kr, sharp: sq / n - m * m };
  }
  function uDiff(A, B, dx, dy, st) {
    // mean difference when B moved by (dx, dy) against A; st = step (sampling)
    var w = A.w, h = A.h, s = 0, n = 0;
    var x0 = Math.max(0, dx), x1 = Math.min(w, w + dx), y0 = Math.max(0, dy), y1 = Math.min(h, h + dy);
    for (var y = y0; y < y1; y += st) for (var x = x0; x < x1; x += st) { s += Math.abs(A.e[y * w + x] - B.e[(y - dy) * w + (x - dx)]); n++; }
    return n > 60 ? s / n : 1e9;
  }
  // the edge picture blurred to 1/4: letters merge into words, so the search cannot slip by one letter
  function uSmall(P) {
    if (P.s) return P.s;
    var w = P.w >> 2, h = P.h >> 2, e = new Float32Array(w * h);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var t = 0; for (var yy = 0; yy < 4; yy++) for (var xx = 0; xx < 4; xx++) t += P.e[(y * 4 + yy) * P.w + x * 4 + xx];
      e[y * w + x] = t / 16;
    }
    return (P.s = { e: e, w: w, h: h });
  }
  // shift of B against A: first on the blurred pictures over the whole range, then exact; "sure" is
  // false when a clearly different shift fits almost as well
  function uReg(A, B) {
    var a = uSmall(A), b = uSmall(B), best = [0, 0, 1e18], all = [], dx, dy, e;
    for (dy = -3; dy <= 3; dy++) for (dx = -22; dx <= 22; dx++) { e = uDiff(a, b, dx, dy, 1); all.push([dx, e]); if (e < best[2]) best = [dx, dy, e]; }
    var second = 1e18; all.forEach(function (p) { if (Math.abs(p[0] - best[0]) > 3 && p[1] < second) second = p[1]; });
    var sure = second > best[2] * 1.08, bx = best[0] * 4, by = best[1] * 4;
    best = [bx, by, 1e18];
    for (dy = by - 4; dy <= by + 4; dy++) for (dx = bx - 5; dx <= bx + 5; dx++) { e = uDiff(A, B, dx, dy, 2); if (e < best[2]) best = [dx, dy, e]; }
    return { dx: best[0], dy: best[1], sure: sure };
  }
  function uStep() {
    var v = $("vidV"); if (!U || !v.videoWidth) return;
    var now = performance.now(), S = uSnap(v), P = uPatch(S), sh = U.sh;
    if (location.hostname === "localhost") (U.sl = U.sl || []).push(Math.round(P.sharp));
    // no letters in the middle (before the label, a plain part): nothing to measure, start again later
    if (P.sharp < 30) { U.prev = null; U.t = now; return; }
    sh.push(P.sharp); if (sh.length > 15) sh.shift();
    if (!U.prev) { U.prev = P; U.t = now; return; }
    var dt = Math.min(400, now - U.t); U.t = now;
    var r = uReg(U.prev, P), dx = r.dx;
    // not sure (lines of letters look alike): use the speed measured just before
    U.n = (U.n || 0) + 1;
    if (!r.sure) { U.nu = (U.nu || 0) + 1; if (U.vel === null) { U.prev = P; return; } dx = Math.round(U.vel * dt); }
    else if (dt > 0) { var sp = dx / dt; U.vel = U.vel === null ? sp : U.vel * 0.5 + sp * 0.5; }
    if (location.hostname === "localhost") (U.log = U.log || []).push([Math.round(dt), dx, r.sure]);
    U.acc += r.dy; U.prev = P;
    var med = sh.slice().sort(function (a, b) { return a - b; })[Math.floor(sh.length / 2)];
    var tot = U.pend + dx;
    if (P.sharp < 0.6 * med && Math.abs(tot) < 60) { U.pend = tot; return; }   // blurred: use the next sharp frame
    U.pend = 0;
    // strip width in the reading scale (KC), fractions carried over so that nothing is lost or repeated
    var kc = S.kc, hc = S.c.height;
    U.carry += Math.abs(tot) * kc / P.k;
    var s = Math.floor(U.carry); if (s < 1) return; U.carry -= s; s = Math.min(s, S.half);
    var c = document.createElement("canvas"); c.width = s; c.height = hc;
    var sx = tot > 0 ? S.half - s : S.half;
    c.getContext("2d").drawImage(S.c, sx, 0, s, hc, 0, 0, s, hc);
    U.strips.push({ c: c, y: Math.round(U.acc * kc / P.k), dir: tot > 0 ? 1 : -1, w: s });
  }
  // one measurement per new camera picture (or per screen refresh where that is not available)
  function uLoop() {
    if (!vidOn || !U) return;
    var v = $("vidV");
    try { uStep(); } catch (e) { U = null; return; }
    if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(uLoop); else requestAnimationFrame(uLoop);
  }
  function uCompose() {
    if (!U || U.strips.length < 3) return null;
    var fw = 0; U.strips.forEach(function (t) { fw += t.dir * t.w; });
    var dir = fw >= 0 ? 1 : -1, L = U.strips.filter(function (t) { return t.dir === dir; });
    if (dir < 0) L.reverse();
    var W = 0, lo = 1e9, hi = -1e9, h = L.length ? L[0].c.height : 0;
    L.forEach(function (t) { W += t.w; lo = Math.min(lo, t.y); hi = Math.max(hi, t.y); });
    if (W < 300) return null;
    var out = document.createElement("canvas"); out.width = W; out.height = h + hi - lo;
    var x = out.getContext("2d"); x.fillStyle = "#808080"; x.fillRect(0, 0, W, out.height);
    var px = 0; L.forEach(function (t) { x.drawImage(t.c, px, t.y - lo); px += t.w; });
    out.info = "steps " + (U.n || 0) + ", unsure " + (U.nu || 0) + ", strips " + L.length + ", width " + W;
    if (location.hostname === "localhost") { window.__unroll = out; window.__ulog = U.log; window.__usl = U.sl; }
    return out;
  }
  // the unrolled label is wide: it is read in overlapping pieces at full size; words cut at an inner
  // edge are dropped there and read whole in the neighbouring piece
  function readUnrolled(c) {
    var bc = bestChannel(c), W = bc.width, tw = Math.min(W, 1400), ov = 400, xs = [], x = 0, texts = [];
    while (true) { xs.push(x); if (x + tw >= W) break; x = Math.min(W - tw, x + tw - ov); }
    var p = Promise.resolve();
    xs.forEach(function (x0, i) {
      p = p.then(function () { return readFrame(cropCanvas(bc, x0, tw), i === 0, i === xs.length - 1); })
        .then(function (tx) { texts.push(tx || ""); }, function () {});
    });
    return p.then(function () { return texts; });
  }
  // only the part of the picture inside the guide frame is read (the video is shown "cover"-scaled)
  function grabFrame(vv) {
    var v = vv || $("vidV"); if (!v.videoWidth) return null;
    // the whole picture is read; only the ingredient part of the text is kept afterwards
    var sx = 0, sy = 0, sw = v.videoWidth, sh = v.videoHeight;
    var k = Math.min(1, 1600 / Math.max(sw, sh)), c = document.createElement("canvas");
    c.width = Math.round(sw * k); c.height = Math.round(sh * k);
    c.getContext("2d").drawImage(v, sx, sy, sw, sh, 0, 0, c.width, c.height);
    var b = bestChannel(c); b.raw = c; return b;
  }
  // a video filmed with the phone's own camera app (sharper, better focus than the camera inside a page):
  // the sharpest picture of every 0.7 s is taken, then it is read exactly like the in-page video
  function galleryVid(file) {
    if (!file) return;
    busy("busyIngr"); $("busyText") && ($("busyText").textContent = t("vidLoad"));
    var url = URL.createObjectURL(file), v = document.createElement("video");
    v.muted = true; v.playsInline = true; v.preload = "auto"; v.src = url;
    function seek(tm) { return new Promise(function (ok) { var done = false; function f() { if (done) return; done = true; v.removeEventListener("seeked", f); ok(); } v.addEventListener("seeked", f); v.currentTime = tm; setTimeout(f, 3000); }); }
    // phones do not load a video that is not playing: start it muted (allowed), pause, then step through it
    var why = "load";
    new Promise(function (ok, no) { v.onloadedmetadata = ok; v.onerror = function () { no(new Error("error " + (v.error && v.error.code))); }; setTimeout(function () { no(new Error("timeout")); }, 30000); })
    .then(function () { why = "play"; return Promise.resolve(v.play()).catch(function () {}).then(function () { v.pause(); }); })
    .then(function () {
      why = "frames";
      var dur = Math.min(v.duration || 0, 40), times = [];
      for (var tm = 0.1; tm < dur; tm += 0.35) times.push(tm);
      if (!times.length) times.push(0);
      var frames = [], p = Promise.resolve();
      times.forEach(function (tm) {
        p = p.then(function () { return seek(tm); }).then(function () {
          var c = grabFrame(v); if (!c) return;
          var s = sharpness(c), idx = Math.floor(tm / 0.7), last = frames[frames.length - 1];
          if (!last || last.idx !== idx) frames.push({ idx: idx, c: c, s: s });
          else if (s > last.s) { last.c = c; last.s = s; }
        });
      });
      return p.then(function () {
        URL.revokeObjectURL(url);
        if (!frames.length) throw new Error("no frames, size " + v.videoWidth + "x" + v.videoHeight + ", " + Math.round(dur) + " s");
        vidFrames = frames; vidOn = true; U = null; startVid.last = null;
        finishVid(null);
      });
    }).catch(function (e) {
      URL.revokeObjectURL(url);
      showResult('<div class="verdict grey"><p>' + esc(t("vidBad")) + "</p>" + (DEBUG ? "<p>Debug: " + esc(why + ": " + (e && e.message)) + "</p>" : "") + "</div>");
    });
  }
  function startVid() {
    vidOn = true; vidFrames = []; if (UNROLL) uReset(); $("vidGo").textContent = t("vidStop");
    var slot = null, t0 = Date.now();
    uLoop();
    vidTimer = setInterval(function () {
      // where camera-frame callbacks are paused or slow, the timer measures the turn instead
      if (U && (!U.t || performance.now() - U.t > 120)) { try { uStep(); } catch (e) { U = null; } }
      var c = grabFrame(); if (!c) return;
      var s = sharpness(c), now = Date.now(), idx = Math.floor((now - t0) / 700);
      if (!slot || slot.idx !== idx) { if (slot) vidFrames.push(slot); slot = { idx: idx, c: c, s: s }; }
      else if (s > slot.s) { slot.c = c; slot.s = s; }
      $("vidN").textContent = t("vidRec", { n: vidFrames.length });
      if (now - t0 > 12000) finishVid(slot);
    }, 150);
    startVid.last = function () { return slot; };
  }
  function finishVid(slot) {
    if (!vidOn) return;
    vidOn = false; clearInterval(vidTimer); vidTimer = null;
    if (slot === undefined && startVid.last) slot = startVid.last();
    if (slot) vidFrames.push(slot);
    var unrolled = null; try { unrolled = uCompose(); } catch (e) { unrolled = null; } U = null;
    stopStream(); $("vid").hidden = true; $("vidV").srcObject = null;
    // drop blurred pictures (below half the median sharpness), keep at most 8 spread over the turn
    var sc = vidFrames.map(function (f) { return f.s; }).sort(function (a, b) { return a - b; }), med = sc[Math.floor(sc.length / 2)] || 0;
    var good = vidFrames.filter(function (f) { return f.s >= 0.5 * med; });
    if (good.length > 8) { var step = good.length / 8, pick = []; for (var i = 0; i < 8; i++) pick.push(good[Math.floor(i * step)]); good = pick; }
    vidFrames = [];
    if (!good.length) { showResult('<div class="verdict grey"><p>' + esc(t("vidNone")) + "</p></div>"); return; }
    busy("busyIngr");
    var texts = [], flatTexts = [], i2 = 0;
    function next() {
      if (i2 >= good.length) return Promise.resolve();
      $("busyText") && ($("busyText").textContent = t("vidRead", { i: i2 + 1, n: good.length }));
      // every second picture is straightened first (UVDoc): on a round bottle the lines above and below
      // the middle are curved, and the reader cannot follow a curved line
      var fr = good[i2], flat = i2 % 2 === 0; i2++;
      var src = flat ? workerFlatten(fr.c.raw || fr.c).then(function (fc) { return fc ? bestChannel(fc) : fr.c; }) : Promise.resolve(fr.c);
      return src.then(function (c) { return readFrame(c, false, false, 0.015); }).then(function (tx) { texts.push(tx || ""); return next(); }, function () { return next(); });
    }
    next().then(function () {
      if (!unrolled) return;
      $("busyText") && ($("busyText").textContent = t("vidUnroll"));
      return readUnrolled(unrolled).then(function (ts) { flatTexts = ts || []; }, function () {});
    }).then(function () { return Promise.all([loadInci(), loadIngr(), loadFood()]); }).then(function (d) {
      var all = texts.filter(Boolean);
      var base = photoItems(all);
      var merged = base.concat(wrapJoins(all, base));
      // the flat picture is often garbled: it only adds names the EU lists know that the pictures missed
      var have = {}; merged.forEach(function (m) { have[foldText(m)] = 1; });
      photoItems(flatTexts.filter(Boolean)).forEach(function (x) {
        var f = foldText(x.replace(/\([^)]*\)/g, " ")).replace(/[^A-Z0-9 \-'\/]/g, " ").replace(/\s+/g, " ").trim();
        if (((inci && inci.set[f]) || d[1].index[f] || d[2].names[f]) && !have[foldText(x)]) { merged.push(x); have[foldText(x)] = 1; }
      });
      texts = texts.concat(flatTexts); all = texts.filter(Boolean);
      if (merged.length < (hasHeading(all) ? 1 : 2)) {
        var all = boxText(texts);
        showResult('<div class="verdict grey"><p>' + esc(t("noIngr")) + "</p></div>" + (all ? readForm(all) : ""));
        if (all) bindReadForm(function (v) { return runIngredients(v); });
        return;
      }
      return Promise.resolve(runIngredients(merged.join(", "), labelKind(all), true)).then(function (r) { vidDebug(unrolled, texts); return r; });
    }).catch(fail);
  }
  // test view, only with ?debug=1 in the address: the flat picture the video made and the raw text read
  var DEBUG = /[?&]debug=1/.test(location.search);
  function vidDebug(c, texts) {
    if (!DEBUG) return;
    var h = '<details class="alert" open><summary>Debug: flat picture + raw text</summary>' +
      (c ? "<p>" + esc(c.info || "") + '</p><img alt="" style="width:100%;margin:8px 0;border-radius:8px" src="' + c.toDataURL("image/jpeg", 0.85) + '">' : "<p>No flat picture (no turn measured).</p>") +
      '<pre style="white-space:pre-wrap;font-size:12px">' + esc(texts.join("\n----\n")) + "</pre></details>";
    var rb = $("resultBody"); if (rb) rb.insertAdjacentHTML("beforeend", h);
  }
  // One picture of a turning bottle: each line is cut at the left and right edge of the picture, so the
  // piece before the first comma (and after the last) touching an edge is a cut word: drop it.
  function readFrame(c, keepL, keepR, edge) {
    // photo halves are cut through the text, so words near the cut are dropped; a whole video picture
    // only drops words that really touch its border
    var E = edge || 0.04;
    return workerRead(c, "small").then(function (r) {
      var W = c.width;
      return (r.src || []).map(function (l) {
        var tx = (l.text || "").replace(/[^\u0000-\u024F\u1E00-\u1EFF\u2000-\u206F]/g, "").trim();
        var xs = l.box.map(function (p) { return p[0]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
        var y = (l.box[0][1] + l.box[2][1]) / 2;
        var f1 = tx.search(/[,;]/), l1 = Math.max(tx.lastIndexOf(","), tx.lastIndexOf(";"));
        if (!keepL && x0 < E * W) { tx = f1 >= 0 ? tx.slice(f1 + 1) : ""; l1 = Math.max(tx.lastIndexOf(","), tx.lastIndexOf(";")); }
        if (!keepR && x1 > (1 - E) * W) tx = l1 >= 0 ? tx.slice(0, l1 + 1) : "";
        return { y: y, x: x0, t: tx.trim() };
      }).filter(function (l) { return l.t; }).sort(function (a, b) { return Math.abs(a.y - b.y) > 12 ? a.y - b.y : a.x - b.x; })
        .map(function (l) { return l.t; }).join("\n");
    });
  }
  // join the lists read from several pictures: where the end of one overlaps the start of the next,
  // the overlap counts once; a name already in the list (or one or two letters from it) is not added again
  function mergeLists(lists) {
    function key(x) { return normName(x).replace(/[^A-Z0-9]/g, ""); }
    function same(a, b) { return a === b || (Math.min(a.length, b.length) >= 6 && editDist(a, b, 2) <= 2); }
    var out = [], ks = [];
    lists.forEach(function (L) {
      var lk = L.map(key), bestOv = 0;
      for (var ov = Math.min(lk.length, ks.length); ov > 0; ov--) {
        var ok = true;
        for (var j = 0; j < ov; j++) if (!same(ks[ks.length - ov + j], lk[j])) { ok = false; break; }
        if (ok) { bestOv = ov; break; }
      }
      for (var q = bestOv; q < L.length; q++) {
        if (!lk[q]) continue;
        var at = -1;
        for (var z = 0; z < ks.length; z++) if (same(ks[z], lk[q])) { at = z; break; }
        if (at < 0) { out.push(L[q]); ks.push(lk[q]); continue; }
        // a misreading ("Vnilin") read first must not hide the clean reading ("Vanillin") of another photo
        if (inci && !inci.cmp[ks[at]] && inci.cmp[lk[q]]) { out[at] = L[q]; ks[at] = lk[q]; }
      }
    });
    return out;
  }
  // "another photo": the rest of a list on a curved bottle is added to the list already checked
  // Several photos of one list (round bottle): collected first, then read one by one and joined.
  var multi = null;
  // The camera opens inside the page: the phone never switches to its camera app, so Android
  // cannot close the page in the background and lose the photos already taken.
  var mStream = null, mCap = null, mBusy = false;
  function mStop() {
    if (mStream) mStream.getTracks().forEach(function (tr) { tr.stop(); });
    mStream = null; mCap = null; $("mV").srcObject = null; $("mWrap").hidden = true;
  }
  function mStart() {
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) { $("inIngr").click(); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 2560 }, height: { ideal: 1440 } }, audio: false })
      .then(function (st) {
        if (!multi) { st.getTracks().forEach(function (tr) { tr.stop(); }); return; }
        mStream = st; camTune(st); $("mV").srcObject = st; $("mWrap").hidden = false;
        try { if (window.ImageCapture) mCap = new ImageCapture(st.getVideoTracks()[0]); } catch (e) { mCap = null; }
        drawMulti();
      })
      .catch(function () { $("mN").textContent = t("mCamOff"); });
  }
  function mFrame() {
    var v = $("mV"); if (!v.videoWidth) return Promise.reject();
    var c = document.createElement("canvas"); c.width = v.videoWidth; c.height = v.videoHeight;
    c.getContext("2d").drawImage(v, 0, 0);
    return new Promise(function (ok, no) { c.toBlob(function (b) { b ? ok(b) : no(); }, "image/jpeg", 0.92); });
  }
  function mShoot() {
    if (mBusy || !multi) return; mBusy = true; $("mCam").disabled = true;
    // a real still photo when the phone allows it (sharper); otherwise the camera picture itself
    var still = mCap ? Promise.race([mCap.takePhoto(), new Promise(function (_, no) { setTimeout(no, 6000); })]) : Promise.reject();
    still.catch(mFrame).then(function (b) {
      if (multi) addMulti(new File([b], "photo" + (multi.length + 1) + ".jpg", { type: "image/jpeg" }));
    }).catch(function () {}).then(function () {
      mBusy = false; $("mCam").disabled = false;
      var w = $("mWrap"); w.classList.add("flash"); setTimeout(function () { w.classList.remove("flash"); }, 150);
    });
  }
  function openMulti() { multi = []; drawMulti(); $("multi").hidden = false; }
  function closeMulti() { mStop(); $("multi").hidden = true; multi = null; $("mThumbs").innerHTML = ""; }
  function drawMulti() {
    $("mN").textContent = multi.length ? t("mN", { n: multi.length }) : "";
    $("mGo").disabled = !multi.length;
    $("mCam").textContent = mStream ? t("mShot", { n: multi.length + 1 }) : t(multi.length ? "mCam2" : "mCam");
  }
  function addMulti(file) {
    multi.push(file);
    var im = document.createElement("img"); im.alt = ""; im.src = URL.createObjectURL(file);
    $("mThumbs").appendChild(im); drawMulti();
  }
  function runMulti() {
    var files = multi.slice(); closeMulti();
    busy("busyIngr");
    var texts = [], k = 0;
    function next() {
      if (k >= files.length) return Promise.resolve();
      var f = files[k++];
      var step = function (key) { $("busyText") && ($("busyText").textContent = t(key, { i: k, n: files.length })); };
      step("stepFlat");
      return readIngrPhoto(f, true, step).then(function (tx) { texts.push(tx); return next(); }, function () { return next(); });
    }
    next().then(loadInci).then(function () {
      var all = [].concat.apply([], texts);
      var base = photoItems(all);
      var merged = base.concat(wrapJoins(all, base));
      if (merged.length < (hasHeading(all) ? 1 : 2)) {
        var all = boxText(texts.map(function (p) { return p[0]; }));
        showResult('<div class="verdict grey"><p>' + esc(t("noIngr")) + "</p></div>" + (all ? readForm(all) : ""));
        if (all) bindReadForm(function (v) { return runIngredients(v); });
        return;
      }
      return runIngredients(merged.join(", "), labelKind(all), true);
    }).catch(fail);
  }
  // On a round bottle the top and bottom lines of a list are arched: the reader misses a whole arched
  // line. Each half of the photo is much less curved, so the left and right parts (overlapping) are read
  // too, and the three readings are joined into one list. Cut words at the part edges are dropped.
  function cropCanvas(c, x0, w) {
    var o = document.createElement("canvas"); o.width = w; o.height = c.height;
    o.getContext("2d").drawImage(c, x0, 0, w, c.height, 0, 0, w, c.height);
    return o;
  }
  // flatten a photo of a round bottle in the worker (UVDoc); resolves to a canvas, or null if it fails
  function workerFlatten(canvas) {
    clearTimeout(ocrIdle);
    var im = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height), id = ++ocrSeq;
    return new Promise(function (ok) {
      var timer = setTimeout(function () { delete ocrWait[id]; ok(null); }, 90000);
      ocrWait[id] = function (d) {
        clearTimeout(timer);
        if (d.error || !d.buf) { if (window.console) console.warn("flatten failed", d.error); return ok(null); }
        var c = document.createElement("canvas"); c.width = d.w; c.height = d.h;
        c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(d.buf), d.w, d.h), 0, 0);
        ok(c);
      };
      try {
        worker().postMessage({ op: "flatten", id: id, base: new URL(BASE, location.href).href, buf: im.data.buffer, w: im.width, h: im.height }, [im.data.buffer]);
      } catch (e) { delete ocrWait[id]; clearTimeout(timer); ok(null); }
    });
  }
  function readIngrPhoto(file, flat, step) {
    return imageToCanvas(file, 1600).then(function (c) {
      var bc = bestChannel(c), W = bc.width, w = Math.round(W * 0.6), texts = [];
      var first = !flat ? Promise.resolve() : workerFlatten(c).then(function (fc) {
        if (!fc) return;
        if (location.hostname === "localhost") window.__flat = (window.__flat || 0) + 1;
        return ocr(bestChannel(fc), null, false, "small").then(function (tx) { texts.push(tx || ""); }, function () {});
      });
      return first.then(function () { if (step) step("stepRead"); return ocr(bc, null, false, "small"); }).then(function (tx) {
        texts.push(tx || "");
        return readFrame(cropCanvas(bc, 0, w), true, false).catch(function () { return ""; });
      }).then(function (tx) {
        texts.push(tx || "");
        return readFrame(cropCanvas(bc, W - w, w), false, true).catch(function () { return ""; });
      }).then(function (tx) { texts.push(tx || ""); if (location.hostname === "localhost") (window.__allTexts = window.__allTexts || []).push(texts); return texts; });
    });
  }
  if (location.hostname === "localhost") window.__dbg = function () { return { ingrSection: ingrSection, splitIngredients: splitIngredients, mergeLists: mergeLists, wrapJoins: wrapJoins, photoItems: photoItems, cleanItems: cleanItems, loadInci: loadInci, loadIngr: typeof loadIngr === "function" ? loadIngr : null, readFrame: readFrame, workerFlatten: workerFlatten, bestChannel: bestChannel, cropCanvas: cropCanvas }; };
  // A name that wraps onto the next line ("…; Cetyl" | "Ricinoleate; …", "Tetramethyl" |
  // "Acetyloctahydronaphthalenes;"): the end of one line plus the start of the next is tried as one
  // name, within each reading of each photo; only real EU names are kept
  function wrapJoins(texts, found) {
    var got = [];
    if (!inci) return got;
    function known(n) { return inci.set[n] ? n : inci.cmp[n.replace(/[^A-Z0-9]/g, "")]; }
    // a long joined name may have one or two misread letters: the nearest real name, if it is clearly near
    var fzc = {};
    function knownFz(n) {
      var h = known(n); if (h || n.length < 14) return h;
      if (n in fzc) return fzc[n];
      var best = null, bd = 3;
      for (var nm in inci.set) { if (Math.abs(nm.length - n.length) > 2 || nm[0] !== n[0]) continue; var d = editDist(n, nm, 2); if (d < bd) { bd = d; best = nm; } }
      return (fzc[n] = bd <= 2 ? best : null);
    }
    // words that already end a name that was read whole ("ALCOHOL" of "CETYL ALCOHOL") do not start a
    // wrapped name
    var lastWords = {};
    (found || []).forEach(function (n) { if (!known(normName(n)) || normName(n).indexOf(" ") < 0) return; var w = normName(n).split(" "); lastWords[w[w.length - 1]] = 1; lastWords[normName(n)] = 1; });
    var lines = texts.map(function (tx) { return (tx || "").split("\n").map(function (l) { return l.trim(); }).filter(Boolean); });
    function endsOf(l) {
      if (/[;,.]$/.test(l)) return [];
      var ew = l.split(/[;,]/).pop().trim().split(/\s+/).filter(Boolean), r = [];
      for (var k = 1; k <= Math.min(3, ew.length); k++) r.push(ew.slice(-k).join(" "));
      return r.filter(function (e) { return /[A-Za-z]{3}/.test(e); });
    }
    function startOf(l) { var st = l.split(/[;,.]/)[0].trim(); return st && /[;,.]/.test(l) && /[A-Za-z]{4}/.test(st) ? st : ""; }
    var usedEnd = {}, usedStart = {};
    // 0. a name over three lines in the same reading: two lines with no separator, then its last part
    lines.forEach(function (ls) {
      for (var i = 0; i + 2 < ls.length; i++) {
        if (/[;,.]/.test(ls[i]) || /[;,.]/.test(ls[i + 1]) || !/^[A-Za-z][A-Za-z-]+$/.test(ls[i]) || !/^[A-Za-z][A-Za-z-]+$/.test(ls[i + 1])) continue;
        var st = startOf(ls[i + 2]); if (!st) continue;
        var hit = knownFz(normName(ls[i] + " " + ls[i + 1] + " " + st));
        if (!hit) continue;
        usedEnd[normName(ls[i])] = 1; usedEnd[normName(ls[i + 1])] = 1; usedStart[normName(st)] = 1;
        if (got.indexOf(hit) < 0) got.push(hit);
      }
    });
    // 1. the next line in the same reading: the surest case. The same start ("Ricinoleate") can meet
    // different misread ends in different readings ("Cetyl" in most, "Glyc..." in one): the end found
    // in most readings wins, so one start gives one name
    var votes = {};
    lines.forEach(function (ls) {
      for (var i = 0; i + 1 < ls.length; i++) {
        var st = startOf(ls[i + 1]); if (!st) continue;
        endsOf(ls[i]).some(function (e) {
          var hit = known(normName(e + " " + st));
          if (!hit) return false;
          usedEnd[normName(e)] = 1; usedStart[normName(st)] = 1;
          var v = votes[normName(st)] || (votes[normName(st)] = {}); v[hit] = (v[hit] || 0) + 1;
          return true;
        });
      }
    });
    Object.keys(votes).forEach(function (k) {
      var v = votes[k], best = Object.keys(v).sort(function (x, y) { return v[y] - v[x]; })[0];
      if (got.indexOf(best) < 0) got.push(best);
    });
    // 2. the end of a line in one photo with the start of a line in another photo; a start that is a
    // name by itself, or the last word of a name already read, is not the rest of a wrapped name;
    // every end and every start is used once
    var E = [], S = [];
    lines.forEach(function (ls) { ls.forEach(function (l) { endsOf(l).forEach(function (e) { if (E.indexOf(e) < 0) E.push(e); }); var st = startOf(l); if (st && S.indexOf(st) < 0) S.push(st); }); });
    // a start that is a name by itself ("Cellulose") is tried only after an end that is no name by itself
    // ("Microcrystalline"): "MICROCRYSTALLINE" | "CELLULOSE, TOCOPHERYL ACETATE" in different frames
    var S2 = S.filter(function (st) { var n = normName(st); return !usedStart[n] && known(n) && !lastWords[n]; });
    S = S.filter(function (st) { var n = normName(st); return !usedStart[n] && !known(n) && !lastWords[n]; });
    E.forEach(function (e) {
      if (usedEnd[normName(e)] || usedEnd[normName(e).split(" ").pop()]) return;
      for (var q = 0; q < S.length; q++) {
        var n = normName(S[q]); if (usedStart[n]) continue;
        var hit = known(normName(e + " " + S[q]));
        if (hit) { usedStart[n] = 1; usedEnd[normName(e)] = 1; if (got.indexOf(hit) < 0) got.push(hit); return; }
      }
      if (known(normName(e)) || normName(e).replace(/[^A-Z]/g, "").length < 6) return;
      for (var q2 = 0; q2 < S2.length; q2++) {
        var hit2 = known(normName(e + " " + S2[q2]));
        if (hit2) { usedEnd[normName(e)] = 1; if (got.indexOf(hit2) < 0) got.push(hit2); return; }
      }
    });
    return got;
  }
  // a label that calls itself a food supplement (or shows a nutrition table) is food, whatever the
  // ingredients look like ("Supliment alimentar ... menține sănătatea pielii")
  var FOOD_LABEL = /supliment(ul)? alimentar|food supplement|dietary supplement|nahrungserg[aä]nzungsmittel|compl[eé]ment alimentaire|valori nutri[tț]ionale|declara[tț]ie nutri[tț]ional[aă]|valoare energetic[aă]|nutrition(al)? (facts|information|declaration)|n[aä]hrwert|valeurs? nutritionnelles?|d[eé]claration nutritionnelle|\bkcal\b/i;
  function labelKind(texts) { return texts.some(function (x) { return FOOD_LABEL.test(x || ""); }) ? "food" : null; }
  function hasHeading(texts) { return texts.some(function (x) { HEAD_RE.lastIndex = 0; return HEAD_RE.test(x || ""); }); }
  // what goes in the box when no list was found: the text after the heading of the best picture, or
  // that picture's text; never every picture's text joined
  function boxText(texts) {
    var best = texts.filter(Boolean).sort(function (a, b) { return b.length - a.length; })[0] || "";
    HEAD_RE.lastIndex = 0; var m = HEAD_RE.exec(best);
    return (m ? best.slice(m.index) : best).replace(/[ \t]+/g, " ").trim();
  }
  // Label text that is never an ingredient, in any EU language: the maker's or importer's address, phone,
  // web, company form, "made in / best before / store" phrases. No city or street lists: an address is
  // known by its postal code, phone, company form or country name.
  var NOT_ING_RE = [
    // web, e-mail
    /www\.|@|\.(com|eu|de|fr|it|es|pl|ro|nl|at|be|cz|hu|pt|se|dk|fi|gr|bg|hr|sk|si|lt|lv|ee|ie|lu|co\.uk)\b/i,
    // phone: +49 ..., 0800 ..., (021) 467 ..., tel/tél/telefon/phone followed by a digit
    /\+\s?\d{2,3}[\s\/().-]*\d{2,}[\s\/().-]*\d{2,}/, /\(0\d{1,4}\)\s?\d{2,}/, /\b(tel|t[eé]l|telefon|tel[eé]fono|telefone|phone|fax|hotline|info-?line)\b\.?\s*:?\s*[+(0-9]/i,
    // postal code next to a place name: "D-80331 München", "75008 Paris", "00-950 Warszawa", "1010 Wien"
    /(?<!\bCI\s?)\b([A-Z]{1,2}-)?\d{2}-?\d{3}\s+[A-ZÄÖÜÉÈÁÍÓÚŁŚŻŹĆŃČŠŽŘĂÂÎȘȚ][a-zäöüßéèáíóúłśżźćńčšžřăâîșțà]{2,}/,
    /(?<!\bCI\s?)\b\d{4}\s+[A-ZÄÖÜÉÈÁÍÓÚŁŚŻŹĆŃČŠŽŘĂÂÎȘȚ][a-zäöüßéèáíóúłśżźćńčšžřăâîșțà]{3,}/,
    // company forms used across the EU (short ones only in capitals)
    /\b(gmbh|ltd|plc|inc|s\.?\s?a\.?\s?s|sarl|s\.?\s?p\.?\s?a|s\.?\s?r\.?\s?l|b\.?\s?v|n\.?\s?v|sp\.?\s?z\s?o\.?\s?o|s\.?\s?r\.?\s?o|kft|zrt|d\.?\s?o\.?\s?o|lda|eood|o[uü]|uab|sia|a\/s|aps)\b\.?/i,
    /\b(AG|KG|SE|SA|S\.A\.|AB|Oy|a\.s\.)(?=[\s,.;]|$)/,
    // made in / produced, packed, distributed, imported by / best before / store
    /\b(made in|produced (by|for|in)|manufactured (by|for)|packed (by|for|in)|distributed by|imported by|best before|use by|store (in|at|away)|keep (in|away|out|cool|dry)|once opened)\b/i,
    /\b(hergestellt (f[uü]r|von|in)|vertrieb|vertrieben|importeur|mindestens haltbar|zu verbrauchen bis|k[uü]hl und trocken|lagern|aufbewahren)\b/i,
    /\b(fabriqu[eé] (par|pour|en)|produit (par|en)|distribu[eé] par|import[eé] par|[aà] consommer|conserver|tenir [aà] l)/i,
    /\b(prodotto (da|per|in)|distribuito da|importato da|da consumarsi|conservare|confezionato)\b/i,
    /\b(fabricado (por|para|en)|elaborado (por|para)|distribuido por|importado por|consumir preferentemente|cons[eé]rvese|conservar)\b/i,
    /\b(geproduceerd|vervaardigd|gedistribueerd|ge[iï]mporteerd|ten minste houdbaar|bewaren)\b/i,
    /\b(wyprodukowano|producent|dystrybutor|importer|najlepiej spo[zż]y[cć]|przechowywa[cć])\b/i,
    /\b(vyrobeno|v[yý]robce|distributor|dovozce|minim[aá]ln[ií] trvanlivost|skladujte|uchov[aá]vejte)\b/i,
    /\b(gy[aá]rtja|gy[aá]rt[oó]|forgalmazza|import[aá]lja|min[oő]s[eé]g[eé]t meg[oő]rzi|t[aá]rolja|t[aá]rol[aá]s)\b/i,
    /\b(fabricado|produzido|distribu[ií]do|importado|consumir de prefer[eê]ncia|conservar)\b/i,
    // Romanian
    /\b(a se (consuma|p[aă]stra)|preferin[tț][aă]|ambalaj|p[aă]stra|ferit de|sediul|produs (de|[iî]n|pentru)|fabricat|distribuit|importat|calea|\bstr\b\.?|\bnr\.|\bmun\b|sector \d|etaj|sec[tț]iunea)/i,
    // EU and neighbour country names, in their own language: an address ends with one
    /\b(deutschland|germany|[oö]sterreich|austria|schweiz|suisse|svizzera|france|italia|italy|espa[nñ]a|spain|portugal|nederland|belgi[eë]|belgique|luxembourg|polska|poland|[cč]esk[aá] republika|czech republic|slovensko|slovakia|magyarorsz[aá]g|hungary|rom[aâ]nia|moldova|bulgaria|българия|hrvatska|croatia|slovenija|slovenia|[eε]λλ[aά]δα|greece|danmark|denmark|sverige|sweden|suomi|finland|eesti|estonia|latvija|latvia|lietuva|lithuania|ireland|malta|κ[υύ]προς|cyprus|united kingdom|t[uü]rkiye|ukraine|україна)\b/i
  ];
  function notIng(x) { for (var i = 0; i < NOT_ING_RE.length; i++) if (NOT_ING_RE[i].test(x)) return true; return false; }
  function photoItems(texts) {
    // in a photo, a ":" left inside the list is the reader's misread of ";" ("Cyclopentasiloxane: Dimethiconol")
    var got = mergeLists(texts.map(function (tx) {
      // packaging codes on their own line ("PET", "HDPE") are not ingredients
      tx = tx.replace(/^\s*(PET|PETE|HDPE|LDPE|PE|PP|PS|PVC|ALU|C\/PAP)\s*\d*\s*$/gim, " ");
      // a line where the address or storage text starts ends the list on the line above ("caffeina" /
      // "Prodotto per ... S.p.A."): without this the last name is glued to the address and lost with it
      var ls = tx.split("\n");
      for (var q = 1; q < ls.length; q++) if (notIng(ls[q].split(",")[0]) && !/[,;(.]\s*$/.test(ls[q - 1])) ls[q - 1] += ";";
      tx = ls.join("\n");
      var its = splitIngredients(ingrSection(tx.replace(/[ \t]+/g, " ")).replace(/\s*[:：]\s*/g, "; "));
      // the list ends where the storage text or the maker's address begins
      // address or storage text after three or more names ends the list; before that (the maker's address
      // printed above the list) it is dropped with what came before it, and the list after it is kept only
      // if it holds names the EU lists know (an address block alone is no list)
      var start = 0, out = [];
      for (var k = 0; k < its.length; k++) {
        if (!notIng(its[k])) continue;
        if (k - start >= 3) { out = its.slice(start, k); start = -1; break; }
        start = k + 1;
      }
      if (start >= 0) out = its.slice(start);
      if (start > 0) {
        var kn = out.filter(function (x) { var f = foldText(x.replace(/\([^)]*\)/g, " ")).replace(/[^A-Z0-9 \-'\/]/g, " ").replace(/\s+/g, " ").trim();
          return (inci && inci.set[f]) || (ingr && ingr.index[f]) || (food && food.names[f]); }).length;
        if (kn < 2) out = [];
      }
      return out;
    }));
    // an amount from the nutrition table glued to the first name ("0,01g zahăr", "01g zahăr")
    got = mergeLists([got.map(function (x) { return x.replace(/^\s*\d+([.,]\d+)?\s*(mg|g|kg|ml|l|kcal|kj|%)(?=\s)\s*/i, "").trim(); }).filter(function (x) { return x.length > 1; })]);
    // table junk glued in front of a name that is also read on its own ("<1%6 Ambolaj zahăr" next to "zahăr")
    var lowAll = got.map(function (x) { return x.toLowerCase().trim(); });
    got = got.filter(function (x, i) {
      var lx = lowAll[i];
      return !lowAll.some(function (o, j) {
        if (j === i || lx.length <= o.length || lx.slice(-o.length - 1) !== " " + o) return false;
        return /[0-9%<>=*]/.test(lx.slice(0, lx.length - o.length));
      });
    });
    // label text that is never an ingredient: storage, best before, maker's address, phone
    got = got.filter(function (x) { return !notIng(x); });
    // a piece with an unmatched bracket ("cafeină)", "(caramel cu sulfit de amoniu)") whose words are all
    // inside another item ("arome (conțin cafeină)") is a cut copy of it
    var wset = function (x) { return x.toLowerCase().replace(/[()\[\],.;:]/g, " ").split(/\s+/).filter(Boolean); };
    got = got.filter(function (x, i) {
      var open = (x.match(/\(/g) || []).length, close = (x.match(/\)/g) || []).length;
      if (open === close && !/^\s*\(/.test(x)) return true;
      var ws = wset(x); if (!ws.length) return false;
      return !got.some(function (o, j) {
        if (j === i || o.length <= x.length) return false;
        var ow = wset(o); return ws.every(function (w) { return ow.indexOf(w) >= 0; });
      });
    });
    // two lines glued through an unclosed bracket ("colorant arome (conțin acidifiant (acid fosforic), ..."):
    // a nested bracket whose words are almost all in other items is dropped
    var wl = function (x) { return x.toLowerCase().replace(/[^a-z0-9ăâîșțäöüéèàç\-\/ ]/g, " ").split(/\s+/).filter(function (w) { return w.length > 2; }); };
    got = got.filter(function (x, i) {
      if (!/\([^)]*\(/.test(x)) return true;
      var ws = wl(x); if (ws.length < 4) return true;
      var other = {}; got.forEach(function (o, j) { if (j !== i) wl(o).forEach(function (w) { other[w] = 1; }); });
      var hit = ws.filter(function (w) { return other[w]; }).length;
      return hit < 0.6 * ws.length;
    });
    // the same name cut short in one picture ("Ulei din Nucă-de-Cocos ecologic presat" next to "... presat
    // la rece"): a 3+ word item that starts another item is dropped; only on short lists (one or two
    // ingredients): in a long list a longer item is usually two names glued, and the short one is right
    if (got.length > 3) return got;
    var low = got.map(function (x) { return x.toLowerCase().replace(/\s+/g, " ").trim(); });
    return got.filter(function (x, i) { return low[i].split(" ").length < 3 || !low.some(function (o, j) { return j !== i && o.length > low[i].length && o.indexOf(low[i] + " ") === 0; }); });
  }
  function onIngrPhoto(file) {
    if (multi) { addMulti(file); return; }
    busy("busyIngr");
    readIngrPhoto(file).then(function (texts) {
      var clean = boxText(texts), items = photoItems(texts);
      if (items.length < (hasHeading(texts) ? 1 : 2)) {
        showResult('<div class="verdict grey"><p>' + esc(t("noIngr")) + "</p></div>" + (clean ? readForm(clean) : ""));
        if (clean) bindReadForm(function (v) { return runIngredients(v); });
        return;
      }
      return runIngredients(items.join(", "), labelKind(texts), true);
    }).catch(fail);
  }

  // --- page texts of the 2026-12 design ---
  var UI = {
 "en": {
  "foodH": "This is a food product",
  "foodBtn": "Photograph the ingredient list",
  "live": "Official EU data · updated every week",
  "orScan": "or use your camera",
  "tBar": "Barcode",
  "tBarP": "Fastest. Point at the bars under the product.",
  "tBox": "Box front",
  "tBoxP": "No barcode? Reads brand and name, you check them.",
  "tIngr": "Ingredient list",
  "tIngrP": "Cosmetics or food. Banned substances and additives.",
  "sAlerts": "EU dangerous-product alerts",
  "sBanned": "substances banned in cosmetics",
  "sFood": "food additives with EU rules",
  "sUpload": "photos uploaded",
  "howH": "How it works",
  "how1H": "Scan or type",
  "how1P": "Barcode, product name, or the ingredient list from the label.",
  "how2H": "We check the official EU lists",
  "how2P": "Safety Gate alerts since 2005, the EU cosmetics ingredient rules and the EU food additive rules.",
  "how3H": "See the verdict and the source",
  "how3P": "Red, amber or clear, with the legal text and a link to the official EU page.",
  "foodP": "The EU dangerous-product alerts cover non-food products only, so this barcode cannot be checked against them. To check the additives in this food, photograph its ingredient list."
 },
 "ro": {
  "foodH": "Acesta este un aliment",
  "foodBtn": "Fotografiază lista de ingrediente",
  "live": "Date oficiale UE · actualizate în fiecare săptămână",
  "orScan": "sau folosește camera",
  "tBar": "Cod de bare",
  "tBarP": "Cel mai rapid. Fotografiază barele de pe produs.",
  "tBox": "Fața cutiei",
  "tBoxP": "Fără cod de bare? Citește marca și numele, tu le verifici.",
  "tIngr": "Lista de ingrediente",
  "tIngrP": "Cosmetice sau alimente. Substanțe interzise și aditivi.",
  "sAlerts": "alerte UE pentru produse periculoase",
  "sBanned": "substanțe interzise în cosmetice",
  "sFood": "aditivi alimentari cu reguli UE",
  "sUpload": "poze încărcate",
  "howH": "Cum funcționează",
  "how1H": "Fotografiază sau scrie",
  "how1P": "Codul de bare, numele produsului sau lista de ingrediente de pe etichetă.",
  "how2H": "Verificăm listele oficiale ale UE",
  "how2P": "Alertele Safety Gate din 2005, regulile UE pentru ingredientele cosmetice și pentru aditivii alimentari.",
  "how3H": "Vezi verdictul și sursa",
  "how3P": "Roșu, galben sau curat, cu textul legal și link către pagina oficială a UE.",
  "foodP": "Alertele UE pentru produse periculoase acoperă doar produse nealimentare, deci acest cod de bare nu poate fi verificat în ele. Ca să verifici aditivii acestui aliment, fotografiază lista de ingrediente."
 },
 "de": {
  "foodH": "Das ist ein Lebensmittel",
  "foodBtn": "Zutatenliste fotografieren",
  "live": "Offizielle EU-Daten · jede Woche aktualisiert",
  "orScan": "oder nutze die Kamera",
  "tBar": "Barcode",
  "tBarP": "Am schnellsten. Fotografiere die Striche auf dem Produkt.",
  "tBox": "Vorderseite",
  "tBoxP": "Kein Barcode? Liest Marke und Name, Sie prüfen sie.",
  "tIngr": "Zutatenliste",
  "tIngrP": "Kosmetik oder Lebensmittel. Verbotene Stoffe und Zusatzstoffe.",
  "sAlerts": "EU-Warnmeldungen zu gefährlichen Produkten",
  "sBanned": "in Kosmetik verbotene Stoffe",
  "sFood": "Lebensmittelzusatzstoffe mit EU-Regeln",
  "sUpload": "hochgeladene Fotos",
  "howH": "So funktioniert es",
  "how1H": "Fotografieren oder eingeben",
  "how1P": "Barcode, Produktname oder die Zutatenliste vom Etikett.",
  "how2H": "Wir prüfen die offiziellen EU-Listen",
  "how2P": "Safety-Gate-Meldungen seit 2005, die EU-Regeln für kosmetische Inhaltsstoffe und für Lebensmittelzusatzstoffe.",
  "how3H": "Ergebnis und Quelle sehen",
  "how3P": "Rot, gelb oder unauffällig, mit dem Rechtstext und einem Link zur offiziellen EU-Seite.",
  "foodP": "Die EU-Warnmeldungen zu gefährlichen Produkten betreffen nur Non-Food-Produkte, daher kann dieser Barcode dort nicht geprüft werden. Um die Zusatzstoffe dieses Lebensmittels zu prüfen, fotografiere die Zutatenliste."
 },
 "fr": {
  "foodH": "C'est un produit alimentaire",
  "foodBtn": "Photographier la liste d'ingrédients",
  "live": "Données officielles de l'UE · mises à jour chaque semaine",
  "orScan": "ou utilisez l'appareil photo",
  "tBar": "Code-barres",
  "tBarP": "Le plus rapide. Photographiez les barres du produit.",
  "tBox": "Face de la boîte",
  "tBoxP": "Pas de code-barres ? Lit la marque et le nom, vous les vérifiez.",
  "tIngr": "Liste d'ingrédients",
  "tIngrP": "Cosmétiques ou aliments. Substances interdites et additifs.",
  "sAlerts": "alertes de l'UE sur des produits dangereux",
  "sBanned": "substances interdites dans les cosmétiques",
  "sFood": "additifs alimentaires réglementés par l'UE",
  "sUpload": "photo envoyée",
  "howH": "Comment ça marche",
  "how1H": "Photographiez ou tapez",
  "how1P": "Le code-barres, le nom du produit ou la liste d'ingrédients de l'étiquette.",
  "how2H": "Nous vérifions les listes officielles de l'UE",
  "how2P": "Les alertes Safety Gate depuis 2005, les règles de l'UE sur les ingrédients cosmétiques et sur les additifs alimentaires.",
  "how3H": "Voyez le verdict et la source",
  "how3P": "Rouge, orange ou rien à signaler, avec le texte légal et un lien vers la page officielle de l'UE.",
  "foodP": "Les alertes de l'UE sur les produits dangereux ne couvrent que les produits non alimentaires : ce code-barres ne peut donc pas y être vérifié. Pour vérifier les additifs de cet aliment, photographiez sa liste d'ingrédients."
 }
};
  LANGS.forEach(function (l) { for (var k in UI[l]) T[l][k] = UI[l][k]; });

  // --- wiring ---------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", function () {
    if (location.pathname === "/flagged/result") history.replaceState(null, "", "/flagged" + location.search);
    applyLang();
    loadMeta().catch(function () {});
    document.querySelectorAll(".langs button").forEach(function (b) {
      b.addEventListener("click", function () {
        lang = b.getAttribute("data-lang");
        try { localStorage.setItem("flagged_lang", lang); } catch (e) {}
        applyLang();
      });
    });
    $("inBarcode").addEventListener("change", function (e) { var f = e.target.files[0]; e.target.value = ""; if (f) onBarcodePhoto(f); });
    $("inBox").addEventListener("change", function (e) { var f = e.target.files[0]; e.target.value = ""; if (f) onBoxPhoto(f); });
    $("inIngr").addEventListener("change", function (e) { var f = e.target.files[0]; e.target.value = ""; if (f) onIngrPhoto(f); });
    // a tile asks first: camera or a photo already on the phone
    var picking = null;
    function closePick() { $("pick").hidden = true; picking = null; }
    document.querySelectorAll("[data-pick]").forEach(function (tile) {
      function open() { if (Date.now() - homeAt < 700) return; picking = tile.getAttribute("data-pick"); $("pickVid").hidden = !(picking === "inIngr" && navigator.mediaDevices && navigator.mediaDevices.getUserMedia); $("pickVidG").hidden = picking !== "inIngr"; $("pickMulti").hidden = picking !== "inIngr"; $("pick").hidden = false; }
      tile.addEventListener("click", open);
      tile.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    $("pickCam").addEventListener("click", function () { var id = picking; closePick(); if (id) $(id).click(); });
    $("pickVid").addEventListener("click", function () { closePick(); openVid(); });
    $("pickVidG").addEventListener("click", function () { closePick(); $("inVidG").value = ""; $("inVidG").click(); });
    $("inVidG").addEventListener("change", function (e) { galleryVid(e.target.files && e.target.files[0]); });
    $("pickMulti").addEventListener("click", function () { closePick(); openMulti(); });
    $("mCam").addEventListener("click", function () { if (mStream) mShoot(); else mStart(); });
    // in "several photos" the gallery lets you pick all photos at once
    $("mGal").addEventListener("click", function () { $("inMultiG").click(); });
    $("inMultiG").addEventListener("change", function (e) {
      var fs = Array.prototype.slice.call(e.target.files || []); e.target.value = "";
      fs.forEach(function (f) { if (multi) addMulti(f); });
    });
    $("mGo").addEventListener("click", runMulti);
    $("mX").addEventListener("click", closeMulti);
    $("vidGo").addEventListener("click", function () { if (!vidOn) startVid(); else finishVid(); });
    $("vidX").addEventListener("click", closeVid);
    $("pickGal").addEventListener("click", function () { var id = picking; closePick(); if (id) $(id + "G").click(); });
    $("pickX").addEventListener("click", closePick);
    $("pick").addEventListener("click", function (e) { if (e.target === $("pick")) closePick(); });
    // the same three checks from a photo already on the phone
    $("inBarcodeG").addEventListener("change", function (e) { var f = e.target.files[0]; e.target.value = ""; if (f) onBarcodePhoto(f); });
    $("inBoxG").addEventListener("change", function (e) { var f = e.target.files[0]; e.target.value = ""; if (f) onBoxPhoto(f); });
    // "Choose from gallery" for an ingredient list: one photo is checked as before; several photos picked
    // at once are one list (round bottle), read and joined like "Several photos"
    $("inIngrG").addEventListener("change", function (e) {
      var fs = Array.prototype.slice.call(e.target.files || []); e.target.value = "";
      if (!fs.length) return;
      if (fs.length === 1 || multi) { fs.forEach(function (f) { onIngrPhoto(f); }); return; }
      multi = fs.slice(); runMulti();
    });
    $("typeForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var q = $("inText").value.trim();
      if (!q) return;
      var p = /^[\d\s\-]{8,}$/.test(q) ? checkCode(q) : looksLikeIngredients(q).then(function (yes) { return yes ? runIngredients(q) : checkName(q); });
      p.catch(fail);
    });
    $("backBtn").addEventListener("click", goHome);
    $("backBtn2").addEventListener("click", goHome);
  });
})();

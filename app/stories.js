// Récits détaillés (faits tirés de la documentation de chaque projet ; rien d'inventé).
// tagline : accroche ; facts : rôle, année, statut ; chapters : situation, choix, difficulté, aujourd'hui ; features : fonctions.
const role = { fr: "Conception, design et développement assisté par l'IA", en: "Concept, design and AI-assisted development" };

export const caseStudies = {
  markodience: {
    tagline: { fr: "Toute la stratégie d'une marque, au même endroit.", en: "A brand's whole strategy, in one place." },
    facts: { role, year: "2026", status: { fr: "En ligne", en: "Live" } },
    chapters: [
      {
        h: { fr: "Trop de marques, trop de documents.", en: "Too many brands, too many documents." },
        p: {
          fr: "Un community manager suit souvent plusieurs marques à la fois. La stratégie est dans un document, le calendrier dans un autre, l'audit ailleurs. Markodience part de là : un seul espace par marque, de l'identité au rapport.",
          en: "A community manager often handles several brands at once. Strategy lives in one document, the calendar in another, the audit elsewhere. Markodience starts there: one space per brand, from identity to report.",
        },
      },
      {
        h: { fr: "L'IA propose, l'utilisateur garde la main.", en: "AI suggests, the user stays in control." },
        p: {
          fr: "L'IA prépare l'identité, les piliers, la tonalité et la ligne éditoriale. Mais une proposition ne suffit pas : chaque publication du calendrier se modifie, du jour au format, et on peut en ajouter ou en supprimer.",
          en: "AI prepares the identity, pillars, tone of voice and editorial plan. But a suggestion is not enough: every post in the calendar can be edited, from day to format, and posts can be added or removed.",
        },
      },
      {
        h: { fr: "Le résultat était prêt, l'écran disait le contraire.", en: "The result was ready, the screen said otherwise." },
        p: {
          fr: "Certaines générations affichaient « Connexion impossible » alors que le travail était terminé et décompté. J'ai séparé la demande du travail : l'IA travaille en arrière-plan et la page vient chercher le résultat. Une demande relancée ne compte qu'une seule fois.",
          en: "Some generations showed a connection error even though the work was done and counted. I separated the request from the work: AI runs in the background and the page fetches the result. A retried request only counts once.",
        },
      },
      {
        h: { fr: "Aujourd'hui.", en: "Today." },
        p: {
          fr: "Markodience est en ligne, avec des comptes, trois formules (Gratuit, Pro, Agence) et plus de 140 tests automatiques pour éviter les mauvaises surprises à chaque mise à jour.",
          en: "Markodience is live, with accounts, three plans (Free, Pro, Agency) and more than 140 automated tests to avoid surprises with each update.",
        },
      },
    ],
    features: [
      { fr: "Identité, piliers et tonalité de marque", en: "Brand identity, pillars and tone of voice" },
      { fr: "Ligne éditoriale entièrement modifiable", en: "Fully editable editorial plan" },
      { fr: "Audit, indicateurs et guide des lives", en: "Audit, metrics and live-session guide" },
      { fr: "Plusieurs marques dans un même compte", en: "Several brands in one account" },
    ],
    gallery: [
      { src: "/images/cases/markodience-1.webp", w: 1400, h: 875, title: { fr: "Pour qui", en: "Who it is for" } },
      { src: "/images/cases/markodience-4.webp", w: 1400, h: 503, title: { fr: "Le principe", en: "The principle" } },
      { src: "/images/cases/markodience-5.webp", w: 1400, h: 875, title: { fr: "Les formules", en: "The plans" } },
    ],
  },
  gescom: {
    tagline: { fr: "Du premier message au paiement, même sans réseau.", en: "From first message to payment, even offline." },
    facts: { role, year: "2026", status: { fr: "En service chez Civ'Art", en: "In use at Civ'Art" } },
    chapters: [
      {
        h: { fr: "Un studio géré entre WhatsApp et la mémoire.", en: "A studio run between WhatsApp and memory." },
        p: {
          fr: "Les prospects arrivaient sur WhatsApp et les devis se faisaient à la main. Difficile de savoir qui relancer et ce qui restait à encaisser. J'ai construit l'outil dont mon propre studio avait besoin.",
          en: "Leads came in through WhatsApp and quotes were made by hand. It was hard to know who to follow up and what was left to collect. I built the tool my own studio needed.",
        },
      },
      {
        h: { fr: "Ne jamais attendre le réseau.", en: "Never wait for the network." },
        p: {
          fr: "Le choix le plus important : l'application lit et écrit d'abord dans l'appareil, puis synchronise quand la connexion revient. Même les PDF sont créés sur le téléphone, puis partagés sur WhatsApp.",
          en: "The most important choice: the app reads and writes on the device first, then syncs when the connection returns. Even PDFs are created on the phone, then shared on WhatsApp.",
        },
      },
      {
        h: { fr: "Une facture ne s'efface pas.", en: "An invoice is never erased." },
        p: {
          fr: "Une facture définitive ne se modifie pas et ne se supprime pas : on la corrige par un avoir numéroté. Un devis peut devenir une pro-forma ou une facture, en FCFA, euro, dollar ou dollar canadien.",
          en: "A final invoice cannot be edited or deleted: it is corrected with a numbered credit note. A quote can become a pro-forma or an invoice, in CFA francs, euros, US or Canadian dollars.",
        },
      },
      {
        h: { fr: "Aujourd'hui.", en: "Today." },
        p: {
          fr: "GESCOM est en service depuis novembre 2026, sur téléphone et ordinateur. L'outil évolue avec le terrain : on crée un prospect en collant un message WhatsApp, on choisit parmi cinq réponses prêtes, la relance se programme et un catalogue de services accélère le devis.",
          en: "GESCOM has been in use since November 2026, on phone and desktop. It evolves with real use: paste a WhatsApp message to create a lead, choose from five ready replies, schedule the follow-up, and use a service catalogue to speed up quotes.",
        },
      },
    ],
    features: [
      { fr: "Prospect rapide et messages WhatsApp prêts", en: "Quick leads and ready WhatsApp messages" },
      { fr: "Devis, pro-forma, factures et avoirs en PDF", en: "Quotes, pro-formas, invoices and credit notes as PDFs" },
      { fr: "Paiements, reçus et soldes par compte", en: "Payments, receipts and account balances" },
      { fr: "Projets et tableau de bord du mois", en: "Projects and monthly dashboard" },
    ],
    gallery: [
      { src: "/images/cases/gescom-1.webp", w: 1360, h: 850, title: { fr: "Tableau de bord", en: "Dashboard" } },
      { src: "/images/cases/gescom-2.webp", w: 1360, h: 850, title: { fr: "Messages WhatsApp prêts à envoyer", en: "Ready-to-send WhatsApp messages" } },
      { src: "/images/cases/gescom-3.webp", w: 1360, h: 850, title: { fr: "Facture d'acompte et paiement", en: "Deposit invoice and payment" } },
      { src: "/images/cases/gescom-4.webp", w: 1400, h: 896, title: { fr: "Sur téléphone : prospect rapide, WhatsApp, projet", en: "On phone: quick lead, WhatsApp, project" } },
    ],
  },
  aquapay: {
    tagline: { fr: "Payer l'eau que l'on consomme, depuis son téléphone.", en: "Pay for the water you use, from your phone." },
    facts: { role, year: "2026", status: { fr: "En test", en: "In testing" } },
    chapters: [
      {
        h: { fr: "Recharger son eau comme son crédit.", en: "Topping up water like phone credit." },
        p: {
          fr: "Avec un compteur prépayé, il faut acheter un code pour avoir de l'eau. AquaPay ramène cette démarche à trois étapes : choisir son compteur, payer, recevoir son code.",
          en: "With a prepaid meter, you buy a code to get water. AquaPay brings this down to three steps: choose the meter, pay, receive the code.",
        },
      },
      {
        h: { fr: "Montrer l'eau, pas seulement un montant.", en: "Show the water, not just an amount." },
        p: {
          fr: "Les mètres cubes parlent peu. Sur l'écran de recharge, un réservoir se remplit selon le volume acheté et donne la durée estimée.",
          en: "Cubic metres mean little to most people. On the top-up screen, a tank fills up with the volume purchased and shows how long it should last.",
        },
      },
      {
        h: { fr: "Dire clairement ce qui est estimé.", en: "Be clear about what is estimated." },
        p: {
          fr: "Les compteurs visés ne transmettent pas leur consommation. Plutôt que d'afficher un faux temps réel, l'application annonce une estimation, que l'on recale en recopiant le chiffre affiché sur le compteur.",
          en: "The target meters do not transmit consumption. Rather than showing fake real-time data, the app presents an estimate, which users adjust by copying the figure shown on the meter.",
        },
      },
      {
        h: { fr: "Aujourd'hui.", en: "Today." },
        p: {
          fr: "Le parcours complet a été testé sur un vrai téléphone, avec un paiement fictif : compte, compteur, paiement, code reçu. Il reste à brancher les vrais codes et à mettre le service en ligne.",
          en: "The full journey was tested on a real phone with a sandbox payment: account, meter, payment, code received. Connecting real codes and launching the service are still to come.",
        },
      },
    ],
    features: [
      { fr: "Recharge par Mobile Money en trois étapes", en: "Three-step Mobile Money top-up" },
      { fr: "Suivi des compteurs et historique", en: "Meter tracking and history" },
      { fr: "Demandes d'installation et de dépannage avec photo", en: "Installation and repair requests with photo" },
      { fr: "Français et anglais, consultation hors connexion", en: "French and English, offline viewing" },
    ],
    gallery: [
      { src: "/images/cases/aquapay-1.webp", w: 1400, h: 875, title: { fr: "Site, premier écran", en: "Website, first screen" } },
      { src: "/images/cases/aquapay-2.webp", w: 1400, h: 875, title: { fr: "Site, les avantages", en: "Website, the benefits" } },
    ],
  },
  "obraise": {
    tagline: { fr: "Le feu, la marmite, le goût.", en: "Fire, pot, flavour." },
    facts: { role: { fr: "Identité visuelle et design graphique", en: "Visual identity and graphic design" } },
    chapters: [
      { h: { fr: "Un logo qui sent la braise.", en: "A logo that smells of embers." }, p: { fr: "Le « O » du nom devient une marmite fumante, avec la flamme au centre. On comprend la cuisine avant même de lire « braisé ».", en: "The “O” in the name becomes a steaming pot with a flame at its centre. You understand the cooking before even reading the word." } },
      { h: { fr: "Des couleurs de cuisson.", en: "Cooking colours." }, p: { fr: "Rouge incandescent, orange vif, or lumineux, puis un noir profond et un blanc cassé : la palette suit la braise et fait ressortir les plats.", en: "Glowing red, bright orange and luminous gold, with deep black and off-white: the palette follows the embers and makes the dishes stand out." } },
      { h: { fr: "Une marque qui tient partout.", en: "A brand that works everywhere." }, p: { fr: "Le menu existe en version claire et en version sombre. La même identité se décline sur un dépliant trois volets, une carte des boissons, des sous-verres, des serviettes et un kakémono.", en: "The menu comes in a light and a dark version. The same identity extends to a tri-fold leaflet, a drinks menu, coasters, napkins and a roll-up." } },
    ],
    features: [
      { fr: "Logo et palette", en: "Logo and palette" },
      { fr: "Menus clair et sombre", en: "Light and dark menus" },
      { fr: "Dépliant et carte des boissons", en: "Leaflet and drinks menu" },
      { fr: "Kakémono et affiches", en: "Roll-up and posters" },
    ],
    gallery: ["/images/design/logos/26.webp", "/images/design/logos/21.webp", "/images/design/logos/22.webp", "/images/design/logos/23.webp", "/images/design/logos/20.webp", "/images/design/restauration/01.webp"],
  },
  "pkos": {
    tagline: { fr: "Bon, frais, généreux.", en: "Good, fresh, generous." },
    facts: { role: { fr: "Identité visuelle et design graphique", en: "Visual identity and graphic design" } },
    chapters: [
      { h: { fr: "Une mascotte que l'on retient.", en: "A mascot people remember." }, p: { fr: "Un coq, pouce levé, qui tient son sandwich : le logo dit le produit et la bonne humeur en une seule image.", en: "A rooster, thumb up, holding its sandwich: the logo shows the product and the cheerful mood in a single image." } },
      { h: { fr: "Deux couleurs, partout.", en: "Two colours, everywhere." }, p: { fr: "Le rouge bordeaux et le jaune doré passent du logo aux gobelets, aux tenues de l'équipe et au stand de vente.", en: "Burgundy red and golden yellow run from the logo to the cups, the team uniforms and the sales stand." } },
      { h: { fr: "Un lancement lisible.", en: "A clear launch." }, p: { fr: "L'affiche d'ouverture met un sandwich en vedette, affiche les prix en grand et présente les cinq variétés d'un seul coup d'œil.", en: "The opening poster features one sandwich, shows the prices large and presents the five varieties at a glance." } },
    ],
    features: [
      { fr: "Logo à mascotte", en: "Mascot logo" },
      { fr: "Gobelets et tenues", en: "Cups and uniforms" },
      { fr: "Stand de vente", en: "Sales stand" },
      { fr: "Affiche de lancement", en: "Launch poster" },
    ],
    gallery: ["/images/design/logos/32.webp", "/images/design/logos/33.webp", "/images/design/logos/29.webp", "/images/design/logos/28.webp", "/images/design/restauration/02.webp"],
  },
  "jid": {
    tagline: { fr: "Un congrès, une seule image, plusieurs publics.", en: "One congress, one look, several audiences." },
    facts: { role: { fr: "Design graphique", en: "Graphic design" }, year: "2025" },
    chapters: [
      { h: { fr: "Beaucoup d'informations, peu de temps.", en: "A lot of information, little time." }, p: { fr: "Chaque affiche d'atelier doit dire le thème, le public visé, l'animateur, la date, le lieu et le tarif. Le titre et la date dominent, le reste se lit ensuite par blocs.", en: "Each workshop poster must give the topic, audience, speaker, date, venue and fee. Title and date dominate; the rest reads in blocks." } },
      { h: { fr: "Une famille reconnaissable.", en: "A recognisable family." }, p: { fr: "La basilique de Yamoussoukro en tête, le vert et le bordeaux, la même loupe : forum, chirurgie et dermoscopie se distinguent sans quitter la charte.", en: "The Yamoussoukro basilica at the top, green and burgundy, the same magnifying glass: forum, surgery and dermoscopy differ without leaving the visual system." } },
      { h: { fr: "De l'annonce au merci.", en: "From announcement to thank-you." }, p: { fr: "La même identité accompagne le programme, le photocall et le visuel de remerciement aux participants.", en: "The same identity carries through to the programme, the photo wall and the thank-you visual for participants." } },
    ],
    features: [
      { fr: "Affiches des ateliers", en: "Workshop posters" },
      { fr: "Programme", en: "Programme" },
      { fr: "Photocall", en: "Photo wall" },
      { fr: "Visuel de remerciement", en: "Thank-you visual" },
    ],
    gallery: ["/images/design/medical/05.webp", "/images/design/medical/09.webp", "/images/design/medical/04.webp", "/images/design/medical/08.webp", "/images/design/medical/03.webp", "/images/design/photocalls/01.webp"],
  },
  "ong-aicha": {
    tagline: { fr: "Informer, rassurer, donner envie d'agir.", en: "Inform, reassure, inspire action." },
    facts: { role: { fr: "Design graphique, site et réseaux sociaux (bénévolat)", en: "Graphic design, website and social media (volunteer)" }, year: "2021 – 2026", status: { fr: "En ligne", en: "Live" } },
    chapters: [
      { h: { fr: "Des causes différentes, une seule voix.", en: "Different causes, one voice." }, p: { fr: "Santé, école, Ramadan, dons : l'ONG parle à des publics variés. Chaque campagne a sa couleur, rose pour Octobre Rose, bleu pour Novembre Bleu, vert pour la rentrée, avec le même logo et le même ton.", en: "Health, school, Ramadan, donations: the NGO speaks to varied audiences. Each campaign has its colour, pink for Pink October, blue for Blue November, green for back to school, with the same logo and tone." } },
      { h: { fr: "Expliquer en quelques images.", en: "Explaining in a few images." }, p: { fr: "Les carrousels avancent étape par étape : un constat, une solution, un impact, puis une façon simple d'aider.", en: "The carousels move step by step: the situation, a solution, the impact, then a simple way to help." } },
      { h: { fr: "Un site pour donner en confiance.", en: "A website to give with confidence." }, p: { fr: "Le site existe en français, anglais et arabe, avec dons en ligne et parrainage. Un espace d'administration permet de modifier les contenus sans développeur.", en: "The website exists in French, English and Arabic, with online donations and sponsorship. An admin area allows content updates without a developer." } },
    ],
    features: [
      { fr: "Campagnes de sensibilisation", en: "Awareness campaigns" },
      { fr: "Carrousels pour les réseaux", en: "Social media carousels" },
      { fr: "Vidéos et supports imprimés", en: "Videos and print" },
      { fr: "Site en trois langues", en: "Three-language website" },
    ],
    impact: [
      { n: "710", l: { fr: "familles et personnes aidées pendant le Ramadan 2025", en: "families and people helped during Ramadan 2025" } },
      { n: "160", l: { fr: "enfants équipés pour la rentrée 2025", en: "children equipped for the 2025 school year" } },
      { n: "500+", l: { fr: "femmes dépistées à Grand-Bassam en 2023", en: "women screened in Grand-Bassam in 2023" } },
    ],
    gallery: ["/images/design/carrousels/01.webp", "/images/design/carrousels/08.webp", "/images/design/carrousels/02.webp", "/images/design/carrousels/03.webp", "/images/design/organisations/06.webp", "/images/design/photocalls/02.webp"],
  },
  "ivert": {
    tagline: { fr: "Une photo, un premier avis, sans réseau.", en: "One photo, a first opinion, no network." },
    facts: { role: { fr: "Conception, design et développement assisté par l'IA", en: "Concept, design and AI-assisted development" }, year: "2026", status: { fr: "En développement", en: "In development" } },
    chapters: [
      { h: { fr: "La maladie n'attend pas le réseau.", en: "Disease does not wait for a signal." }, p: { fr: "Dans une plantation, la connexion manque souvent au moment où l'on remarque une tache sur une cabosse. Le modèle d'IA est donc installé dans le téléphone : la photo est analysée sur place.", en: "On a farm, there is often no connection when you notice a spot on a pod. So the AI model lives on the phone: the photo is analysed on the spot." } },
      { h: { fr: "Savoir dire « je ne sais pas ».", en: "Knowing how to say “I don't know”." }, p: { fr: "Une IA peut se tromper avec assurance. L'application écarte les photos qui ne ressemblent pas à la culture, au lieu de donner une réponse au hasard.", en: "An AI can be confidently wrong. The app rejects photos that do not look like the crop instead of giving a random answer." } },
      { h: { fr: "Aider, sans remplacer l'expert.", en: "Helping without replacing the expert." }, p: { fr: "L'application s'élargit à la prévention : risque météo, tournée de dix arbres repères, carte des foyers et bibliothèque des maladies. Les fiches doivent être validées par un agronome avant diffusion : l'outil oriente, le spécialiste décide.", en: "The app now covers prevention: weather risk, a ten-tree check, an outbreak map and a disease library. The sheets must be validated by an agronomist before release: the tool guides, the specialist decides." } },
    ],
    features: [
      { fr: "Reconnaissance par photo, hors ligne", en: "Offline photo recognition" },
      { fr: "Cacao et anacarde", en: "Cocoa and cashew" },
      { fr: "Bibliothèque des maladies et carnet de santé", en: "Disease library and health log" },
      { fr: "Risque météo, tournée et carte", en: "Weather risk, tree check and map" },
    ],
    gallery: [
      { src: "/images/cases/ivert-4.webp", w: 1400, h: 875, title: { fr: "Diagnostic réel sur téléphone : rouille rouge de l'anacarde (photos : CCMT, Ghana, CC BY 4.0)", en: "Real diagnosis on a phone: cashew red rust (photos: CCMT, Ghana, CC BY 4.0)" } },
      { src: "/images/cases/ivert-2.webp", w: 1400, h: 774, title: { fr: "Scan, maladies et fiche détaillée (photo : CCMT, Ghana, CC BY 4.0)", en: "Scan, diseases and detailed sheet (photo: CCMT, Ghana, CC BY 4.0)" } },
      { src: "/images/cases/ivert-3.webp", w: 1400, h: 774, title: { fr: "Accueil météo, prévention et carte (© MapTiler, © OpenStreetMap)", en: "Weather home, prevention and map (© MapTiler, © OpenStreetMap)" } },
    ],
  },
  "ardoize": {
    tagline: { fr: "Ton argent, au clair.", en: "Your money, made clear." },
    facts: { role: { fr: "Conception, design et développement assisté par l'IA", en: "Concept, design and AI-assisted development" }, year: "2026", status: { fr: "En développement, essais sur téléphone", en: "In development, tested on a phone" } },
    chapters: [
      { h: { fr: "Le cahier ne dit pas tout.", en: "The notebook does not tell everything." }, p: { fr: "Dans une boutique de quartier, les dettes sont notées dans un cahier. Il ne rappelle pas qui relancer et ne dit pas ce que chaque produit rapporte. Ardoize réunit la caisse, le stock et les dettes.", en: "In a neighbourhood shop, debts are written in a notebook. It does not say who to remind or what each product earns. Ardoize brings the till, the stock and the debts together." } },
      { h: { fr: "Plus rapide que le stylo.", en: "Faster than a pen." }, p: { fr: "Si noter une vente prend trop de temps, le boutiquier revient au cahier. L'écran de caisse part donc des produits les plus vendus : une vente se fait en 4 touches, 2,2 secondes lors de l'essai sur un Samsung S21 sans réseau.", en: "If recording a sale takes too long, the shopkeeper goes back to the notebook. So the till starts with best-selling products: a sale takes 4 taps, 2.2 seconds when tested offline on a Samsung S21." } },
      { h: { fr: "Une erreur se corrige, elle ne s'efface pas.", en: "A mistake is corrected, never erased." }, p: { fr: "Une vente annulée reste visible, barrée, avec son heure. Le produit revient en stock. Le client qui discute sa dette peut voir le détail, jour par jour.", en: "A cancelled sale stays visible, struck through, with its time. The product goes back in stock. A customer who questions a debt can see it day by day." } },
    ],
    features: [
      { fr: "Caisse, scan et ventes du jour", en: "Till, scanning and daily sales" },
      { fr: "Dettes, échéances et relances WhatsApp", en: "Debts, due dates and WhatsApp reminders" },
      { fr: "Stock, pertes et alertes", en: "Stock, losses and alerts" },
      { fr: "Français et arabe, hors ligne", en: "French and Arabic, offline" },
    ],
    gallery: [
      { src: "/images/cases/ardoize-1.webp", w: 1400, h: 875, title: { fr: "Caisse, ventes du jour et vente annulée (données d'essai)", en: "Till, daily sales and cancelled sale (test data)" } },
      { src: "/images/cases/ardoize-2.webp", w: 1400, h: 875, title: { fr: "Clients, fiche et reprise du cahier (données d'essai)", en: "Customers, record and notebook import (test data)" } },
    ],
  },
  "prixci": {
    tagline: { fr: "Savoir combien payer avant d'aller au marché.", en: "Know what to pay before going to market." },
    facts: { role: { fr: "Conception, design et développement assisté par l'IA", en: "Concept, design and AI-assisted development" }, year: "2026", status: { fr: "En développement", en: "In development" } },
    chapters: [
      { h: { fr: "Une application vide ne sert à rien.", en: "An empty app is useless." }, p: { fr: "Les applications participatives démarrent sans contenu. PrixCI embarque donc des prix de référence : elle est utile avant le premier signalement.", en: "Crowd-sourced apps start empty. So PrixCI ships with reference prices: it is useful before the first report." } },
      { h: { fr: "Faire confiance, mais vérifier.", en: "Trust, but verify." }, p: { fr: "Un signalement isolé peut être faux. Un prix devient visible après confirmation par plusieurs personnes, et une information contestée est masquée.", en: "A single report can be wrong. A price becomes visible after several people confirm it, and disputed information is hidden." } },
      { h: { fr: "Sans compte, sans connexion.", en: "No account, no connection." }, p: { fr: "Les prix restent consultables hors ligne. L'utilisateur reçoit un pseudonyme : il n'a pas à donner son identité pour aider les autres.", en: "Prices remain available offline. Users get a pseudonym: they do not need to share their identity to help others." } },
    ],
    features: [
      { fr: "Prix de l'alimentation et du transport", en: "Food and transport prices" },
      { fr: "Liste de courses et commerces proches", en: "Shopping list and nearby shops" },
      { fr: "Signalement et confirmation des prix", en: "Price reporting and confirmation" },
      { fr: "Consultation hors ligne", en: "Offline access" },
    ],
  },
  "kerya": {
    tagline: { fr: "Apprendre à parler à l'IA, en pratiquant.", en: "Learning to talk to AI by doing." },
    facts: { role: { fr: "Conception, design et développement assisté par l'IA", en: "Concept, design and AI-assisted development" }, status: { fr: "En ligne", en: "Live" } },
    chapters: [
      { h: { fr: "Lire ne suffit pas.", en: "Reading is not enough." }, p: { fr: "On n'apprend pas à écrire une bonne consigne en lisant une définition. Chaque notion mène à un exercice, corrigé par l'IA.", en: "You do not learn to write a good prompt by reading a definition. Each concept leads to an exercise, graded by AI." } },
      { h: { fr: "Un chemin, du débutant à l'avancé.", en: "A path from beginner to advanced." }, p: { fr: "Neuf modules se suivent, des bases jusqu'à l'audit et à la sécurité des prompts, avec un projet final.", en: "Nine modules follow one another, from the basics to auditing and securing prompts, with a final project." } },
      { h: { fr: "Garder le fil.", en: "Keeping track." }, p: { fr: "Tableau de bord, glossaire et certificat accompagnent l'apprenant, qui voit toujours où il en est.", en: "A dashboard, glossary and certificate support the learner, who always knows where they stand." } },
    ],
    features: [
      { fr: "9 modules", en: "9 modules" },
      { fr: "Environ 12 heures de contenu", en: "About 12 hours of content" },
      { fr: "Exercices corrigés par l'IA", en: "AI-graded exercises" },
      { fr: "Glossaire et certificat", en: "Glossary and certificate" },
    ],
    gallery: [
      { src: "/images/cases/kerya-1.webp", w: 1400, h: 875, title: { fr: "Accueil de la formation", en: "Course home" } },
      { src: "/images/cases/kerya-2.webp", w: 1400, h: 875, title: { fr: "Modules et évaluation par l'IA", en: "Modules and AI assessment" } },
    ],
  },
  "coupure-af": {
    tagline: { fr: "Voir les coupures, agir plus vite.", en: "See outages, act faster." },
    facts: { role: { fr: "Design UI/UX", en: "UI/UX design" }, status: { fr: "Maquette", en: "Design" } },
    chapters: [
      { h: { fr: "Trop de signalements, pas assez de clarté.", en: "Too many reports, not enough clarity." }, p: { fr: "Une équipe qui reçoit des signalements de coupures doit savoir lequel traiter. Le tableau les réunit avec leur statut, visible par sa couleur.", en: "A team receiving outage reports must know which to handle. The table brings them together with a colour-coded status." } },
      { h: { fr: "Une décision par écran.", en: "One decision per screen." }, p: { fr: "Le détail s'ouvre à côté de la liste. Deux actions ressortent : prendre en charge, puis résoudre.", en: "Details open next to the list. Two actions stand out: assign, then resolve." } },
    ],
    features: [
      { fr: "Liste et détail côte à côte", en: "List and detail side by side" },
      { fr: "Statuts par couleur", en: "Colour-coded statuses" },
      { fr: "Prise en charge et résolution", en: "Assignment and resolution" },
      { fr: "Maquette Figma", en: "Figma design" },
    ],
    gallery: [
      { src: "/images/cases/coupure-af-1.webp", w: 1400, h: 1187, title: { fr: "Tableau de bord (données fictives)", en: "Dashboard (sample data)" } },
      { src: "/images/cases/coupure-af-2.webp", w: 1400, h: 1041, title: { fr: "Signalements et détail (données fictives)", en: "Reports and detail (sample data)" } },
      { src: "/images/cases/coupure-af-3.webp", w: 1400, h: 1076, title: { fr: "Opérations de terrain (données fictives)", en: "Field operations (sample data)" } },
    ],
  },
  "verdi": {
    tagline: { fr: "Frais, naturel, local.", en: "Fresh, natural, local." },
    facts: { role: { fr: "Identité visuelle", en: "Visual identity" }, year: "2026" },
    chapters: [
      { h: { fr: "Un nom qui dit le vert.", en: "A name that says green." }, p: { fr: "« Verdi » évoque le vert en italien. Pour ce restaurant-café végétarien, la couleur porte donc l'idée avant même le menu.", en: "“Verdi” evokes green in Italian. For this vegetarian café-restaurant, the colour carries the idea before the menu does." } },
      { h: { fr: "Une tasse sur le « i ».", en: "A cup on the “i”." }, p: { fr: "Le logo reste typographique et fort. Une petite tasse de café remplace le point : on comprend le lieu sans alourdir le nom.", en: "The logo stays typographic and strong. A small coffee cup replaces the dot: you understand the place without weighing down the name." } },
      { h: { fr: "Une règle pour chaque usage.", en: "A rule for every use." }, p: { fr: "La charte fixe la construction du logo, ses versions, la palette et les typographies, puis montre la marque sur une devanture, des tabliers, un gobelet et des textiles.", en: "The guidelines set the logo construction, versions, palette and typography, then show the brand on a storefront, aprons, a cup and apparel." } },
    ],
    features: [
      { fr: "Logo et versions", en: "Logo and versions" },
      { fr: "Palette et typographies", en: "Palette and typography" },
      { fr: "Icônes", en: "Icons" },
      { fr: "Mises en situation", en: "Mockups" },
    ],
  },
  "novembre-bleu": {
    tagline: { fr: "Briser le silence en une minute.", en: "Breaking the silence in one minute." },
    facts: { role: { fr: "Motion design et montage", en: "Motion design and editing" }, year: "2026" },
    chapters: [
      { h: { fr: "Un sujet que l'on évite.", en: "A subject people avoid." }, p: { fr: "Le cancer de la prostate reste tabou. Le film s'appuie sur des visages et des regards, filmés de près : on s'arrête, puis on écoute.", en: "Prostate cancer remains taboo. The film relies on faces and gazes, shot up close: you stop, then you listen." } },
      { h: { fr: "Trois signes, pas plus.", en: "Three signs, no more." }, p: { fr: "En une minute, trop d'informations se perdent. Le film garde trois signes d'alerte et une seule action : consulter.", en: "In one minute, too much information gets lost. The film keeps three warning signs and one action: see a doctor." } },
      { h: { fr: "Parler aussi aux proches.", en: "Speaking to loved ones too." }, p: { fr: "Un homme consulte plus facilement quand on l'encourage. La fin s'adresse donc aussi à sa famille.", en: "A man is more likely to see a doctor when encouraged. So the ending also speaks to his family." } },
    ],
    features: [
      { fr: "Film d'une minute", en: "One-minute film" },
      { fr: "Script et montage", en: "Script and editing" },
      { fr: "Titres animés", en: "Animated titles" },
      { fr: "Version pour les réseaux", en: "Social media version" },
    ],
    gallery: [
      { src: "/images/cases/novembre-bleu-1.webp", w: 960, h: 540, title: { fr: "Les premiers signes", en: "The first signs" } },
      { src: "/images/cases/novembre-bleu-2.webp", w: 960, h: 540, title: { fr: "Le signal d'alerte", en: "The warning sign" } },
    ],
  },
  "octobre-rose": {
    tagline: { fr: "Une campagne douce pour un sujet grave.", en: "A gentle campaign for a serious subject." },
    facts: { role: { fr: "Motion design et montage", en: "Motion design and editing" }, year: "2026" },
    chapters: [
      { h: { fr: "Rassurer avant d'informer.", en: "Reassure before informing." }, p: { fr: "Parler du cancer du sein peut faire peur. Le film choisit l'illustration, le rose et des personnages en pagne, dans un décor familier.", en: "Talking about breast cancer can be frightening. The film uses illustration, pink tones and characters in wax print, in a familiar setting." } },
      { h: { fr: "Se reconnaître.", en: "Seeing yourself." }, p: { fr: "Plusieurs femmes avancent ensemble vers le centre de santé : le dépistage devient un geste que l'on fait à plusieurs.", en: "Several women walk together to the health centre: screening becomes something you do together." } },
    ],
    features: [
      { fr: "Film illustré", en: "Illustrated film" },
      { fr: "Motion design", en: "Motion design" },
      { fr: "Titres animés", en: "Animated titles" },
      { fr: "Campagne Octobre Rose", en: "Pink October campaign" },
    ],
    gallery: [
      { src: "/images/cases/octobre-rose-1.webp", w: 960, h: 540, title: { fr: "Le titre", en: "The title" } },
      { src: "/images/cases/octobre-rose-2.webp", w: 960, h: 540, title: { fr: "Les partenaires", en: "The partners" } },
    ],
  },
  "civart": {
    tagline: { fr: "Montrer le studio en mouvement.", en: "Showing the studio in motion." },
    facts: { role: { fr: "Motion design et montage", en: "Motion design and editing" } },
    chapters: [
      { h: { fr: "Dire beaucoup, vite.", en: "Saying a lot, fast." }, p: { fr: "Le film présente les métiers du studio comme des cartes numérotées : chacune a son titre, sa phrase et ses exemples.", en: "The film presents the studio's crafts as numbered cards: each has its title, line and examples." } },
      { h: { fr: "Des images plutôt que des promesses.", en: "Images rather than promises." }, p: { fr: "Les vraies réalisations défilent à côté du texte. Le spectateur voit le travail au moment où on lui en parle.", en: "Real work plays next to the text. The viewer sees the work as it is described." } },
    ],
    features: [
      { fr: "Film du studio", en: "Studio film" },
      { fr: "Motion design", en: "Motion design" },
      { fr: "Identité violette et or", en: "Purple and gold identity" },
      { fr: "Titres animés", en: "Animated titles" },
    ],
    gallery: [
      { src: "/images/cases/civart-1.webp", w: 960, h: 540, title: { fr: "Motion design", en: "Motion design" } },
      { src: "/images/cases/civart-2.webp", w: 960, h: 540, title: { fr: "Extrait La Minute Rose", en: "La Minute Rose excerpt" } },
      { src: "/images/cases/civart-3.webp", w: 960, h: 540, title: { fr: "Design graphique", en: "Graphic design" } },
    ],
  },
};

// Preuve propre à chaque projet : un fait vérifiable, jamais un résultat commercial inventé.
export const proofs = {
  "markodience": { n: { fr: "En ligne", en: "Live" }, l: { fr: "et ouvert à l'inscription, formule gratuite comprise", en: "and open for sign-up, including a free plan" } },
  "gescom": { n: { fr: "3 jours", en: "3 days" }, l: { fr: "entre le premier code (9 nov. 2026) et la mise en service (11 nov.)", en: "from first code (9 Nov 2026) to going live (11 Nov)" } },
  "aquapay": { n: { fr: "1 parcours", en: "1 journey" }, l: { fr: "complet testé sur un vrai téléphone, avec paiement fictif", en: "full journey tested on a real phone with a sandbox payment" } },
  "ong-aicha": { n: { fr: "3 langues", en: "3 languages" }, l: { fr: "français, anglais et arabe, lu de droite à gauche", en: "French, English and Arabic, read right to left" } },
  "ivert": { n: { fr: "95 %", en: "95%" }, l: { fr: "de bonnes réponses sur 1 016 photos de test d'anacarde (86 % sur le cacao)", en: "correct answers on 1,016 cashew test photos (86% on cocoa)" } },
  "ardoize": { n: { fr: "2,2 s", en: "2.2 s" }, l: { fr: "pour enregistrer une vente, sans réseau, sur un Samsung S21", en: "to record a sale, offline, on a Samsung S21" } },
  "kerya": { n: { fr: "9 modules", en: "9 modules" }, l: { fr: "environ 12 heures de formation en ligne", en: "about 12 hours of online training" } },
  "obraise": { n: { fr: "9 supports", en: "9 pieces" }, l: { fr: "menu, dépliant, sous-verres, kakémono, tenues…", en: "menu, leaflet, coasters, roll-up, uniforms…" } },
  "jid": { n: { fr: "10 visuels", en: "10 visuals" }, l: { fr: "pour une seule édition du congrès", en: "for a single edition of the congress" } },
};

// Projets les plus aboutis, affichés en premier ; les autres suivent.
export const chosen = ["markodience", "obraise", "gescom", "novembre-bleu", "ong-aicha", "aquapay", "ivert", "ardoize", "pkos", "jid", "prixci", "octobre-rose", "kerya", "coupure-af", "verdi", "civart"];
export const showcase = ["markodience", "pkos", "gescom", "novembre-bleu"];

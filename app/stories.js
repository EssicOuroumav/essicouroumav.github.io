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
          fr: "GESCOM est en service depuis novembre 2026, sur téléphone et ordinateur. L'outil continue d'évoluer avec le terrain : on peut maintenant créer un prospect en collant simplement un message WhatsApp.",
          en: "GESCOM has been in use since November 2026, on phone and desktop. It keeps evolving with real use: a lead can now be created simply by pasting a WhatsApp message.",
        },
      },
    ],
    features: [
      { fr: "Contacts, relances et parcours client", en: "Contacts, follow-ups and sales pipeline" },
      { fr: "Devis, pro-forma, factures et avoirs en PDF", en: "Quotes, pro-formas, invoices and credit notes as PDFs" },
      { fr: "Paiements, reçus et soldes par compte", en: "Payments, receipts and account balances" },
      { fr: "Projets et tableau de bord du mois", en: "Projects and monthly dashboard" },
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
};

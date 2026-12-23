// Contenu du portfolio. Chaque texte a sa version française (fr) et anglaise (en).
// Ajouter un projet = ajouter une entrée dans `projects` (image dans public/images/projects/).

export const SITE_URL = "https://essicouroumav.github.io";

export const profile = {
  name: "Cisse Vamourou",
  title: { fr: "Designer & créateur de produits digitaux", en: "Designer & creator of digital products" },
  email: "vamourou.ciisse@gmail.com",
  // Deux numéros, chacun avec son libellé. Le premier (personnel) sert aux boutons de devis.
  phones: [
    { number: "+2250777543648", display: "+225 07 77 54 36 48", label: { fr: "Personnel", en: "Personal" } },
    { number: "+2250710571670", display: "+225 07 10 57 16 70", label: { fr: "Civ'Art", en: "Civ'Art" } },
  ],
  cv: "/cv/cv-cisse-vamourou.pdf",
  vcard: "/contact/cisse-vamourou.vcf",
  civart: "https://linktr.ee/civart.ci",
  behance: "https://www.behance.net/essicouroumav",
  linkedin: "https://www.linkedin.com/in/cisse-vamourou-a5a689132/",
  photo: "/images/cisse-avatar.jpg",
  experienceYears: 3,
};
export const waLink = (phone) => `https://wa.me/${phone.number.slice(1)}`;
// Numéro personnel : boutons « Devis gratuit » et « Envoyer sur WhatsApp » (comportement inchangé).
profile.whatsapp = waLink(profile.phones[0]);
profile.tel = `tel:${profile.phones[0].number}`;

// Filtres de la grille de projets, dans l'ordre d'affichage.
export const categories = ["web", "uiux", "motion", "branding", "print"];
// Les trois offres, et les catégories qu'elles regroupent.
export const offers = { brand: ["branding", "print"], product: ["web", "uiux"], motion: ["motion"] };
export const offerOf = (category) => Object.keys(offers).find((o) => offers[o].includes(category));

// Les trois offres de l'accueil (« Mes trois offres ») : titre, texte, image et liens.
export const offerCards = [
  {
    h: { fr: "La marque", en: "The brand" },
    p: { fr: "Vous lancez une activité, ou votre image ne vous ressemble plus. Vous repartez avec un logo, une charte et vos supports imprimés.", en: "You are launching a business, or your image no longer fits. You get a logo, guidelines and your printed materials." },
    img: "/images/projects/skill-design.jpg",
    links: [["/design-graphique/", { fr: "Voir les visuels", en: "See the visuals" }], ["/projets/#brand", { fr: "Voir les identités", en: "See the identities" }]],
  },
  {
    h: { fr: "Le produit", en: "The product" },
    p: { fr: "Vous voulez vendre, informer ou gérer en ligne. Vous repartez avec un site ou une application, conçu, développé et mis en ligne.", en: "You want to sell, inform or manage online. You get a website or app, designed, built and launched." },
    img: "/images/projects/aquapay-app.jpg",
    links: [["/projets/#product", { fr: "Voir les produits", en: "See the products" }], ["/projets/markodience/", { fr: "Exemple : Markodience", en: "Example: Markodience" }]],
  },
  {
    h: { fr: "Le mouvement", en: "The motion" },
    p: { fr: "Vous avez un message à faire passer sur les réseaux. Vous repartez avec un film, un motion design ou une série de carrousels.", en: "You have a message to share on social media. You get a film, a motion design piece or a carousel series." },
    img: "/images/projects/skill-social.jpg",
    links: [["/projets/#motion", { fr: "Voir les vidéos", en: "See the videos" }], ["/design-graphique/#carrousels", { fr: "Voir les carrousels", en: "See the carousels" }]],
  },
];

// visual : "browser" = capture de site dans un cadre de navigateur ; "image" = visuel plein cadre ;
// "brand" = logo sur fond de couleur ; "video" = boucle muette (video + poster dans public/videos/).
// kind : nature du projet en quelques mots, affichée sous son nom sur les cartes.
// featured : affiché dans l'index de l'accueil.
const MEGA = "https://mega.nz/folder/raAhBDbS#qW3neTURkLv3MXl07_U2Hw";

const motion = (key, kind, title, client, fr, en, featured = false) => ({
  key,
  kind,
  title,
  client,
  category: "motion",
  visual: "video",
  featured,
  video: `/videos/${key}.mp4`,
  poster: `/videos/${key}.jpg`,
  tags: ["Motion design", "DaVinci Resolve"],
  desc: { fr, en },
  links: { video: MEGA },
});

export const projects = [
  {
    key: "markodience",
    kind: { fr: "Plateforme pour community managers", en: "Platform for community managers" },
    title: "Markodience",
    client: "SaaS",
    category: "web",
    visual: "image",
    featured: true,
    image: "/images/projects/markodience-site.jpg",
    logo: "/images/logos/markodience.png",
    tags: ["Next.js", "Supabase", "Vercel"],
    desc: {
      fr: "Plateforme pour community managers : stratégie de marque, ligne éditoriale, audit et reporting assistés par l'IA.",
      en: "Platform for community managers: brand strategy, editorial planning, audits and reporting assisted by AI.",
    },
    links: { site: "https://markodience.vercel.app", github: "https://github.com/EssicOuroumav/Markodience" },
  },
  {
    key: "gescom",
    kind: { fr: "Logiciel de gestion d'un studio", en: "Studio management software" },
    title: "GESCOM",
    client: "Civ'Art",
    category: "web",
    visual: "image",
    featured: true,
    image: "/images/projects/gescom.jpg",
    tags: ["Next.js", "Supabase", "PWA hors ligne"],
    desc: {
      fr: "Le CRM de Civ'Art réunit contacts et parcours client, devis, factures, paiements et projets, sur ordinateur et téléphone, avec ou sans connexion.",
      en: "Civ'Art's CRM brings together contacts and sales pipeline, quotes, invoices, payments and projects, on desktop and phone, with or without a connection.",
    },
    demo: true,
    links: {},
  },
  {
    key: "aquapay",
    kind: { fr: "Recharge d'eau prépayée", en: "Prepaid water top-up" },
    title: "AquaPay",
    client: { fr: "Eau prépayée", en: "Prepaid water" },
    category: "web",
    visual: "image",
    featured: true,
    image: "/images/projects/aquapay-app.jpg",
    logo: "/images/logos/aquapay.png",
    tags: ["React Native", "Expo", "Next.js", "Supabase"],
    desc: {
      fr: "Application mobile de recharge des compteurs d'eau prépayés : paiement Mobile Money, code de recharge, suivi des compteurs et demandes d'installation, avec son site web.",
      en: "Mobile app to top up prepaid water meters: Mobile Money payment, top-up code, meter tracking and installation requests, plus its website.",
    },
    links: {},
  },
  {
    key: "aquapay-web",
    kind: { fr: "Site et espace client", en: "Website and customer area" },
    title: { fr: "AquaPay, site web", en: "AquaPay website" },
    client: { fr: "Eau prépayée", en: "Prepaid water" },
    category: "web",
    visual: "image",
    image: "/images/projects/aquapay-site.jpg",
    logo: "/images/logos/aquapay.png",
    tags: ["Next.js", "Supabase", "Mobile Money"],
    desc: {
      fr: "Site d'AquaPay : fonctionnement de la recharge en 3 étapes, demande d'installation d'un compteur et espace client.",
      en: "AquaPay website: how top-ups work in 3 steps, meter installation requests and a customer area.",
    },
    links: {},
  },
  {
    key: "coupure-af",
    kind: { fr: "Suivi des coupures d'électricité", en: "Power outage tracking" },
    title: "Coupure AF",
    client: "Dashboard",
    category: "uiux",
    visual: "image",
    featured: true,
    image: "/images/projects/coupure-af.jpg",
    tags: ["Figma", "Dashboard", "UI"],
    desc: {
      fr: "Tableau de bord de signalement des coupures d'électricité : suivi des signalements citoyens, prise en charge et résolution.",
      en: "Power outage reporting dashboard: tracking citizen reports, assignment and resolution.",
    },
    links: { figma: "https://www.figma.com/design/3hiEXTUINIDBVY7tBaggld/Projet-nike?node-id=1104-532" },
  },
  motion("novembre-bleu", { fr: "Campagne de santé en vidéo", en: "Health campaign on video" }, "Novembre Bleu", "ONG AICHA", "Campagne de sensibilisation au dépistage du cancer de la prostate pour Novembre Bleu : signes d'alerte, consultation, mobilisation des hommes.", "Prostate cancer screening awareness campaign for Blue November: warning signs, seeing a doctor, getting men involved.", true),
  motion("octobre-rose", { fr: "Film pour Octobre Rose", en: "Pink October film" }, "La Minute Rose", "ONG AICHA", "Film de sensibilisation au dépistage du cancer du sein pour Octobre Rose.", "Breast cancer screening awareness film for Pink October.", true),
  {
    key: "ivert",
    kind: { fr: "Diagnostic des maladies du cacao", en: "Cocoa disease diagnosis" },
    title: "IVERT",
    client: "Agritech",
    category: "web",
    visual: "image",
    featured: true,
    image: "/images/projects/ivert-cacao.jpg",
    logo: "/images/logos/ivert.png",
    tags: ["Flutter", "TensorFlow Lite", "Figma"],
    desc: {
      fr: "Aide au diagnostic par IA, sans connexion, des maladies du cacao et de l'anacarde à partir d'une photo.",
      en: "Offline AI-assisted diagnosis of cocoa and cashew diseases from a single photo.",
    },
    links: { github: "https://github.com/EssicOuroumav/ivert", figma: "https://www.figma.com/design/RvoSoU2NLOxhpIU01OkVSc/IVERT?node-id=84-2" },
  },
  {
    key: "ardoize",
    kind: { fr: "Caisse et carnet de dettes", en: "Shop till and credit book" },
    title: "Ardoize",
    client: { fr: "Caisse de boutique", en: "Shop till" },
    category: "web",
    visual: "image",
    featured: true,
    image: "/images/projects/ardoize.jpg",
    tags: ["Flutter", "SQLite", "Supabase"],
    desc: {
      fr: "Application Android pour les boutiquiers d'Abidjan : caisse, stock et carnet de dettes, même sans réseau, en français et en arabe.",
      en: "Android app for Abidjan shopkeepers: till, stock and credit book, even offline, in French and Arabic.",
    },
    links: {},
  },
  {
    key: "obraise",
    kind: { fr: "Identité d'un restaurant", en: "Restaurant identity" },
    title: "O'Braisé chez Camara",
    client: "Restaurant",
    category: "branding",
    visual: "image",
    featured: true,
    image: "/images/projects/obraise.jpg",
    tags: ["Identité visuelle", "Logo"],
    desc: {
      fr: "Identité visuelle d'un restaurant de braisés : logo, sous-bocks, gobelets et supports.",
      en: "Visual identity for a grill restaurant: logo, coasters, cups and brand materials.",
    },
    links: { behance: "https://www.behance.net/gallery/256437501/IDENTITE-VISUELLE-0BRAISE-CHEZ-CAMARA" },
  },
  motion("civart", { fr: "Film de présentation du studio", en: "Studio showreel" }, "Civ'Art Studio", "Civ'Art", "Film de présentation du studio : motion design, vidéo et identité.", "Studio showreel: motion design, video and identity.", true),
  {
    key: "ong-aicha",
    kind: { fr: "Site associatif en trois langues", en: "Non-profit site in three languages" },
    title: "ONG AICHA",
    client: "ONG",
    category: "web",
    visual: "image",
    featured: true,
    image: "/images/projects/ong-aicha-site.jpg",
    logo: "/images/logos/ong-aicha.png",
    tags: ["Next.js", "Prisma", "FR / EN / AR"],
    desc: {
      fr: "Site associatif trilingue avec dons en ligne, parrainage et espace d'administration.",
      en: "Trilingual non-profit website with online donations, sponsorship and an admin area.",
    },
    links: { site: "https://ong-aicha-site.vercel.app", github: "https://github.com/EssicOuroumav/ong-aicha-site" },
  },
  {
    key: "verdi",
    kind: { fr: "Charte d'un restaurant-café", en: "Café-restaurant guidelines" },
    title: "VERDI",
    client: { fr: "Restaurant-café", en: "Café-restaurant" },
    category: "branding",
    visual: "image",
    featured: true,
    image: "/images/projects/verdi.jpg",
    tags: ["Brand guidelines", "Identité"],
    desc: {
      fr: "Charte graphique et identité visuelle de VERDI, restaurant-café végétarien : logo, couleurs, typographies, icônes et mises en situation.",
      en: "Brand guidelines and visual identity for VERDI, a vegetarian café-restaurant: logo, colours, typography, icons and mockups.",
    },
    links: { behance: "https://www.behance.net/gallery/240415357/VERDI-Brand-Guidelines-Visual-Identity" },
  },
  {
    key: "kerya",
    kind: { fr: "Plateforme de formation en ligne", en: "Online training platform" },
    title: "Kerya",
    client: "EdTech",
    category: "web",
    visual: "image",
    image: "/images/projects/kerya-site.jpg",
    tags: [{ fr: "Formation en ligne", en: "Online training" }, "Prompt Engineering", "Vercel"],
    desc: {
      fr: "Plateforme de formation au Prompt Engineering : 9 modules, environ 12 h de contenu, exercices corrigés par l'IA.",
      en: "Prompt Engineering training platform: 9 modules, about 12 hours of content, AI-graded exercises.",
    },
    links: { site: "https://kerya.vercel.app" },
  },
  {
    key: "ivert-dechets",
    kind: { fr: "Application de tri des déchets", en: "Waste sorting app" },
    title: "IVERT Recyclage",
    client: "GreenTech",
    category: "uiux",
    visual: "image",
    image: "/images/projects/ivert-dechets.jpg",
    tags: ["Figma", "Application mobile"],
    desc: {
      fr: "Application écologique de tri et de collecte des déchets : carte des points de collecte, QR code de dépôt, points et récompenses.",
      en: "Eco app for sorting and collecting waste: collection-point map, drop-off QR code, points and rewards.",
    },
    links: { figma: "https://www.figma.com/design/n0cWGXthMHX2YFNGH3yFyA/IVERT?node-id=0-1" },
  },
  {
    key: "essic-fitness",
    kind: { fr: "Site de coaching sportif", en: "Fitness coaching site" },
    title: "Essic Fitness+",
    client: "Sport",
    category: "uiux",
    visual: "image",
    image: "/images/projects/essic-fitness.jpg",
    tags: ["UI/UX", "Figma", "E-commerce"],
    desc: {
      fr: "Coaching personnalisé et vente de matériel de sport : site, boutique et espace adhérent.",
      en: "Personal coaching and sports equipment store: website, shop and member area.",
    },
    links: {
      figma: "https://www.figma.com/design/zAypvjRI3DhfEbd4LmLmIH/Essic-Fitness--?node-id=0-1",
      behance: "https://www.behance.net/gallery/248433957/Refonte-Apple-Fitness-Essic-Fitness",
    },
  },
  {
    key: "prixci",
    kind: { fr: "Prix des denrées et transports", en: "Food and transport prices" },
    title: "PrixCI",
    client: "Civic tech",
    category: "web",
    visual: "image",
    image: "/images/projects/prixci-app.jpg",
    tint: "#1D6B3C",
    logo: "/images/logos/prixci.png",
    tags: ["React Native", "Expo", "Supabase"],
    desc: {
      fr: "Application mobile citoyenne pour consulter et signaler les prix des denrées et des transports à Abidjan, même hors ligne.",
      en: "Civic mobile app to check and report food and transport prices in Abidjan, even offline.",
    },
    links: { github: "https://github.com/EssicOuroumav/prixci" },
  },
  {
    key: "kateni",
    kind: { fr: "Analyse de données sportives", en: "Sports data analysis" },
    title: "Kateni",
    client: "Data",
    category: "web",
    visual: "image",
    image: "/images/projects/kateni.jpg",
    tint: "#A3111B",
    logo: "/images/logos/kateni.png",
    tags: ["Python", { fr: "Analyse de données", en: "Data analysis" }, "Data visualisation"],
    desc: {
      fr: "Projet d'analyse de données sportives : collecte et nettoyage de statistiques de football, visualisation et modèles statistiques, en Python avec Streamlit.",
      en: "Sports data analysis project: collecting and cleaning football statistics, visualisation and statistical models, in Python with Streamlit.",
    },
    links: { github: "https://github.com/EssicOuroumav/kateni" },
  },
  motion("vague-rose", { fr: "Campagne vidéo de prévention", en: "Prevention video campaign" }, "Vague Rose", "ONG AICHA", "Campagne vidéo Octobre Rose : « Femmes, prenez soin de vous ».", "Pink October video campaign: \"Women, take care of yourselves\"."),
  motion("spot-depigmentation", { fr: "Spot de sensibilisation", en: "Awareness spot" }, "Spot dépigmentation", "ONG AICHA", "Spot de sensibilisation aux risques de la dépigmentation de la peau.", "Awareness spot on the risks of skin bleaching."),
  motion("ong-aicha-don", { fr: "Vidéo pour les dons en ligne", en: "Online donations video" }, "Faire un don", "ONG AICHA", "Vidéo de promotion du don en ligne sur le site de l'ONG.", "Promo video for online donations on the NGO website."),
  motion("nova-dermax-nouvel-an", { fr: "Vidéo promotionnelle", en: "Promotional video" }, "Promo Nouvel An", "Nova Dermax", "Vidéo promotionnelle des offres du Nouvel An de Nova Dermax, centre de soins esthétiques.", "New Year offers promo video for Nova Dermax, an aesthetic care centre."),
  motion("nova-dermax-services", { fr: "Vidéo de présentation des soins", en: "Treatments showcase video" }, "Nos soins", "Nova Dermax", "Présentation vidéo des soins esthétiques de Nova Dermax.", "Video showcase of Nova Dermax aesthetic treatments."),
  motion("gomycode", { fr: "Vidéo de présentation", en: "Showcase video" }, "GOMYCODE", "GOMYCODE", "Vidéo de présentation des formations GOMYCODE.", "Video showcasing GOMYCODE's training programs."),
  motion("odc-portail", { fr: "Motion design, projet personnel", en: "Motion design, personal project" }, "Portail ODC", { fr: "Projet personnel", en: "Personal project" }, "Motion design de présentation du portail de formations Orange Digital Center.", "Motion design presenting the Orange Digital Center training portal."),
  motion("mtn-skills-academy", { fr: "Motion design, projet personnel", en: "Motion design, personal project" }, "MTN Skills Academy", { fr: "Projet personnel", en: "Personal project" }, "Motion design de présentation des cours gratuits de MTN Skills Academy.", "Motion design presenting MTN Skills Academy's free courses."),
  motion("adyen", { fr: "Motion design, projet personnel", en: "Motion design, personal project" }, "Adyen", { fr: "Projet personnel", en: "Personal project" }, "Motion design de présentation d'une plateforme de paiements.", "Motion design presenting a payments platform."),
  {
    key: "versatile-branding",
    kind: { fr: "Système visuel d'un centre de soins", en: "Care centre visual system" },
    title: "Versatile Branding",
    client: "Nova Dermax",
    category: "branding",
    visual: "image",
    image: "/images/projects/versatile-branding.jpg",
    tags: ["Branding", "Système visuel"],
    desc: {
      fr: "Branding de Nova Dermax, centre de services esthétiques : un cadre graphique commun décliné sur tous ses supports.",
      en: "Branding for Nova Dermax, an aesthetic services centre: one shared visual framework across all its materials.",
    },
    links: { behance: "https://www.behance.net/gallery/247505103/Versatile-Branding-The-Power-of-a-Shared-Framework" },
  },
  {
    key: "beauty-shop",
    kind: { fr: "Packaging de cosmétiques", en: "Cosmetics packaging" },
    title: "The Beauty Shop",
    client: "Cosmétique",
    category: "branding",
    visual: "image",
    image: "/images/projects/beauty-shop.jpg",
    tags: ["Packaging", "Branding"],
    desc: {
      fr: "Commande client : identité et packaging d'une gamme de cosmétiques.",
      en: "Client commission: identity and packaging for a cosmetics range.",
    },
    links: { behance: "https://www.behance.net/gallery/240166029/The-Beauty-Shop-Cosmetics" },
  },
  {
    key: "ekm",
    kind: { fr: "Campagne d'une marque de parfums", en: "Fragrance brand campaign" },
    title: "EKM Senteurs de Luxe",
    client: "Parfumerie",
    category: "print",
    visual: "image",
    image: "/images/projects/ekm.jpg",
    tags: ["Flyers", "Campagne"],
    desc: {
      fr: "Visuels de campagne et flyers promotionnels pour une marque de parfums.",
      en: "Campaign visuals and promotional flyers for a fragrance brand.",
    },
    links: { behance: "https://www.behance.net/gallery/240455241/EKM-Senteurs-de-Luxe" },
  },
  {
    key: "pkos",
    kind: { fr: "Identité d'une sandwicherie", en: "Sandwich shop identity" },
    title: "P'KOS Sandwich",
    client: "Restaurant",
    category: "branding",
    visual: "image",
    image: "/images/projects/pkos.jpg",
    tags: ["Identité visuelle", "Logo", "Textile"],
    desc: {
      fr: "Identité visuelle d'une sandwicherie : logo à mascotte, emballages, tenues, stand et affiche de lancement.",
      en: "Visual identity for a sandwich shop: mascot logo, packaging, uniforms, stand and launch poster.",
    },
    links: {},
  },
  {
    key: "jid",
    kind: { fr: "Affiches et programme d'un congrès", en: "Congress posters and programme" },
    title: { fr: "Congrès JID 2025", en: "JID 2025 congress" },
    client: { fr: "Congrès de dermatologie", en: "Dermatology congress" },
    category: "print",
    visual: "image",
    image: "/images/projects/jid.jpg",
    tags: ["Affiches", "Programme", "Photocall"],
    desc: {
      fr: "Communication visuelle d'un congrès de dermatologie : affiches des ateliers, programme, photocall et remerciements.",
      en: "Visual communication for a dermatology congress: workshop posters, programme, photo wall and thank-you visual.",
    },
    links: {},
  },
  {
    key: "print-medical",
    kind: { fr: "Affiches et supports imprimés", en: "Posters and print materials" },
    title: { fr: "Formations médicales", en: "Medical training" },
    client: "Santé",
    category: "print",
    visual: "image",
    image: "/images/projects/print-medical.jpg",
    tags: ["Affiches", "Print"],
    desc: {
      fr: "Collection d'affiches et de supports pour des ateliers de formation médicale.",
      en: "A collection of posters and materials for medical training workshops.",
    },
    links: { behance: "https://www.behance.net/gallery/240209603/Collection-de-Supports-Print-Formations-Mdicales" },
  },
  {
    key: "covers",
    kind: { fr: "Couvertures d'e-books", en: "E-book covers" },
    title: "Modern Covers",
    client: "Édition",
    category: "print",
    visual: "image",
    image: "/images/projects/covers.jpg",
    tags: ["Couvertures", "E-books"],
    desc: {
      fr: "Modèles de couvertures d'e-books pour produits numériques.",
      en: "E-book cover templates for digital products.",
    },
    links: { behance: "https://www.behance.net/gallery/251970933/Modern-Cover-Design-Collection" },
  },
];

export const tools = [
  { key: "figma", name: "Figma", logo: "/images/tools/figma.png", desc: { fr: "Maquettes UI/UX et prototypes", en: "UI/UX mockups and prototypes" } },
  { key: "photoshop", name: "Photoshop", logo: "/images/tools/photoshop.png", desc: { fr: "Retouche photo et visuels publicitaires", en: "Photo retouching and ad visuals" } },
  { key: "aftereffects", name: "After Effects", logo: "/images/tools/after-effects.png", desc: { fr: "Animation et motion design", en: "Animation and motion design" } },
  { key: "davinciresolve", name: "DaVinci Resolve", logo: "/images/tools/davinci-resolve.png", desc: { fr: "Montage, étalonnage et motion", en: "Editing, grading and motion" } },
  { key: "capcut", name: "CapCut", logo: "/images/tools/capcut.png", desc: { fr: "Vidéos courtes pour les réseaux", en: "Short-form social videos" } },
  { key: "affinitydesigner", name: "Affinity Designer", logo: "/images/tools/affinity-designer.png", desc: { fr: "Logos et identités visuelles", en: "Logos and visual identities" } },
  { key: "flutter", name: "Flutter", logo: "/images/tools/flutter.png", desc: { fr: "Applications mobiles multiplateformes", en: "Cross-platform mobile apps" } },
  { key: "meta", name: "Meta Ads", logo: "/images/tools/meta-ads.png", desc: { fr: "Campagnes Facebook et Instagram", en: "Facebook and Instagram campaigns" } },
];

export const journey = [
  {
    when: { fr: "Aujourd'hui", en: "Present" },
    title: { fr: "Fondateur de Civ'Art", en: "Founder of Civ'Art" },
    place: { fr: "Studio créatif, Port-Bouët (Abidjan)", en: "Creative studio, Port-Bouët (Abidjan)" },
    desc: {
      fr: "Identités visuelles, sites, vidéos et gestion des réseaux sociaux pour des marques, des ONG et des entrepreneurs (Nova Dermax, O'Braisé chez Camara, ONG AICHA…), avec GESCOM, l'outil de gestion du studio.",
      en: "Visual identities, websites, videos and social media management for brands, NGOs and entrepreneurs (Nova Dermax, O'Braisé chez Camara, ONG AICHA…), with GESCOM, the studio's management tool.",
    },
  },
  {
    when: { fr: "2021 – aujourd'hui", en: "2021 – present" },
    title: { fr: "Designer graphique & Community Manager", en: "Graphic Designer & Community Manager" },
    place: { fr: "ONG AICHA, Port-Bouët (bénévolat)", en: "ONG AICHA, Port-Bouët (volunteer)" },
    desc: {
      fr: "Vidéos, affiches et carrousels pour les campagnes de sensibilisation et de collecte de fonds, gestion des communautés Facebook et Instagram, rapports de performance.",
      en: "Videos, posters and carousels for awareness and fundraising campaigns, Facebook and Instagram community management, performance reports.",
    },
  },
  {
    when: { fr: "Fév. – avr. 2023", en: "Feb. – Apr. 2023" },
    title: { fr: "Assistant Community Manager", en: "Assistant Community Manager" },
    place: { fr: "Web Services, Yopougon", en: "Web Services, Yopougon" },
    desc: {
      fr: "Promotion de l'image de marque, création et fidélisation de communautés, analyse des audiences et veille de l'e-réputation.",
      en: "Brand promotion, community building and retention, audience analysis and e-reputation monitoring.",
    },
  },
  {
    when: { fr: "Projets", en: "Projects" },
    title: { fr: "Kerya et Wina Services", en: "Kerya and Wina Services" },
    place: { fr: "Plateforme de formation (Kerya) · programme de coaching (Wina Services)", en: "Training platform (Kerya) · coaching program (Wina Services)" },
    desc: {
      fr: "Conception d'une plateforme de formation au Prompt Engineering, et supports de branding personnel et contenus pédagogiques pour un programme de coaching en 6 modules.",
      en: "Built a Prompt Engineering training platform, and created personal branding materials and course content for a 6-module coaching program.",
    },
  },
  {
    when: { fr: "2020 – 2022", en: "2020 – 2022" },
    title: { fr: "BTS Gestion Commerciale", en: "BTS in Business Management" },
    place: { fr: "CBCG CI", en: "CBCG CI" },
    desc: { fr: "", en: "" },
  },
];

export const certifications = [
  { fr: "Marketing Digital, Orange Digital Center / Coursera", en: "Digital Marketing, Orange Digital Center / Coursera" },
  { fr: "Intelligence Artificielle, Orange Digital Center / Coursera", en: "Artificial Intelligence, Orange Digital Center / Coursera" },
  { fr: "Appliquer l'IA : analyser les avis des clients, Cybastion IT Academy", en: "Applied AI: analysing customer reviews, Cybastion IT Academy" },
  { fr: "Informatique & équipements mobiles, Cisco Networking Academy", en: "IT & mobile devices, Cisco Networking Academy" },
];

// Récit des projets phares sur leur page détail : le défi, la réponse, le résultat.
// Textes rédigés d'après les projets eux-mêmes, à faire valider par le propriétaire.

// Page du studio Civ'Art et ses pages de services : textes et données structurées.
// Aucun prix publié (choix du propriétaire, 2026-12-31) : le devis se demande sur WhatsApp.
import { SITE_URL, profile } from "./data.js";

export const studio = {
  works: { fr: "Voir les réalisations", en: "See our work" },
  h1: { fr: "Civ'Art, studio de design à Abidjan", en: "Civ'Art, design studio in Abidjan" },
  kicker: { fr: "Le studio", en: "The studio" },
  // Phrase d'identité : la même, mot pour mot, sur la fiche Google et les réseaux.
  identity: {
    fr: "Civ'Art est un studio de design graphique, motion design et community management à Abidjan.",
    en: "Civ'Art is a graphic design, motion design and community management studio in Abidjan.",
  },
  intro: {
    fr: "Fondé par Cisse Vamourou et basé à Port-Bouët, le studio travaille à distance avec des commerçants, des restaurants, des petites et moyennes entreprises, des ONG et des organisateurs d'événements dans toute la Côte d'Ivoire. Vous avez un seul interlocuteur, du logo au site web.",
    en: "Founded by Cisse Vamourou and based in Port-Bouët, the studio works remotely with shopkeepers, restaurants, small and medium businesses, NGOs and event organisers across Côte d'Ivoire. You deal with one person, from the logo to the website.",
  },
  servicesH: { fr: "Nos services", en: "Our services" },
  filmsH: { fr: "Vidéo et motion design", en: "Video and motion design" },
  packsH: { fr: "Les packs", en: "Packs" },
  faqH: { fr: "Questions fréquentes", en: "Frequently asked questions" },
  itemsH: { fr: "Ce que nous faisons", en: "What we do" },
  examplesH: { fr: "Exemples de réalisations", en: "Examples of work" },
  otherH: { fr: "Les autres services", en: "Other services" },
  see: { fr: "Voir le service", en: "See the service" },
  back: { fr: "Tous les services Civ'Art", en: "All Civ'Art services" },
  quote: { fr: "Devis gratuit sur WhatsApp", en: "Free quote on WhatsApp" },
  msg: { fr: "Bonjour Civ'Art, je souhaite un devis gratuit pour : {s}. Voici mon projet : ", en: "Hello Civ'Art, I would like a free quote for: {s}. Here is my project: " },
  allSubject: { fr: "ma communication", en: "my communication" },
};

// Vidéos faites pour des clients ; les essais personnels restent dans la page Projets.
export const films = ["novembre-bleu", "octobre-rose", "nova-dermax-services", "vague-rose", "nova-dermax-nouvel-an", "spot-depigmentation", "ong-aicha-don"];

export const services = [
  {
    slug: "logo-identite-visuelle",
    title: { fr: "Logo et identité visuelle", en: "Logo and visual identity" },
    h1: { fr: "Création de logo et d'identité visuelle à Abidjan", en: "Logo and visual identity design in Abidjan" },
    meta: "Création de logo, identité visuelle, charte graphique, affiches et flyers à Abidjan. Le studio Civ'Art travaille avec commerces, restaurants et PME. Devis gratuit.",
    lead: {
      fr: "Un logo seul, ou une identité visuelle complète avec les couleurs, les polices et les déclinaisons pour tous vos supports. Vous validez chaque étape avant la livraison.",
      en: "A logo on its own, or a full visual identity with colours, fonts and variations for all your materials. You approve each stage before delivery.",
    },
    ideal: { fr: "Pour un lancement d'activité, une nouvelle boutique, un événement ou une image à renouveler.", en: "For a new business, a new shop, an event or an image that needs renewing." },
    items: [
      [{ fr: "Logo seul", en: "Logo only" }, { fr: "Un logo unique pour votre activité, livré en PNG, JPG et PDF.", en: "A unique logo for your business, delivered as PNG, JPG and PDF." }],
      [{ fr: "Identité visuelle", en: "Visual identity" }, { fr: "Logo, couleurs, polices et déclinaisons pour tous vos supports.", en: "Logo, colours, fonts and variations for all your materials." }],
      [{ fr: "Charte graphique", en: "Brand guidelines" }, { fr: "Le guide d'utilisation de votre identité : règles, couleurs, exemples.", en: "The guide to using your identity: rules, colours, examples." }],
      [{ fr: "Affiche, flyer, carte de visite, menu", en: "Poster, flyer, business card, menu" }, { fr: "La conception de vos supports, imprimés ou numériques.", en: "Design of your materials, for print or digital use." }],
    ],
    examples: ["obraise", "verdi", "pkos"],
    faq: [
      [{ fr: "Quelle est la différence entre un logo et une identité visuelle ?", en: "What is the difference between a logo and a visual identity?" }, { fr: "Le logo est le signe de votre activité. L'identité visuelle ajoute les couleurs, les polices et les déclinaisons, pour que vos affiches, vos réseaux et vos emballages se ressemblent.", en: "The logo is the mark of your business. The visual identity adds colours, fonts and variations, so your posters, social media and packaging look like one brand." }],
      [{ fr: "Quels fichiers vais-je recevoir ?", en: "Which files will I receive?" }, { fr: "JPG et PNG pour les réseaux sociaux, PDF en haute qualité pour l'impression.", en: "JPG and PNG for social media, high-quality PDF for print." }],
    ],
  },
  {
    slug: "reseaux-sociaux",
    title: { fr: "Gestion des réseaux sociaux", en: "Social media management" },
    h1: { fr: "Community manager à Abidjan : gestion de vos réseaux sociaux", en: "Community manager in Abidjan: social media management" },
    meta: "Community manager à Abidjan : création et gestion de vos pages Facebook, Instagram, TikTok et WhatsApp, visuels et vidéos. Studio Civ'Art, devis gratuit.",
    lead: {
      fr: "Nous créons vos pages, publions vos contenus, rédigeons les textes et animons vos comptes. L'accompagnement complet ajoute la stratégie, les visuels et les vidéos.",
      en: "We set up your pages, publish your content, write the copy and run your accounts. Full support adds strategy, visuals and videos.",
    },
    ideal: { fr: "Pour les commerces, restaurants et PME qui veulent être visibles et recevoir des demandes de clients.", en: "For shops, restaurants and SMEs that want to be seen and receive customer enquiries." },
    items: [
      [{ fr: "Création des comptes", en: "Account set-up" }, { fr: "Vos pages prêtes à l'emploi : photo, couverture, biographie et boutons de contact.", en: "Your pages ready to use: photo, cover, bio and contact buttons." }],
      [{ fr: "Gestion des comptes", en: "Account management" }, { fr: "Publication de vos contenus, rédaction des textes, animation de vos pages.", en: "Publishing your content, writing copy, running your pages." }],
      [{ fr: "Accompagnement complet", en: "Full support" }, { fr: "Stratégie, visuels, vidéos et gestion de vos pages.", en: "Strategy, visuals, videos and page management." }],
      [{ fr: "Plan de croissance", en: "Growth plan" }, { fr: "De l'audit à la vente, étape par étape, que vous partiez de zéro ou que vos pages ne vendent pas encore.", en: "From audit to sale, step by step, whether you start from zero or your pages do not sell yet." }],
    ],
    examples: ["ekm", "jid", "ong-aicha"],
    faq: [
      [{ fr: "Sur quels réseaux travaillez-vous ?", en: "Which networks do you work on?" }, { fr: "Facebook, Instagram, TikTok et WhatsApp.", en: "Facebook, Instagram, TikTok and WhatsApp." }],
      [{ fr: "Pouvez-vous tout gérer à ma place ?", en: "Can you handle everything for me?" }, { fr: "Oui, avec l'accompagnement complet : nous créons et nous publions. Rien n'est publié sans votre accord.", en: "Yes, with full support: we create and publish. Nothing goes out without your approval." }],
    ],
  },
  {
    slug: "video-motion-design",
    title: { fr: "Vidéo et motion design", en: "Video and motion design" },
    h1: { fr: "Vidéo animée et motion design à Abidjan", en: "Animated video and motion design in Abidjan" },
    meta: "Vidéos animées, publicités pour Facebook, Instagram et TikTok, logo animé : le motion design de Civ'Art à Abidjan. Devis gratuit sur WhatsApp.",
    lead: {
      fr: "Une vidéo animée présente votre activité en quelques secondes. Dites-nous ce que vous voulez montrer et vous recevez un devis gratuit.",
      en: "An animated video presents your business in a few seconds. Tell us what you want to show and you receive a free quote.",
    },
    ideal: { fr: "Pour un lancement de produit, une promotion, une campagne de sensibilisation ou un événement.", en: "For a product launch, a promotion, an awareness campaign or an event." },
    items: [
      [{ fr: "Vidéo de présentation", en: "Presentation video" }, { fr: "Votre entreprise et vos services, présentés de façon dynamique.", en: "Your company and services, presented in motion." }],
      [{ fr: "Publicité animée", en: "Animated ad" }, { fr: "Vidéo courte pour Facebook, Instagram, TikTok ou un statut WhatsApp.", en: "Short video for Facebook, Instagram, TikTok or a WhatsApp status." }],
      [{ fr: "Logo animé", en: "Animated logo" }, { fr: "Votre logo en mouvement, en ouverture de vos vidéos.", en: "Your logo in motion, to open your videos." }],
    ],
    examples: ["novembre-bleu", "nova-dermax-services", "civart"],
    faq: [
      [{ fr: "De quoi dépend le devis d'une vidéo ?", en: "What does a video quote depend on?" }, { fr: "De sa durée. Le devis est gratuit et vous le recevez avant de payer quoi que ce soit.", en: "On its length. The quote is free and you receive it before paying anything." }],
      [{ fr: "Dans quel format la vidéo est-elle livrée ?", en: "What format is the video delivered in?" }, { fr: "En MP4, prête à publier sur vos réseaux.", en: "As an MP4, ready to publish on your networks." }],
    ],
  },
  {
    slug: "site-web",
    title: { fr: "Site web et application", en: "Website and app" },
    h1: { fr: "Création de site web à Abidjan", en: "Website design in Abidjan" },
    meta: "Création de site web à Abidjan : site vitrine adapté aux téléphones, avec bouton WhatsApp. Logiciel et application mobile sur mesure. Civ'Art, devis gratuit.",
    lead: {
      fr: "Un site vitrine professionnel, adapté aux téléphones, avec un bouton WhatsApp pour que vos visiteurs vous écrivent directement. Aussi des logiciels et des applications sur mesure.",
      en: "A professional showcase website that adapts to phones, with a WhatsApp button so visitors can write to you directly. Also custom software and apps.",
    },
    ideal: { fr: "Pour être trouvé sur Internet, présenter vos services ou simplifier votre gestion.", en: "To be found online, present your services or simplify how you run things." },
    items: [
      [{ fr: "Site web", en: "Website" }, { fr: "Site vitrine professionnel, adapté aux téléphones, avec bouton WhatsApp.", en: "Professional showcase site, phone-friendly, with a WhatsApp button." }],
      [{ fr: "Logiciel sur mesure", en: "Custom software" }, { fr: "Stock, caisse, facturation ou réservations, selon vos besoins.", en: "Stock, till, invoicing or bookings, to suit your needs." }],
      [{ fr: "Application mobile", en: "Mobile app" }, { fr: "Votre application Android ou iOS sur mesure.", en: "Your own custom Android or iOS app." }],
    ],
    examples: ["ong-aicha", "gescom", "aquapay-web"],
    faq: [
      [{ fr: "De quoi dépend le devis ?", en: "What does the quote depend on?" }, { fr: "Du nombre de pages et des fonctions demandées. Vous connaissez le montant exact avant de commencer.", en: "On the number of pages and features. You know the exact amount before we start." }],
      [{ fr: "Le site fonctionne-t-il sur téléphone ?", en: "Does the site work on phones?" }, { fr: "Oui. Chaque site est conçu pour les téléphones, avec un bouton WhatsApp.", en: "Yes. Every site is designed for phones, with a WhatsApp button." }],
    ],
  },
];

export const packs = [
  [{ fr: "Pack Lancement", en: "Launch pack" }, { fr: "Logo, carte de visite et 4 visuels pour les réseaux sociaux.", en: "Logo, business card and 4 social media visuals." }],
  [{ fr: "Pack Restaurant", en: "Restaurant pack" }, { fr: "Photos de plats prêtes pour Glovo et Yango, et bannière de la boutique.", en: "Dish photos ready for Glovo and Yango, plus the store banner." }],
];

export const faq = [
  [{ fr: "Que fait Civ'Art ?", en: "What does Civ'Art do?" }, { fr: "Des logos et identités visuelles, des affiches et flyers, des vidéos animées, la gestion de réseaux sociaux, des sites web et des applications.", en: "Logos and visual identities, posters and flyers, animated videos, social media management, websites and apps." }],
  [{ fr: "Où se trouve Civ'Art ?", en: "Where is Civ'Art?" }, { fr: "Le studio est basé à Port-Bouët, à Abidjan. Il travaille à distance dans toute la Côte d'Ivoire : tout se fait par WhatsApp, appel ou visio.", en: "The studio is based in Port-Bouët, Abidjan. It works remotely across Côte d'Ivoire: everything happens by WhatsApp, phone or video call." }],
  [{ fr: "Comment se passe le paiement ?", en: "How does payment work?" }, { fr: "50 % d'acompte au démarrage et 50 % à la livraison, par Wave ou Mobile Money.", en: "50% deposit at the start and 50% on delivery, by Wave or Mobile Money." }],
  [{ fr: "Puis-je demander des modifications ?", en: "Can I ask for changes?" }, { fr: "Oui, 2 séries de retouches sont comprises. Vous validez chaque création avant la livraison finale.", en: "Yes, 2 rounds of changes are included. You approve each piece before final delivery." }],
  [{ fr: "Combien de temps faut-il ?", en: "How long does it take?" }, { fr: "Cela dépend du projet et de la vitesse de vos retours. Donnez-nous votre date sur WhatsApp : nous vous disons si elle est tenable avant l'acompte.", en: "It depends on the project and how quickly you reply. Tell us your date on WhatsApp: we say whether it is realistic before you pay the deposit." }],
  [{ fr: "Comment demander un devis ?", en: "How do I ask for a quote?" }, { fr: "Écrivez sur WhatsApp au numéro Civ'Art, décrivez votre activité et votre besoin. Le devis est gratuit.", en: "Write to the Civ'Art number on WhatsApp and describe your business and your need. The quote is free." }],
];

export const serviceBySlug = (slug) => services.find((s) => s.slug === slug);

// Données structurées : elles répètent ce que la page affiche, rien de plus.
const URL_CIVART = `${SITE_URL}/civart/`;
const crumbs = (list) => ({ "@type": "BreadcrumbList", itemListElement: list.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });
const offer = ([name, description]) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name: name.fr, description: description.fr },
});

export const studioJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#civart`,
      name: "Civ'Art",
      description: studio.identity.fr,
      url: URL_CIVART,
      logo: `${SITE_URL}/images/civart-logo.jpg`,
      image: `${SITE_URL}/images/civart-logo.jpg`,
      telephone: profile.phones[1].number,
      address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressRegion: "Port-Bouët", addressCountry: "CI" },
      areaServed: { "@type": "Country", name: "Côte d'Ivoire" },
      founder: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: profile.name },
      sameAs: profile.civartSocial,
      hasOfferCatalog: { "@type": "OfferCatalog", name: studio.servicesH.fr, itemListElement: services.flatMap((s) => s.items.map(offer)) },
    },
    crumbs([["Accueil", `${SITE_URL}/`], ["Civ'Art", URL_CIVART]]),
  ],
};

export const serviceJsonLd = (s) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", name: s.h1.fr, description: s.lead.fr, url: `${URL_CIVART}${s.slug}/`, provider: { "@type": "ProfessionalService", "@id": `${SITE_URL}/#civart`, name: "Civ'Art" }, areaServed: { "@type": "Country", name: "Côte d'Ivoire" }, offers: s.items.map(offer) },
    crumbs([["Accueil", `${SITE_URL}/`], ["Civ'Art", URL_CIVART], [s.title.fr, `${URL_CIVART}${s.slug}/`]]),
  ],
});

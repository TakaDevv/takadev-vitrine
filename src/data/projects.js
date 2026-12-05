// src/data/projects.js
// Chaque entrée est tirée du contenu réel du dépôt correspondant (README et code).
// "images" : captures d'écran réelles, prises en local sur l'application lancée avec ses données
// de démonstration (public/projects/<dossier>/). "image" reprend la première pour les cartes.
// Chaque projet a sa page de détail : /realisations/<id>.

function shots(folder, captions) {
  return captions.map((caption, index) => ({
    src: `/projects/${folder}/${index + 1}.webp`,
    caption,
  }));
}

export const projects = [
  {
    id: "blednex",
    name: "BLEDNEX",
    type: "Prototype web (MVP)",
    tagline: "Le réseau professionnel et le marketplace B2B de l’écosystème algérien.",
    description:
      "Plateforme entrepreneuriale pour le marché algérien qui réunit PME, grossistes, usines, startups, freelances et étudiants autour d'un réseau social professionnel, d'un marketplace B2B, d'un job board et d'une messagerie. Inclut un KYC simplifié, des demandes de devis (RFQ), des abonnements simulés et une console d'administration.",
    context: [
      "BLEDNEX rassemble au même endroit des acteurs qui se trouvent aujourd’hui sur des canaux dispersés : PME, grossistes, usines, artisans, grands groupes, freelances et étudiants.",
      "Chaque profil dispose de son espace : publier des produits avec des prix par palier de volume, recevoir des demandes de devis, poster des missions, candidater ou animer son réseau. Un parcours de vérification (KYC) attribue un badge aux entreprises validées.",
    ],
    audience: "PME, grossistes, usines, artisans, grands groupes, freelances et étudiants",
    spaces: [
      { name: "Entreprises", text: "Catalogue produits, prix par volume, demandes de devis reçues, offres de mission." },
      { name: "Talents", text: "Profil, compétences et portfolio, candidatures aux missions, mise en avant du CV." },
      { name: "Administration", text: "Utilisateurs, validation KYC, modération des produits et publications, abonnements." },
    ],
    features: [
      "Moteur de recherche global : entreprises, produits, fournisseurs, talents et missions",
      "Marketplace B2B avec filtres par catégorie, wilaya, prix et entreprise vérifiée",
      "Prix dégressifs par palier de quantité",
      "Demandes de devis (RFQ) : envoi, réception, proposition, acceptation ou refus",
      "Fil d’actualité professionnel : publications, likes, commentaires, sauvegardes, signalements",
      "Job board : publication de missions, candidatures et suivi des statuts",
      "Messagerie entre membres",
      "KYC simplifié : dépôt du document, examen, validation et badge « Vérifié »",
      "Formules d’abonnement Gratuit, Silver, Diamond B2B et Corporate",
      "Interface en plusieurs langues et thème sombre",
    ],
    technologies: ["Flask", "SQLite", "Flask-SQLAlchemy", "Flask-Login", "Bootstrap 5", "JavaScript"],
    limits:
      "Prototype de démonstration : vérification OTP, paiements des abonnements et messagerie temps réel sont simulés.",
    images: shots("blednex", [
      "Accueil : une recherche unique pour entreprises, produits, talents et missions",
      "Marketplace B2B avec filtres par catégorie, wilaya et prix",
      "Fiche produit avec prix par palier de volume",
      "Réseau professionnel : publications et réactions",
      "Missions et talents publiés par les entreprises",
      "Tableau de bord d’une PME",
      "Formules d’abonnement",
      "Console d’administration",
    ]),
  },
  {
    id: "eventdone",
    name: "EventDone",
    type: "Prototype web",
    tagline: "Organiser un événement d’entreprise et réserver ses prestataires au même endroit.",
    description:
      "Plateforme qui met en relation des entreprises et des fournisseurs de services événementiels (salles, traiteurs, décoration, photographie, audiovisuel, équipements). Trois espaces (entreprise, fournisseur, administrateur), workflow de réservation, messagerie, évaluations, notifications et paiement simulé.",
    context: [
      "Organiser un séminaire ou une conférence demande de coordonner plusieurs prestataires : salle, traiteur, sonorisation, photographe… EventDone centralise ce travail.",
      "L’entreprise crée son événement, suit ses tâches et documents, trouve les prestataires adaptés à son budget et réserve. Le fournisseur gère ses services et traite les demandes. Chaque réservation suit un cycle clair, avec une notification à chaque étape.",
    ],
    audience: "Entreprises et institutions, prestataires événementiels",
    spaces: [
      { name: "Entreprise", text: "Événements, tâches et documents, recherche de prestataires, réservations, messagerie, avis." },
      { name: "Fournisseur", text: "Catalogue de services, activation, traitement des demandes, historique." },
      { name: "Administration", text: "Utilisateurs, supervision des réservations et services, litiges, statistiques." },
    ],
    features: [
      "Création et suivi d’événements avec tâches, documents et rappels",
      "Recherche de prestataires par catégorie et budget",
      "Recommandations de catégories de prestataires selon le type d’événement",
      "Cycle de réservation : en attente, confirmée, en cours, terminée, annulée ou refusée",
      "Notifications automatiques à chaque changement de statut",
      "Messagerie entre entreprise et fournisseur",
      "Évaluations des prestataires",
      "Gestion des litiges par l’administrateur",
      "API REST : services, fournisseurs, événements, réservations, messages",
    ],
    technologies: ["Flask", "SQLite", "Bootstrap 5", "JavaScript"],
    limits: "Prototype : le paiement est simulé et la messagerie se met à jour au rechargement de la page.",
    images: shots("eventdone", [
      "Tableau de bord de l’espace entreprise",
      "Fiche d’un événement : tâches, réservations et rappels",
      "Recherche de prestataires par catégorie et budget",
      "Suivi des réservations et de leur statut",
      "Tableau de bord d’un fournisseur",
      "Catalogue de services du fournisseur",
      "Tableau de bord administrateur",
    ]),
  },
  {
    id: "airpass",
    name: "AIRPASS",
    type: "Prototype web (version web)",
    tagline: "La billetterie de stade, du choix du siège au billet avec QR Code.",
    description:
      "Prototype de billetterie intelligente pour les stades : choix d'un événement, plan de sièges interactif, paiement simulé, génération du billet avec QR Code et attribution de parking, téléchargement en PDF. Face ID et NFC sont simulés. Dashboard administrateur pour gérer stades, événements, places et billets.",
    context: [
      "AIRPASS reprend tout le parcours d’un supporter : trouver un match, choisir sa place sur un plan de sièges, payer, puis recevoir un billet avec QR Code et une place de parking attribuée.",
      "Côté organisateur, un tableau de bord gère les stades, les matchs, les places une à une et les billets vendus. Les contrôles d’accès par reconnaissance faciale et NFC sont présentés sous forme de simulation.",
    ],
    audience: "Supporters et organisateurs de matchs",
    spaces: [
      { name: "Supporter", text: "Recherche de matchs, réservation sur plan, billets, téléchargement PDF, notifications." },
      { name: "Administration", text: "Statistiques, utilisateurs, stades, événements, places, billets et parkings." },
    ],
    features: [
      "Recherche de matchs et de stades",
      "Plan de sièges interactif avec places disponibles et réservées",
      "Billet généré automatiquement avec QR Code et place de parking",
      "Téléchargement du billet en PDF",
      "Simulation de vérification d’identité (Face ID) et de scan NFC",
      "Historique des notifications",
      "Assistant à réponses préenregistrées",
      "Gestion complète des stades, matchs et places côté administrateur",
      "Protection CSRF et validation des formulaires",
    ],
    technologies: ["Flask", "SQLAlchemy", "SQLite", "Bootstrap 5", "JavaScript", "Flask-WTF", "ReportLab"],
    limits: "Prototype : le paiement, le Face ID et le NFC sont simulés.",
    images: shots("airpass", [
      "Plan de sièges interactif pour la réservation",
      "Accueil : recherche de matchs et stades",
      "Fiche d’un match : places disponibles et prix",
      "Mes billets",
      "Tableau de bord administrateur",
      "Gestion des stades",
      "Gestion des places d’un match",
    ]),
  },
  {
    id: "easypub",
    name: "EASYPUB",
    type: "Prototype web",
    tagline: "Les marques et les créateurs de contenu algériens, réunis autour de campagnes.",
    description:
      "Plateforme de marketing d'influence qui met en relation des entreprises et des influenceurs. Les entreprises créent et gèrent des campagnes, les influenceurs postulent, et chaque candidature peut être acceptée ou refusée. Annuaire d'influenceurs avec favoris, messagerie et espace administrateur.",
    context: [
      "Trouver le bon créateur de contenu prend du temps. EASYPUB propose un annuaire filtrable par ville, plateforme, catégorie, audience et tarif.",
      "L’entreprise publie une campagne avec son budget, sa plateforme et son objectif. Les influenceurs postulent, l’entreprise accepte ou refuse, et les échanges se poursuivent par messagerie.",
    ],
    audience: "Entreprises et créateurs de contenu",
    spaces: [
      { name: "Entreprise", text: "Campagnes, candidatures reçues, annuaire, favoris, messagerie." },
      { name: "Influenceur", text: "Profil public, campagnes ouvertes, candidatures et leur statut." },
      { name: "Administration", text: "Utilisateurs et supervision des campagnes." },
    ],
    features: [
      "Annuaire d’influenceurs avec filtres et favoris",
      "Profil public : audience, tarif, plateformes, note et galerie",
      "Création de campagnes : budget, catégorie, plateforme, objectif, dates",
      "Candidatures avec acceptation, refus ou retrait",
      "Tableaux de bord distincts pour l’entreprise et l’influenceur",
      "Messagerie entre marques et créateurs",
      "Protection CSRF et validation des formulaires",
    ],
    technologies: ["Flask", "SQLAlchemy", "SQLite", "Bootstrap 5", "JavaScript"],
    limits: "Prototype de démonstration : les comptes et les campagnes affichés sont des données d’exemple.",
    images: shots("easypub", [
      "Page d’accueil de la plateforme",
      "Annuaire d’influenceurs avec filtres",
      "Profil d’un influenceur : audience, tarif et plateformes",
      "Tableau de bord d’une entreprise",
      "Campagne et candidatures reçues",
      "Tableau de bord d’un influenceur",
    ]),
  },
  {
    id: "mada",
    name: "MADA",
    type: "MVP web",
    tagline: "La comptabilité et les obligations fiscales des petites entreprises, sans tableur.",
    description:
      "Plateforme de gestion comptable, fiscale et administrative pour startups, micro-entreprises et freelances en Algérie. Tableau de bord, suivi des recettes et dépenses, déclarations fiscales (IRG, TVA, CASNOS) avec détection des retards, rapports par période et export CSV.",
    context: [
      "Beaucoup de freelances et de micro-entreprises suivent leurs comptes dans des carnets ou des tableurs, et découvrent leurs échéances fiscales au dernier moment.",
      "MADA enregistre chaque recette et dépense, calcule le solde, suit les déclarations G50, G1 et CASNOS avec leurs échéances, signale les retards et produit des rapports par période.",
    ],
    audience: "Startups, micro-entreprises et freelances en Algérie",
    spaces: [
      { name: "Entrepreneur", text: "Tableau de bord, opérations, déclarations, rapports et export." },
    ],
    features: [
      "Tableau de bord : solde, totaux, évolution mensuelle et répartition des dépenses",
      "Saisie des recettes et dépenses par catégorie, avec filtre",
      "Déclarations G50, G1 et CASNOS avec statut payé, en attente ou en retard",
      "Détection automatique des déclarations en retard",
      "Formulaire officiel prérempli à partir des informations saisies",
      "Rapports par période et répartition par catégorie",
      "Export CSV",
    ],
    technologies: ["Flask", "SQLite", "JavaScript", "Chart.js"],
    limits: "MVP : rappels par e-mail ou SMS et rôles comptable / client sont prévus pour une version suivante.",
    images: shots("mada", [
      "Page d’accueil",
      "Tableau de bord : solde, évolution et répartition des dépenses",
      "Saisie et historique des recettes et dépenses",
      "Déclarations fiscales et leur statut",
      "Rapports par période avec export CSV",
      "Fonctionnalités : recettes, dépenses, déclarations, rapports",
      "Parcours en trois étapes et obligations fiscales",
    ]),
  },
  {
    id: "fayou",
    name: "Fayou Services",
    type: "Application web",
    tagline: "Acheter, vendre, échanger et louer entre particuliers, partout en Algérie.",
    description:
      "Marketplace communautaire en Algérie : annonces de vente, enchères, échanges, services et locations, avec offres sur les enchères, boutiques, notifications et modération des annonces et des comptes par un administrateur.",
    context: [
      "Fayou Services réunit dans une seule application cinq façons d’échanger : la vente, l’enchère, l’échange d’objets, les services et la location.",
      "Les membres publient leurs annonces avec photos, wilaya et état, peuvent ouvrir une boutique et contacter directement le vendeur. Un administrateur valide les comptes, les boutiques et les publications avant leur mise en ligne.",
    ],
    audience: "Particuliers, vendeurs et boutiques",
    spaces: [
      { name: "Membre", text: "Publication d’annonces, enchères, boutique, notifications, profil." },
      { name: "Administration", text: "Validation des comptes, des boutiques et des annonces, statistiques." },
    ],
    features: [
      "Cinq types d’annonces : vente, enchère, échange, service, location",
      "Recherche et filtres par catégorie, wilaya et état",
      "Enchères avec offres et date de fin",
      "Ouverture d’une boutique soumise à validation",
      "Contact direct du vendeur par téléphone ou WhatsApp",
      "Notifications",
      "Modération des comptes et des publications",
      "Authentification par jeton (JWT) et mots de passe chiffrés (bcrypt)",
    ],
    technologies: ["Flask", "SQLite", "JWT", "bcrypt", "Flask-CORS"],
    limits: null,
    images: shots("fayou", [
      "Accueil de la marketplace et catégories d’annonces",
      "Annonces de vente avec filtres",
      "Enchères en cours",
      "Détail d’une annonce et contact du vendeur",
      "Espace administrateur : comptes, boutiques et publications à valider",
    ]),
  },
].map((project) => ({
  ...project,
  url: `/realisations/${project.id}`,
  image: project.images[0]?.src ?? null,
  imageAlt: project.images[0] ? `${project.name} — ${project.images[0].caption}` : "",
}));

export function getProject(id) {
  return projects.find((project) => project.id === id) ?? null;
}

// Projets qui ont au moins une capture, pour le carrousel de l'accueil.
export function getProjectsWithImages() {
  return projects.filter((project) => project.images.length > 0);
}

// Retourne uniquement les projets dont le nom, la description et le type sont renseignés.
export function getVisibleProjects() {
  return projects.filter((project) => project.name && project.description && project.type);
}

export default projects;

// Training offer. Domains marked `confirmed: false` extend the confirmed offer
// (development, DevOps, cybersecurity, cloud, digital tools) to TAKADEV's other
// expertises: TAKADEV must validate them before publication.
export const trainingDomains = [
  {
    title: "Développement web",
    icon: "Globe",
    confirmed: true,
    topics: ["HTML, CSS et JavaScript", "Frameworks front-end", "Back-end et API", "Bases de données"],
  },
  {
    title: "DevOps",
    icon: "GitBranch",
    confirmed: true,
    topics: ["Git et travail en équipe", "Intégration continue", "Conteneurs Docker", "Déploiement automatisé"],
  },
  {
    title: "Cybersécurité",
    icon: "Shield",
    confirmed: true,
    topics: ["Bonnes pratiques de sécurité", "Sécurisation des applications", "Gestion des accès", "Protection des données"],
  },
  {
    title: "Cloud",
    icon: "Cloud",
    confirmed: true,
    topics: ["Hébergement d’applications", "Configuration de serveurs", "Sauvegarde et restauration", "Supervision"],
  },
  {
    title: "Outils numériques",
    icon: "Laptop",
    confirmed: true,
    topics: ["Prise en main des nouveaux outils", "Logiciels de gestion", "Travail collaboratif", "Digitalisation des tâches"],
  },
  {
    title: "Développement mobile",
    icon: "Smartphone",
    confirmed: false,
    topics: ["Applications Android", "Applications iOS", "Développement multiplateforme", "Publication sur les stores"],
  },
  {
    title: "Data & intelligence artificielle",
    icon: "LineChart",
    confirmed: false,
    topics: ["Analyse de données", "Tableaux de bord BI", "Outils d’IA au quotidien", "Automatisation"],
  },
  {
    title: "UI/UX design",
    icon: "PenTool",
    confirmed: false,
    topics: ["Expérience utilisateur", "Conception d’interfaces", "Prototypage", "Design responsive"],
  },
];

export const trainingAudiences = [
  { title: "Étudiants et jeunes diplômés", text: "Acquérir des compétences pratiques recherchées sur le marché du travail.", icon: "GraduationCap" },
  { title: "Développeurs et équipes informatiques", text: "Monter en compétences sur de nouvelles technologies et méthodes.", icon: "Code2" },
  { title: "Entreprises et PME", text: "Former les collaborateurs aux outils numériques qu’ils utilisent chaque jour.", icon: "Building2" },
  { title: "Administrations et organismes publics", text: "Accompagner les agents dans la digitalisation des services.", icon: "Landmark" },
  { title: "Start-up et porteurs de projets", text: "Disposer des bases techniques pour lancer et piloter un projet numérique.", icon: "Rocket" },
  { title: "Professionnels en reconversion", text: "Se réorienter vers les métiers du numérique avec un parcours guidé.", icon: "RefreshCw" },
];

// To be confirmed by TAKADEV: the formats actually offered.
export const trainingFormats = [
  { title: "En présentiel", text: "Sessions en salle, avec exercices encadrés et échanges directs avec le formateur.", icon: "Users" },
  { title: "À distance", text: "Sessions en ligne en direct, accessibles depuis le lieu de travail ou le domicile.", icon: "Video" },
  { title: "Intra-entreprise", text: "Un programme construit pour une seule organisation, sur ses propres outils.", icon: "Building2" },
  { title: "Accompagnement technique", text: "Un suivi au fil d’un projet réel pour appliquer immédiatement ce qui est appris.", icon: "Handshake" },
];

export const trainingSteps = [
  { title: "Analyse des besoins", text: "Niveau des participants, objectifs et contraintes de l’organisation." },
  { title: "Programme sur mesure", text: "Contenus, durée et rythme adaptés aux objectifs définis ensemble." },
  { title: "Formation pratique", text: "Exercices et cas concrets proches des situations de travail." },
  { title: "Évaluation et suivi", text: "Vérification des acquis et accompagnement après la formation." },
];

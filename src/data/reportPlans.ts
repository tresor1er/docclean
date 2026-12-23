export interface FieldProfile {
  id: string;
  label: string;
  /** Outils et méthodes typiques de la filière (chapitre « Déroulement du stage »). */
  tools: string[];
  /** Sous-parties du chapitre « Contexte et analyse ». */
  analysis: string[];
  /** Sous-parties du chapitre « Réalisation du projet ». */
  realisation: string[];
  /** Compétences techniques typiquement mises en avant dans le bilan. */
  skills: string[];
}

export interface DurationOption {
  weeks: number;
  label: string;
}

export const DURATIONS: DurationOption[] = [
  { weeks: 4, label: '4 semaines (1 mois)' },
  { weeks: 6, label: '6 semaines' },
  { weeks: 8, label: '8 semaines (2 mois)' },
  { weeks: 12, label: '12 semaines (3 mois)' },
  { weeks: 24, label: '6 mois' },
];

export const FIELD_PROFILES: FieldProfile[] = [
  {
    id: 'informatique',
    label: 'Informatique / Génie logiciel',
    tools: [
      'Gestion de versions : Git, GitHub ou GitLab',
      'Environnement de développement (IDE, conteneurs, serveurs de test)',
      'Gestion de projet : Trello, Jira ou tableau Kanban',
      'Modélisation et maquettage : UML, Figma',
    ],
    analysis: [
      'Description du système d’information existant',
      'Recueil et analyse des besoins (utilisateurs, contraintes)',
      'Étude des solutions existantes et justification des choix techniques',
      'Cahier des charges fonctionnel et technique',
    ],
    realisation: [
      'Conception : architecture, modèles UML, maquettes',
      'Modélisation et mise en place de la base de données',
      'Développement des fonctionnalités principales',
      'Tests, correction des anomalies et validation',
      'Déploiement et documentation',
    ],
    skills: [
      'Maîtrise des langages et frameworks utilisés',
      'Pratique du travail en équipe en mode agile',
      'Rigueur dans les tests et la documentation',
    ],
  },
  {
    id: 'reseaux',
    label: 'Réseaux, systèmes & télécoms',
    tools: [
      'Simulation et supervision réseau (Packet Tracer, GNS3, Zabbix)',
      'Équipements actifs (routeurs, commutateurs) et serveurs',
      'Outils de sécurité : pare-feu, VPN, contrôle d’accès',
      'Documentation technique et schémas d’architecture',
    ],
    analysis: [
      'Audit de l’infrastructure existante (topologie, équipements, services)',
      'Identification des dysfonctionnements et des risques de sécurité',
      'Expression des besoins : débit, disponibilité, sécurité',
      'Étude comparative des solutions envisageables',
    ],
    realisation: [
      'Conception de l’architecture cible (plan d’adressage, VLAN, sécurité)',
      'Configuration et déploiement des équipements et services',
      'Mise en place de la supervision et des sauvegardes',
      'Tests de performance et de sécurité',
      'Rédaction de la documentation d’exploitation',
    ],
    skills: [
      'Configuration et dépannage d’équipements réseau',
      'Sensibilisation aux enjeux de cybersécurité',
      'Rédaction de documentation technique',
    ],
  },
  {
    id: 'gestion',
    label: 'Gestion, comptabilité & finance',
    tools: [
      'Tableur (Excel) et logiciels comptables ou de gestion',
      'Référentiel comptable applicable dans le pays de stage',
      'Tableaux de bord et outils de reporting',
      'Procédures internes et pièces justificatives',
    ],
    analysis: [
      'Présentation du service ou de la fonction concerné(e)',
      'Analyse des processus et des procédures existants',
      'Diagnostic : points forts, faiblesses, risques de contrôle interne',
      'Collecte et traitement des données financières',
    ],
    realisation: [
      'Collecte, classement et traitement des données',
      'Analyse des résultats (ratios, écarts, tendances)',
      'Propositions d’amélioration chiffrées',
      'Mise en œuvre ou simulation des recommandations',
      'Évaluation de l’impact attendu',
    ],
    skills: [
      'Maîtrise des outils de gestion et du tableur',
      'Analyse financière et esprit de synthèse',
      'Respect des procédures et de la confidentialité des données',
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing & communication',
    tools: [
      'Outils de création : Canva, Figma, suite bureautique',
      'Réseaux sociaux et outils de mesure d’audience (analytics)',
      'Emailing et gestion de la relation client',
      'Enquêtes en ligne (Google Forms ou équivalent)',
    ],
    analysis: [
      'Analyse du marché et de la concurrence',
      'Étude de la cible : personas, enquêtes, entretiens',
      'Diagnostic de la communication existante (analyse SWOT)',
      'Définition d’objectifs SMART',
    ],
    realisation: [
      'Élaboration de la stratégie : positionnement, message, canaux',
      'Création des supports et des contenus',
      'Plan d’actions et calendrier éditorial',
      'Budget prévisionnel',
      'Indicateurs de suivi (KPI) et mesure des résultats',
    ],
    skills: [
      'Créativité et production de contenus',
      'Analyse de données d’audience',
      'Sens du relationnel et de la communication',
    ],
  },
  {
    id: 'genie-civil',
    label: 'Génie civil & BTP',
    tools: [
      'Dessin et conception : AutoCAD, Revit ou équivalent',
      'Logiciels de calcul de structures',
      'Métrés et devis sous tableur',
      'Normes et règlements techniques en vigueur',
    ],
    analysis: [
      'Présentation du chantier ou du projet (maître d’ouvrage, maître d’œuvre, entreprises)',
      'Étude du site et des données géotechniques',
      'Analyse du cahier des charges et des plans',
      'Revue des normes et des règles de l’art applicables',
    ],
    realisation: [
      'Conception ou vérification : dimensionnement des ouvrages',
      'Établissement des plans d’exécution et des métrés',
      'Estimation des coûts : devis quantitatif et estimatif',
      'Planification et suivi des travaux',
      'Contrôle qualité, sécurité et réception',
    ],
    skills: [
      'Lecture de plans et dimensionnement',
      'Suivi de chantier et respect des règles de sécurité',
      'Estimation des coûts et planification',
    ],
  },
  {
    id: 'electrotechnique',
    label: 'Électrotechnique & énergie',
    tools: [
      'Simulation : Proteus, MATLAB/Simulink ou équivalent',
      'Appareils de mesure et de test',
      'Schémas électriques : AutoCAD Electrical, Eplan ou équivalent',
      'Normes électriques et règles de sécurité',
    ],
    analysis: [
      'Présentation de l’installation ou du système existant',
      'Relevé des caractéristiques et des besoins en énergie',
      'Diagnostic des défauts ou des limites actuelles',
      'Étude des solutions techniques et économiques',
    ],
    realisation: [
      'Dimensionnement : puissances, sections, protections',
      'Schémas et choix des équipements',
      'Montage, câblage ou mise en service',
      'Essais, mesures et validation',
      'Maintenance et consignes de sécurité',
    ],
    skills: [
      'Lecture et réalisation de schémas électriques',
      'Mesures, essais et diagnostic de pannes',
      'Application des règles de sécurité électrique',
    ],
  },
  {
    id: 'agro',
    label: 'Agronomie & agroalimentaire',
    tools: [
      'Matériel d’exploitation ou de laboratoire',
      'Tableur et outils statistiques',
      'Protocoles d’analyse et référentiels qualité (HACCP, ISO 22000)',
      'Outils de suivi de production',
    ],
    analysis: [
      'Présentation de l’exploitation, de l’unité de production ou du laboratoire',
      'Description des filières et des itinéraires techniques',
      'Diagnostic : contraintes agronomiques, économiques et sanitaires',
      'Problématique et hypothèses de travail',
    ],
    realisation: [
      'Protocole expérimental ou plan d’action',
      'Collecte des données (terrain, laboratoire)',
      'Analyse et interprétation des résultats',
      'Recommandations techniques et économiques',
      'Perspectives d’amélioration de la production',
    ],
    skills: [
      'Application de protocoles et de normes qualité',
      'Collecte et analyse de données de terrain',
      'Sens de l’observation et rigueur scientifique',
    ],
  },
  {
    id: 'sante',
    label: 'Santé & sciences infirmières',
    tools: [
      'Protocoles de soins et référentiels de bonnes pratiques',
      'Dossier patient et outils de transmission',
      'Règles d’hygiène et de sécurité des soins',
      'Outils d’éducation à la santé',
    ],
    analysis: [
      'Présentation de la structure de soins : organisation, services, équipe',
      'Description du public accueilli et des pathologies fréquentes',
      'Observation de l’organisation des soins',
      'Problématique de soins et questionnement',
    ],
    realisation: [
      'Présentation d’une situation de soins (données anonymisées)',
      'Analyse de la situation et recherches théoriques',
      'Actions de soins mises en œuvre et justification',
      'Évaluation des résultats et pistes d’amélioration',
      'Éthique, confidentialité et relation d’aide',
    ],
    skills: [
      'Application des protocoles de soins et d’hygiène',
      'Qualité de la relation avec le patient et son entourage',
      'Esprit d’analyse et pratique réflexive',
    ],
  },
  {
    id: 'droit',
    label: 'Droit & administration',
    tools: [
      'Textes en vigueur et bases de données juridiques',
      'Jurisprudence et doctrine',
      'Modèles d’actes, de contrats et de courriers',
      'Outils de suivi des dossiers et des délais',
    ],
    analysis: [
      'Présentation de la structure (juridiction, cabinet, administration, service juridique)',
      'Cadre juridique applicable : textes et jurisprudence',
      'Description des procédures observées',
      'Problématique juridique et plan d’analyse',
    ],
    realisation: [
      'Étude des dossiers et qualification juridique des faits',
      'Rédaction d’actes : consultations, conclusions, contrats',
      'Suivi des procédures et des délais',
      'Analyse critique et propositions',
      'Aspects déontologiques et confidentialité',
    ],
    skills: [
      'Recherche et analyse juridiques',
      'Rédaction d’actes et de notes de synthèse',
      'Respect de la déontologie et du secret professionnel',
    ],
  },
  {
    id: 'autre',
    label: 'Autre filière (plan générique)',
    tools: [
      'Outils bureautiques',
      'Outils de communication interne',
      'Outils de suivi de projet',
    ],
    analysis: [
      'Présentation du service d’accueil et de ses besoins',
      'Diagnostic de la situation initiale',
      'Définition des objectifs du projet',
      'Moyens et contraintes : temps, budget, ressources',
    ],
    realisation: [
      'Méthodologie suivie',
      'Actions réalisées étape par étape',
      'Résultats obtenus',
      'Limites rencontrées',
      'Recommandations',
    ],
    skills: [
      'Organisation et gestion du temps',
      'Communication professionnelle',
      'Adaptation à un environnement de travail réel',
    ],
  },
];

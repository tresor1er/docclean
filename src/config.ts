// Configuration produit : textes de tarification, liens de paiement et codes Pro.
// Les prix ci-dessous sont des valeurs d'exemple à adapter.

export const APP_NAME = 'DocClean';
export const WATERMARK_TEXT = 'Généré avec DocClean';
export const MONETIZATION_ENABLED = false;

export interface PlanOffer {
  id: 'student' | 'pro';
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  /** Lien de paiement (Chariow, Mobile Money, Payhip…). Vide = bouton « bientôt disponible ». */
  link: string;
  highlight?: boolean;
}

export const FREE_PLAN = {
  name: 'Gratuit',
  price: 'Gratuit',
  period: 'sans limite',
  tagline: 'Toutes les fonctionnalités sont accessibles gratuitement.',
  features: [
    'Éditeur de CV en temps réel',
    '5 modèles de CV',
    'Export PDF A4 sans filigrane',
    'Générateur de plan de rapport de stage',
    'Sauvegarde locale et synchronisation cloud facultative',
  ],
};

export const PLANS: PlanOffer[] = [
  {
    id: 'student',
    name: 'Pack Étudiant',
    price: '1 500 FCFA',
    period: 'paiement unique',
    tagline: 'Idéal pour ton dossier de stage.',
    features: [
      'Tout le plan Gratuit',
      'PDF sans filigrane',
      'Modèles « Moderne Tech » et « Classique Académique »',
      'Exports illimités',
    ],
    link: import.meta.env.VITE_PAYMENT_LINK_STUDENT ?? '',
  },
  {
    id: 'pro',
    name: 'Pass Pro',
    price: '3 000 FCFA',
    period: 'paiement unique',
    tagline: 'Pour les candidatures en série et les freelances.',
    features: [
      'Tout le Pack Étudiant',
      'Futurs modèles premium inclus',
      'Accès prioritaire aux nouveautés',
    ],
    link: import.meta.env.VITE_PAYMENT_LINK_PRO ?? '',
    highlight: true,
  },
];

/**
 * Codes d'activation Pro acceptés (comparaison en majuscules).
 * MVP 100 % frontend : ces codes sont visibles dans le bundle JS, donc contournables.
 * Pour une vraie protection, valider le code côté serveur (voir README).
 */
export const PRO_CODES: string[] = [
  ...(import.meta.env.VITE_PRO_CODES ?? '')
    .split(',')
    .map((code) => code.trim().toUpperCase())
    .filter(Boolean),
  ...(import.meta.env.DEV ? ['DOCCLEAN-DEV'] : []),
];

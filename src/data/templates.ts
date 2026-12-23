import type { TemplateId } from '../types/cv';

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  description: string;
  /** Modèle réservé au Pass Pro / Pack Étudiant. */
  premium: boolean;
}

export const TEMPLATES: TemplateMeta[] = [
  {
    id: 'minimal-ats',
    name: 'Minimaliste ATS',
    description: 'Une colonne, titres standards : ultra-lisible par les recruteurs et leurs logiciels.',
    premium: false,
  },
  {
    id: 'modern-tech',
    name: 'Moderne Tech',
    description: 'Colonne latérale et accent de couleur, pour les profils tech et créatifs.',
    premium: true,
  },
  {
    id: 'classic-academic',
    name: 'Classique Académique',
    description: 'Police à empattements, formation en premier : parfait pour études et stages.',
    premium: true,
  },
  {
    id: 'chronologique',
    name: 'Chronologique',
    description: 'Dates mises en évidence et parcours structuré sur une frise facile à parcourir.',
    premium: false,
  },
  {
    id: 'etudiant-creatif',
    name: 'Étudiant Créatif',
    description: 'En-tête coloré et compétences visibles, pensé pour les profils étudiants et créatifs.',
    premium: false,
  },
];

export function getTemplate(id: TemplateId): TemplateMeta {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}

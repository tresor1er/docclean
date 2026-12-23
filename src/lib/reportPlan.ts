import { DURATIONS, FIELD_PROFILES } from '../data/reportPlans';

export type PlanPdfStyle = 'epure' | 'academique' | 'moderne';

export const PLAN_PDF_STYLES: { id: PlanPdfStyle; name: string; description: string }[] = [
  {
    id: 'epure',
    name: 'Épuré',
    description: 'Le plan directement, sans page de couverture.',
  },
  {
    id: 'academique',
    name: 'Académique',
    description: 'Couverture sobre, centrée et adaptée aux études.',
  },
  {
    id: 'moderne',
    name: 'Moderne',
    description: 'Couverture colorée et mise en page contemporaine.',
  },
];

export interface PlanCoverInfo {
  projectTitle: string;
  company: string;
  field: string;
  duration: string;
  studentName: string;
  institution: string;
  supervisor: string;
  academicYear: string;
}

export interface PlanNode {
  title: string;
  points?: string[];
  children?: PlanNode[];
}

export interface PlanInput {
  fieldId: string;
  projectTitle: string;
  weeks: number;
  company: string;
  pdfStyle: PlanPdfStyle;
  studentName: string;
  institution: string;
  supervisor: string;
  academicYear: string;
}

export const DEFAULT_PLAN_INPUT: PlanInput = {
  fieldId: 'informatique',
  projectTitle: '',
  weeks: 8,
  company: '',
  pdfStyle: 'epure',
  studentName: '',
  institution: '',
  supervisor: '',
  academicYear: '',
};

export function normalizePlanInput(raw: unknown): PlanInput {
  if (typeof raw !== 'object' || raw === null) return DEFAULT_PLAN_INPUT;
  const value = raw as Partial<PlanInput>;
  return {
    fieldId: FIELD_PROFILES.some((field) => field.id === value.fieldId)
      ? (value.fieldId as string)
      : DEFAULT_PLAN_INPUT.fieldId,
    projectTitle: typeof value.projectTitle === 'string' ? value.projectTitle : '',
    weeks: DURATIONS.some((duration) => duration.weeks === value.weeks)
      ? (value.weeks as number)
      : DEFAULT_PLAN_INPUT.weeks,
    company: typeof value.company === 'string' ? value.company : '',
    pdfStyle: PLAN_PDF_STYLES.some((style) => style.id === value.pdfStyle)
      ? (value.pdfStyle as PlanPdfStyle)
      : DEFAULT_PLAN_INPUT.pdfStyle,
    studentName: typeof value.studentName === 'string' ? value.studentName : '',
    institution: typeof value.institution === 'string' ? value.institution : '',
    supervisor: typeof value.supervisor === 'string' ? value.supervisor : '',
    academicYear: typeof value.academicYear === 'string' ? value.academicYear : '',
  };
}

export interface GeneratedPlan {
  heading: string;
  meta: string[];
  pageHint: string;
  sections: PlanNode[];
  cover: PlanCoverInfo;
}

/** Répartit les semaines de stage en grandes phases (le nombre de phases dépend de la durée). */
function planPhases(weeks: number): string[] {
  const names =
    weeks <= 4
      ? ['Intégration et prise de connaissance', 'Réalisation et restitution']
      : weeks <= 8
        ? ['Intégration et immersion', 'Analyse et cadrage', 'Réalisation', 'Tests, finalisation et restitution']
        : [
            'Intégration et immersion',
            'Analyse et cadrage',
            'Conception',
            'Réalisation',
            'Tests, finalisation et restitution',
          ];

  const base = Math.floor(weeks / names.length);
  const extra = weeks % names.length;
  let start = 1;

  return names.map((name, index) => {
    const length = base + (index < extra ? 1 : 0);
    const from = start;
    const to = start + length - 1;
    start = to + 1;
    const range = from === to ? `Semaine ${from}` : `Semaines ${from} à ${to}`;
    return `${range} : ${name}`;
  });
}

function pageHint(weeks: number): string {
  const pages = weeks <= 4 ? '15 à 20' : weeks <= 8 ? '25 à 35' : '35 à 50';
  return `Longueur indicative : ${pages} pages. Suis toujours en priorité les consignes de ton établissement.`;
}

const sub = (chapter: number, index: number, title: string, points?: string[]): PlanNode => ({
  title: `${chapter}.${index} ${title}`,
  points,
});

export function generatePlan(input: PlanInput): GeneratedPlan {
  const profile = FIELD_PROFILES.find((f) => f.id === input.fieldId) ?? FIELD_PROFILES[FIELD_PROFILES.length - 1];
  const duration = DURATIONS.find((d) => d.weeks === input.weeks);
  const project = input.projectTitle.trim() || '[Titre de ton projet]';
  const company = input.company.trim();
  const org = company || 'l’organisme d’accueil';

  const sections: PlanNode[] = [
    {
      title: 'Page de garde',
      points: [
        `Intitulé du rapport : « ${project} »`,
        'Nom, prénom, filière et niveau d’études',
        'Établissement et année universitaire',
        `Organisme d’accueil : ${company || '[nom de l’organisme]'}`,
        'Encadreur académique et maître de stage',
        'Période du stage',
      ],
    },
    { title: 'Dédicace et remerciements' },
    { title: 'Résumé et mots-clés (français et anglais)' },
    { title: 'Sommaire, liste des figures et liste des abréviations' },
    {
      title: 'Introduction générale',
      points: [
        `Contexte : le secteur d’activité et la place du stage au sein de ${org}`,
        'Problématique : la question à laquelle ton projet répond',
        'Objectifs du stage et du projet',
        'Méthodologie suivie',
        'Annonce du plan du rapport',
      ],
    },
    {
      title: 'Chapitre 1 — Présentation de l’organisme d’accueil',
      children: [
        sub(1, 1, 'Historique, statut juridique et secteur d’activité'),
        sub(1, 2, 'Missions, activités, clients ou bénéficiaires'),
        sub(1, 3, 'Organisation : organigramme, effectifs, services'),
        sub(1, 4, 'Service d’accueil et positionnement du stagiaire'),
      ],
    },
    {
      title: 'Chapitre 2 — Déroulement du stage',
      children: [
        sub(2, 1, 'Missions confiées'),
        sub(2, 2, `Planning du stage (${input.weeks} semaines)`, planPhases(input.weeks)),
        sub(2, 3, 'Outils, méthodes et environnement de travail', profile.tools),
      ],
    },
    {
      title: `Chapitre 3 — Contexte et analyse du projet « ${project} »`,
      children: [
        sub(3, 1, 'Contexte et enjeux du projet'),
        ...profile.analysis.map((item, i) => sub(3, i + 2, item)),
      ],
    },
    {
      title: `Chapitre 4 — Réalisation du projet « ${project} »`,
      children: profile.realisation.map((item, i) => sub(4, i + 1, item)),
    },
    {
      title: 'Chapitre 5 — Bilan du stage',
      children: [
        sub(5, 1, 'Résultats obtenus et apport pour l’organisme'),
        sub(5, 2, 'Difficultés rencontrées et solutions apportées'),
        sub(5, 3, 'Compétences acquises', [
          ...profile.skills,
          'Savoir-être : autonomie, communication, esprit d’équipe',
        ]),
        sub(5, 4, 'Perspectives et recommandations'),
      ],
    },
    {
      title: 'Conclusion générale',
      points: [
        'Synthèse du travail réalisé',
        'Réponse à la problématique posée en introduction',
        'Apports personnels et professionnels',
        'Perspectives (suite du projet, poursuite d’études, insertion)',
      ],
    },
    { title: 'Bibliographie et webographie' },
    {
      title: 'Annexes',
      points: [
        'Documents utiles et autorisés par l’organisme (plans, captures, questionnaires…)',
        'Planning détaillé du stage',
        'Glossaire si nécessaire',
      ],
    },
  ];

  return {
    heading: 'Plan du rapport de stage',
    meta: [
      `Filière : ${profile.label}`,
      `Durée du stage : ${duration ? duration.label : `${input.weeks} semaines`}`,
      `Projet : ${project}`,
      ...(company ? [`Organisme d’accueil : ${company}`] : []),
    ],
    pageHint: pageHint(input.weeks),
    sections,
    cover: {
      projectTitle: project,
      company,
      field: profile.label,
      duration: duration ? duration.label : `${input.weeks} semaines`,
      studentName: input.studentName.trim(),
      institution: input.institution.trim(),
      supervisor: input.supervisor.trim(),
      academicYear: input.academicYear.trim(),
    },
  };
}

export function planToMarkdown(plan: GeneratedPlan): string {
  const lines: string[] = [`# ${plan.heading}`, ''];
  plan.meta.forEach((line) => lines.push(`- ${line}`));
  lines.push('', `> ${plan.pageHint}`, '');

  plan.sections.forEach((section) => {
    lines.push(`## ${section.title}`, '');
    section.points?.forEach((p) => lines.push(`- ${p}`));
    if (section.points?.length) lines.push('');
    section.children?.forEach((child) => {
      lines.push(`### ${child.title}`, '');
      child.points?.forEach((p) => lines.push(`- ${p}`));
      if (child.points?.length) lines.push('');
    });
  });

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

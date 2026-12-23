import type { CvData, CvState, Education, Experience, Language, TemplateId } from '../types/cv';
import { uid } from '../lib/utils';
import { TEMPLATES } from './templates';

export const LANGUAGE_LEVELS = [
  'Langue maternelle',
  'Courant (C1-C2)',
  'Intermédiaire (B1-B2)',
  'Notions (A1-A2)',
];

export const blankExperience = (): Experience => ({
  id: uid(),
  role: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  description: '',
});

export const blankEducation = (): Education => ({
  id: uid(),
  degree: '',
  school: '',
  location: '',
  startDate: '',
  endDate: '',
  description: '',
});

export const blankLanguage = (): Language => ({ id: uid(), name: '', level: LANGUAGE_LEVELS[1] });

export const createEmptyCv = (): CvData => ({
  personal: { fullName: '', title: '', email: '', phone: '', city: '', linkedin: '', github: '' },
  summary: '',
  experiences: [],
  education: [],
  skills: [],
  languages: [],
});

export const DEFAULT_CV_STATE: CvState = { data: createEmptyCv(), template: 'minimal-ats' };

function normalizeList<T>(value: unknown, blank: () => T): T[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is object => typeof item === 'object' && item !== null)
    .map((item) => ({ ...blank(), ...item }) as T);
}

/** Valide et complète un état lu depuis localStorage (anciennes versions, données corrompues). */
export function normalizeCvState(raw: unknown): CvState {
  if (typeof raw !== 'object' || raw === null) return DEFAULT_CV_STATE;
  const r = raw as Partial<CvState>;
  const d = (typeof r.data === 'object' && r.data !== null ? r.data : {}) as Partial<CvData>;
  const empty = createEmptyCv();
  const template: TemplateId = TEMPLATES.some((t) => t.id === r.template)
    ? (r.template as TemplateId)
    : 'minimal-ats';

  return {
    template,
    data: {
      personal: { ...empty.personal, ...(typeof d.personal === 'object' && d.personal ? d.personal : {}) },
      summary: typeof d.summary === 'string' ? d.summary : '',
      experiences: normalizeList(d.experiences, blankExperience),
      education: normalizeList(d.education, blankEducation),
      skills: Array.isArray(d.skills) ? d.skills.filter((s): s is string => typeof s === 'string') : [],
      languages: normalizeList(d.languages, blankLanguage),
    },
  };
}

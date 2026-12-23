export type TemplateId =
  | 'minimal-ats'
  | 'modern-tech'
  | 'classic-academic'
  | 'chronologique'
  | 'etudiant-creatif';

export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  city: string;
  linkedin: string;
  github: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  /** Une ligne = une puce. */
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  location: string;
  startDate: string;
  endDate: string;
  /** Une ligne = une puce (mention, projet, matières…). */
  description: string;
}

export interface Language {
  id: string;
  name: string;
  level: string;
}

export interface CvData {
  personal: PersonalInfo;
  summary: string;
  experiences: Experience[];
  education: Education[];
  skills: string[];
  languages: Language[];
}

export interface CvState {
  data: CvData;
  template: TemplateId;
}

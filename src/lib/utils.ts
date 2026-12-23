import type { CvData, PersonalInfo } from '../types/cv';

export function uid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/** Transforme un texte multi-lignes en liste de puces (retire les tirets/puces saisis à la main). */
export function toBullets(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.replace(/^\s*[-•*–]\s*/, '').trim())
    .filter(Boolean);
}

export function period(start: string, end: string, current?: boolean): string {
  const s = start.trim();
  const e = current ? 'Présent' : end.trim();
  if (s && e) return `${s} – ${e}`;
  return s || e;
}

export function displayUrl(url: string): string {
  return url
    .trim()
    .replace(/^https?:\/\/(www\.)?/i, '')
    .replace(/\/$/, '');
}

export function contactItems(p: PersonalInfo): string[] {
  return [p.email.trim(), p.phone.trim(), p.city.trim(), displayUrl(p.linkedin), displayUrl(p.github)].filter(
    Boolean,
  );
}

export function filledExperiences(data: CvData) {
  return data.experiences.filter((e) => [e.role, e.company, e.description].some((v) => v.trim()));
}

export function filledEducation(data: CvData) {
  return data.education.filter((e) => [e.degree, e.school, e.description].some((v) => v.trim()));
}

export function filledLanguages(data: CvData) {
  return data.languages.filter((l) => l.name.trim());
}

export function languageLabel(name: string, level: string): string {
  return level.trim() ? `${name.trim()} (${level.trim()})` : name.trim();
}

export function hasContent(data: CvData): boolean {
  const p = data.personal;
  return (
    Object.values(p).some((v) => v.trim()) ||
    data.summary.trim() !== '' ||
    data.experiences.length > 0 ||
    data.education.length > 0 ||
    data.skills.length > 0 ||
    data.languages.length > 0
  );
}

export function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

import type { ReactNode } from 'react';
import type { CvData } from '../../../types/cv';
import {
  contactItems,
  filledEducation,
  filledExperiences,
  filledLanguages,
  languageLabel,
  period,
  toBullets,
} from '../../../lib/utils';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-4">
      <h2 className="mb-1.5 border-b border-slate-300 pb-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-800">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-1 list-disc space-y-0.5 pl-5 marker:text-slate-500">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/** Modèle « Minimaliste ATS » : une colonne, titres standards, aucun élément décoratif. */
export default function MinimalAts({ data }: { data: CvData }) {
  const p = data.personal;
  const contacts = contactItems(p);
  const experiences = filledExperiences(data);
  const education = filledEducation(data);
  const languages = filledLanguages(data);

  return (
    <div className="px-[52px] py-12 font-doc text-[13px] leading-[1.45] text-slate-900">
      <header className="border-b border-slate-300 pb-3">
        <h1 className="text-[26px] font-bold leading-tight">{p.fullName.trim() || 'Prénom Nom'}</h1>
        {p.title.trim() && <p className="mt-0.5 text-[14px] text-slate-700">{p.title}</p>}
        {contacts.length > 0 && <p className="mt-2 text-[12px] text-slate-600">{contacts.join('  |  ')}</p>}
      </header>

      {data.summary.trim() && (
        <Section title="Profil">
          <p>{data.summary.trim()}</p>
        </Section>
      )}

      {experiences.length > 0 && (
        <Section title="Expériences professionnelles">
          {experiences.map((e) => (
            <div key={e.id} className="mb-2.5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-semibold">
                  {e.role}
                  {e.company.trim() && <span className="font-normal"> — {e.company}</span>}
                  {e.location.trim() && <span className="font-normal text-slate-600">, {e.location}</span>}
                </p>
                <span className="shrink-0 text-[12px] text-slate-600">{period(e.startDate, e.endDate, e.current)}</span>
              </div>
              <Bullets items={toBullets(e.description)} />
            </div>
          ))}
        </Section>
      )}

      {education.length > 0 && (
        <Section title="Formation">
          {education.map((e) => (
            <div key={e.id} className="mb-2.5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-semibold">
                  {e.degree}
                  {e.school.trim() && <span className="font-normal"> — {e.school}</span>}
                  {e.location.trim() && <span className="font-normal text-slate-600">, {e.location}</span>}
                </p>
                <span className="shrink-0 text-[12px] text-slate-600">{period(e.startDate, e.endDate)}</span>
              </div>
              <Bullets items={toBullets(e.description)} />
            </div>
          ))}
        </Section>
      )}

      {data.skills.length > 0 && (
        <Section title="Compétences">
          <p>{data.skills.join(', ')}</p>
        </Section>
      )}

      {languages.length > 0 && (
        <Section title="Langues">
          <p>{languages.map((l) => languageLabel(l.name, l.level)).join('  ·  ')}</p>
        </Section>
      )}
    </div>
  );
}

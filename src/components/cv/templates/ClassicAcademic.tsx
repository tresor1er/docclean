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
    <section className="mt-5">
      <h2 className="mb-2 border-b border-slate-800 pb-0.5 text-[12.5px] font-bold uppercase tracking-[0.16em] text-slate-900">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-1 list-disc space-y-0.5 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/** Modèle « Classique Académique » : serif, en-tête centré, formation avant l'expérience. */
export default function ClassicAcademic({ data }: { data: CvData }) {
  const p = data.personal;
  const contacts = contactItems(p);
  const experiences = filledExperiences(data);
  const education = filledEducation(data);
  const languages = filledLanguages(data);

  return (
    <div className="px-[56px] py-12 font-docserif text-[14px] leading-[1.4] text-slate-900">
      <header className="text-center">
        <h1 className="text-[28px] font-bold tracking-wide">{p.fullName.trim() || 'Prénom Nom'}</h1>
        {p.title.trim() && <p className="mt-0.5 text-[15px] italic text-slate-700">{p.title}</p>}
        {contacts.length > 0 && <p className="mt-2 text-[12.5px] text-slate-700">{contacts.join('  ·  ')}</p>}
        <hr className="mt-3 border-t-2 border-slate-800" />
      </header>

      {data.summary.trim() && (
        <Section title="Profil">
          <p className="text-justify">{data.summary.trim()}</p>
        </Section>
      )}

      {education.length > 0 && (
        <Section title="Formation">
          {education.map((e) => (
            <div key={e.id} className="mb-2.5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-bold">{e.school || e.degree}</p>
                <span className="shrink-0 text-[13px]">{period(e.startDate, e.endDate)}</span>
              </div>
              <p className="italic">
                {[e.school ? e.degree : '', e.location.trim()].filter(Boolean).join(' — ')}
              </p>
              <Bullets items={toBullets(e.description)} />
            </div>
          ))}
        </Section>
      )}

      {experiences.length > 0 && (
        <Section title="Stages et expériences">
          {experiences.map((e) => (
            <div key={e.id} className="mb-2.5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-bold">{e.company || e.role}</p>
                <span className="shrink-0 text-[13px]">{period(e.startDate, e.endDate, e.current)}</span>
              </div>
              <p className="italic">{[e.company ? e.role : '', e.location.trim()].filter(Boolean).join(' — ')}</p>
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

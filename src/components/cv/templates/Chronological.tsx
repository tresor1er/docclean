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
      <h2 className="mb-3 border-b border-slate-200 pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-800">
        {title}
      </h2>
      {children}
    </section>
  );
}

function TimelineEntry({
  date,
  title,
  subtitle,
  description,
}: {
  date: string;
  title: string;
  subtitle: string;
  description: string;
}) {
  const bullets = toBullets(description);
  return (
    <div className="grid grid-cols-[92px_1fr] gap-3">
      <p className="pt-0.5 text-right text-[11px] font-medium text-emerald-700">{date || '—'}</p>
      <div className="relative border-l-2 border-emerald-200 pb-4 pl-4 last:pb-0">
        <span className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
        <p className="font-semibold">{title}</p>
        {subtitle && <p className="text-[12px] text-slate-600">{subtitle}</p>}
        {bullets.length > 0 && (
          <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-emerald-600">
            {bullets.map((bullet, index) => (
              <li key={index}>{bullet}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function Chronological({ data }: { data: CvData }) {
  const p = data.personal;
  const contacts = contactItems(p);
  const experiences = filledExperiences(data);
  const education = filledEducation(data);
  const languages = filledLanguages(data);

  return (
    <div className="min-h-[1123px] px-[50px] py-11 font-doc text-[13px] leading-[1.45] text-slate-900">
      <header className="border-l-[5px] border-emerald-600 pl-5">
        <h1 className="text-[27px] font-bold leading-tight">{p.fullName.trim() || 'Prénom Nom'}</h1>
        {p.title.trim() && <p className="mt-1 text-[14px] font-medium text-emerald-700">{p.title.trim()}</p>}
        {contacts.length > 0 && <p className="mt-2 text-[11.5px] text-slate-600">{contacts.join('  ·  ')}</p>}
      </header>

      {data.summary.trim() && (
        <Section title="Profil">
          <p>{data.summary.trim()}</p>
        </Section>
      )}

      {experiences.length > 0 && (
        <Section title="Expériences professionnelles">
          <div className="space-y-1">
            {experiences.map((experience) => (
              <TimelineEntry
                key={experience.id}
                date={period(experience.startDate, experience.endDate, experience.current)}
                title={experience.role}
                subtitle={[experience.company.trim(), experience.location.trim()].filter(Boolean).join(' · ')}
                description={experience.description}
              />
            ))}
          </div>
        </Section>
      )}

      {education.length > 0 && (
        <Section title="Formation">
          <div className="space-y-1">
            {education.map((entry) => (
              <TimelineEntry
                key={entry.id}
                date={period(entry.startDate, entry.endDate)}
                title={entry.degree}
                subtitle={[entry.school.trim(), entry.location.trim()].filter(Boolean).join(' · ')}
                description={entry.description}
              />
            ))}
          </div>
        </Section>
      )}

      {data.skills.length > 0 && (
        <Section title="Compétences">
          <p>{data.skills.join('  ·  ')}</p>
        </Section>
      )}

      {languages.length > 0 && (
        <Section title="Langues">
          <p>{languages.map((language) => languageLabel(language.name, language.level)).join('  ·  ')}</p>
        </Section>
      )}
    </div>
  );
}

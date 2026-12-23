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
      <h2 className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-800">
        <span className="h-2 w-2 rounded-sm bg-emerald-500" aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-emerald-600">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export default function CreativeStudent({ data }: { data: CvData }) {
  const p = data.personal;
  const contacts = contactItems(p);
  const experiences = filledExperiences(data);
  const education = filledEducation(data);
  const languages = filledLanguages(data);

  return (
    <div className="min-h-[1123px] px-[48px] py-10 font-doc text-[13px] leading-[1.45] text-slate-900">
      <header className="rounded-lg bg-emerald-800 px-7 py-6 text-white">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-200">Curriculum vitæ</p>
        <h1 className="mt-2 text-[28px] font-extrabold leading-tight">{p.fullName.trim() || 'Prénom Nom'}</h1>
        {p.title.trim() && <p className="mt-1 text-[14px] font-medium text-emerald-100">{p.title.trim()}</p>}
        {contacts.length > 0 && <p className="mt-3 text-[11px] text-emerald-50">{contacts.join('  ·  ')}</p>}
      </header>

      {data.summary.trim() && (
        <div className="mt-5 border-l-4 border-emerald-400 bg-emerald-50 px-4 py-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-800">En bref</p>
          <p className="mt-1">{data.summary.trim()}</p>
        </div>
      )}

      {education.length > 0 && (
        <Section title="Formation">
          <div className="space-y-3">
            {education.map((entry) => (
              <div key={entry.id} className="border-b border-slate-100 pb-2 last:border-0">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-bold">{entry.degree}</p>
                  <span className="shrink-0 text-[11px] text-emerald-800">{period(entry.startDate, entry.endDate)}</span>
                </div>
                {(entry.school.trim() || entry.location.trim()) && (
                  <p className="text-[12px] text-slate-600">
                    {[entry.school.trim(), entry.location.trim()].filter(Boolean).join(' · ')}
                  </p>
                )}
                <Bullets items={toBullets(entry.description)} />
              </div>
            ))}
          </div>
        </Section>
      )}

      {experiences.length > 0 && (
        <Section title="Expériences et stages">
          <div className="space-y-3">
            {experiences.map((entry) => (
              <div key={entry.id} className="border-b border-slate-100 pb-2 last:border-0">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-bold">{entry.role}</p>
                  <span className="shrink-0 text-[11px] text-emerald-800">
                    {period(entry.startDate, entry.endDate, entry.current)}
                  </span>
                </div>
                {(entry.company.trim() || entry.location.trim()) && (
                  <p className="text-[12px] text-slate-600">
                    {[entry.company.trim(), entry.location.trim()].filter(Boolean).join(' · ')}
                  </p>
                )}
                <Bullets items={toBullets(entry.description)} />
              </div>
            ))}
          </div>
        </Section>
      )}

      {data.skills.length > 0 && (
        <Section title="Compétences clés">
          <div className="flex flex-wrap gap-1.5">
            {data.skills.map((skill) => (
              <span key={skill} className="rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-900">
                {skill}
              </span>
            ))}
          </div>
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

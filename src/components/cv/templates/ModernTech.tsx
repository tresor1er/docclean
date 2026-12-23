import type { ReactNode } from 'react';
import type { CvData } from '../../../types/cv';
import {
  contactItems,
  filledEducation,
  filledExperiences,
  filledLanguages,
  period,
  toBullets,
} from '../../../lib/utils';

function SideTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-2 mt-6 text-[10.5px] font-bold uppercase tracking-[0.16em] text-emerald-400">{children}</h2>
  );
}

function MainTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-2 mt-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700 after:h-px after:flex-1 after:bg-slate-200">
      {children}
    </h2>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-1 list-disc space-y-0.5 pl-5 marker:text-emerald-600">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/** Modèle « Moderne Tech » : colonne latérale sombre + contenu principal. */
export default function ModernTech({ data }: { data: CvData }) {
  const p = data.personal;
  const contacts = contactItems(p);
  const experiences = filledExperiences(data);
  const education = filledEducation(data);
  const languages = filledLanguages(data);

  return (
    <div className="flex font-doc text-[13px] leading-[1.45] text-slate-900" style={{ minHeight: 1123 }}>
      <aside className="w-[260px] shrink-0 bg-slate-900 px-6 py-12 text-[12px] text-slate-200">
        {contacts.length > 0 && (
          <>
            <SideTitle>Contact</SideTitle>
            <ul className="space-y-1.5">
              {contacts.map((c) => (
                <li key={c} className="break-words">
                  {c}
                </li>
              ))}
            </ul>
          </>
        )}

        {data.skills.length > 0 && (
          <>
            <SideTitle>Compétences</SideTitle>
            <ul className="space-y-1.5">
              {data.skills.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  {s}
                </li>
              ))}
            </ul>
          </>
        )}

        {languages.length > 0 && (
          <>
            <SideTitle>Langues</SideTitle>
            <ul className="space-y-2">
              {languages.map((l) => (
                <li key={l.id}>
                  <p className="font-semibold text-white">{l.name}</p>
                  {l.level.trim() && <p className="text-[11px] text-slate-400">{l.level}</p>}
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>

      <main className="flex-1 px-8 py-12">
        <h1 className="text-[30px] font-extrabold leading-tight text-slate-900">{p.fullName.trim() || 'Prénom Nom'}</h1>
        {p.title.trim() && <p className="mt-1 text-[14px] font-semibold text-emerald-700">{p.title}</p>}

        {data.summary.trim() && (
          <>
            <MainTitle>Profil</MainTitle>
            <p>{data.summary.trim()}</p>
          </>
        )}

        {experiences.length > 0 && (
          <>
            <MainTitle>Expériences</MainTitle>
            {experiences.map((e) => (
              <div key={e.id} className="mb-3">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-bold">{e.role}</p>
                  <span className="shrink-0 text-[12px] text-slate-500">{period(e.startDate, e.endDate, e.current)}</span>
                </div>
                {(e.company.trim() || e.location.trim()) && (
                  <p className="text-[12px] font-medium text-emerald-700">
                    {[e.company.trim(), e.location.trim()].filter(Boolean).join(' · ')}
                  </p>
                )}
                <Bullets items={toBullets(e.description)} />
              </div>
            ))}
          </>
        )}

        {education.length > 0 && (
          <>
            <MainTitle>Formation</MainTitle>
            {education.map((e) => (
              <div key={e.id} className="mb-3">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-bold">{e.degree}</p>
                  <span className="shrink-0 text-[12px] text-slate-500">{period(e.startDate, e.endDate)}</span>
                </div>
                {(e.school.trim() || e.location.trim()) && (
                  <p className="text-[12px] font-medium text-emerald-700">
                    {[e.school.trim(), e.location.trim()].filter(Boolean).join(' · ')}
                  </p>
                )}
                <Bullets items={toBullets(e.description)} />
              </div>
            ))}
          </>
        )}
      </main>
    </div>
  );
}

import { useState, type ReactNode } from 'react';
import { AlignLeft, Briefcase, GraduationCap, Languages as LanguagesIcon, Plus, Trash2, User, Wrench, X } from 'lucide-react';
import type { CvData, Education, Experience, Language, PersonalInfo } from '../../types/cv';
import { blankEducation, blankExperience, blankLanguage, LANGUAGE_LEVELS } from '../../data/cvDefaults';
import { Field, TextArea } from '../ui/Field';

interface Props {
  data: CvData;
  onChange: (data: CvData) => void;
}

function FormSection({
  icon,
  title,
  hint,
  children,
}: {
  icon: ReactNode;
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section className="card p-4 sm:p-5">
      <header className="mb-4 flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
          {icon}
        </span>
        <div>
          <h2 className="text-sm font-semibold">{title}</h2>
          {hint && <p className="text-xs text-muted">{hint}</p>}
        </div>
      </header>
      {children}
    </section>
  );
}

function EntryHeader({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <span className="text-xs font-semibold text-muted">{label}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Supprimer : ${label}`}
        className="rounded-md p-1.5 text-muted transition hover:bg-elevated hover:text-red-400"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="btn-ghost w-full">
      <Plus size={16} />
      {label}
    </button>
  );
}

function TagInput({ tags, onChange }: { tags: string[]; onChange: (tags: string[]) => void }) {
  const [draft, setDraft] = useState('');

  const add = (raw: string) => {
    const parts = raw
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    const next = [...tags];
    parts.forEach((part) => {
      if (!next.some((t) => t.toLowerCase() === part.toLowerCase())) next.push(part);
    });
    onChange(next);
    setDraft('');
  };

  return (
    <div>
      {tags.length > 0 && (
        <ul className="mb-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 py-1 pl-3 pr-1.5 text-xs font-medium text-accent"
            >
              {tag}
              <button
                type="button"
                aria-label={`Retirer ${tag}`}
                onClick={() => onChange(tags.filter((t) => t !== tag))}
                className="rounded-full p-0.5 hover:bg-accent/20"
              >
                <X size={12} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <input
          className="input"
          value={draft}
          aria-label="Ajouter une compétence"
          placeholder="Ex. React, Gestion de projet… (Entrée pour ajouter)"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              add(draft);
            }
          }}
          onBlur={() => add(draft)}
        />
        <button type="button" className="btn-ghost shrink-0" onClick={() => add(draft)} aria-label="Ajouter">
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}

export default function CvForm({ data, onChange }: Props) {
  const set = <K extends keyof CvData>(key: K, value: CvData[K]) => onChange({ ...data, [key]: value });

  const setPersonal = (field: keyof PersonalInfo, value: string) =>
    onChange({ ...data, personal: { ...data.personal, [field]: value } });

  const updateExperience = (id: string, patch: Partial<Experience>) =>
    set(
      'experiences',
      data.experiences.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    );

  const updateEducation = (id: string, patch: Partial<Education>) =>
    set(
      'education',
      data.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    );

  const updateLanguage = (id: string, patch: Partial<Language>) =>
    set(
      'languages',
      data.languages.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    );

  const p = data.personal;

  return (
    <div className="space-y-4">
      <FormSection icon={<User size={16} />} title="Informations personnelles">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Nom complet" value={p.fullName} onChange={(v) => setPersonal('fullName', v)} placeholder="Prénom Nom" autoComplete="name" />
          <Field label="Titre / poste visé" value={p.title} onChange={(v) => setPersonal('title', v)} placeholder="Ex. Assistante comptable" />
          <Field label="E-mail" type="email" value={p.email} onChange={(v) => setPersonal('email', v)} placeholder="prenom.nom@email.com" autoComplete="email" />
          <Field label="Téléphone" type="tel" value={p.phone} onChange={(v) => setPersonal('phone', v)} placeholder="+225 07 00 00 00 00" autoComplete="tel" />
          <Field label="Ville, pays" value={p.city} onChange={(v) => setPersonal('city', v)} placeholder="Ville, Pays" autoComplete="address-level2" />
          <Field label="LinkedIn" value={p.linkedin} onChange={(v) => setPersonal('linkedin', v)} placeholder="linkedin.com/in/ton-profil" />
          <div className="sm:col-span-2">
            <Field label="GitHub / portfolio" value={p.github} onChange={(v) => setPersonal('github', v)} placeholder="github.com/ton-profil" />
          </div>
        </div>
      </FormSection>

      <FormSection icon={<AlignLeft size={16} />} title="Résumé / profil" hint="3 à 4 lignes : qui tu es, ce que tu sais faire, ce que tu cherches.">
        <TextArea
          label="Résumé"
          rows={4}
          value={data.summary}
          onChange={(v) => set('summary', v)}
          placeholder="Étudiant(e) en… motivé(e) par… À la recherche d’un stage de… pour…"
        />
      </FormSection>

      <FormSection icon={<Briefcase size={16} />} title="Expériences professionnelles" hint="Stages, emplois, freelance, projets, bénévolat.">
        <div className="space-y-3">
          {data.experiences.length === 0 && (
            <p className="rounded-lg border border-dashed border-line p-3 text-xs text-muted">
              Aucune expérience pour l’instant. Pas de panique : ajoute un stage, un projet ou du bénévolat.
            </p>
          )}
          {data.experiences.map((e, i) => (
            <div key={e.id} className="rounded-xl border border-line bg-bg/40 p-3">
              <EntryHeader
                label={e.role.trim() || e.company.trim() || `Expérience ${i + 1}`}
                onRemove={() => set('experiences', data.experiences.filter((x) => x.id !== e.id))}
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Poste / intitulé" value={e.role} onChange={(v) => updateExperience(e.id, { role: v })} placeholder="Stagiaire développeur" />
                <Field label="Entreprise / structure" value={e.company} onChange={(v) => updateExperience(e.id, { company: v })} />
                <Field label="Début" value={e.startDate} onChange={(v) => updateExperience(e.id, { startDate: v })} placeholder="Juil. 2024" />
                <Field label="Fin" value={e.current ? '' : e.endDate} disabled={e.current} onChange={(v) => updateExperience(e.id, { endDate: v })} placeholder={e.current ? 'Présent' : 'Sept. 2024'} />
                <Field label="Lieu" value={e.location} onChange={(v) => updateExperience(e.id, { location: v })} placeholder="Ville ou « À distance »" />
                <label className="flex items-end gap-2 pb-2 text-sm">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-[rgb(var(--accent))]"
                    checked={e.current}
                    onChange={(ev) => updateExperience(e.id, { current: ev.target.checked })}
                  />
                  Poste actuel
                </label>
                <div className="sm:col-span-2">
                  <TextArea
                    label="Missions et résultats"
                    rows={4}
                    value={e.description}
                    onChange={(v) => updateExperience(e.id, { description: v })}
                    hint="Une ligne = une puce. Commence par un verbe d’action et chiffre tes résultats."
                  />
                </div>
              </div>
            </div>
          ))}
          <AddButton label="Ajouter une expérience" onClick={() => set('experiences', [...data.experiences, blankExperience()])} />
        </div>
      </FormSection>

      <FormSection icon={<GraduationCap size={16} />} title="Formations">
        <div className="space-y-3">
          {data.education.length === 0 && (
            <p className="rounded-lg border border-dashed border-line p-3 text-xs text-muted">
              Ajoute ton diplôme en cours ou ton dernier diplôme obtenu.
            </p>
          )}
          {data.education.map((e, i) => (
            <div key={e.id} className="rounded-xl border border-line bg-bg/40 p-3">
              <EntryHeader
                label={e.degree.trim() || e.school.trim() || `Formation ${i + 1}`}
                onRemove={() => set('education', data.education.filter((x) => x.id !== e.id))}
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Diplôme / formation" value={e.degree} onChange={(v) => updateEducation(e.id, { degree: v })} placeholder="Licence professionnelle…" />
                <Field label="Établissement" value={e.school} onChange={(v) => updateEducation(e.id, { school: v })} />
                <Field label="Début" value={e.startDate} onChange={(v) => updateEducation(e.id, { startDate: v })} placeholder="2022" />
                <Field label="Fin (ou prévue)" value={e.endDate} onChange={(v) => updateEducation(e.id, { endDate: v })} placeholder="2025" />
                <div className="sm:col-span-2">
                  <Field label="Lieu" value={e.location} onChange={(v) => updateEducation(e.id, { location: v })} />
                </div>
                <div className="sm:col-span-2">
                  <TextArea
                    label="Détails (optionnel)"
                    rows={2}
                    value={e.description}
                    onChange={(v) => updateEducation(e.id, { description: v })}
                    hint="Mention, projet de fin d’études, matières clés… Une ligne = une puce."
                  />
                </div>
              </div>
            </div>
          ))}
          <AddButton label="Ajouter une formation" onClick={() => set('education', [...data.education, blankEducation()])} />
        </div>
      </FormSection>

      <FormSection icon={<Wrench size={16} />} title="Compétences" hint="Logiciels, techniques, savoir-faire. Utilise les mots de l’offre d’emploi.">
        <TagInput tags={data.skills} onChange={(skills) => set('skills', skills)} />
      </FormSection>

      <FormSection icon={<LanguagesIcon size={16} />} title="Langues">
        <div className="space-y-3">
          {data.languages.map((l) => (
            <div key={l.id} className="flex items-end gap-2">
              <div className="flex-1">
                <Field label="Langue" value={l.name} onChange={(v) => updateLanguage(l.id, { name: v })} placeholder="Anglais" />
              </div>
              <div className="flex-1">
                <label htmlFor={`level-${l.id}`} className="label">
                  Niveau
                </label>
                <select
                  id={`level-${l.id}`}
                  className="input"
                  value={l.level}
                  onChange={(e) => updateLanguage(l.id, { level: e.target.value })}
                >
                  {!LANGUAGE_LEVELS.includes(l.level) && l.level && <option value={l.level}>{l.level}</option>}
                  {LANGUAGE_LEVELS.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={() => set('languages', data.languages.filter((x) => x.id !== l.id))}
                aria-label={`Supprimer la langue ${l.name || ''}`.trim()}
                className="mb-0.5 rounded-md p-2 text-muted transition hover:bg-elevated hover:text-red-400"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <AddButton label="Ajouter une langue" onClick={() => set('languages', [...data.languages, blankLanguage()])} />
        </div>
      </FormSection>
    </div>
  );
}

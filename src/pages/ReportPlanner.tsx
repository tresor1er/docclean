import { useMemo, useState } from 'react';
import { Check, Copy, Download, FileDown, Loader2 } from 'lucide-react';
import { usePro } from '../context/ProContext';
import { DURATIONS, FIELD_PROFILES } from '../data/reportPlans';
import { useAppData } from '../context/AppDataContext';
import { exportPlanPdf } from '../lib/pdf/exportPdf';
import {
  generatePlan,
  PLAN_PDF_STYLES,
  planToMarkdown,
  type PlanInput,
  type PlanNode,
} from '../lib/reportPlan';
import { copyText, downloadBlob } from '../lib/utils';
import { Field } from '../components/ui/Field';

function Points({ items }: { items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-muted marker:text-accent">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function Section({ node }: { node: PlanNode }) {
  const isChapter = node.title.startsWith('Chapitre');
  return (
    <article className="card p-4">
      <h3 className={`text-sm font-bold ${isChapter ? 'text-accent' : ''}`}>{node.title}</h3>
      <Points items={node.points} />
      {node.children && (
        <div className="mt-2 space-y-2 border-l border-line pl-4">
          {node.children.map((child, i) => (
            <div key={i}>
              <p className="text-sm font-medium">{child.title}</p>
              <Points items={child.points} />
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

export default function ReportPlanner() {
  const { isPro } = usePro();
  const { planInput: form, setPlanInput: setForm } = useAppData();
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const plan = useMemo(() => generatePlan(form), [form]);
  const markdown = useMemo(() => planToMarkdown(plan), [plan]);

  const update = (patch: Partial<PlanInput>) => setForm((f) => ({ ...f, ...patch }));

  const handleCopy = async () => {
    const ok = await copyText(markdown);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleMarkdown = () => {
    downloadBlob(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }), 'plan-rapport-de-stage.md');
  };

  const handlePdf = async () => {
    setError(null);
    setExporting(true);
    try {
      await exportPlanPdf(plan, !isPro, form.pdfStyle);
    } catch (e) {
      console.error(e);
      setError('Impossible de générer le PDF. Réessaie, ou recharge la page.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Générateur de plan de rapport de stage</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Choisis ta filière, ton projet et la durée de ton stage : DocClean te propose un plan structuré que tu peux
          copier, télécharger en Markdown ou exporter en PDF.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
        <section className="card h-fit space-y-4 p-4 sm:p-5 lg:sticky lg:top-20">
          <div>
            <label htmlFor="field" className="label">
              Filière
            </label>
            <select id="field" className="input" value={form.fieldId} onChange={(e) => update({ fieldId: e.target.value })}>
              {FIELD_PROFILES.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <Field
            label="Titre du projet / sujet"
            value={form.projectTitle}
            onChange={(v) => update({ projectTitle: v })}
            placeholder="Ex. Conception d’une application de gestion de stock"
          />

          <div>
            <label htmlFor="duration" className="label">
              Durée du stage
            </label>
            <select
              id="duration"
              className="input"
              value={form.weeks}
              onChange={(e) => update({ weeks: Number(e.target.value) })}
            >
              {DURATIONS.map((d) => (
                <option key={d.weeks} value={d.weeks}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          <Field
            label="Organisme d’accueil (optionnel)"
            value={form.company}
            onChange={(v) => update({ company: v })}
            placeholder="Nom de l’entreprise ou de la structure"
          />

          <fieldset>
            <legend className="label">Style du PDF du plan</legend>
            <p className="mb-2 text-xs text-muted">Le document exporté reste un plan de rapport, pas un rapport complet.</p>
            <div className="grid gap-2" role="radiogroup" aria-label="Style du PDF du plan">
              {PLAN_PDF_STYLES.map((style) => (
                <button
                  key={style.id}
                  type="button"
                  role="radio"
                  aria-checked={form.pdfStyle === style.id}
                  onClick={() => update({ pdfStyle: style.id })}
                  className={`rounded-lg border p-3 text-left transition ${
                    form.pdfStyle === style.id
                      ? 'border-accent bg-accent/10'
                      : 'border-line bg-surface/60 hover:border-muted'
                  }`}
                >
                  <span className="block text-sm font-semibold">{style.name}</span>
                  <span className="mt-0.5 block text-xs text-muted">{style.description}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <details className="rounded-lg border border-line px-3 py-2">
            <summary className="cursor-pointer text-sm font-semibold">Personnaliser la couverture (facultatif)</summary>
            <div className="mt-3 space-y-3">
              <Field
                label="Nom de l’étudiant"
                value={form.studentName}
                onChange={(v) => update({ studentName: v })}
                placeholder="Prénom Nom"
              />
              <Field
                label="Établissement"
                value={form.institution}
                onChange={(v) => update({ institution: v })}
                placeholder="Nom de l’établissement"
              />
              <Field
                label="Encadrant"
                value={form.supervisor}
                onChange={(v) => update({ supervisor: v })}
                placeholder="Nom de l’encadrant"
              />
              <Field
                label="Année universitaire"
                value={form.academicYear}
                onChange={(v) => update({ academicYear: v })}
                placeholder="2025–2026"
              />
            </div>
          </details>
        </section>

        <section aria-live="polite">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <button type="button" onClick={handleCopy} className="btn-primary !py-2">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copié !' : 'Copier le plan'}
            </button>
            <button type="button" onClick={handleMarkdown} className="btn-ghost !py-2">
              <FileDown size={16} />
              Markdown (.md)
            </button>
            <button type="button" onClick={handlePdf} disabled={exporting} className="btn-ghost !py-2">
              {exporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
              PDF
            </button>
          </div>
          {error && (
            <p role="alert" className="mb-3 text-xs text-red-400">
              {error}
            </p>
          )}

          <div className="card mb-4 p-4">
            <ul className="space-y-0.5 text-sm">
              {plan.meta.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="mt-2 text-xs italic text-muted">{plan.pageHint}</p>
          </div>

          <div className="space-y-3">
            {plan.sections.map((section, i) => (
              <Section key={i} node={section} />
            ))}
          </div>

          {!isPro && (
            <p className="mt-4 text-center text-xs text-muted">
              Le PDF gratuit comporte un petit filigrane « Généré avec DocClean », retiré avec le Pass Pro.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

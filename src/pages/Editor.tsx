import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Download, Eye, Loader2, Pencil, RotateCcw, Sparkles } from 'lucide-react';
import CvForm from '../components/cv/CvForm';
import CvPreview from '../components/cv/CvPreview';
import TemplatePicker from '../components/cv/TemplatePicker';
import { useAppData } from '../context/AppDataContext';
import { usePro } from '../context/ProContext';
import { createEmptyCv } from '../data/cvDefaults';
import { createSampleCv } from '../data/sampleCv';
import { getTemplate, TEMPLATES } from '../data/templates';
import { exportCvPdf } from '../lib/pdf/exportPdf';
import { hasContent } from '../lib/utils';
import type { CvData, TemplateId } from '../types/cv';

type Tab = 'edit' | 'preview';

export default function Editor() {
  const { isPro, openModal } = usePro();
  const { cvState: state, setCvState: setState } = useAppData();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState<Tab>('edit');
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  // Modèle choisi depuis la landing page : /cv?template=modern-tech
  useEffect(() => {
    const requested = searchParams.get('template');
    if (requested && TEMPLATES.some((t) => t.id === requested)) {
      setState((s) => ({ ...s, template: requested as TemplateId }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setSavedAt(new Date());
  }, [state]);

  const { data, template } = state;
  const meta = getTemplate(template);
  const watermark = !isPro;
  const canExport = data.personal.fullName.trim() !== '';

  const setData = (next: CvData) => setState((s) => ({ ...s, data: next }));
  const setTemplate = (next: TemplateId) => setState((s) => ({ ...s, template: next }));

  const loadSample = () => {
    if (!hasContent(data) || window.confirm('Remplacer ton contenu actuel par l’exemple ?')) {
      setData(createSampleCv());
    }
  };

  const reset = () => {
    if (window.confirm('Effacer tout ton CV ? Cette action est définitive.')) {
      setData(createEmptyCv());
    }
  };

  const handleExport = async () => {
    setError(null);
    if (meta.premium && !isPro) {
      openModal('template');
      return;
    }
    setExporting(true);
    try {
      await exportCvPdf(data, template, watermark);
      if (watermark) window.setTimeout(() => openModal('watermark'), 700);
    } catch (e) {
      console.error(e);
      setError('Impossible de générer le PDF. Réessaie, ou recharge la page.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-10 sm:px-6">
      {/* Barre d'outils */}
      <div className="sticky top-14 z-30 -mx-4 border-b border-line bg-bg/85 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={loadSample} className="btn-ghost !px-3 !py-2">
            <Sparkles size={15} />
            <span className="hidden sm:inline">Charger un exemple</span>
            <span className="sm:hidden">Exemple</span>
          </button>
          <button type="button" onClick={reset} className="btn-ghost !px-3 !py-2">
            <RotateCcw size={15} />
            <span className="hidden sm:inline">Réinitialiser</span>
          </button>

          <p className="ml-auto hidden items-center gap-1.5 text-xs text-muted md:flex" aria-live="polite">
            <Check size={13} className="text-accent" />
            Sauvegardé automatiquement
            {savedAt && ` · ${savedAt.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`}
          </p>

          <button
            type="button"
            onClick={handleExport}
            disabled={exporting || !canExport}
            title={canExport ? undefined : 'Renseigne ton nom pour pouvoir exporter'}
            className="btn-primary ml-auto !py-2 md:ml-0"
          >
            {exporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
            {exporting ? 'Génération…' : 'Télécharger en PDF'}
          </button>
        </div>
        {error && (
          <p role="alert" className="mt-2 text-xs text-red-400">
            {error}
          </p>
        )}
      </div>

      <div className="mt-5">
        <TemplatePicker value={template} onChange={setTemplate} isPro={isPro} />
      </div>

      {/* Onglets mobile */}
      <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-line bg-surface p-1 lg:hidden" role="tablist">
        {(
          [
            ['edit', 'Éditer', Pencil],
            ['preview', 'Aperçu', Eye],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`inline-flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition ${
              tab === id ? 'bg-accent text-onaccent' : 'text-muted hover:text-fg'
            }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      {/* Split-screen desktop */}
      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        <div className={tab === 'edit' ? 'block' : 'hidden lg:block'}>
          <CvForm data={data} onChange={setData} />
        </div>

        <div className={tab === 'preview' ? 'block' : 'hidden lg:block'}>
          <div className="rounded-2xl bg-elevated/50 p-3 sm:p-4 lg:sticky lg:top-36 lg:max-h-[calc(100vh-10rem)] lg:overflow-y-auto">
            <CvPreview data={data} template={template} watermark={watermark} />
            <p className="mt-3 text-center text-[11px] text-muted">
              Aperçu A4 en direct. Les traits rouges marquent les limites de page (indicatif).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

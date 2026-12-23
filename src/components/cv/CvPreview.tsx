import { WATERMARK_TEXT } from '../../config';
import type { CvData, TemplateId } from '../../types/cv';
import { PAGE_H, PAGE_W } from './pageSize';
import ScaledPage from './ScaledPage';
import ClassicAcademic from './templates/ClassicAcademic';
import Chronological from './templates/Chronological';
import CreativeStudent from './templates/CreativeStudent';
import MinimalAts from './templates/MinimalAts';
import ModernTech from './templates/ModernTech';

interface Props {
  data: CvData;
  template: TemplateId;
  watermark: boolean;
}

// Traits rouges discrets à chaque limite de page A4 (indicatif : le PDF ajoute ses propres marges).
const PAGE_GUIDES = `repeating-linear-gradient(to bottom, transparent 0, transparent ${PAGE_H - 1}px, rgba(248,113,113,0.65) ${PAGE_H - 1}px, rgba(248,113,113,0.65) ${PAGE_H}px)`;

export default function CvPreview({ data, template, watermark }: Props) {
  return (
    <ScaledPage>
      <div
        className="relative bg-white text-slate-900 shadow-2xl shadow-black/40"
        style={{ width: PAGE_W, minHeight: PAGE_H }}
      >
        {template === 'chronologique' ? (
          <Chronological data={data} />
        ) : template === 'etudiant-creatif' ? (
          <CreativeStudent data={data} />
        ) : template === 'modern-tech' ? (
          <ModernTech data={data} />
        ) : template === 'classic-academic' ? (
          <ClassicAcademic data={data} />
        ) : (
          <MinimalAts data={data} />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-0"
          style={{ bottom: 1, backgroundImage: PAGE_GUIDES }}
        />
        {watermark && (
          <div className="absolute inset-x-0 bottom-3 text-center text-[10px] text-slate-400">{WATERMARK_TEXT}</div>
        )}
      </div>
    </ScaledPage>
  );
}

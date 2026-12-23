import { Document, Font } from '@react-pdf/renderer';
import type { CvData, TemplateId } from '../../types/cv';
import ClassicPdf from './ClassicPdf';
import ChronologicalPdf from './ChronologicalPdf';
import CreativeStudentPdf from './CreativeStudentPdf';
import MinimalPdf from './MinimalPdf';
import ModernPdf from './ModernPdf';

// Pas de césure automatique : elle coupe mal les mots français.
Font.registerHyphenationCallback((word) => [word]);

interface Props {
  data: CvData;
  template: TemplateId;
  watermark: boolean;
}

export function CvPdfDocument({ data, template, watermark }: Props) {
  const name = data.personal.fullName.trim();
  return (
    <Document
      title={name ? `CV - ${name}` : 'CV'}
      author={name || 'DocClean'}
      creator="DocClean"
      producer="DocClean"
    >
      {template === 'chronologique' ? (
        <ChronologicalPdf data={data} watermark={watermark} />
      ) : template === 'etudiant-creatif' ? (
        <CreativeStudentPdf data={data} watermark={watermark} />
      ) : template === 'modern-tech' ? (
        <ModernPdf data={data} watermark={watermark} />
      ) : template === 'classic-academic' ? (
        <ClassicPdf data={data} watermark={watermark} />
      ) : (
        <MinimalPdf data={data} watermark={watermark} />
      )}
    </Document>
  );
}

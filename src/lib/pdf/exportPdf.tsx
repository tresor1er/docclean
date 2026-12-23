import type { CvData, TemplateId } from '../../types/cv';
import type { GeneratedPlan } from '../reportPlan';
import { downloadBlob, slugify } from '../utils';

// @react-pdf/renderer est volumineux : il n'est chargé qu'au moment de l'export (import dynamique).

export async function exportCvPdf(data: CvData, template: TemplateId, watermark: boolean): Promise<void> {
  const [{ pdf }, { CvPdfDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('./CvDocument'),
  ]);
  const blob = await pdf(<CvPdfDocument data={data} template={template} watermark={watermark} />).toBlob();
  const slug = slugify(data.personal.fullName);
  downloadBlob(blob, slug ? `cv-${slug}.pdf` : 'cv-docclean.pdf');
}

export async function exportPlanPdf(plan: GeneratedPlan, watermark: boolean): Promise<void> {
  const [{ pdf }, { PlanPdfDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('./PlanDocument'),
  ]);
  const blob = await pdf(<PlanPdfDocument plan={plan} watermark={watermark} />).toBlob();
  downloadBlob(blob, 'plan-rapport-de-stage.pdf');
}

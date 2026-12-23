import { Document, Font, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { WATERMARK_TEXT } from '../../config';
import type { GeneratedPlan, PlanCoverInfo, PlanPdfStyle } from '../reportPlan';

Font.registerHyphenationCallback((word) => [word]);

const s = StyleSheet.create({
  page: {
    paddingTop: 44,
    paddingBottom: 48,
    paddingHorizontal: 48,
    fontFamily: 'Helvetica',
    fontSize: 10,
    lineHeight: 1.4,
    color: '#0f172a',
  },
  h1: { fontFamily: 'Helvetica-Bold', fontSize: 20, marginBottom: 6 },
  meta: { fontSize: 9.5, color: '#334155', marginBottom: 2 },
  hint: { fontFamily: 'Helvetica-Oblique', fontSize: 8.5, color: '#64748b', marginTop: 6, marginBottom: 8 },
  section: { marginTop: 10 },
  h2: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 11.5,
    color: '#047857',
    borderBottomWidth: 0.75,
    borderBottomColor: '#cbd5e1',
    borderBottomStyle: 'solid',
    paddingBottom: 2,
    marginBottom: 4,
  },
  h3: { fontFamily: 'Helvetica-Bold', fontSize: 10, marginTop: 4 },
  child: { marginLeft: 8 },
  bullet: { flexDirection: 'row', marginTop: 1.5, paddingLeft: 8 },
  dot: { width: 10, color: '#64748b' },
  bulletText: { flex: 1 },
  watermark: {
    position: 'absolute',
    bottom: 18,
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: 7.5,
    color: '#94a3b8',
  },
  academicPage: { fontFamily: 'Times-Roman', color: '#1e293b' },
  academicTitle: { fontFamily: 'Times-Bold', color: '#1e3a8a' },
  academicSection: { color: '#1e3a8a', borderBottomColor: '#cbd5e1' },
  modernTitle: { color: '#065f46' },
  modernSection: { color: '#047857', borderBottomColor: '#a7f3d0' },
  academicCover: {
    paddingTop: 54,
    paddingBottom: 54,
    paddingHorizontal: 48,
    fontFamily: 'Times-Roman',
    color: '#1e293b',
  },
  academicFrame: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderStyle: 'solid',
    padding: 28,
    justifyContent: 'space-between',
  },
  academicInstitution: { fontFamily: 'Times-Bold', fontSize: 12, textAlign: 'center', color: '#1e3a8a' },
  academicCoverCenter: { alignItems: 'center' },
  academicEyebrow: { fontFamily: 'Times-Bold', fontSize: 11, letterSpacing: 2, color: '#475569' },
  academicProject: {
    fontFamily: 'Times-Bold',
    fontSize: 24,
    lineHeight: 1.25,
    textAlign: 'center',
    marginTop: 20,
    color: '#0f172a',
  },
  academicRule: { width: 76, height: 1.5, backgroundColor: '#1e3a8a', marginTop: 18 },
  academicField: { fontSize: 11, textAlign: 'center', marginTop: 14, color: '#475569' },
  modernCover: {
    paddingTop: 0,
    paddingBottom: 48,
    paddingHorizontal: 0,
    fontFamily: 'Helvetica',
    color: '#0f172a',
  },
  modernCoverBand: { height: 150, backgroundColor: '#065f46', paddingTop: 42, paddingHorizontal: 48 },
  modernCoverLabel: { fontFamily: 'Helvetica-Bold', fontSize: 10, letterSpacing: 2, color: '#a7f3d0' },
  modernCoverBody: { paddingTop: 58, paddingHorizontal: 48 },
  modernProject: { fontFamily: 'Helvetica-Bold', fontSize: 25, lineHeight: 1.2, color: '#0f172a' },
  modernField: { fontSize: 11, color: '#047857', marginTop: 10 },
  modernDetails: {
    marginTop: 34,
    borderTopWidth: 1,
    borderTopColor: '#a7f3d0',
    borderTopStyle: 'solid',
    paddingTop: 18,
  },
  coverRow: { flexDirection: 'row', marginBottom: 13 },
  coverLabel: { width: 116, fontFamily: 'Helvetica-Bold', fontSize: 8, color: '#64748b' },
  coverValue: { flex: 1, fontSize: 10, color: '#0f172a' },
  academicDetails: { width: '82%', alignSelf: 'center' },
  academicCoverLabel: { fontFamily: 'Times-Bold', color: '#475569' },
  academicYear: { textAlign: 'center', fontSize: 10, color: '#475569' },
  modernFooter: { position: 'absolute', bottom: 22, left: 48, right: 48, fontSize: 8, color: '#64748b' },
});

function Points({ items }: { items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <>
      {items.map((item, i) => (
        <View key={i} style={s.bullet}>
          <Text style={s.dot}>•</Text>
          <Text style={s.bulletText}>{item}</Text>
        </View>
      ))}
    </>
  );
}

function CoverDetail({ label, value, academic = false }: { label: string; value: string; academic?: boolean }) {
  return (
    <View style={s.coverRow}>
      <Text style={academic ? s.academicCoverLabel : s.coverLabel}>{label}</Text>
      <Text style={s.coverValue}>{value || 'À renseigner'}</Text>
    </View>
  );
}

function CoverPage({ cover, style }: { cover: PlanCoverInfo; style: Exclude<PlanPdfStyle, 'epure'> }) {
  const details = [
    ['Étudiant', cover.studentName],
    ['Établissement', cover.institution],
    ['Organisme d’accueil', cover.company],
    ['Encadrant', cover.supervisor],
    ['Durée du stage', cover.duration],
  ];

  if (style === 'academique') {
    return (
      <Page size="A4" style={s.academicCover}>
        <View style={s.academicFrame}>
          <Text style={s.academicInstitution}>{cover.institution || 'Établissement'}</Text>
          <View style={s.academicCoverCenter}>
            <Text style={s.academicEyebrow}>RAPPORT DE STAGE</Text>
            <View style={s.academicRule} />
            <Text style={s.academicProject}>{cover.projectTitle}</Text>
            <Text style={s.academicField}>{cover.field}</Text>
          </View>
          <View style={s.academicDetails}>
            {details.map(([label, value]) => (
              <CoverDetail key={label} label={label} value={value} academic />
            ))}
          </View>
          <Text style={s.academicYear}>{cover.academicYear || 'Année universitaire à renseigner'}</Text>
        </View>
      </Page>
    );
  }

  return (
    <Page size="A4" style={s.modernCover}>
      <View style={s.modernCoverBand}>
        <Text style={s.modernCoverLabel}>DOC CLEAN · RAPPORT DE STAGE</Text>
      </View>
      <View style={s.modernCoverBody}>
        <Text style={s.modernProject}>{cover.projectTitle}</Text>
        <Text style={s.modernField}>{cover.field}</Text>
        <View style={s.modernDetails}>
          {details.map(([label, value]) => (
            <CoverDetail key={label} label={label} value={value} />
          ))}
          <CoverDetail label="Année universitaire" value={cover.academicYear} />
        </View>
      </View>
      <Text style={s.modernFooter}>Plan généré avec DocClean</Text>
    </Page>
  );
}

export function PlanPdfDocument({
  plan,
  watermark,
  style = 'epure',
}: {
  plan: GeneratedPlan;
  watermark: boolean;
  style?: PlanPdfStyle;
}) {
  return (
    <Document title={plan.heading} author="DocClean" creator="DocClean" producer="DocClean">
      {style !== 'epure' ? <CoverPage cover={plan.cover} style={style} /> : null}
      <Page size="A4" style={[s.page, style === 'academique' ? s.academicPage : {}]}>
        <Text style={[s.h1, style === 'academique' ? s.academicTitle : style === 'moderne' ? s.modernTitle : {}]}>
          {plan.heading}
        </Text>
        {plan.meta.map((line, i) => (
          <Text key={i} style={s.meta}>
            {line}
          </Text>
        ))}
        <Text style={s.hint}>{plan.pageHint}</Text>

        {plan.sections.map((section, i) => (
          <View key={i} style={s.section} wrap={false}>
            <Text
              style={[
                s.h2,
                style === 'academique' ? s.academicSection : style === 'moderne' ? s.modernSection : {},
              ]}
            >
              {section.title}
            </Text>
            <Points items={section.points} />
            {section.children?.map((child, j) => (
              <View key={j} style={s.child}>
                <Text style={s.h3}>{child.title}</Text>
                <Points items={child.points} />
              </View>
            ))}
          </View>
        ))}

        {watermark ? (
          <Text fixed style={s.watermark}>
            {WATERMARK_TEXT}
          </Text>
        ) : null}
      </Page>
    </Document>
  );
}

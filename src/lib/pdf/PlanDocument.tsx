import { Document, Font, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { WATERMARK_TEXT } from '../../config';
import type { GeneratedPlan } from '../reportPlan';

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

export function PlanPdfDocument({ plan, watermark }: { plan: GeneratedPlan; watermark: boolean }) {
  return (
    <Document title={plan.heading} author="DocClean" creator="DocClean" producer="DocClean">
      <Page size="A4" style={s.page}>
        <Text style={s.h1}>{plan.heading}</Text>
        {plan.meta.map((line, i) => (
          <Text key={i} style={s.meta}>
            {line}
          </Text>
        ))}
        <Text style={s.hint}>{plan.pageHint}</Text>

        {plan.sections.map((section, i) => (
          <View key={i} style={s.section} wrap={false}>
            <Text style={s.h2}>{section.title}</Text>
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

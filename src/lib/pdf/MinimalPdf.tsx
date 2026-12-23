import type { ReactNode } from 'react';
import { Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { WATERMARK_TEXT } from '../../config';
import type { CvData } from '../../types/cv';
import {
  contactItems,
  filledEducation,
  filledExperiences,
  filledLanguages,
  languageLabel,
  period,
  toBullets,
} from '../utils';
import { PdfBullets } from './shared';

const s = StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingBottom: 44,
    paddingHorizontal: 39,
    fontFamily: 'Helvetica',
    fontSize: 9.75,
    lineHeight: 1.4,
    color: '#0f172a',
  },
  header: { borderBottomWidth: 0.75, borderBottomColor: '#cbd5e1', borderBottomStyle: 'solid', paddingBottom: 8 },
  name: { fontFamily: 'Helvetica-Bold', fontSize: 19.5 },
  title: { fontSize: 10.5, color: '#334155', marginTop: 2 },
  contact: { fontSize: 9, color: '#475569', marginTop: 5 },
  section: { marginTop: 12 },
  sectionTitleWrap: {
    borderBottomWidth: 0.75,
    borderBottomColor: '#cbd5e1',
    borderBottomStyle: 'solid',
    paddingBottom: 2,
    marginBottom: 6,
  },
  sectionTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 8.25,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: '#1e293b',
  },
  entry: { marginBottom: 7 },
  entryHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  entryTitle: { fontFamily: 'Helvetica-Bold', flex: 1, paddingRight: 8 },
  entryMeta: { fontFamily: 'Helvetica', color: '#475569' },
  date: { fontSize: 9, color: '#475569' },
  watermark: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: 7.5,
    color: '#94a3b8',
  },
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={s.section}>
      <View style={s.sectionTitleWrap}>
        <Text style={s.sectionTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

export default function MinimalPdf({ data, watermark }: { data: CvData; watermark: boolean }) {
  const p = data.personal;
  const contacts = contactItems(p);
  const experiences = filledExperiences(data);
  const education = filledEducation(data);
  const languages = filledLanguages(data);

  return (
    <Page size="A4" style={s.page}>
      <View style={s.header}>
        <Text style={s.name}>{p.fullName.trim() || 'Prénom Nom'}</Text>
        {p.title.trim() ? <Text style={s.title}>{p.title.trim()}</Text> : null}
        {contacts.length > 0 ? <Text style={s.contact}>{contacts.join('  |  ')}</Text> : null}
      </View>

      {data.summary.trim() ? (
        <Section title="Profil">
          <Text>{data.summary.trim()}</Text>
        </Section>
      ) : null}

      {experiences.length > 0 ? (
        <Section title="Expériences professionnelles">
          {experiences.map((e) => (
            <View key={e.id} style={s.entry} wrap={false}>
              <View style={s.entryHead}>
                <Text style={s.entryTitle}>
                  {e.role}
                  {e.company.trim() ? <Text style={s.entryMeta}> — {e.company}</Text> : null}
                  {e.location.trim() ? <Text style={s.entryMeta}>, {e.location}</Text> : null}
                </Text>
                <Text style={s.date}>{period(e.startDate, e.endDate, e.current)}</Text>
              </View>
              <PdfBullets items={toBullets(e.description)} />
            </View>
          ))}
        </Section>
      ) : null}

      {education.length > 0 ? (
        <Section title="Formation">
          {education.map((e) => (
            <View key={e.id} style={s.entry} wrap={false}>
              <View style={s.entryHead}>
                <Text style={s.entryTitle}>
                  {e.degree}
                  {e.school.trim() ? <Text style={s.entryMeta}> — {e.school}</Text> : null}
                  {e.location.trim() ? <Text style={s.entryMeta}>, {e.location}</Text> : null}
                </Text>
                <Text style={s.date}>{period(e.startDate, e.endDate)}</Text>
              </View>
              <PdfBullets items={toBullets(e.description)} />
            </View>
          ))}
        </Section>
      ) : null}

      {data.skills.length > 0 ? (
        <Section title="Compétences">
          <Text>{data.skills.join(', ')}</Text>
        </Section>
      ) : null}

      {languages.length > 0 ? (
        <Section title="Langues">
          <Text>{languages.map((l) => languageLabel(l.name, l.level)).join('  ·  ')}</Text>
        </Section>
      ) : null}

      {watermark ? (
        <Text fixed style={s.watermark}>
          {WATERMARK_TEXT}
        </Text>
      ) : null}
    </Page>
  );
}

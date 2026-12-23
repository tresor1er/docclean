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
    paddingHorizontal: 42,
    fontFamily: 'Times-Roman',
    fontSize: 10.5,
    lineHeight: 1.35,
    color: '#0f172a',
  },
  header: { alignItems: 'center', borderBottomWidth: 1.5, borderBottomColor: '#1e293b', borderBottomStyle: 'solid', paddingBottom: 8 },
  name: { fontFamily: 'Times-Bold', fontSize: 21, letterSpacing: 0.4 },
  title: { fontFamily: 'Times-Italic', fontSize: 11.25, color: '#334155', marginTop: 2 },
  contact: { fontSize: 9.4, color: '#334155', marginTop: 5, textAlign: 'center' },
  section: { marginTop: 14 },
  sectionTitleWrap: {
    borderBottomWidth: 0.75,
    borderBottomColor: '#1e293b',
    borderBottomStyle: 'solid',
    paddingBottom: 2,
    marginBottom: 6,
  },
  sectionTitle: {
    fontFamily: 'Times-Bold',
    fontSize: 9.4,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  summary: { textAlign: 'justify' },
  entry: { marginBottom: 7 },
  entryHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  entryTitle: { fontFamily: 'Times-Bold', flex: 1, paddingRight: 8 },
  entrySub: { fontFamily: 'Times-Italic' },
  date: { fontSize: 9.75 },
  watermark: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    textAlign: 'center',
    fontFamily: 'Helvetica',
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

export default function ClassicPdf({ data, watermark }: { data: CvData; watermark: boolean }) {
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
        {contacts.length > 0 ? <Text style={s.contact}>{contacts.join('  ·  ')}</Text> : null}
      </View>

      {data.summary.trim() ? (
        <Section title="Profil">
          <Text style={s.summary}>{data.summary.trim()}</Text>
        </Section>
      ) : null}

      {education.length > 0 ? (
        <Section title="Formation">
          {education.map((e) => {
            const sub = [e.school.trim() ? e.degree : '', e.location.trim()].filter(Boolean).join(' — ');
            return (
              <View key={e.id} style={s.entry} wrap={false}>
                <View style={s.entryHead}>
                  <Text style={s.entryTitle}>{e.school.trim() || e.degree}</Text>
                  <Text style={s.date}>{period(e.startDate, e.endDate)}</Text>
                </View>
                {sub ? <Text style={s.entrySub}>{sub}</Text> : null}
                <PdfBullets items={toBullets(e.description)} />
              </View>
            );
          })}
        </Section>
      ) : null}

      {experiences.length > 0 ? (
        <Section title="Stages et expériences">
          {experiences.map((e) => {
            const sub = [e.company.trim() ? e.role : '', e.location.trim()].filter(Boolean).join(' — ');
            return (
              <View key={e.id} style={s.entry} wrap={false}>
                <View style={s.entryHead}>
                  <Text style={s.entryTitle}>{e.company.trim() || e.role}</Text>
                  <Text style={s.date}>{period(e.startDate, e.endDate, e.current)}</Text>
                </View>
                {sub ? <Text style={s.entrySub}>{sub}</Text> : null}
                <PdfBullets items={toBullets(e.description)} />
              </View>
            );
          })}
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

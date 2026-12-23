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
    paddingTop: 0,
    paddingBottom: 44,
    paddingHorizontal: 0,
    fontFamily: 'Helvetica',
    fontSize: 9.5,
    lineHeight: 1.4,
    color: '#0f172a',
  },
  header: { backgroundColor: '#065f46', paddingTop: 34, paddingBottom: 22, paddingHorizontal: 42 },
  eyebrow: { fontFamily: 'Helvetica-Bold', fontSize: 7.5, letterSpacing: 1.5, color: '#a7f3d0' },
  name: { fontFamily: 'Helvetica-Bold', fontSize: 23, color: '#ffffff', marginTop: 6 },
  title: { fontFamily: 'Helvetica-Bold', fontSize: 10.5, color: '#d1fae5', marginTop: 3 },
  contact: { fontSize: 8.25, color: '#ecfdf5', marginTop: 8 },
  body: { paddingTop: 24, paddingHorizontal: 42 },
  summary: { backgroundColor: '#ecfdf5', borderLeftWidth: 3, borderLeftColor: '#34d399', borderLeftStyle: 'solid', padding: 10 },
  summaryLabel: { fontFamily: 'Helvetica-Bold', fontSize: 7.5, letterSpacing: 1, color: '#065f46', marginBottom: 4 },
  section: { marginTop: 13 },
  sectionTitle: { fontFamily: 'Helvetica-Bold', fontSize: 8.25, letterSpacing: 1, color: '#065f46', marginBottom: 6 },
  entry: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#e2e8f0',
    borderBottomStyle: 'solid',
    paddingBottom: 6,
    marginBottom: 7,
  },
  entryHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  entryTitle: { fontFamily: 'Helvetica-Bold', flex: 1, paddingRight: 8 },
  date: { fontSize: 8, color: '#047857' },
  subtitle: { fontSize: 8.5, color: '#475569', marginTop: 1 },
  skills: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  skill: { backgroundColor: '#ecfdf5', color: '#065f46', fontSize: 8.25, paddingVertical: 3, paddingHorizontal: 6 },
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
      <Text style={s.sectionTitle}>{title.toUpperCase()}</Text>
      {children}
    </View>
  );
}

export default function CreativeStudentPdf({ data, watermark }: { data: CvData; watermark: boolean }) {
  const p = data.personal;
  const contacts = contactItems(p);
  const experiences = filledExperiences(data);
  const education = filledEducation(data);
  const languages = filledLanguages(data);

  return (
    <Page size="A4" style={s.page}>
      <View style={s.header}>
        <Text style={s.eyebrow}>CURRICULUM VITÆ</Text>
        <Text style={s.name}>{p.fullName.trim() || 'Prénom Nom'}</Text>
        {p.title.trim() ? <Text style={s.title}>{p.title.trim()}</Text> : null}
        {contacts.length > 0 ? <Text style={s.contact}>{contacts.join('  ·  ')}</Text> : null}
      </View>

      <View style={s.body}>
        {data.summary.trim() ? (
          <View style={s.summary}>
            <Text style={s.summaryLabel}>EN BREF</Text>
            <Text>{data.summary.trim()}</Text>
          </View>
        ) : null}

        {education.length > 0 ? (
          <Section title="Formation">
            {education.map((entry) => (
              <View key={entry.id} style={s.entry} wrap={false}>
                <View style={s.entryHead}>
                  <Text style={s.entryTitle}>{entry.degree}</Text>
                  <Text style={s.date}>{period(entry.startDate, entry.endDate)}</Text>
                </View>
                {entry.school.trim() || entry.location.trim() ? (
                  <Text style={s.subtitle}>{[entry.school.trim(), entry.location.trim()].filter(Boolean).join(' · ')}</Text>
                ) : null}
                <PdfBullets items={toBullets(entry.description)} dotColor="#059669" />
              </View>
            ))}
          </Section>
        ) : null}

        {experiences.length > 0 ? (
          <Section title="Expériences et stages">
            {experiences.map((entry) => (
              <View key={entry.id} style={s.entry} wrap={false}>
                <View style={s.entryHead}>
                  <Text style={s.entryTitle}>{entry.role}</Text>
                  <Text style={s.date}>{period(entry.startDate, entry.endDate, entry.current)}</Text>
                </View>
                {entry.company.trim() || entry.location.trim() ? (
                  <Text style={s.subtitle}>{[entry.company.trim(), entry.location.trim()].filter(Boolean).join(' · ')}</Text>
                ) : null}
                <PdfBullets items={toBullets(entry.description)} dotColor="#059669" />
              </View>
            ))}
          </Section>
        ) : null}

        {data.skills.length > 0 ? (
          <Section title="Compétences clés">
            <View style={s.skills}>
              {data.skills.map((skill) => (
                <Text key={skill} style={s.skill}>
                  {skill}
                </Text>
              ))}
            </View>
          </Section>
        ) : null}

        {languages.length > 0 ? (
          <Section title="Langues">
            <Text>{languages.map((language) => languageLabel(language.name, language.level)).join('  ·  ')}</Text>
          </Section>
        ) : null}
      </View>

      {watermark ? (
        <Text fixed style={s.watermark}>
          {WATERMARK_TEXT}
        </Text>
      ) : null}
    </Page>
  );
}

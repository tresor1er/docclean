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
    paddingTop: 38,
    paddingBottom: 44,
    paddingHorizontal: 40,
    fontFamily: 'Helvetica',
    fontSize: 9.5,
    lineHeight: 1.4,
    color: '#0f172a',
  },
  header: {
    borderLeftWidth: 4,
    borderLeftColor: '#059669',
    borderLeftStyle: 'solid',
    paddingLeft: 12,
    paddingBottom: 8,
  },
  name: { fontFamily: 'Helvetica-Bold', fontSize: 21 },
  title: { fontFamily: 'Helvetica-Bold', fontSize: 10.5, color: '#047857', marginTop: 3 },
  contact: { fontSize: 8.5, color: '#475569', marginTop: 5 },
  section: { marginTop: 13 },
  sectionTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 8.25,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: '#1e293b',
    borderBottomWidth: 0.75,
    borderBottomColor: '#e2e8f0',
    borderBottomStyle: 'solid',
    paddingBottom: 3,
    marginBottom: 7,
  },
  entry: { flexDirection: 'row', marginBottom: 2 },
  date: { width: 76, paddingRight: 7, fontSize: 8, color: '#047857', textAlign: 'right' },
  entryBody: {
    flex: 1,
    borderLeftWidth: 1,
    borderLeftColor: '#a7f3d0',
    borderLeftStyle: 'solid',
    paddingLeft: 10,
    paddingBottom: 8,
  },
  entryTitle: { fontFamily: 'Helvetica-Bold' },
  subtitle: { fontSize: 8.5, color: '#475569', marginTop: 1 },
  skills: { fontSize: 9, color: '#334155' },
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
      <Text style={s.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function TimelineEntry({
  date,
  title,
  subtitle,
  description,
}: {
  date: string;
  title: string;
  subtitle: string;
  description: string;
}) {
  return (
    <View style={s.entry} wrap={false}>
      <Text style={s.date}>{date || '—'}</Text>
      <View style={s.entryBody}>
        <Text style={s.entryTitle}>{title}</Text>
        {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
        <PdfBullets items={toBullets(description)} dotColor="#059669" />
      </View>
    </View>
  );
}

export default function ChronologicalPdf({ data, watermark }: { data: CvData; watermark: boolean }) {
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
          <Text>{data.summary.trim()}</Text>
        </Section>
      ) : null}

      {experiences.length > 0 ? (
        <Section title="Expériences professionnelles">
          {experiences.map((entry) => (
            <TimelineEntry
              key={entry.id}
              date={period(entry.startDate, entry.endDate, entry.current)}
              title={entry.role}
              subtitle={[entry.company.trim(), entry.location.trim()].filter(Boolean).join(' · ')}
              description={entry.description}
            />
          ))}
        </Section>
      ) : null}

      {education.length > 0 ? (
        <Section title="Formation">
          {education.map((entry) => (
            <TimelineEntry
              key={entry.id}
              date={period(entry.startDate, entry.endDate)}
              title={entry.degree}
              subtitle={[entry.school.trim(), entry.location.trim()].filter(Boolean).join(' · ')}
              description={entry.description}
            />
          ))}
        </Section>
      ) : null}

      {data.skills.length > 0 ? (
        <Section title="Compétences">
          <Text style={s.skills}>{data.skills.join('  ·  ')}</Text>
        </Section>
      ) : null}

      {languages.length > 0 ? (
        <Section title="Langues">
          <Text>{languages.map((language) => languageLabel(language.name, language.level)).join('  ·  ')}</Text>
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

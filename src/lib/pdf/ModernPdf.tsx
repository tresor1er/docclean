import { Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { WATERMARK_TEXT } from '../../config';
import type { CvData } from '../../types/cv';
import {
  contactItems,
  filledEducation,
  filledExperiences,
  filledLanguages,
  period,
  toBullets,
} from '../utils';
import { PdfBullets } from './shared';

const SIDEBAR_W = 195;

const s = StyleSheet.create({
  page: { padding: 0, fontFamily: 'Helvetica', fontSize: 9.75, lineHeight: 1.4, color: '#0f172a' },
  // Fond de la colonne latérale, répété sur chaque page
  sidebarBg: { position: 'absolute', top: 0, bottom: 0, left: 0, width: SIDEBAR_W, backgroundColor: '#0f172a' },
  row: { flexDirection: 'row' },
  sidebar: { width: SIDEBAR_W, paddingHorizontal: 18, paddingTop: 36, paddingBottom: 36 },
  main: { flex: 1, paddingLeft: 24, paddingRight: 30, paddingTop: 36, paddingBottom: 44 },
  sideTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 7.9,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: '#34d399',
    marginTop: 16,
    marginBottom: 6,
  },
  sideText: { fontSize: 9, color: '#e2e8f0', marginBottom: 4 },
  skillRow: { flexDirection: 'row', marginBottom: 4 },
  skillDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#34d399', marginTop: 4.5, marginRight: 6 },
  skillText: { flex: 1, fontSize: 9, color: '#e2e8f0' },
  langName: { fontFamily: 'Helvetica-Bold', fontSize: 9, color: '#ffffff' },
  langLevel: { fontSize: 8.25, color: '#94a3b8', marginBottom: 5 },
  name: { fontFamily: 'Helvetica-Bold', fontSize: 22.5, color: '#0f172a' },
  title: { fontFamily: 'Helvetica-Bold', fontSize: 10.5, color: '#047857', marginTop: 3 },
  mainTitleRow: { flexDirection: 'row', alignItems: 'center', marginTop: 16, marginBottom: 6 },
  mainTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 8.25,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: '#047857',
    marginRight: 8,
  },
  mainRule: { flex: 1, height: 0.75, backgroundColor: '#e2e8f0' },
  entry: { marginBottom: 8 },
  entryHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  entryTitle: { fontFamily: 'Helvetica-Bold', flex: 1, paddingRight: 8 },
  date: { fontSize: 9, color: '#64748b' },
  entrySub: { fontFamily: 'Helvetica-Bold', fontSize: 9, color: '#047857' },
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

function MainTitle({ children }: { children: string }) {
  return (
    <View style={s.mainTitleRow}>
      <Text style={s.mainTitle}>{children}</Text>
      <View style={s.mainRule} />
    </View>
  );
}

export default function ModernPdf({ data, watermark }: { data: CvData; watermark: boolean }) {
  const p = data.personal;
  const contacts = contactItems(p);
  const experiences = filledExperiences(data);
  const education = filledEducation(data);
  const languages = filledLanguages(data);

  return (
    <Page size="A4" style={s.page}>
      <View fixed style={s.sidebarBg} />

      <View style={s.row}>
        <View style={s.sidebar}>
          {contacts.length > 0 ? (
            <View>
              <Text style={s.sideTitle}>Contact</Text>
              {contacts.map((c) => (
                <Text key={c} style={s.sideText}>
                  {c}
                </Text>
              ))}
            </View>
          ) : null}

          {data.skills.length > 0 ? (
            <View>
              <Text style={s.sideTitle}>Compétences</Text>
              {data.skills.map((skill) => (
                <View key={skill} style={s.skillRow}>
                  <View style={s.skillDot} />
                  <Text style={s.skillText}>{skill}</Text>
                </View>
              ))}
            </View>
          ) : null}

          {languages.length > 0 ? (
            <View>
              <Text style={s.sideTitle}>Langues</Text>
              {languages.map((l) => (
                <View key={l.id}>
                  <Text style={s.langName}>{l.name}</Text>
                  <Text style={s.langLevel}>{l.level}</Text>
                </View>
              ))}
            </View>
          ) : null}
        </View>

        <View style={s.main}>
          <Text style={s.name}>{p.fullName.trim() || 'Prénom Nom'}</Text>
          {p.title.trim() ? <Text style={s.title}>{p.title.trim()}</Text> : null}

          {data.summary.trim() ? (
            <View>
              <MainTitle>Profil</MainTitle>
              <Text>{data.summary.trim()}</Text>
            </View>
          ) : null}

          {experiences.length > 0 ? (
            <View>
              <MainTitle>Expériences</MainTitle>
              {experiences.map((e) => (
                <View key={e.id} style={s.entry} wrap={false}>
                  <View style={s.entryHead}>
                    <Text style={s.entryTitle}>{e.role}</Text>
                    <Text style={s.date}>{period(e.startDate, e.endDate, e.current)}</Text>
                  </View>
                  {e.company.trim() || e.location.trim() ? (
                    <Text style={s.entrySub}>{[e.company.trim(), e.location.trim()].filter(Boolean).join(' · ')}</Text>
                  ) : null}
                  <PdfBullets items={toBullets(e.description)} dotColor="#059669" />
                </View>
              ))}
            </View>
          ) : null}

          {education.length > 0 ? (
            <View>
              <MainTitle>Formation</MainTitle>
              {education.map((e) => (
                <View key={e.id} style={s.entry} wrap={false}>
                  <View style={s.entryHead}>
                    <Text style={s.entryTitle}>{e.degree}</Text>
                    <Text style={s.date}>{period(e.startDate, e.endDate)}</Text>
                  </View>
                  {e.school.trim() || e.location.trim() ? (
                    <Text style={s.entrySub}>{[e.school.trim(), e.location.trim()].filter(Boolean).join(' · ')}</Text>
                  ) : null}
                  <PdfBullets items={toBullets(e.description)} dotColor="#059669" />
                </View>
              ))}
            </View>
          ) : null}
        </View>
      </View>

      {watermark ? (
        <Text fixed style={s.watermark}>
          {WATERMARK_TEXT}
        </Text>
      ) : null}
    </Page>
  );
}

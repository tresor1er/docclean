import { StyleSheet, Text, View } from '@react-pdf/renderer';

const b = StyleSheet.create({
  row: { flexDirection: 'row', marginTop: 1.5, paddingLeft: 4 },
  dot: { width: 10 },
  text: { flex: 1 },
});

interface BulletsProps {
  items: string[];
  dotColor?: string;
}

/** Liste à puces pour les PDF (puce « • » + texte qui revient à la ligne proprement). */
export function PdfBullets({ items, dotColor = '#64748b' }: BulletsProps) {
  return (
    <>
      {items.map((item, i) => (
        <View key={i} style={b.row}>
          <Text style={[b.dot, { color: dotColor }]}>•</Text>
          <Text style={b.text}>{item}</Text>
        </View>
      ))}
    </>
  );
}

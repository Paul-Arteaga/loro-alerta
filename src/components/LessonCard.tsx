import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Lesson } from '../game/types';
import { C, R } from '../theme';
import { Card, T } from './ui';

const MARK: Record<Lesson['examples'][number]['mark'], { icon: string; color: string }> = {
  good: { icon: '✅', color: C.green },
  bad: { icon: '❌', color: C.red },
  step: { icon: '', color: C.cyan },
  info: { icon: '💡', color: C.yellow },
};

/** Lo que Byte enseña antes de un reto: idea, ejemplos y la regla para recordar. */
export default function LessonCard({ lesson, color }: { lesson: Lesson; color: string }) {
  let step = 0;
  return (
    <Card style={[st.card, { borderColor: color }]} testID="lesson-card">
      <View style={st.head}>
        <Text style={st.emoji}>{lesson.emoji}</Text>
        <T size={20} bold style={{ flex: 1 }}>{lesson.title}</T>
      </View>
      <T size={16} style={{ lineHeight: 23 }}>{lesson.text}</T>
      <View style={{ gap: 8 }}>
        <Text style={st.label}>EJEMPLO{lesson.examples.length > 1 ? 'S' : ''}</Text>
        {lesson.examples.map((ex, i) => {
          const m = MARK[ex.mark];
          const icon = ex.mark === 'step' ? `${++step}.` : m.icon;
          const x = ex.mark === 'step' ? ex.x.replace(/^\s*\d+[.)]\s*/, '') : ex.x;
          return (
            <View key={i} style={[st.ex, { borderLeftColor: m.color }]}>
              <Text style={[st.icon, { color: m.color }]}>{icon}</Text>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={st.x}>{x}</Text>
                {ex.note ? <Text style={st.note}>{ex.note}</Text> : null}
              </View>
            </View>
          );
        })}
      </View>
      <View style={[st.tip, { backgroundColor: color + '22', borderColor: color }]}>
        <Text style={st.tipText}>📌 Recuerda: {lesson.tip}</Text>
      </View>
    </Card>
  );
}

const st = StyleSheet.create({
  card: { gap: 14, borderWidth: 2 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  emoji: { fontSize: 34 },
  label: { color: C.muted, fontWeight: '900', fontSize: 12, letterSpacing: 1 },
  ex: { flexDirection: 'row', gap: 10, backgroundColor: C.bg, borderRadius: R.s, padding: 10, borderLeftWidth: 4 },
  icon: { fontSize: 16, fontWeight: '900', minWidth: 22 },
  x: { color: C.text, fontSize: 15, fontWeight: '700', lineHeight: 21 },
  note: { color: C.sub, fontSize: 14, lineHeight: 20 },
  tip: { borderRadius: R.m, padding: 12, borderWidth: 1 },
  tipText: { color: C.text, fontSize: 15, fontWeight: '700', lineHeight: 21 },
});

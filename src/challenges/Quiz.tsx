import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { play } from '../audio/sound';
import { shuffle } from '../game/logic';
import { Quiz } from '../game/types';
import { C, R } from '../theme';
import { CProps } from './common';

export default function QuizView({ c, onSolve }: CProps<Quiz>) {
  const opts = useMemo(() => shuffle(c.opts), [c]);
  const [picked, setPicked] = useState<number | null>(null);
  const correct = opts.find((o) => o.ok)!;
  return (
    <View style={{ gap: 10 }}>
      {opts.map((o, i) => {
        const done = picked !== null;
        const isPicked = picked === i;
        const bg = done && o.ok ? C.greenDark : done && isPicked ? C.redDark : C.card;
        const border = done && o.ok ? C.green : done && isPicked ? C.red : C.line;
        return (
          <Pressable
            key={i}
            testID={`opt-${i}`}
            accessibilityRole="button"
            accessibilityLabel={o.text}
            disabled={done}
            onPress={() => {
              setPicked(i);
              if (o.ok) {
                play('correct');
                onSolve(o.why);
              } else {
                play('wrong');
                onSolve(`${o.why}\n\n✅ La correcta: «${correct.text}». ${correct.why}`, true);
              }
            }}
            style={({ pressed }) => [st.opt, { backgroundColor: bg, borderColor: border }, pressed && { opacity: 0.8 }]}
          >
            <Text style={st.letter}>{String.fromCharCode(65 + i)}</Text>
            <Text style={st.text}>{o.text}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const st = StyleSheet.create({
  opt: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: R.m, borderWidth: 2 },
  letter: { color: C.cyan, fontWeight: '900', fontSize: 16, width: 22 },
  text: { color: C.text, fontSize: 16, flex: 1, lineHeight: 22 },
});

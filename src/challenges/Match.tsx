import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { play } from '../audio/sound';
import { shuffle } from '../game/logic';
import { Match } from '../game/types';
import { C, R } from '../theme';
import { CProps } from './common';

export default function MatchView({ c, onMistake, onHint, onSolve }: CProps<Match>) {
  const left = useMemo(() => shuffle(c.pairs.map((p, i) => ({ t: p[0], i }))), [c]);
  const right = useMemo(() => shuffle(c.pairs.map((p, i) => ({ t: p[1], i }))), [c]);
  const [sel, setSel] = useState<number | null>(null);
  const [done, setDone] = useState<Record<number, boolean>>({});
  const [bad, setBad] = useState<number | null>(null);

  const tapRight = (i: number) => {
    if (sel === null || done[i]) return;
    if (sel === i) {
      const nd = { ...done, [i]: true };
      setDone(nd);
      setSel(null);
      if (Object.keys(nd).length === c.pairs.length) {
        play('correct');
        onSolve(c.pairs.map((p) => `• ${p[0]}: ${p[1]}`).join('\n'));
      } else {
        play('pop');
        onHint(`✅ ${c.pairs[i][0]} → ${c.pairs[i][1]}`);
      }
    } else {
      play('wrong');
      setBad(i);
      setTimeout(() => setBad(null), 500);
      onMistake(`«${c.pairs[sel][0]}» no calza con eso. Lee bien la definición.`);
      setSel(null);
    }
  };

  return (
    <View style={{ gap: 8 }}>
      <Text style={st.help}>Toca un término y después su pareja.</Text>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 2, gap: 8 }}>
          {left.map((l) => (
            <Pressable
              key={l.i}
              testID={`left-${l.i}`}
              disabled={!!done[l.i]}
              onPress={() => { play('tap', 0.4); setSel(l.i); }}
              style={[st.cell, sel === l.i && st.sel, done[l.i] && st.ok]}
            >
              <Text style={st.lt}>{l.t}</Text>
            </Pressable>
          ))}
        </View>
        <View style={{ flex: 3, gap: 8 }}>
          {right.map((r) => (
            <Pressable
              key={r.i}
              testID={`right-${r.i}`}
              disabled={!!done[r.i]}
              onPress={() => tapRight(r.i)}
              style={[st.cell, done[r.i] && st.ok, bad === r.i && st.bad]}
            >
              <Text style={st.rt}>{r.t}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  help: { color: C.sub, fontWeight: '700' },
  cell: { backgroundColor: C.card2, borderRadius: R.s, padding: 10, borderWidth: 2, borderColor: C.line, minHeight: 54, justifyContent: 'center' },
  sel: { borderColor: C.cyan, backgroundColor: '#164E63' },
  ok: { borderColor: C.green, backgroundColor: '#14532D', opacity: 0.6 },
  bad: { borderColor: C.red, backgroundColor: C.redDark },
  lt: { color: C.text, fontWeight: '800', fontSize: 14 },
  rt: { color: C.text, fontSize: 13, lineHeight: 18 },
});

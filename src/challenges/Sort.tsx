import React, { useMemo, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { play } from '../audio/sound';
import { Btn, useShake } from '../components/ui';
import { shuffle } from '../game/logic';
import { Sort } from '../game/types';
import { C, R } from '../theme';
import { CProps } from './common';

const COLORS = [C.green, C.red, C.purple];

export default function SortView({ c, onMistake, onHint, onSolve }: CProps<Sort>) {
  const items = useMemo(() => shuffle(c.items), [c]);
  const [i, setI] = useState(0);
  const [counts, setCounts] = useState<number[]>(c.bins.map(() => 0));
  const [shake, goShake] = useShake();
  const pick = (b: number) => {
    if (i >= items.length) return;
    const it = items[i];
    if (b === it.b) {
      play('correct', 0.6);
      onHint(`✅ «${c.bins[it.b]}»: ${it.why}`);
    } else {
      play('wrong');
      goShake();
      onMistake(`Va en «${c.bins[it.b]}». ${it.why}`);
    }
    const nc = counts.slice();
    nc[it.b]++;
    setCounts(nc);
    const ni = i + 1;
    setI(ni);
    if (ni >= items.length) onSolve(`¡Todo clasificado!\n\nÚltimo: «${it.x}» → ${c.bins[it.b]}. ${it.why}`);
  };
  return (
    <View style={{ gap: 14 }}>
      <Text style={st.count}>{Math.min(i + 1, items.length)} de {items.length}</Text>
      {i < items.length ? (
        <Animated.View style={[st.card, { transform: [{ translateX: shake }] }]}>
          <Text style={st.item} testID="sort-item">{items[i].x}</Text>
        </Animated.View>
      ) : (
        <Text style={st.done}>✔️ ¡Clasificado!</Text>
      )}
      <View style={{ gap: 10 }}>
        {c.bins.map((b, k) => (
          <Btn key={k} testID={`bin-${k}`} title={`${b}  (${counts[k]})`} color={COLORS[k]} onPress={() => pick(k)} disabled={i >= items.length} sound="none" />
        ))}
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  count: { color: C.sub, textAlign: 'center', fontWeight: '700' },
  card: { minHeight: 120, backgroundColor: C.card2, borderRadius: R.l, padding: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: C.line },
  item: { color: C.text, fontSize: 19, fontWeight: '800', textAlign: 'center', lineHeight: 26 },
  done: { color: C.green, fontSize: 20, fontWeight: '800', textAlign: 'center' },
});

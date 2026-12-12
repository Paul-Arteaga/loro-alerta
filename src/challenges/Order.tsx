import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { play } from '../audio/sound';
import { useShake } from '../components/ui';
import { shuffleNotSame } from '../game/logic';
import { Order } from '../game/types';
import { C, R } from '../theme';
import { Animated } from 'react-native';
import { CProps } from './common';

export default function OrderView({ c, onMistake, onSolve }: CProps<Order>) {
  const pool = useMemo(() => shuffleNotSame(c.steps), [c]);
  const [placed, setPlaced] = useState<string[]>([]);
  const [shake, goShake] = useShake();
  const tap = (s: string) => {
    if (placed.includes(s) || placed.length >= c.steps.length) return;
    const expected = c.steps[placed.length];
    if (s === expected) {
      const next = [...placed, s];
      setPlaced(next);
      if (next.length === c.steps.length) {
        play('correct');
        onSolve(c.why);
      } else play('pop');
    } else {
      play('wrong');
      goShake();
      onMistake(`«${s}» no va en el paso ${placed.length + 1}. Piensa qué tiene que pasar antes.`);
    }
  };
  return (
    <View style={{ gap: 14 }}>
      <View style={st.slots}>
        {c.steps.map((_, k) => (
          <View key={k} style={[st.slot, placed[k] ? st.slotFull : null]}>
            <Text style={st.num}>{k + 1}</Text>
            <Text style={st.slotText}>{placed[k] ?? '…'}</Text>
          </View>
        ))}
      </View>
      <Text style={st.help}>Toca los pasos en el orden correcto:</Text>
      <Animated.View style={{ gap: 8, transform: [{ translateX: shake }] }}>
        {pool.map((s, k) =>
          placed.includes(s) ? null : (
            <Pressable key={k} testID={`step-${c.steps.indexOf(s)}`} onPress={() => tap(s)} style={({ pressed }) => [st.step, pressed && { opacity: 0.7 }]}>
              <Text style={st.stepText}>{s}</Text>
            </Pressable>
          ),
        )}
      </Animated.View>
    </View>
  );
}

const st = StyleSheet.create({
  slots: { gap: 6 },
  slot: { flexDirection: 'row', gap: 10, alignItems: 'center', padding: 10, borderRadius: R.s, borderWidth: 2, borderStyle: 'dashed', borderColor: C.line },
  slotFull: { borderStyle: 'solid', borderColor: C.green, backgroundColor: '#14532D55' },
  num: { color: C.yellow, fontWeight: '900', width: 18 },
  slotText: { color: C.text, flex: 1, fontSize: 15 },
  help: { color: C.sub, fontWeight: '700' },
  step: { backgroundColor: C.card2, padding: 14, borderRadius: R.m, borderWidth: 1, borderColor: C.line },
  stepText: { color: C.text, fontSize: 15 },
});

import React, { useMemo, useRef, useState } from 'react';
import { Animated, PanResponder, StyleSheet, Text, View } from 'react-native';
import { play } from '../audio/sound';
import { Btn } from '../components/ui';
import { shuffle } from '../game/logic';
import { Swipe } from '../game/types';
import { C, R } from '../theme';
import { CProps } from './common';

export default function SwipeView({ c, onMistake, onHint, onSolve }: CProps<Swipe>) {
  const items = useMemo(() => shuffle(c.items), [c]);
  const [safeL, badL] = c.labels ?? ['Seguro', 'Trampa'];
  const [i, setI] = useState(0);
  const [right, setRight] = useState(0);
  const x = useRef(new Animated.Value(0)).current;
  const busy = useRef(false);

  const answer = (saidBad: boolean) => {
    if (busy.current || i >= items.length) return;
    busy.current = true;
    const it = items[i];
    const ok = saidBad === it.bad;
    const tag = it.bad ? `🚩 ${badL}` : `✅ ${safeL}`;
    if (ok) {
      play('correct', 0.6);
      onHint(`${tag}: ${it.why}`);
    } else {
      play('wrong');
      onMistake(`Era ${tag}. ${it.why}`);
    }
    const nr = right + (ok ? 1 : 0);
    setRight(nr);
    Animated.timing(x, { toValue: saidBad ? 500 : -500, duration: 220, useNativeDriver: false }).start(() => {
      x.setValue(0);
      busy.current = false;
      const ni = i + 1;
      setI(ni);
      if (ni >= items.length) onSolve(`Tanda terminada: ${nr} de ${items.length} bien.\n\nÚltima: ${tag}. ${it.why}`);
    });
  };

  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 12,
      onPanResponderMove: (_, g) => x.setValue(g.dx),
      onPanResponderRelease: (_, g) => {
        if (g.dx > 90) answerRef.current(true);
        else if (g.dx < -90) answerRef.current(false);
        else Animated.spring(x, { toValue: 0, useNativeDriver: false }).start();
      },
    }),
  ).current;
  const answerRef = useRef(answer);
  answerRef.current = answer;

  if (i >= items.length) {
    return <Text style={st.done}>✔️ ¡Tanda completa!</Text>;
  }
  const rotate = x.interpolate({ inputRange: [-300, 0, 300], outputRange: ['-15deg', '0deg', '15deg'] });
  const tint = x.interpolate({ inputRange: [-150, 0, 150], outputRange: [C.green, C.line, C.red] });
  return (
    <View style={{ gap: 14 }}>
      <Text style={st.count}>Carta {i + 1} de {items.length}</Text>
      <Animated.View {...pan.panHandlers} style={[st.card, { borderColor: tint, transform: [{ translateX: x }, { rotate }] }]}>
        <Text style={st.item} testID="swipe-item">{items[i].x}</Text>
        <Text style={st.hint}>⬅ {safeL}   ·   {badL} ➡</Text>
      </Animated.View>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Btn testID="swipe-safe" title={safeL} icon="✅" color={C.green} onPress={() => answer(false)} style={{ flex: 1 }} sound="none" />
        <Btn testID="swipe-bad" title={badL} icon="🚩" color={C.red} onPress={() => answer(true)} style={{ flex: 1 }} sound="none" />
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  count: { color: C.sub, textAlign: 'center', fontWeight: '700' },
  card: {
    minHeight: 170, backgroundColor: C.card2, borderRadius: R.l, borderWidth: 3, padding: 20,
    alignItems: 'center', justifyContent: 'center', gap: 16,
  },
  item: { color: C.text, fontSize: 20, fontWeight: '800', textAlign: 'center', lineHeight: 28 },
  hint: { color: C.muted, fontSize: 12 },
  done: { color: C.green, fontSize: 20, fontWeight: '800', textAlign: 'center', marginTop: 30 },
});

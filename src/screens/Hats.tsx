import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { play } from '../audio/sound';
import { ByteArt } from '../components/Byte';
import { Btn, T } from '../components/ui';
import { Nav } from '../nav';
import { HATS, useStore } from '../store/store';
import { C, R } from '../theme';

export default function Hats({ nav }: { nav: Nav }) {
  const { state, set, totalStars } = useStore();
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
      <T size={26} bold>🎩 Gorros de Byte</T>
      <T color={C.sub}>Gana estrellas para desbloquear gorros. Tienes ⭐ {totalStars}.</T>
      <View style={st.grid}>
        {HATS.map((h) => {
          const open = totalStars >= h.stars;
          const on = state.hat === h.id;
          return (
            <Pressable
              key={h.id}
              testID={`hat-${h.id}`}
              disabled={!open}
              onPress={() => { play('squawk', 0.6); set({ hat: h.id }); }}
              style={[st.cell, on && { borderColor: C.green, backgroundColor: '#14532D' }, !open && { opacity: 0.45 }]}
            >
              <ByteArt size={86} hat={open ? h.id : 'none'} mood={open ? 'happy' : 'think'} />
              <Text style={st.name}>{open ? h.name : `🔒 ${h.stars} ⭐`}</Text>
              <Text style={st.joke}>{open ? h.joke : '¿Qué será?'}</Text>
            </Pressable>
          );
        })}
      </View>
      <Btn small title="Volver" color={C.card2} onPress={() => nav.back()} />
    </ScrollView>
  );
}
const st = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' },
  cell: { width: '48%', backgroundColor: C.card, borderRadius: R.m, borderWidth: 2, borderColor: C.line, padding: 10, alignItems: 'center', gap: 4 },
  name: { color: C.text, fontWeight: '800', textAlign: 'center' },
  joke: { color: C.sub, fontSize: 12, textAlign: 'center' },
});

import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Btn, Card, T } from '../components/ui';
import { WORLDS } from '../data/worlds';
import { Nav } from '../nav';
import { useStore } from '../store/store';
import { C } from '../theme';

export default function Glossary({ nav }: { nav: Nav }) {
  const { isUnlocked } = useStore();
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
      <T size={26} bold>📖 Ciberdiccionario de Byte</T>
      <T color={C.sub}>Las palabras que un detective digital debe saber. Se abren mundo a mundo.</T>
      {WORLDS.map((w) => {
        const open = isUnlocked(w.levels[0].id);
        return (
          <Card key={w.id} style={{ borderColor: open ? w.color : C.line, gap: 10 }}>
            <Text style={[st.h, { color: open ? w.color : C.muted }]}>{open ? w.emoji : '🔒'} {w.name}</Text>
            {open ? (
              w.glossary.map((g) => (
                <View key={g.term}>
                  <T bold>{g.term}</T>
                  <T color={C.sub} size={14}>{g.def}</T>
                </View>
              ))
            ) : (
              <T color={C.muted} size={14}>Llega al mundo {w.n} para leer estas palabras.</T>
            )}
          </Card>
        );
      })}
      <Btn small title="Volver" color={C.card2} onPress={() => nav.back()} />
    </ScrollView>
  );
}
const st = StyleSheet.create({ h: { fontWeight: '900', fontSize: 18 } });

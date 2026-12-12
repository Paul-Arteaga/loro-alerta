import React, { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { play, playMusic } from '../audio/sound';
import Byte from '../components/Byte';
import { Card, shade, T } from '../components/ui';
import { WORLDS } from '../data/worlds';
import { Nav } from '../nav';
import { useStore } from '../store/store';
import { C, R } from '../theme';

export default function Home({ nav }: { nav: Nav }) {
  const { state, totalStars, isUnlocked } = useStore();
  useEffect(() => {
    playMusic('menu');
  }, []);
  const doneLevels = Object.keys(state.stars).length;
  const firstOpen = WORLDS.flatMap((w) => w.levels).find((l) => isUnlocked(l.id) && !state.stars[l.id]);

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <View style={st.top}>
        <Byte size={92} hat={state.hat} mood={doneLevels ? 'smug' : 'happy'} />
        <View style={{ flex: 1, gap: 2 }}>
          <T size={22} bold>¡Hola, {state.name}!</T>
          <T color={C.sub} size={14}>
            {firstOpen ? `Sigue en: ${firstOpen.title}` : '¡Terminaste todo! Eres leyenda.'}
          </T>
          <View style={st.stats}>
            <Text style={st.stat}>⭐ {totalStars}/120</Text>
            <Text style={st.stat}>⚡ {state.xp} XP</Text>
            <Text style={st.stat}>🏁 {doneLevels}/40</Text>
          </View>
        </View>
      </View>

      <View style={st.menu}>
        <MenuBtn emoji="⚡" label="Arcade" color={C.orange} onPress={() => nav.go({ name: 'arcade' })} testID="go-arcade" />
        <MenuBtn emoji="📖" label="Glosario" color={C.purple} onPress={() => nav.go({ name: 'glossary' })} testID="go-glossary" />
        <MenuBtn emoji="🎩" label="Gorros" color={C.cyan} onPress={() => nav.go({ name: 'hats' })} testID="go-hats" />
        <MenuBtn emoji="⚙️" label="Ajustes" color={C.muted} onPress={() => nav.go({ name: 'settings' })} testID="go-settings" />
      </View>

      {WORLDS.map((w) => {
        const open = isUnlocked(w.levels[0].id);
        const stars = w.levels.reduce((a, l) => a + (state.stars[l.id] ?? 0), 0);
        return (
          <Card key={w.id} style={[st.world, { borderColor: open ? w.color : C.line }]}>
            <View style={[st.wHead, { backgroundColor: open ? w.color : C.card2 }]}>
              <Text style={{ fontSize: 30 }}>{open ? w.emoji : '🔒'}</Text>
              <View style={{ flex: 1 }}>
                <Text style={st.wNum}>MUNDO {w.n}</Text>
                <Text style={st.wName}>{w.name}</Text>
                <Text style={st.wTopic}>{w.topic}</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 26 }}>{w.villain.emoji}</Text>
                <Text style={st.wStars}>⭐ {stars}/15</Text>
              </View>
            </View>
            {open ? (
              <View style={st.path}>
                {w.levels.map((l, k) => {
                  const un = isUnlocked(l.id);
                  const s = state.stars[l.id] ?? 0;
                  const current = un && !s;
                  const offset = [0, 60, 0, -60, 0][k];
                  return (
                    <View key={l.id} style={[st.nodeWrap, { transform: [{ translateX: offset }] }]}>
                      <Pressable
                        testID={`level-${l.id}`}
                        accessibilityRole="button"
                        accessibilityLabel={`Nivel ${k + 1}: ${l.title}`}
                        disabled={!un}
                        onPress={() => {
                          play('tap', 0.5);
                          nav.go({ name: 'level', id: l.id });
                        }}
                        style={({ pressed }) => [
                          st.node,
                          l.boss && st.boss,
                          {
                            backgroundColor: un ? (s ? w.color : C.card2) : C.bg2,
                            borderColor: current ? C.yellow : un ? shade(w.color) : C.line,
                            borderBottomColor: un ? shade(w.color, 0.5) : C.line,
                          },
                          current && st.current,
                          pressed && { transform: [{ translateY: 3 }] },
                        ]}
                      >
                        <Text style={{ fontSize: l.boss ? 30 : 22, color: '#fff', fontWeight: '900' }}>
                          {!un ? '🔒' : l.boss ? w.villain.emoji : k + 1}
                        </Text>
                      </Pressable>
                      <Text style={st.nodeTitle} numberOfLines={1}>{l.title}</Text>
                      <Text style={st.nodeStars}>{un ? [0, 1, 2].map((i) => (i < s ? '★' : '☆')).join('') : ''}</Text>
                    </View>
                  );
                })}
              </View>
            ) : (
              <T color={C.muted} center style={{ padding: 14 }}>
                Gana al jefe del mundo anterior para entrar.
              </T>
            )}
          </Card>
        );
      })}
      <T color={C.muted} center size={12} style={{ marginVertical: 20 }}>
        Loro Alerta · Juego educativo. Las marcas y estafas del juego son inventadas.
      </T>
    </ScrollView>
  );
}

function MenuBtn({ emoji, label, color, onPress, testID }: { emoji: string; label: string; color: string; onPress: () => void; testID: string }) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => { play('tap', 0.5); onPress(); }}
      style={({ pressed }) => [st.mBtn, { borderColor: color }, pressed && { opacity: 0.7 }]}
    >
      <Text style={{ fontSize: 24 }}>{emoji}</Text>
      <Text style={st.mLabel}>{label}</Text>
    </Pressable>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 16 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stats: { flexDirection: 'row', gap: 8, marginTop: 4, flexWrap: 'wrap' },
  stat: { color: C.text, backgroundColor: C.card2, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 12, fontWeight: '800', fontSize: 13, overflow: 'hidden' },
  menu: { flexDirection: 'row', gap: 10 },
  mBtn: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: R.m, borderWidth: 2, backgroundColor: C.card, gap: 2 },
  mLabel: { color: C.text, fontWeight: '800', fontSize: 12 },
  world: { padding: 0, overflow: 'hidden', borderWidth: 2 },
  wHead: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  wNum: { color: '#FFFFFFCC', fontWeight: '900', fontSize: 11, letterSpacing: 1 },
  wName: { color: '#FFFFFF', fontWeight: '900', fontSize: 19 },
  wTopic: { color: '#FFFFFFDD', fontSize: 12 },
  wStars: { color: '#FFFFFF', fontWeight: '800', fontSize: 12 },
  path: { paddingVertical: 14, alignItems: 'center', gap: 6 },
  nodeWrap: { alignItems: 'center', width: 140 },
  node: { width: 66, height: 62, borderRadius: 33, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderBottomWidth: 7 },
  boss: { width: 82, height: 76, borderRadius: 41 },
  current: { shadowColor: C.yellow, shadowOpacity: 0.9, shadowRadius: 12, elevation: 8 },
  nodeTitle: { color: C.sub, fontSize: 12, marginTop: 4, fontWeight: '700' },
  nodeStars: { color: C.yellow, fontSize: 14 },
});

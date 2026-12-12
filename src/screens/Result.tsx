import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { play, playMusic, say } from '../audio/sound';
import Byte, { ByteArt } from '../components/Byte';
import { Btn, Card, Confetti, T } from '../components/ui';
import { findLevel, nextLevelId } from '../data/worlds';
import { starsFor } from '../game/logic';
import { pick, QUIPS } from '../game/quips';
import { Nav } from '../nav';
import { HatId, HATS, useStore } from '../store/store';
import { C } from '../theme';

export default function Result({ id, mistakes, hearts, nav }: { id: string; mistakes: number; hearts: number; nav: Nav }) {
  const { state, finishLevel } = useStore();
  const { world, level } = findLevel(id);
  const stars = starsFor(mistakes);
  const xp = stars * 10 + (level.boss ? 30 : 0) + hearts * 2;
  const [shown, setShown] = useState(0);
  const [info, setInfo] = useState<{ newBest: boolean; newHats: HatId[] } | null>(null);
  const saved = useRef(false);
  const next = nextLevelId(id);
  const worldDone = level.boss;

  useEffect(() => {
    if (!saved.current) {
      saved.current = true;
      setInfo(finishLevel(id, stars, xp));
    }
    playMusic('menu');
    play('win');
    const t: ReturnType<typeof setTimeout>[] = [];
    for (let k = 1; k <= stars; k++) t.push(setTimeout(() => { play('star'); setShown(k); }, 700 + k * 380));
    const line = level.boss ? `${world.villain.defeat}` : stars === 3 ? pick(QUIPS.perfect) : '¡Nivel superado!';
    t.push(setTimeout(() => say(`${line} ${level.lesson}`), 900));
    return () => t.forEach(clearTimeout);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={st.wrap}>
        <Text style={[st.kicker, { color: world.color }]}>{level.boss ? '¡JEFE DERROTADO!' : '¡NIVEL SUPERADO!'}</Text>
        <T size={24} bold center>{level.title}</T>
        <Byte size={140} mood={stars === 3 ? 'smug' : 'happy'} hat={state.hat} />
        <Text style={st.stars} testID="result-stars">
          {[0, 1, 2].map((i) => (i < shown ? '⭐' : '☆')).join(' ')}
        </Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Text style={st.chip}>⚡ +{xp} XP</Text>
          <Text style={st.chip}>❌ {mistakes} errores</Text>
          {info?.newBest ? <Text style={[st.chip, { color: C.yellow }]}>🏆 Récord</Text> : null}
        </View>
        {level.boss ? (
          <Card style={{ borderColor: C.red, alignSelf: 'stretch' }}>
            <T bold color={C.red}>{world.villain.emoji} {world.villain.name}:</T>
            <T style={{ fontStyle: 'italic' }}>«{world.villain.defeat}»</T>
          </Card>
        ) : null}
        <Card style={{ alignSelf: 'stretch', borderColor: C.green }}>
          <T bold color={C.green}>🧠 Lección clave</T>
          <T size={16} style={{ lineHeight: 23 }}>{level.lesson}</T>
        </Card>
        {info?.newHats.map((h) => {
          const hat = HATS.find((x) => x.id === h)!;
          return (
            <Card key={h} style={{ alignSelf: 'stretch', borderColor: C.yellow, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <ByteArt size={60} hat={h} />
              <View style={{ flex: 1 }}>
                <T bold color={C.yellow}>¡Nuevo gorro: {hat.name}!</T>
                <T size={13} color={C.sub}>Póntelo en la sección Gorros.</T>
              </View>
            </Card>
          );
        })}
        {worldDone && next ? <T center color={C.sub}>🔓 ¡Se abrió el mundo {world.n + 1}!</T> : null}
        {!next ? <T center bold color={C.yellow}>🏆 ¡Terminaste Loro Alerta! Ahora eres oficialmente más desconfiado que Byte.</T> : null}
        {next ? <Btn testID="next-level" title="Siguiente nivel" icon="▶" onPress={() => nav.replace({ name: 'level', id: next })} style={{ alignSelf: 'stretch' }} /> : null}
        <View style={{ flexDirection: 'row', gap: 10, alignSelf: 'stretch' }}>
          <Btn small title="Repetir" icon="🔁" color={C.purple} onPress={() => nav.replace({ name: 'level', id })} style={{ flex: 1 }} />
          <Btn small testID="to-map" title="Mapa" icon="🗺️" color={C.card2} onPress={() => nav.home()} style={{ flex: 1 }} />
        </View>
      </ScrollView>
      <Confetti />
    </View>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 22, gap: 14, alignItems: 'center' },
  kicker: { fontWeight: '900', letterSpacing: 1.5, fontSize: 14, marginTop: 10 },
  stars: { fontSize: 46, color: C.yellow, letterSpacing: 4 },
  chip: { color: C.text, backgroundColor: C.card2, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14, fontWeight: '800', overflow: 'hidden' },
});

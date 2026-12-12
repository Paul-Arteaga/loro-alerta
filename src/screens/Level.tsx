import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, ScrollViewInstance, StyleSheet, Text, View } from 'react-native';
import { play, playMusic, say, shutUp } from '../audio/sound';
import ChallengeView, { TYPE_LABEL } from '../challenges';
import Byte, { Mood } from '../components/Byte';
import { Bar, Btn, Card, Hearts, T, useShake } from '../components/ui';
import { findLevel } from '../data/worlds';
import { pick, QUIPS } from '../game/quips';
import { Nav } from '../nav';
import { useStore } from '../store/store';
import { C, R } from '../theme';

type Banner = { kind: 'good' | 'bad'; text: string; n: number } | null;
type Done = { failed: boolean; text: string; quip: string } | null;

export default function Level({ id, nav }: { id: string; nav: Nav }) {
  const { state } = useStore();
  const { world, level, index } = useMemo(() => findLevel(id), [id]);
  const maxHearts = level.boss ? 4 : 5;
  const [phase, setPhase] = useState<'intro' | 'play' | 'fail'>('intro');
  const [idx, setIdx] = useState(0);
  const [hearts, setHearts] = useState(maxHearts);
  const [mistakes, setMistakes] = useState(0);
  const [banner, setBanner] = useState<Banner>(null);
  const [done, setDone] = useState<Done>(null);
  const [run, setRun] = useState(0); // para reiniciar
  const [shake, goShake] = useShake();
  const heartsRef = useRef(hearts);
  heartsRef.current = hearts;
  const scroll = useRef<ScrollViewInstance>(null);
  const c = level.challenges[idx];

  useEffect(() => {
    playMusic(level.boss ? 'boss' : 'level');
    if (level.boss) play('boss');
    say(level.boss ? `${world.villain.name} dice: ${world.villain.taunt}` : level.intro);
    return () => shutUp();
  }, [id, run]);

  const loseHeart = () => {
    setMistakes((m) => m + 1);
    goShake();
    const h = heartsRef.current - 1;
    heartsRef.current = h;
    setHearts(h);
    if (h <= 0) {
      setTimeout(() => {
        play('lose');
        const q = pick(QUIPS.fail);
        say(q);
        setPhase('fail');
      }, 900);
    }
    return h;
  };

  const onMistake = (why: string) => {
    if (heartsRef.current <= 0) return;
    loseHeart();
    setBanner({ kind: 'bad', text: why, n: Date.now() });
  };
  const onHint = (why: string) => setBanner({ kind: 'good', text: why, n: Date.now() });
  const onSolve = (why: string, failed?: boolean) => {
    if (heartsRef.current <= 0) return;
    if (failed && loseHeart() <= 0) {
      setBanner({ kind: 'bad', text: why, n: Date.now() });
      return;
    }
    setBanner(null);
    const quip = pick(failed ? QUIPS.wrong : QUIPS.right);
    if (!failed) setTimeout(() => play('solve', 0.6), 250);
    say(quip);
    setDone({ failed: !!failed, text: why, quip });
    setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 100);
  };

  const next = () => {
    shutUp();
    setDone(null);
    setBanner(null);
    if (idx + 1 >= level.challenges.length) {
      nav.replace({ name: 'result', id, mistakes, hearts });
    } else {
      play('whoosh', 0.5);
      setIdx(idx + 1);
      scroll.current?.scrollTo({ y: 0, animated: false });
    }
  };

  const restart = () => {
    setIdx(0);
    setHearts(maxHearts);
    heartsRef.current = maxHearts;
    setMistakes(0);
    setBanner(null);
    setDone(null);
    setPhase('play');
    setRun((r) => r + 1);
  };

  if (phase === 'intro') {
    return (
      <ScrollView contentContainerStyle={st.center}>
        <Text style={[st.kicker, { color: world.color }]}>{world.emoji} MUNDO {world.n} · NIVEL {index + 1}</Text>
        <T size={26} bold center>{level.title}</T>
        {level.boss ? (
          <>
            <Text style={{ fontSize: 90, textAlign: 'center' }}>{world.villain.emoji}</Text>
            <T size={20} bold center color={C.red}>¡JEFE: {world.villain.name}!</T>
            <Card style={{ borderColor: C.red }}>
              <T size={16} style={{ fontStyle: 'italic' }}>«{world.villain.taunt}»</T>
            </Card>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Byte size={80} mood="shock" hat={state.hat} />
              <T color={C.sub} style={{ flex: 1 }}>{level.intro}</T>
            </View>
          </>
        ) : (
          <>
            <Byte size={150} mood="think" hat={state.hat} />
            <Card>
              <T size={17}>{level.intro}</T>
            </Card>
          </>
        )}
        <T color={C.sub} center>
          {level.challenges.length} retos · {maxHearts} corazones{level.boss ? ' · ¡jefe!' : ''}
        </T>
        <Btn testID="start-level" title={level.boss ? '¡A pelear!' : '¡Vamos!'} color={level.boss ? C.red : C.green} onPress={() => { shutUp(); setPhase('play'); }} style={{ alignSelf: 'stretch' }} />
        <Btn small title="Volver al mapa" color={C.card2} onPress={() => nav.back()} style={{ alignSelf: 'stretch' }} />
      </ScrollView>
    );
  }

  if (phase === 'fail') {
    return (
      <View style={st.center}>
        <Byte size={150} mood="sad" hat={state.hat} />
        <T size={24} bold center>¡Sin corazones!</T>
        <T center color={C.sub}>{level.boss ? `${world.villain.name} se ríe... por ahora. ` : ''}Cada error te enseñó algo. Inténtalo de nuevo, ahora ya sabes los trucos.</T>
        <Btn testID="retry" title="Reintentar" icon="🔁" onPress={restart} style={{ alignSelf: 'stretch' }} />
        <Btn small title="Volver al mapa" color={C.card2} onPress={() => nav.back()} style={{ alignSelf: 'stretch' }} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={st.header}>
        <Pressable onPress={() => nav.back()} accessibilityLabel="Salir del nivel" testID="exit-level" hitSlop={10}>
          <Text style={{ color: C.sub, fontSize: 24, fontWeight: '900' }}>✕</Text>
        </Pressable>
        <Bar value={(idx + (done ? 1 : 0)) / level.challenges.length} color={world.color} />
        <Animated.View style={{ transform: [{ translateX: shake }] }}>
          <Hearts n={hearts} max={maxHearts} />
        </Animated.View>
      </View>
      <ScrollView ref={scroll} contentContainerStyle={st.body} keyboardShouldPersistTaps="handled">
        <Text style={st.type}>{TYPE_LABEL[c.t]} · {idx + 1}/{level.challenges.length}</Text>
        <T size={19} bold>{c.q}</T>
        <View key={`${run}-${idx}`} pointerEvents={done ? 'none' : 'auto'}>
          <ChallengeView c={c} name={state.name} onMistake={onMistake} onHint={onHint} onSolve={onSolve} />
        </View>
        {done ? (
          <Card style={[st.done, { borderColor: done.failed ? C.red : C.green }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Byte size={64} mood={done.failed ? 'sad' : 'happy'} hat={state.hat} bounceKey={idx} />
              <View style={{ flex: 1 }}>
                <T bold size={18} color={done.failed ? C.red : C.green}>{done.failed ? '¡Ups!' : '¡Muy bien!'}</T>
                <T color={C.sub} size={14}>{done.quip}</T>
              </View>
            </View>
            <T size={15} style={{ lineHeight: 22 }}>{done.text}</T>
            <Btn testID="continue" title={idx + 1 >= level.challenges.length ? 'Terminar nivel' : 'Continuar'} color={done.failed ? C.red : C.green} onPress={next} />
          </Card>
        ) : null}
        <View style={{ height: banner && !done ? 150 : 30 }} />
      </ScrollView>
      {banner && !done ? (
        <Pressable onPress={() => setBanner(null)} style={[st.banner, { backgroundColor: banner.kind === 'bad' ? C.redDark : C.greenDark }]} testID="banner">
          <Byte size={46} mood={banner.kind === 'bad' ? 'shock' : 'happy'} hat={state.hat} bounceKey={banner.n} />
          <Text style={st.bannerText}>{banner.text}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const st = StyleSheet.create({
  center: { flexGrow: 1, padding: 22, gap: 14, alignItems: 'center', justifyContent: 'center' },
  kicker: { fontWeight: '900', letterSpacing: 1, fontSize: 13 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 10 },
  body: { padding: 16, gap: 14 },
  type: { color: C.cyan, fontWeight: '800', fontSize: 13 },
  done: { gap: 12, borderWidth: 2 },
  banner: {
    position: 'absolute', left: 10, right: 10, bottom: 10, borderRadius: R.m, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 10,
    shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 10, elevation: 10,
  },
  bannerText: { color: '#fff', fontSize: 14, flex: 1, lineHeight: 20, fontWeight: '600' },
});

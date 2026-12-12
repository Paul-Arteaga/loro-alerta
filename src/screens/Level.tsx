import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, ScrollViewInstance, StyleSheet, Text, View } from 'react-native';
import { play, playMusic, say, shutUp } from '../audio/sound';
import ChallengeView, { TYPE_LABEL } from '../challenges';
import Byte, { Mood } from '../components/Byte';
import { Bar, Btn, Card, Hearts, T, useShake } from '../components/ui';
import LessonCard from '../components/LessonCard';
import { findLevel, lessonsFor } from '../data/worlds';
import { pick, QUIPS } from '../game/quips';
import { Nav } from '../nav';
import { useStore } from '../store/store';
import { C, R } from '../theme';

type Banner = { kind: 'good' | 'bad' | 'hint'; text: string; n: number } | null;
type Done = { failed: boolean; text: string; quip: string } | null;

export default function Level({ id, nav }: { id: string; nav: Nav }) {
  const { state } = useStore();
  const { world, level, index } = useMemo(() => findLevel(id), [id]);
  const maxHearts = level.boss ? 4 : 5;
  const lessons = useMemo(() => lessonsFor(id), [id]);
  const n = level.challenges.length;
  // Cada nivel: por cada reto, primero Byte enseña (learn), después se practica sin perder vida (practice).
  // Al final viene la prueba (test): los mismos retos, y recién ahí un error quita un corazón.
  const [phase, setPhase] = useState<'intro' | 'learn' | 'practice' | 'testIntro' | 'test' | 'fail'>('intro');
  const [idx, setIdx] = useState(0);
  const [hearts, setHearts] = useState(maxHearts);
  const [mistakes, setMistakes] = useState(0);
  const [banner, setBanner] = useState<Banner>(null);
  const [done, setDone] = useState<Done>(null);
  const [run, setRun] = useState(0); // para reiniciar / repetir un reto
  const [shake, goShake] = useShake();
  const heartsRef = useRef(hearts);
  heartsRef.current = hearts;
  const scroll = useRef<ScrollViewInstance>(null);
  const c = level.challenges[idx];
  const lesson = lessons[idx];
  const counts = phase === 'test';
  // Avance total: n lecciones + n prácticas + n preguntas de prueba.
  const progress =
    phase === 'learn' ? (2 * idx) / (3 * n)
    : phase === 'practice' ? (2 * idx + 1 + (done ? 1 : 0)) / (3 * n)
    : phase === 'testIntro' ? 2 / 3
    : (2 * n + idx + (done ? 1 : 0)) / (3 * n);

  useEffect(() => {
    playMusic(level.boss ? 'boss' : 'level');
    if (level.boss) play('boss');
    say(level.boss ? `${world.villain.name} dice: ${world.villain.taunt}` : level.intro);
    return () => shutUp();
  }, [id]);

  // Byte lee la lección en voz alta.
  useEffect(() => {
    if (phase === 'learn' && lesson) say(`${lesson.title}. ${lesson.text}`);
  }, [phase, idx, run]);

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

  const toTop = () => scroll.current?.scrollTo({ y: 0, animated: false });

  const onMistake = (why: string) => {
    if (!counts) {
      // Práctica: no se pierde vida, Byte recuerda la regla de la lección.
      play('pop', 0.5);
      setBanner({ kind: 'hint', text: lesson ? `${why}\n💡 ${lesson.tip}` : why, n: Date.now() });
      return;
    }
    if (heartsRef.current <= 0) return;
    loseHeart();
    setBanner({ kind: 'bad', text: why, n: Date.now() });
  };
  const onHint = (why: string) => setBanner({ kind: 'good', text: why, n: Date.now() });
  const onSolve = (why: string, failed?: boolean) => {
    if (counts && heartsRef.current <= 0) return;
    if (counts && failed && loseHeart() <= 0) {
      setBanner({ kind: 'bad', text: why, n: Date.now() });
      return;
    }
    setBanner(null);
    const quip = failed ? (counts ? pick(QUIPS.wrong) : 'Tranquilo, esto era práctica: no perdiste nada.') : pick(QUIPS.right);
    if (!failed) setTimeout(() => play('solve', 0.6), 250);
    say(quip);
    setDone({ failed: !!failed, text: !counts && failed && lesson ? `${why}\n\n📌 Recuerda: ${lesson.tip}` : why, quip });
    setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 100);
  };

  const learnNext = () => {
    shutUp();
    play('whoosh', 0.5);
    setPhase('practice');
    toTop();
  };

  const next = () => {
    shutUp();
    setDone(null);
    setBanner(null);
    if (phase === 'practice') {
      if (idx + 1 >= n) {
        play('unlock', 0.7);
        setIdx(0);
        setPhase('testIntro');
      } else {
        play('whoosh', 0.5);
        setIdx(idx + 1);
        setPhase('learn');
      }
      toTop();
      return;
    }
    if (idx + 1 >= n) {
      nav.replace({ name: 'result', id, mistakes, hearts });
    } else {
      play('whoosh', 0.5);
      setIdx(idx + 1);
      toTop();
    }
  };

  /** Practicar el mismo reto otra vez (sin perder vida). */
  const practiceAgain = () => {
    setDone(null);
    setBanner(null);
    setRun((r) => r + 1);
    toTop();
  };
  /** Volver a ver la lección de este reto. */
  const reviewLesson = () => {
    setDone(null);
    setBanner(null);
    setPhase('learn');
    setRun((r) => r + 1);
    toTop();
  };

  const resetHearts = () => {
    setHearts(maxHearts);
    heartsRef.current = maxHearts;
    setMistakes(0);
    setBanner(null);
    setDone(null);
    setIdx(0);
    setRun((r) => r + 1);
  };
  /** Repetir solo la prueba. */
  const restart = () => {
    resetHearts();
    setPhase('test');
  };
  /** Repasar las lecciones desde el principio y después la prueba. */
  const restartFromLessons = () => {
    resetHearts();
    setPhase('learn');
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
        <Card style={{ gap: 6 }}>
          <T size={15}>📘 <T size={15} bold>Aprende:</T> Byte te enseña cada truco con ejemplos.</T>
          <T size={15}>🧪 <T size={15} bold>Practica:</T> lo pruebas sin perder corazones.</T>
          <T size={15}>❤️ <T size={15} bold>Prueba:</T> al final, {n} preguntas de lo mismo que aprendiste. Ahí sí cuentan los {maxHearts} corazones.</T>
        </Card>
        <Btn testID="start-level" title={level.boss ? '¡A pelear!' : '¡Vamos!'} color={level.boss ? C.red : C.green} onPress={() => { shutUp(); setPhase('learn'); }} style={{ alignSelf: 'stretch' }} />
        <Btn small title="Volver al mapa" color={C.card2} onPress={() => nav.back()} style={{ alignSelf: 'stretch' }} />
      </ScrollView>
    );
  }

  if (phase === 'fail') {
    return (
      <View style={st.center}>
        <Byte size={150} mood="sad" hat={state.hat} />
        <T size={24} bold center>¡Sin corazones!</T>
        <T center color={C.sub}>{level.boss ? `${world.villain.name} se ríe... por ahora. ` : ''}Cada error te mostró la respuesta. Puedes repasar las lecciones o intentar la prueba de nuevo.</T>
        <Btn testID="review-retry" title="Repasar lecciones y reintentar" icon="📘" onPress={restartFromLessons} style={{ alignSelf: 'stretch' }} />
        <Btn testID="retry" title="Reintentar solo la prueba" icon="🔁" color={C.card2} onPress={restart} style={{ alignSelf: 'stretch' }} />
        <Btn small title="Volver al mapa" color={C.card2} onPress={() => nav.back()} style={{ alignSelf: 'stretch' }} />
      </View>
    );
  }

  const header = (
    <View style={st.header}>
      <Pressable onPress={() => nav.back()} accessibilityLabel="Salir del nivel" testID="exit-level" hitSlop={10}>
        <Text style={{ color: C.sub, fontSize: 24, fontWeight: '900' }}>✕</Text>
      </Pressable>
      <Bar value={progress} color={world.color} />
      {counts ? (
        <Animated.View style={{ transform: [{ translateX: shake }] }}>
          <Hearts n={hearts} max={maxHearts} />
        </Animated.View>
      ) : (
        <Text style={st.safe} accessibilityLabel="Sin perder corazones">🛡️ {maxHearts}❤️</Text>
      )}
    </View>
  );

  if (phase === 'learn') {
    return (
      <View style={{ flex: 1 }}>
        {header}
        <ScrollView ref={scroll} contentContainerStyle={st.body}>
          <Text style={[st.type, { color: C.yellow }]}>📘 BYTE TE ENSEÑA · {idx + 1}/{n}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Byte size={64} mood="think" hat={state.hat} bounceKey={idx} />
            <T color={C.sub} size={14} style={{ flex: 1 }}>Primero aprendes, después practicas sin perder nada. Las preguntas que cuentan vienen al final.</T>
          </View>
          {lesson ? <LessonCard lesson={lesson} color={world.color} /> : null}
          <Btn testID="learn-next" title="¡Entendido! A practicar" icon="🧪" color={C.green} onPress={learnNext} />
          <View style={{ height: 30 }} />
        </ScrollView>
      </View>
    );
  }

  if (phase === 'testIntro') {
    return (
      <ScrollView contentContainerStyle={st.center}>
        <Byte size={130} mood={level.boss ? 'shock' : 'smug'} hat={state.hat} />
        <T size={26} bold center>¡Hora de la prueba!</T>
        <Card style={{ gap: 8 }}>
          <T size={16}>Ya aprendiste y practicaste los {n} retos. Ahora vienen otra vez, igual que en la práctica.</T>
          <T size={16} bold color={C.red}>Ahora sí: cada error quita un corazón ❤️ (tienes {maxHearts}).</T>
        </Card>
        <Btn testID="start-test" title={level.boss ? `¡Contra ${world.villain.name}!` : '¡Empezar la prueba!'} icon="❤️" color={level.boss ? C.red : C.green} onPress={() => { play('whoosh', 0.5); setPhase('test'); }} style={{ alignSelf: 'stretch' }} />
        <Btn testID="review-all" title="Repasar las lecciones antes" icon="📘" small color={C.card2} onPress={restartFromLessons} style={{ alignSelf: 'stretch' }} />
      </ScrollView>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {header}
      <ScrollView ref={scroll} contentContainerStyle={st.body} keyboardShouldPersistTaps="handled">
        <Text style={[st.type, { color: counts ? C.red : C.cyan }]}>
          {counts ? `❤️ PRUEBA · ${idx + 1}/${n}` : `🧪 PRÁCTICA · sin perder corazones · ${idx + 1}/${n}`} · {TYPE_LABEL[c.t]}
        </Text>
        <T size={19} bold>{c.q}</T>
        <View key={`${phase}-${run}-${idx}`} pointerEvents={done ? 'none' : 'auto'}>
          <ChallengeView c={c} name={state.name} onMistake={onMistake} onHint={onHint} onSolve={onSolve} />
        </View>
        {done ? (
          <Card style={[st.done, { borderColor: done.failed ? (counts ? C.red : C.orange) : C.green }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Byte size={64} mood={done.failed ? 'sad' : 'happy'} hat={state.hat} bounceKey={idx} />
              <View style={{ flex: 1 }}>
                <T bold size={18} color={done.failed ? (counts ? C.red : C.orange) : C.green}>{done.failed ? (counts ? '¡Ups!' : 'Casi, así se hace') : '¡Muy bien!'}</T>
                <T color={C.sub} size={14}>{done.quip}</T>
              </View>
            </View>
            <T size={15} style={{ lineHeight: 22 }}>{done.text}</T>
            {!counts && done.failed ? (
              <>
                <Btn testID="practice-again" title="Practicar otra vez" icon="🔁" color={C.orange} onPress={practiceAgain} />
                <Btn testID="review-lesson" title="Ver la lección" icon="📘" small color={C.card2} onPress={reviewLesson} />
              </>
            ) : null}
            <Btn
              testID="continue"
              title={counts ? (idx + 1 >= n ? 'Terminar nivel' : 'Siguiente pregunta') : idx + 1 >= n ? 'Ir a la prueba' : 'Siguiente lección'}
              small={!counts && done.failed}
              color={done.failed ? (counts ? C.red : C.card2) : C.green}
              onPress={next}
            />
          </Card>
        ) : null}
        <View style={{ height: banner && !done ? 150 : 30 }} />
      </ScrollView>
      {banner && !done ? (
        <Pressable onPress={() => setBanner(null)} style={[st.banner, { backgroundColor: banner.kind === 'bad' ? C.redDark : banner.kind === 'hint' ? '#9A3412' : C.greenDark }]} testID="banner">
          <Byte size={46} mood={banner.kind === 'bad' ? 'shock' : banner.kind === 'hint' ? 'think' : 'happy'} hat={state.hat} bounceKey={banner.n} />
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
  safe: { color: C.sub, fontWeight: '800', fontSize: 14 },
  done: { gap: 12, borderWidth: 2 },
  banner: {
    position: 'absolute', left: 10, right: 10, bottom: 10, borderRadius: R.m, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 10,
    shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 10, elevation: 10,
  },
  bannerText: { color: '#fff', fontSize: 14, flex: 1, lineHeight: 20, fontWeight: '600' },
});

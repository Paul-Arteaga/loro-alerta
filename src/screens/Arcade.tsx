import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { play, playMusic, say } from '../audio/sound';
import Byte from '../components/Byte';
import { Bar, Btn, Card, T } from '../components/ui';
import { ARCADE_ITEMS } from '../data/worlds';
import { shuffle } from '../game/logic';
import { Nav } from '../nav';
import { useStore } from '../store/store';
import { C, R } from '../theme';

const TIME = 60;

export default function Arcade({ nav }: { nav: Nav }) {
  const { state, set } = useStore();
  const [phase, setPhase] = useState<'ready' | 'play' | 'end'>('ready');
  // Solo cosas que ya se enseñaron: las de niveles terminados (o todas en modo prueba).
  const learned = useMemo(() => ARCADE_ITEMS.filter((it) => state.unlockAll || !!state.stars[it.level]), [state.stars, state.unlockAll]);
  const [deck, setDeck] = useState(() => shuffle(learned));
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [left, setLeft] = useState(TIME);
  const [last, setLast] = useState<{ ok: boolean; text: string } | null>(null);
  const [record, setRecord] = useState(false);
  const scoreRef = useRef(0);

  useEffect(() => {
    playMusic(phase === 'play' ? 'level' : 'menu');
  }, [phase]);

  useEffect(() => {
    if (phase !== 'play') return;
    const t = setInterval(() => {
      setLeft((l) => {
        const n = l - 1;
        if (n <= 10 && n > 0) play('tick', 0.6);
        if (n <= 0) end();
        return Math.max(n, 0);
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  const end = () => {
    setPhase('end');
    play('win');
    const best = scoreRef.current > state.arcadeBest;
    setRecord(best);
    if (best) set({ arcadeBest: scoreRef.current });
    say(best ? `¡Nuevo récord! ${scoreRef.current} puntos.` : `${scoreRef.current} puntos. ¡Otra vez!`);
  };

  const start = () => {
    if (!learned.length) return;
    setDeck(shuffle(learned));
    setI(0); setScore(0); scoreRef.current = 0; setCombo(0); setLeft(TIME); setLast(null);
    setPhase('play');
  };

  const answer = (saidBad: boolean) => {
    const it = deck[i % deck.length];
    const ok = saidBad === it.bad;
    if (ok) {
      const nc = combo + 1;
      const pts = nc >= 5 ? 2 : 1;
      play(nc % 5 === 0 ? 'star' : 'correct', 0.6);
      scoreRef.current += pts;
      setScore(scoreRef.current);
      setCombo(nc);
    } else {
      play('wrong');
      setCombo(0);
      setLeft((l) => Math.max(l - 5, 0));
    }
    setLast({ ok, text: `${it.bad ? '🚩 Trampa' : '✅ Seguro'}: ${it.why}` });
    setI(i + 1);
  };

  if (phase !== 'play') {
    return (
      <View style={st.center}>
        <Byte size={140} mood={phase === 'end' ? 'smug' : 'think'} hat={state.hat} />
        <T size={26} bold center>⚡ ¿Seguro o Trampa?</T>
        {phase === 'end' ? (
          <>
            <T size={40} bold center color={C.yellow} style={{ lineHeight: 50 }}>{score} puntos</T>
            {record ? <T bold center color={C.green}>🏆 ¡Nuevo récord!</T> : <T center color={C.sub}>Tu récord: {state.arcadeBest}</T>}
          </>
        ) : !learned.length ? (
          <T center color={C.sub}>
            Aquí solo salen cosas que ya aprendiste. Termina el primer nivel del mapa y vuelve: Byte te espera con el cronómetro.
          </T>
        ) : (
          <T center color={C.sub}>
            Solo salen cosas que ya aprendiste en los niveles ({learned.length} hasta ahora).{'\n'}{TIME} segundos. Decide rápido si cada cosa es segura o una trampa. 5 aciertos seguidos = puntos dobles. Cada error te quita 5 segundos.{'\n\n'}Récord: {state.arcadeBest}
          </T>
        )}
        {learned.length ? <Btn testID="arcade-start" title={phase === 'end' ? 'Otra vez' : '¡Empezar!'} color={C.orange} onPress={start} style={{ alignSelf: 'stretch' }} /> : null}
        <Btn small title="Volver" color={C.card2} onPress={() => nav.back()} style={{ alignSelf: 'stretch' }} />
      </View>
    );
  }

  const it = deck[i % deck.length];
  return (
    <View style={{ flex: 1, padding: 16, gap: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Pressable onPress={() => { setPhase('ready'); }} hitSlop={10}><Text style={{ color: C.sub, fontSize: 24 }}>✕</Text></Pressable>
        <Bar value={left / TIME} color={left <= 10 ? C.red : C.orange} />
        <Text style={st.time} testID="arcade-time">{left}s</Text>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={st.score} testID="arcade-score">⭐ {score}</Text>
        <Text style={[st.score, { color: combo >= 5 ? C.yellow : C.sub }]}>{combo >= 5 ? `🔥 x2 (${combo})` : `Racha ${combo}`}</Text>
      </View>
      <Card style={st.card}>
        <Text style={st.q}>{it.q}</Text>
        <Text style={st.item}>{it.x}</Text>
      </Card>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Btn testID="arcade-safe" title={it.labels?.[0] ?? 'Seguro'} icon="✅" color={C.green} onPress={() => answer(false)} style={{ flex: 1 }} sound="none" />
        <Btn testID="arcade-bad" title={it.labels?.[1] ?? 'Trampa'} icon="🚩" color={C.red} onPress={() => answer(true)} style={{ flex: 1 }} sound="none" />
      </View>
      {last ? (
        <View style={[st.last, { backgroundColor: last.ok ? C.greenDark : C.redDark }]}>
          <Text style={{ color: '#fff', fontWeight: '600' }}>{last.ok ? '¡Bien! ' : '¡Ups! −5s · '}{last.text}</Text>
        </View>
      ) : null}
    </View>
  );
}

const st = StyleSheet.create({
  center: { flex: 1, padding: 22, gap: 14, alignItems: 'center', justifyContent: 'center' },
  time: { color: C.text, fontWeight: '900', fontSize: 18, width: 44, textAlign: 'right' },
  score: { color: C.yellow, fontWeight: '900', fontSize: 18 },
  card: { minHeight: 180, alignItems: 'center', justifyContent: 'center', gap: 12, borderRadius: R.l },
  q: { color: C.muted, fontSize: 13, textAlign: 'center' },
  item: { color: C.text, fontSize: 21, fontWeight: '800', textAlign: 'center', lineHeight: 29 },
  last: { borderRadius: R.m, padding: 12 },
});

import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { play } from '../audio/sound';
import { Spot } from '../game/types';
import { C, R } from '../theme';
import { CProps } from './common';

type Seg = { text: string; flag?: string; key: string };

export default function SpotView({ c, onMistake, onHint, onSolve }: CProps<Spot>) {
  const segs: Seg[] = useMemo(
    () => c.parts.map((p, i) => (typeof p === 'string' ? { text: p, key: `p${i}` } : { text: p.f, flag: p.why, key: `p${i}` })),
    [c],
  );
  // remitente: si hay fromFlag, ese trozo es una señal
  const fromSegs: Seg[] = useMemo(() => {
    if (!c.fromFlag) return [{ text: c.from, key: 'from' }];
    const why = `Mira bien quién lo envía: «${c.fromFlag}» no es una dirección oficial ni confiable.`;
    const i = c.from.indexOf(c.fromFlag);
    if (i < 0) return [{ text: c.from, flag: why, key: 'fromF' }];
    return [
      { text: c.from.slice(0, i), key: 'from0' },
      { text: c.fromFlag, flag: why, key: 'fromF' },
      { text: c.from.slice(i + c.fromFlag.length), key: 'from1' },
    ].filter((s) => s.text);
  }, [c]);
  const total = [...segs, ...fromSegs].filter((s) => s.flag).length;
  const [found, setFound] = useState<Record<string, boolean>>({});
  const [missed, setMissed] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);
  const nFound = Object.keys(found).length;

  const tap = (s: Seg) => {
    if (done || found[s.key]) return;
    if (s.flag) {
      const next = { ...found, [s.key]: true };
      setFound(next);
      if (Object.keys(next).length === total) {
        setDone(true);
        play('correct');
        const whys = [...fromSegs, ...segs].filter((x) => x.flag).map((x) => `🚩 ${x.flag}`);
        onSolve(`¡Encontraste las ${total} señales!\n\n${whys.join('\n')}`);
      } else {
        play('pop');
        onHint(`🚩 ${s.flag}`);
      }
    } else if (!missed[s.key]) {
      setMissed({ ...missed, [s.key]: true });
      play('wrong');
      onMistake('Esa parte se ve normal. Busca lo que no calza: enlaces, urgencias, pedidos raros, remitentes extraños.');
    }
  };

  const render = (list: Seg[], style?: object) =>
    list.map((s) => (
      <Text
        key={s.key}
        testID={s.flag ? `flag-${s.key}` : `seg-${s.key}`}
        onPress={() => tap(s)}
        suppressHighlighting
        style={[style, found[s.key] && st.found, missed[s.key] && st.missed]}
      >
        {s.text}
      </Text>
    ));

  const header = {
    email: '📧 Correo',
    sms: '💬 SMS',
    web: '🌐 Página web',
    chat: '💚 Chat',
    post: '📸 Publicación',
  }[c.kind];

  return (
    <View style={{ gap: 10 }}>
      <View style={st.counter}>
        <Text style={st.counterText}>🔎 Señales encontradas: {nFound} / {total}</Text>
      </View>
      <View style={st.box}>
        <Text style={st.kind}>{header}</Text>
        <Text style={st.from}>
          <Text style={{ color: C.muted }}>{c.kind === 'web' ? '🔒 ' : c.kind === 'email' ? 'De: ' : ''}</Text>
          {render(fromSegs)}
        </Text>
        {c.subject ? (
          <Text style={st.subject}>
            <Text style={{ color: C.muted }}>Asunto: </Text>
            {c.subject}
          </Text>
        ) : null}
        <View style={st.sep} />
        <Text style={st.body}>{render(segs)}</Text>
      </View>
      <Text style={st.help}>Toca directamente las partes sospechosas del mensaje.</Text>
    </View>
  );
}

const st = StyleSheet.create({
  counter: { alignSelf: 'flex-start', backgroundColor: C.card2, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  counterText: { color: C.yellow, fontWeight: '800' },
  box: { backgroundColor: '#F8FAFC', borderRadius: R.m, padding: 16 },
  kind: { color: '#64748B', fontSize: 12, fontWeight: '700', marginBottom: 6 },
  from: { color: '#0F172A', fontSize: 15, fontWeight: '700' },
  subject: { color: '#0F172A', fontSize: 15, marginTop: 4 },
  sep: { height: 1, backgroundColor: '#CBD5E1', marginVertical: 10 },
  body: { color: '#0F172A', fontSize: 16, lineHeight: 25 },
  found: { backgroundColor: '#FDE047', color: '#7C2D12', fontWeight: '800', textDecorationLine: 'underline' },
  missed: { backgroundColor: '#FECDD3' },
  help: { color: C.muted, fontSize: 13, textAlign: 'center' },
});

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { play } from '../audio/sound';
import { shuffle } from '../game/logic';
import { Chat } from '../game/types';
import { C, R } from '../theme';
import { CProps } from './common';

type Msg = { me: boolean; text: string };

export default function ChatView({ c, onMistake, onHint, onSolve }: CProps<Chat>) {
  const [step, setStep] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(true);
  const [wrong, setWrong] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const opts = useMemo(() => (step < c.steps.length ? shuffle(c.steps[step].opts) : []), [c, step]);

  const theySay = (text: string, then?: () => void) => {
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      play('pop', 0.6);
      setMsgs((m) => [...m, { me: false, text }]);
      then?.();
    }, 650);
  };
  useEffect(() => {
    theySay(c.steps[0].them);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [c]);

  const choose = (o: { text: string; ok?: boolean; why: string }) => {
    if (typing || finished) return;
    if (!o.ok) {
      play('wrong');
      setWrong({ ...wrong, [o.text]: true });
      onMistake(o.why);
      return;
    }
    play('correct', 0.6);
    setMsgs((m) => [...m, { me: true, text: o.text }]);
    setWrong({});
    const ns = step + 1;
    setStep(ns);
    if (ns < c.steps.length) {
      onHint(`✅ ${o.why}`);
      theySay(c.steps[ns].them);
    } else {
      setFinished(true);
      theySay(c.end, () => onSolve(`${o.why}\n\n💬 ${c.who}: «${c.end}»`));
    }
  };

  return (
    <View style={{ gap: 10 }}>
      <View style={st.head}>
        <Text style={{ fontSize: 26 }}>{c.avatar}</Text>
        <View>
          <Text style={st.who}>{c.who}</Text>
          <Text style={st.status}>{typing ? 'escribiendo…' : 'en línea'}</Text>
        </View>
      </View>
      <View style={st.thread}>
        {msgs.map((m, i) => (
          <View key={i} style={[st.bubble, m.me ? st.me : st.them]}>
            <Text style={[st.bt, m.me && { color: '#052E16' }]}>{m.text}</Text>
          </View>
        ))}
        {typing ? (
          <View style={[st.bubble, st.them]}>
            <Text style={st.bt}>• • •</Text>
          </View>
        ) : null}
      </View>
      {!typing && !finished ? (
        <View style={{ gap: 8 }}>
          <Text style={st.help}>¿Qué respondes?</Text>
          {opts.map((o, i) => (
            <Pressable
              key={o.text}
              testID={`reply-${o.ok ? 'ok' : 'bad'}-${i}`}
              disabled={!!wrong[o.text]}
              onPress={() => choose(o)}
              style={({ pressed }) => [st.opt, wrong[o.text] && st.optBad, pressed && { opacity: 0.7 }]}
            >
              <Text style={[st.optText, wrong[o.text] && { textDecorationLine: 'line-through', color: C.muted }]}>{o.text}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const st = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#075E54', padding: 10, borderRadius: R.m },
  who: { color: '#FFFFFF', fontWeight: '800', fontSize: 16 },
  status: { color: '#C7F9E9', fontSize: 12 },
  thread: { backgroundColor: '#0F1A2E', borderRadius: R.m, padding: 10, gap: 8, minHeight: 90 },
  bubble: { maxWidth: '85%', paddingHorizontal: 12, paddingVertical: 9, borderRadius: 14 },
  them: { alignSelf: 'flex-start', backgroundColor: C.card2, borderTopLeftRadius: 4 },
  me: { alignSelf: 'flex-end', backgroundColor: '#86EFAC', borderTopRightRadius: 4 },
  bt: { color: C.text, fontSize: 15, lineHeight: 21 },
  help: { color: C.sub, fontWeight: '700' },
  opt: { backgroundColor: C.card, borderRadius: R.m, padding: 13, borderWidth: 2, borderColor: C.line },
  optBad: { borderColor: C.redDark, opacity: 0.6 },
  optText: { color: C.text, fontSize: 15, lineHeight: 21 },
});

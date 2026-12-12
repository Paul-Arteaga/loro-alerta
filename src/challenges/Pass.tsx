import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { play } from '../audio/sound';
import { Bar, Btn } from '../components/ui';
import { CHECK_LABEL, passCheck, passStrength } from '../game/logic';
import { Pass } from '../game/types';
import { C, R } from '../theme';
import { CProps } from './common';

const WORDS = ['tostada', 'volcan', 'pinguino', 'lunes', 'paraguas', 'trompeta', 'jirafa', 'empanada', 'cohete', 'calcetin',
  'cactus', 'tetera', 'dinosaurio', 'nube', 'mochila', 'brocoli', 'tambor', 'linterna', 'pulpo', 'sandia', 'escoba', 'micro'];
const SYMS = '!#$%&*?@+';
const cap = (w: string) => w[0].toUpperCase() + w.slice(1);

export function ideaPassphrase(): string {
  const ws = [...WORDS].sort(() => Math.random() - 0.5).slice(0, 4).map((w, i) => (i % 2 ? w : cap(w)));
  return `${ws.join('-')}-${10 + Math.floor(Math.random() * 89)}${SYMS[Math.floor(Math.random() * SYMS.length)]}`;
}

const STRENGTH = [
  { label: 'Patética', color: C.red, byte: '¡Adivinator la rompe antes de que termines de escribirla!' },
  { label: 'Débil', color: C.orange, byte: 'Mmm... un estafador con paciencia la saca.' },
  { label: 'Pasable', color: C.yellow, byte: 'Vamos bien. Un poco más larga y quedo tranquilo.' },
  { label: 'Fuerte', color: C.green, byte: '¡Eso! Adivinator empieza a sudar aceite.' },
  { label: 'Blindada', color: C.cyan, byte: '¡Blindada! Ni yo, el loro más desconfiado, la adivino.' },
];

export default function PassView({ c, name, onSolve }: CProps<Pass>) {
  const [p, setP] = useState('');
  const [show, setShow] = useState(true);
  const res = useMemo(() => c.checks.map((k) => ({ k, ok: passCheck(k, p, name) })), [p, c, name]);
  const all = res.every((r) => r.ok);
  const s = passStrength(p);
  const lvl = STRENGTH[s.score];
  return (
    <View style={{ gap: 12 }}>
      <View style={st.inputRow}>
        <TextInput
          testID="pass-input"
          value={p}
          onChangeText={setP}
          secureTextEntry={!show}
          autoCapitalize="none"
          autoCorrect={false}
          placeholder="Escribe tu contraseña aquí"
          placeholderTextColor={C.muted}
          style={st.input}
        />
        <Text style={st.eye} onPress={() => setShow(!show)} accessibilityRole="button">{show ? '🙈' : '👁️'}</Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Bar value={p ? (s.score + 1) / 5 : 0} color={lvl.color} />
        <Text style={[st.lvl, { color: lvl.color }]}>{p ? lvl.label : ''}</Text>
      </View>
      {p ? (
        <Text style={st.crack}>
          🤖 Adivinator la adivina en: <Text style={{ fontWeight: '900', color: lvl.color }}>{s.crack}</Text>
          {'\n'}🦜 {lvl.byte}
        </Text>
      ) : null}
      <View style={st.checks}>
        {res.map((r) => (
          <Text key={r.k} style={[st.check, r.ok && { color: C.green }]}>
            {r.ok ? '✅' : '⬜'} {CHECK_LABEL[r.k]}
          </Text>
        ))}
      </View>
      <Btn small title="Dame una idea" icon="💡" color={C.purple} onPress={() => { setP(ideaPassphrase()); setShow(true); }} />
      <Btn
        testID="pass-save"
        title="Guardar en la bóveda"
        icon="🔐"
        disabled={!all}
        onPress={() => {
          play('unlock');
          onSolve(`${c.tip}\n\n(Tranquilo: esta contraseña no se guarda en ninguna parte. No uses aquí tus claves reales.)`);
        }}
      />
    </View>
  );
}

const st = StyleSheet.create({
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card2, borderRadius: R.m, borderWidth: 2, borderColor: C.line },
  input: { flex: 1, color: C.text, fontSize: 18, padding: 14, fontFamily: 'monospace' },
  eye: { fontSize: 22, paddingHorizontal: 14 },
  lvl: { fontWeight: '900', width: 80, textAlign: 'right' },
  crack: { color: C.sub, fontSize: 14, lineHeight: 21 },
  checks: { backgroundColor: C.card, borderRadius: R.m, padding: 12, gap: 6 },
  check: { color: C.sub, fontSize: 14 },
});

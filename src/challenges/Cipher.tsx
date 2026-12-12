import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { play } from '../audio/sound';
import { Btn } from '../components/ui';
import { caesar } from '../game/logic';
import { Cipher } from '../game/types';
import { C, R } from '../theme';
import { CProps } from './common';

const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export default function CipherView({ c, onMistake, onSolve }: CProps<Cipher>) {
  const enc = useMemo(() => caesar(c.plain, c.shift), [c]);
  const [k, setK] = useState(0);
  const [tries, setTries] = useState(0);
  const preview = caesar(enc, -k);
  const turn = (d: number) => {
    play('tick');
    setK((v) => (v + d + 26) % 26);
  };
  return (
    <View style={{ gap: 14 }}>
      <View style={st.box}>
        <Text style={st.label}>Mensaje secreto</Text>
        <Text style={st.enc} testID="cipher-enc">{enc}</Text>
      </View>
      <View style={st.wheel}>
        <Btn small title="◀" onPress={() => turn(-1)} color={C.purple} sound="none" testID="cipher-minus" />
        <View style={{ alignItems: 'center', flex: 1 }}>
          <Text style={st.label}>Giro de la rueda</Text>
          <Text style={st.k} testID="cipher-k">{k}</Text>
          <Text style={st.map}>{A.slice(0, 6).split('').map((ch) => `${caesar(ch, k)}→${ch}`).join('  ')}</Text>
        </View>
        <Btn small title="▶" onPress={() => turn(1)} color={C.purple} sound="none" testID="cipher-plus" />
      </View>
      <View style={[st.box, { borderColor: C.cyan }]}>
        <Text style={st.label}>Así se lee con este giro</Text>
        <Text style={st.dec}>{preview}</Text>
      </View>
      {tries >= 2 ? <Text style={st.hint}>💡 Pista: gira hasta que aparezcan palabras de verdad en español. El giro correcto está entre 1 y 25.</Text> : null}
      <Btn
        testID="cipher-ok"
        title="¡Lo descifré!"
        icon="🔓"
        onPress={() => {
          if (k === c.shift % 26) {
            play('unlock');
            onSolve(`«${c.plain}»\n\n${c.why}`);
          } else {
            play('wrong');
            setTries(tries + 1);
            onMistake('Eso todavía parece sopa de letras. Sigue girando la rueda hasta que se lea en español.');
          }
        }}
      />
    </View>
  );
}

const st = StyleSheet.create({
  box: { backgroundColor: C.card, borderRadius: R.m, padding: 14, borderWidth: 2, borderColor: C.line, gap: 6 },
  label: { color: C.muted, fontSize: 12, fontWeight: '800', textTransform: 'uppercase' },
  enc: { color: C.yellow, fontSize: 20, fontWeight: '900', fontFamily: 'monospace', letterSpacing: 1 },
  dec: { color: C.text, fontSize: 20, fontWeight: '800', fontFamily: 'monospace', letterSpacing: 1 },
  wheel: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  k: { color: C.cyan, fontSize: 34, fontWeight: '900' },
  map: { color: C.sub, fontSize: 11, fontFamily: 'monospace' },
  hint: { color: C.yellow, fontSize: 13 },
});

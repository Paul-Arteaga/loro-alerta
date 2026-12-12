import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, TextInput, View } from 'react-native';
import { play, playMusic, say, unlockAudio } from '../audio/sound';
import Byte, { Mood } from '../components/Byte';
import { Btn, Card, T } from '../components/ui';
import { useStore } from '../store/store';
import { C, R } from '../theme';

const SLIDES: { mood: Mood; text: string }[] = [
  { mood: 'shock', text: '¡Graaak! ¿Quién anda ahí? ¿Eres un hacker? ¿Un bot? ¿Mi reflejo otra vez?' },
  { mood: 'smug', text: 'Ah, eres humano. Perdón. Soy Byte, el loro detective más desconfiado de internet. Desconfío hasta del Wi-Fi de mi jaula.' },
  { mood: 'think', text: 'Hay estafadores, virus y villanos que quieren tus claves. Recorreremos 8 mundos y 40 niveles para ganarles con lógica, ojo de detective y mucho humor.' },
  { mood: 'happy', text: 'Antes de partir... ¿cómo te llamo? (Tranquilo: tu nombre no sale de este aparato. Igual lo voy a vigilar.)' },
];

export default function Onboarding() {
  const { set } = useStore();
  const [i, setI] = useState(0);
  const [name, setName] = useState('');
  const s = SLIDES[i];
  useEffect(() => {
    if (i > 0) say(s.text);
  }, [i]);
  const next = () => {
    unlockAudio();
    playMusic('menu');
    if (i < SLIDES.length - 1) {
      play('whoosh', 0.5);
      setI(i + 1);
    } else {
      play('unlock');
      set({ onboarded: true, name: name.trim() || 'Detective' });
    }
  };
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={st.wrap}>
      <T size={30} bold center color={C.green}>🦜 Loro Alerta</T>
      <T center color={C.sub}>Aprende ciberseguridad sin que te pelen</T>
      <View style={{ alignItems: 'center', marginVertical: 18 }}>
        <Byte size={170} mood={s.mood} bounceKey={i} hat={i >= 2 ? 'detective' : 'none'} />
      </View>
      <Card>
        <T size={17} style={{ lineHeight: 25 }}>{s.text}</T>
      </Card>
      {i === SLIDES.length - 1 ? (
        <TextInput
          testID="name-input"
          value={name}
          onChangeText={setName}
          placeholder="Tu nombre o apodo"
          placeholderTextColor={C.muted}
          style={st.input}
          maxLength={20}
          onSubmitEditing={next}
        />
      ) : null}
      <View style={{ flex: 1 }} />
      <Btn testID="onb-next" title={i === SLIDES.length - 1 ? '¡A cazar estafadores!' : i === 0 ? 'Hola, Byte 👋' : 'Siguiente'} onPress={next} />
      <View style={st.dots}>
        {SLIDES.map((_, k) => (
          <View key={k} style={[st.dot, k === i && { backgroundColor: C.green, width: 22 }]} />
        ))}
      </View>
    </KeyboardAvoidingView>
  );
}

const st = StyleSheet.create({
  wrap: { flex: 1, padding: 22, gap: 10 },
  input: { backgroundColor: C.card2, color: C.text, fontSize: 18, padding: 14, borderRadius: R.m, borderWidth: 2, borderColor: C.line, marginTop: 6 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.line },
});

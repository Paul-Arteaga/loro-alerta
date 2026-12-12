import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, TextInput, View } from 'react-native';
import { play, say } from '../audio/sound';
import { Btn, Card, T } from '../components/ui';
import { Nav } from '../nav';
import { useStore } from '../store/store';
import { C, R } from '../theme';

function Row({ label, sub, value, onChange, testID }: { label: string; sub?: string; value: boolean; onChange: (v: boolean) => void; testID?: string }) {
  return (
    <View style={st.row}>
      <View style={{ flex: 1 }}>
        <T bold>{label}</T>
        {sub ? <T size={13} color={C.sub}>{sub}</T> : null}
      </View>
      <Switch testID={testID} value={value} onValueChange={onChange} trackColor={{ true: C.green, false: C.line }} thumbColor="#fff" />
    </View>
  );
}

export default function Settings({ nav }: { nav: Nav }) {
  const { state, set, reset } = useStore();
  const [name, setName] = useState(state.name);
  const [confirm, setConfirm] = useState(false);
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
      <T size={26} bold>⚙️ Ajustes</T>
      <Card style={{ gap: 12 }}>
        <Row label="🔊 Efectos de sonido" value={state.sfx} onChange={(v) => set({ sfx: v })} testID="sw-sfx" />
        <Row label="🎵 Música" value={state.music} onChange={(v) => set({ music: v })} testID="sw-music" />
        <Row label="🦜 Voz de Byte" sub="Byte lee en voz alta lo que dice" value={state.voice} onChange={(v) => set({ voice: v })} testID="sw-voice" />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Btn small title="Probar sonido" color={C.purple} onPress={() => play('win')} style={{ flex: 1 }} sound="none" />
          <Btn small title="Probar voz" color={C.purple} onPress={() => say('¡Hola! Soy Byte, y desconfío de todo.')} style={{ flex: 1 }} />
        </View>
      </Card>
      <Card style={{ gap: 10 }}>
        <T bold>Tu nombre</T>
        <TextInput value={name} onChangeText={setName} style={st.input} maxLength={20} placeholderTextColor={C.muted} />
        <Btn small title="Guardar nombre" onPress={() => set({ name: name.trim() || state.name })} />
      </Card>
      <Card style={{ gap: 12 }}>
        <Row
          label="🧪 Modo prueba"
          sub="Abre los 40 niveles sin tener que ganar los anteriores"
          value={state.unlockAll}
          onChange={(v) => set({ unlockAll: v })}
          testID="sw-unlock"
        />
        <Btn
          small
          title={confirm ? '¿Seguro? Toca otra vez para borrar' : 'Borrar mi progreso'}
          color={C.red}
          onPress={() => {
            if (confirm) { reset(); setConfirm(false); } else setConfirm(true);
          }}
        />
      </Card>
      <T color={C.muted} size={12} center>
        Loro Alerta 1.0 · Juego educativo de ciberseguridad. Todo lo que escribes se queda en este aparato. Las marcas, sitios y estafas del juego son inventados.
      </T>
      <Btn small title="Volver" color={C.card2} onPress={() => nav.back()} />
    </ScrollView>
  );
}
const st = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { backgroundColor: C.card2, color: C.text, fontSize: 16, padding: 12, borderRadius: R.s, borderWidth: 1, borderColor: C.line },
});

import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { play, unlockAudio } from '../audio/sound';
import { C, R } from '../theme';

export function Btn({
  title, onPress, color = C.green, dark, disabled, small, style, testID, sound = 'tap', icon,
}: {
  title: string; onPress: () => void; color?: string; dark?: string; disabled?: boolean; small?: boolean;
  style?: StyleProp<ViewStyle>; testID?: string; sound?: 'tap' | 'none'; icon?: string;
}) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={title}
      disabled={disabled}
      onPress={() => {
        unlockAudio();
        if (sound === 'tap') play('tap', 0.5);
        onPress();
      }}
      style={({ pressed }) => [
        st.btn,
        small && st.btnSmall,
        { backgroundColor: disabled ? C.line : color, borderBottomColor: disabled ? C.card : dark ?? shade(color) },
        pressed && !disabled && { transform: [{ translateY: 3 }], borderBottomWidth: 2 },
        style,
      ]}
    >
      <Text style={[st.btnText, small && { fontSize: 15 }, disabled && { color: C.muted }]}>
        {icon ? `${icon}  ` : ''}
        {title}
      </Text>
    </Pressable>
  );
}

export function shade(hex: string, k = 0.65) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k), g = Math.round(((n >> 8) & 255) * k), b = Math.round((n & 255) * k);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function Card({ children, style, testID }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; testID?: string }) {
  return <View style={[st.card, style]} testID={testID}>{children}</View>;
}

export function T({ children, style, size = 16, bold, color = C.text, center }: {
  children: React.ReactNode; style?: StyleProp<TextStyle>; size?: number; bold?: boolean; color?: string; center?: boolean;
}) {
  return (
    <Text style={[{ color, fontSize: size, fontWeight: bold ? '800' : '400', lineHeight: size * 1.35, textAlign: center ? 'center' : undefined }, style]}>
      {children}
    </Text>
  );
}

export function Hearts({ n, max }: { n: number; max: number }) {
  return (
    <View style={{ flexDirection: 'row' }} accessibilityLabel={`${n} corazones`}>
      {Array.from({ length: max }).map((_, i) => (
        <Text key={i} style={{ fontSize: 18, opacity: i < n ? 1 : 0.25 }}>
          {i < n ? '❤️' : '🖤'}
        </Text>
      ))}
    </View>
  );
}

export function Bar({ value, color = C.green, height = 12 }: { value: number; color?: string; height?: number }) {
  const w = useRef(new Animated.Value(value)).current;
  useEffect(() => {
    Animated.timing(w, { toValue: value, duration: 350, useNativeDriver: false }).start();
  }, [value, w]);
  return (
    <View style={{ height, backgroundColor: C.line, borderRadius: height, overflow: 'hidden', flex: 1 }}>
      <Animated.View
        style={{ height, backgroundColor: color, borderRadius: height, width: w.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }}
      />
    </View>
  );
}

export function Stars({ n, size = 22 }: { n: number; size?: number }) {
  return (
    <Text style={{ fontSize: size }} accessibilityLabel={`${n} de 3 estrellas`}>
      {[0, 1, 2].map((i) => (i < n ? '⭐' : '☆')).join('')}
    </Text>
  );
}

/** Animación de sacudida para un error. Devuelve [valor, disparar]. */
export function useShake(): [Animated.Value, () => void] {
  const v = useRef(new Animated.Value(0)).current;
  const go = () => {
    v.setValue(0);
    Animated.sequence(
      [10, -10, 7, -7, 3, 0].map((x) => Animated.timing(v, { toValue: x, duration: 45, useNativeDriver: false })),
    ).start();
  };
  return [v, go];
}

/** Lluvia de confeti simple. */
export function Confetti({ count = 28 }: { count?: number }) {
  const items = useRef(
    Array.from({ length: count }).map(() => ({
      x: Math.random() * 100,
      d: 1200 + Math.random() * 1400,
      e: ['🎉', '⭐', '🔐', '🛡️', '✨', '🍪'][Math.floor(Math.random() * 6)],
      v: new Animated.Value(0),
    })),
  ).current;
  useEffect(() => {
    items.forEach((it) =>
      Animated.timing(it.v, { toValue: 1, duration: it.d, easing: Easing.in(Easing.quad), useNativeDriver: false }).start(),
    );
  }, [items]);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {items.map((it, i) => (
        <Animated.Text
          key={i}
          style={{
            position: 'absolute',
            left: `${it.x}%`,
            fontSize: 22,
            opacity: it.v.interpolate({ inputRange: [0, 0.8, 1], outputRange: [1, 1, 0] }),
            top: it.v.interpolate({ inputRange: [0, 1], outputRange: ['-5%', '95%'] }),
            transform: [{ rotate: it.v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${(i % 2 ? 1 : -1) * 540}deg`] }) }],
          }}
        >
          {it.e}
        </Animated.Text>
      ))}
    </View>
  );
}

const st = StyleSheet.create({
  btn: {
    paddingVertical: 15, paddingHorizontal: 18, borderRadius: R.m, alignItems: 'center', justifyContent: 'center',
    borderBottomWidth: 5,
  },
  btnSmall: { paddingVertical: 10, paddingHorizontal: 14, borderBottomWidth: 4 },
  btnText: { color: '#FFFFFF', fontSize: 17, fontWeight: '800', letterSpacing: 0.3 },
  card: { backgroundColor: C.card, borderRadius: R.m, padding: 16, borderWidth: 1, borderColor: C.line },
});

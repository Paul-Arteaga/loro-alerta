import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { play } from '../audio/sound';
import type { HatId } from '../store/store';

export type Mood = 'happy' | 'shock' | 'sad' | 'smug' | 'think';

/** Byte, el loro detective. Dibujo original en SVG. */
export function ByteArt({ size = 120, mood = 'happy', hat = 'none' }: { size?: number; mood?: Mood; hat?: HatId }) {
  const pupil = mood === 'shock' ? 3 : 5;
  const eyeY = mood === 'sad' ? 47 : 45;
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      {/* cola */}
      <Path d="M52 92 L40 118 L56 108 L60 118 L66 98 Z" fill="#1D4ED8" />
      <Path d="M58 94 L54 116 L64 104 Z" fill="#DC2626" />
      {/* cuerpo */}
      <Ellipse cx="62" cy="78" rx="27" ry="30" fill="#16A34A" />
      <Ellipse cx="66" cy="84" rx="15" ry="20" fill="#FDE047" />
      {/* ala */}
      <Path d="M40 70 Q30 92 50 104 Q46 86 54 74 Z" fill="#15803D" />
      <Path d="M42 92 Q44 100 50 104 Q46 96 47 90 Z" fill="#2563EB" />
      {/* patas */}
      <Path d="M56 106 l-4 8 M56 106 l2 8 M70 106 l-2 8 M70 106 l4 8" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
      {/* cabeza */}
      <Circle cx="64" cy="44" r="25" fill="#22C55E" />
      <Ellipse cx="74" cy="50" rx="12" ry="11" fill="#F8FAFC" />
      {/* pico */}
      <Path d="M80 44 Q100 44 96 62 Q90 54 80 56 Z" fill="#F59E0B" />
      <Path d="M80 56 Q88 56 92 62 Q86 64 80 60 Z" fill="#B45309" />
      {/* ojo */}
      <Circle cx="72" cy={eyeY} r="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
      {mood === 'happy' || mood === 'smug' ? (
        <Path d={`M66 ${eyeY + 1} Q72 ${eyeY - 6} 78 ${eyeY + 1}`} stroke="#0F172A" strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : (
        <Circle cx={mood === 'think' ? 75 : 73} cy={mood === 'think' ? eyeY - 2 : eyeY} r={pupil} fill="#0F172A" />
      )}
      {/* lupa de detective */}
      {mood === 'think' && (
        <G>
          <Circle cx="98" cy="86" r="10" fill="#BAE6FD" fillOpacity="0.5" stroke="#78350F" strokeWidth="3" />
          <Path d="M91 93 L82 104" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        </G>
      )}
      {/* ceja */}
      {mood === 'shock' && <Path d="M63 32 Q72 26 81 32" stroke="#0F172A" strokeWidth="3" fill="none" strokeLinecap="round" />}
      {mood === 'sad' && <Path d="M64 36 L80 32" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />}
      {mood === 'smug' && <Path d="M64 33 L80 37" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />}
      {mood === 'sad' && <Path d="M70 56 q-2 6 0 8 q2 -2 0 -8" fill="#60A5FA" />}
      {/* cresta */}
      {hat === 'none' && <Path d="M52 22 Q50 8 60 12 Q60 2 70 8 Q66 16 64 20 Z" fill="#DC2626" />}
      <Hat hat={hat} />
    </Svg>
  );
}

function Hat({ hat }: { hat: HatId }) {
  switch (hat) {
    case 'detective':
      return (
        <G>
          <Path d="M40 28 Q64 0 88 28 Z" fill="#92400E" />
          <Path d="M36 28 L92 28 L96 32 L32 32 Z" fill="#78350F" />
          <Path d="M50 14 L78 14" stroke="#B45309" strokeWidth="2" />
        </G>
      );
    case 'aluminio':
      return <Path d="M40 26 L64 2 L88 26 Q64 34 40 26 Z" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />;
    case 'fiesta':
      return (
        <G>
          <Path d="M50 24 L66 -2 L80 24 Z" fill="#EC4899" />
          <Path d="M56 14 L74 14 M53 19 L77 19" stroke="#FDE047" strokeWidth="3" />
          <Circle cx="66" cy="-1" r="4" fill="#FDE047" />
        </G>
      );
    case 'audifonos':
      return (
        <G>
          <Path d="M42 44 Q42 14 64 14 Q86 14 86 44" stroke="#111827" strokeWidth="5" fill="none" />
          <Rect x="34" y="38" width="12" height="18" rx="5" fill="#A855F7" />
          <Rect x="82" y="34" width="10" height="16" rx="5" fill="#A855F7" />
        </G>
      );
    case 'boina':
      return (
        <G>
          <Ellipse cx="62" cy="22" rx="26" ry="10" fill="#1F2937" />
          <Circle cx="62" cy="12" r="3" fill="#1F2937" />
        </G>
      );
    case 'copa':
      return (
        <G>
          <Rect x="48" y="-2" width="30" height="26" fill="#111827" />
          <Rect x="48" y="16" width="30" height="5" fill="#DC2626" />
          <Rect x="38" y="22" width="50" height="6" rx="3" fill="#111827" />
        </G>
      );
    case 'hacker':
      return <Path d="M36 50 Q34 10 64 10 Q94 10 92 44 L86 44 Q86 24 64 22 Q44 22 42 50 Z" fill="#334155" />;
    case 'corona':
      return (
        <G>
          <Path d="M44 26 L44 8 L54 18 L64 4 L74 18 L84 8 L84 26 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <Circle cx="64" cy="20" r="3" fill="#EF4444" />
        </G>
      );
    default:
      return null;
  }
}

/** Byte animado: se balancea, y si lo tocas grazna. */
export default function Byte({ size = 120, mood = 'happy', hat = 'none', bounceKey }: { size?: number; mood?: Mood; hat?: HatId; bounceKey?: unknown }) {
  const bob = useRef(new Animated.Value(0)).current;
  const pop = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
        Animated.timing(bob, { toValue: 0, duration: 900, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [bob]);
  useEffect(() => {
    pop.setValue(0.8);
    Animated.spring(pop, { toValue: 1, friction: 3, useNativeDriver: false }).start();
  }, [bounceKey, mood, pop]);
  const translateY = bob.interpolate({ inputRange: [0, 1], outputRange: [0, -6] });
  const rotate = bob.interpolate({ inputRange: [0, 1], outputRange: ['-3deg', '3deg'] });
  return (
    <Pressable onPress={() => play('squawk')} accessibilityLabel="Byte, el loro">
      <Animated.View style={{ transform: [{ translateY }, { rotate }, { scale: pop }] }}>
        <ByteArt size={size} mood={mood} hat={hat} />
      </Animated.View>
    </Pressable>
  );
}

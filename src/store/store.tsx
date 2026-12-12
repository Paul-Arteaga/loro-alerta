import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { configureSound } from '../audio/sound';
import { ALL_LEVELS } from '../data/worlds';

export type HatId = 'none' | 'detective' | 'aluminio' | 'fiesta' | 'audifonos' | 'boina' | 'copa' | 'corona' | 'hacker';
export const HATS: { id: HatId; name: string; stars: number; joke: string }[] = [
  { id: 'none', name: 'Sin gorro', stars: 0, joke: 'Al natural. Valiente.' },
  { id: 'detective', name: 'Gorro de detective', stars: 6, joke: 'Elemental, mi querido usuario.' },
  { id: 'aluminio', name: 'Casco de aluminio', stars: 15, joke: 'Bloquea el 0% de los hackers, pero el 100% del estilo.' },
  { id: 'fiesta', name: 'Gorro de fiesta', stars: 25, joke: 'Para celebrar cada estafa que NO te hicieron.' },
  { id: 'audifonos', name: 'Audífonos gamer', stars: 36, joke: 'Ahora escucho los virus llegar.' },
  { id: 'boina', name: 'Boina de espía', stars: 48, joke: 'Nadie sospecha de un loro con boina.' },
  { id: 'copa', name: 'Sombrero de copa', stars: 62, joke: 'Elegancia contra Don Clic.' },
  { id: 'hacker', name: 'Capucha de hacker ético', stars: 80, joke: 'Hackeo para el bien. Y por galletas.' },
  { id: 'corona', name: 'Corona del Firewall', stars: 105, joke: 'Rey de la desconfianza. Te la ganaste.' },
];

export type State = {
  onboarded: boolean;
  name: string;
  stars: Record<string, number>; // id de nivel -> 1..3
  xp: number;
  hat: HatId;
  sfx: boolean;
  music: boolean;
  voice: boolean;
  unlockAll: boolean;
  arcadeBest: number;
  seenIntro: Record<string, boolean>; // mundos cuyo villano ya se presentó
};

const DEFAULT: State = {
  onboarded: false, name: '', stars: {}, xp: 0, hat: 'none',
  sfx: true, music: true, voice: true, unlockAll: false, arcadeBest: 0, seenIntro: {},
};
const KEY = 'loro-alerta-v1';

type Ctx = {
  state: State;
  ready: boolean;
  set: (p: Partial<State>) => void;
  finishLevel: (id: string, stars: number, xp: number) => { newBest: boolean; newHats: HatId[] };
  reset: () => void;
  totalStars: number;
  isUnlocked: (levelId: string) => boolean;
};
const StoreCtx = createContext<Ctx | null>(null);

export const totalStarsOf = (s: State) => Object.values(s.stars).reduce((a, b) => a + b, 0);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(DEFAULT);
  const [ready, setReady] = useState(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setState({ ...DEFAULT, ...JSON.parse(raw) });
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    configureSound({ sfx: state.sfx, music: state.music, voice: state.voice });
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state, ready]);

  const value = useMemo<Ctx>(() => {
    const totalStars = totalStarsOf(state);
    return {
      state,
      ready,
      totalStars,
      set: (p) => setState((s) => ({ ...s, ...p })),
      finishLevel: (id, stars, xp) => {
        const prev = stateRef.current;
        const before = totalStarsOf(prev);
        const best = Math.max(prev.stars[id] ?? 0, stars);
        const next = { ...prev, stars: { ...prev.stars, [id]: best }, xp: prev.xp + xp };
        const after = totalStarsOf(next);
        stateRef.current = next;
        setState(next);
        return {
          newBest: stars > (prev.stars[id] ?? 0),
          newHats: HATS.filter((h) => h.stars > before && h.stars <= after).map((h) => h.id),
        };
      },
      reset: () => setState({ ...DEFAULT, onboarded: true, name: stateRef.current.name }),
      isUnlocked: (levelId) => {
        if (state.unlockAll) return true;
        const i = ALL_LEVELS.findIndex((l) => l.id === levelId);
        return i === 0 || !!state.stars[ALL_LEVELS[i - 1]?.id];
      },
    };
  }, [state, ready]);

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('StoreProvider falta');
  return c;
}

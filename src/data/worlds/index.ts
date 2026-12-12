import { Lesson, Level, World, WorldLessons } from '../../game/types';
import l1 from '../lessons/w1';
import l2 from '../lessons/w2';
import l3 from '../lessons/w3';
import l4 from '../lessons/w4';
import l5 from '../lessons/w5';
import l6 from '../lessons/w6';
import l7 from '../lessons/w7';
import l8 from '../lessons/w8';
import w1 from './w1';
import w2 from './w2';
import w3 from './w3';
import w4 from './w4';
import w5 from './w5';
import w6 from './w6';
import w7 from './w7';
import w8 from './w8';

export const WORLDS: World[] = [w1, w2, w3, w4, w5, w6, w7, w8];
const LESSONS: WorldLessons = { ...l1, ...l2, ...l3, ...l4, ...l5, ...l6, ...l7, ...l8 };

/** Las lecciones de un nivel: una por reto, en el mismo orden. */
export function lessonsFor(levelId: string): Lesson[] {
  return LESSONS[levelId] ?? [];
}

export const ALL_LEVELS: Level[] = WORLDS.flatMap((w) => w.levels);

export function findLevel(id: string): { world: World; level: Level; index: number } {
  for (const world of WORLDS) {
    const index = world.levels.findIndex((l) => l.id === id);
    if (index >= 0) return { world, level: world.levels[index], index };
  }
  throw new Error(`Nivel ${id} no existe`);
}

/** El nivel que sigue a este (o null si es el último del juego). */
export function nextLevelId(id: string): string | null {
  const i = ALL_LEVELS.findIndex((l) => l.id === id);
  return i >= 0 && i < ALL_LEVELS.length - 1 ? ALL_LEVELS[i + 1].id : null;
}

/** Todas las cosas de los retos "¿Seguro o trampa?", para el modo arcade (con el nivel donde se enseñan). */
export const ARCADE_ITEMS = ALL_LEVELS.flatMap((l) =>
  l.challenges.flatMap((c) => (c.t === 'swipe' ? c.items.map((it) => ({ ...it, q: c.q, labels: c.labels, level: l.id })) : [])),
);

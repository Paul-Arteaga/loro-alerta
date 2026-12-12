import { PassCheck } from './types';

// ---------- Contraseñas ----------
const COMMON = [
  '123456', '1234567', '12345678', '123456789', '1234567890', '111111', '000000', 'password', 'contraseña', 'contrasena',
  'qwerty', 'abc123', 'admin', 'iloveyou', 'teamo', 'clave', 'galleta', 'dragon', 'monkey', 'futbol', 'colocolo',
  'chile', 'hola', 'hola123', 'pass', 'secreto', 'letmein', 'welcome', 'bienvenido', 'qwerty123', 'asdfgh', 'zxcvbn',
  '1q2w3e', 'byte', 'loro', 'firulais', 'princesa', 'superman', 'batman', 'master', 'sunshine',
];

export const CHECK_LABEL: Record<PassCheck, string> = {
  len8: 'Al menos 8 caracteres',
  len12: 'Al menos 12 caracteres',
  len16: 'Al menos 16 caracteres',
  upper: 'Una mayúscula',
  lower: 'Una minúscula',
  digit: 'Un número',
  symbol: 'Un símbolo (!#$%...)',
  words3: '3 palabras o más (separadas por espacio o guion)',
  words4: '4 palabras o más (separadas por espacio o guion)',
  noCommon: 'Que no sea una clave famosa (123456, qwerty...)',
  noName: 'Que no incluya tu nombre',
  noRepeat: 'Sin repetir un carácter 3 veces seguidas',
  noYear: 'Sin años (como 1990 o 2024)',
};

const words = (p: string) => p.split(/[\s\-_.]+/).filter((w) => w.length >= 2);

export function passCheck(k: PassCheck, p: string, name = ''): boolean {
  const low = p.toLowerCase();
  switch (k) {
    case 'len8': return p.length >= 8;
    case 'len12': return p.length >= 12;
    case 'len16': return p.length >= 16;
    case 'upper': return /[A-ZÁÉÍÓÚÑ]/.test(p);
    case 'lower': return /[a-záéíóúñ]/.test(p);
    case 'digit': return /\d/.test(p);
    case 'symbol': return /[^A-Za-z0-9ÁÉÍÓÚÑáéíóúñ\s]/.test(p);
    case 'words3': return words(p).length >= 3;
    case 'words4': return words(p).length >= 4;
    case 'noCommon': {
      if (!p) return false;
      const core = low.replace(/[^a-zñ0-9]/g, '');
      return !COMMON.some((c) => core === c || (c.length >= 5 && core.includes(c) && core.length < c.length + 4));
    }
    case 'noName': {
      const n = name.trim().toLowerCase();
      return !!p && !(n.length >= 2 && low.includes(n));
    }
    case 'noRepeat': return !!p && !/(.)\1\1/.test(p);
    case 'noYear': return !!p && !/(19|20)\d\d/.test(p);
  }
}

/** Fuerza 0..4 y un tiempo estimado (gracioso) para que Adivinator la adivine. */
export function passStrength(p: string): { score: number; crack: string } {
  if (!p) return { score: 0, crack: '—' };
  let pool = 0;
  if (/[a-z]/.test(p)) pool += 26;
  if (/[A-Z]/.test(p)) pool += 26;
  if (/\d/.test(p)) pool += 10;
  if (/[^A-Za-z0-9]/.test(p)) pool += 20;
  let bits = p.length * Math.log2(Math.max(pool, 2));
  const w = words(p).length;
  if (w >= 3) bits = Math.max(bits, w * 11 + 8);
  if (!passCheck('noCommon', p)) bits = Math.min(bits, 8);
  if (/(.)\1\1/.test(p)) bits -= 8;
  if (/^(?:[a-z]+|\d+)$/i.test(p) && p.length < 10) bits = Math.min(bits, 30);
  const secs = Math.pow(2, Math.max(bits, 0)) / 1e10; // 10 mil millones de intentos por segundo
  const score = bits < 28 ? 0 : bits < 40 ? 1 : bits < 56 ? 2 : bits < 72 ? 3 : 4;
  return { score, crack: humanTime(secs) };
}

function humanTime(s: number): string {
  if (s < 1) return 'menos de 1 segundo';
  const units: [number, string, string][] = [
    [60, 'segundo', 'segundos'], [60, 'minuto', 'minutos'], [24, 'hora', 'horas'],
    [365, 'día', 'días'], [1000, 'año', 'años'], [1000, 'mil años', 'mil años'],
  ];
  let v = s;
  for (const [div, one, many] of units) {
    if (v < div) { const r = Math.floor(v); return `${r} ${r === 1 ? one : many}`; }
    v /= div;
  }
  return 'más que la edad del universo';
}

// ---------- César ----------
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export function caesar(text: string, shift: number): string {
  const s = ((shift % 26) + 26) % 26;
  return text.replace(/[A-Z]/g, (ch) => A[(A.indexOf(ch) + s) % 26]);
}

// ---------- Utilidades ----------
export function shuffle<T>(arr: T[], seed = Math.random() * 1e9): T[] {
  const a = arr.slice();
  let x = Math.floor(seed) || 1;
  const rnd = () => ((x = (x * 16807) % 2147483647) / 2147483647);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Desordena sin dejar el orden original (para ordenar pasos). */
export function shuffleNotSame<T>(arr: T[]): T[] {
  if (arr.length < 2) return arr.slice();
  for (let k = 0; k < 10; k++) {
    const s = shuffle(arr);
    if (s.some((v, i) => v !== arr[i])) return s;
  }
  return arr.slice().reverse();
}

export function starsFor(mistakes: number): number {
  return mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
}

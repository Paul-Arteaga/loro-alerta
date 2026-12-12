// Tipos del contenido del juego "Loro Alerta".
// Cada nivel es una lista de retos. Cada reto tiene un tipo (t) y su explicación.

/** Elegir una opción. Exactamente una opción tiene ok: true. */
export type Quiz = {
  t: 'quiz';
  q: string; // la pregunta o situación
  opts: { text: string; ok?: boolean; why: string }[]; // 3 o 4 opciones; why = explicación de ESA opción
};

/** Encontrar las señales de alerta dentro de un mensaje. */
export type Spot = {
  t: 'spot';
  q: string; // instrucción, p. ej. "Toca las 3 señales de estafa"
  kind: 'email' | 'sms' | 'web' | 'chat' | 'post';
  from: string; // remitente / dirección / número / URL de la página
  subject?: string; // asunto (solo email)
  // Texto del mensaje en trozos. Un string es texto normal (tocarlo es error).
  // Un objeto { f, why } es una señal de alerta que hay que tocar.
  parts: (string | { f: string; why: string })[];
  // Si el remitente/URL en sí es una señal de alerta, ponlo aquí (cuenta como una señal tocable)
  fromFlag?: string;
};

/** Tanda rápida: decidir si cada cosa es segura o peligrosa. */
export type Swipe = {
  t: 'swipe';
  q: string;
  labels?: [string, string]; // [etiqueta segura, etiqueta peligrosa]; por defecto ['Seguro', 'Trampa']
  items: { x: string; bad: boolean; why: string }[]; // 5 a 8 elementos
};

/** Ordenar pasos. steps va en el orden CORRECTO; la app los desordena. */
export type Order = {
  t: 'order';
  q: string;
  steps: string[]; // 4 a 6 pasos, cortos
  why: string;
};

/** Clasificar cosas en 2 o 3 cajas. b = índice de la caja correcta. */
export type Sort = {
  t: 'sort';
  q: string;
  bins: string[]; // 2 o 3 cajas
  items: { x: string; b: number; why: string }[]; // 5 a 8 elementos
};

/** Unir parejas (término ↔ definición). */
export type Match = {
  t: 'match';
  q: string;
  pairs: [string, string][]; // 4 o 5 parejas
};

export type PassCheck =
  | 'len8' | 'len12' | 'len16'
  | 'upper' | 'lower' | 'digit' | 'symbol'
  | 'words3' | 'words4'
  | 'noCommon' | 'noName' | 'noRepeat' | 'noYear';

/** Laboratorio de contraseñas: escribir una que cumpla todo. */
export type Pass = {
  t: 'pass';
  q: string;
  checks: PassCheck[];
  tip: string; // lo que aprende
};

/** Descifrar un mensaje con cifrado César girando una rueda. */
export type Cipher = {
  t: 'cipher';
  q: string;
  plain: string; // mensaje original en MAYÚSCULAS, sin tildes ni ñ (A-Z, espacios y signos)
  shift: number; // 1..25
  why: string;
};

/** Conversación con un estafador: en cada paso eliges qué responder. */
export type Chat = {
  t: 'chat';
  q: string;
  who: string; // nombre que muestra el contacto
  avatar: string; // un emoji
  steps: { them: string; opts: { text: string; ok?: boolean; why: string }[] }[]; // 2 a 4 pasos, una opción ok por paso
  end: string; // mensaje final cuando ganas
};

export type Challenge = Quiz | Spot | Swipe | Order | Sort | Match | Pass | Cipher | Chat;

export type Level = {
  id: string; // 'w1l1'
  title: string;
  intro: string; // lo que dice Byte antes de empezar (gracioso, 1-2 frases)
  boss?: boolean;
  challenges: Challenge[];
  lesson: string; // la lección clave al terminar (1-2 frases)
};

export type World = {
  id: string; // 'w1'
  n: number;
  name: string;
  topic: string; // tema en pocas palabras
  emoji: string;
  color: string; // color principal hex
  villain: { name: string; emoji: string; taunt: string; defeat: string };
  levels: Level[];
  glossary: { term: string; def: string }[]; // 4 a 6 términos con definición clara y algo graciosa
};

/**
 * Lo que Byte enseña ANTES de cada reto (uno por reto, en el mismo orden que challenges).
 * Debe enseñar todo lo necesario para resolver ese reto, con un ejemplo igual o muy parecido.
 */
export type Lesson = {
  emoji: string; // un emoji que represente la idea
  title: string; // título corto (máx. 45 caracteres)
  text: string; // Byte explica la idea en 1 a 3 frases claras (máx. 280 caracteres), con algo de humor
  // 1 a 5 ejemplos. good = bien hecho / seguro ✅, bad = mal hecho / trampa ❌, step = paso numerado, info = dato 💡
  examples: { mark: 'good' | 'bad' | 'step' | 'info'; x: string; note?: string }[];
  tip: string; // la regla para recordar en una frase (máx. 110 caracteres). Se usa como pista en la práctica.
};

/** Lecciones de un mundo: por cada id de nivel, una lección por reto. */
export type WorldLessons = Record<string, Lesson[]>;

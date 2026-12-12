import { Challenge, World } from './types';

const ok1 = (opts: { ok?: boolean }[]) => opts.filter((o) => o.ok).length === 1;

/** Revisa que un mundo esté completo y que cada reto se pueda resolver. Devuelve la lista de problemas. */
export function validateWorld(w: World, n: number): string[] {
  const errs: string[] = [];
  const e = (m: string) => errs.push(`${w.id}: ${m}`);
  if (w.id !== `w${n}` || w.n !== n) e(`id/n debe ser w${n}/${n}`);
  if (!/^#[0-9a-fA-F]{6}$/.test(w.color)) e('color debe ser #RRGGBB');
  if (w.levels.length !== 5) e(`debe tener 5 niveles (tiene ${w.levels.length})`);
  if (w.glossary.length < 4) e('glosario con menos de 4 términos');
  w.levels.forEach((l, i) => {
    const id = `w${n}l${i + 1}`;
    if (l.id !== id) e(`nivel ${i + 1} debe tener id ${id}`);
    const isBoss = i === 4;
    if (!!l.boss !== isBoss) e(`${id}: solo el nivel 5 es jefe (boss: true)`);
    const want = isBoss ? 5 : 4;
    if (l.challenges.length !== want) e(`${id}: debe tener ${want} retos (tiene ${l.challenges.length})`);
    const types = new Set(l.challenges.map((c) => c.t));
    if (types.size < 3) e(`${id}: usa al menos 3 tipos distintos de reto`);
    l.challenges.forEach((c, j) => checkChallenge(c).forEach((m) => e(`${id} reto ${j + 1} (${c.t}): ${m}`)));
  });
  return errs;
}

export function checkChallenge(c: Challenge): string[] {
  const p: string[] = [];
  if (!c.q || c.q.length < 5) p.push('falta q');
  switch (c.t) {
    case 'quiz':
      if (c.opts.length < 3 || c.opts.length > 4) p.push('3 o 4 opciones');
      if (!ok1(c.opts)) p.push('exactamente una opción ok');
      if (c.opts.some((o) => !o.why)) p.push('cada opción necesita why');
      break;
    case 'spot': {
      const flags = c.parts.filter((x) => typeof x !== 'string').length + (c.fromFlag ? 1 : 0);
      if (flags < 2) p.push('al menos 2 señales');
      if (c.parts.filter((x) => typeof x === 'string').length < 2) p.push('al menos 2 trozos de texto normal');
      if (c.kind === 'email' && !c.subject) p.push('email necesita subject');
      { const m = c.q.match(/\b(\d)\s+(señales|datos|problemas|pistas|errores|cosas|que)\b/); if (m && Number(m[1]) !== flags) p.push(`q dice ${m[1]} pero hay ${flags} señales para tocar`); }
      break;
    }
    case 'swipe':
      if (c.items.length < 5 || c.items.length > 8) p.push('5 a 8 items');
      if (!c.items.some((i) => i.bad) || !c.items.some((i) => !i.bad)) p.push('mezcla seguros y trampas');
      break;
    case 'order':
      if (c.steps.length < 4 || c.steps.length > 6) p.push('4 a 6 pasos');
      if (new Set(c.steps).size !== c.steps.length) p.push('pasos repetidos');
      break;
    case 'sort':
      if (c.bins.length < 2 || c.bins.length > 3) p.push('2 o 3 cajas');
      if (c.items.length < 5 || c.items.length > 8) p.push('5 a 8 items');
      if (c.items.some((i) => i.b < 0 || i.b >= c.bins.length)) p.push('b fuera de rango');
      break;
    case 'match':
      if (c.pairs.length < 4 || c.pairs.length > 5) p.push('4 o 5 parejas');
      if (new Set(c.pairs.map((x) => x[0])).size !== c.pairs.length || new Set(c.pairs.map((x) => x[1])).size !== c.pairs.length) p.push('parejas repetidas');
      break;
    case 'pass':
      if (!c.checks.length) p.push('sin checks');
      break;
    case 'cipher':
      if (!/^[A-Z ,.!?¡¿0-9]+$/.test(c.plain)) p.push('plain solo A-Z, espacios y signos');
      if (c.shift < 1 || c.shift > 25) p.push('shift 1..25');
      break;
    case 'chat':
      if (c.steps.length < 2 || c.steps.length > 4) p.push('2 a 4 pasos');
      c.steps.forEach((s, k) => {
        if (!ok1(s.opts)) p.push(`paso ${k + 1}: una opción ok`);
        if (s.opts.length < 2 || s.opts.length > 3) p.push(`paso ${k + 1}: 2 o 3 opciones`);
      });
      break;
  }
  return p;
}

/** Revisa que cada reto del mundo tenga su lección antes. */
export function validateLessons(w: World, lessons: import('./types').WorldLessons): string[] {
  const errs: string[] = [];
  const e = (m: string) => errs.push(`${w.id} lecciones: ${m}`);
  const ids = new Set(w.levels.map((l) => l.id));
  Object.keys(lessons).forEach((k) => !ids.has(k) && e(`nivel desconocido ${k}`));
  w.levels.forEach((l) => {
    const ls = lessons[l.id];
    if (!ls) return e(`${l.id}: faltan las lecciones`);
    if (ls.length !== l.challenges.length) e(`${l.id}: debe tener ${l.challenges.length} lecciones (tiene ${ls.length})`);
    ls.forEach((x, j) => {
      const at = `${l.id} lección ${j + 1}`;
      if (!x.emoji) e(`${at}: falta emoji`);
      if (!x.title || x.title.length > 45) e(`${at}: title vacío o de más de 45 caracteres`);
      if (!x.text || x.text.length < 30 || x.text.length > 280) e(`${at}: text debe tener 30 a 280 caracteres (tiene ${x.text?.length})`);
      if (!x.tip || x.tip.length > 110) e(`${at}: tip vacío o de más de 110 caracteres`);
      if (!x.examples || x.examples.length < 1 || x.examples.length > 5) e(`${at}: 1 a 5 ejemplos`);
      x.examples?.forEach((ex, k) => {
        if (!['good', 'bad', 'step', 'info'].includes(ex.mark)) e(`${at} ejemplo ${k + 1}: mark inválido`);
        if (!ex.x || ex.x.length > 140) e(`${at} ejemplo ${k + 1}: x vacío o de más de 140 caracteres`);
        if (ex.note && ex.note.length > 140) e(`${at} ejemplo ${k + 1}: note de más de 140 caracteres`);
      });
    });
  });
  return errs;
}

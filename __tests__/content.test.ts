import fs from 'fs';
import path from 'path';
import { validateLessons, validateWorld } from '../src/game/validate';

const dir = path.join(__dirname, '../src/data/worlds');
const ldir = path.join(__dirname, '../src/data/lessons');
const files = fs.readdirSync(dir).filter((f) => /^w\d+\.ts$/.test(f));
const only = process.env.WORLD; // p. ej. WORLD=w3

describe.each(files.filter((f) => !only || f === `${only}.ts`))('%s', (f) => {
  const n = Number(f.match(/\d+/)![0]);
  const w = require(path.join(dir, f)).default;
  test('contenido válido', () => {
    expect(validateWorld(w, n)).toEqual([]);
  });
  test('cada reto tiene su lección antes', () => {
    const lf = path.join(ldir, f);
    expect(fs.existsSync(lf)).toBe(true);
    expect(validateLessons(w, require(lf).default)).toEqual([]);
  });
});

import fs from 'fs';
import path from 'path';
import { validateWorld } from '../src/game/validate';

const dir = path.join(__dirname, '../src/data/worlds');
const files = fs.readdirSync(dir).filter((f) => /^w\d+\.ts$/.test(f));
const only = process.env.WORLD; // p. ej. WORLD=w3

describe.each(files.filter((f) => !only || f === `${only}.ts`))('%s', (f) => {
  test('contenido válido', () => {
    const n = Number(f.match(/\d+/)![0]);
    const w = require(path.join(dir, f)).default;
    expect(validateWorld(w, n)).toEqual([]);
  });
});

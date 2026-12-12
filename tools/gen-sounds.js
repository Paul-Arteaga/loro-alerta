// Genera los efectos de sonido y la música del juego (WAV, sintetizados, sin derechos de terceros).
// Uso: node tools/gen-sounds.js
const fs = require('fs');
const path = require('path');
const SR = 22050;
const out = path.join(__dirname, '../assets/sfx');
fs.mkdirSync(out, { recursive: true });

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12); // MIDI -> Hz
const osc = {
  sine: (p) => Math.sin(2 * Math.PI * p),
  square: (p) => ((p % 1) < 0.5 ? 1 : -1),
  pulse: (p) => ((p % 1) < 0.25 ? 1 : -1),
  tri: (p) => 1 - 4 * Math.abs((p % 1) - 0.5),
  saw: (p) => 2 * (p % 1) - 1,
};
let seed = 7;
const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

function buf(sec) { return new Float32Array(Math.ceil(sec * SR)); }
/** Agrega un tono: f0->f1 (barrido), forma, volumen, ataque/caída, vibrato. */
function tone(b, t0, dur, f0, f1, wave = 'square', vol = 0.3, { a = 0.005, r = 0.05, vib = 0 } = {}) {
  const s0 = Math.floor(t0 * SR), n = Math.floor(dur * SR);
  let ph = 0;
  for (let i = 0; i < n && s0 + i < b.length; i++) {
    const t = i / SR;
    const f = (f0 + (f1 - f0) * (i / n)) * (1 + vib * Math.sin(2 * Math.PI * 6 * t));
    ph += f / SR;
    const env = Math.min(1, t / a) * Math.min(1, (dur - t) / r);
    b[s0 + i] += (wave === 'noise' ? noise() : osc[wave](ph)) * vol * Math.max(env, 0);
  }
}
function write(name, b) {
  let peak = 0; for (const v of b) peak = Math.max(peak, Math.abs(v));
  const g = peak > 0.95 ? 0.95 / peak : 1;
  const data = Buffer.alloc(44 + b.length * 2);
  data.write('RIFF', 0); data.writeUInt32LE(36 + b.length * 2, 4); data.write('WAVE', 8);
  data.write('fmt ', 12); data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(1, 22);
  data.writeUInt32LE(SR, 24); data.writeUInt32LE(SR * 2, 28); data.writeUInt16LE(2, 32); data.writeUInt16LE(16, 34);
  data.write('data', 36); data.writeUInt32LE(b.length * 2, 40);
  b.forEach((v, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v * g)) * 32767), 44 + i * 2));
  fs.writeFileSync(path.join(out, name + '.wav'), data);
  console.log(name, (data.length / 1024).toFixed(1) + ' KB');
}

// ---------- Efectos ----------
let b;
b = buf(0.06); tone(b, 0, 0.05, 1300, 1500, 'square', 0.25, { r: 0.03 }); write('tap', b);
b = buf(0.32); tone(b, 0, 0.1, NOTE(88), NOTE(88), 'square', 0.3); tone(b, 0.09, 0.2, NOTE(95), NOTE(95), 'square', 0.3, { r: 0.12 }); write('correct', b);
b = buf(0.4); tone(b, 0, 0.38, 210, 95, 'saw', 0.35, { r: 0.1 }); tone(b, 0, 0.38, 213, 97, 'square', 0.15, { r: 0.1 }); write('wrong', b);
b = buf(0.6); [72, 76, 79, 84].forEach((n, i) => tone(b, i * 0.09, 0.22, NOTE(n), NOTE(n), 'pulse', 0.28, { r: 0.12 })); write('solve', b);
b = buf(1.5); [[72, 0, .12], [76, .12, .12], [79, .24, .12], [84, .36, .3], [79, .66, .12], [84, .78, .6]].forEach(([n, t, d]) => { tone(b, t, d, NOTE(n), NOTE(n), 'square', 0.25, { r: 0.1 }); tone(b, t, d, NOTE(n - 12), NOTE(n - 12), 'tri', 0.3, { r: 0.1 }); }); write('win', b);
b = buf(0.35); tone(b, 0, 0.3, NOTE(100), NOTE(100), 'sine', 0.35, { r: 0.25 }); tone(b, 0.05, 0.28, NOTE(107), NOTE(107), 'sine', 0.2, { r: 0.22 }); write('star', b);
b = buf(1.8); [[67, 0, .35], [66, .4, .35], [65, .8, .35], [64, 1.2, .6]].forEach(([n, t, d]) => tone(b, t, d, NOTE(n), NOTE(n) * (t > 1 ? 0.97 : 1), 'saw', 0.3, { r: 0.1, vib: t > 1 ? 0.03 : 0.01 })); write('lose', b);
b = buf(0.6); tone(b, 0, 0.55, 300, 1600, 'tri', 0.35, { r: 0.15 }); tone(b, 0.1, 0.45, 450, 2400, 'pulse', 0.1, { r: 0.15 }); write('unlock', b);
b = buf(0.1); tone(b, 0, 0.08, 500, 1100, 'sine', 0.4, { r: 0.04 }); write('pop', b);
b = buf(0.35); { const s = buf(0.35); tone(s, 0, 0.33, 0, 0, 'noise', 0.35, { a: 0.1, r: 0.2 }); let y = 0; for (let i = 0; i < s.length; i++) { const k = 0.05 + 0.4 * (i / s.length); y += k * (s[i] - y); b[i] = y; } } write('whoosh', b);
b = buf(0.04); tone(b, 0, 0.03, 2000, 1800, 'square', 0.2, { r: 0.02 }); write('tick', b);
b = buf(0.45); // graznido de loro: chirrido FM
{ let ph = 0, ph2 = 0; for (let i = 0; i < b.length; i++) { const t = i / SR; const f = 900 + 700 * Math.sin(2 * Math.PI * 9 * t) + (t < 0.2 ? 800 * t / 0.2 : 800 - 1200 * (t - 0.2)); ph2 += 230 / SR; ph += (f + 300 * Math.sin(2 * Math.PI * ph2)) / SR; const env = Math.min(1, t / 0.02) * Math.min(1, (0.45 - t) / 0.12); b[i] = (osc.saw(ph) * 0.5 + osc.square(ph * 0.5) * 0.15 + noise() * 0.05) * env * 0.6; } }
write('squawk', b);
b = buf(1.4); [[45, 0], [44, .45], [41, .9]].forEach(([n, t]) => { tone(b, t, 0.5, NOTE(n), NOTE(n), 'saw', 0.3, { r: 0.2, vib: 0.01 }); tone(b, t, 0.5, NOTE(n + 3), NOTE(n + 3), 'square', 0.12, { r: 0.2 }); }); write('boss', b);

// ---------- Música (bucles) ----------
function song(name, bpm, bars, chords, lead, { bassWave = 'tri', leadWave = 'pulse', drums = true, leadVol = 0.16 } = {}) {
  const beat = 60 / bpm, total = bars * 4 * beat;
  const m = buf(total);
  for (let bar = 0; bar < bars; bar++) {
    const root = chords[bar % chords.length];
    for (let q = 0; q < 8; q++) { // corcheas de bajo
      const t = (bar * 4 + q / 2) * beat;
      const n = root + (q % 4 === 2 ? 7 : q % 4 === 3 ? 12 : 0) - 24;
      tone(m, t, beat * 0.45, NOTE(n), NOTE(n), bassWave, 0.28, { r: 0.04 });
      if (drums) {
        if (q % 4 === 0) tone(m, t, 0.12, 140, 45, 'sine', 0.5, { r: 0.08 });
        if (q % 4 === 2) tone(m, t, 0.1, 0, 0, 'noise', 0.18, { r: 0.08 });
        tone(m, t + beat / 4, 0.03, 0, 0, 'noise', 0.06, { r: 0.02 });
      }
    }
    // acorde suave (arpegio rápido)
    for (let k = 0; k < 16; k++) {
      const n = root + [0, 4, 7, 12][k % 4] + (chords.minor ? (k % 4 === 1 ? -1 : 0) : 0);
      tone(m, (bar * 4 + k / 4) * beat, beat * 0.2, NOTE(n), NOTE(n), 'square', 0.04, { r: 0.03 });
    }
  }
  let t = 0;
  for (const [n, d] of lead) { // [midi o 0 = silencio, duración en tiempos]
    if (n) tone(m, t * beat, d * beat * 0.9, NOTE(n), NOTE(n), leadWave, leadVol, { r: 0.05, vib: 0.004 });
    t += d;
    if (t >= bars * 4) break;
  }
  write(name, m);
}
const melodyA = [[76,1],[79,.5],[81,.5],[79,1],[76,1],[74,1],[76,.5],[74,.5],[72,2],[72,1],[74,.5],[76,.5],[79,1],[76,1],[74,3],[0,1],
  [76,1],[79,.5],[81,.5],[84,1],[81,1],[79,1],[76,.5],[79,.5],[81,2],[79,1],[76,.5],[74,.5],[72,1],[74,1],[72,3],[0,1]];
song('music_menu', 112, 8, [60, 57, 53, 55], melodyA);
const melodyB = [[72,.5],[72,.5],[79,.5],[72,.5],[77,.5],[76,.5],[74,.5],[72,.5],[74,.5],[74,.5],[81,.5],[74,.5],[79,1],[0,1],
  [72,.5],[76,.5],[79,.5],[84,.5],[83,.5],[79,.5],[76,.5],[79,.5],[77,1],[76,1],[74,2],
  [72,.5],[72,.5],[79,.5],[72,.5],[77,.5],[76,.5],[74,.5],[72,.5],[74,.5],[74,.5],[81,.5],[74,.5],[79,1],[0,1],
  [84,.5],[83,.5],[81,.5],[79,.5],[77,.5],[76,.5],[74,.5],[76,.5],[72,3],[0,1]];
song('music_level', 128, 8, [60, 65, 57, 55], melodyB, { leadVol: 0.12 });
const minor = [57, 53, 55, 52]; minor.minor = true;
const melodyC = [[69,.5],[72,.5],[76,.5],[72,.5],[75,1],[76,1],[69,.5],[72,.5],[77,.5],[76,.5],[74,2],
  [65,.5],[69,.5],[72,.5],[74,.5],[76,1],[74,1],[71,.5],[72,.5],[74,.5],[71,.5],[68,2],
  [69,.5],[72,.5],[76,.5],[81,.5],[80,1],[76,1],[77,.5],[76,.5],[74,.5],[72,.5],[74,2],
  [72,.5],[71,.5],[69,.5],[68,.5],[69,1],[71,1],[69,3],[0,1]];
song('music_boss', 150, 8, minor, melodyC, { bassWave: 'saw', leadWave: 'square', leadVol: 0.12 });

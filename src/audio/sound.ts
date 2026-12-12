import { AudioPlayer, createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import * as Speech from 'expo-speech';
import { Platform } from 'react-native';

const SFX = {
  tap: require('../../assets/sfx/tap.wav'),
  correct: require('../../assets/sfx/correct.wav'),
  wrong: require('../../assets/sfx/wrong.wav'),
  solve: require('../../assets/sfx/solve.wav'),
  win: require('../../assets/sfx/win.wav'),
  star: require('../../assets/sfx/star.wav'),
  lose: require('../../assets/sfx/lose.wav'),
  unlock: require('../../assets/sfx/unlock.wav'),
  pop: require('../../assets/sfx/pop.wav'),
  whoosh: require('../../assets/sfx/whoosh.wav'),
  tick: require('../../assets/sfx/tick.wav'),
  squawk: require('../../assets/sfx/squawk.wav'),
  boss: require('../../assets/sfx/boss.wav'),
};
const MUSIC = {
  menu: require('../../assets/sfx/music_menu.wav'),
  level: require('../../assets/sfx/music_level.wav'),
  boss: require('../../assets/sfx/music_boss.wav'),
};
export type Sfx = keyof typeof SFX;
export type Track = keyof typeof MUSIC;

const settings = { sfx: true, music: true, voice: true };
const players: Partial<Record<Sfx, AudioPlayer>> = {};
let musicPlayer: AudioPlayer | null = null;
let currentTrack: Track | null = null;
let wantedTrack: Track | null = null;
let modeSet = false;
let unlocked = Platform.OS !== 'web'; // en la web el navegador exige un toque antes de sonar

function ensureMode() {
  if (modeSet) return;
  modeSet = true;
  setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' }).catch(() => {});
}

export function configureSound(s: Partial<typeof settings>) {
  Object.assign(settings, s);
  if (!settings.music) stopMusic(false);
  else if (wantedTrack) playMusic(wantedTrack);
  if (!settings.voice) shutUp();
}

/** Llamar en el primer toque del usuario (la web no deja sonar antes). */
export function unlockAudio() {
  if (unlocked) return;
  unlocked = true;
  if (wantedTrack) playMusic(wantedTrack);
}

export function play(name: Sfx, volume = 0.8) {
  if (!settings.sfx) return;
  ensureMode();
  try {
    let p = players[name];
    if (!p) {
      p = createAudioPlayer(SFX[name]);
      players[name] = p;
    }
    p.volume = volume;
    p.seekTo(0).catch(() => {});
    p.play();
  } catch {
    // sin sonido no se cae el juego
  }
}

export function playMusic(track: Track) {
  wantedTrack = track;
  if (!settings.music || !unlocked) return;
  ensureMode();
  try {
    if (currentTrack === track && musicPlayer) {
      if (!musicPlayer.playing) musicPlayer.play();
      return;
    }
    if (musicPlayer) {
      musicPlayer.pause();
      musicPlayer.remove();
    }
    musicPlayer = createAudioPlayer(MUSIC[track]);
    musicPlayer.loop = true;
    musicPlayer.volume = 0.32;
    musicPlayer.play();
    currentTrack = track;
  } catch {}
}

export function stopMusic(forget = true) {
  if (forget) wantedTrack = null;
  try {
    musicPlayer?.pause();
  } catch {}
}

let spanishVoice: string | undefined;
let voiceLooked = false;
async function findVoice() {
  if (voiceLooked) return;
  voiceLooked = true;
  try {
    if (Platform.OS === 'web' && (typeof window === 'undefined' || !('speechSynthesis' in window))) return;
    // En algunos navegadores la lista de voces nunca llega: no esperar más de 1,5 s.
    const vs = await Promise.race([Speech.getAvailableVoicesAsync(), new Promise<never[]>((r) => setTimeout(() => r([]), 1500))]);
    const es = vs.filter((v) => v.language?.toLowerCase().startsWith('es'));
    const pick = es.find((v) => /cl|419|mx|us/i.test(v.language)) ?? es[0];
    spanishVoice = pick?.identifier;
  } catch {}
}

// En la página publicada en claude.ai se usa la voz de Claude (capacidad "tts");
// si no está, la voz del sistema/navegador (expo-speech).
type ClaudeTts = { speak(t: string, o?: { rate?: number; language?: string }): Promise<unknown>; stop(): Promise<void> };
let claudeTts: ClaudeTts | null | undefined;
function loadClaudeTts(): Promise<ClaudeTts | null> {
  if (claudeTts !== undefined) return Promise.resolve(claudeTts);
  const c = Platform.OS === 'web' ? (globalThis as { claude?: { use?: (n: string) => Promise<unknown> } }).claude : undefined;
  if (!c || typeof c.use !== 'function') {
    claudeTts = null;
    return Promise.resolve(null);
  }
  const real = c
    .use('tts')
    .then((t) => (t && typeof (t as ClaudeTts).speak === 'function' ? (t as ClaudeTts) : null))
    .catch(() => null);
  return Promise.race([real, new Promise<null>((r) => setTimeout(() => r(null), 5000))]).then((t) => {
    claudeTts = t;
    return t;
  });
}
if (Platform.OS === 'web') loadClaudeTts();

function browserSay(clean: string) {
  // Algunos navegadores no traen voz: entonces Byte no habla, pero el juego sigue.
  if (Platform.OS === 'web' && (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined')) return;
  Speech.stop();
  Speech.speak(clean, { language: 'es-MX', voice: spanishVoice, pitch: 1.6, rate: Platform.OS === 'web' ? 1.1 : 1.0 });
}

/** Byte habla (voz de loro: tono alto y rápido). */
export async function say(text: string) {
  if (!settings.voice) return;
  const clean = text.replace(/[*_#"“”]/g, '').replace(/\p{Extended_Pictographic}/gu, '').trim();
  if (!clean) return;
  const t = claudeTts !== undefined ? claudeTts : await loadClaudeTts();
  if (t) {
    t.stop().catch(() => {});
    t.speak(clean.slice(0, 1900), { rate: 1.1, language: 'es' }).catch((e: { code?: string }) => {
      if (e?.code === 'unavailable' || e?.code === 'upstream_error') browserSay(clean);
    });
    return;
  }
  await findVoice();
  browserSay(clean);
}

export function shutUp() {
  claudeTts?.stop().catch(() => {});
  if (Platform.OS === 'web' && (typeof window === 'undefined' || !('speechSynthesis' in window))) return;
  Speech.stop();
}

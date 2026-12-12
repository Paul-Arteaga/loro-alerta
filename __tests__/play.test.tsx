import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAudioPlayer } from 'expo-audio';
import App from '../App';
import { ALL_LEVELS } from '../src/data/worlds';
import { Challenge } from '../src/game/types';

const tick = (ms = 1000) => act(async () => { jest.advanceTimersByTime(ms); await Promise.resolve(); });
const press = async (el: any) => { await fireEvent.press(el); };

async function onboard(name = 'Tester') {
  for (let k = 0; k < 3; k++) { await press(screen.getByTestId('onb-next')); await tick(50); }
  await fireEvent.changeText(screen.getByTestId('name-input'), name);
  await press(screen.getByTestId('onb-next'));
  await tick(100);
}

/** Resuelve el reto actual sin errores, usando los datos del reto. */
async function solve(c: Challenge) {
  switch (c.t) {
    case 'quiz': {
      const ok = c.opts.find((o) => o.ok)!;
      await press(screen.getAllByLabelText(ok.text).find((e: any) => e.props.accessibilityRole === 'button') ?? screen.getAllByLabelText(ok.text)[0]);
      break;
    }
    case 'spot':
      { const n = screen.getAllByTestId(/^flag-/).length; for (let k = 0; k < n; k++) { await press(screen.getAllByTestId(/^flag-/)[k]); await tick(10); } }
      break;
    case 'swipe':
      for (let k = 0; k < c.items.length; k++) {
        const x = screen.getByTestId('swipe-item').props.children;
        const it = c.items.find((i) => i.x === x)!;
        await press(screen.getByTestId(it.bad ? 'swipe-bad' : 'swipe-safe'));
        await tick(400);
      }
      break;
    case 'order':
      for (let k = 0; k < c.steps.length; k++) { await press(screen.getByTestId(`step-${k}`)); await tick(10); }
      break;
    case 'sort':
      for (let k = 0; k < c.items.length; k++) {
        const x = screen.getByTestId('sort-item').props.children;
        await press(screen.getByTestId(`bin-${c.items.find((i) => i.x === x)!.b}`));
        await tick(10);
      }
      break;
    case 'match':
      for (let k = 0; k < c.pairs.length; k++) { await press(screen.getByTestId(`left-${k}`)); await press(screen.getByTestId(`right-${k}`)); await tick(10); }
      break;
    case 'pass':
      await fireEvent.changeText(screen.getByTestId('pass-input'), 'Tostada-volcan-Pinguino-lunes-47!');
      await press(screen.getByTestId('pass-save'));
      break;
    case 'cipher':
      for (let k = 0; k < c.shift; k++) await press(screen.getByTestId('cipher-plus'));
      await press(screen.getByTestId('cipher-ok'));
      break;
    case 'chat':
      for (let k = 0; k < c.steps.length; k++) {
        await tick(800);
        await press(screen.getAllByTestId(/^reply-ok-/)[0]);
      }
      await tick(800);
      break;
  }
  await tick(300);
}

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.useFakeTimers();
  (global as any).__played = [];
});
afterEach(() => jest.useRealTimers());

test('se juegan los 40 niveles de principio a fin, en orden, sin modo prueba', async () => {
  await render(<App />);
  await tick(100);
  await onboard();
  expect(screen.getByText('¡Hola, Tester!')).toBeTruthy();
  await press(screen.getByTestId('level-w1l1'));
  await tick(100);
  for (const [n, level] of ALL_LEVELS.entries()) {
    await press(screen.getByTestId('start-level'));
    await tick(100);
    for (const c of level.challenges) {
      await solve(c);
      const cont = screen.queryByTestId('continue');
      if (!cont) {
        const dbg = screen.queryAllByText(/Señales|corazones|Era|Esa parte/).map((e: any) => JSON.stringify(e.props.children)).join(' | ');
        throw new Error(`${level.id}: el reto ${c.t} «${c.q}» no terminó. ${dbg} ${screen.queryByTestId('banner') ? 'banner' : ''}`);
      }
      await press(cont);
      await tick(100);
    }
    await tick(3000);
    expect(screen.getByTestId('result-stars').props.children).toBe('⭐ ⭐ ⭐');
    if (n < ALL_LEVELS.length - 1) {
      await press(screen.getByTestId('next-level'));
      await tick(100);
    }
  }
  expect(screen.getByText(/Terminaste Loro Alerta/)).toBeTruthy();
  await press(screen.getByTestId('to-map'));
  await tick(100);
  expect(screen.getByText('⭐ 120/120')).toBeTruthy();
  expect(screen.getByText('🏁 40/40')).toBeTruthy();
  expect((global as any).__played.length).toBeGreaterThan(300); // sonó en cada acción
  expect((createAudioPlayer as jest.Mock).mock.calls.length).toBeGreaterThan(10); // efectos distintos + músicas
}, 600000);

test('los errores quitan corazones, sin corazones se pierde y se puede reintentar', async () => {
  await render(<App />);
  await tick(100);
  await onboard('Ana');
  await press(screen.getByTestId('level-w1l1'));
  await tick(100);
  await press(screen.getByTestId('start-level'));
  await tick(100);
  const c = ALL_LEVELS[0].challenges[0];
  if (c.t !== 'quiz') throw new Error('se esperaba quiz');
  const bad = c.opts.find((o) => !o.ok)!;
  await press(screen.getAllByLabelText(bad.text)[0]);
  await tick(300);
  expect(screen.getByText('¡Ups!')).toBeTruthy();
  expect(screen.getByLabelText('4 corazones')).toBeTruthy();
  // segundo reto (swipe): equivocarse a propósito hasta perder
  await press(screen.getByTestId('continue'));
  await tick(100);
  for (let k = 0; k < 6 && !screen.queryByTestId('retry'); k++) {
    const x = screen.getByTestId('swipe-item').props.children;
    const it = (ALL_LEVELS[0].challenges[1] as any).items.find((i: any) => i.x === x);
    await press(screen.getByTestId(it.bad ? 'swipe-safe' : 'swipe-bad'));
    await tick(1200);
  }
  expect(screen.getByText('¡Sin corazones!')).toBeTruthy();
  expect((global as any).__played.length).toBeGreaterThan(3);
  await press(screen.getByTestId('retry'));
  await tick(100);
  expect(screen.getByLabelText('5 corazones')).toBeTruthy();
});

test('arcade, glosario, gorros y ajustes abren', async () => {
  await render(<App />);
  await tick(100);
  await onboard('Leo');
  await press(screen.getByTestId('go-arcade'));
  await press(screen.getByTestId('arcade-start'));
  await tick(100);
  await press(screen.getByTestId('arcade-bad'));
  await press(screen.getByTestId('arcade-safe'));
  await tick(61000);
  expect(screen.getByText(/puntos/)).toBeTruthy();
  await press(screen.getByText('Volver'));
  await press(screen.getByTestId('go-glossary'));
  expect(screen.getByText(/Ciberdiccionario/)).toBeTruthy();
  await press(screen.getByText('Volver'));
  await press(screen.getByTestId('go-hats'));
  expect(screen.getByText(/Gorros de Byte/)).toBeTruthy();
  await press(screen.getByText('Volver'));
  await press(screen.getByTestId('go-settings'));
  await fireEvent(screen.getByTestId('sw-unlock'), 'valueChange', true);
  await press(screen.getByText('Volver'));
  await tick(100);
  expect(screen.getByTestId('level-w8l5')).toBeTruthy();
  await press(screen.getByTestId('level-w8l5'));
  await tick(100);
  expect(screen.getByText(/JEFE/)).toBeTruthy();
});

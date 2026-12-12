jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));
jest.mock('expo-speech', () => ({ speak: jest.fn(), stop: jest.fn(), getAvailableVoicesAsync: jest.fn(async () => []) }));
global.__played = [];
jest.mock('expo-audio', () => ({
  setAudioModeAsync: jest.fn(async () => {}),
  createAudioPlayer: jest.fn((src) => ({
    src, volume: 1, loop: false, playing: false,
    play() { this.playing = true; global.__played.push(src); },
    pause() { this.playing = false; },
    seekTo: jest.fn(async () => {}),
    remove: jest.fn(),
  })),
}));
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

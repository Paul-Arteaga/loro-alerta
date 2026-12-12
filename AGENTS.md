# Loro Alerta — notas para agentes

Expo SDK 58 / React Native 0.88 / TypeScript. Una app para Android, iOS y web.

- Navegación propia por estado (`src/nav.ts`), sin expo-router.
- Audio con `expo-audio` (`createAudioPlayer`); voz con `expo-speech`, y en la página publicada en claude.ai con la capacidad `tts` (`globalThis.claude.use('tts')`).
- Contenido en `src/data/worlds/*.ts` y una lección por reto en `src/data/lessons/*.ts`, validados por `src/game/validate.ts`. Flujo de nivel: lección → práctica (sin perder vida) por cada reto, luego la prueba (aquí sí se pierde vida).
- Antes de dar algo por terminado: `npx tsc --noEmit` y `npx jest` (la prueba de juego completo tarda ~90 s).
- Instalar paquetes con `npx expo install <paquete>` (si la red no llega a api.expo.dev, usar la versión de `expo/bundledNativeModules.json` con npm).
- `ios/` y `android/` se generan; configurar en `app.json`.
- Web publicable: `npm run build:web` → `dist-web/` (rutas relativas: `js/`, `sfx/`).

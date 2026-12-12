# Loro Alerta 🦜

Juego para aprender ciberseguridad con **Byte**, un loro detective que desconfía de todo. Un solo código para **Android, iOS y web** (Expo + React Native + TypeScript).

## Qué trae

- **Primero se aprende, después se pregunta.** En cada nivel, Byte enseña cada truco con ejemplos (168 lecciones), después lo practicas sin perder corazones y, al final, viene la prueba con los mismos retos: solo ahí un error quita un corazón. Si pierdes, puedes repasar las lecciones o repetir solo la prueba.
- **8 mundos, 40 niveles, 168 retos.** Cada mundo tiene 4 niveles y un jefe final (un villano gracioso).
  1. Contraseñas (Adivinator 3000)
  2. Phishing por correo (Don Clic)
  3. SMS, WhatsApp y llamadas (La Tía del Premio)
  4. Ingeniería social (El Encantador)
  5. Redes y Wi-Fi (La Red Gemela)
  6. Malware (Gusanín)
  7. Privacidad (La Chismosa Digital)
  8. Cifrado y defensa final (Don Clic Supremo)
- **9 tipos de reto:** elegir respuesta, cazar señales en un correo, deslizar "seguro o trampa", ordenar pasos, clasificar, unir parejas, crear una contraseña fuerte, descifrar un mensaje (César) y chat contra un estafador.
- Corazones, estrellas, XP, gorros para Byte que se desbloquean con estrellas, modo arcade de 60 segundos (solo con cosas que ya aprendiste), glosario y ajustes.
- **Sonido:** 13 efectos, 3 músicas (menú, nivel y jefe) y la voz de Byte. En la página web publicada en claude.ai habla con la voz de Claude; en el teléfono usa la voz del sistema.
- En Ajustes, **"Modo prueba"** abre todos los niveles sin tener que jugarlos en orden.
- Todo el contenido es defensivo y educativo. Las marcas que aparecen (Banco Cóndor, etc.) son inventadas.

## Probarlo en tu computador

Necesitas Node.js 20 o más nuevo.

```bash
npm install
npm run web          # abre la versión web en el navegador
npx expo start       # muestra un QR para abrirla en el teléfono con Expo Go
```

## Pruebas

```bash
npm test             # valida los 8 mundos y juega los 40 niveles de principio a fin
npm run typecheck
```

La prueba `__tests__/play.test.tsx` juega los 40 niveles en orden (lección, práctica y prueba de cada reto) con 3 estrellas cada uno, y termina en 120/120. También revisa que en la práctica un error no quite vida y en la prueba sí, que se pueda perder y reintentar, que el arcade espere hasta que aprendas algo, y que suenen los efectos.

## Publicar en Google Play y App Store (lo haces tú)

Crear las cuentas de desarrollador y pagarlas es tuyo: Google Play cobra un pago único y Apple una suscripción anual. Con las cuentas listas:

```bash
npm install -g eas-cli
eas login                                   # tu cuenta de Expo (gratis)
eas build --platform android --profile preview      # APK para instalar y probar en tu Android
eas build --platform android --profile production   # archivo para Google Play
eas build --platform ios --profile production       # archivo para la App Store (pide tu cuenta de Apple)
eas submit --platform android               # subir a Google Play
eas submit --platform ios                   # subir a la App Store
```

- Identificador de la app: `com.paul.loroalerta` (en `app.json`). Cámbialo antes de la primera subida si quieres otro, porque después no se puede.
- El ícono y la pantalla de inicio ya están en `assets/`.
- Las tiendas piden una política de privacidad: la app no recoge datos, solo guarda tu progreso en el propio teléfono.

## Versión web

```bash
npm run build:web
```

Crea `dist/` (web normal) y `dist-web/` (con rutas relativas, lista para publicar como página en claude.ai o en cualquier hosting estático).

## Cómo está hecho

- `src/data/worlds/w1.ts` … `w8.ts`: el contenido de cada mundo (niveles, retos, glosario, villano).
- `src/data/lessons/w1.ts` … `w8.ts`: lo que Byte enseña antes de cada reto (una lección por reto, en el mismo orden).
- `src/game/validate.ts`: reglas que debe cumplir cada mundo; `npm test` las revisa.
- `src/challenges/`: un componente por tipo de reto.
- `src/screens/`: inicio, mapa, nivel, resultado, arcade, glosario, sombreros y ajustes.
- `src/audio/sound.ts`: efectos, música y voz.
- `src/store/store.tsx`: progreso guardado en el teléfono (AsyncStorage).
- `tools/gen-sounds.js` y `tools/gen-icons.js`: crean los sonidos y los íconos (`npm run gen:sounds`, `npm run gen:icons`).

### Agregar niveles

Edita el archivo del mundo en `src/data/worlds/` y agrega su lección en `src/data/lessons/`, siguiendo los tipos de `src/game/types.ts`. Después corre `npm test`: la validación avisa si algo no cuadra (cada mundo tiene 5 niveles, 4 retos por nivel y 5 en el jefe, al menos 3 tipos distintos por nivel, y cada reto necesita su lección).

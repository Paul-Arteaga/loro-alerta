import { World } from '../../game/types';

const w: World = {
  id: 'w1',
  n: 1,
  name: 'Contraseñas',
  topic: 'Contraseñas fuertes, gestores y 2FA',
  emoji: '🔐',
  color: '#F59E0B',
  villain: {
    name: 'Adivinator 3000',
    emoji: '🤖',
    taunt: '¡BIP BIP! Probando "123456"... probando "Firulais"... probando "Firulais2015"... ¡Ninguna bóveda resiste a mi poderoso cerebro de tostadora!',
    defeat: 'Error 404: contraseña no encontrada. ¿Cuatro palabras al azar? ¡Eso no estaba en mi lista! Me voy a reiniciar... y a llorar en binario.',
  },
  levels: [
    // ───────────────────────── Nivel 1 ─────────────────────────
    {
      id: 'w1l1',
      title: 'La bóveda de galletas',
      intro: '¡Alerta máxima! Mi bóveda de galletas tiene la clave "galleta". Lo sé, lo sé... hasta mi reflejo me mira con desconfianza.',
      challenges: [
        {
          t: 'quiz',
          q: '¿Cuál de estas contraseñas resistiría más tiempo a un ladrón de galletas?',
          opts: [
            { text: '123456', why: 'Es la contraseña más usada del planeta. Los atacantes la prueban primero, antes incluso de saludar.' },
            { text: 'Galleta1', why: 'Una palabra común con un número al final es el truco más predecible del universo.' },
            { text: 'tostada-volcán-pingüino-lunes', ok: true, why: 'Es larga y mezcla palabras sin relación. La longitud es lo que más cuesta adivinar.' },
            { text: 'qwerty', why: 'Son las teclas en fila del teclado. Los programas de adivinar las prueban en segundos.' },
          ],
        },
        {
          t: 'swipe',
          q: '¿Segura o trampa? Desliza cada contraseña.',
          labels: ['Segura', 'Trampa'],
          items: [
            { x: 'contraseña', bad: true, why: 'Usar "contraseña" como contraseña es como esconder la llave bajo un letrero que dice "LLAVE AQUÍ".' },
            { x: 'Byte1990', bad: true, why: 'Nombre más año de nacimiento: lo primero que prueba cualquiera que te conozca un poco.' },
            { x: 'M4ng0#Ch1cle!Rad10', bad: false, why: 'Es larga, mezcla tipos de caracteres y no es una palabra del diccionario.' },
            { x: '111111', bad: true, why: 'Repetir el mismo número no es un código secreto, es un bostezo.' },
            { x: 'paraguas sopa trompeta jirafa', bad: false, why: 'Cuatro palabras al azar forman una frase larga, fácil de recordar y difícil de adivinar.' },
            { x: 'abc123', bad: true, why: 'Está en todas las listas de contraseñas filtradas. Adivinator la tiene tatuada.' },
          ],
        },
        {
          t: 'pass',
          q: 'Crea una nueva clave para la bóveda de galletas. Nada de "galleta123", por favor.',
          checks: ['len8', 'lower', 'digit', 'noCommon'],
          tip: 'Una contraseña mínima decente tiene al menos 8 caracteres y no aparece en las listas de claves comunes. Pero más larga, siempre mejor.',
        },
        {
          t: 'quiz',
          q: 'Byte cambió su clave de "galleta" a "galleta!". ¿Qué tan bien le fue?',
          opts: [
            { text: 'Excelente, el signo de exclamación la hace imposible de adivinar.', why: 'Los atacantes prueban variaciones obvias como agregar "!" o "1" al final. Es lo primero que intentan.' },
            { text: 'Casi nada mejoró: sigue siendo una palabra común con un adorno predecible.', ok: true, why: 'Un símbolo al final no salva una palabra de diccionario. Mejor algo largo y sin relación contigo.' },
            { text: 'Ahora es más segura que una frase de cuatro palabras.', why: 'Una frase larga de palabras al azar gana por lejos a una palabra corta con un signo.' },
          ],
        },
      ],
      lesson: 'Una contraseña fuerte es larga y nada predecible. Evita palabras comunes, secuencias como 123456 y adornos obvios al final.',
    },
    // ───────────────────────── Nivel 2 ─────────────────────────
    {
      id: 'w1l2',
      title: 'Una llave para cada puerta',
      intro: 'Descubrí que el gato del vecino usa la misma clave para su correo, su banco y su arenero. ¡Escándalo! Nosotros seremos mejores.',
      challenges: [
        {
          t: 'pass',
          q: 'Inventa una frase de contraseña con al menos 3 palabras separadas por espacio o guion. ¡Que sea absurda y memorable!',
          checks: ['words3', 'len12', 'noCommon'],
          tip: 'Una frase de contraseña con palabras al azar (como "sandía-cohete-calcetín") es larga, fácil de recordar y muy difícil de adivinar.',
        },
        {
          t: 'quiz',
          q: 'Te enteras de que se filtró la clave de tu cuenta de PeliMax. Usabas la misma en tu correo y en Banco Cóndor. ¿Qué pasa?',
          opts: [
            { text: 'Nada, solo se filtró PeliMax. Lo peor es que vean mis películas.', why: 'Los ladrones prueban la clave filtrada en otros sitios. A eso se le llama relleno de credenciales.' },
            { text: 'Debo cambiarla en PeliMax, el correo y el banco, y usar una distinta en cada uno.', ok: true, why: 'Si reutilizas una clave, una sola filtración abre todas tus puertas. Cada cuenta merece su propia llave.' },
            { text: 'Basta con cerrar mi cuenta de PeliMax y listo.', why: 'Cerrar PeliMax no sirve si la misma clave sigue funcionando en tu correo y tu banco.' },
            { text: 'Le agrego un "2" al final en todas y quedo protegido.', why: 'Ese cambio es tan predecible que los atacantes lo prueban automáticamente.' },
          ],
        },
        {
          t: 'sort',
          q: 'Clasifica cada hábito de Byte según qué tan buena idea es.',
          bins: ['Buena idea', 'Mala idea'],
          items: [
            { x: 'Usar una clave distinta para cada cuenta', b: 0, why: 'Así, si una se filtra, las demás siguen a salvo.' },
            { x: 'Anotar las claves en un post-it pegado al monitor', b: 1, why: 'Cualquiera que pase por tu escritorio puede leerlas. Incluso el gato del vecino.' },
            { x: 'Usar frases de contraseña largas', b: 0, why: 'La longitud es la mejor defensa contra los programas que adivinan.' },
            { x: 'Usar la misma clave en el banco y en un juego online', b: 1, why: 'Si el juego se filtra, tu banco queda expuesto con la misma llave.' },
            { x: 'Compartir la clave de tu correo por WhatsApp con un "amigo"', b: 1, why: 'Una clave compartida deja de ser secreta. Y los mensajes se pueden reenviar o hackear.' },
            { x: 'Cambiar la clave apenas sospechas que se filtró', b: 0, why: 'Reaccionar rápido corta el acceso al intruso antes de que haga daño.' },
          ],
        },
        {
          t: 'cipher',
          q: 'Byte dejó un mensaje secreto para su yo del futuro. Gira la rueda para descifrarlo.',
          plain: 'UNA LLAVE PARA CADA PUERTA',
          shift: 3,
          why: 'Reutilizar contraseñas es dar la misma llave para tu casa, tu auto y tu caja fuerte. Una por cuenta.',
        },
      ],
      lesson: 'Nunca reutilices contraseñas: cada cuenta necesita la suya. Las frases de contraseña largas hacen que eso sea fácil de recordar.',
    },
    // ───────────────────────── Nivel 3 ─────────────────────────
    {
      id: 'w1l3',
      title: 'El gestor y las preguntas traicioneras',
      intro: 'Tengo 87 cuentas y una sola cabeza con plumas. Necesito ayuda... ¡y desconfío de quien me la ofrezca!',
      challenges: [
        {
          t: 'match',
          q: 'Une cada herramienta de Byte con lo que hace.',
          pairs: [
            ['Gestor de contraseñas', 'Guarda todas tus claves cifradas detrás de una clave maestra'],
            ['Clave maestra', 'La única contraseña que debes memorizar, larga y muy secreta'],
            ['Generador de contraseñas', 'Crea claves largas y aleatorias por ti'],
            ['Autocompletar del gestor', 'Rellena la clave solo en el sitio real, no en uno falso'],
          ],
        },
        {
          t: 'spot',
          q: 'Este post da pistas para adivinar contraseñas y respuestas de seguridad. Toca las 3 que regalan información.',
          kind: 'post',
          from: '@coni_aventurera',
          parts: [
            '¡Qué día más lindo! ',
            { f: 'Feliz cumpleaños a mi perrito Toby, que nació un 14 de marzo de 2016', why: 'Nombre de mascota y fecha: dos favoritos para contraseñas y preguntas de seguridad.' },
            ' 🐶🎂\nLo celebramos en casa de mi mamá, ',
            { f: 'que se llama Rosa Fuentes', why: 'El apellido de la madre es una pregunta de seguridad clásica. Acaba de quedar público.' },
            '. Todos le cantamos y Toby se comió la torta entera.\n',
            { f: 'PD: igual que en mi primer colegio, el Liceo Los Aromos, ¡siempre soy la última en llegar!', why: 'Tu primer colegio es otra respuesta de seguridad típica. Mejor no anunciarla.' },
            ' #FelizCumpleToby',
          ],
        },
        {
          t: 'quiz',
          q: 'Un sitio te pide una pregunta de seguridad: "¿Cuál es el nombre de tu primera mascota?". ¿Qué haces?',
          opts: [
            { text: 'Respondo la verdad: "Toby". Nadie lo sabe.', why: 'Lo sabe tu familia, tus amigos y cualquiera que haya visto tus fotos. La verdad aquí es fácil de averiguar.' },
            { text: 'Pongo una respuesta falsa e inventada y la guardo en mi gestor.', ok: true, why: 'Una respuesta falsa funciona como otra contraseña. Nadie puede investigarla en tus redes.' },
            { text: 'Pongo "no sé", así nadie la adivina.', why: '"No sé" es justo lo que probaría alguien que adivina respuestas. Es corta y común.' },
          ],
        },
        {
          t: 'chat',
          q: 'Alguien dice ser del soporte de tu gestor de contraseñas. ¿Cómo respondes?',
          who: 'Soporte Bóveda Segura',
          avatar: '🛡️',
          steps: [
            {
              them: 'Hola, detectamos un error en su bóveda. Para repararla, necesitamos su clave maestra. Es solo un trámite.',
              opts: [
                { text: 'Ah, ok, es "PlumasDoradas2020".', why: 'Con tu clave maestra tienen TODAS tus contraseñas. Ningún soporte real te la pide.' },
                { text: 'Ningún soporte real pide la clave maestra. No la voy a dar.', ok: true, why: 'Exacto. La clave maestra solo la conoces tú; ni la empresa del gestor la puede ver.' },
              ],
            },
            {
              them: 'Entiendo su desconfianza. Entonces solo díganos las primeras 4 letras para verificar su identidad.',
              opts: [
                { text: 'Bueno, solo 4 letras no hacen daño: "Plum".', why: 'Cada letra que regalas acorta mucho lo que hay que adivinar. Una parte de la clave también es secreta.' },
                { text: 'Ni la mitad, ni 4 letras, ni una pista.', ok: true, why: 'Un pedazo de la clave también ayuda al atacante. No se comparte nada de ella.' },
                { text: 'Prefiero mandarles una foto de la pantalla con mis claves.', why: '¡Eso es peor! Le regalarías toda la bóveda en una imagen.' },
              ],
            },
            {
              them: '¡Urgente! Si no colabora en 10 minutos, su bóveda se borrará para siempre y perderá todo.',
              opts: [
                { text: 'Corto aquí y reviso yo mismo entrando a la app oficial del gestor.', ok: true, why: 'La urgencia es un truco para que no pienses. Verifica siempre por tu cuenta, en la app real.' },
                { text: '¡Nooo! Ok, les doy la clave completa, pero rápido.', why: 'El apuro inventado es la herramienta favorita del estafador. Respira y verifica.' },
              ],
            },
          ],
          end: '¡Bien hecho! Bloqueaste al falso soporte. Tu clave maestra sigue siendo solo tuya.',
        },
      ],
      lesson: 'Un gestor de contraseñas recuerda por ti, y tu clave maestra no se comparte con nadie. En las preguntas de seguridad, una respuesta falsa guardada es más segura que la verdad.',
    },
    // ───────────────────────── Nivel 4 ─────────────────────────
    {
      id: 'w1l4',
      title: 'Filtraciones, PIN y doble candado',
      intro: 'Anoche soñé que alguien leía mis claves en internet. Desperté gritando "¡CAMBIA TODO!". Hoy lo haremos con calma... y con método.',
      challenges: [
        {
          t: 'spot',
          q: 'Este correo dice que tu clave se filtró. Toca las 4 señales de que es una trampa.',
          kind: 'email',
          from: 'alertas@bancocondor-verificacion.xyz',
          fromFlag: 'bancocondor-verificacion.xyz',
          subject: '⚠️ Su contraseña fue filtrada - acción inmediata',
          parts: [
            'Estimado cliente:\n\nDetectamos que su contraseña de Banco Cóndor apareció en una filtración de datos. ',
            { f: 'Tiene 1 hora para confirmar su cuenta o será bloqueada.', why: 'La urgencia extrema es una señal clásica para que actúes sin pensar.' },
            '\n\nPara protegerlo, ',
            { f: 'responda este correo con su RUT y su contraseña actual', why: 'Ningún banco te pide tu contraseña por correo. Nunca.' },
            '.\n\nTambién puede verificar aquí: ',
            { f: 'http://bancocondor-verificacion.xyz/login', why: 'Ese no es el dominio real del banco (bancocondor.cl). Es una copia.' },
            '\n\nAtentamente,\nEquipo de Seguridad',
          ],
        },
        {
          t: 'order',
          q: 'Te avisan (por la app oficial) que tu clave de correo apareció en una filtración. Ordena qué hacer.',
          steps: [
            'Entrar al sitio oficial escribiendo la dirección tú mismo',
            'Cambiar la contraseña por una nueva y única',
            'Cambiarla también donde usabas la misma clave',
            'Activar la verificación en dos pasos',
            'Revisar la actividad reciente y cerrar sesiones extrañas',
          ],
          why: 'Primero llegas al sitio real sin usar enlaces, luego cortas el acceso, cierras otras puertas con la misma llave, pones doble candado y revisas si alguien entró.',
        },
        {
          t: 'swipe',
          q: 'Bloqueo de pantalla y doble verificación: ¿buena práctica o trampa?',
          labels: ['Buena', 'Trampa'],
          items: [
            { x: 'PIN del celular: 1234', bad: true, why: 'Es el PIN más usado. Quien tome tu celular lo prueba primero.' },
            { x: 'Bloqueo automático de pantalla a los 30 segundos', bad: false, why: 'Si dejas el celular en la mesa del café, se bloquea solo.' },
            { x: 'Dictarle a alguien el código de 2FA que te llegó por SMS', bad: true, why: 'El código de verificación es solo para ti. Quien te lo pide quiere entrar a tu cuenta.' },
            { x: 'Usar una app de autenticación para los códigos', bad: false, why: 'Genera códigos en tu propio celular y es más difícil de interceptar que un SMS.' },
            { x: 'PIN con tu fecha de nacimiento: 1503', bad: true, why: 'Tu fecha de nacimiento aparece en tus redes y documentos. Es fácil de adivinar.' },
            { x: 'Guardar los códigos de respaldo del 2FA en un lugar seguro', bad: false, why: 'Si pierdes el celular, esos códigos te devuelven el acceso a tu cuenta.' },
            { x: 'Dejar el celular sin bloqueo "porque es más rápido"', bad: true, why: 'Un celular sin bloqueo es una billetera abierta en la micro.' },
          ],
        },
        {
          t: 'pass',
          q: 'Tu nueva clave de correo después de la filtración debe ser seria. Cumple todos los requisitos.',
          checks: ['len12', 'upper', 'lower', 'digit', 'symbol', 'noCommon', 'noYear'],
          tip: 'Mezclar mayúsculas, minúsculas, números y símbolos en una clave larga y sin años obvios hace muy difícil adivinarla.',
        },
      ],
      lesson: 'Si tu clave se filtra, cámbiala en el sitio oficial y en todos donde la repetías, y activa la verificación en dos pasos. Bloquea tu celular con un PIN que no sea obvio.',
    },
    // ───────────────────────── Nivel 5 (Jefe) ─────────────────────────
    {
      id: 'w1l5',
      title: 'Jefe: Adivinator 3000',
      intro: '¡Ahí viene! Un robot que prueba "123456" a la velocidad de la luz. Pero nosotros tenemos algo que él no tiene: sentido común con plumas.',
      boss: true,
      challenges: [
        {
          t: 'quiz',
          q: 'Adivinator 3000 se jacta: "Pruebo mil millones de claves por segundo". ¿Qué clave lo hace sudar aceite?',
          opts: [
            { text: 'Pudu$2024', why: 'Tiene símbolo y número, pero es corta y termina en año. Su lista de patrones la atrapa rápido.' },
            { text: 'P@ssw0rd', why: 'Cambiar letras por símbolos (a por @, o por 0) es un truco que los robots conocen de memoria.' },
            { text: 'Zr7!', why: 'Tiene de todo, pero 4 caracteres se prueban en un parpadeo.' },
            { text: 'micro-cactus-violín-niebla-sopaipilla', ok: true, why: 'Cinco palabras al azar: tantas combinaciones que el robot tardaría siglos.' },
          ],
        },
        {
          t: 'chat',
          q: 'Adivinator se disfraza de técnico para sacarte la clave. No caigas.',
          who: 'Técnico Telco Pudú',
          avatar: '👷',
          steps: [
            {
              them: 'Buenas, soy de Telco Pudú. Su internet está lento porque su clave es débil. Dígamela y se la fortalezco desde aquí.',
              opts: [
                { text: 'Las claves se cambian solo en el sitio oficial, y yo mismo. No se la doy.', ok: true, why: 'Nadie necesita tu clave para "mejorarla". La cambias tú, en el sitio real.' },
                { text: 'Gracias, qué amable. Es "Byte1234".', why: 'Acabas de entregarle la llave a un desconocido. Y además, era débil.' },
              ],
            },
            {
              them: 'Ok, ok. Entonces le mandé un código por SMS. Léamelo para confirmar que usted es el dueño.',
              opts: [
                { text: 'Se lo leo, total es solo un número.', why: 'Ese código es la segunda llave de tu cuenta. Con él, el estafador entra.' },
                { text: 'Los códigos de verificación no se comparten con nadie.', ok: true, why: 'Si alguien te pide el código que te llegó, está intentando entrar a tu cuenta.' },
                { text: 'Le leo solo la mitad, por si acaso.', why: 'Media llave sigue siendo ayuda para el ladrón. El código no se comparte.' },
              ],
            },
            {
              them: 'BIP... digo, ¡qué pena! Si no me lo da, le cortaremos el servicio hoy mismo y le cobraremos $150.000 CLP de multa.',
              opts: [
                { text: 'Corto la llamada y llamo yo al número oficial de Telco Pudú.', ok: true, why: 'Las amenazas de multa son presión falsa. Verifica por un canal que tú elijas.' },
                { text: '¿150 mil? Mejor le doy el código y nos ahorramos el problema.', why: 'El miedo a una multa inventada es justo lo que busca el estafador.' },
              ],
            },
          ],
          end: '"¡Fallo crítico en mi disfraz!" Adivinator huyó echando chispas. Tus códigos siguen siendo tuyos.',
        },
        {
          t: 'pass',
          q: 'El golpe final: crea una frase de contraseña de 4 palabras que Adivinator jamás podría adivinar.',
          checks: ['words4', 'len16', 'noCommon', 'noName', 'noRepeat', 'noYear'],
          tip: 'Cuatro o más palabras al azar, sin nombres, años ni repeticiones, forman una clave larguísima y fácil de recordar. El peor enemigo de un robot adivinador.',
        },
        {
          t: 'sort',
          q: 'Adivinator tiene una lista de claves para probar. Clasifica cada una según cuánto tardaría en adivinarla.',
          bins: ['En segundos', 'En días', 'Casi nunca'],
          items: [
            { x: 'iloveyou', b: 0, why: 'Está en todas las listas de claves filtradas. Ni siquiera tiene que pensar.' },
            { x: 'Toby2016', b: 0, why: 'Nombre de mascota más año: patrón clásico que se adivina rapidísimo.' },
            { x: 'Hx9#pL2q', b: 1, why: 'Es aleatoria pero corta: 8 caracteres se pueden probar con fuerza bruta en un tiempo razonable.' },
            { x: 'trueno lápiz merengue faro', b: 2, why: 'Cuatro palabras al azar suman demasiadas combinaciones para probarlas todas.' },
            { x: 'qwerty123', b: 0, why: 'Teclas en fila más números en orden. Primera página del manual del ladrón.' },
            { x: 'Kj4!mW9z@Lp2', b: 2, why: 'Doce caracteres aleatorios con todo tipo de símbolos. Mejor guardarla en un gestor.' },
            { x: 'Galleta#7', b: 1, why: 'Palabra común con adornos: no cae al instante, pero los patrones la alcanzan.' },
          ],
        },
        {
          t: 'spot',
          q: 'Adivinator te manda un "aviso de seguridad" por SMS. Toca las 4 señales de engaño.',
          kind: 'sms',
          from: '+56 9 4471 0032',
          fromFlag: '+56 9 4471 0032',
          parts: [
            'BOVEDA SEGURA: ',
            { f: 'Ud. tiene 3 intentos de inicio de sesion fallidos!!', why: 'Un aviso alarmante para asustarte. Si es real, lo verás en la app oficial.' },
            ' Para evitar el bloqueo de su cuenta ',
            { f: 'ingrese su clave maestra aqui: boveda-segura.co/reset', why: 'Un enlace raro que te pide tu clave maestra: trampa de manual.' },
            '. ',
            { f: 'Si no lo hace en 15 min su bobeda se elimina.', why: 'Urgencia falsa y faltas de ortografía ("bobeda"): dos señales en una.' },
          ],
        },
      ],
      lesson: 'Frases largas, una clave distinta por cuenta, un gestor que las guarde y la verificación en dos pasos: con eso, ningún robot adivinador entra a tu bóveda. Y los códigos nunca se dictan.',
    },
  ],
  glossary: [
    { term: 'Frase de contraseña', def: 'Una contraseña hecha de varias palabras al azar, como "pingüino-tostada-faro-lunes". Larga, memorable y una pesadilla para los robots.' },
    { term: 'Gestor de contraseñas', def: 'Una app que guarda todas tus claves cifradas detrás de una clave maestra. Como una caja fuerte que recuerda por ti.' },
    { term: 'Verificación en dos pasos (2FA)', def: 'Un segundo candado: además de la clave, pides un código o aprobación en tu celular. Aunque roben la clave, sin el código no entran.' },
    { term: 'Relleno de credenciales', def: 'Cuando los ladrones prueban una clave filtrada en muchos otros sitios, esperando que la hayas reutilizado. Por eso, una llave por puerta.' },
    { term: 'Filtración de datos', def: 'Cuando las claves o datos de una empresa quedan expuestos en internet. No es tu culpa, pero sí tu tarea cambiar la clave.' },
  ],
};

export default w;

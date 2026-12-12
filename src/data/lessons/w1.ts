import { WorldLessons } from '../../game/types';

const lessons: WorldLessons = {
  // ───────────────────────── Nivel 1 ─────────────────────────
  w1l1: [
    {
      emoji: '📏',
      title: 'La longitud gana',
      text: 'Los ladrones usan robots que prueban primero lo más común y lo más corto. Por eso la clave que más resiste es la larga y sin patrón, como varias palabras al azar. ¡Créeme, lo investigué con lupa!',
      examples: [
        { mark: 'bad', x: '123456', note: 'La clave más usada del planeta. Es lo primero que prueban.' },
        { mark: 'bad', x: 'qwerty', note: 'Teclas en fila del teclado. Cae en segundos.' },
        { mark: 'bad', x: 'Galleta1', note: 'Palabra común con un número al final: el truco más predecible.' },
        { mark: 'good', x: 'tostada-volcán-pingüino-lunes', note: 'Larga y con palabras sin relación. Eso es lo que cuesta adivinar.' },
      ],
      tip: 'Elige la más larga y sin patrón: varias palabras al azar ganan a lo corto y común.',
    },
    {
      emoji: '🕵️',
      title: 'Cinco trampas que delatan una clave',
      text: 'Hay trampas que se repiten siempre: palabras obvias, tu nombre con un año, caracteres repetidos y claves de listas filtradas. Lo seguro es lo largo: una mezcla rara de caracteres o una frase de palabras al azar.',
      examples: [
        { mark: 'bad', x: 'contraseña', note: 'Usar la palabra "contraseña" es poner un letrero de LLAVE AQUÍ.' },
        { mark: 'bad', x: 'Byte1990', note: 'Nombre + año de nacimiento: lo primero que prueba quien te conoce.' },
        { mark: 'bad', x: '111111 o abc123', note: 'Repetir un carácter o usar claves de listas filtradas. Trampa segura.' },
        { mark: 'good', x: 'M4ng0#Ch1cle!Rad10', note: 'Larga, mezcla tipos de caracteres y no es una palabra del diccionario.' },
        { mark: 'good', x: 'paraguas sopa trompeta jirafa', note: 'Cuatro palabras al azar: larga, fácil de recordar y difícil de adivinar.' },
      ],
      tip: 'Trampa = palabra obvia, nombre con año, repeticiones o clave famosa. Segura = larga y sin patrón.',
    },
    {
      emoji: '🧪',
      title: 'Requisitos de la nueva clave',
      text: 'Para la bóveda de galletas tu clave debe cumplir 4 reglas: al menos 8 caracteres, alguna letra minúscula, algún número y no estar en las listas de claves comunes. Y si es más larga, mejor todavía.',
      examples: [
        { mark: 'info', x: 'Reglas: 8 o más caracteres + una minúscula + un número + no ser una clave común.' },
        { mark: 'bad', x: 'galleta123', note: 'Está en las listas de claves comunes. Adivinator la prueba primero.' },
        { mark: 'bad', x: 'pan7', note: 'Tiene minúscula y número, pero solo 4 caracteres.' },
        { mark: 'good', x: 'nube7sopa-trueno', note: 'Más de 8 caracteres, minúsculas, un número y no es una clave conocida.' },
      ],
      tip: '8+ caracteres, una minúscula, un número y nada de claves famosas como galleta123.',
    },
    {
      emoji: '🎀',
      title: 'Un adorno no salva una palabra',
      text: 'Agregar "!" o "1" al final de una palabra común casi no ayuda: los robots prueban esas variaciones primero. Yo cambié "galleta" por "galleta!" y Adivinator se rió en binario.',
      examples: [
        { mark: 'bad', x: 'galleta → galleta!', note: 'Sigue siendo una palabra común con un adorno predecible.' },
        { mark: 'bad', x: 'perro → perro1', note: 'Agregar un número al final es lo primero que intentan.' },
        { mark: 'good', x: 'trueno-lápiz-merengue-faro', note: 'Una frase larga de palabras al azar gana por lejos a una palabra con un signo.' },
      ],
      tip: 'Un símbolo o número al final casi no mejora una palabra común. Lo que ayuda es la longitud.',
    },
  ],
  // ───────────────────────── Nivel 2 ─────────────────────────
  w1l2: [
    {
      emoji: '🧩',
      title: 'Frase de contraseña absurda',
      text: 'Una frase de contraseña son varias palabras al azar unidas. Aquí necesitas al menos 3 palabras separadas por espacio o guion, 12 caracteres o más y que no sea una clave común. ¡Mientras más absurda, mejor!',
      examples: [
        { mark: 'info', x: 'Reglas: 3+ palabras separadas por espacio o guion + 12 o más caracteres + no ser una clave común.' },
        { mark: 'good', x: 'sandía-cohete-calcetín', note: 'Tres palabras sin relación, más de 12 caracteres. Fácil de recordar.' },
        { mark: 'bad', x: 'solyluna', note: 'Palabras pegadas sin separar y menos de 12 caracteres.' },
        { mark: 'bad', x: 'te amo', note: 'Solo 2 palabras, corta y muy común.' },
      ],
      tip: 'Tres o más palabras al azar con espacio o guion, y que sumen 12 caracteres o más.',
    },
    {
      emoji: '🗝️',
      title: 'Una llave para cada puerta',
      text: 'Si usas la misma clave en varias cuentas y una se filtra, los ladrones la prueban en todas partes. Eso se llama relleno de credenciales. La solución: cambiarla en TODAS donde la usabas y poner una distinta en cada una.',
      examples: [
        { mark: 'good', x: 'Se filtró PeliMax → cambio la clave en PeliMax, mi correo y Banco Cóndor, cada una distinta.', note: 'Cierras todas las puertas que abría esa llave.' },
        { mark: 'bad', x: 'Solo se filtró PeliMax, no pasa nada.', note: 'La misma clave sigue abriendo tu correo y tu banco.' },
        { mark: 'bad', x: 'Cierro mi cuenta de PeliMax y listo.', note: 'Cerrar una cuenta no cambia la clave de las otras.' },
        { mark: 'bad', x: 'Le agrego un "2" al final en todas.', note: 'Cambio tan predecible que lo prueban automáticamente.' },
      ],
      tip: 'Si se filtra una clave repetida, cámbiala en todas las cuentas y usa una distinta en cada una.',
    },
    {
      emoji: '📦',
      title: 'Hábitos buenos y malos',
      text: 'Una buena costumbre mantiene tu clave secreta y única. Una mala la deja a la vista, la repite o la comparte. Yo reviso mis hábitos todas las mañanas, mientras desconfío del café.',
      examples: [
        { mark: 'good', x: 'Usar una clave distinta para cada cuenta y frases de contraseña largas.', note: 'Si una se filtra, las demás siguen a salvo.' },
        { mark: 'good', x: 'Cambiar la clave apenas sospechas que se filtró.', note: 'Reaccionar rápido corta el acceso al intruso.' },
        { mark: 'bad', x: 'Anotar las claves en un post-it pegado al monitor.', note: 'Cualquiera que pase por tu escritorio las lee.' },
        { mark: 'bad', x: 'Usar la misma clave en el banco y en un juego online.', note: 'Si el juego se filtra, tu banco queda expuesto.' },
        { mark: 'bad', x: 'Compartir la clave de tu correo por WhatsApp con un "amigo".', note: 'Una clave compartida deja de ser secreta.' },
      ],
      tip: 'Buena idea: única, larga y cambiada a tiempo. Mala idea: a la vista, repetida o compartida.',
    },
    {
      emoji: '🔄',
      title: 'Cifrado César con salto 3',
      text: 'En el cifrado César cada letra se corre 3 lugares hacia adelante en el abecedario. Para descifrar, corres cada letra 3 lugares hacia atrás. En el juego giras la rueda con + y − hasta que el texto tenga sentido.',
      examples: [
        { mark: 'info', x: 'Cifrar con salto 3: A → D, B → E, C → F.' },
        { mark: 'step', x: 'Mensaje cifrado: KROD' },
        { mark: 'step', x: 'Corre cada letra 3 hacia atrás: K → H, R → O, O → L, D → A.' },
        { mark: 'good', x: 'Resultado: HOLA', note: 'Cuando la rueda marca 3, el mensaje se lee bien.' },
      ],
      tip: 'Gira la rueda con + y − hasta que las palabras tengan sentido. Aquí el salto es 3.',
    },
  ],
  // ───────────────────────── Nivel 3 ─────────────────────────
  w1l3: [
    {
      emoji: '🧰',
      title: 'Las herramientas del gestor',
      text: 'Un gestor de contraseñas es una caja fuerte para tus claves. Solo memorizas una, la clave maestra, y el gestor crea y rellena las demás por ti. ¡Hasta yo, con 87 cuentas, duermo tranquilo!',
      examples: [
        { mark: 'info', x: 'Gestor de contraseñas: guarda todas tus claves cifradas detrás de una clave maestra.' },
        { mark: 'info', x: 'Clave maestra: la única contraseña que debes memorizar, larga y muy secreta.' },
        { mark: 'info', x: 'Generador de contraseñas: crea claves largas y aleatorias por ti.' },
        { mark: 'info', x: 'Autocompletar del gestor: rellena la clave solo en el sitio real, no en uno falso.' },
      ],
      tip: 'Gestor guarda, clave maestra abre, generador crea y autocompletar rellena solo en el sitio real.',
    },
    {
      emoji: '📸',
      title: 'Publicaciones que regalan pistas',
      text: 'Muchas preguntas de seguridad usan datos de tu vida: tu mascota, el apellido de tu mamá o tu primer colegio. Si los publicas, cualquiera los lee. En este post hay 3 pistas así; tócalas.',
      examples: [
        { mark: 'bad', x: 'Feliz cumpleaños a mi perrito Toby, que nació el 14 de marzo de 2016', note: 'Nombre de mascota y fecha: favoritos para claves y preguntas de seguridad.' },
        { mark: 'bad', x: 'Mi mamá, que se llama Rosa Fuentes', note: 'El apellido de la madre es una pregunta de seguridad clásica.' },
        { mark: 'bad', x: 'Igual que en mi primer colegio, el Liceo Los Aromos', note: 'El primer colegio es otra respuesta de seguridad típica.' },
        { mark: 'good', x: '¡Qué día más lindo!', note: 'Texto normal que no regala ningún dato. No lo toques.' },
      ],
      tip: 'Busca mascota con fecha, nombre o apellido de la mamá y primer colegio: son respuestas de seguridad.',
    },
    {
      emoji: '🎭',
      title: 'Miente en las preguntas de seguridad',
      text: 'La respuesta verdadera a "¿tu primera mascota?" la sabe tu familia y cualquiera que vea tus fotos. Lo más seguro es inventar una respuesta falsa y guardarla en tu gestor, como si fuera otra contraseña.',
      examples: [
        { mark: 'bad', x: 'Respuesta: Toby (la verdad)', note: 'Fácil de averiguar en tus redes o preguntando a tus cercanos.' },
        { mark: 'bad', x: 'Respuesta: no sé', note: 'Corta y común: justo lo que alguien probaría.' },
        { mark: 'good', x: 'Respuesta: lámpara-volcán-azul, guardada en el gestor', note: 'Falsa e inventada. Nadie puede investigarla.' },
      ],
      tip: 'En preguntas de seguridad, usa una respuesta falsa inventada y guárdala en tu gestor.',
    },
    {
      emoji: '🛡️',
      title: 'El falso soporte del gestor',
      text: 'Un estafador puede decir que es del soporte de tu gestor y pedirte la clave maestra, luego "solo unas letras" y al final amenazarte con prisa. Ningún soporte real la pide. Ni completa, ni un pedazo.',
      examples: [
        { mark: 'good', x: 'Ningún soporte real pide la clave maestra. No la voy a dar.', note: 'Ni la empresa del gestor puede verla.' },
        { mark: 'good', x: 'Ni la mitad, ni 4 letras, ni una pista.', note: 'Un pedazo de la clave también ayuda al atacante.' },
        { mark: 'bad', x: 'Bueno, solo 4 letras no hacen daño.', note: 'Cada letra regalada acorta lo que hay que adivinar.' },
        { mark: 'good', x: 'Corto aquí y reviso yo mismo en la app oficial del gestor.', note: 'La urgencia es un truco. Verifica por tu cuenta.' },
      ],
      tip: 'La clave maestra no se da completa ni a pedazos. Ante la prisa, corta y revisa en la app oficial.',
    },
  ],
  // ───────────────────────── Nivel 4 ─────────────────────────
  w1l4: [
    {
      emoji: '🚩',
      title: 'El falso aviso de filtración',
      text: 'Los estafadores usan el miedo a una filtración para robarte la clave. En este correo hay 4 señales: el remitente, la urgencia, el pedido de clave y un enlace falso. ¡Las conté dos veces!',
      examples: [
        { mark: 'bad', x: 'Remitente: alertas@bancocondor-verificacion.xyz', note: 'El banco real es bancocondor.cl. Ese dominio .xyz es una copia.' },
        { mark: 'bad', x: 'Tiene 1 hora para confirmar su cuenta o será bloqueada.', note: 'La urgencia extrema busca que actúes sin pensar.' },
        { mark: 'bad', x: 'Responda este correo con su RUT y su contraseña actual.', note: 'Ningún banco te pide la contraseña por correo. Nunca.' },
        { mark: 'bad', x: 'http://bancocondor-verificacion.xyz/login', note: 'Enlace a un dominio que no es bancocondor.cl.' },
      ],
      tip: 'Mira el remitente, la urgencia, el pedido de clave y el dominio del enlace: todos delatan la trampa.',
    },
    {
      emoji: '🧯',
      title: 'Qué hacer si tu clave se filtró',
      text: 'Primero llegas al sitio real sin usar enlaces, luego cortas el acceso, cierras las otras puertas con la misma llave, pones doble candado y revisas si alguien entró. Con calma y en este orden.',
      examples: [
        { mark: 'step', x: 'Entrar al sitio oficial escribiendo la dirección tú mismo' },
        { mark: 'step', x: 'Cambiar la contraseña por una nueva y única' },
        { mark: 'step', x: 'Cambiarla también donde usabas la misma clave' },
        { mark: 'step', x: 'Activar la verificación en dos pasos' },
        { mark: 'step', x: 'Revisar la actividad reciente y cerrar sesiones extrañas' },
      ],
      tip: 'Sitio real, clave nueva, cambiarla donde la repetías, activar 2FA y revisar sesiones.',
    },
    {
      emoji: '📱',
      title: 'Bloqueo de pantalla y doble candado',
      text: 'Un PIN obvio o un celular sin bloqueo es una puerta abierta. Y el código de verificación en dos pasos (2FA) es solo tuyo: quien te lo pide quiere entrar a tu cuenta. ¡Yo ni a mi espejo se lo dicto!',
      examples: [
        { mark: 'bad', x: 'PIN 1234, PIN con tu fecha de nacimiento o celular sin bloqueo', note: 'Lo primero que prueba quien toma tu celular.' },
        { mark: 'bad', x: 'Dictarle a alguien el código de 2FA que te llegó por SMS', note: 'Con ese código, el otro entra a tu cuenta.' },
        { mark: 'good', x: 'Bloqueo automático de pantalla a los 30 segundos', note: 'Si olvidas el celular en la mesa, se bloquea solo.' },
        { mark: 'good', x: 'Usar una app de autenticación para los códigos', note: 'Los genera en tu celular; es más difícil de interceptar que un SMS.' },
        { mark: 'good', x: 'Guardar los códigos de respaldo del 2FA en un lugar seguro', note: 'Si pierdes el celular, te devuelven el acceso.' },
      ],
      tip: 'PIN no obvio, bloqueo automático y códigos 2FA solo para ti. Guarda los códigos de respaldo.',
    },
    {
      emoji: '🏋️',
      title: 'La clave seria después de la filtración',
      text: 'Esta clave debe cumplir 7 reglas: 12 o más caracteres, mayúscula, minúscula, número, símbolo, no ser una clave común y no llevar años como 1990 o 2024. Es mucho, pero tú puedes.',
      examples: [
        { mark: 'info', x: 'Reglas: 12+ caracteres, mayúscula, minúscula, número, símbolo (como # o !), no común, sin años.' },
        { mark: 'bad', x: 'Correo#2024', note: 'Lleva un año y tiene solo 11 caracteres.' },
        { mark: 'bad', x: 'clavesegura1', note: 'Le faltan la mayúscula y el símbolo.' },
        { mark: 'good', x: 'Nube7#Trompeta-azul', note: 'Larga, con mayúscula, minúscula, número, símbolo y sin años.' },
      ],
      tip: '12+ caracteres con mayúscula, minúscula, número y símbolo, sin años ni claves famosas.',
    },
  ],
  // ───────────────────────── Nivel 5 (Jefe) ─────────────────────────
  w1l5: [
    {
      emoji: '🤖',
      title: 'Lo que hace sudar a un robot',
      text: 'Un robot que prueba mil millones de claves por segundo se come lo corto y los trucos conocidos. Lo que no puede con él es la longitud: muchas palabras al azar suman demasiadas combinaciones.',
      examples: [
        { mark: 'bad', x: 'Zr7!', note: 'Tiene de todo, pero 4 caracteres se prueban en un parpadeo.' },
        { mark: 'bad', x: 'P@ssw0rd', note: 'Cambiar a por @ u o por 0 es un truco que los robots conocen.' },
        { mark: 'bad', x: 'Pudu$2024', note: 'Corta y termina en año: un patrón que su lista atrapa.' },
        { mark: 'good', x: 'micro-cactus-violín-niebla-sopaipilla', note: 'Cinco palabras al azar: el robot tardaría siglos.' },
      ],
      tip: 'Contra un robot rápido gana la longitud: varias palabras al azar, no trucos cortos.',
    },
    {
      emoji: '👷',
      title: 'El falso técnico',
      text: 'El estafador se disfraza de técnico: primero pide tu clave para "fortalecerla", luego el código que te llegó por SMS y al final te amenaza con una multa. A todo, la respuesta segura es no y verificar tú.',
      examples: [
        { mark: 'good', x: 'Las claves se cambian solo en el sitio oficial, y yo mismo.', note: 'Nadie necesita tu clave para mejorarla.' },
        { mark: 'good', x: 'Los códigos de verificación no se comparten con nadie.', note: 'Quien pide tu código quiere entrar a tu cuenta.' },
        { mark: 'bad', x: 'Le leo solo la mitad del código, por si acaso.', note: 'Media llave igual ayuda al ladrón.' },
        { mark: 'good', x: 'Corto la llamada y llamo yo al número oficial de Telco Pudú.', note: 'Las multas inventadas son presión falsa.' },
      ],
      tip: 'Ni clave ni código, ni completos ni a medias. Ante amenazas, corta y llama tú al número oficial.',
    },
    {
      emoji: '🏆',
      title: 'Frase de 4 palabras para el golpe final',
      text: 'Esta frase debe tener 4 palabras separadas por espacio o guion, 16 caracteres o más, no ser común, sin tu nombre ni el de Byte, sin un carácter 3 veces seguido y sin años como 1990 o 2024.',
      examples: [
        { mark: 'info', x: 'Reglas: 4 palabras + 16+ caracteres + no común + sin nombres + sin repeticiones + sin años.' },
        { mark: 'bad', x: 'byte-loro-plumas-2024', note: 'Lleva el nombre de Byte y un año.' },
        { mark: 'bad', x: 'aaaa-bbbb-cccc-dddd', note: 'Repite el mismo carácter 3 o más veces seguidas.' },
        { mark: 'good', x: 'trueno-lápiz-merengue-faro', note: 'Cuatro palabras al azar, larga, sin nombres, años ni repeticiones.' },
      ],
      tip: 'Cuatro palabras al azar, 16+ caracteres, sin nombres, años ni letras repetidas.',
    },
    {
      emoji: '⏱️',
      title: '¿Cuánto tardaría el robot?',
      text: 'Hay tres velocidades. En segundos caen las claves de listas y los patrones como nombre más año. En días, las cortas aunque sean raras. Casi nunca, las largas de verdad: muchas palabras o 12+ caracteres al azar.',
      examples: [
        { mark: 'bad', x: 'En segundos: iloveyou, Toby2016, qwerty123', note: 'Listas filtradas, mascota con año y teclas en fila.' },
        { mark: 'info', x: 'En días: Hx9#pL2q, Galleta#7', note: 'Aleatoria pero corta, o palabra común con adornos.' },
        { mark: 'good', x: 'Casi nunca: trueno lápiz merengue faro', note: 'Cuatro palabras al azar: demasiadas combinaciones.' },
        { mark: 'good', x: 'Casi nunca: Kj4!mW9z@Lp2', note: 'Doce caracteres aleatorios. Mejor guardarla en un gestor.' },
      ],
      tip: 'Famosa o con patrón: segundos. Corta o con adornos: días. Larga y al azar: casi nunca.',
    },
    {
      emoji: '💬',
      title: 'El SMS de falsa seguridad',
      text: 'Este SMS tiene 4 señales. Una es el remitente: una empresa seria no te escribe desde un celular cualquiera. Las otras: susto, un enlace que pide tu clave maestra y urgencia con faltas.',
      examples: [
        { mark: 'bad', x: 'Remitente: +56 9 4471 0032', note: 'Un número de celular común, no un canal oficial de Bóveda Segura.' },
        { mark: 'bad', x: 'Ud. tiene 3 intentos de inicio de sesion fallidos!!', note: 'Aviso alarmante para asustarte. Si es real, lo verás en la app.' },
        { mark: 'bad', x: 'Ingrese su clave maestra aqui: boveda-segura.co/reset', note: 'Un enlace raro que pide tu clave maestra: trampa de manual.' },
        { mark: 'bad', x: 'Si no lo hace en 15 min su bobeda se elimina.', note: 'Urgencia falsa y faltas de ortografía ("bobeda").' },
      ],
      tip: 'Remitente raro, susto, enlace que pide clave, urgencia y faltas: toca cada señal.',
    },
  ],
};

export default lessons;

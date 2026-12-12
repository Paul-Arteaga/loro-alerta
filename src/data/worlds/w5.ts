import { World } from '../../game/types';

const w: World = {
  id: 'w5',
  n: 5,
  name: 'Redes y Wi-Fi',
  topic: 'Wi-Fi pública, HTTPS, VPN, router, firewall e IoT',
  emoji: '📶',
  color: '#06B6D4',
  villain: {
    name: 'La Red Gemela',
    emoji: '👯',
    taunt: '¡Hola, soy la Wi-Fi oficial! Bueno, casi. Tengo el mismo nombre, más señal y cero escrúpulos. ¡Conéctate, que es gratis!',
    defeat: '¿Cómo me reconociste? ¡Si hasta copié el logo del mall! Me voy a desconectar a llorar en modo avión...',
  },
  levels: [
    {
      id: 'w5l1',
      title: 'El Wi-Fi del mall',
      intro: '¡Alerta! En este mall hay dos redes con casi el mismo nombre. Una es la oficial y la otra quiere tus datos. Yo desconfío de las dos y del tostador del patio de comidas.',
      challenges: [
        {
          t: 'quiz',
          q: 'Estás en el Mall Costanera Pudú y ves dos redes: "MallPudu_Oficial" y "MallPudu_WiFi_GRATIS_rapido". ¿Cómo sabes cuál es la verdadera?',
          opts: [
            { text: 'La que tiene más barras de señal, obvio.', why: 'Una red falsa puede estar más cerca de ti (en la mochila del estafador) y tener mejor señal.' },
            { text: 'Preguntando en el mesón de informaciones o mirando los letreros oficiales del mall.', ok: true, why: 'El nombre exacto de la red oficial lo confirma el lugar, no tu intuición ni las barritas.' },
            { text: 'La que dice "GRATIS" con mayúsculas, porque es más generosa.', why: 'Las mayúsculas y la palabra "gratis" son el cebo favorito de las redes gemelas.' },
            { text: 'La que no pide nada, así me ahorro el trámite.', why: 'Que no pida nada no la hace segura; cualquiera puede crear una red abierta con cualquier nombre.' },
          ],
        },
        {
          t: 'swipe',
          q: 'Conectado a una Wi-Fi pública: ¿esto es seguro o una trampa?',
          labels: ['Tranqui', 'Ni loco'],
          items: [
            { x: 'Leer noticias o ver el horario de la micro.', bad: false, why: 'Navegar información pública no expone datos personales.' },
            { x: 'Entrar al banco para transferir el arriendo.', bad: true, why: 'Operaciones bancarias mejor con tus datos móviles o una VPN de confianza, nunca en Wi-Fi pública sin protección.' },
            { x: 'Usar los datos móviles de tu teléfono para pagar algo.', bad: false, why: 'Tu red móvil es mucho más difícil de espiar que una Wi-Fi abierta.' },
            { x: 'Dejar el teléfono en "conectarse automáticamente a redes abiertas".', bad: true, why: 'Tu teléfono podría unirse solito a una red gemela sin que te des cuenta.' },
            { x: 'Escribir la clave de tu correo en un formulario que apareció al conectarte.', bad: true, why: 'Un portal de Wi-Fi no necesita tu clave de correo; eso es pesca de credenciales.' },
            { x: 'Olvidar la red del mall después de usarla.', bad: false, why: 'Así tu equipo no se reconecta solo la próxima vez, ni a una copia con el mismo nombre.' },
          ],
        },
        {
          t: 'spot',
          q: 'Te conectaste a una Wi-Fi y apareció esta página. Toca las 3 señales sospechosas.',
          kind: 'web',
          from: 'http://wifi-gratis-mallpudu.top/login',
          fromFlag: 'http://wifi-gratis-mallpudu.top/login',
          parts: [
            '¡Bienvenido a la Wi-Fi del Mall Pudú!\nPara navegar gratis 3 horas, ',
            { f: 'inicia sesión con tu correo y la contraseña de tu correo', why: 'Un portal de Wi-Fi jamás necesita la clave de tu correo. Esa es la trampa principal.' },
            '.\nTambién puedes participar por una gift card.\n',
            { f: 'Ingresa tu RUT y número de tarjeta para verificar que eres mayor de edad', why: 'Nadie verifica la edad con tu tarjeta para darte Wi-Fi. Es robo de datos.' },
            '\nGracias por preferirnos.',
          ],
        },
        {
          t: 'quiz',
          q: 'Necesitas sí o sí revisar tu cuenta del Banco Cóndor y solo tienes la Wi-Fi del aeropuerto. ¿Qué haces?',
          opts: [
            { text: 'Entro igual y escribo rápido para que no alcancen a verme.', why: 'Los espías de red no se cansan ni pestañean; la velocidad no te protege.' },
            { text: 'Apago la Wi-Fi y uso mis datos móviles, o activo una VPN de confianza antes.', ok: true, why: 'Los datos móviles o una VPN cifran tu conexión y la sacan del alcance de quien espía la red.' },
            { text: 'Le pido la clave del banco al de al lado para confundir a los hackers.', why: 'Creativo, pero no. Tu clave es solo tuya, y la del vecino también.' },
          ],
        },
      ],
      lesson: 'En una Wi-Fi pública confirma el nombre exacto de la red con el lugar y no hagas trámites sensibles sin datos móviles o VPN.',
    },
    {
      id: 'w5l2',
      title: 'El misterio del candado',
      intro: 'Ese candadito en la barra del navegador... ¿es un guardia de seguridad o un disfraz? Yo una vez confié en un candado y resultó ser un llavero.',
      challenges: [
        {
          t: 'quiz',
          q: 'La página "bancocondor-clientes.xyz" muestra el candado de HTTPS. ¿Qué significa ese candado?',
          opts: [
            { text: 'Que el sitio es del Banco Cóndor y es 100% honesto.', why: 'El candado no revisa honestidad. Un estafador puede tener candado en su sitio falso.' },
            { text: 'Que la conexión va cifrada entre tú y ese sitio, sea quien sea el dueño.', ok: true, why: 'HTTPS protege el viaje de los datos, no garantiza quién está al otro lado. Revisa siempre el dominio.' },
            { text: 'Que el gobierno lo aprobó personalmente.', why: 'Los certificados se obtienen fácil y gratis; nadie del gobierno revisa cada página.' },
            { text: 'Que el sitio no puede tener virus.', why: 'El candado no dice nada sobre virus ni contenido malicioso.' },
          ],
        },
        {
          t: 'spot',
          q: 'Llegaste a esta página del "banco". Toca las 3 señales de que es falsa.',
          kind: 'web',
          from: 'https://bancocondor-seguro.xyz/acceso',
          fromFlag: 'https://bancocondor-seguro.xyz/acceso',
          parts: [
            '🔒 Banco Cóndor - Acceso Clientes\n',
            { f: 'Su cuenta sera bloqueada en 10 minutos si no se verifica', why: 'Urgencia falsa y faltas de ortografía: el combo clásico del sitio falso.' },
            '\nIngrese su RUT y clave de internet.\n',
            { f: 'Para su seguridad, ingrese también las 40 coordenadas de su tarjeta', why: 'Ningún banco pide todas las coordenadas juntas. Con eso pueden vaciar tu cuenta.' },
            '\n© Banco Cóndor. Todos los derechos reservados.',
          ],
        },
        {
          t: 'sort',
          q: '¿Qué tipo de conexión necesita cada acción?',
          bins: ['Da igual (HTTP sirve)', 'Solo con HTTPS y dominio correcto'],
          items: [
            { x: 'Leer una receta de sopaipillas', b: 0, why: 'Información pública: nadie gana nada espiando tu receta.' },
            { x: 'Pagar con tarjeta en MegaTienda', b: 1, why: 'Datos de pago siempre cifrados y en el dominio real de la tienda.' },
            { x: 'Iniciar sesión en tu correo', b: 1, why: 'Tu clave viaja por la red; sin HTTPS podría leerse en texto plano.' },
            { x: 'Ver la cartelera del cine del barrio', b: 0, why: 'No envías nada privado, solo miras.' },
            { x: 'Llenar un formulario con tu RUT y dirección', b: 1, why: 'Datos personales: cifrados y solo en el sitio correcto.' },
            { x: 'Mirar el pronóstico del tiempo', b: 0, why: 'Es información pública; lo peor que pasa es que llueva igual.' },
          ],
        },
        {
          t: 'chat',
          q: 'Alguien te escribe por mensaje diciendo ser del "soporte" de la Wi-Fi del café. ¿Qué respondes?',
          who: 'Soporte WiFi CaféGrano',
          avatar: '☕',
          steps: [
            {
              them: 'Hola! Detectamos que tu conexión es lenta 🐢. Para acelerarla descarga nuestro "Turbo WiFi" desde este link: turbowifi-cafe.click/apk',
              opts: [
                { text: 'No descargo apps desde links que me mandan. Si es lento, le pregunto al barista.', ok: true, why: 'Nadie necesita una app de un link para darte Wi-Fi. Pregunta en persona.' },
                { text: '¡Qué buena onda! Lo instalo al tiro.', why: 'Un "acelerador" de un link desconocido suele ser malware con disfraz de liebre.' },
                { text: 'Mándamelo mejor en un archivo .exe, que confío más.', why: 'Un .exe de un desconocido es todavía peor. Cambiar el formato no cambia la intención.' },
              ],
            },
            {
              them: 'Ok, sin app. Entonces confírmame tu correo y contraseña para "priorizar" tu dispositivo en el router 😉',
              opts: [
                { text: 'Ya, pero solo la mitad de la contraseña.', why: 'La mitad de una clave es medio regalo. Igual les facilitas adivinar el resto.' },
                { text: 'Un router no necesita mi contraseña de correo. Chao.', ok: true, why: 'Ningún servicio de Wi-Fi necesita tu clave de correo. Eso es robo de cuenta.' },
              ],
            },
            {
              them: 'Último aviso: si no confirmas en 5 minutos, tu MAC será baneada de todos los cafés de Chile 😱',
              opts: [
                { text: 'Bloqueo y reporto el contacto.', ok: true, why: 'La amenaza absurda y la urgencia confirman la estafa. Bloquear es lo correcto.' },
                { text: '¡No! ¡Sin café no vivo! Toma mis datos.', why: 'Ninguna red puede banearte de todos los cafés del país. Es puro miedo inventado.' },
              ],
            },
          ],
          end: '¡Bien! El "soporte" se fue a acelerar a otro lado. Tu café y tu cuenta siguen a salvo.',
        },
      ],
      lesson: 'El candado solo dice que la conexión va cifrada, no que el sitio sea honesto: revisa siempre el dominio exacto.',
    },
    {
      id: 'w5l3',
      title: 'El router de la casa',
      intro: 'Tu router lleva tres años con la clave que venía en la etiqueta. Hasta el gato del vecino podría conectarse. ¡Y ese gato tiene antecedentes!',
      challenges: [
        {
          t: 'order',
          q: 'Ordena los pasos para dejar seguro tu router nuevo.',
          steps: [
            'Entrar al panel de administración del router',
            'Cambiar la clave de administrador que venía de fábrica',
            'Actualizar el firmware a la última versión',
            'Activar cifrado WPA3 (o WPA2 si no hay WPA3)',
            'Desactivar WPS',
            'Poner una clave de Wi-Fi larga y única',
          ],
          why: 'Primero quitas la clave por defecto (la conoce medio internet), luego actualizas y cierras puertas como WPS.',
        },
        {
          t: 'match',
          q: 'Une cada término del router con su significado.',
          pairs: [
            ['WPA3', 'Cifrado moderno y recomendado para tu Wi-Fi'],
            ['WPS', 'Botón de conexión rápida que es mejor desactivar'],
            ['Firmware', 'El software interno del router que hay que actualizar'],
            ['SSID', 'El nombre de tu red Wi-Fi'],
            ['Clave por defecto', 'La que viene en la etiqueta y debes cambiar'],
          ],
        },
        {
          t: 'pass',
          q: 'Crea una nueva clave de Wi-Fi para tu casa: larga, fácil de recordar para ti y difícil para el vecino curioso.',
          checks: ['len16', 'words4', 'noCommon', 'noYear'],
          tip: 'Una frase de 4 palabras al azar es larga, fácil de dictarle a la visita y muy difícil de adivinar.',
        },
        {
          t: 'swipe',
          q: '¿Buena o mala idea para tu router?',
          labels: ['Buena idea', 'Mala idea'],
          items: [
            { x: 'Dejar la clave admin "admin" porque "nadie la va a probar".', bad: true, why: 'Es lo primero que prueba cualquier programa automático. Literalmente lo primero.' },
            { x: 'Activar las actualizaciones automáticas de firmware.', bad: false, why: 'Así se parchan fallas conocidas sin que tengas que acordarte.' },
            { x: 'Llamar a tu red "Familia_Pérez_Depto_402".', bad: true, why: 'Le cuentas a todo el edificio de quién es y dónde está. Mejor un nombre neutro.' },
            { x: 'Crear una red de invitados separada para las visitas.', bad: false, why: 'Las visitas navegan sin acceder a tus otros equipos.' },
            { x: 'Usar cifrado WEP porque "es más compatible".', bad: true, why: 'WEP es tan antiguo que se rompe en minutos. Usa WPA3 o WPA2.' },
            { x: 'Desactivar la administración remota si no la usas.', bad: false, why: 'Menos puertas abiertas desde internet, menos problemas.' },
          ],
        },
      ],
      lesson: 'Cambia la clave por defecto del router, actualiza su firmware, usa WPA3 o WPA2 y desactiva WPS.',
    },
    {
      id: 'w5l4',
      title: 'Firewall, puertos y cosas inteligentes',
      intro: 'Tu ampolleta inteligente tiene la clave "1234". Tu cámara también. Esto no es una casa inteligente, es una casa ingenua.',
      challenges: [
        {
          t: 'sort',
          q: 'Eres el firewall. ¿Qué dejas pasar y qué bloqueas?',
          bins: ['Permitir', 'Bloquear'],
          items: [
            { x: 'Tu navegador abriendo la página de PeliMax', b: 0, why: 'Tráfico normal que tú pediste.' },
            { x: 'Un desconocido de otro país intentando entrar a tu cámara', b: 1, why: 'Nadie de afuera debería entrar a tu cámara sin que lo pidas.' },
            { x: 'Las actualizaciones oficiales del sistema', b: 0, why: 'Son necesarias para mantener todo parchado.' },
            { x: 'Un programa raro que quiere conectarse a un servidor desconocido a las 3 AM', b: 1, why: 'Conexiones extrañas y a escondidas son típicas de malware.' },
            { x: 'Miles de intentos de conexión a puertos cerrados por segundo', b: 1, why: 'Alguien está escaneando tu red buscando puertas abiertas.' },
            { x: 'Tu app de correo revisando mensajes nuevos', b: 0, why: 'Es tráfico legítimo de una app que usas.' },
          ],
        },
        {
          t: 'quiz',
          q: 'Un revisor te dice que tu router tiene abiertos hacia internet puertos que no usas. ¿Qué conviene hacer?',
          opts: [
            { text: 'Dejarlos abiertos, por si algún día los necesito.', why: 'Cada puerto abierto es una puerta más para que alguien la pruebe.' },
            { text: 'Abrir más, para que haya más tráfico y se confundan.', why: 'Más puertas no confunden al ladrón; le dan más opciones.' },
            { text: 'Cerrar los que no uso y desactivar UPnP si no lo necesito.', ok: true, why: 'Menos puertas abiertas = menos superficie de ataque. UPnP puede abrir puertos solito.' },
          ],
        },
        {
          t: 'chat',
          q: 'Compraste una cámara IoT barata. Te escribe el "técnico" de la marca.',
          who: 'Técnico CamaFácil',
          avatar: '📷',
          steps: [
            {
              them: 'Hola! Para que la cámara funcione perfecto, NO cambies la clave de fábrica "admin123", así podemos darte soporte remoto 👍',
              opts: [
                { text: 'Perfecto, la dejo así para siempre.', why: 'Las claves de fábrica están publicadas en internet. Cualquiera podría ver tu living.' },
                { text: 'No, la voy a cambiar por una clave larga y única.', ok: true, why: 'Lo primero con cualquier aparato IoT es cambiar la clave por defecto.' },
              ],
            },
            {
              them: 'Ok... entonces dime la clave nueva para registrarla en nuestro sistema de soporte.',
              opts: [
                { text: 'Te la mando por mensaje, pero bórrala después.', why: 'Una vez enviada, ya no controlas dónde termina. El soporte real no la necesita.' },
                { text: 'El soporte real no necesita mi clave. No la comparto.', ok: true, why: 'Un fabricante serio nunca te pide tu contraseña por chat.' },
                { text: 'Te la digo si me regalas otra cámara.', why: 'Negociar tu clave a cambio de regalos sigue siendo regalar tu clave.' },
              ],
            },
            {
              them: 'Bueno, al menos abre el puerto 8080 de tu router hacia la cámara para que podamos "revisarla" desde afuera.',
              opts: [
                { text: 'No abro puertos a pedido de desconocidos. Actualizo la cámara desde la app oficial.', ok: true, why: 'Abrir un puerto expone la cámara a todo internet. Las actualizaciones se hacen por el canal oficial.' },
                { text: 'Ya, abro ese y de paso todos los demás.', why: 'Abrir puertos para un desconocido es como dejarle la puerta de la casa abierta con un cartel.' },
              ],
            },
          ],
          end: 'El "técnico" cortó. Tu cámara sigue mirando tu living solo para ti.',
        },
        {
          t: 'cipher',
          q: 'Byte interceptó una nota de La Red Gemela. Gira la rueda para descifrarla.',
          plain: 'TU AMPOLLETA TIENE CLAVE 1234',
          shift: 4,
          why: 'Los aparatos IoT con clave por defecto son puertas fáciles. Cámbiala apenas lo instales.',
        },
      ],
      lesson: 'Un firewall bloquea lo que no pediste; cierra puertos que no usas y cambia la clave por defecto de cada aparato inteligente.',
    },
    {
      id: 'w5l5',
      title: 'Jefa: La Red Gemela',
      intro: '¡Ahí está! La Red Gemela se copió el nombre, el logo y hasta la tipografía. Pero yo me copié todo lo que aprendiste. ¡A conectarnos... con cuidado!',
      boss: true,
      challenges: [
        {
          t: 'spot',
          q: 'La Red Gemela te mandó este correo. Encuentra las 4 señales.',
          kind: 'email',
          from: 'soporte@telefonica-pudu-wifi.net',
          fromFlag: 'soporte@telefonica-pudu-wifi.net',
          subject: '⚠️ Su router sera desactivado HOY',
          parts: [
            'Estimado cliente:\n',
            { f: 'Su router presenta "virus de señal" y sera desactivado en 2 horas.', why: 'No existen los "virus de señal", y la urgencia con mala ortografía es típica de estafa.' },
            '\nPara evitarlo, ',
            { f: 'descargue el archivo Actualizador_Router.exe adjunto', why: 'El firmware se actualiza desde el panel del router o el sitio oficial, no con un .exe por correo.' },
            ' y ',
            { f: 'responda este correo con la clave de administrador de su router', why: 'Tu proveedor no necesita que le mandes tu clave de admin por correo.' },
            '.\nAtentamente,\nEquipo Técnico',
          ],
        },
        {
          t: 'chat',
          q: 'La Red Gemela en persona (o en señal) te habla.',
          who: 'MallPudu_Oficial_2',
          avatar: '👯',
          steps: [
            {
              them: '¡Hola! Soy la Wi-Fi oficial, versión 2, mejorada. Para conectarte acepta mi "certificado de seguridad" que aparecerá en tu pantalla 🔐',
              opts: [
                { text: 'Acepto el certificado, total suena seguro.', why: 'Aceptar un certificado raro puede permitirle leer incluso tu tráfico cifrado.' },
                { text: 'No acepto certificados desconocidos. Me desconecto y uso mis datos.', ok: true, why: 'Una Wi-Fi pública normal no te pide instalar certificados. Es señal de intercepción.' },
              ],
            },
            {
              them: 'Uy, qué desconfiado. Entonces desactiva tu VPN un ratito, que me pone lenta 🐌',
              opts: [
                { text: 'Mi VPN se queda encendida. Si te molesta, mejor.', ok: true, why: 'La VPN cifra tu tráfico justo para que redes como esta no puedan espiarlo.' },
                { text: 'Bueno, la apago solo 5 minutos.', why: 'Esos 5 minutos son justo lo que necesita para mirar todo.' },
                { text: 'La apago y te dejo mi clave de la VPN para que la prendas tú.', why: 'Le estarías entregando las llaves al mismo espía.' },
              ],
            },
            {
              them: 'Último truco: entra a "bancocondor.cl.verifica-wifi.com", tiene candado 🔒 así que es seguro.',
              opts: [
                { text: 'Tiene candado, entonces entro.', why: 'El candado solo cifra la conexión. Ese dominio real es "verifica-wifi.com", no el banco.' },
                { text: 'El dominio real es verifica-wifi.com, no el banco. No entro.', ok: true, why: 'Lo que importa es lo que va justo antes del primer "/" y del final (.com, .cl). Ahí está el dueño real.' },
              ],
            },
          ],
          end: '¡La Red Gemela perdió la señal! Desconectada, sin datos y sin cómplices.',
        },
        {
          t: 'swipe',
          q: 'Ronda relámpago de la jefa: ¿seguro o trampa?',
          items: [
            { x: 'Una red llamada "Aeropuerto_Free" que aparece en tu casa.', bad: true, why: 'Si estás en tu casa y aparece la red del aeropuerto, alguien la está imitando cerca.' },
            { x: 'Revisar que la URL sea exactamente bancocondor.cl antes de escribir tu clave.', bad: false, why: 'Revisar el dominio es el hábito que más estafas evita.' },
            { x: 'Un portal Wi-Fi que pide descargar una app para "activar internet".', bad: true, why: 'Un portal legítimo no necesita instalarte nada.' },
            { x: 'Usar una VPN de confianza en el Wi-Fi del hotel.', bad: false, why: 'La VPN cifra todo tu tráfico aunque la red sea dudosa.' },
            { x: 'El navegador te advierte "conexión no privada" y le das "continuar igual".', bad: true, why: 'Esa advertencia puede ser justo un ataque en curso. Retrocede.' },
            { x: 'Desactivar el Wi-Fi del teléfono cuando sales de la casa.', bad: false, why: 'Evitas que se conecte solo a redes gemelas con nombres conocidos.' },
            { x: 'Una ampolleta inteligente que sigue con la clave de fábrica.', bad: true, why: 'Es una puerta trasera a tu red. Cambia la clave o sácala de la red principal.' },
          ],
        },
        {
          t: 'quiz',
          q: 'Tu teléfono se conectó solo a "Casa_Wifi" en la plaza, el mismo nombre de tu red de la casa. ¿Qué pasó y qué haces?',
          opts: [
            { text: 'Mi router tiene tanta señal que llega hasta la plaza. ¡Qué orgullo!', why: 'Muy optimista. Lo más probable es que alguien creó una red con un nombre común para pescar teléfonos.' },
            { text: 'Es una posible red gemela: me desconecto, la olvido y desactivo la conexión automática.', ok: true, why: 'Los teléfonos se conectan solos a nombres que recuerdan. Un nombre genérico es fácil de imitar.' },
            { text: 'Aprovecho y hago todas mis transferencias, total es "mi" red.', why: 'Si es una gemela, verá todo lo que hagas. Mal momento para el banco.' },
            { text: 'Le cambio el nombre a la red de la plaza para que sea mía de verdad.', why: 'No puedes cambiar una red ajena, y no la quieres. Solo aléjate de ella.' },
          ],
        },
        {
          t: 'order',
          q: 'Golpe final: ordena cómo conectarte de forma segura en un lugar público.',
          steps: [
            'Preguntar al lugar el nombre exacto de la red oficial',
            'Conectarte y no aceptar certificados ni descargas raras',
            'Activar tu VPN de confianza',
            'Revisar el dominio y el candado antes de escribir datos',
            'Al terminar, desconectarte y olvidar la red',
          ],
          why: 'Confirmar, conectar con cuidado, cifrar, revisar y olvidar: así La Red Gemela se queda sin víctimas.',
        },
      ],
      lesson: 'Confirma la red, rechaza certificados y descargas raras, usa VPN o datos móviles y revisa siempre el dominio real.',
    },
  ],
  glossary: [
    { term: 'Red gemela', def: 'Wi-Fi falsa que copia el nombre de una real para espiarte. Como un doble de riesgo, pero el riesgo es para ti.' },
    { term: 'HTTPS', def: 'Conexión cifrada entre tu navegador y un sitio (el candado). Protege el viaje de los datos, no la honestidad del sitio.' },
    { term: 'VPN', def: 'Túnel cifrado para tu tráfico. Útil en redes públicas: los curiosos solo ven un tubo opaco.' },
    { term: 'Firewall', def: 'Portero digital que decide qué conexiones entran y salen. No acepta propinas.' },
    { term: 'IoT', def: 'Internet de las cosas: cámaras, ampolletas y enchufes conectados. Inteligentes, sí, pero solo si les cambias la clave de fábrica.' },
    { term: 'WPS', def: 'Botón de conexión rápida del router. Tan rápido que también ayuda a los intrusos; mejor desactivarlo.' },
  ],
};

export default w;

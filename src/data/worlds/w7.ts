import { World } from '../../game/types';

const w: World = {
  id: 'w7',
  n: 7,
  name: 'Privacidad y redes sociales',
  topic: 'Qué no publicar, ajustes de privacidad, perfiles falsos y deepfakes',
  emoji: '🕵️',
  color: '#EC4899',
  villain: {
    name: 'La Chismosa Digital',
    emoji: '👀',
    taunt:
      '¡Ay, gracias por tu fecha de nacimiento, tu RUT y la foto de tu perro Firulais! Con todo lo que publicas ya casi tengo un “tú” nuevecito para mi colección.',
    defeat:
      '¿¡Perfil privado, ubicación apagada y cero cuestionarios!? Esto es aburridísimo. Me voy a chismosear a otra red… ¡y no me sigas!',
  },
  levels: [
    {
      id: 'w7l1',
      title: 'El boleto de la discordia',
      intro:
        '¡Alto! ¿Vas a subir la foto de tu carnet “porque saliste bonito”? Byte está respirando en una bolsa de papel.',
      challenges: [
        {
          t: 'quiz',
          q: 'Por fin viajas con Aerolíneas Chincol y quieres presumir. ¿Qué publicas?',
          opts: [
            {
              text: 'La foto del boleto con el código de barras: “¡Me voooy!”',
              why: 'El código de reserva y el código de barras permiten ver, cambiar o anular tu vuelo. Presumes tú… y viaja otro.',
            },
            {
              text: 'El boleto, pero tapando solo mi nombre con un sticker',
              why: 'El código de reserva sigue visible, y tu apellido se adivina en un minuto mirando tu perfil.',
            },
            {
              text: 'Una foto del cielo desde la ventanilla, sin boleto',
              ok: true,
              why: 'Presumes igual y no regalas ningún dato. Las nubes no tienen código de reserva.',
            },
            {
              text: 'El boleto completo, pero en una historia que dura 24 horas',
              why: '24 horas sobran para que alguien haga una captura. Lo efímero no es tan efímero.',
            },
          ],
        },
        {
          t: 'swipe',
          q: '¿Se puede publicar o es un dato goloso para la Chismosa?',
          labels: ['Publicable', 'Dato goloso'],
          items: [
            { x: 'Tu fecha de nacimiento completa, con año', bad: true, why: 'Es pista típica de contraseñas y dato de verificación en bancos y trámites.' },
            { x: 'Foto de tu completo italiano del almuerzo', bad: false, why: 'Nadie te roba la identidad con palta y mayo. Solo te roban las ganas.' },
            { x: 'Foto de tu carnet nuevo por ambos lados', bad: true, why: 'Con nombre, RUT, número de documento y firma se pueden hacer trámites a tu nombre.' },
            { x: 'Tu RUT en los comentarios para participar en un sorteo', bad: true, why: 'Un RUT público sirve para suplantarte; un sorteo serio no lo pide en comentarios.' },
            { x: 'Un meme de un gato con lentes', bad: false, why: 'Los memes de gatos son patrimonio de la humanidad y no revelan nada tuyo.' },
            { x: 'El nombre de tu primera mascota en una “cadena de recuerdos”', bad: true, why: 'Es una pregunta de seguridad clásica. La “cadena” es una pesca de respuestas.' },
            { x: 'Tu opinión sobre si la marraqueta va con mantequilla', bad: false, why: 'Una opinión polémica, sí; un riesgo de seguridad, no.' },
          ],
        },
        {
          t: 'spot',
          q: 'Este es tu borrador para FotoGram. Toca los 3 datos que no deberían salir.',
          kind: 'post',
          from: 'Tu borrador en FotoGram',
          parts: [
            '¡Por fin me llegó el carnet nuevo! 🎉 Salí igual de mal que siempre jajaja\n',
            { f: 'RUT 12.345.678-9', why: 'Tu RUT junto a tu nombre es la mitad de una suplantación de identidad.' },
            ' y como nací el ',
            { f: '14/03/1990', why: 'Fecha de nacimiento con año: pista de claves y dato de verificación.' },
            ', este finde celebro mis 36 en ',
            { f: 'Av. Los Aromos 1234, depto. 56', why: 'Tu dirección pública le dice a cualquiera dónde encontrarte. Invita por mensaje privado.' },
            '. ¡Vengan todos! 🥳',
          ],
        },
        {
          t: 'sort',
          q: '¿Para qué le sirve cada dato a un estafador?',
          bins: ['Adivinar claves o preguntas de seguridad', 'Robar identidad o hacer trámites', 'Saber dónde encontrarte'],
          items: [
            { x: 'El nombre de tu mascota', b: 0, why: 'Aparece en muchas contraseñas y en la pregunta “¿Cómo se llamaba tu primera mascota?”.' },
            { x: 'Foto de tu carnet por ambos lados', b: 1, why: 'Con ella pueden abrir cuentas o pedir créditos a tu nombre.' },
            { x: 'Tu dirección con número de departamento', b: 2, why: 'Dice exactamente dónde vives.' },
            { x: 'Tu año de nacimiento', b: 0, why: 'Muchas claves terminan en el año de nacimiento: es lo primero que prueban.' },
            { x: 'Tu firma escaneada', b: 1, why: 'Sirve para falsificar documentos y autorizaciones.' },
            { x: 'El colegio donde estudiaste', b: 0, why: 'Otra pregunta de seguridad muy usada.' },
            { x: 'Foto del auto con la patente y tu casa al fondo', b: 2, why: 'Patente + fachada = te ubican en dos clics.' },
          ],
        },
      ],
      lesson:
        'Fecha de nacimiento, RUT, carnet y boletos son llaves maestras: con ellos adivinan claves o se hacen pasar por ti. Celebra sin mostrar el documento.',
    },
    {
      id: 'w7l2',
      title: 'Vacaciones en vivo (y la casa sola)',
      intro:
        'Publicaste “¡2 semanas en el sur, casita sola! 🥲”. Byte se desmayó tres veces y despertó escribiéndote este nivel.',
      challenges: [
        {
          t: 'swipe',
          q: '¿Esto es tranqui o delata dónde estás y tu rutina?',
          labels: ['Tranqui', 'Delata'],
          items: [
            { x: 'Historia “llegando al gym como todos los lunes a las 7:00” con ubicación', bad: true, why: 'Revela tu rutina: cuándo sales y cuándo tu casa queda vacía.' },
            { x: 'Compartir tu ubicación en tiempo real solo con tu pareja durante un viaje', bad: false, why: 'Con una persona de confianza y por un tiempo, es una medida de seguridad.' },
            { x: 'Check-in en el aeropuerto: “¡Nos vamos 15 días!”', bad: true, why: 'Es un cartel que dice “casa vacía hasta el día 15”.' },
            { x: 'Foto frente a tu casa con el número a la vista', bad: true, why: 'Le das tu dirección a todos tus seguidores (y a los de ellos).' },
            { x: 'Foto del atardecer subida una semana después de volver', bad: false, why: 'Publicar a la vuelta es lo ideal: ya no hay casa sola que cuidar.' },
            { x: 'Foto de tu hija con el uniforme y la insignia del colegio', bad: true, why: 'Dice dónde está la niña todos los días. Mejor sin insignias ni nombres.' },
            { x: 'Foto del perro durmiendo en el sillón', bad: false, why: 'El perro no revela tu dirección. Solo revela que es flojo.' },
          ],
        },
        {
          t: 'quiz',
          q: 'Te vas una semana a la playa. ¿Cuándo es mejor subir las fotos?',
          opts: [
            {
              text: 'En vivo, con ubicación, para que me envidien en tiempo real',
              why: 'La envidia en tiempo real también le avisa a cualquiera que tu casa está sola.',
            },
            {
              text: 'En vivo, pero con el perfil en “amigos de amigos”',
              why: '“Amigos de amigos” pueden ser miles de personas que no conoces.',
            },
            {
              text: 'Cuando vuelva a casa',
              ok: true,
              why: 'Las fotos se ven igual de lindas una semana después, y nadie sabe cuándo no estabas.',
            },
            {
              text: 'En vivo, con el hashtag #CasaSolaPeroConAlarma',
              why: 'Avisar que la casa está sola, aunque digas que tiene alarma, es mandar una invitación.',
            },
          ],
        },
        {
          t: 'chat',
          q: 'Una cuenta muy simpática comenta tus fotos y te escribe. Responde sin regalar datos.',
          who: 'Vale_Viajera 🌴',
          avatar: '🌴',
          steps: [
            {
              them: '¡Holaaa! Vi tus fotos del sur, ¡qué lindo! 😍 ¿Sigues allá? ¿Hasta cuándo te quedas?',
              opts: [
                { text: '¡Hasta el 20! La casa quedó sola jaja', why: 'Acabas de darle a una desconocida tus fechas y el dato de la casa vacía.' },
                { text: '¡Gracias! 😊', ok: true, why: 'Amable y sin fechas. Agradecer no te obliga a contar tu itinerario.' },
                { text: 'Te comparto mi ubicación en tiempo real así ves todo 📍', why: 'La ubicación en tiempo real es solo para gente de confianza, no para cuentas desconocidas.' },
              ],
            },
            {
              them: 'Ay, qué misterio 😅 Es que yo también vivo en Ñuñoa, ¿en qué calle vives? ¡A lo mejor somos vecinos! 🏡',
              opts: [
                { text: 'No te digo la calle, pero es la casa azul al lado de la plaza', why: 'Es tu dirección con pasos extra. Igual te encuentran.' },
                { text: 'En Los Aromos 1234, ¡pasa cuando quieras!', why: 'Dirección completa a alguien que no conoces. La Chismosa ya está anotando.' },
                { text: 'Prefiero no dar mi dirección por aquí', ok: true, why: 'Claro y sin drama. Quien quiere ser tu amigo de verdad no necesita tu dirección el primer día.' },
              ],
            },
            {
              them: 'Ok, ok 🙄 Última: ¿a qué hora sales a trabajar? Para ver si nos topamos en la micro jaja',
              opts: [
                { text: 'No comparto mis horarios. Si sigues preguntando, te bloqueo 👋', ok: true, why: 'Insistir con datos de tu rutina es una señal de alerta. Bloquear es válido.' },
                { text: 'Salgo 7:30 y vuelvo como a las 19:00', why: 'Ahora sabe exactamente cuándo tu casa está vacía todos los días.' },
              ],
            },
          ],
          end: 'Vale_Viajera se desconectó. Spoiler: era la Chismosa Digital con peluca y lentes de sol. Byte te aplaude con un ala.',
        },
        {
          t: 'order',
          q: 'Quieres publicar una foto del viaje sin delatarte. Ordena los pasos.',
          steps: [
            'Toma la foto durante el viaje',
            'Guárdala sin publicarla',
            'Vuelve a tu casa',
            'Revisa el fondo y quita la ubicación',
            'Publícala solo para tus amigos',
          ],
          why: 'Primero disfrutas, publicas al volver y antes revisas que la foto no muestre direcciones, patentes ni ubicación.',
        },
      ],
      lesson:
        'Publica las vacaciones cuando vuelvas, no mientras estás fuera. La ubicación en tiempo real y tu rutina son solo para gente de confianza.',
    },
    {
      id: 'w7l3',
      title: 'Ajustes, permisos y cuestionarios chismosos',
      intro:
        'Tu app de linterna pide micrófono, contactos y ubicación. ¿Para qué? ¿Para alumbrar tus secretos? Byte exige una explicación por escrito.',
      challenges: [
        {
          t: 'sort',
          q: '¿Este permiso tiene sentido para lo que hace la app?',
          bins: ['Tiene sentido', 'Sospechoso'],
          items: [
            { x: 'App de mapas pide tu ubicación', b: 0, why: 'Sin ubicación no puede decirte dónde doblar.' },
            { x: 'App de linterna pide tu micrófono', b: 1, why: 'Una linterna alumbra; no necesita escuchar nada.' },
            { x: 'App de videollamadas pide cámara y micrófono', b: 0, why: 'Es exactamente para lo que sirve.' },
            { x: 'Calculadora pide tus contactos', b: 1, why: '2 + 2 no requiere saber el teléfono de tu tía.' },
            { x: 'Juego de frutas pide tu ubicación precisa “siempre”', b: 1, why: 'Un juego no necesita seguirte todo el día. Huele a venta de datos.' },
            { x: 'App de notas de voz pide el micrófono', b: 0, why: 'Para grabar tu voz necesita el micrófono. Lógico.' },
            { x: 'App de fondos de pantalla pide leer tus SMS', b: 1, why: 'Leer SMS permite ver códigos de verificación. Un fondo bonito no lo justifica.' },
          ],
        },
        {
          t: 'quiz',
          q: 'Circula en FotoGram: “¿Qué criatura mágica eres? Comenta el nombre de tu primera mascota, la calle donde creciste y tu comida favorita”. ¿Qué está pasando?',
          opts: [
            {
              text: 'Es pura entretención, nadie hace nada con eso',
              why: 'Justo eso quiere que pienses quien lo creó.',
            },
            {
              text: 'Solo es peligroso si te sale una criatura fea',
              why: 'El riesgo no es el resultado, es lo que respondiste en público.',
            },
            {
              text: 'Lo respondo con datos reales, pero por mensaje privado a la página',
              why: 'Por privado se los entregas igual a quien los está recolectando.',
            },
            {
              text: 'Esas son respuestas típicas de preguntas de seguridad: están recolectando datos',
              ok: true,
              why: 'Mascota, calle y comida favorita abren cuentas al “recuperar contraseña”. La criatura mágica es la Chismosa.',
            },
          ],
        },
        {
          t: 'match',
          q: 'Une cada ajuste de privacidad con lo que hace.',
          pairs: [
            ['Perfil público', 'Cualquiera ve tus fotos: tu jefe, tu ex y la Chismosa'],
            ['Perfil privado', 'Solo tus seguidores aprobados ven lo que subes'],
            ['Ubicación “solo mientras se usa”', 'La app sabe dónde estás solo cuando está abierta'],
            ['Revisar etiquetas', 'Nadie te pone en una foto de tu perfil sin tu visto bueno'],
            ['Lista de mejores amigos', 'Un grupo chico de confianza para tus historias'],
          ],
        },
        {
          t: 'swipe',
          q: 'Ajustes de privacidad: ¿buena idea o regalo para la Chismosa?',
          labels: ['Buena idea', 'Regalo'],
          items: [
            { x: 'Que cualquiera pueda encontrarte buscando tu número de teléfono', bad: true, why: 'Tu número conecta tu perfil con tu identidad real y te expone a estafas.' },
            { x: 'Revisar cada cierto tiempo qué apps tienen acceso a tu cuenta', bad: false, why: 'Apps viejas conectadas son puertas que olvidaste cerrar.' },
            { x: 'Dejar el micrófono permitido “siempre” para un juego', bad: true, why: 'Un juego no necesita escucharte. Permiso que no usa, permiso que sobra.' },
            { x: 'Ocultar tu lista de amigos', bad: false, why: 'Los estafadores usan tu lista para hacerse pasar por ti ante ellos.' },
            { x: 'Aceptar todas las solicitudes para tener más seguidores', bad: true, why: 'Muchas son perfiles falsos que vienen a mirar tu contenido privado.' },
            { x: 'Activar alertas de inicio de sesión en un dispositivo nuevo', bad: false, why: 'Te avisa si alguien entra a tu cuenta desde otro lado.' },
            { x: 'Mostrar tu cumpleaños con año en el perfil', bad: true, why: 'Fecha completa = pista de clave y dato para suplantarte.' },
          ],
        },
      ],
      lesson:
        'Revisa tus ajustes y permisos: cada app debe tener solo lo que necesita. Los cuestionarios “divertidos” suelen ser pesca de respuestas a preguntas de seguridad.',
    },
    {
      id: 'w7l4',
      title: 'Perfiles falsos y deepfakes',
      intro:
        'Tu “mamá” te escribe desde un número nuevo y con su voz idéntica. Byte también tiene un primo idéntico… y desconfía de él desde 2019.',
      challenges: [
        {
          t: 'spot',
          q: 'Te quejaste del banco en un comentario y esta cuenta te escribió. Toca las 4 señales de perfil falso.',
          kind: 'chat',
          from: '@bancocondor_ayuda2026',
          fromFlag: '@bancocondor_ayuda2026',
          parts: [
            'Hola estimado cliente, vimos tu reclamo en los comentarios 😊\n',
            { f: 'Para ayudarte, envíanos tu clave y tu clave dinámica', why: 'Ningún banco pide claves por mensaje. Nunca. Ni con emoji sonriente.' },
            ' por este chat ',
            { f: 'antes de 30 minutos o tu cuenta será bloqueada', why: 'Urgencia falsa: el apuro es para que no pienses.' },
            '.\nTambién puedes ingresar a ',
            { f: 'bancocondor-soporte.xyz', why: 'El sitio real de Banco Cóndor es bancocondor.cl, no un dominio raro.' },
            '\nAtentamente, equipo de atención.',
          ],
        },
        {
          t: 'chat',
          q: 'Te llega una nota de voz que suena igualita a tu mamá. Protege la billetera familiar.',
          who: 'Mamá (número nuevo)',
          avatar: '👩',
          steps: [
            {
              them: '🎤 [Nota de voz] “Hijo, soy yo, se me cayó el celular al agua y este es mi número nuevo. Estoy en un apuro, ¿me transfieres $350.000? Después te explico.”',
              opts: [
                { text: '¡Ya, mamá! Transfiero al tiro', why: 'Hoy una voz se puede clonar con pocos segundos de audio. Número nuevo + apuro + plata = alerta máxima.' },
                { text: 'Te llamo a tu número de siempre para confirmar', ok: true, why: 'Confirmar por otro canal que ya conoces desarma el engaño.' },
                { text: 'Tu voz suena medio robótica, pero bueno, transfiero', why: 'Esa voz robótica era la pista. Hay que hacerle caso a la sospecha.' },
              ],
            },
            {
              them: '¡No me llames! El otro celular está mojado 😭 Y estoy en una reunión. Solo transfiere, porfa.',
              opts: [
                { text: 'Mándame foto de tu carnet para estar seguro', why: 'Una foto de carnet se roba fácil de internet. No prueba nada.' },
                { text: 'Entonces dime la palabra clave de la familia', ok: true, why: 'Una palabra clave acordada en persona no la sabe ningún clon de voz.' },
              ],
            },
            {
              them: 'Eeeh… ¿“Firulais”? Ya, no tengo tiempo, ¡es urgente!',
              opts: [
                { text: 'Bueno, casi le achuntaste, te transfiero', why: '“Casi” no existe con las palabras clave. Era un estafador.' },
                { text: 'Esa no es. Corto, bloqueo y aviso a la familia', ok: true, why: 'Avisar a la familia evita que el mismo truco funcione con otros.' },
                { text: 'Te doy otra oportunidad: ¿cómo se llamaba el perro del tata?', why: 'Darle más intentos es ayudarle a adivinar. Ya falló: corta.' },
              ],
            },
          ],
          end: 'La “mamá” desapareció. La verdadera estaba tomando once tranquila. Byte propone como palabra clave familiar: “loro dramático”.',
        },
        {
          t: 'quiz',
          q: 'Ves un video de Tomás Riquelme, dueño de MegaTienda, prometiendo duplicar tu plata si inviertes en su app. Su boca se mueve un poco raro. ¿Qué haces?',
          opts: [
            {
              text: 'Invierto poquito, solo para probar',
              why: 'En una estafa, “poquito” igual se pierde, y después piden más para “liberar ganancias”.',
            },
            {
              text: 'Si lo subió una cuenta con muchos seguidores, debe ser real',
              why: 'Los seguidores se compran y las cuentas se roban. Eso no prueba nada.',
            },
            {
              text: 'Lo busco en los canales oficiales de MegaTienda y en noticias: probablemente es un deepfake',
              ok: true,
              why: 'Boca rara + promesa de plata fácil = señales de video falso. Verifica en la fuente oficial.',
            },
            {
              text: 'Lo comparto para que mis amigos también ganen',
              why: 'Así ayudas a que la estafa llegue a más gente. Con cariño, pero ayudas.',
            },
          ],
        },
        {
          t: 'order',
          q: 'Alguien creó un perfil falso con tus fotos. ¿Qué haces, en orden?',
          steps: [
            'Toma capturas del perfil falso como evidencia',
            'Reporta el perfil a la red social por suplantación',
            'Avisa a tus contactos que no le respondan',
            'Revisa la privacidad de tus fotos y tu perfil',
          ],
          why: 'Guardas evidencia antes de que desaparezca, reportas, cortas el engaño a tus contactos y después refuerzas tu perfil.',
        },
      ],
      lesson:
        'Desconfía de cuentas nuevas, números nuevos y voces “idénticas” que piden plata o datos. Confirma por otro canal y acuerda una palabra clave familiar.',
    },
    {
      id: 'w7l5',
      title: 'Jefe: La Chismosa Digital',
      boss: true,
      intro:
        'La Chismosa Digital tiene un álbum con todo lo que has publicado desde 2012. Byte se puso su sombrero de detective más serio. Bueno, el único que tiene.',
      challenges: [
        {
          t: 'spot',
          q: 'Tu tía quiere publicar esto. Toca los 4 problemas antes de que lo suba.',
          kind: 'post',
          from: 'Borrador de la tía Marta en FotoGram',
          parts: [
            '¡Mi sobrina Sofi en su primer día de clases! 🎒 Va en el ',
            { f: 'Colegio Los Copihues, 1°B', why: 'Colegio y curso dicen dónde encontrar a la niña todos los días.' },
            ' y sale ',
            { f: 'a las 13:30 por la puerta de calle Las Lilas', why: 'Horario y puerta de salida: un mapa para cualquier desconocido.' },
            '. ',
            { f: '¡Perfil público, compartan!', why: 'Público y compartido, la foto de una niña llega a miles de extraños.' },
            '\nY aquí está con todos sus compañeritos 👇\n',
            { f: '[Foto de 25 niños con la cara visible]', why: 'Son hijos de otras familias que no dieron permiso. Fotos de otros, con su permiso.' },
          ],
        },
        {
          t: 'chat',
          q: 'Una cuenta de “premios” te escribe. Es la Chismosa disfrazada. No sueltes nada.',
          who: 'FotoGram Premios 🎁',
          avatar: '🎁',
          steps: [
            {
              them: '¡Felicidades! 🎉 Ganaste un celular nuevo. Para el despacho necesitamos tu fecha de nacimiento y tu RUT 📦',
              opts: [
                { text: 'Solo te doy el RUT, la fecha no', why: 'Medio dato sigue siendo un dato. Y el RUT es el más goloso.' },
                { text: 'Un despacho no necesita eso. Además, no participé en ningún sorteo', ok: true, why: 'Si no participaste, no ganaste. Y para enviar algo no se necesita tu fecha de nacimiento.' },
                { text: '¡Sí! 14/03/1990 y 12.345.678-9', why: 'Felicidades: la Chismosa ganó tu identidad.' },
              ],
            },
            {
              them: 'Ok, sin RUT 🙄 Entonces instala nuestra app y dale permiso de micrófono y ubicación “siempre”, para validar que eres humano 🤖',
              opts: [
                { text: 'Doy los permisos, ¿qué podría pasar?', why: 'Podría escucharte y seguirte todo el día. Eso podría pasar.' },
                { text: 'Ninguna validación necesita micrófono y ubicación siempre. No instalo nada', ok: true, why: 'Permisos que no tienen relación con la tarea son la señal de alerta.' },
                { text: 'Le doy solo el micrófono, la ubicación no', why: 'Un micrófono abierto también es un regalo para la Chismosa.' },
              ],
            },
            {
              them: 'Última oportunidad 😡 Te mandamos un código por SMS. Dínoslo para “reclamar” tu premio.',
              opts: [
                { text: 'Bloqueo, reporto la cuenta y no comparto el código', ok: true, why: 'Ese código sirve para entrar a TU cuenta. Es solo tuyo, siempre.' },
                { text: 'Te dicto el código, pero me mandas el celular', why: 'El único que recibe algo aquí es el estafador: tu cuenta.' },
              ],
            },
          ],
          end: 'FotoGram Premios se autodestruyó. La Chismosa anota en su libreta: “Esta persona no suelta ni la hora”.',
        },
        {
          t: 'pass',
          q: 'La Chismosa leyó tu perfil: sabe tu nombre, tu año de nacimiento y cómo se llama tu perro. Crea una contraseña que no pueda adivinar.',
          checks: ['len12', 'words3', 'noName', 'noYear', 'noCommon'],
          tip: 'Una frase de 3 o más palabras al azar, sin nombres ni años que hayas publicado, es larga y casi imposible de adivinar.',
        },
        {
          t: 'sort',
          q: 'La Chismosa abre su álbum de tus publicaciones. ¿Cuál es el riesgo principal de cada una?',
          bins: ['Suplantación o perfil falso', 'Ubicación y rutina', 'Huella digital que te persigue'],
          items: [
            { x: 'Muchas fotos públicas de tu cara en alta resolución', b: 0, why: 'Cualquiera las copia para armar un perfil falso con tu cara.' },
            { x: 'Historia diaria “llegando a la pega” con ubicación', b: 1, why: 'Dice dónde estás y a qué hora, todos los días.' },
            { x: 'Un comentario ofensivo de hace 10 años que ve tu futuro jefe', b: 2, why: 'Lo que publicas queda: es tu huella digital, y alguien la va a leer.' },
            { x: 'Videos largos y públicos donde hablas mucho', b: 0, why: 'Con suficiente audio se puede clonar tu voz para estafar a tu familia.' },
            { x: 'Check-in en el aeropuerto con fecha de regreso', b: 1, why: 'Avisa que tu casa está vacía y hasta cuándo.' },
            { x: 'Fotos de fiestas etiquetadas en un perfil público que ve un reclutador', b: 2, why: 'Lo que hoy es chistoso puede pesar en una entrevista de trabajo mañana.' },
          ],
        },
        {
          t: 'quiz',
          q: 'Golpe final de la Chismosa: quieres saludar a tu hija por su cumpleaños en redes. ¿Qué publicación es la más segura?',
          opts: [
            {
              text: '“¡Feliz cumple a mi niña!” con una foto de ella de espaldas jugando, solo para amigos cercanos',
              ok: true,
              why: 'El cariño llega igual, sin nombre completo, fecha, colegio ni cara para extraños.',
            },
            {
              text: '“¡Feliz 8 años, Sofi! Nació el 03/05/2018” y una foto con uniforme',
              why: 'Nombre, fecha de nacimiento y colegio: el kit completo para suplantar o ubicar a una niña.',
            },
            {
              text: 'Un video público de ella diciendo su nombre completo y su colegio, para que llegue a más gente',
              why: '“Que llegue a más gente” es justo el problema: llega también a quien no debe.',
            },
            {
              text: 'Una foto de su carnet escolar para que vean lo grande que está',
              why: 'Un documento con datos de una niña nunca va a redes, por muy tierna que salga.',
            },
          ],
        },
      ],
      lesson:
        'Tu información y la de otros (sobre todo la de niños) se cuida antes de publicar: piensa quién la verá, qué revela y si te la pueden usar en contra. Lo que subes deja huella.',
    },
  ],
  glossary: [
    { term: 'Huella digital', def: 'El rastro de todo lo que publicas, comentas y compartes en internet. Como las migas de pan del cuento, pero las encuentra cualquiera.' },
    { term: 'Suplantación de identidad', def: 'Cuando alguien se hace pasar por ti usando tus datos o tus fotos. Tu gemelo malvado, pero de verdad.' },
    { term: 'Deepfake', def: 'Video, foto o audio falso hecho con inteligencia artificial para que alguien parezca decir o hacer algo que nunca hizo.' },
    { term: 'Permisos de app', def: 'Lo que una app puede usar de tu teléfono: cámara, micrófono, ubicación, contactos. Dale solo lo que de verdad necesita.' },
    { term: 'Sobreexposición', def: 'Publicar más de la cuenta: boletos, carnet, rutina, dirección. La Chismosa Digital vive de esto.' },
    { term: 'Preguntas de seguridad', def: 'Preguntas como “¿Cómo se llamaba tu primera mascota?” para recuperar cuentas. Si la respuesta está en tu perfil, no protegen nada.' },
  ],
};

export default w;

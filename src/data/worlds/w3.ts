import { World } from '../../game/types';

const w: World = {
  id: 'w3',
  n: 3,
  name: 'SMS, WhatsApp y llamadas',
  topic: 'Smishing, vishing y robo de cuentas por teléfono',
  emoji: '📱',
  color: '#10B981',
  villain: {
    name: 'La Tía del Premio',
    emoji: '👵🎁',
    taunt: '¡Mijito, FELICIDADES! Ganaste un auto, una casa y un perrito. Solo dame el código que te llegó por SMS y te lo mando todo en la micro.',
    defeat: '¿Cómo que no me das el código? ¡Pero si yo te gané el premio con tanto cariño! Me voy a sortear mi dignidad a otra parte...',
  },
  levels: [
    // ───────────────────────── NIVEL 1 ─────────────────────────
    {
      id: 'w3l1',
      title: 'El paquete que nunca pediste',
      intro: 'Me llegó un SMS diciendo que mi paquete está retenido. Yo no pedí nada. Soy un loro. ¿Quién me manda paquetes? ¡Sospechoso!',
      challenges: [
        {
          t: 'spot',
          q: 'Toca las 3 señales de estafa en este SMS.',
          kind: 'sms',
          from: '+56 9 4521 0087',
          parts: [
            'Envíos Rayo: ',
            { f: 'Estimado cliente', why: 'Saludo genérico: una empresa real con tu pedido sabría tu nombre.' },
            ', su paquete está retenido en bodega. ',
            { f: 'Pague $1.490 hoy o será devuelto', why: 'Urgencia y cobro sorpresa: la clásica presión para que no pienses.' },
            '.\nRegularice aquí: ',
            { f: 'envios-rayo.cl-entrega.xyz', why: 'El dominio real termina en .xyz, no en enviosrayo.cl. Lo de antes es disfraz.' },
          ],
        },
        {
          t: 'quiz',
          q: 'Te llega un SMS de "Envíos Rayo" con un enlace para pagar una tasa de aduana. Sí estás esperando un envío. ¿Qué haces?',
          opts: [
            { text: 'Pago, total son solo $1.490.', why: 'El monto bajo es el anzuelo: lo que buscan son los datos de tu tarjeta, no las monedas.' },
            { text: 'Entro a la app o web oficial escribiendo yo la dirección y reviso el número de seguimiento.', ok: true, why: 'Verificar por un canal que tú controlas desarma cualquier SMS falso.' },
            { text: 'Respondo el SMS preguntando si es verdad.', why: 'El estafador te va a decir que sí, obvio. Además confirmas que tu número está activo.' },
            { text: 'Reenvío el enlace a mi familia por si alguien lo pidió.', why: 'Así multiplicas las víctimas. La tía de la estafa te lo agradece.' },
          ],
        },
        {
          t: 'swipe',
          q: '¿SMS seguro o trampa? Desliza cada uno.',
          items: [
            { x: 'Banco Cóndor: Tu cuenta fue bloqueada. Desbloquéala en bancocondor-seguro.xyz', bad: true, why: 'Dominio falso y amenaza de bloqueo: combo clásico de smishing.' },
            { x: 'Tu código de verificación es 482913. No lo compartas con nadie.', bad: false, why: 'Es un código que tú pediste. Seguro mientras no se lo dictes a nadie.' },
            { x: 'Tienes una multa impaga del TAG. Paga en 24 h: bit.ly/multa-tag', bad: true, why: 'Enlace acortado y plazo urgente. Las multas reales no llegan por SMS con link acortado.' },
            { x: 'Farmacia Ñandú: tu receta está lista para retiro en sucursal Providencia.', bad: false, why: 'No pide datos, ni pago, ni enlace. Solo informa.' },
            { x: 'PeliMax: tu pago falló. Actualiza tu tarjeta o pierdes tu cuenta HOY.', bad: true, why: 'Urgencia + pedido de tarjeta por SMS = trampa. Revisa siempre en la app oficial.' },
            { x: 'Telefónica Pudú: tu boleta de diciembre ya está disponible en la app.', bad: false, why: 'Te manda a la app, no a un enlace raro, y no pide nada.' },
          ],
        },
        {
          t: 'cipher',
          q: 'Byte interceptó una nota cifrada de un estafador. Gira la rueda para descifrarla.',
          plain: 'EL PAQUETE NO EXISTE, SOLO TU TARJETA',
          shift: 3,
          why: 'El paquete retenido es puro cuento: lo único que quieren "retirar" son los datos de tu tarjeta.',
        },
      ],
      lesson: 'Los SMS con enlaces, urgencia y cobros sorpresa son sospechosos por defecto. Verifica siempre entrando tú mismo a la app o web oficial.',
    },
    // ───────────────────────── NIVEL 2 ─────────────────────────
    {
      id: 'w3l2',
      title: 'Aló, le habla su "banco"',
      intro: 'Suena el teléfono: "Le llamamos del banco". ¡Yo no tengo banco, guardo mis semillas debajo de la percha! Igual, escuchemos con desconfianza.',
      challenges: [
        {
          t: 'chat',
          q: 'Te llama "Banco Cóndor" por un supuesto cargo raro. Responde sin caer.',
          who: 'Banco Cóndor (Ejecutivo)',
          avatar: '🏦',
          steps: [
            {
              them: 'Buenas tardes, le hablamos del departamento de fraudes de Banco Cóndor. Detectamos una compra de $389.000 en una tienda de Miami. ¿La reconoce?',
              opts: [
                { text: '¡No! ¿Qué hago? Dígame qué necesita.', why: 'El susto es justo lo que buscan: así sigues sus instrucciones sin pensar.' },
                { text: 'No la reconozco. Voy a cortar y llamar yo al número que sale atrás de mi tarjeta.', ok: true, why: 'Cortar y llamar tú al número oficial es la jugada maestra contra el vishing.' },
              ],
            },
            {
              them: 'No corte, por favor, si corta la compra se procesa. Para anularla ahora solo necesito que me confirme su clave de internet.',
              opts: [
                { text: 'Un banco nunca me pide mi clave. Chao.', ok: true, why: 'Exacto: ningún banco real pide claves por teléfono. Nunca.' },
                { text: 'Bueno, pero solo le doy los primeros 4 dígitos.', why: 'La mitad de una clave sigue siendo un regalo. Y después te piden la otra mitad.' },
                { text: 'Le doy la clave si me dice mi RUT primero.', why: 'Tu RUT es fácil de conseguir. Que lo sepan no prueba que sean del banco.' },
              ],
            },
            {
              them: 'Está bien, no me dé la clave. Le acaba de llegar un SMS con un código de 6 dígitos, dígamelo para bloquear la compra.',
              opts: [
                { text: 'Ah, el código no es la clave, se lo leo.', why: 'Ese código autoriza transferencias o cambios en tu cuenta. Es tan secreto como la clave.' },
                { text: 'Los códigos SMS no se comparten con nadie. Corto y llamo al banco.', ok: true, why: 'Los códigos de verificación son solo para ti. Si alguien te los pide, es estafa.' },
              ],
            },
          ],
          end: 'El "ejecutivo" cortó ofendido. Llamaste al número oficial: tu cuenta estaba perfecta. ¡Byte te da una semilla de honor!',
        },
        {
          t: 'quiz',
          q: 'El número que te llama aparece como "Banco Cóndor" en la pantalla. ¿Eso prueba que es el banco?',
          opts: [
            { text: 'Sí, el teléfono no miente.', why: 'El teléfono no miente, pero el estafador sí: el nombre y número que aparecen se pueden falsificar.' },
            { text: 'No, el número o nombre que aparece se puede falsificar.', ok: true, why: 'Se llama suplantación de número (spoofing). Por eso se corta y se llama al número oficial.' },
            { text: 'Solo si además sabe mi nombre completo.', why: 'Tu nombre aparece en mil bases de datos filtradas. No prueba nada.' },
          ],
        },
        {
          t: 'order',
          q: 'Te llamó un supuesto ejecutivo y alcanzaste a darle un código. Ordena qué hacer, del primer al último paso.',
          steps: [
            'Cortar la llamada',
            'Llamar al banco al número oficial de la tarjeta',
            'Bloquear tarjetas y cambiar la clave',
            'Revisar los últimos movimientos',
            'Hacer la denuncia',
          ],
          why: 'Primero cortas el contacto, luego cierras la puerta con el banco y recién después revisas daños y denuncias.',
        },
        {
          t: 'spot',
          q: 'Encuentra las 3 señales de este SMS de "cuenta bloqueada".',
          kind: 'sms',
          from: 'BancoCondor',
          parts: [
            'BANCO CÓNDOR: ',
            { f: 'Su cuenta a sido suspendida', why: 'Error de ortografía ("a sido"): los bancos revisan sus mensajes, los estafadores no tanto.' },
            ' por actividad inusual. Para reactivarla ',
            { f: 'ingrese su clave y coordenadas', why: 'Ningún banco pide clave ni tarjeta de coordenadas por SMS ni por enlace.' },
            ' en: ',
            { f: 'condor-reactivar.top/cl', why: 'Dominio .top que no es el oficial del banco.' },
            '\nGracias por preferirnos.',
          ],
        },
      ],
      lesson: 'Tu banco nunca te pedirá claves ni códigos por teléfono o SMS. Ante la duda: corta y llama tú al número oficial.',
    },
    // ───────────────────────── NIVEL 3 ─────────────────────────
    {
      id: 'w3l3',
      title: 'Hola mamá, este es mi número nuevo',
      intro: 'Un número desconocido dice ser mi sobrino. Yo no tengo sobrinos. Bueno, tengo 47, soy loro. Pero ninguno escribe así.',
      challenges: [
        {
          t: 'chat',
          q: 'Un número desconocido te escribe por WhatsApp diciendo ser tu hijo/a. Responde con cabeza fría.',
          who: '+56 9 7712 3345',
          avatar: '🙋',
          steps: [
            {
              them: 'Hola ma! Se me cayó el celu al agua 😭 este es mi número nuevo, guárdalo porfa',
              opts: [
                { text: '¡Ay, mi niño! Ya lo guardé. ¿Qué necesitas?', why: 'Lo guardaste sin verificar nada. Ahora el estafador tiene vía libre.' },
                { text: '¿Cuál es el nombre de nuestro perro? Y te llamo al número antiguo por si acaso.', ok: true, why: 'Preguntar algo que solo él sabría y llamar al número de siempre destapa el engaño.' },
              ],
            },
            {
              them: 'Ma no puedo hablar, estoy en la pega 😩 Necesito que me transfieras $280.000 urgente, mañana te devuelvo, el banco no me deja desde este celu',
              opts: [
                { text: 'Transfiero, pero solo la mitad.', why: 'Igual es plata perdida. La urgencia + "no puedo hablar" es libreto de estafa.' },
                { text: 'Primero hablamos por voz o videollamada. Sin eso, nada.', ok: true, why: 'Un hijo real puede hacer una llamada de 10 segundos. Un estafador, no.' },
                { text: '¿A qué cuenta? Dame tu RUT.', why: 'Te van a dar la cuenta de un tercero. Y la plata se pierde.' },
              ],
            },
            {
              them: 'Ay ma, ¿no confías en mí? 😢 Bueno, te llegó un código de 6 números de WhatsApp, pásamelo que lo necesito para recuperar mi cuenta',
              opts: [
                { text: 'Ese código es para MI cuenta. No se comparte con nadie, ni contigo.', ok: true, why: 'Si das ese código, te roban tu propio WhatsApp y estafan a todos tus contactos.' },
                { text: 'Bueno, como eres tú: 381-207.', why: 'Acabas de entregar tu WhatsApp. Ahora "tú" le pides plata a toda tu familia.' },
              ],
            },
          ],
          end: 'Llamaste al número antiguo: tu hijo estaba almorzando tranquilo con el celular sequito. ¡El falso hijo quedó "en visto"!',
        },
        {
          t: 'sort',
          q: 'Clasifica: ¿se puede compartir o nunca se comparte?',
          bins: ['Se puede compartir', 'Nunca se comparte'],
          items: [
            { x: 'El código de 6 dígitos que te manda WhatsApp', b: 1, why: 'Es la llave para instalar tu WhatsApp en otro teléfono.' },
            { x: 'Tu número de celular con un amigo', b: 0, why: 'Es un dato normal para que te contacten.' },
            { x: 'El código SMS para autorizar una transferencia', b: 1, why: 'Ese código aprueba movimientos de plata: es solo tuyo.' },
            { x: 'Tu PIN de verificación en dos pasos', b: 1, why: 'El PIN protege tu cuenta si alguien intenta robarla. Compartirlo lo anula.' },
            { x: 'El número de seguimiento de un envío con quien te lo manda', b: 0, why: 'Sirve para rastrear un paquete, no da acceso a tus cuentas.' },
            { x: 'Tu nombre en un grupo de apoderados', b: 0, why: 'Dato normal de convivencia, no abre ninguna cuenta.' },
          ],
        },
        {
          t: 'quiz',
          q: '¿Qué ajuste de WhatsApp protege tu cuenta aunque alguien consiga el código de 6 dígitos?',
          opts: [
            { text: 'Poner foto de perfil privada.', why: 'Ayuda a la privacidad, pero no impide que instalen tu cuenta en otro teléfono.' },
            { text: 'Activar la verificación en dos pasos con un PIN.', ok: true, why: 'Sin tu PIN, el ladrón no puede terminar de activar tu cuenta en otro equipo.' },
            { text: 'Silenciar los grupos.', why: 'Tu salud mental lo agradece, tu seguridad no cambia.' },
            { text: 'Ponerle un estado que diga "no me roben".', why: 'Los ladrones no leen estados. Bueno, lo leen y se ríen.' },
          ],
        },
        {
          t: 'swipe',
          q: '¿Mensaje normal o cuento del familiar en apuros?',
          labels: ['Normal', 'Cuento'],
          items: [
            { x: '"Tía, cambié de número, guárdalo. Oye, ¿me prestas plata urgente?"', bad: true, why: 'Número nuevo + plata urgente en el mismo mensaje: el libreto completo.' },
            { x: '"Pa, llego tarde a comer, se atrasó la micro."', bad: false, why: 'No pide nada raro. Solo informa (y culpa a la micro, como corresponde).' },
            { x: '"Soy tu primo, no puedo hablar, transfiere a esta cuenta de un amigo."', bad: true, why: '"No puedo hablar" y cuenta de un tercero: dos alarmas juntas.' },
            { x: '"Amiga, te mando la foto del cumpleaños por el grupo."', bad: false, why: 'Mensaje cotidiano sin pedidos de plata ni códigos.' },
            { x: '"Hijo, te llegó un código por error, mándamelo porfa."', bad: true, why: 'Los códigos no llegan "por error" para otra persona. Es robo de cuenta.' },
          ],
        },
      ],
      lesson: 'Número nuevo + urgencia + plata = llama al número antiguo o haz videollamada. Y el código de WhatsApp no se comparte con nadie, ni con tu mamá.',
    },
    // ───────────────────────── NIVEL 4 ─────────────────────────
    {
      id: 'w3l4',
      title: 'Ganaste... ¿qué cosa?',
      intro: 'Dicen que gané un celular en un sorteo. Yo nunca participé en un sorteo. Tampoco tengo manos para usar un celular. Huele a trampa con plumas.',
      challenges: [
        {
          t: 'spot',
          q: 'Encuentra las 4 señales en este mensaje de "premio".',
          kind: 'chat',
          from: 'MegaTienda Premios 🎉',
          parts: [
            '¡Felicitaciones! ',
            { f: 'Ganaste un celular en nuestro sorteo aniversario', why: 'No participaste en ningún sorteo. Ganar algo que no jugaste es imposible.' },
            ' 🎁\nPara recibirlo ',
            { f: 'paga solo $4.990 de envío', why: 'Un premio real no te cobra. El "envío" es el negocio del estafador.' },
            ' con tu tarjeta en: ',
            { f: 'megatienda-premios.online', why: 'Dominio inventado, no la web oficial de la tienda.' },
            '\n',
            { f: '¡Quedan pocas unidades! Válido solo por hoy.', why: 'Urgencia artificial: quieren que pagues antes de pensarlo dos veces.' },
          ],
        },
        {
          t: 'match',
          q: 'Une cada estafa con su nombre.',
          pairs: [
            ['Smishing', 'Estafa por SMS con un enlace falso'],
            ['Vishing', 'Estafa por llamada telefónica'],
            ['Spoofing', 'Falsificar el número o nombre que aparece en pantalla'],
            ['QR falso', 'Código pegado encima de uno real para llevarte a una web trucha'],
            ['Robo de cuenta', 'Te piden el código de 6 dígitos para quedarse con tu WhatsApp'],
          ],
        },
        {
          t: 'quiz',
          q: 'En el parquímetro del mall hay un QR que dice "Paga tu estacionamiento aquí". Se ve un poco despegado, como un sticker encima de otro. ¿Qué haces?',
          opts: [
            { text: 'Lo escaneo, total el mall es seguro.', why: 'El mall no revisa cada sticker. Cualquiera puede pegar un QR encima.' },
            { text: 'Despego el sticker con los dientes para ver qué hay abajo.', why: 'Byte aprueba la curiosidad, pero no los dientes. Mejor avisa al personal.' },
            { text: 'No lo uso: pago en la caja o en la app oficial y aviso al personal.', ok: true, why: 'Un QR pegado encima de otro es señal típica de fraude. Paga por un canal oficial.' },
          ],
        },
        {
          t: 'sort',
          q: 'Clasifica cada situación según su nivel de riesgo.',
          bins: ['Tranquilo', 'Revisar con cuidado', 'Huye, es trampa'],
          items: [
            { x: 'QR impreso en el menú de un restaurante que abre la carta en PDF', b: 0, why: 'Solo muestra información y no pide datos.' },
            { x: 'QR en la calle que promete "Wi-Fi gratis" y pide tu correo y clave', b: 2, why: 'Pedir tu clave a cambio de Wi-Fi es pesca de datos pura.' },
            { x: 'SMS de premio de un sorteo en el que sí participaste', b: 1, why: 'Puede ser real, pero verifica en la web oficial antes de dar cualquier dato.' },
            { x: 'Llamada que dice que ganaste un viaje y te pide el código SMS', b: 2, why: 'Pedir códigos es siempre estafa, gane quien gane.' },
            { x: 'Encuesta por WhatsApp de "MegaTienda" que ofrece $50.000 y pide tu RUT y tarjeta', b: 2, why: 'Nadie regala plata por una encuesta. Y menos pide tu tarjeta.' },
            { x: 'Mensaje de tu farmacia avisando un descuento, sin enlaces', b: 0, why: 'Informa sin pedir nada ni mandarte a ningún lado.' },
          ],
        },
      ],
      lesson: 'Si no jugaste, no ganaste. Y un premio de verdad nunca te pide pagar ni dar códigos. Ojo con los QR pegados encima de otros.',
    },
    // ───────────────────────── NIVEL 5 (JEFE) ─────────────────────────
    {
      id: 'w3l5',
      title: 'Jefa final: La Tía del Premio',
      boss: true,
      intro: '¡Ahí viene! La Tía del Premio, la que dice que ganaste algo cada vez que respiras. Prepárate: es cariñosa, insistente y no acepta un "no".',
      challenges: [
        {
          t: 'chat',
          q: 'La Tía del Premio te escribe por WhatsApp. Sobrevive a su cariño.',
          who: 'Tía Premio 💐',
          avatar: '👵',
          steps: [
            {
              them: 'Hola mi amor, soy la tía Gladys, del grupo de la familia 🥰 Te inscribí en un sorteo del supermercado y GANASTE una tele de 65 pulgadas.',
              opts: [
                { text: '¡Tía! ¡Qué emoción! ¿Cómo la retiro?', why: 'Entraste en su juego. Un premio inesperado de alguien que no conoces bien es la carnada.' },
                { text: 'Qué raro, tía. Te voy a llamar a tu número de siempre para confirmar.', ok: true, why: 'Verificar por otro canal es la defensa número uno, incluso con "familiares".' },
                { text: 'Mándame una foto de la tele.', why: 'Te va a mandar cualquier foto de internet. No prueba nada.' },
              ],
            },
            {
              them: 'Ay, no me llames que estoy sin saldo 🙈 Para mandarte la tele el supermercado te va a enviar un código por SMS, me lo reenvías y listo.',
              opts: [
                { text: 'Ningún premio necesita mi código. No lo comparto.', ok: true, why: 'Ese "código del supermercado" es el de tu WhatsApp o tu banco. Es para robarte.' },
                { text: 'Te lo paso, pero solo porque eres familia.', why: 'Si se lo das, la "tía" se queda con tu cuenta y le pide plata a todos tus contactos.' },
              ],
            },
            {
              them: 'Bueno, bueno, entonces paga solo los $9.990 del despacho en este link: supermercado-premios.click 🎁 ¡Apúrate que vence en 10 minutos!',
              opts: [
                { text: 'Pago, son solo 10 lucas por una tele.', why: 'Lo que pagas es poco, lo que pierdes son los datos de tu tarjeta.' },
                { text: 'Entro al link solo para mirar, sin pagar.', why: 'Hasta mirar es riesgoso: esas páginas copian tus datos o te piden "confirmar identidad".' },
                { text: 'Un premio que cobra no es premio. Bloqueo y reporto el número.', ok: true, why: 'Bloquear y reportar corta el ataque y ayuda a que no le pase a otros.' },
              ],
            },
            {
              them: 'Mi amor, si no lo haces la tele se la dan a tu primo Jonathan y yo me voy a poner MUY triste 😭😭😭',
              opts: [
                { text: 'Que la disfrute Jonathan. Avisaré en el grupo familiar que hay alguien suplantando a la tía.', ok: true, why: 'La culpa y la tristeza son palancas de manipulación. Avisar a la familia protege a todos.' },
                { text: 'No llores tía, ya te paso el código.', why: 'Cediste ante la culpa. La tía falsa llora de alegría con tu cuenta.' },
              ],
            },
          ],
          end: 'La Tía del Premio se quedó sin premio, sin código y sin sobrino. La tía Gladys real te llamó: nunca escribió, estaba tejiendo.',
        },
        {
          t: 'spot',
          q: 'La Tía mandó su SMS más elaborado. Encuentra las 5 señales.',
          kind: 'sms',
          from: '+44 7700 900123',
          fromFlag: '+44 7700 900123',
          parts: [
            'MegaTienda Chile: ',
            { f: 'Hola cliente', why: 'Saludo genérico: no saben ni tu nombre.' },
            ', ',
            { f: 'fuiste seleccionado para un bono de $500.000', why: 'Regalo sorpresa que nunca pediste: la carnada favorita de la Tía.' },
            '. Para cobrarlo ',
            { f: 'confirma tu RUT, clave y código SMS', why: 'Pide clave y código: ninguna empresa real lo hace jamás.' },
            ' en ',
            { f: 'megatienda.cl.bonos-ya.ru', why: 'El dominio real es bonos-ya.ru. Lo de "megatienda.cl" del inicio es disfraz.' },
            '\nMegaTienda, siempre contigo.',
          ],
        },
        {
          t: 'swipe',
          q: 'Ronda rápida de la Tía: ¿seguro o trampa? Algunos son difíciles.',
          items: [
            { x: 'Te llama "WhatsApp Soporte" diciendo que tu cuenta será eliminada si no das el código.', bad: true, why: 'WhatsApp no llama a usuarios para pedir códigos. Nunca.' },
            { x: 'Pediste recuperar tu clave en la app del banco y te llega un código por SMS.', bad: false, why: 'Tú lo iniciaste, en la app oficial. Úsalo tú, sin compartirlo.' },
            { x: 'SMS: "Tu bono estatal de $120.000 está disponible, cobra en bono-chile.site".', bad: true, why: 'Los beneficios reales se consultan en sitios oficiales, no en un .site por SMS.' },
            { x: 'Un amigo te avisa por voz, en una llamada normal, que cambió de número.', bad: false, why: 'Escuchaste su voz y no te pidió nada raro. Igual puedes confirmarlo en persona.' },
            { x: 'Te llega un código de WhatsApp sin que lo pidieras y luego alguien te escribe: "te lo mandé por error".', bad: true, why: 'Alguien intenta instalar tu WhatsApp en su teléfono. Ignora y activa el PIN de dos pasos.' },
            { x: 'Llamada del "banco" que, para calmarte, te pide que NO cortes y que no hables con nadie.', bad: true, why: 'Aislarte y mantenerte en línea es táctica de estafa. El banco real te deja cortar.' },
            { x: 'Notificación dentro de la app oficial del banco sobre una compra que sí hiciste.', bad: false, why: 'Viene de la app oficial y calza con algo que hiciste.' },
          ],
        },
        {
          t: 'quiz',
          q: 'Ya le diste el código de 6 dígitos a la Tía y ahora no puedes entrar a tu WhatsApp. ¿Qué es lo PRIMERO que haces?',
          opts: [
            { text: 'Le escribo a la Tía pidiéndole que me lo devuelva por favor.', why: 'La Tía no devuelve nada, salvo emojis de corazón.' },
            { text: 'Vuelvo a registrar mi número en WhatsApp para recibir un nuevo código y recuperar la cuenta.', ok: true, why: 'Al verificar tu número de nuevo, el ladrón queda fuera. Luego activa el PIN de dos pasos.' },
            { text: 'Borro la app y me olvido del tema.', why: 'Mientras tanto la Tía le pide plata a todos tus contactos en tu nombre.' },
            { text: 'Cambio mi foto de perfil para que no me reconozcan.', why: 'El problema no es la foto: alguien más controla tu cuenta.' },
          ],
        },
        {
          t: 'order',
          q: 'Recuperaste tu WhatsApp. Ordena lo que sigue para que la Tía no vuelva nunca más.',
          steps: [
            'Volver a verificar tu número en WhatsApp',
            'Activar la verificación en dos pasos con PIN',
            'Avisar a tus contactos que no respondan pedidos de plata',
            'Revisar los dispositivos vinculados y cerrar los extraños',
            'Reportar y bloquear el número de la estafadora',
          ],
          why: 'Primero recuperas la cuenta, luego la blindas, avisas a tu gente, limpias accesos y cierras el caso.',
        },
      ],
      lesson: 'Ningún premio, familiar ni "soporte" necesita tus códigos. Si te piden uno, es estafa: no lo compartas, verifica por otro canal y activa la verificación en dos pasos.',
    },
  ],
  glossary: [
    { term: 'Smishing', def: 'Phishing por SMS: un mensaje con enlace falso que se hace pasar por tu banco, una empresa de envíos o la autoridad. Pesca, pero con chip.' },
    { term: 'Vishing', def: 'Estafa por llamada de voz. Alguien con voz muy profesional te pide claves o códigos. La voz es seria; la intención, no.' },
    { term: 'Código de verificación', def: 'Número de un solo uso que te llega por SMS o app para confirmar que eres tú. Si lo compartes, el "tú" pasa a ser otra persona.' },
    { term: 'Verificación en dos pasos', def: 'Un PIN o segunda llave extra para tu cuenta. Aunque roben el código, sin el PIN se quedan en la puerta.' },
    { term: 'Spoofing de número', def: 'Falsificar el número o nombre que aparece cuando te llaman o escriben. La pantalla dice "Banco"; la realidad dice "estafador".' },
  ],
};

export default w;

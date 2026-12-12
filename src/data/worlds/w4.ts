import { World } from '../../game/types';

const w: World = {
  id: 'w4',
  n: 4,
  name: 'Ingeniería social',
  topic: 'Pretextos, urgencia, autoridad falsa y engaños cara a cara',
  emoji: '🎭',
  color: '#8B5CF6',
  villain: {
    name: 'El Encantador',
    emoji: '🎩😁',
    taunt: '¡Hola, amigo! Qué buena energía tienes. Oye, ya que somos tan cercanos, ¿me prestas tu clave un ratito? Prometo no mirarla mucho.',
    defeat: '¿Me dijiste que no? ¿A MÍ? Pero si soy encantador... Bueno, voy a encantar a un helecho. Ese no hace preguntas.',
  },
  levels: [
    // ───────────────────────── NIVEL 1 ─────────────────────────
    {
      id: 'w4l1',
      title: 'El jefe que no era jefe',
      intro: 'La ingeniería social es hackear personas, no computadores. Por eso yo no confío ni en mi reflejo: el otro día me guiñó un ojo y yo no le había guiñado nada.',
      challenges: [
        {
          t: 'quiz',
          q: '¿Qué es la ingeniería social?',
          opts: [
            { text: 'Construir puentes con mucha buena onda.', why: 'Sería lindo, pero no. Aquí los "puentes" son hacia tus datos.' },
            { text: 'Manipular a las personas para que entreguen información o hagan algo que no deberían.', ok: true, why: 'Ataca la confianza, el miedo o la prisa de la gente, no la tecnología.' },
            { text: 'Un virus que se contagia por redes sociales.', why: 'No es un virus: es un engaño. Funciona aunque tu computador esté perfecto.' },
          ],
        },
        {
          t: 'spot',
          q: 'Un correo del "gerente" pide un favor urgente. Encuentra las 4 señales.',
          kind: 'email',
          from: 'rodrigo.gerente.mtienda@correo-rapido.net',
          fromFlag: 'rodrigo.gerente.mtienda@correo-rapido.net',
          subject: 'URGENTE - confidencial',
          parts: [
            'Hola, ',
            { f: 'estoy en una reunión y no puedo hablar', why: 'Evita que lo llames para verificar. Excusa clásica del falso jefe.' },
            '. Necesito que ',
            { f: 'compres 5 tarjetas de regalo de $50.000', why: 'Las tarjetas de regalo son el dinero favorito de los estafadores: rápido y sin rastro.' },
            ' y me mandes los códigos por aquí. ',
            { f: 'No le comentes a nadie, es una sorpresa', why: 'Pedir secreto te aísla de quien podría avisarte que es estafa.' },
            '.\nGracias, Rodrigo.',
          ],
        },
        {
          t: 'swipe',
          q: '¿Pedido normal o manipulación? Desliza.',
          labels: ['Normal', 'Manipulación'],
          items: [
            { x: '"Soy de TI. Para actualizar tu equipo necesito tu clave, es rapidito."', bad: true, why: 'Soporte técnico real no necesita tu clave: tiene sus propias herramientas.' },
            { x: 'Tu jefa te pide en la reunión semanal el informe de ventas para el viernes.', bad: false, why: 'Canal habitual, plazo razonable y nada de secretos.' },
            { x: '"Si no pagas esta factura en 30 minutos, el proveedor nos corta todo."', bad: true, why: 'Urgencia extrema para que no verifiques: señal de alerta.' },
            { x: '"Hola, soy auditor externo. Mándame la planilla de sueldos, el gerente ya autorizó."', bad: true, why: 'Autoridad prestada ("el gerente autorizó") sin prueba. Se verifica con el gerente directamente.' },
            { x: 'Recursos Humanos avisa en la intranet oficial sobre el cambio de horario de verano.', bad: false, why: 'Canal oficial, información general, no pide nada.' },
            { x: '"Te elegí porque eres el único confiable de la oficina. No le digas a nadie."', bad: true, why: 'Halago + secreto: el combo favorito del manipulador.' },
          ],
        },
        {
          t: 'match',
          q: 'Une cada truco con lo que explota.',
          pairs: [
            ['Urgencia', 'Te apura para que no alcances a pensar'],
            ['Autoridad falsa', 'Se hace pasar por jefe, policía o banco para que obedezcas'],
            ['Pretexto', 'Inventa una historia creíble para justificar el pedido'],
            ['Halago', 'Te dice lo especial que eres para bajar tus defensas'],
            ['Miedo', 'Te amenaza con multas, despidos o cuentas bloqueadas'],
          ],
        },
      ],
      lesson: 'Urgencia, autoridad y secreto juntos son la receta del engaño. Si un pedido raro viene con prisa, verifica antes de obedecer.',
    },
    // ───────────────────────── NIVEL 2 ─────────────────────────
    {
      id: 'w4l2',
      title: 'Espías de oficina',
      intro: 'No todos los ataques llegan por internet. Algunos entran caminando, sonriendo y con un café en cada mano. ¡A mí nadie me pasa por la puerta sin mostrar credencial, ni las palomas!',
      challenges: [
        {
          t: 'quiz',
          q: 'Llegas a la oficina y alguien con dos cajas te dice: "¿Me abres? Se me quedó la tarjeta". No lo conoces. ¿Qué haces?',
          opts: [
            { text: 'Le abro, pobrecito, lleva cajas.', why: 'Las cajas son el disfraz perfecto: nadie quiere parecer pesado. Así se cuela un intruso.' },
            { text: 'Le ofrezco amablemente llamar a recepción o a quien lo atenderá.', ok: true, why: 'Eres amable y seguro a la vez: si es legítimo, recepción lo deja pasar en un minuto.' },
            { text: 'Le pido que me muestre el contenido de las cajas.', why: 'No eres aduana. Lo importante es su acceso, no sus cajas.' },
            { text: 'Le cierro la puerta en la cara sin decir nada.', why: 'Funciona, pero no hace falta ser grosero. Basta con derivarlo a recepción.' },
          ],
        },
        {
          t: 'sort',
          q: 'Clasifica cada situación de la oficina.',
          bins: ['Buena práctica', 'Riesgo de seguridad'],
          items: [
            { x: 'Bloquear el computador cada vez que te paras del escritorio', b: 0, why: 'Evita que alguien use tu sesión mientras vas por café.' },
            { x: 'Tener la clave en un post-it pegado en la pantalla', b: 1, why: 'Es como dejar la llave de la casa pegada en la puerta.' },
            { x: 'Escribir tu clave en el celular en la micro con alguien mirando por encima del hombro', b: 1, why: 'Mirar por encima del hombro (shoulder surfing) es la forma más simple de robar una clave.' },
            { x: 'Usar un filtro de privacidad en la pantalla del notebook', b: 0, why: 'Solo quien está de frente ve la pantalla. Los mirones ven gris.' },
            { x: 'Dejar pasar detrás de ti a alguien sin credencial', b: 1, why: 'Se llama tailgating: el intruso entra "a la cola" de alguien amable.' },
            { x: 'Llevar a la mesa de ayuda un pendrive encontrado en el estacionamiento', b: 0, why: 'Bien: no lo conectas tú, lo entregas a quien sabe revisarlo.' },
            { x: 'Conectar al computador de la pega un pendrive "olvidado" para ver de quién es', b: 1, why: 'Puede traer software malicioso que se instala solo. La curiosidad mató al gato... y al computador.' },
          ],
        },
        {
          t: 'cipher',
          q: 'Encontraste un pendrive con una etiqueta cifrada. Descífrala (pero no lo conectes).',
          plain: 'SUELDOS 2026, NO ABRIR. CLARO QUE SI',
          shift: 7,
          why: 'Las etiquetas tentadoras ("sueldos", "fotos privadas") son el anzuelo del pendrive trampa. Entrégalo a TI, no lo conectes.',
        },
        {
          t: 'swipe',
          q: 'En el café del mall: ¿seguro o te están espiando?',
          items: [
            { x: 'Alguien se sienta justo detrás tuyo mientras entras al banco en el notebook.', bad: true, why: 'Ideal para mirar por encima del hombro. Cambia de lugar o espera.' },
            { x: 'Ingresas tu PIN en el cajero tapando el teclado con la mano.', bad: false, why: 'Tapar el teclado frena a mirones y cámaras escondidas.' },
            { x: 'Un desconocido muy simpático te pide el celular "para una llamada rapidita".', bad: true, why: 'Con tu celular desbloqueado puede leer códigos o abrir tus apps.' },
            { x: 'Hablas por teléfono en voz alta dando tu RUT y número de tarjeta.', bad: true, why: 'Todo el café ahora sabe tu RUT y tu tarjeta. Habla bajo o hazlo después.' },
            { x: 'Bloqueas el celular antes de dejarlo en la mesa para ir al baño.', bad: false, why: 'Un equipo bloqueado no le sirve de nada a un curioso.' },
          ],
        },
      ],
      lesson: 'La seguridad física también cuenta: nadie entra detrás de ti sin credencial, tapa tus claves y no conectes pendrives encontrados.',
    },
    // ───────────────────────── NIVEL 3 ─────────────────────────
    {
      id: 'w4l3',
      title: '¡Su computador tiene 4.827 virus!',
      intro: 'Una página me dijo que mi computador tiene virus. Yo no tengo computador. ¿Será el de la vecina? Igual, esa alarma tan escandalosa me da desconfianza. Y yo soy experto en escándalos.',
      challenges: [
        {
          t: 'spot',
          q: 'Apareció este pop-up mientras navegabas. Encuentra las 4 señales.',
          kind: 'web',
          from: 'http://alerta-seguridad-pc.support-fix.top',
          fromFlag: 'http://alerta-seguridad-pc.support-fix.top',
          parts: [
            '⚠️ ALERTA DEL SISTEMA ⚠️\n',
            { f: 'Su equipo está infectado con 4.827 virus', why: 'Una página web no puede escanear tu computador. Es puro teatro.' },
            '\nSus fotos, claves y cuentas bancarias están en peligro.\n',
            { f: 'Llame AHORA al soporte técnico: +56 2 2900 1234', why: 'Las empresas reales no te piden llamar a un número desde un pop-up.' },
            '\n',
            { f: 'No apague el computador o perderá todo', why: 'Amenaza para que no hagas lo más sensato: cerrar todo.' },
            '\nCódigo de error: 0x80FAKE',
          ],
        },
        {
          t: 'chat',
          q: 'Llamaste al número del pop-up (ups). Ahora sal de esta sin perder nada.',
          who: 'Soporte Técnico Certificado',
          avatar: '🧑‍💻',
          steps: [
            {
              them: 'Gracias por llamar, soy técnico certificado. Su equipo está gravemente infectado. Descargue el programa "AyudaRemota" para que yo entre y lo limpie.',
              opts: [
                { text: 'Ya, lo descargo, usted sabe más.', why: 'Con acceso remoto puede ver todo, instalar lo que quiera y entrar a tu banco.' },
                { text: 'No voy a instalar nada. Voy a cortar.', ok: true, why: 'Nunca le des control de tu equipo a alguien que te contactó por un pop-up.' },
              ],
            },
            {
              them: 'Si corta, sus cuentas bancarias quedan expuestas. Para protegerlas, entre a su banco mientras yo le guío.',
              opts: [
                { text: 'Bueno, pero solo para mirar el saldo.', why: 'Justo eso buscan: verte entrar para robar la sesión o tus claves.' },
                { text: 'Mi banco lo reviso yo, solo, y desde la app oficial. Adiós.', ok: true, why: 'Nunca entres a tu banco con un desconocido "guiándote".' },
                { text: 'Primero dígame su nombre completo y RUT.', why: 'Te puede inventar cualquier nombre. Seguir hablando solo le da más oportunidades.' },
              ],
            },
            {
              them: 'Último aviso: la limpieza cuesta solo $59.990. Páguelo con tarjeta de regalo o le cobraremos el triple mañana.',
              opts: [
                { text: 'Ningún soporte real cobra con tarjetas de regalo. Corto y bloqueo.', ok: true, why: 'Pedir pago en tarjetas de regalo es firma de estafa.' },
                { text: 'Le pago la mitad para que me deje tranquilo.', why: 'Pagarle confirma que eres buena víctima. Volverá a llamar.' },
              ],
            },
          ],
          end: 'Cortaste. Cerraste el navegador, pasaste un antivirus real y el "técnico certificado" quedó certificado como estafador.',
        },
        {
          t: 'order',
          q: 'Te salta un pop-up de "virus" con número de teléfono. Ordena lo que haces.',
          steps: [
            'No llamar al número del pop-up',
            'Cerrar la pestaña o el navegador',
            'Si no cierra, forzar el cierre del navegador',
            'Pasar el antivirus que ya tienes instalado',
            'Si diste acceso o datos, avisar al banco y cambiar claves',
          ],
          why: 'El pop-up solo es peligroso si le haces caso. Ciérralo, revisa con tus herramientas y actúa si ya entregaste algo.',
        },
        {
          t: 'quiz',
          q: 'Te llama alguien de "Telefónica Pudú" diciendo que tu router tiene virus y que necesita que instales una app de acceso remoto. ¿Qué haces?',
          opts: [
            { text: 'Le creo, tengo contrato con ellos.', why: 'Saber tu compañía es fácil. Eso no prueba que sea de ahí.' },
            { text: 'Le digo que me mande la app por WhatsApp.', why: 'El canal da lo mismo: instalar acceso remoto para un desconocido es el error.' },
            { text: 'Corto y llamo al número oficial de la compañía para preguntar.', ok: true, why: 'Verificar por otro canal oficial desarma el pretexto en segundos.' },
          ],
        },
      ],
      lesson: 'Ninguna página puede ver virus en tu equipo y ningún soporte real te pide llamar desde un pop-up ni instalar acceso remoto. Cierra, corta y verifica.',
    },
    // ───────────────────────── NIVEL 4 ─────────────────────────
    {
      id: 'w4l4',
      title: 'Verifica por otro canal',
      intro: 'Mi regla de oro: si me piden algo raro por un lado, confirmo por otro. Si me escribe mi reflejo, le pregunto a mi sombra. Ella nunca miente.',
      challenges: [
        {
          t: 'chat',
          q: 'Tu "jefa" te escribe por WhatsApp desde un número nuevo. Responde como profesional.',
          who: 'Jefa Carolina (nuevo)',
          avatar: '👩‍💼',
          steps: [
            {
              them: 'Hola, soy Carolina, cambié de número. ¿Estás en la oficina? Necesito un favor rápido y discreto.',
              opts: [
                { text: 'Hola, sí. ¿Qué necesitas?', why: 'Aceptaste un número nuevo sin verificar y con "favor discreto". Mala combinación.' },
                { text: 'Hola. Te llamo al número de siempre para confirmar que eres tú.', ok: true, why: 'Verificar por un canal que ya conoces es la defensa más efectiva.' },
              ],
            },
            {
              them: 'No me llames, estoy con el directorio. Transfiere $1.200.000 al proveedor, te paso la cuenta. Lo regularizo después.',
              opts: [
                { text: 'Las transferencias siguen el proceso de aprobación normal. Sin eso, no puedo.', ok: true, why: 'Los procesos existen justo para esto: nadie se los salta por WhatsApp.' },
                { text: 'Ya, pero mándame un audio para quedarme tranquilo.', why: 'Las voces se pueden imitar o falsificar. Un audio no reemplaza el proceso.' },
                { text: 'Transfiero la mitad ahora y la otra después.', why: 'Igual pierdes plata, solo que en cuotas.' },
              ],
            },
            {
              them: 'Me decepcionas, pensé que eras de confianza. Esto lo voy a recordar en tu evaluación.',
              opts: [
                { text: 'Perdón, ya transfiero.', why: 'La amenaza a tu evaluación es presión emocional. Una jefa real entiende el protocolo.' },
                { text: 'Entiendo. Voy a avisar a TI y a ti por el canal oficial de lo que está pasando.', ok: true, why: 'Reportar protege a la empresa y a tus compañeros de la misma estafa.' },
              ],
            },
          ],
          end: 'Llamaste a la Carolina real: estaba en su escritorio comiendo una empanada. Te felicitó por no transferir ni un peso.',
        },
        {
          t: 'spot',
          q: 'Esta "encuesta" circula en redes. Encuentra las 4 señales.',
          kind: 'post',
          from: 'MegaTienda Fans Oficial ✅',
          parts: [
            '🎉 ¡Responde y gana una gift card de $100.000! 🎉\n',
            '1. ¿Cuál es tu color favorito?\n',
            { f: '2. ¿Cómo se llamaba tu primera mascota?', why: 'Es una típica pregunta de seguridad para recuperar cuentas.' },
            '\n',
            { f: '3. ¿En qué calle creciste?', why: 'Otra pregunta de recuperación de cuenta disfrazada de juego.' },
            '\n',
            { f: '4. Escribe tu RUT y fecha de nacimiento para validar tu premio', why: 'Datos personales que sirven para suplantarte. Ningún concurso serio los pide así.' },
            '\n',
            { f: '¡Solo los primeros 50 ganan!', why: 'Urgencia para que respondas sin pensar.' },
          ],
        },
        {
          t: 'pass',
          q: 'La encuesta quería tu mascota y tu año de nacimiento. Crea una contraseña que no use ninguno de esos datos.',
          checks: ['len12', 'words3', 'noName', 'noYear', 'noCommon'],
          tip: 'Si tu clave usa el nombre de tu mascota o tu año de nacimiento, cualquier encuesta "inocente" te la puede adivinar. Usa tres palabras al azar que nadie pueda deducir.',
        },
        {
          t: 'quiz',
          q: '¿Cuál de estas formas de verificar un pedido raro es la MEJOR?',
          opts: [
            { text: 'Responder al mismo correo preguntando "¿eres tú de verdad?".', why: 'Si el correo es falso, el estafador te contestará feliz que sí.' },
            { text: 'Llamar al número que viene en la firma del mensaje sospechoso.', why: 'Ese número también lo puso el estafador. Te contesta su cómplice.' },
            { text: 'Contactar a la persona por un canal que ya conocías antes: su número de siempre o en persona.', ok: true, why: 'Un canal independiente, que el estafador no controla, es la verificación real.' },
            { text: 'Mirar si el mensaje tiene buena ortografía.', why: 'Ayuda como pista, pero hoy muchos estafadores escriben perfecto.' },
          ],
        },
      ],
      lesson: 'Verifica siempre por un canal distinto e independiente. Y desconfía de encuestas y juegos que piden datos que sirven para recuperar tus cuentas.',
    },
    // ───────────────────────── NIVEL 5 (JEFE) ─────────────────────────
    {
      id: 'w4l5',
      title: 'Jefe final: El Encantador',
      boss: true,
      intro: 'Ahí está El Encantador: sonrisa perfecta, voz de locutor y un talento increíble para que le digas que sí a todo. Hoy aprenderá la palabra "no". Yo se la deletreo.',
      challenges: [
        {
          t: 'chat',
          q: 'El Encantador te habla en la recepción de tu oficina. No caigas en su encanto.',
          who: 'El Encantador',
          avatar: '🎩',
          steps: [
            {
              them: '¡Hola! Qué buena vibra tienes, se nota que eres la persona más capaz de este piso. Vengo de la empresa de mantención, ¿me haces pasar al cuarto de servidores?',
              opts: [
                { text: 'Gracias por el piropo. Claro, pasa.', why: 'El halago funcionó y un desconocido llegó al corazón de la empresa.' },
                { text: 'Gracias. Las visitas se registran en recepción y alguien de TI te acompaña.', ok: true, why: 'Simpático y firme: el protocolo protege a todos, incluso a ti.' },
              ],
            },
            {
              them: 'Uf, es que tu gerente, don Patricio, me dijo que tú me ibas a ayudar. Está apuradísimo, si me demoro se cae el sistema de toda la empresa.',
              opts: [
                { text: 'Bueno, si don Patricio dijo... pasa rápido.', why: 'Autoridad prestada + urgencia. Nadie verificó nada con don Patricio.' },
                { text: 'Perfecto, llamo a don Patricio ahora para confirmarlo.', ok: true, why: 'Verificar con la persona que supuestamente autorizó desarma el pretexto.' },
                { text: 'Muéstrame una foto de tu credencial en el celular.', why: 'Una foto de credencial se falsifica en cinco minutos.' },
              ],
            },
            {
              them: 'Ay, no lo molestes, está en reunión. Mira, para no hacerte perder tiempo, préstame tu tarjeta de acceso y tu clave y yo me arreglo solo. ¡Te traigo un café!',
              opts: [
                { text: 'Mi tarjeta y mi clave son personales. No se prestan, ni por café.', ok: true, why: 'Lo que hagan con tu tarjeta y tu clave queda a tu nombre. Jamás se prestan.' },
                { text: 'Solo la tarjeta, la clave no.', why: 'Con tu tarjeta entra a todas partes como si fueras tú.' },
              ],
            },
            {
              them: 'Pucha, pensé que éramos amigos... Bueno, al menos contesta esta encuesta de satisfacción: nombre completo, RUT, cargo y correo. ¡Es para un sorteo!',
              opts: [
                { text: 'Ya, por el sorteo.', why: 'Con esos datos puede preparar un correo falso perfecto dirigido a ti.' },
                { text: 'No, gracias. Y voy a reportar esta visita a seguridad.', ok: true, why: 'Reportar intentos de ingeniería social ayuda a detectar al intruso antes de que lo intente con otro.' },
              ],
            },
          ],
          end: 'Seguridad acompañó al Encantador a la salida. Iba diciendo "¡qué lindo edificio!" mientras lo escoltaban. Encantador hasta el final.',
        },
        {
          t: 'spot',
          q: 'El Encantador mandó un correo a toda la oficina. Encuentra las 5 señales.',
          kind: 'email',
          from: 'soporte-ti@megatienda-cl.help',
          fromFlag: 'soporte-ti@megatienda-cl.help',
          subject: 'Actualización obligatoria de credenciales',
          parts: [
            'Hola, ',
            { f: 'estimado usuario', why: 'Saludo genérico: el TI de tu empresa sabe cómo te llamas.' },
            ', por una actualización del sistema ',
            { f: 'debe confirmar su usuario y contraseña', why: 'TI nunca te pide tu contraseña. Tiene sus propias formas de administrar cuentas.' },
            ' respondiendo este correo. ',
            { f: 'Quienes no lo hagan antes de las 17:00 perderán el acceso', why: 'Plazo corto con amenaza: pura presión.' },
            '.\nTambién adjuntamos la nueva herramienta de seguridad: ',
            { f: 'ActualizadorSeguro.exe', why: 'Un .exe adjunto que no pediste puede instalar programas maliciosos.' },
            '\nAtentamente, Soporte TI.',
          ],
        },
        {
          t: 'swipe',
          q: 'Ronda relámpago del Encantador. ¿Seguro o manipulación?',
          labels: ['Seguro', 'Manipulación'],
          items: [
            { x: 'Un "técnico" con chaleco reflectante pide pasar a revisar el Wi-Fi sin aviso previo.', bad: true, why: 'Un chaleco no es una credencial. Las visitas técnicas se agendan y se confirman.' },
            { x: 'Mesa de ayuda te pide reiniciar el computador después de que tú abriste un ticket.', bad: false, why: 'Tú iniciaste el contacto por el canal oficial y no te piden claves.' },
            { x: 'Te llega un pendrive por correo postal con una carta de "regalo de fidelización".', bad: true, why: 'Un pendrive gratis que no pediste es el anzuelo físico más viejo del libro.' },
            { x: 'Llamada: "Soy de la policía, su hijo está detenido, deposite la fianza ya y no cuelgue".', bad: true, why: 'Autoridad + miedo + no cortar. Corta y llama a tu familiar directamente.' },
            { x: 'Un compañero que conoces te pide en persona que le prestes un lápiz.', bad: false, why: 'Lo peor que puede pasar es que no te lo devuelva. Riesgo aceptable.' },
            { x: 'Un desconocido muy amable te ayuda en el cajero y te pide tu tarjeta "para mostrarte cómo se hace".', bad: true, why: 'Puede cambiar tu tarjeta por otra o ver tu PIN. Nunca entregues la tarjeta.' },
            { x: 'Verificas un cambio de cuenta bancaria de un proveedor llamándolo al número que ya tenías registrado.', bad: false, why: 'Exacto: verificas por un canal que el estafador no controla.' },
          ],
        },
        {
          t: 'sort',
          q: 'Clasifica cada táctica del Encantador según la palanca que usa.',
          bins: ['Autoridad', 'Urgencia', 'Simpatía'],
          items: [
            { x: '"El gerente general me pidió esto personalmente."', b: 0, why: 'Usa el nombre de un jefe para que obedezcas sin preguntar.' },
            { x: '"Tienes 10 minutos o se cae todo el sistema."', b: 1, why: 'Te quita tiempo para pensar y verificar.' },
            { x: '"Qué buena onda eres, se nota que sabes ayudar."', b: 2, why: 'El halago baja tus defensas para que digas que sí.' },
            { x: '"Soy inspector de la municipalidad, abra la bodega."', b: 0, why: 'Un cargo oficial inventado para imponer obediencia.' },
            { x: '"Si no pagas hoy, mañana cuesta el triple."', b: 1, why: 'Presión de tiempo con amenaza económica.' },
            { x: '"Te traje un café, ¿me haces un favorcito?"', b: 2, why: 'Un regalo crea sensación de deuda: después cuesta decir que no.' },
          ],
        },
        {
          t: 'quiz',
          q: 'El Encantador llama: "Soy el nuevo proveedor de Banco Cóndor, ustedes me deben una factura. Les mandé por correo la nueva cuenta bancaria para pagar". ¿Qué es lo correcto?',
          opts: [
            { text: 'Pagar a la nueva cuenta, total mandó la factura con logo.', why: 'Un logo se copia en segundos. Los cambios de cuenta son la estafa favorita contra empresas.' },
            { text: 'Responder su correo pidiendo que confirme la cuenta.', why: 'Confirmará encantado la cuenta falsa. Es su correo.' },
            { text: 'Confirmar el cambio llamando al proveedor al número que ya estaba registrado, no al del correo.', ok: true, why: 'Un cambio de cuenta bancaria siempre se verifica por un canal conocido e independiente.' },
            { text: 'Pagar la mitad a cada cuenta para ir a la segura.', why: 'Es ir a la segura... de perder la mitad.' },
          ],
        },
      ],
      lesson: 'El Encantador usa simpatía, autoridad y urgencia. Tu defensa: seguir los procesos, nunca prestar credenciales y verificar todo por un canal que tú conoces.',
    },
  ],
  glossary: [
    { term: 'Ingeniería social', def: 'Arte de manipular personas para que entreguen datos o hagan cosas que no deberían. Hackea la confianza, no el computador.' },
    { term: 'Pretexto', def: 'La historia inventada que justifica el pedido: "soy de TI", "soy el nuevo proveedor". Cuento bien contado, pero cuento al fin.' },
    { term: 'Tailgating', def: 'Entrar a un lugar protegido pegado detrás de alguien que sí tiene acceso. El intruso hace fila... en tu amabilidad.' },
    { term: 'Shoulder surfing', def: 'Mirar por encima del hombro para robar claves o PIN. Surf sin olas, pero con mucho descaro.' },
    { term: 'Verificación por otro canal', def: 'Confirmar un pedido raro contactando a la persona por un medio que ya conocías. El antídoto contra casi todo este mundo.' },
  ],
};

export default w;

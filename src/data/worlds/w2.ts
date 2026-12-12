import { World } from '../../game/types';

const w: World = {
  id: 'w2',
  n: 2,
  name: 'Phishing por correo',
  topic: 'Correos falsos, enlaces y adjuntos trampa',
  emoji: '📧',
  color: '#3B82F6',
  villain: {
    name: 'Don Clic',
    emoji: '🎩',
    taunt: 'Buenas tardes, estimado. Permítame presentarme: Don Clic, caballero del correo electrónico. Solo le pido un pequeño favor... haga clic aquí. Y aquí. Y aquí también.',
    defeat: '¿Cómo? ¿Pasó el mouse por encima antes de hacer clic? ¡Qué falta de modales! Me retiro a mi bandeja de spam, donde me valoran.',
  },
  levels: [
    // ───────────────────────── Nivel 1 ─────────────────────────
    {
      id: 'w2l1',
      title: 'El remitente disfrazado',
      intro: 'Me llegó un correo de "mi banco". Sospechoso. También me llegó uno de mi mamá. Más sospechoso aún: ella no sabe usar el correo.',
      challenges: [
        {
          t: 'spot',
          q: 'Este correo dice ser de Banco Cóndor. Toca las 3 señales de que es falso.',
          kind: 'email',
          from: 'Banco Cóndor <soporte@banco-condor-clientes.net>',
          fromFlag: 'banco-condor-clientes.net',
          subject: 'Actualice sus datos',
          parts: [
            { f: 'Estimado usuario:', why: 'Tu banco sabe tu nombre. Un saludo genérico indica un envío masivo.' },
            '\n\nEstamos actualizando nuestros sistemas de seguridad para brindarle un mejor servicio.\n\n',
            { f: 'Por favor actualise sus datos personales a la brevedad.', why: 'Las faltas de ortografía ("actualise") son comunes en correos falsos hechos a la rápida.' },
            '\n\nGracias por preferir Banco Cóndor.\nServicio al Cliente',
          ],
        },
        {
          t: 'quiz',
          q: 'El correo dice "De: Banco Cóndor". ¿Basta con ese nombre para confiar?',
          opts: [
            { text: 'Sí, si dice Banco Cóndor es Banco Cóndor.', why: 'El nombre visible se puede escribir como uno quiera. Hasta Byte podría llamarse "Banco Cóndor".' },
            { text: 'No, hay que mirar la dirección real después del @.', ok: true, why: 'El dominio (lo que va después del @) es lo que cuenta. El nombre que se muestra es solo un disfraz.' },
            { text: 'Sí, si además trae el logo del banco.', why: 'Copiar un logo toma dos segundos. Cualquier estafador lo pega en su correo.' },
          ],
        },
        {
          t: 'swipe',
          q: 'Banco Cóndor usa el dominio bancocondor.cl. ¿Remitente real o disfrazado?',
          labels: ['Real', 'Disfrazado'],
          items: [
            { x: 'avisos@bancocondor.cl', bad: false, why: 'Es exactamente el dominio oficial del banco.' },
            { x: 'avisos@bancocondor.cl.verificar-cuenta.com', bad: true, why: 'El dominio real es el final: verificar-cuenta.com. Lo de antes es relleno para engañar.' },
            { x: 'avisos@bancoc0ndor.cl', bad: true, why: 'Cambiaron la "o" por un cero. Un clásico de los dominios parecidos.' },
            { x: 'bancocondor.soporte@correoexpress.com', bad: true, why: 'Es una cuenta de correo gratis con el nombre del banco al principio. Cualquiera puede crearla.' },
            { x: 'notificaciones@mail.bancocondor.cl', bad: false, why: 'Termina en bancocondor.cl: es un subdominio del banco real.' },
            { x: 'avisos@bancocondorr.cl', bad: true, why: 'Tiene una "r" de más. Fácil de no ver si lees rápido.' },
          ],
        },
        {
          t: 'quiz',
          q: 'Te llega un correo de "tu jefa" desde la dirección jefa.marisol.urgente@correoexpress.com. ¿Qué es lo más sensato?',
          opts: [
            { text: 'Responder de inmediato, que con la jefa no se juega.', why: 'Justo con eso cuentan: que el respeto o el miedo te hagan actuar sin revisar.' },
            { text: 'Confirmar con ella por otro canal, como su correo de la empresa o una llamada.', ok: true, why: 'Una cuenta gratuita con "urgente" en el nombre es muy sospechosa. Verifica por un canal que ya conoces.' },
            { text: 'Reenviarlo a todo el equipo para preguntar si es real.', why: 'Así lo esparces. Mejor pregúntale a ella directamente o reporta al área de TI.' },
            { text: 'Ignorar todos los correos de la jefa desde hoy.', why: 'Exagerado. El problema no es tu jefa, es esa dirección rara.' },
          ],
        },
      ],
      lesson: 'El nombre del remitente es un disfraz; lo que manda es el dominio después del @. Desconfía de dominios parecidos, cuentas gratis y saludos genéricos.',
    },
    // ───────────────────────── Nivel 2 ─────────────────────────
    {
      id: 'w2l2',
      title: 'Enlaces con bigote falso',
      intro: 'Un enlace dice "bancocondor.cl" pero me lleva a otro lado. Es como un loro que dice "soy un gato". ¡Inaceptable!',
      challenges: [
        {
          t: 'quiz',
          q: 'Un correo tiene un botón azul que dice "Ver mi pedido". ¿Cómo sabes a dónde lleva de verdad?',
          opts: [
            { text: 'Le hago clic y veo qué pasa.', why: 'Si es una trampa, el daño puede empezar apenas abres la página. Primero se mira, después se toca.' },
            { text: 'Confío en el texto del botón.', why: 'El texto del botón puede decir cualquier cosa. Lo importante es la dirección escondida detrás.' },
            { text: 'Paso el mouse por encima (o mantengo el dedo presionado) para ver la URL real.', ok: true, why: 'Así ves la dirección verdadera sin abrirla. Si no coincide con el sitio oficial, es trampa.' },
          ],
        },
        {
          t: 'spot',
          q: 'Pasaste el mouse por los enlaces de este correo de Envíos Rayo. Toca las 3 señales.',
          kind: 'email',
          from: 'Envíos Rayo <seguimiento@enviosrayo.cl>',
          subject: 'Su paquete no pudo ser entregado',
          parts: [
            'Hola,\n\nIntentamos entregar su paquete N° 88213-CL, pero no había nadie en el domicilio.\n\n',
            { f: 'Para reprogramar, pague $1.990 CLP de reenvío aquí:', why: 'Pedir un pago pequeño para "liberar" un paquete es un engaño muy común. Es para robar los datos de tu tarjeta.' },
            ' [Reprogramar entrega]\n',
            { f: '(Al pasar el mouse: http://enviosrayo-pagos.top/tarjeta)', why: 'La URL real no es enviosrayo.cl. Es un dominio raro terminado en .top.' },
            '\n\nSi tiene dudas, visite nuestro sitio.\n',
            { f: 'Si no paga en 24 horas, el paquete será devuelto al remitente.', why: 'Un plazo corto para presionarte. Si dudas, entra tú mismo al sitio oficial y revisa el seguimiento.' },
          ],
        },
        {
          t: 'sort',
          q: 'El sitio oficial de MegaTienda es megatienda.cl. Clasifica cada enlace.',
          bins: ['Sitio oficial', 'Trampa'],
          items: [
            { x: 'https://www.megatienda.cl/ofertas', b: 0, why: 'El dominio es exactamente megatienda.cl.' },
            { x: 'https://megatienda.cl.ofertas-flash.shop', b: 1, why: 'El dominio real es ofertas-flash.shop. Lo que va antes es puro maquillaje.' },
            { x: 'https://ayuda.megatienda.cl/devoluciones', b: 0, why: 'Es un subdominio: termina en megatienda.cl, así que es del sitio real.' },
            { x: 'https://megatlenda.cl/login', b: 1, why: 'Cambiaron la "i" por una "l". Megatlenda no es MegaTienda.' },
            { x: 'https://premios-megatienda.co/ganaste', b: 1, why: 'Usa el nombre de la tienda, pero el dominio es premios-megatienda.co. Otro dueño, otro sitio.' },
            { x: 'http://megatienda-cl.com/pago', b: 1, why: 'Un guion y un .com no son el sitio oficial, aunque se parezcan.' },
          ],
        },
        {
          t: 'quiz',
          q: '¿Qué parte de esta dirección te dice quién es el dueño del sitio? https://login.bancocondor.cl.seguro-web.net/cuenta',
          opts: [
            { text: 'login', why: 'Eso es solo un subdominio. Cualquiera puede ponerle "login" a su sitio.' },
            { text: 'bancocondor.cl', why: 'Está en medio para engañarte, pero no es el final del dominio.' },
            { text: 'seguro-web.net', ok: true, why: 'El dueño se lee justo antes de la primera barra "/": aquí es seguro-web.net. No es el banco.' },
            { text: 'cuenta', why: 'Eso va después de la barra: es solo una página dentro del sitio.' },
          ],
        },
      ],
      lesson: 'Antes de hacer clic, pasa el mouse o mantén el dedo sobre el enlace para ver la URL real. El dueño del sitio es lo que está justo antes de la primera barra.',
    },
    // ───────────────────────── Nivel 3 ─────────────────────────
    {
      id: 'w2l3',
      title: 'Adjuntos y apuros',
      intro: 'Me llegó un adjunto llamado "fotos_de_ti.exe". Yo no me saco fotos. Desconfío hasta del espejo, ¿recuerdas?',
      challenges: [
        {
          t: 'swipe',
          q: 'Llegaron estos adjuntos de remitentes que no conoces. ¿Abrir con cuidado o peligro?',
          labels: ['Menos riesgoso', 'Peligro'],
          items: [
            { x: 'factura_pendiente.exe', bad: true, why: 'Un .exe es un programa. Una factura nunca necesita ejecutarse.' },
            { x: 'comprobante.pdf.exe', bad: true, why: 'Doble extensión: parece PDF, pero lo que manda es el final, .exe.' },
            { x: 'documentos_urgentes.zip', bad: true, why: 'Los .zip de desconocidos suelen esconder programas maliciosos adentro.' },
            { x: 'planilla_sueldos.xlsm', bad: true, why: 'La "m" significa macros: pequeños programas que pueden instalar cosas si los activas.' },
            { x: 'foto_cumpleaños.jpg (de tu prima, que te avisó que la mandaba)', bad: false, why: 'Remitente conocido, aviso previo y una imagen común. Riesgo bajo.' },
            { x: 'aviso_corte.scr', bad: true, why: 'Un .scr es un protector de pantalla, o sea, un programa. Nadie manda avisos así.' },
          ],
        },
        {
          t: 'spot',
          q: 'Este correo quiere asustarte para que abras el adjunto. Toca las 3 señales.',
          kind: 'email',
          from: 'Cobranzas Judiciales <cobranzas@tribunal-cobros.info>',
          fromFlag: 'tribunal-cobros.info',
          subject: 'ÚLTIMO AVISO: Demanda en su contra',
          parts: [
            'Sr(a). cliente:\n\nUsted mantiene una deuda impaga con una de nuestras empresas asociadas.\n\n',
            { f: 'Si no regulariza HOY, se emitirá una orden de detención en su contra.', why: 'Las amenazas de cárcel por correo son un truco para que entres en pánico. Así no funcionan los tribunales.' },
            '\n\nEl detalle de la deuda está en el archivo adjunto.\n\n',
            { f: 'Adjunto: Detalle_Demanda.zip', why: 'Un .zip de un remitente desconocido que te amenaza: combinación perfecta para un programa malicioso.' },
            '\n\nAtentamente,\nDepartamento Legal',
          ],
        },
        {
          t: 'chat',
          q: 'Te responde "Soporte TI" por correo después de que no abriste un adjunto. ¿Qué contestas?',
          who: 'Soporte TI Empresa',
          avatar: '💻',
          steps: [
            {
              them: 'Hola, vemos que no abrió el archivo "actualizacion_seguridad.exe". Es obligatorio para todos los equipos. Ábralo ahora, por favor.',
              opts: [
                { text: 'Lo abro, si lo pide TI debe ser seguro.', why: 'Cualquiera puede firmar como "Soporte TI". Un .exe por correo es una gran señal de alerta.' },
                { text: 'Voy a confirmarlo con TI por el canal interno antes de abrir nada.', ok: true, why: 'Verificar por otro canal destruye el engaño. El TI real no se molesta porque confirmes.' },
              ],
            },
            {
              them: 'No hay tiempo para eso. Si no lo abre en 5 minutos, su computador quedará infectado y será su responsabilidad.',
              opts: [
                { text: 'Las urgencias inventadas son una señal de alerta. Igual lo voy a confirmar.', ok: true, why: 'Te presionan con miedo y culpa para que no pienses. Respira y verifica.' },
                { text: '¡Uy! Ok, lo abro rápido para no meterme en problemas.', why: 'Justo así funciona el engaño: miedo, apuro y clic.' },
              ],
            },
            {
              them: 'Bueno, entonces si no quiere abrirlo, actívele las macros a esta planilla que le mando. Es más fácil.',
              opts: [
                { text: 'Bueno, las macros suenan menos peligrosas.', why: 'Las macros pueden instalar programas maliciosos igual que un .exe. Mismo lobo, otra piel.' },
                { text: 'Tampoco. No activo macros de correos dudosos y voy a reportar este correo.', ok: true, why: 'Cambió de truco porque el primero no funcionó. Eso confirma que es una estafa.' },
                { text: 'Le reenvío la planilla a un compañero para que la abra él.', why: 'Pasarle el problema a otra persona no lo resuelve. Hay que reportarlo.' },
              ],
            },
          ],
          end: '¡Bien! El falso TI se quedó sin trucos. El TI de verdad te agradece el reporte.',
        },
        {
          t: 'quiz',
          q: 'Abres una planilla y aparece: "Habilitar contenido para ver el documento". Viene de un correo que no esperabas. ¿Qué haces?',
          opts: [
            { text: 'Habilito el contenido, si no, no puedo leerla.', why: 'Ese botón activa las macros. Es exactamente lo que el atacante necesita que hagas.' },
            { text: 'Cierro el archivo sin habilitar nada y lo reporto.', ok: true, why: 'Un documento legítimo casi nunca necesita macros para leerse. Si dudas, no lo actives.' },
            { text: 'Lo habilito solo un ratito y lo cierro rápido.', why: 'Un segundo basta para que una macro se ejecute. No hay "ratito seguro".' },
          ],
        },
      ],
      lesson: 'No abras .exe, .zip, .scr ni actives macros de correos inesperados. La urgencia y las amenazas son trucos para que actúes sin pensar.',
    },
    // ───────────────────────── Nivel 4 ─────────────────────────
    {
      id: 'w2l4',
      title: 'Premios, facturas y el falso jefe',
      intro: '¡Gané un auto! En un concurso al que nunca entré. Mi instinto de loro dice: algo huele a alpiste podrido.',
      challenges: [
        {
          t: 'spot',
          q: 'El "gerente general" te escribe un correo. Toca las 3 señales de que es un fraude.',
          kind: 'email',
          from: 'Rodrigo Valdés - Gerente <r.valdes.gerencia@correoexpress.com>',
          fromFlag: 'correoexpress.com',
          subject: 'Tarea confidencial',
          parts: [
            'Hola, ¿estás en la oficina?\n\nNecesito que me ayudes con algo importante. ',
            { f: 'Haz una transferencia de $4.800.000 CLP a un proveedor nuevo', why: 'Un pedido de transferencia por correo, a una cuenta nueva, es la base del fraude del falso jefe.' },
            ' antes de las 13:00.\n\n',
            { f: 'No se lo comentes a nadie, es confidencial.', why: 'Pedirte secreto busca que no lo verifiques con nadie. Un jefe real acepta que confirmes.' },
            '\n\nEstoy en una reunión y no puedo hablar por teléfono. ',
            { f: 'Envíame el comprobante apenas lo hagas.', why: 'Te apura y evita las llamadas: así no puedes confirmar su voz ni su identidad.' },
            '\n\nGracias,\nRodrigo',
          ],
        },
        {
          t: 'chat',
          q: 'Te escriben por correo diciendo que ganaste un premio. ¿Cómo sigues?',
          who: 'Premios MegaTienda',
          avatar: '🎁',
          steps: [
            {
              them: '¡Felicidades! Usted ganó un televisor de 65 pulgadas en el sorteo aniversario de MegaTienda. Solo responda con su nombre, RUT y dirección.',
              opts: [
                { text: 'No participé en ningún sorteo. No voy a mandar mis datos.', ok: true, why: 'Si no participaste, no ganaste. Tus datos personales valen más que un televisor imaginario.' },
                { text: '¡Qué suerte! Aquí van mi RUT y mi dirección.', why: 'Con tus datos pueden suplantarte o hacer más estafas a tu nombre.' },
              ],
            },
            {
              them: 'Comprendo. Pero es real, mire, hasta tiene el logo. Solo debe pagar $29.990 CLP de envío y el televisor es suyo.',
              opts: [
                { text: 'Bueno, por 30 lucas un tele de 65 es un regalo.', why: 'Si un premio te cobra para recibirlo, no es un premio: es una venta de humo.' },
                { text: 'Pago, pero con la tarjeta de mi mamá por si acaso.', why: 'Que sea otra tarjeta no lo hace seguro. Igual le roban el dinero y los datos.' },
                { text: 'Un premio real no cobra por entregarse. Esto es una estafa.', ok: true, why: 'Exacto: pagar para recibir un premio es la señal más clara de un fraude.' },
              ],
            },
            {
              them: 'Última oportunidad: el premio expira en 30 minutos y pasará al siguiente ganador.',
              opts: [
                { text: 'Que pase al siguiente. Reporto el correo como phishing.', ok: true, why: 'La prisa es el último recurso del estafador. Reportar ayuda a proteger a otros.' },
                { text: '¡No! Ya, ya, pago al tiro.', why: 'La cuenta regresiva es falsa. Ese premio nunca existió.' },
              ],
            },
          ],
          end: 'El "premio" se esfumó como por arte de magia. Tus datos y tus lucas siguen en su lugar.',
        },
        {
          t: 'order',
          q: 'Recibiste un correo de phishing en el trabajo. Ordena los pasos para manejarlo bien.',
          steps: [
            'No hacer clic en enlaces ni abrir adjuntos',
            'Revisar el remitente y la URL real sin abrirla',
            'Usar el botón "Reportar phishing" o avisar a TI',
            'Borrar el correo de la bandeja',
            'Si hiciste clic, cambiar tu clave y avisar a TI de inmediato',
          ],
          why: 'Primero no tocar, luego revisar, reportar para proteger a otros y limpiar. Y si ya caíste, actuar rápido es lo que más reduce el daño.',
        },
        {
          t: 'match',
          q: 'Une cada tipo de engaño por correo con su señal típica.',
          pairs: [
            ['Premio falso', 'Ganaste un sorteo en el que nunca participaste'],
            ['Factura falsa', 'Te cobran por algo que nunca compraste, con un adjunto para "ver el detalle"'],
            ['Falso jefe', 'Pide una transferencia urgente y secreta a una cuenta nueva'],
            ['Dominio parecido', 'Una dirección que cambia una letra, como bancoc0ndor.cl'],
            ['Amenaza falsa', 'Te dicen que te demandarán o detendrán si no pagas hoy'],
          ],
        },
      ],
      lesson: 'Si no participaste, no ganaste; si no compraste, no debes. Los pedidos de transferencia urgentes y secretos se confirman siempre por otro canal, aunque vengan del "jefe".',
    },
    // ───────────────────────── Nivel 5 (Jefe) ─────────────────────────
    {
      id: 'w2l5',
      title: 'Jefe: Don Clic',
      intro: 'Ahí está Don Clic, con su sombrero de copa y su bandeja llena de trampas. Tiene buenos modales... y pésimas intenciones.',
      boss: true,
      challenges: [
        {
          t: 'spot',
          q: 'Don Clic te manda su obra maestra: una factura de PeliMax. Toca las 4 señales.',
          kind: 'email',
          from: 'PeliMax Facturación <facturacion@pelimax.cl>',
          subject: 'Problema con su pago - Factura #PX-20931',
          parts: [
            'Hola, cliente PeliMax:\n\nNo pudimos procesar el cobro de su suscripción mensual de $7.990 CLP.\n\n',
            { f: 'Su cuenta se suspenderá en 2 horas', why: 'Plazo cortísimo para que no te detengas a pensar.' },
            ' si no actualiza su método de pago.\n\nPara revisar el detalle, abra la factura adjunta: ',
            { f: 'Factura_PX20931.pdf.exe', why: 'Doble extensión: se disfraza de PDF, pero es un programa.' },
            '\n\nO actualice su tarjeta en el botón [Actualizar pago]\n',
            { f: '(Al pasar el mouse: https://pelimax.cl-facturas.co/pago)', why: 'El dominio real es cl-facturas.co, no pelimax.cl.' },
            '\n\n',
            { f: 'Nota: responder a este correo con los 16 dígitos de su tarjeta y el código de seguridad también es válido.', why: 'Ninguna empresa te pide el número de la tarjeta ni el código por correo.' },
            '\n\nEquipo PeliMax',
          ],
        },
        {
          t: 'quiz',
          q: 'Ese último correo venía "de" facturacion@pelimax.cl, el dominio real. ¿Cómo es posible si era falso?',
          opts: [
            { text: 'Imposible: si el remitente es real, el correo es real.', why: 'El remitente visible se puede falsificar. Por eso se revisan también los enlaces, adjuntos y pedidos raros.' },
            { text: 'Seguro que hackearon a PeliMax entero.', why: 'Puede pasar, pero no es necesario: falsificar el remitente es mucho más fácil.' },
            { text: 'El remitente se puede falsificar; por eso las demás señales importan tanto.', ok: true, why: 'Un remitente correcto no garantiza nada. Lo que delata la trampa son el enlace, el adjunto y el pedido de datos.' },
          ],
        },
        {
          t: 'chat',
          q: 'Don Clic en persona te responde por correo. Tiene tres trucos más bajo el sombrero.',
          who: 'Don Clic',
          avatar: '🎩',
          steps: [
            {
              them: 'Estimado, le escribo desde Banco Cóndor. Haga clic en este enlace para evitar el cierre de su cuenta: bancocondor.cl.verificacion-urgente.com',
              opts: [
                { text: 'El dominio real es verificacion-urgente.com. No hago clic.', ok: true, why: 'Leíste hasta el final del dominio. Eso es lo que Don Clic más odia.' },
                { text: 'Dice bancocondor.cl al principio, así que lo abro.', why: 'Lo importante es el final del dominio, no el principio. Ese es el truco.' },
              ],
            },
            {
              them: 'Muy perspicaz. Entonces le adjunto un comprobante de su "pago pendiente". Solo ábralo: comprobante_pago.zip',
              opts: [
                { text: 'Lo abro, pero solo para ver cuánto debo.', why: 'Abrir el .zip es justo lo que él quiere. No hay forma "segura" de curiosear.' },
                { text: 'Lo descomprimo en el computador del trabajo, que tiene antivirus.', why: 'El antivirus no detecta todo, y además pondrías en riesgo a toda la empresa.' },
                { text: 'No abro .zip de correos inesperados. Lo reviso entrando yo a mi banco.', ok: true, why: 'Verificar desde la app o el sitio oficial, escribiendo tú la dirección, deja a Don Clic sin trucos.' },
              ],
            },
            {
              them: '¡Hmpf! Última oferta: le doy $500.000 CLP si me confirma su clave para "depositárselos". Un caballero siempre cumple.',
              opts: [
                { text: 'Nadie regala dinero a cambio de una clave. Reporto el correo y lo borro.', ok: true, why: 'Pedir la clave a cambio de dinero es estafa pura. Reportar protege a los demás.' },
                { text: 'Medio millón es medio millón... ok, le doy la clave.', why: 'Con tu clave, el que deposita eres tú: todo tu dinero hacia él.' },
              ],
            },
          ],
          end: 'Don Clic se quitó el sombrero, derrotado: "Usted no hace clic... usted PIENSA. Qué horror."',
        },
        {
          t: 'swipe',
          q: 'Ronda relámpago en la bandeja de Don Clic: ¿correo normal o phishing?',
          labels: ['Normal', 'Phishing'],
          items: [
            { x: '"Su clave expira hoy. Ingrese aquí para mantenerla" (enlace a bancocondor-claves.xyz)', bad: true, why: 'Dominio falso y urgencia. Las claves se cambian entrando tú al sitio oficial.' },
            { x: 'Boleta de una compra que sí hiciste, desde megatienda.cl, sin pedirte nada', bad: false, why: 'Esperabas el correo, el dominio es correcto y no te pide datos ni clics urgentes.' },
            { x: '"Hola, soy el gerente. Compra 10 tarjetas de regalo y mándame los códigos"', bad: true, why: 'Pedir tarjetas de regalo es una señal clásica del fraude del falso jefe.' },
            { x: 'Recordatorio de reunión de tu compañero desde el correo de la empresa, con el link del calendario interno', bad: false, why: 'Remitente conocido, dominio de tu empresa y algo que esperabas.' },
            { x: '"Su paquete de Envíos Rayo está retenido. Pague $990 de aduana" (sin número de seguimiento)', bad: true, why: 'Cobro pequeño e inesperado, sin datos reales del envío: busca tu tarjeta.' },
            { x: '"Hemos detectado un virus. Descargue el limpiador adjunto: limpiador.exe"', bad: true, why: 'Nadie te avisa de un virus por correo con un .exe adjunto. Eso ES el virus.' },
          ],
        },
        {
          t: 'sort',
          q: 'Don Clic dejó un desorden. Clasifica cada acción según qué tan buena es frente a un correo dudoso.',
          bins: ['Hazlo', 'Ni se te ocurra'],
          items: [
            { x: 'Pasar el mouse por el enlace para ver la URL real', b: 0, why: 'Ves a dónde lleva sin abrirlo.' },
            { x: 'Responder al correo preguntando "¿esto es real?"', b: 1, why: 'Le respondes al mismo estafador. Obvio que te dirá que sí.' },
            { x: 'Llamar a la empresa al número de su sitio oficial', b: 0, why: 'Verificas por un canal que tú elegiste, no el que te dio el correo.' },
            { x: 'Activar macros "solo para ver"', b: 1, why: 'Activar macros puede instalar malware al instante.' },
            { x: 'Usar el botón "Reportar phishing" de tu correo', b: 0, why: 'Ayuda a bloquear el correo para ti y para otros.' },
            { x: 'Llamar al número de teléfono que viene en el mismo correo', b: 1, why: 'Ese número también es del estafador. Busca el oficial por tu cuenta.' },
            { x: 'Escribir tú mismo la dirección del sitio oficial en el navegador', b: 0, why: 'Así llegas al sitio real, sin depender del enlace del correo.' },
          ],
        },
      ],
      lesson: 'Ante cualquier correo dudoso: revisa el dominio, pasa el mouse por los enlaces, no abras adjuntos raros y verifica por un canal que tú elijas. Y reporta: cada reporte le quita un sombrero a Don Clic.',
    },
  ],
  glossary: [
    { term: 'Phishing', def: 'Un engaño por correo (o mensaje) que se hace pasar por alguien confiable para robar tus datos o tu dinero. Como pescar, pero tú eres el pez.' },
    { term: 'Dominio', def: 'La parte de una dirección que dice quién es el dueño, como bancocondor.cl. Se lee justo antes de la primera barra, o después del @ en un correo.' },
    { term: 'Dominio parecido', def: 'Una dirección que imita a otra cambiando una letra o agregando palabras, como bancoc0ndor.cl. Un disfraz de bigote falso.' },
    { term: 'Macro', def: 'Un pequeño programa dentro de una planilla o documento. Útil en manos buenas, peligrosa si viene de un correo desconocido.' },
    { term: 'Fraude del falso jefe', def: 'Un estafador se hace pasar por un gerente para pedirte una transferencia urgente y secreta. El jefe real nunca se enoja porque confirmes.' },
  ],
};

export default w;

import { WorldLessons } from '../../game/types';

const lessons: WorldLessons = {
  // ───────────────────────── Nivel 1 ─────────────────────────
  w2l1: [
    {
      emoji: '🎭',
      title: 'Tres pistas de un banco falso',
      text: 'Un correo falso de banco suele delatarse por tres cosas: la dirección después del @ no es la del banco, te saluda sin tu nombre y tiene faltas de ortografía. En este correo hay justo 3 señales.',
      examples: [
        { mark: 'bad', x: 'Remitente: soporte@banco-condor-clientes.net', note: 'El banco real es bancocondor.cl. Ese dominio .net no es suyo.' },
        { mark: 'bad', x: 'Estimado usuario:', note: 'Tu banco sabe tu nombre. Un saludo genérico indica envío masivo.' },
        { mark: 'bad', x: 'Por favor actualise sus datos personales', note: 'Faltas como "actualise" son típicas de correos falsos hechos a la rápida.' },
        { mark: 'good', x: 'Gracias por preferir Banco Cóndor.', note: 'Frase normal. Tocarla no suma: busca solo lo que no calza.' },
      ],
      tip: 'Revisa el dominio tras el @, el saludo genérico y las faltas de ortografía.',
    },
    {
      emoji: '🏷️',
      title: 'El nombre visible es un disfraz',
      text: 'En un correo, el nombre que aparece ("De: Banco Cóndor") lo escribe quien lo envía, como quiera. Lo que cuenta es el dominio, lo que va después del @. Y un logo se copia en dos segundos. ¡Yo podría firmar como Banco Cóndor!',
      examples: [
        { mark: 'info', x: 'De: Banco Cóndor <avisos@bancocondor.cl>', note: 'Nombre visible: Banco Cóndor. Dominio real: bancocondor.cl.' },
        { mark: 'bad', x: 'Confío porque dice Banco Cóndor.', note: 'Cualquiera puede ponerse ese nombre.' },
        { mark: 'bad', x: 'Confío porque trae el logo del banco.', note: 'Copiar un logo es facilísimo.' },
        { mark: 'good', x: 'Miro la dirección real después del @.', note: 'El dominio es lo que dice quién lo envía.' },
      ],
      tip: 'No confíes en el nombre ni en el logo: mira la dirección real después del @.',
    },
    {
      emoji: '🔍',
      title: 'Dominio real o disfrazado',
      text: 'El dominio se lee al FINAL de la dirección. Es real si termina exactamente en bancocondor.cl, aunque tenga algo antes (un subdominio). Los disfraces cambian una letra, agregan otra o usan una cuenta gratis.',
      examples: [
        { mark: 'good', x: 'avisos@bancocondor.cl y notificaciones@mail.bancocondor.cl', note: 'Ambos terminan en bancocondor.cl: el primero exacto, el segundo es un subdominio.' },
        { mark: 'bad', x: 'avisos@bancocondor.cl.verificar-cuenta.com', note: 'Termina en verificar-cuenta.com. Lo de antes es relleno.' },
        { mark: 'bad', x: 'avisos@bancoc0ndor.cl', note: 'Cambiaron la "o" por un cero.' },
        { mark: 'bad', x: 'avisos@bancocondorr.cl', note: 'Una "r" de más. Fácil de no ver si lees rápido.' },
        { mark: 'bad', x: 'bancocondor.soporte@correoexpress.com', note: 'Cuenta de correo gratis con el nombre del banco al principio.' },
      ],
      tip: 'Real = termina exactamente en bancocondor.cl. Letras cambiadas o cuentas gratis = disfraz.',
    },
    {
      emoji: '📞',
      title: 'La falsa jefa: confirma por otro canal',
      text: 'Si "tu jefa" escribe desde una cuenta gratis con "urgente" en el nombre, desconfía. Lo sensato es confirmar con ella por un canal que ya conoces: su correo de la empresa o una llamada.',
      examples: [
        { mark: 'bad', x: 'De: jefa.marisol.urgente@correoexpress.com', note: 'Cuenta gratuita con "urgente" en el nombre: muy sospechosa.' },
        { mark: 'good', x: 'La llamo o le escribo a su correo de la empresa para confirmar.', note: 'Verificas por un canal que tú ya conoces.' },
        { mark: 'bad', x: 'Respondo de inmediato, con la jefa no se juega.', note: 'Cuentan con que el respeto te haga actuar sin revisar.' },
        { mark: 'bad', x: 'Lo reenvío a todo el equipo para preguntar.', note: 'Así lo esparces. Pregúntale a ella o avisa a TI.' },
        { mark: 'bad', x: 'Ignoro todos los correos de la jefa desde hoy.', note: 'Exagerado: el problema es esa dirección, no ella.' },
      ],
      tip: 'Si el remitente es raro, confirma con la persona por un canal que ya conoces.',
    },
  ],
  // ───────────────────────── Nivel 2 ─────────────────────────
  w2l2: [
    {
      emoji: '🖱️',
      title: 'Mira antes de hacer clic',
      text: 'El texto de un botón puede decir cualquier cosa. Para ver a dónde lleva de verdad, pasa el mouse por encima (o mantén el dedo presionado en el celular) y lee la URL real, sin abrirla.',
      examples: [
        { mark: 'info', x: 'Botón: [Ver mi pedido] → al pasar el mouse: http://pedidos-flash.top/x', note: 'El botón dice una cosa; la URL real dice otra.' },
        { mark: 'bad', x: 'Le hago clic y veo qué pasa.', note: 'Si es trampa, el daño empieza al abrir la página.' },
        { mark: 'bad', x: 'Confío en el texto del botón.', note: 'Lo que importa es la dirección escondida detrás.' },
        { mark: 'good', x: 'Paso el mouse o mantengo el dedo presionado para ver la URL real.', note: 'Así la ves sin abrirla.' },
      ],
      tip: 'Pasa el mouse o mantén el dedo sobre el enlace para ver la URL real antes de tocarlo.',
    },
    {
      emoji: '📦',
      title: 'El paquete que pide un pago',
      text: 'Aquí el remitente se ve bien, así que las 3 señales están en el texto: un cobro pequeño para "liberar" el paquete, una URL real que no es enviosrayo.cl y un plazo para presionarte. ¡Mi paquete de alpiste nunca cobra extra!',
      examples: [
        { mark: 'bad', x: 'Para reprogramar, pague $1.990 CLP de reenvío aquí', note: 'Un pago pequeño inesperado busca los datos de tu tarjeta.' },
        { mark: 'bad', x: '(Al pasar el mouse: http://enviosrayo-pagos.top/tarjeta)', note: 'No es enviosrayo.cl: es un dominio raro terminado en .top.' },
        { mark: 'bad', x: 'Si no paga en 24 horas, el paquete será devuelto', note: 'Plazo corto para que no pienses.' },
        { mark: 'good', x: 'Remitente: seguimiento@enviosrayo.cl', note: 'Aquí el remitente no es la señal. Fíjate en el cobro, el enlace y el plazo.' },
      ],
      tip: 'Busca el cobro pequeño, la URL real que no es del sitio oficial y el plazo que te apura.',
    },
    {
      emoji: '🛒',
      title: 'Sitio oficial o trampa',
      text: 'MegaTienda es megatienda.cl. Un enlace es oficial si el dominio termina exactamente en megatienda.cl justo antes de la primera barra. Si termina en otra cosa o cambia una letra, es trampa.',
      examples: [
        { mark: 'good', x: 'https://www.megatienda.cl/ofertas y https://ayuda.megatienda.cl/devoluciones', note: 'Ambos terminan en megatienda.cl. Lo de antes es un subdominio.' },
        { mark: 'bad', x: 'https://megatienda.cl.ofertas-flash.shop', note: 'El dominio real es ofertas-flash.shop.' },
        { mark: 'bad', x: 'https://megatlenda.cl/login', note: 'Cambiaron la "i" por una "l".' },
        { mark: 'bad', x: 'https://premios-megatienda.co/ganaste', note: 'Usa el nombre, pero el dominio es premios-megatienda.co.' },
        { mark: 'bad', x: 'http://megatienda-cl.com/pago', note: 'Un guion y un .com no son el sitio oficial.' },
      ],
      tip: 'Oficial = termina exactamente en megatienda.cl antes de la primera barra.',
    },
    {
      emoji: '🧭',
      title: 'Cómo leer al dueño de una URL',
      text: 'Para saber de quién es un sitio, busca la primera barra "/" después del https:// y lee lo que está justo antes, al final. Lo que va antes son subdominios y lo que va después de la barra son páginas.',
      examples: [
        { mark: 'info', x: 'https://pagos.megatienda.cl.tienda-web.net/carro', note: 'Primera barra: antes de /carro.' },
        { mark: 'bad', x: 'pagos', note: 'Es solo un subdominio. Cualquiera puede ponerlo.' },
        { mark: 'bad', x: 'megatienda.cl', note: 'Está en medio para engañarte, no al final.' },
        { mark: 'good', x: 'tienda-web.net', note: 'Es lo que está justo antes de la primera barra: el verdadero dueño.' },
        { mark: 'bad', x: 'carro', note: 'Va después de la barra: es una página dentro del sitio.' },
      ],
      tip: 'El dueño es lo que está justo antes de la primera barra "/", al final del dominio.',
    },
  ],
  // ───────────────────────── Nivel 3 ─────────────────────────
  w2l3: [
    {
      emoji: '📎',
      title: 'Adjuntos peligrosos',
      text: 'El final del nombre de un archivo (su extensión) dice qué es. Algunos son programas que pueden instalar cosas: .exe, .scr, las planillas con macros (.xlsm) y los .zip que los esconden. Si es de un desconocido, peligro.',
      examples: [
        { mark: 'bad', x: 'factura_pendiente.exe y aviso_corte.scr', note: '.exe y .scr son programas. Una factura o un aviso nunca lo son.' },
        { mark: 'bad', x: 'comprobante.pdf.exe', note: 'Doble extensión: parece PDF, pero manda el final, .exe.' },
        { mark: 'bad', x: 'documentos_urgentes.zip', note: 'Un .zip de un desconocido suele esconder programas maliciosos.' },
        { mark: 'bad', x: 'planilla_sueldos.xlsm', note: 'La "m" significa macros: pequeños programas dentro de la planilla.' },
        { mark: 'good', x: 'foto_cumpleaños.jpg de tu prima, que te avisó que la mandaba', note: 'Conocida, con aviso previo y una imagen común: riesgo bajo.' },
      ],
      tip: 'Mira el final del nombre: .exe, .scr, .zip o .xlsm de un desconocido es peligro.',
    },
    {
      emoji: '⚖️',
      title: 'La falsa demanda',
      text: 'Este correo quiere que entres en pánico y abras el adjunto. Tiene 3 señales: un remitente que no es un tribunal real, una amenaza de detención para hoy y un adjunto .zip.',
      examples: [
        { mark: 'bad', x: 'Remitente: cobranzas@tribunal-cobros.info', note: 'Un dominio .info cualquiera, no el de un tribunal real.' },
        { mark: 'bad', x: 'Si no regulariza HOY, se emitirá una orden de detención', note: 'Las amenazas de cárcel por correo son un truco de pánico.' },
        { mark: 'bad', x: 'Adjunto: Detalle_Demanda.zip', note: 'Un .zip de un desconocido que te amenaza: posible programa malicioso.' },
        { mark: 'good', x: 'El detalle de la deuda está en el archivo adjunto.', note: 'Frase normal. La señal es el adjunto mismo, no esta frase.' },
      ],
      tip: 'Remitente raro, amenaza para hoy y adjunto .zip: tres señales de una misma trampa.',
    },
    {
      emoji: '💻',
      title: 'El falso Soporte TI',
      text: 'Cualquiera puede firmar como "Soporte TI". Si te pide abrir un .exe, te apura con miedo y luego cambia a "activa las macros", es un engaño. La respuesta segura es confirmar por el canal interno y reportar.',
      examples: [
        { mark: 'good', x: 'Voy a confirmarlo con TI por el canal interno antes de abrir nada.', note: 'El TI real no se molesta porque confirmes.' },
        { mark: 'good', x: 'Las urgencias inventadas son una señal de alerta. Igual lo voy a confirmar.', note: 'El miedo y la culpa buscan que no pienses.' },
        { mark: 'bad', x: 'Bueno, las macros suenan menos peligrosas.', note: 'Las macros pueden instalar malware igual que un .exe.' },
        { mark: 'good', x: 'Tampoco. No activo macros de correos dudosos y voy a reportar este correo.', note: 'Si cambia de truco, confirma que es estafa.' },
        { mark: 'bad', x: 'Le reenvío la planilla a un compañero para que la abra él.', note: 'Pasarle el problema a otro no lo resuelve.' },
      ],
      tip: 'Ante un .exe, prisa o macros: no abras nada, confirma por el canal interno y reporta.',
    },
    {
      emoji: '🚫',
      title: 'El botón "Habilitar contenido"',
      text: 'Si una planilla de un correo inesperado dice "Habilitar contenido para ver el documento", ese botón activa las macros. Es justo lo que el atacante quiere. Un documento legítimo casi nunca lo necesita.',
      examples: [
        { mark: 'bad', x: 'Habilito el contenido, si no, no puedo leerla.', note: 'Así se ejecutan las macros del atacante.' },
        { mark: 'bad', x: 'Lo habilito solo un ratito y lo cierro rápido.', note: 'Un segundo basta para que una macro actúe.' },
        { mark: 'good', x: 'Cierro el archivo sin habilitar nada y lo reporto.', note: 'Si dudas, no lo actives.' },
      ],
      tip: 'Nunca habilites contenido de un archivo inesperado: ciérralo y repórtalo.',
    },
  ],
  // ───────────────────────── Nivel 4 ─────────────────────────
  w2l4: [
    {
      emoji: '👔',
      title: 'El fraude del falso jefe',
      text: 'El falso jefe escribe desde una cuenta gratis, pide una transferencia urgente, exige secreto y evita llamadas. En este correo hay 4 señales, y el remitente es una de ellas.',
      examples: [
        { mark: 'bad', x: 'Remitente: r.valdes.gerencia@correoexpress.com', note: 'Un gerente usa el correo de la empresa, no una cuenta gratis.' },
        { mark: 'bad', x: 'Haz una transferencia de $4.800.000 CLP a un proveedor nuevo', note: 'Transferencia por correo a una cuenta nueva: base del fraude.' },
        { mark: 'bad', x: 'No se lo comentes a nadie, es confidencial.', note: 'El secreto busca que no lo verifiques.' },
        { mark: 'bad', x: 'Envíame el comprobante apenas lo hagas.', note: 'Te apura y, sin llamadas, no puedes confirmar quién es.' },
      ],
      tip: 'Cuenta gratis, transferencia nueva, secreto y apuro: confirma siempre por otro canal.',
    },
    {
      emoji: '🎁',
      title: 'El premio que nunca ganaste',
      text: 'Si no participaste en un sorteo, no ganaste. El estafador primero pide tus datos, luego un pago de "envío" y al final te apura con una cuenta regresiva. Un premio real no cobra por entregarse.',
      examples: [
        { mark: 'good', x: 'No participé en ningún sorteo. No voy a mandar mis datos.', note: 'Tu RUT y dirección valen más que un tele imaginario.' },
        { mark: 'bad', x: 'Pago el envío, pero con la tarjeta de mi mamá por si acaso.', note: 'Igual roban el dinero y los datos.' },
        { mark: 'good', x: 'Un premio real no cobra por entregarse. Esto es una estafa.', note: 'Pagar para recibir un premio es la señal más clara.' },
        { mark: 'good', x: 'Que pase al siguiente. Reporto el correo como phishing.', note: 'La prisa es su último truco; reportar protege a otros.' },
      ],
      tip: 'Sin sorteo no hay premio: no des datos, no pagues envío y reporta el correo.',
    },
    {
      emoji: '🧹',
      title: 'Cómo manejar un phishing en el trabajo',
      text: 'Primero no tocas nada, luego revisas, reportas para proteger a otros y limpias tu bandeja. Y si ya hiciste clic, actúas rápido: eso es lo que más reduce el daño.',
      examples: [
        { mark: 'step', x: 'No hacer clic en enlaces ni abrir adjuntos' },
        { mark: 'step', x: 'Revisar el remitente y la URL real sin abrirla' },
        { mark: 'step', x: 'Usar el botón "Reportar phishing" o avisar a TI' },
        { mark: 'step', x: 'Borrar el correo de la bandeja' },
        { mark: 'step', x: 'Si hiciste clic, cambiar tu clave y avisar a TI de inmediato' },
      ],
      tip: 'No tocar, revisar, reportar, borrar. Y si ya hiciste clic: cambia la clave y avisa a TI.',
    },
    {
      emoji: '🗂️',
      title: 'Cinco engaños y su señal',
      text: 'Cada tipo de engaño por correo tiene una señal típica. Si las conoces, los reconoces al tiro. Yo las tengo anotadas en mi libreta de loro detective.',
      examples: [
        { mark: 'info', x: 'Premio falso: ganaste un sorteo en el que nunca participaste.' },
        { mark: 'info', x: 'Factura falsa: te cobran algo que nunca compraste, con un adjunto para "ver el detalle".' },
        { mark: 'info', x: 'Falso jefe: pide una transferencia urgente y secreta a una cuenta nueva.' },
        { mark: 'info', x: 'Dominio parecido: una dirección que cambia una letra, como bancoc0ndor.cl.' },
        { mark: 'info', x: 'Amenaza falsa: te dicen que te demandarán o detendrán si no pagas hoy.' },
      ],
      tip: 'Premio sin sorteo, cobro sin compra, jefe con secreto, letra cambiada y amenaza para hoy.',
    },
  ],
  // ───────────────────────── Nivel 5 (Jefe) ─────────────────────────
  w2l5: [
    {
      emoji: '🧾',
      title: 'La factura maestra de Don Clic',
      text: 'Aquí el remitente parece real, así que no es una señal: las 4 están en el texto. Busca el plazo cortísimo, el adjunto con doble extensión, la URL real que no es pelimax.cl y el pedido de tu tarjeta.',
      examples: [
        { mark: 'bad', x: 'Su cuenta se suspenderá en 2 horas', note: 'Plazo cortísimo para que no pienses.' },
        { mark: 'bad', x: 'Factura_PX20931.pdf.exe', note: 'Doble extensión: parece PDF, pero es un programa.' },
        { mark: 'bad', x: '(Al pasar el mouse: https://pelimax.cl-facturas.co/pago)', note: 'El dominio real es cl-facturas.co, no pelimax.cl.' },
        { mark: 'bad', x: 'Responder con los 16 dígitos de su tarjeta y el código de seguridad', note: 'Ninguna empresa te pide la tarjeta por correo.' },
        { mark: 'good', x: 'Remitente: facturacion@pelimax.cl', note: 'Se ve correcto. En este reto no es una de las señales.' },
      ],
      tip: 'Plazo corto, doble extensión, URL con otro dueño y pedido de tarjeta: 4 señales.',
    },
    {
      emoji: '🎩',
      title: 'Un remitente real no garantiza nada',
      text: 'El remitente visible se puede falsificar, incluso con el dominio correcto. Por eso no basta con revisarlo: las demás señales (enlaces, adjuntos y pedidos de datos) son las que delatan la trampa.',
      examples: [
        { mark: 'info', x: 'De: facturacion@pelimax.cl, pero con un .pdf.exe y un enlace a cl-facturas.co', note: 'Remitente correcto, todo lo demás falso.' },
        { mark: 'bad', x: 'Si el remitente es real, el correo es real.', note: 'El remitente se puede falsificar.' },
        { mark: 'bad', x: 'Seguro que hackearon a PeliMax entero.', note: 'Puede pasar, pero falsificar el remitente es mucho más fácil.' },
        { mark: 'good', x: 'El remitente se puede falsificar; por eso las demás señales importan.', note: 'Revisa enlaces, adjuntos y pedidos raros.' },
      ],
      tip: 'El remitente se puede falsificar: revisa siempre enlaces, adjuntos y pedidos de datos.',
    },
    {
      emoji: '🃏',
      title: 'Los tres trucos de Don Clic',
      text: 'Don Clic probará un enlace con el banco al principio, un .zip de "pago pendiente" y dinero a cambio de tu clave. Lee el dominio hasta el final, no abras .zip inesperados y nunca des tu clave.',
      examples: [
        { mark: 'good', x: 'El dominio real es verificacion-urgente.com. No hago clic.', note: 'En bancocondor.cl.verificacion-urgente.com manda el final.' },
        { mark: 'bad', x: 'Lo descomprimo en el computador del trabajo, que tiene antivirus.', note: 'El antivirus no detecta todo y arriesgas a la empresa.' },
        { mark: 'good', x: 'No abro .zip de correos inesperados. Lo reviso entrando yo a mi banco.', note: 'Escribe tú la dirección del sitio oficial.' },
        { mark: 'good', x: 'Nadie regala dinero a cambio de una clave. Reporto el correo y lo borro.', note: 'Pedir la clave por dinero es estafa pura.' },
      ],
      tip: 'Lee el final del dominio, no abras .zip inesperados y jamás cambies tu clave por dinero.',
    },
    {
      emoji: '⚡',
      title: 'Correo normal o phishing',
      text: 'Un correo normal es algo que esperabas, de un dominio correcto, sin pedirte datos ni apurarte. El phishing trae dominio falso, urgencia, cobros inesperados, tarjetas de regalo o un .exe.',
      examples: [
        { mark: 'good', x: 'Boleta de una compra que sí hiciste, desde megatienda.cl, sin pedirte nada', note: 'Esperado, dominio correcto y sin pedidos.' },
        { mark: 'good', x: 'Recordatorio de reunión de tu compañero desde el correo de la empresa', note: 'Remitente conocido y algo que esperabas.' },
        { mark: 'bad', x: '"Su clave expira hoy. Ingrese aquí" (enlace a bancocondor-claves.xyz)', note: 'Dominio falso y urgencia.' },
        { mark: 'bad', x: '"Soy el gerente. Compra 10 tarjetas de regalo y mándame los códigos"', note: 'Tarjetas de regalo: fraude del falso jefe.' },
        { mark: 'bad', x: 'Paquete retenido, pague $990 (sin seguimiento) o "descargue limpiador.exe"', note: 'Cobro inesperado sin datos reales, o un .exe que ES el virus.' },
      ],
      tip: 'Normal = esperado, dominio correcto y sin pedidos. Phishing = urgencia, cobro, regalo o .exe.',
    },
    {
      emoji: '✅',
      title: 'Qué hacer y qué no con un correo dudoso',
      text: 'Lo bueno es revisar sin abrir y verificar por un canal que TÚ eliges. Lo malo es usar cualquier cosa que venga del mismo correo: responderle, llamar a su número o activar sus macros.',
      examples: [
        { mark: 'good', x: 'Pasar el mouse por el enlace y usar el botón "Reportar phishing"', note: 'Ves la URL sin abrirla y ayudas a bloquearlo.' },
        { mark: 'good', x: 'Llamar al número del sitio oficial o escribir tú la dirección del sitio', note: 'Canal que eliges tú, no el del correo.' },
        { mark: 'bad', x: 'Responder al correo preguntando "¿esto es real?"', note: 'Le respondes al mismo estafador.' },
        { mark: 'bad', x: 'Llamar al número de teléfono que viene en el mismo correo', note: 'Ese número también es del estafador.' },
        { mark: 'bad', x: 'Activar macros "solo para ver"', note: 'Puede instalar malware al instante.' },
      ],
      tip: 'Verifica por un canal que tú eliges; nunca uses el número, la respuesta ni las macros del correo.',
    },
  ],
};

export default lessons;

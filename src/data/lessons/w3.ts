import { WorldLessons } from '../../game/types';

const lessons: WorldLessons = {
  // ───────────── NIVEL 1: El paquete que nunca pediste ─────────────
  w3l1: [
    {
      emoji: '📦',
      title: 'Cómo leer un SMS de paquete retenido',
      text: 'Un SMS falso de envíos trae su kit de disfraz. En este hay 3 señales que tocar: cómo saluda, qué te exige y adónde te manda. ¡Yo las huelo desde la percha!',
      examples: [
        { mark: 'bad', x: '"Estimado cliente"', note: 'Saludo genérico: una empresa con tu pedido sabría tu nombre.' },
        { mark: 'bad', x: '"Pague $1.490 hoy o será devuelto"', note: 'Urgencia más cobro sorpresa: presión para que no pienses.' },
        { mark: 'bad', x: 'envios-rayo.cl-entrega.xyz', note: 'Lee el final: el dominio real es .xyz. Lo de "envios-rayo.cl" del inicio es disfraz.' },
        { mark: 'info', x: 'El número que lo envía parece normal, así que aquí no cuenta como señal.' },
      ],
      tip: 'Busca 3 cosas: saludo genérico, cobro urgente y un dominio cuyo final no es el oficial.',
    },
    {
      emoji: '🔎',
      title: 'Esperas un envío y llega un SMS con link',
      text: 'Aunque sí estés esperando un paquete, el enlace del SMS puede ser falso. Lo seguro es revisar tú mismo en la app o escribiendo la web oficial. ¡Yo siempre entro por la puerta principal, nunca por la ventana!',
      examples: [
        { mark: 'good', x: 'Abro la app oficial o escribo yo la dirección y reviso el número de seguimiento.', note: 'Un canal que tú controlas desarma cualquier SMS falso.' },
        { mark: 'bad', x: 'Pago, total son solo $1.490.', note: 'El monto bajo es anzuelo: buscan los datos de tu tarjeta.' },
        { mark: 'bad', x: 'Respondo el SMS preguntando si es verdad.', note: 'El estafador dirá que sí y confirmas que tu número está activo.' },
        { mark: 'bad', x: 'Reenvío el enlace a mi familia por si acaso.', note: 'Así solo multiplicas las víctimas.' },
      ],
      tip: 'No uses el enlace del SMS: entra tú a la app o web oficial y revisa ahí.',
    },
    {
      emoji: '📲',
      title: 'SMS seguro vs. SMS trampa',
      text: 'La trampa casi siempre combina dos cosas: un enlace raro y presión (bloqueo, multa, pago fallido). El SMS seguro solo informa o te manda a la app oficial. Un código que TÚ pediste es seguro mientras no se lo dictes a nadie.',
      examples: [
        { mark: 'bad', x: 'Banco Cóndor: Tu cuenta fue bloqueada. Desbloquéala en bancocondor-seguro.xyz', note: 'Dominio falso más amenaza de bloqueo.' },
        { mark: 'bad', x: 'Multa impaga del TAG. Paga en 24 h: bit.ly/multa-tag', note: 'Enlace acortado y plazo urgente: trampa. Igual con "actualiza tu tarjeta o pierdes tu cuenta HOY".' },
        { mark: 'good', x: 'Tu código de verificación es 482913. No lo compartas con nadie.', note: 'Código que tú pediste: seguro si te lo quedas.' },
        { mark: 'good', x: 'Farmacia Ñandú: tu receta está lista para retiro en sucursal.', note: 'No pide datos, pago ni enlace. Solo informa.' },
        { mark: 'good', x: 'Tu boleta de diciembre ya está disponible en la app.', note: 'Te manda a la app oficial, no a un link raro.' },
      ],
      tip: 'Enlace raro o acortado + urgencia o pedir tarjeta = trampa. Si solo informa o te manda a la app, es seguro.',
    },
    {
      emoji: '🔐',
      title: 'Cifrado César con corrimiento 3',
      text: 'En el cifrado César cada letra se corre unos lugares en el abecedario. Aquí el corrimiento es 3: para descifrar, corres cada letra 3 lugares hacia atrás. En el juego giras la rueda con + y − hasta que el texto tenga sentido.',
      examples: [
        { mark: 'step', x: 'Cifrar con 3: H→K, O→R, L→O, A→D. Así "HOLA" queda "KROD".' },
        { mark: 'step', x: 'Descifrar: corre 3 hacia atrás. K→H, R→O, O→L, D→A. Vuelve a ser "HOLA".' },
        { mark: 'info', x: 'Al final del abecedario se da la vuelta: con 3, la A cifrada viene de la X.' },
        { mark: 'info', x: 'Si ves letras sin sentido, sigue girando la rueda hasta leer palabras en español.' },
      ],
      tip: 'Con corrimiento 3, cada letra cifrada se lee 3 lugares atrás: D es A, R es O.',
    },
  ],

  // ───────────── NIVEL 2: Aló, le habla su "banco" ─────────────
  w3l2: [
    {
      emoji: '☎️',
      title: 'La llamada del falso departamento de fraudes',
      text: 'El vishing es estafa por llamada. Primero te asustan con una compra rara, luego piden tu clave y al final el código SMS. Yo respondo igual a todo: corto y llamo yo al número oficial.',
      examples: [
        { mark: 'good', x: '"No la reconozco. Corto y llamo al número que sale atrás de mi tarjeta."', note: 'Ante el susto, cortar y llamar tú al número oficial.' },
        { mark: 'bad', x: '"¡No! ¿Qué hago? Dígame qué necesita."', note: 'El susto es justo lo que buscan para que obedezcas.' },
        { mark: 'good', x: '"Un banco nunca me pide mi clave. Chao."', note: 'Ni la clave entera ni "solo 4 dígitos". Que sepan tu RUT tampoco prueba nada.' },
        { mark: 'good', x: '"Los códigos SMS no se comparten con nadie. Corto y llamo al banco."', note: 'El código autoriza movimientos: es tan secreto como la clave.' },
        { mark: 'bad', x: '"Ah, el código no es la clave, se lo leo."', note: 'Error: con ese código pueden mover tu plata.' },
      ],
      tip: 'Si te asustan por teléfono: corta y llama tú al número oficial. Nunca des clave ni código.',
    },
    {
      emoji: '🎭',
      title: 'La pantalla dice "Banco"... ¿y qué?',
      text: 'El nombre o número que aparece cuando te llaman se puede falsificar: se llama spoofing. Que el estafador sepa tu nombre tampoco prueba nada, porque está en muchas bases filtradas. ¡Mi pantalla una vez dijo "Mamá Loro" y era un vendedor de alpiste!',
      examples: [
        { mark: 'good', x: 'El número o nombre que aparece se puede falsificar.', note: 'Por eso se corta y se llama al número oficial.' },
        { mark: 'bad', x: '"Sí, el teléfono no miente."', note: 'El teléfono muestra lo que el estafador le hace mostrar.' },
        { mark: 'bad', x: '"Es real si además sabe mi nombre completo."', note: 'Tu nombre circula en datos filtrados. No prueba nada.' },
      ],
      tip: 'Lo que dice la pantalla no prueba nada: el número y el nombre se pueden falsificar.',
    },
    {
      emoji: '🚨',
      title: 'Si alcanzaste a dar un código',
      text: 'Si ya entregaste un código, actúa en este orden: primero cortas el contacto, luego cierras la puerta con el banco y recién después revisas daños y denuncias. ¡Primero se cierra la jaula, después se cuentan las plumas!',
      examples: [
        { mark: 'step', x: 'Cortar la llamada' },
        { mark: 'step', x: 'Llamar al banco al número oficial de la tarjeta' },
        { mark: 'step', x: 'Bloquear tarjetas y cambiar la clave' },
        { mark: 'step', x: 'Revisar los últimos movimientos' },
        { mark: 'step', x: 'Hacer la denuncia' },
      ],
      tip: 'Cortar, llamar al banco, bloquear y cambiar clave, revisar movimientos y al final denunciar.',
    },
    {
      emoji: '🏦',
      title: 'El SMS de cuenta suspendida',
      text: 'Este SMS de "cuenta bloqueada" tiene 3 señales: una falta de ortografía, un pedido de datos secretos y un dominio que no es el del banco. El remitente "BancoCondor" se puede falsificar, pero aquí no es lo que tocas.',
      examples: [
        { mark: 'bad', x: '"Su cuenta a sido suspendida"', note: 'Falta de ortografía ("a sido" en vez de "ha sido"): los bancos revisan sus textos.' },
        { mark: 'bad', x: '"ingrese su clave y coordenadas"', note: 'Ningún banco pide clave ni tarjeta de coordenadas por SMS.' },
        { mark: 'bad', x: 'condor-reactivar.top/cl', note: 'Dominio .top que no es el oficial del banco.' },
      ],
      tip: 'Busca 3 señales: error de ortografía, pedido de clave o coordenadas y un dominio raro.',
    },
  ],

  // ───────────── NIVEL 3: Hola mamá, este es mi número nuevo ─────────────
  w3l3: [
    {
      emoji: '🙋',
      title: 'El falso hijo con número nuevo',
      text: 'El libreto es siempre igual: "cambié de número", luego "no puedo hablar, transfiere urgente" y al final "pásame el código". La respuesta segura es verificar por voz o con el número antiguo, y jamás dar el código.',
      examples: [
        { mark: 'good', x: '"¿Cómo se llama nuestro perro? Y te llamo al número antiguo por si acaso."', note: 'Algo que solo él sabría y el número de siempre destapan el engaño.' },
        { mark: 'bad', x: '"¡Ay, mi niño! Ya lo guardé. ¿Qué necesitas?"', note: 'Lo aceptaste sin verificar nada.' },
        { mark: 'good', x: '"Primero hablamos por voz o videollamada. Sin eso, nada."', note: 'Un hijo real puede llamar 10 segundos. Ni la mitad de la plata, ni pedir la cuenta.' },
        { mark: 'good', x: '"Ese código es para MI cuenta. No se comparte con nadie, ni contigo."', note: 'Con ese código te roban tu WhatsApp.' },
        { mark: 'bad', x: '"Bueno, como eres tú: 381-207."', note: 'Acabas de entregar tu WhatsApp.' },
      ],
      tip: 'Número nuevo + urgencia + plata: verifica por voz o al número antiguo. El código no se da nunca.',
    },
    {
      emoji: '🗝️',
      title: 'Qué se comparte y qué nunca',
      text: 'Fácil: si sirve para entrar a una cuenta o aprobar plata, nunca se comparte. Si solo sirve para contactarte o rastrear algo, se puede compartir. ¡Mi nombre se lo digo a cualquiera; mi PIN, ni a mi espejo!',
      examples: [
        { mark: 'bad', x: 'Nunca se comparte: el código de 6 dígitos de WhatsApp.', note: 'Es la llave para instalar tu WhatsApp en otro teléfono.' },
        { mark: 'bad', x: 'Nunca se comparte: el código SMS para autorizar una transferencia.', note: 'Aprueba movimientos de plata.' },
        { mark: 'bad', x: 'Nunca se comparte: tu PIN de verificación en dos pasos.', note: 'Compartirlo anula la protección.' },
        { mark: 'good', x: 'Se puede: tu número de celular con un amigo o tu nombre en un grupo de apoderados.', note: 'Datos normales para que te contacten.' },
        { mark: 'good', x: 'Se puede: el número de seguimiento de un envío con quien te lo manda.', note: 'Rastrea un paquete, no abre cuentas.' },
      ],
      tip: 'Códigos, PIN y lo que abre cuentas o aprueba plata: nunca. Contacto y seguimiento: sí.',
    },
    {
      emoji: '🛡️',
      title: 'El candado extra de WhatsApp',
      text: 'La verificación en dos pasos le pone un PIN a tu WhatsApp. Aunque un ladrón consiga el código de 6 dígitos, sin tu PIN no puede terminar de activar tu cuenta en otro teléfono. ¡Doble cerradura, loro tranquilo!',
      examples: [
        { mark: 'good', x: 'Activar la verificación en dos pasos con un PIN.', note: 'Sin el PIN, el ladrón se queda en la puerta.' },
        { mark: 'bad', x: 'Poner la foto de perfil privada.', note: 'Ayuda a la privacidad, pero no impide que instalen tu cuenta.' },
        { mark: 'bad', x: 'Silenciar grupos o poner un estado que diga "no me roben".', note: 'No cambia en nada tu seguridad.' },
      ],
      tip: 'La verificación en dos pasos con PIN protege tu WhatsApp aunque roben el código.',
    },
    {
      emoji: '👨‍👩‍👧',
      title: 'Mensaje normal o cuento del familiar',
      text: 'El cuento del familiar en apuros junta alarmas: número nuevo, plata urgente, "no puedo hablar", cuenta de un tercero o un código "que llegó por error". Un mensaje normal solo informa y no pide nada raro.',
      examples: [
        { mark: 'bad', x: '"Tía, cambié de número, guárdalo. Oye, ¿me prestas plata urgente?"', note: 'Número nuevo + plata urgente: el libreto completo.' },
        { mark: 'bad', x: '"No puedo hablar, transfiere a esta cuenta de un amigo."', note: 'No poder hablar y cuenta de un tercero: dos alarmas.' },
        { mark: 'bad', x: '"Te llegó un código por error, mándamelo porfa."', note: 'Los códigos no llegan por error: es robo de cuenta.' },
        { mark: 'good', x: '"Pa, llego tarde a comer, se atrasó la micro."', note: 'Solo informa. Igual que "te mando la foto del cumpleaños".' },
      ],
      tip: 'Plata urgente, "no puedo hablar", cuenta ajena o pedir un código = cuento. Si solo informa, es normal.',
    },
  ],

  // ───────────── NIVEL 4: Ganaste... ¿qué cosa? ─────────────
  w3l4: [
    {
      emoji: '🎁',
      title: 'El premio que no ganaste',
      text: 'Este mensaje de premio tiene 4 señales: un premio de un sorteo donde no jugaste, un cobro, un dominio inventado y urgencia. Si no jugaste, no ganaste. ¡Yo nunca compré rifa y aun así gano tres autos por semana!',
      examples: [
        { mark: 'bad', x: '"Ganaste un celular en nuestro sorteo aniversario"', note: 'No participaste: ganar algo que no jugaste es imposible.' },
        { mark: 'bad', x: '"paga solo $4.990 de envío"', note: 'Un premio real no cobra. El envío es el negocio del estafador.' },
        { mark: 'bad', x: 'megatienda-premios.online', note: 'Dominio inventado, no la web oficial de la tienda.' },
        { mark: 'bad', x: '"¡Quedan pocas unidades! Válido solo por hoy."', note: 'Urgencia artificial para que pagues sin pensar.' },
      ],
      tip: 'Busca 4: premio sin haber jugado, cobro, dominio raro y urgencia.',
    },
    {
      emoji: '🧩',
      title: 'Los nombres de las estafas',
      text: 'Cada estafa tiene su nombre, como cada loro tiene su apodo. Apréndete estos cinco y únelos en el reto.',
      examples: [
        { mark: 'info', x: 'Smishing = estafa por SMS con un enlace falso.', note: 'SMS + phishing.' },
        { mark: 'info', x: 'Vishing = estafa por llamada telefónica.', note: 'Voz + phishing.' },
        { mark: 'info', x: 'Spoofing = falsificar el número o nombre que aparece en pantalla.' },
        { mark: 'info', x: 'QR falso = código pegado encima de uno real para llevarte a una web trucha.' },
        { mark: 'info', x: 'Robo de cuenta = te piden el código de 6 dígitos para quedarse con tu WhatsApp.' },
      ],
      tip: 'Smishing: SMS. Vishing: llamada. Spoofing: número falso. QR falso: sticker encima. Robo de cuenta: código.',
    },
    {
      emoji: '🅿️',
      title: 'El QR pegado encima de otro',
      text: 'Cualquiera puede pegar un sticker con un QR falso sobre uno real, aunque esté en un mall. Si un QR se ve despegado o encima de otro, no lo uses: paga en la caja o en la app oficial y avisa al personal.',
      examples: [
        { mark: 'good', x: 'No lo uso: pago en la caja o en la app oficial y aviso al personal.', note: 'Canal oficial y ayudas a que nadie más caiga.' },
        { mark: 'bad', x: 'Lo escaneo, total el mall es seguro.', note: 'El mall no revisa cada sticker.' },
        { mark: 'bad', x: 'Despego el sticker con los dientes para ver qué hay abajo.', note: 'Curiosidad sí, dientes no. Mejor avisa al personal.' },
      ],
      tip: 'QR que parece sticker pegado encima: no lo escanees. Paga por el canal oficial y avisa.',
    },
    {
      emoji: '🚦',
      title: 'El semáforo del riesgo',
      text: 'Tres cajas. Tranquilo: solo informa y no pide nada. Revisar con cuidado: puede ser real, como un premio de un sorteo en el que sí participaste, pero verifica en la web oficial. Huye: pide clave, código, RUT o tarjeta.',
      examples: [
        { mark: 'good', x: 'Tranquilo: QR del menú que abre la carta en PDF, o tu farmacia avisando un descuento sin enlaces.', note: 'Solo informan.' },
        { mark: 'info', x: 'Revisar con cuidado: SMS de premio de un sorteo en el que sí participaste.', note: 'Verifica en la web oficial antes de dar datos.' },
        { mark: 'bad', x: 'Huye: QR de "Wi-Fi gratis" que pide tu correo y clave.', note: 'Pesca de datos pura.' },
        { mark: 'bad', x: 'Huye: llamada que dice que ganaste un viaje y pide el código SMS.', note: 'Pedir códigos es siempre estafa.' },
        { mark: 'bad', x: 'Huye: encuesta que ofrece $50.000 y pide tu RUT y tarjeta.', note: 'Nadie regala plata por una encuesta.' },
      ],
      tip: 'Solo informa: tranquilo. Sorteo en que sí jugaste: revisa. Pide clave, código o tarjeta: huye.',
    },
  ],

  // ───────────── NIVEL 5 (JEFA): La Tía del Premio ─────────────
  w3l5: [
    {
      emoji: '👵',
      title: 'Los cuatro trucos de la Tía',
      text: 'La Tía usa cuatro palancas en orden: premio sorpresa, pedir tu código, cobrar el "despacho" con un link urgente y hacerte sentir culpa. Para cada una hay respuesta segura. ¡Cariño sí, código no!',
      examples: [
        { mark: 'good', x: '"Qué raro, tía. Te voy a llamar a tu número de siempre para confirmar."', note: 'Verifica por otro canal. Una foto de la tele no prueba nada.' },
        { mark: 'good', x: '"Ningún premio necesita mi código. No lo comparto."', note: 'Ese código es de tu WhatsApp o tu banco.' },
        { mark: 'good', x: '"Un premio que cobra no es premio. Bloqueo y reporto el número."', note: 'No pagues ni entres al link "solo para mirar".' },
        { mark: 'good', x: '"Que la disfrute Jonathan. Avisaré al grupo familiar que suplantan a la tía."', note: 'La culpa es manipulación. Avisar protege a todos.' },
        { mark: 'bad', x: '"No llores tía, ya te paso el código."', note: 'Ceder a la culpa le entrega tu cuenta.' },
      ],
      tip: 'Verifica por otro canal, no des códigos, no pagues premios, bloquea y avisa a tu familia.',
    },
    {
      emoji: '🕵️',
      title: 'El SMS más elaborado de la Tía',
      text: 'Aquí hay 5 señales, y una es el remitente: un número que empieza con +44 es extranjero, raro para una tienda chilena. Las otras 4 están en el texto: saludo, regalo sorpresa, pedido de datos y dominio.',
      examples: [
        { mark: 'bad', x: 'Remitente +44 7700 900123', note: 'Número extranjero para una "MegaTienda Chile". Tócalo también.' },
        { mark: 'bad', x: '"Hola cliente"', note: 'Saludo genérico: no saben tu nombre.' },
        { mark: 'bad', x: '"fuiste seleccionado para un bono de $500.000"', note: 'Regalo sorpresa que nunca pediste.' },
        { mark: 'bad', x: '"confirma tu RUT, clave y código SMS"', note: 'Ninguna empresa real pide clave ni código.' },
        { mark: 'bad', x: 'megatienda.cl.bonos-ya.ru', note: 'El dominio real es bonos-ya.ru; "megatienda.cl" del inicio es disfraz.' },
      ],
      tip: 'Busca 5: remitente extranjero, saludo genérico, regalo sorpresa, pedir clave o código y dominio disfrazado.',
    },
    {
      emoji: '⚡',
      title: 'Ronda rápida: quién empezó el contacto',
      text: 'Pregunta clave: ¿lo pediste tú en la app oficial o te llegó de sorpresa? Lo que tú iniciaste y calza con algo que hiciste es seguro. Si te piden códigos, te mandan a un sitio raro o no te dejan cortar, es trampa.',
      examples: [
        { mark: 'good', x: 'Pediste recuperar tu clave en la app del banco y llega un código. O la app avisa una compra que sí hiciste.', note: 'Tú lo iniciaste en la app oficial.' },
        { mark: 'good', x: 'Un amigo te avisa por voz, en una llamada normal, que cambió de número.', note: 'Oíste su voz y no pidió nada raro.' },
        { mark: 'bad', x: '"WhatsApp Soporte" llama: tu cuenta será eliminada si no das el código.', note: 'WhatsApp no llama para pedir códigos.' },
        { mark: 'bad', x: 'Código de WhatsApp que no pediste y luego "te lo mandé por error". O un bono en un sitio .site.', note: 'Intento de robo de cuenta o sitio no oficial.' },
        { mark: 'bad', x: 'El "banco" te pide que NO cortes y que no hables con nadie.', note: 'Aislarte es táctica de estafa. El banco real te deja cortar.' },
      ],
      tip: 'Si lo iniciaste tú en la app oficial, es seguro. Códigos sorpresa, sitios raros o "no cortes": trampa.',
    },
    {
      emoji: '🔁',
      title: 'Me robaron el WhatsApp: ¿qué primero?',
      text: 'Si diste el código y quedaste fuera, lo PRIMERO es volver a registrar tu número en WhatsApp: te llega un código nuevo y el ladrón queda fuera. Después activas el PIN de dos pasos. ¡Recupera tu nido antes de redecorarlo!',
      examples: [
        { mark: 'good', x: 'Vuelvo a registrar mi número en WhatsApp para recibir un nuevo código y recuperar la cuenta.', note: 'Al verificar de nuevo, el ladrón queda fuera.' },
        { mark: 'bad', x: 'Le escribo a la Tía pidiéndole que me lo devuelva.', note: 'No devuelve nada.' },
        { mark: 'bad', x: 'Borro la app y me olvido.', note: 'Mientras, piden plata a tus contactos en tu nombre.' },
        { mark: 'bad', x: 'Cambio mi foto de perfil.', note: 'El problema es que otro controla tu cuenta.' },
      ],
      tip: 'Lo primero es volver a registrar tu número en WhatsApp para recibir un código nuevo.',
    },
    {
      emoji: '🧹',
      title: 'Blindar el WhatsApp recuperado',
      text: 'Ya recuperaste la cuenta. Ahora el orden es: recuperar, blindar, avisar a tu gente, limpiar accesos y cerrar el caso. ¡Así la Tía no vuelve ni con torta!',
      examples: [
        { mark: 'step', x: 'Volver a verificar tu número en WhatsApp' },
        { mark: 'step', x: 'Activar la verificación en dos pasos con PIN' },
        { mark: 'step', x: 'Avisar a tus contactos que no respondan pedidos de plata' },
        { mark: 'step', x: 'Revisar los dispositivos vinculados y cerrar los extraños' },
        { mark: 'step', x: 'Reportar y bloquear el número de la estafadora' },
      ],
      tip: 'Verificar número, activar PIN, avisar contactos, cerrar dispositivos extraños, reportar y bloquear.',
    },
  ],
};

export default lessons;

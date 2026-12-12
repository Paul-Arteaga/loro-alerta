import { WorldLessons } from '../../game/types';

const lessons: WorldLessons = {
  // ───────────── NIVEL 1: El jefe que no era jefe ─────────────
  w4l1: [
    {
      emoji: '🎭',
      title: 'Qué es la ingeniería social',
      text: 'La ingeniería social es manipular a las personas para que entreguen información o hagan algo que no deberían. No ataca la tecnología: ataca tu confianza, tu miedo o tu prisa. ¡Hackean loros, no computadores!',
      examples: [
        { mark: 'good', x: 'Manipular a las personas para que entreguen información o hagan algo que no deberían.', note: 'Esa es la definición correcta.' },
        { mark: 'bad', x: 'Construir puentes con mucha buena onda.', note: 'Suena lindo, pero no tiene nada que ver.' },
        { mark: 'bad', x: 'Un virus que se contagia por redes sociales.', note: 'No es un virus: es un engaño. Funciona aunque tu equipo esté perfecto.' },
      ],
      tip: 'Ingeniería social = engañar a personas, no a máquinas.',
    },
    {
      emoji: '👔',
      title: 'El correo del falso gerente',
      text: 'Este correo tiene 4 señales y una es el remitente: un jefe real te escribe desde el correo de la empresa, no desde un servicio cualquiera. Las otras 3 están en el texto. El asunto "URGENTE" ayuda a sospechar, pero no se toca.',
      examples: [
        { mark: 'bad', x: 'rodrigo.gerente.mtienda@correo-rapido.net', note: 'Correo externo, no de la empresa. Toca el remitente.' },
        { mark: 'bad', x: '"estoy en una reunión y no puedo hablar"', note: 'Excusa para que no lo llames a verificar.' },
        { mark: 'bad', x: '"compres 5 tarjetas de regalo de $50.000"', note: 'Las tarjetas de regalo son dinero rápido y sin rastro.' },
        { mark: 'bad', x: '"No le comentes a nadie, es una sorpresa"', note: 'Pedir secreto te aísla de quien te avisaría.' },
      ],
      tip: 'Busca 4: correo externo, "no puedo hablar", tarjetas de regalo y pedir secreto.',
    },
    {
      emoji: '🧠',
      title: 'Pedido normal o manipulación',
      text: 'Un pedido normal llega por el canal habitual, con plazo razonable y sin secretos. La manipulación pide tu clave, mete urgencia extrema, usa autoridad prestada sin prueba o mezcla halago con secreto.',
      examples: [
        { mark: 'bad', x: '"Soy de TI. Para actualizar tu equipo necesito tu clave."', note: 'Soporte real no necesita tu clave.' },
        { mark: 'bad', x: '"Paga esta factura en 30 minutos o nos cortan todo."', note: 'Urgencia extrema para que no verifiques.' },
        { mark: 'bad', x: '"Soy auditor externo, el gerente ya autorizó. Mándame los sueldos."', note: 'Autoridad prestada sin prueba: verifica con el gerente.' },
        { mark: 'bad', x: '"Eres el único confiable de la oficina. No le digas a nadie."', note: 'Halago + secreto: combo del manipulador.' },
        { mark: 'good', x: 'Tu jefa pide en la reunión semanal el informe para el viernes. O RR. HH. avisa algo en la intranet.', note: 'Canal habitual, plazo razonable, sin secretos.' },
      ],
      tip: 'Pedir clave, urgencia extrema, autoridad sin prueba o halago con secreto = manipulación.',
    },
    {
      emoji: '🧩',
      title: 'Los trucos del manipulador',
      text: 'Cada truco aprieta un botón distinto de tu cabeza. Apréndete estos cinco para unirlos en el reto. ¡Yo los tengo tatuados en las plumas!',
      examples: [
        { mark: 'info', x: 'Urgencia = te apura para que no alcances a pensar.' },
        { mark: 'info', x: 'Autoridad falsa = se hace pasar por jefe, policía o banco para que obedezcas.' },
        { mark: 'info', x: 'Pretexto = inventa una historia creíble para justificar el pedido.' },
        { mark: 'info', x: 'Halago = te dice lo especial que eres para bajar tus defensas.' },
        { mark: 'info', x: 'Miedo = te amenaza con multas, despidos o cuentas bloqueadas.' },
      ],
      tip: 'Urgencia apura, autoridad manda, pretexto inventa, halago ablanda y miedo amenaza.',
    },
  ],

  // ───────────── NIVEL 2: Espías de oficina ─────────────
  w4l2: [
    {
      emoji: '🚪',
      title: 'El desconocido con cajas en la puerta',
      text: 'Las cajas, el café o la prisa son el disfraz perfecto para colarse: nadie quiere parecer pesado. Puedes ser amable y seguro a la vez: ofrece llamar a recepción o a quien lo atenderá.',
      examples: [
        { mark: 'good', x: 'Le ofrezco amablemente llamar a recepción o a quien lo atenderá.', note: 'Si es legítimo, entra en un minuto.' },
        { mark: 'bad', x: 'Le abro, pobrecito, lleva cajas.', note: 'Así se cuela un intruso.' },
        { mark: 'bad', x: 'Le pido que me muestre lo que hay en las cajas.', note: 'Lo importante es su acceso, no sus cajas.' },
        { mark: 'bad', x: 'Le cierro la puerta en la cara sin decir nada.', note: 'No hace falta ser grosero: basta con derivarlo.' },
      ],
      tip: 'A un desconocido sin tarjeta no le abres: lo derivas, con amabilidad, a recepción.',
    },
    {
      emoji: '🏢',
      title: 'Buenas prácticas y riesgos en la oficina',
      text: 'Buena práctica es todo lo que protege tu sesión, tu clave y la puerta. Riesgo es dejar tu clave a la vista, dejar pasar a alguien sin credencial o conectar un pendrive desconocido.',
      examples: [
        { mark: 'good', x: 'Bloquear el computador al pararte y usar filtro de privacidad en el notebook.', note: 'Nadie usa ni mira tu sesión.' },
        { mark: 'good', x: 'Llevar a la mesa de ayuda un pendrive encontrado.', note: 'Lo revisa quien sabe, no tú.' },
        { mark: 'bad', x: 'Conectar un pendrive "olvidado" para ver de quién es.', note: 'Puede instalar software malicioso solo.' },
        { mark: 'bad', x: 'Clave en un post-it en la pantalla, o escribirla con alguien mirando por encima del hombro.', note: 'Mirar por encima del hombro se llama shoulder surfing.' },
        { mark: 'bad', x: 'Dejar pasar detrás de ti a alguien sin credencial.', note: 'Se llama tailgating.' },
      ],
      tip: 'Bloquea, tapa tu clave y entrega pendrives a TI. Nada de post-its, mirones ni colados.',
    },
    {
      emoji: '🔐',
      title: 'Cifrado César con corrimiento 7',
      text: 'En el cifrado César cada letra se corre unos lugares en el abecedario. Aquí el corrimiento es 7: para descifrar, corres cada letra 7 lugares hacia atrás. En el juego giras la rueda con + y − hasta que el texto tenga sentido.',
      examples: [
        { mark: 'step', x: 'Cifrar con 7: L→S, O→V, R→Y. Así "LORO" queda "SVYV".' },
        { mark: 'step', x: 'Descifrar: corre 7 hacia atrás. S→L, V→O, Y→R. Vuelve a ser "LORO".' },
        { mark: 'info', x: 'Al final del abecedario se da la vuelta: con 7, la A cifrada viene de la T.' },
        { mark: 'info', x: 'Los números y signos no cambian, solo las letras. Gira hasta leer palabras en español.' },
      ],
      tip: 'Con corrimiento 7, cada letra cifrada se lee 7 lugares atrás: H es A, V es O.',
    },
    {
      emoji: '☕',
      title: 'Espías en el café',
      text: 'En lugares públicos el peligro es que miren tu pantalla, escuchen tus datos o tomen tu celular desbloqueado. Seguro es tapar, bloquear y hablar bajo. ¡Yo tapo mi PIN hasta con las dos alas!',
      examples: [
        { mark: 'bad', x: 'Alguien se sienta justo detrás tuyo mientras entras al banco en el notebook.', note: 'Te puede mirar por encima del hombro. Cambia de lugar.' },
        { mark: 'bad', x: 'Un desconocido simpático te pide el celular "para una llamada rapidita".', note: 'Con tu celular desbloqueado lee códigos y abre apps.' },
        { mark: 'bad', x: 'Hablar por teléfono en voz alta dando tu RUT y número de tarjeta.', note: 'Todo el café ahora lo sabe.' },
        { mark: 'good', x: 'Tapar el teclado con la mano al poner tu PIN en el cajero.', note: 'Frena a mirones y cámaras.' },
        { mark: 'good', x: 'Bloquear el celular antes de dejarlo en la mesa.', note: 'Bloqueado no le sirve a un curioso.' },
      ],
      tip: 'En público: tapa tu PIN, bloquea el celular, habla bajo y no prestes tu equipo.',
    },
  ],

  // ───────────── NIVEL 3: ¡Su computador tiene 4.827 virus! ─────────────
  w4l3: [
    {
      emoji: '⚠️',
      title: 'El pop-up de los mil virus',
      text: 'Este pop-up tiene 4 señales y una es la dirección de la página: un sitio raro terminado en .top, no la web de ninguna empresa conocida. Las otras 3 están en el texto. ¡Una página web no puede escanear tu computador!',
      examples: [
        { mark: 'bad', x: 'http://alerta-seguridad-pc.support-fix.top', note: 'Dirección rara. Toca también la dirección.' },
        { mark: 'bad', x: '"Su equipo está infectado con 4.827 virus"', note: 'Una página web no puede ver virus en tu equipo.' },
        { mark: 'bad', x: '"Llame AHORA al soporte técnico: +56 2 2900 1234"', note: 'Las empresas reales no te hacen llamar desde un pop-up.' },
        { mark: 'bad', x: '"No apague el computador o perderá todo"', note: 'Amenaza para que no cierres, que es lo sensato.' },
        { mark: 'info', x: 'El "código de error" es puro decorado: no es lo que tocas.' },
      ],
      tip: 'Busca 4: dirección rara, "tiene virus", número para llamar y amenaza de no apagar.',
    },
    {
      emoji: '🧑‍💻',
      title: 'El falso técnico al teléfono',
      text: 'El falso técnico intenta tres cosas: que instales acceso remoto, que entres a tu banco mientras te "guía" y que pagues con tarjetas de regalo. A todo, la respuesta es no y cortar.',
      examples: [
        { mark: 'good', x: '"No voy a instalar nada. Voy a cortar."', note: 'Con acceso remoto vería y haría todo en tu equipo.' },
        { mark: 'good', x: '"Mi banco lo reviso yo, solo, desde la app oficial. Adiós."', note: 'Ni siquiera "solo para mirar el saldo". No le pidas su RUT: corta.' },
        { mark: 'good', x: '"Ningún soporte real cobra con tarjetas de regalo. Corto y bloqueo."', note: 'Pagar con tarjetas de regalo es firma de estafa.' },
        { mark: 'bad', x: '"Le pago la mitad para que me deje tranquilo."', note: 'Pagar confirma que eres buena víctima.' },
      ],
      tip: 'No instales acceso remoto, no entres al banco guiado y no pagues con tarjetas de regalo: corta.',
    },
    {
      emoji: '🧯',
      title: 'Qué hacer ante el pop-up de virus',
      text: 'El pop-up solo es peligroso si le haces caso. El orden: no llamar, cerrar, forzar el cierre si no se va, revisar con tu antivirus y, solo si ya diste algo, avisar al banco y cambiar claves.',
      examples: [
        { mark: 'step', x: 'No llamar al número del pop-up' },
        { mark: 'step', x: 'Cerrar la pestaña o el navegador' },
        { mark: 'step', x: 'Si no cierra, forzar el cierre del navegador' },
        { mark: 'step', x: 'Pasar el antivirus que ya tienes instalado' },
        { mark: 'step', x: 'Si diste acceso o datos, avisar al banco y cambiar claves' },
      ],
      tip: 'No llamar, cerrar, forzar cierre, pasar tu antivirus y, si diste algo, avisar al banco.',
    },
    {
      emoji: '📡',
      title: 'La "compañía" que llama por tu router',
      text: 'Que alguien sepa con qué compañía tienes contrato no prueba que trabaje ahí: es fácil de adivinar. Si te piden instalar acceso remoto, corta y llama tú al número oficial de la compañía.',
      examples: [
        { mark: 'good', x: 'Corto y llamo al número oficial de la compañía para preguntar.', note: 'Verificar por otro canal desarma el pretexto.' },
        { mark: 'bad', x: '"Le creo, tengo contrato con ellos."', note: 'Saber tu compañía no prueba nada.' },
        { mark: 'bad', x: '"Mándeme la app por WhatsApp."', note: 'El canal da lo mismo: instalar acceso remoto es el error.' },
      ],
      tip: 'Si te llaman para instalar algo, corta y llama tú al número oficial.',
    },
  ],

  // ───────────── NIVEL 4: Verifica por otro canal ─────────────
  w4l4: [
    {
      emoji: '👩‍💼',
      title: 'La jefa con número nuevo',
      text: 'La falsa jefa escribe desde un número nuevo, pide un "favor discreto", luego una transferencia y al final te presiona con tu evaluación. Responde verificando por el número de siempre, siguiendo el proceso y reportando.',
      examples: [
        { mark: 'good', x: '"Te llamo al número de siempre para confirmar que eres tú."', note: 'Un canal que ya conoces es la mejor defensa.' },
        { mark: 'good', x: '"Las transferencias siguen el proceso de aprobación normal. Sin eso, no puedo."', note: 'Ni la mitad, ni con un audio: las voces se imitan.' },
        { mark: 'good', x: '"Voy a avisar a TI y a ti por el canal oficial de lo que está pasando."', note: 'Ante la amenaza, reportar protege a todos.' },
        { mark: 'bad', x: '"Perdón, ya transfiero."', note: 'Cediste a la presión emocional.' },
      ],
      tip: 'Número nuevo pidiendo plata: llama al de siempre, sigue el proceso y reporta a TI.',
    },
    {
      emoji: '📋',
      title: 'La encuesta que pesca tus respuestas',
      text: 'Estas encuestas "inocentes" piden las respuestas a tus preguntas de seguridad. Aquí hay 4 señales: dos preguntas de recuperación de cuenta, el pedido de RUT y fecha de nacimiento, y la urgencia. El check azul del nombre no prueba nada.',
      examples: [
        { mark: 'bad', x: '"¿Cómo se llamaba tu primera mascota?"', note: 'Pregunta típica para recuperar cuentas.' },
        { mark: 'bad', x: '"¿En qué calle creciste?"', note: 'Otra pregunta de recuperación disfrazada de juego.' },
        { mark: 'bad', x: '"Escribe tu RUT y fecha de nacimiento para validar tu premio"', note: 'Datos para suplantarte.' },
        { mark: 'bad', x: '"¡Solo los primeros 50 ganan!"', note: 'Urgencia para que respondas sin pensar.' },
        { mark: 'good', x: '"¿Cuál es tu color favorito?"', note: 'Esta no sirve para robar nada: no la toques.' },
      ],
      tip: 'Busca 4: mascota, calle de infancia, RUT con fecha de nacimiento y urgencia.',
    },
    {
      emoji: '🔑',
      title: 'Una clave que ninguna encuesta adivina',
      text: 'Si tu clave usa tu mascota, tu nombre o tu año de nacimiento, una encuesta te la adivina. La clave debe tener 12+ caracteres, al menos 3 palabras al azar separadas por espacio o guion, sin tu nombre ni el de Byte, sin años y que no sea famosa.',
      examples: [
        { mark: 'good', x: 'nube-tenedor-volcan', note: '19 caracteres, 3 palabras al azar, sin nombres ni años.' },
        { mark: 'bad', x: 'firulais1990', note: 'Nombre de mascota más un año: lo primero que adivina un estafador.' },
        { mark: 'bad', x: 'byte-loro-2024', note: 'Tiene el nombre de Byte y un año.' },
        { mark: 'info', x: 'Reglas: 12+ caracteres, 3 palabras, sin tu nombre, sin años como 1990 o 2024, no una clave común.' },
      ],
      tip: 'Usa 3 palabras al azar con guiones, 12+ caracteres, sin nombres ni años.',
    },
    {
      emoji: '📞',
      title: 'La mejor forma de verificar',
      text: 'Verificar de verdad es usar un canal independiente que el estafador no controla: el número que ya tenías o hablar en persona. Responder el mismo correo o llamar al número de su firma es preguntarle al mismo estafador.',
      examples: [
        { mark: 'good', x: 'Contactar a la persona por un canal que ya conocías: su número de siempre o en persona.', note: 'Canal independiente: verificación real.' },
        { mark: 'bad', x: 'Responder al mismo correo: "¿eres tú de verdad?"', note: 'El estafador contesta feliz que sí.' },
        { mark: 'bad', x: 'Llamar al número de la firma del mensaje sospechoso.', note: 'Ese número también lo puso el estafador.' },
        { mark: 'bad', x: 'Mirar si tiene buena ortografía.', note: 'Es pista, pero muchos estafadores escriben perfecto.' },
      ],
      tip: 'Verifica por un canal que ya conocías antes, nunca por uno que viene en el mensaje sospechoso.',
    },
  ],

  // ───────────── NIVEL 5 (JEFE): El Encantador ─────────────
  w4l5: [
    {
      emoji: '🎩',
      title: 'Los cuatro encantos del Encantador',
      text: 'El Encantador usa halago para pasar, autoridad prestada con urgencia, pide prestada tu tarjeta y clave, y al final una "encuesta" con tus datos. Simpatía sí; protocolo siempre.',
      examples: [
        { mark: 'good', x: '"Las visitas se registran en recepción y alguien de TI te acompaña."', note: 'Simpático y firme frente al halago.' },
        { mark: 'good', x: '"Perfecto, llamo a don Patricio ahora para confirmarlo."', note: 'Verifica con quien supuestamente autorizó. Una foto de credencial se falsifica.' },
        { mark: 'good', x: '"Mi tarjeta y mi clave son personales. No se prestan, ni por café."', note: 'Ni "solo la tarjeta": entra como si fueras tú.' },
        { mark: 'good', x: '"No, gracias. Y voy a reportar esta visita a seguridad."', note: 'No des nombre, RUT, cargo ni correo. Reporta.' },
        { mark: 'bad', x: '"Bueno, si don Patricio dijo... pasa rápido."', note: 'Autoridad prestada + urgencia sin verificar.' },
      ],
      tip: 'Visitas por recepción, verifica con el jefe nombrado, no prestes tarjeta ni clave y reporta.',
    },
    {
      emoji: '📧',
      title: 'El correo del falso Soporte TI',
      text: 'Este correo tiene 5 señales y una es el remitente: megatienda-cl.help no es el dominio de tu empresa. Las otras 4 están en el texto: saludo genérico, pedir tu contraseña, plazo con amenaza y un adjunto .exe.',
      examples: [
        { mark: 'bad', x: 'soporte-ti@megatienda-cl.help', note: 'Dominio falso. Toca el remitente.' },
        { mark: 'bad', x: '"estimado usuario"', note: 'Tu TI sabe cómo te llamas.' },
        { mark: 'bad', x: '"debe confirmar su usuario y contraseña"', note: 'TI nunca te pide tu contraseña.' },
        { mark: 'bad', x: '"Quienes no lo hagan antes de las 17:00 perderán el acceso"', note: 'Plazo corto con amenaza.' },
        { mark: 'bad', x: 'ActualizadorSeguro.exe', note: 'Un .exe adjunto que no pediste puede instalar programas maliciosos.' },
      ],
      tip: 'Busca 5: dominio falso, saludo genérico, pedir contraseña, plazo con amenaza y adjunto .exe.',
    },
    {
      emoji: '⚡',
      title: 'Ronda relámpago: seguro o manipulación',
      text: 'Es seguro si tú iniciaste el contacto por el canal oficial, si verificas con un número que ya tenías o si el riesgo es mínimo. Es manipulación si llega sin aviso, regala cosas raras, mete miedo o pide tu tarjeta.',
      examples: [
        { mark: 'good', x: 'Mesa de ayuda te pide reiniciar después de que TÚ abriste un ticket.', note: 'Tú iniciaste el contacto y no piden claves.' },
        { mark: 'good', x: 'Verificas el cambio de cuenta de un proveedor llamando al número que ya tenías.', note: 'Canal que el estafador no controla. Prestar un lápiz a un compañero también es seguro.' },
        { mark: 'bad', x: '"Técnico" con chaleco reflectante que quiere revisar el Wi-Fi sin aviso.', note: 'Un chaleco no es credencial.' },
        { mark: 'bad', x: 'Pendrive de "regalo" por correo postal, o un desconocido en el cajero que pide tu tarjeta.', note: 'Anzuelo físico; nunca entregues tu tarjeta.' },
        { mark: 'bad', x: '"Soy de la policía, su hijo está detenido, deposite ya y no cuelgue."', note: 'Autoridad + miedo + no cortar.' },
      ],
      tip: 'Si lo iniciaste tú o verificas con un número conocido, es seguro. Sin aviso, miedo o regalos raros: no.',
    },
    {
      emoji: '🎚️',
      title: 'Las tres palancas del Encantador',
      text: 'Autoridad: usa un cargo o un jefe para que obedezcas. Urgencia: te quita tiempo con plazos o amenazas de costo. Simpatía: halagos o regalos para que te cueste decir que no.',
      examples: [
        { mark: 'info', x: 'Autoridad: "El gerente general me pidió esto personalmente."', note: 'También: "Soy inspector de la municipalidad, abra la bodega."' },
        { mark: 'info', x: 'Urgencia: "Tienes 10 minutos o se cae todo el sistema."', note: 'También: "Si no pagas hoy, mañana cuesta el triple."' },
        { mark: 'info', x: 'Simpatía: "Qué buena onda eres, se nota que sabes ayudar."', note: 'También: "Te traje un café, ¿me haces un favorcito?"' },
      ],
      tip: 'Cargo o jefe = autoridad. Plazo o costo = urgencia. Halago o regalo = simpatía.',
    },
    {
      emoji: '🏦',
      title: 'El proveedor que cambia de cuenta',
      text: 'Los cambios de cuenta bancaria de un proveedor son una estafa favorita contra empresas. Un logo se copia en segundos y su correo es suyo. Confirma llamando al número que ya estaba registrado, no al del correo.',
      examples: [
        { mark: 'good', x: 'Confirmar el cambio llamando al proveedor al número ya registrado, no al del correo.', note: 'Canal conocido e independiente.' },
        { mark: 'bad', x: 'Pagar a la nueva cuenta porque la factura trae logo.', note: 'Un logo no prueba nada.' },
        { mark: 'bad', x: 'Responder su correo pidiendo que confirme la cuenta.', note: 'Confirmará encantado la cuenta falsa.' },
        { mark: 'bad', x: 'Pagar la mitad a cada cuenta para ir a la segura.', note: 'Es ir a la segura de perder la mitad.' },
      ],
      tip: 'Un cambio de cuenta bancaria se confirma siempre al número que ya tenías registrado.',
    },
  ],
};

export default lessons;

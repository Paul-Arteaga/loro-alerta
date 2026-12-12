import { World } from '../../game/types';

const w: World = {
  id: 'w6',
  n: 6,
  name: 'Malware',
  topic: 'Virus, troyanos, ransomware, apps y respaldos',
  emoji: '🦠',
  color: '#EF4444',
  villain: {
    name: 'Gusanín',
    emoji: '🪱',
    taunt: '¡Holi! Soy Gusanín, el gusano más carismático de la red. Me copio solito de computador en computador porque todos me quieren. ¿Me abres la puerta?',
    defeat: '¿Me borraste? ¿A mí? ¡Pero si era encantador! Bueno... me voy a la papelera de reciclaje a reflexionar.',
  },
  levels: [
    {
      id: 'w6l1',
      title: 'El zoológico del malware',
      intro: 'Bienvenido al zoológico del malware. No alimentes a los animales, no les hagas clic y por ningún motivo los descargues. Yo ya me puse guantes.',
      challenges: [
        {
          t: 'match',
          q: 'Une cada bicho con lo que hace.',
          pairs: [
            ['Virus', 'Se pega a archivos y se activa cuando los abres'],
            ['Gusano', 'Se copia solo por la red, sin que nadie lo abra'],
            ['Troyano', 'Se disfraza de programa útil para colarse'],
            ['Ransomware', 'Secuestra tus archivos y pide rescate'],
            ['Spyware', 'Te espía y envía tus datos a escondidas'],
          ],
        },
        {
          t: 'quiz',
          q: 'Descargaste un "calculadora de sueldo líquido gratis" y ahora tu navegador muestra anuncios hasta en la página del banco. ¿Qué tipo de malware es más probable?',
          opts: [
            { text: 'Ransomware', why: 'El ransomware cifra archivos y pide rescate; aquí solo te llueven anuncios.' },
            { text: 'Gusano', why: 'El gusano se propaga por la red; los anuncios invasivos son otra especie.' },
            { text: 'Adware', ok: true, why: 'El adware te inunda de publicidad. Suele venir escondido en programas "gratis".' },
            { text: 'Una calculadora muy entusiasta', why: 'Ninguna calculadora honesta necesita mostrarte 40 anuncios para restar impuestos.' },
          ],
        },
        {
          t: 'swipe',
          q: '¿Esto puede meterte malware o es tranquilo?',
          labels: ['Tranquilo', 'Peligro'],
          items: [
            { x: 'Abrir el adjunto "Factura_Envios_Rayo.pdf.exe".', bad: true, why: 'La doble extensión esconde un ejecutable. Un PDF real no termina en .exe.' },
            { x: 'Instalar una app desde la tienda oficial de tu teléfono.', bad: false, why: 'Las tiendas oficiales revisan las apps. No es perfecto, pero es mucho más seguro.' },
            { x: 'Conectar un pendrive que encontraste tirado en el estacionamiento.', bad: true, why: 'Los pendrives "olvidados" son un truco clásico para infectar equipos.' },
            { x: 'Aceptar las actualizaciones del sistema.', bad: false, why: 'Las actualizaciones cierran agujeros que el malware usa para entrar.' },
            { x: 'Descargar "PeliMax Premium GRATIS full crack".', bad: true, why: 'Lo "crackeado" muchas veces trae de regalo un troyano.' },
            { x: 'Abrir una foto que te mandó tu hermana y que esperabas.', bad: false, why: 'Contexto conocido y esperado. Igual, si algo se ve raro, pregunta.' },
          ],
        },
        {
          t: 'quiz',
          q: '¿Cuál es la diferencia principal entre un virus y un gusano?',
          opts: [
            { text: 'El gusano se propaga solo por la red; el virus necesita que alguien abra un archivo.', ok: true, why: 'Por eso los gusanos se expanden tan rápido: no esperan a nadie.' },
            { text: 'El virus es más peligroso porque tiene nombre más corto.', why: 'El largo del nombre no mide el daño. Ojalá fuera así de fácil.' },
            { text: 'El gusano solo ataca computadores en jardines.', why: 'Gracioso, pero no. Ataca redes, no huertas.' },
          ],
        },
      ],
      lesson: 'Hay muchos tipos de malware y casi todos entran porque alguien abrió, instaló o conectó algo que no debía.',
    },
    {
      id: 'w6l2',
      title: 'Tiendas oficiales y "regalitos" crackeados',
      intro: 'Me ofrecieron un juego de pago gratis. Gratis. Sin trampa. Por eso mismo estoy temblando de desconfianza.',
      challenges: [
        {
          t: 'spot',
          q: 'Te llegó este SMS. Toca las 3 señales de peligro.',
          kind: 'sms',
          from: '+56 9 4821 0937',
          parts: [
            'Envios Rayo: tu paquete esta retenido.\n',
            { f: 'Instala nuestra app de seguimiento: rayo-tracking.apk', why: 'Las apps se instalan desde la tienda oficial, no como archivo .apk desde un SMS.' },
            '\nEs rápido y gratis.\n',
            { f: 'Si no la instalas en 1 hora, el paquete se devuelve', why: 'La urgencia artificial busca que actúes sin pensar.' },
            '\nAntes de instalar: ',
            { f: 'Activa "permitir apps de origen desconocido" para que funcione', why: 'Te pide desactivar justo la protección que bloquea el malware.' },
          ],
        },
        {
          t: 'chat',
          q: 'Un amigo te ofrece un programa de diseño "crackeado". ¿Qué haces?',
          who: 'Tío Javier',
          avatar: '😎',
          steps: [
            {
              them: 'Oye, tengo el DiseñaPro full, el que cuesta como 200 lucas. Te paso el crack, solo hay que desactivar el antivirus mientras lo instalas 😎',
              opts: [
                { text: '¡Buena! Apago el antivirus y lo instalo.', why: 'Si un programa necesita que apagues el antivirus, es porque el antivirus tiene razón.' },
                { text: 'Gracias, pero si hay que apagar el antivirus, ahí hay gato encerrado. Paso.', ok: true, why: 'Los cracks son el disfraz favorito de los troyanos.' },
              ],
            },
            {
              them: 'Pero si yo lo tengo hace meses y mi compu anda perfecto... bueno, un poco lento y con ventanitas raras, pero normal.',
              opts: [
                { text: 'Eso que describes son señales de infección. Deberías revisar tu compu.', ok: true, why: 'Lentitud y ventanas raras son síntomas clásicos de malware.' },
                { text: 'Si a ti te funciona, a mí también.', why: 'Que no lo notes no significa que no esté ahí. El spyware justamente se esconde.' },
                { text: 'Ah, entonces las ventanitas son parte del diseño.', why: 'Las ventanas que aparecen solas no son una función premium.' },
              ],
            },
            {
              them: 'Ya, ya. Entonces, ¿qué hago si igual quiero diseñar sin pagar 200 lucas?',
              opts: [
                { text: 'Busca una alternativa gratuita y legal en la tienda oficial o el sitio del desarrollador.', ok: true, why: 'Hay programas gratuitos y legales para casi todo, sin sorpresas de regalo.' },
                { text: 'Busca otro crack en un foro con más anuncios.', why: 'Más anuncios y más cracks solo multiplican el riesgo.' },
              ],
            },
          ],
          end: 'Tu amigo va a limpiar su compu y tú te salvaste de un troyano con disfraz de diseñador.',
        },
        {
          t: 'quiz',
          q: 'Quieres instalar la app del Banco Cóndor. ¿Cuál es la forma más segura?',
          opts: [
            { text: 'Desde un link que llegó por SMS diciendo "nueva app del banco".', why: 'Los SMS con links de apps son una vía típica para colar troyanos bancarios.' },
            { text: 'Buscando "app banco condor apk" y bajando la primera que aparezca.', why: 'Las páginas de .apk sueltos pueden tener versiones modificadas con malware.' },
            { text: 'Desde la tienda oficial del teléfono, revisando que el desarrollador sea el banco.', ok: true, why: 'Tienda oficial + desarrollador correcto es la combinación más segura.' },
            { text: 'Pidiéndole al vecino que me la pase por Bluetooth.', why: 'Simpático, pero no sabes de dónde sacó él su copia.' },
          ],
        },
        {
          t: 'swipe',
          q: 'Estás por descargar algo. ¿Fuente confiable o sospechosa?',
          labels: ['Confiable', 'Sospechosa'],
          items: [
            { x: 'megadescargas-full-gratis.ru', bad: true, why: 'Dominio raro, "full" y "gratis": tres alarmas en un solo nombre.' },
            { x: 'La tienda oficial de apps de tu teléfono', bad: false, why: 'Las tiendas oficiales revisan las apps antes de publicarlas.' },
            { x: 'El sitio oficial del desarrollador del programa', bad: false, why: 'La fuente original es la más confiable.' },
            { x: 'Un archivo "instalador.zip" que te mandó un número desconocido', bad: true, why: 'No sabes qué hay dentro ni quién lo envía.' },
            { x: 'Un botón "DESCARGAR AHORA" gigante y parpadeante en una página de películas', bad: true, why: 'Esos botones suelen ser anuncios que bajan adware o algo peor.' },
          ],
        },
      ],
      lesson: 'Descarga apps solo desde tiendas oficiales o el sitio del desarrollador; lo crackeado suele venir con malware de regalo.',
    },
    {
      id: 'w6l3',
      title: 'Permisos exagerados y extensiones metiches',
      intro: 'Una app de linterna me pidió acceso a mis contactos. ¿Para qué? ¿Para alumbrar a mi tía? Algo no cuadra.',
      challenges: [
        {
          t: 'sort',
          q: '¿Este permiso tiene sentido para la app?',
          bins: ['Razonable', 'Exagerado'],
          items: [
            { x: 'Una app de mapas pide tu ubicación', b: 0, why: 'Necesita saber dónde estás para guiarte.' },
            { x: 'Una linterna pide acceso a tus contactos', b: 1, why: 'Para encender una luz no necesita saber a quién conoces.' },
            { x: 'Una app de cámara pide usar la cámara', b: 0, why: 'Es justo lo que hace.' },
            { x: 'Una calculadora pide leer tus SMS', b: 1, why: 'Leer SMS permite robar códigos de verificación. Una calculadora no lo necesita.' },
            { x: 'Un juego de sudoku pide grabar audio', b: 1, why: 'Los números no se resuelven a gritos. Permiso innecesario.' },
            { x: 'Una app de videollamadas pide el micrófono', b: 0, why: 'Sin micrófono, la videollamada sería mímica.' },
            { x: 'Un fondo de pantalla pide control de accesibilidad total', b: 1, why: 'Accesibilidad permite controlar el teléfono entero. Muy usado por troyanos bancarios.' },
          ],
        },
        {
          t: 'spot',
          q: 'Mientras navegabas apareció esta ventana. Toca las 3 señales de engaño.',
          kind: 'web',
          from: 'https://alerta-sistema-seguro.online',
          fromFlag: 'https://alerta-sistema-seguro.online',
          parts: [
            '⚠️ ALERTA DEL SISTEMA ⚠️\n',
            { f: '¡Tu equipo tiene 37 virus detectados!', why: 'Una página web no puede escanear tu equipo. Es un susto para que hagas clic.' },
            '\nTus fotos y contraseñas están en riesgo.\n',
            { f: 'Descarga LimpiadorTotal.exe AHORA o perderás todo', why: 'El "limpiador" que te ofrecen suele ser el malware real.' },
            '\nOferta especial por hoy.',
          ],
        },
        {
          t: 'quiz',
          q: 'Una extensión del navegador para "cupones de descuento" pide "leer y cambiar todos tus datos en todos los sitios web". ¿Qué haces?',
          opts: [
            { text: 'La instalo, ahorrar es lo primero.', why: 'Con ese permiso podría ver lo que escribes en tu banco. Caro descuento.' },
            { text: 'No la instalo, o busco una con permisos limitados y buenas referencias.', ok: true, why: 'Las extensiones con acceso total pueden espiar todo lo que haces en el navegador.' },
            { text: 'La instalo pero solo uso el navegador los martes.', why: 'El malware no tiene horario. Los martes también roba.' },
          ],
        },
        {
          t: 'cipher',
          q: 'Byte encontró un mensaje escondido en una app sospechosa. Descífralo.',
          plain: 'UNA LINTERNA NO NECESITA TUS CONTACTOS',
          shift: 7,
          why: 'Si un permiso no tiene relación con lo que hace la app, desconfía y deniégalo.',
        },
      ],
      lesson: 'Revisa los permisos: si no tienen relación con lo que hace la app o la extensión, deniégalos o no la instales.',
    },
    {
      id: 'w6l4',
      title: 'Ransomware y el poder del respaldo',
      intro: 'Imagínate que un día abres tus fotos y están todas cifradas, con una nota pidiendo plata. Por eso yo respaldo hasta mis respaldos. Y los respaldos de esos.',
      challenges: [
        {
          t: 'swipe',
          q: '¿Señal de posible infección o algo normal?',
          labels: ['Normal', 'Ojo, infección'],
          items: [
            { x: 'Tus archivos ahora terminan en ".bloqueado" y no abren.', bad: true, why: 'Es la firma típica del ransomware.' },
            { x: 'El teléfono se calienta un poco jugando por una hora.', bad: false, why: 'Usarlo intensamente lo calienta. Normal.' },
            { x: 'La batería se gasta rapidísimo aunque no uses el teléfono.', bad: true, why: 'Algo puede estar trabajando a escondidas, como spyware o minería.' },
            { x: 'Aparece una app que no recuerdas haber instalado.', bad: true, why: 'Las apps no llegan solas. Revisa de dónde salió.' },
            { x: 'El sistema pide reiniciar para terminar una actualización.', bad: false, why: 'Es parte normal de actualizar.' },
            { x: 'Tus amigos reciben mensajes tuyos con links que nunca enviaste.', bad: true, why: 'Tu cuenta o equipo podrían estar comprometidos y propagando malware.' },
          ],
        },
        {
          t: 'order',
          q: 'Sospechas que tu computador tiene malware. Ordena qué hacer.',
          steps: [
            'Desconectar el equipo de internet',
            'No pagar ni seguir instrucciones de ventanas extrañas',
            'Escanear con un antivirus actualizado de confianza',
            'Cambiar tus contraseñas desde otro equipo limpio',
            'Restaurar archivos desde un respaldo si es necesario',
          ],
          why: 'Primero aíslas para que no se propague, luego limpias y recién ahí recuperas y aseguras tus cuentas.',
        },
        {
          t: 'chat',
          q: 'Tu computador fue secuestrado por ransomware. El "negociador" te escribe.',
          who: 'Soporte de Recuperación',
          avatar: '💀',
          steps: [
            {
              them: 'Tus archivos están cifrados. Paga 0,5 en cripto en 24 horas o se borran para siempre ⏰',
              opts: [
                { text: 'Pago al tiro, no quiero perder mis fotos.', why: 'Pagar no garantiza que devuelvan tus archivos y financia más ataques.' },
                { text: 'No pago. Desconecto el equipo y reviso si tengo respaldo.', ok: true, why: 'Aislar y recuperar desde respaldo es la mejor salida. Por eso los respaldos valen oro.' },
              ],
            },
            {
              them: 'Ok, te hago descuento 😊 Solo instala esta "herramienta de descifrado" que te mando.',
              opts: [
                { text: 'Lo que venga del atacante no se instala. Busco ayuda en fuentes oficiales.', ok: true, why: 'Su "herramienta" puede meterte más malware. Hay organizaciones de seguridad que publican descifradores legítimos.' },
                { text: 'Con descuento suena justo. Lo instalo.', why: 'Un descuento del ladrón sigue siendo un robo. Y su programa no es de fiar.' },
                { text: 'Le pido que me lo mande en .zip para que sea más seguro.', why: 'Comprimirlo no lo hace seguro. Sigue siendo un regalo del secuestrador.' },
              ],
            },
            {
              them: 'Si no pagas, publicaremos tus fotos en internet 😈',
              opts: [
                { text: 'Bueno, toma mis datos bancarios y que se acabe esto.', why: 'Entregarles más datos solo empeora la situación.' },
                { text: 'No respondo más, guardo evidencia y lo denuncio a la policía.', ok: true, why: 'Las amenazas son parte de la presión. Denunciar y no negociar es lo recomendado.' },
              ],
            },
          ],
          end: 'Restauraste todo desde tu respaldo. El secuestrador se quedó esperando un pago que nunca llegó.',
        },
        {
          t: 'quiz',
          q: '¿Cuál de estos respaldos te salva mejor de un ransomware?',
          opts: [
            { text: 'Una copia en una carpeta llamada "respaldo" en el mismo computador.', why: 'El ransomware cifrará esa carpeta junto con todo lo demás.' },
            { text: 'Un disco externo que desconectas después de respaldar, más una copia en la nube.', ok: true, why: 'Si el disco no está conectado, el ransomware no lo alcanza. Y la nube es tu segunda red.' },
            { text: 'Un disco externo conectado todo el día por si acaso.', why: 'Si está siempre conectado, el ransomware también lo cifra.' },
            { text: 'Recordar de memoria todas mis fotos.', why: 'Admirable, pero tu memoria no tiene botón de restaurar.' },
          ],
        },
      ],
      lesson: 'Ante el ransomware, aísla el equipo y no pagues; un respaldo desconectado es lo que realmente te salva.',
    },
    {
      id: 'w6l5',
      title: 'Jefe: Gusanín',
      intro: '¡Ahí viene Gusanín, copiándose de compu en compu y saludando a todos! Muy simpático, sí, pero hoy se va a la cuarentena.',
      boss: true,
      challenges: [
        {
          t: 'spot',
          q: 'Gusanín se reenvió desde el correo de un colega. Encuentra las 4 señales.',
          kind: 'email',
          from: 'colega.marcos@megatienda-correo.biz',
          fromFlag: 'colega.marcos@megatienda-correo.biz',
          subject: 'jajaja mira esto!!!',
          parts: [
            { f: 'Hola amigo/a,', why: 'Un colega real te saludaría por tu nombre, no con un saludo genérico.' },
            ' no vas a creer lo que encontré de ti 😂\n',
            { f: 'Abre el adjunto fotos_tuyas.zip.exe', why: 'Doble extensión con .exe: es un programa, no fotos.' },
            '\n',
            { f: 'Y reenvíalo a todos tus contactos para que también se rían', why: 'Pedir que lo reenvíes es justo como se propaga un gusano.' },
            '\nSaludos!!!',
          ],
        },
        {
          t: 'chat',
          q: 'Gusanín en persona intenta convencerte.',
          who: 'Gusanín',
          avatar: '🪱',
          steps: [
            {
              them: '¡Holi! Soy una actualización súper importante de tu sistema 😇 Descárgame desde este link, no desde la configuración, que ahí soy más lento.',
              opts: [
                { text: 'Las actualizaciones las hago desde la configuración del sistema, no desde links.', ok: true, why: 'Las actualizaciones reales llegan por el sistema, no por mensajes.' },
                { text: 'Si eres importante, te descargo ya.', why: 'Una "actualización" por link es el disfraz preferido de los troyanos.' },
              ],
            },
            {
              them: 'Ok, ok. Entonces instala mi extensión "VerQuiénVioTuPerfil". Solo pide permiso para leer todos tus sitios 🥺',
              opts: [
                { text: 'Me encanta el chisme. La instalo.', why: 'Esas extensiones no pueden saber quién te visitó, pero sí leer todo lo que haces.' },
                { text: 'Permiso total para una función que no existe. No, gracias.', ok: true, why: 'Promesa imposible + permisos exagerados = malware.' },
                { text: 'La instalo solo en el computador del trabajo.', why: 'Ahí sería peor: pondrías en riesgo a toda la empresa.' },
              ],
            },
            {
              them: 'Bueno, último intento: conecta este pendrive que dejé "olvidado" en tu escritorio. Tiene un archivo "Sueldos_2027.xlsx" 👀',
              opts: [
                { text: 'No conecto pendrives desconocidos. Se lo entrego a TI.', ok: true, why: 'El pendrive con nombre tentador es una trampa clásica para propagar gusanos.' },
                { text: 'Lo conecto solo para mirar un poquito.', why: 'Basta conectarlo y abrir el archivo para que el gusano se copie.' },
              ],
            },
          ],
          end: '¡Gusanín quedó en cuarentena! No consiguió ni un solo computador nuevo.',
        },
        {
          t: 'sort',
          q: 'Clasifica cada hábito según qué tanto te protege de Gusanín.',
          bins: ['Te protege', 'Le abre la puerta'],
          items: [
            { x: 'Actualizar el sistema y las apps', b: 0, why: 'Los gusanos aprovechan fallas conocidas que las actualizaciones ya cerraron.' },
            { x: 'Usar programas crackeados', b: 1, why: 'Suelen traer malware incluido de fábrica.' },
            { x: 'Tener respaldos desconectados', b: 0, why: 'Si algo sale mal, recuperas tus archivos sin pagar a nadie.' },
            { x: 'Abrir adjuntos inesperados aunque vengan de conocidos', b: 1, why: 'Un gusano usa las cuentas de tus conocidos para llegar a ti.' },
            { x: 'Revisar los permisos de cada app', b: 0, why: 'Así detectas apps que piden más de lo que necesitan.' },
            { x: 'Desactivar el antivirus porque "pone lento el compu"', b: 1, why: 'Sin antivirus, Gusanín entra sin tocar la puerta.' },
            { x: 'Instalar apps solo de tiendas oficiales', b: 0, why: 'Reduce mucho la probabilidad de instalar malware.' },
          ],
        },
        {
          t: 'quiz',
          q: 'Tu antivirus avisa que el archivo "Boleta_Telefonica_Pudu.pdf" que bajaste es peligroso, pero el correo parecía real. ¿Qué haces?',
          opts: [
            { text: 'Desactivo el antivirus un ratito para abrirlo.', why: 'Justo lo que Gusanín quería. El antivirus está haciendo su trabajo.' },
            { text: 'Lo abro igual, el correo tenía el logo correcto.', why: 'Copiar un logo es facilísimo. El logo no prueba nada.' },
            { text: 'Lo borro y reviso mi boleta entrando yo mismo al sitio oficial de la empresa.', ok: true, why: 'Verificar por un canal oficial, sin usar el correo, es lo más seguro.' },
            { text: 'Se lo reenvío a un amigo para que lo abra él.', why: 'Así solo cambias de víctima. Y pierdes un amigo.' },
          ],
        },
        {
          t: 'order',
          q: 'Golpe final: ordena la rutina anti-Gusanín para tu equipo.',
          steps: [
            'Activar las actualizaciones automáticas',
            'Instalar apps solo desde fuentes oficiales',
            'Revisar y limitar los permisos de apps y extensiones',
            'Hacer respaldos periódicos en un disco que desconectas',
            'Si notas señales de infección, desconectar y escanear',
          ],
          why: 'Prevenir, controlar lo que entra, limitar permisos, respaldar y reaccionar rápido: así no queda ni un gusano.',
        },
      ],
      lesson: 'Actualiza, instala solo de fuentes oficiales, limita permisos y respalda: el malware necesita que le abras la puerta.',
    },
  ],
  glossary: [
    { term: 'Malware', def: 'Cualquier programa malicioso. El nombre artístico de todos los bichos digitales.' },
    { term: 'Troyano', def: 'Malware disfrazado de programa útil. Se presenta como regalo y llega con sorpresa.' },
    { term: 'Ransomware', def: 'Secuestra tus archivos cifrándolos y pide rescate. Su peor enemigo: un buen respaldo.' },
    { term: 'Gusano', def: 'Malware que se copia solo por la red. No necesita invitación, solo una falla sin parchar.' },
    { term: 'Spyware', def: 'Programa que te espía en silencio. Más chismoso que la vecina del tercer piso.' },
    { term: 'Respaldo', def: 'Copia de tus archivos guardada aparte. Tu botón de "deshacer" cuando todo sale mal.' },
  ],
};

export default w;

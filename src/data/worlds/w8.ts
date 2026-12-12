import { World } from '../../game/types';

const w: World = {
  id: 'w8',
  n: 8,
  name: 'Cifrado y defensa final',
  topic: 'Cifrado, hashes, 2FA, respaldos y qué hacer si te hackean',
  emoji: '🛡️',
  color: '#64748B',
  villain: {
    name: 'Don Clic Supremo',
    emoji: '👑',
    taunt:
      '¡Ja! He vuelto, más supremo que nunca. Correos falsos, SMS, llamadas, Wi-Fi trucho y virus… ¡ahora todo en un combo agrandado! ¿Haces clic o haces clic?',
    defeat:
      '¡Imposible! Claves largas, 2FA, respaldos y cero clics… Me retiro a vender enciclopedias. ¡Por correo postal, que ahí nadie revisa el remitente!',
  },
  levels: [
    {
      id: 'w8l1',
      title: 'César y sus mensajes secretos',
      intro:
        'Byte encontró una nota con letras revueltas y ya llamó a la policía, a los bomberos y a su mamá. Tranquilo: es solo cifrado César.',
      challenges: [
        {
          t: 'cipher',
          q: 'Byte interceptó una nota de Julio, un loro romano. Gira la rueda para descifrarla.',
          plain: 'LLEGUE, VI Y PEDI GALLETAS',
          shift: 3,
          why: 'César corría cada letra 3 lugares en el alfabeto. Genial hace 2000 años; hoy un computador lo rompe antes de que pestañees.',
        },
        {
          t: 'quiz',
          q: '¿Por qué hoy nadie protege su cuenta del banco con cifrado César?',
          opts: [
            {
              text: 'Porque está en latín y nadie lo entiende',
              why: 'César funciona con cualquier idioma. El problema es otro.',
            },
            {
              text: 'Porque solo hay 25 desplazamientos posibles: se prueban todos en segundos',
              ok: true,
              why: 'Con tan pocas llaves, probarlas todas es trivial. Los cifrados modernos tienen más llaves que granos de arena en el planeta.',
            },
            {
              text: 'Porque es tan difícil que ni el que recibe el mensaje puede leerlo',
              why: 'Al contrario: es tan fácil que cualquiera lo lee.',
            },
            {
              text: 'Porque Julio César cobra derechos de autor',
              why: 'Buen intento, pero sus abogados se jubilaron hace un par de milenios.',
            },
          ],
        },
        {
          t: 'cipher',
          q: 'Ahora con una llave distinta. Encuentra el desplazamiento correcto.',
          plain: 'LA LLAVE MODERNA TIENE MIL DIENTES',
          shift: 7,
          why: 'Los cifrados modernos usan llaves tan largas que probarlas todas tomaría más que la edad del universo. Más dientes que un tiburón con frenillos.',
        },
        {
          t: 'swipe',
          q: '¿Esto viaja protegido o a la vista de cualquiera?',
          labels: ['Protegido', 'A la vista'],
          items: [
            { x: 'Pagar en una página con https y candado', bad: false, why: 'HTTPS cifra lo que envías entre tu navegador y el sitio.' },
            { x: 'Escribir tu clave en un formulario http:// sin candado', bad: true, why: 'Sin HTTPS, tu clave viaja como postal: la puede leer cualquiera en el camino.' },
            { x: 'Chat con cifrado de extremo a extremo', bad: false, why: 'Solo tú y tu contacto tienen las llaves para leerlo.' },
            { x: 'Tu clave en un post-it pegado al monitor', bad: true, why: 'El cifrado más avanzado no sirve si la clave está a la vista de la oficina entera.' },
            { x: 'Un mensaje “secreto” en César mandado por correo', bad: true, why: 'Se descifra en segundos. Es un juego, no una protección.' },
            { x: 'Notebook con disco cifrado y clave al encender', bad: false, why: 'Si te lo roban, sin la clave los archivos son puro enredo.' },
            { x: 'Mandarle tu clave por correo a “soporte”', bad: true, why: 'El correo deja copias por todos lados, y ningún soporte serio la pide.' },
          ],
        },
      ],
      lesson:
        'Cifrar es revolver un mensaje para que solo quien tiene la llave lo lea. César es un buen juego, pero hoy se usan cifrados modernos con llaves enormes (como el candado HTTPS).',
    },
    {
      id: 'w8l2',
      title: 'Extremo a extremo y huellas',
      intro:
        'Byte quiere saber si el cartero lee sus cartas de amor a la calculadora. Con cifrado de extremo a extremo, ni el cartero ni la empresa pueden.',
      challenges: [
        {
          t: 'quiz',
          q: 'Tu app de mensajes Charla tiene cifrado de extremo a extremo. ¿Quién puede leer tus mensajes?',
          opts: [
            {
              text: 'Tú, tu contacto y los empleados de Charla cuando se aburren',
              why: 'Con extremo a extremo, la empresa solo transporta el mensaje cifrado: no tiene la llave.',
            },
            {
              text: 'Cualquiera conectado al mismo Wi-Fi',
              why: 'En el Wi-Fi solo se ve un enredo cifrado. Sin llave, no hay lectura.',
            },
            {
              text: 'Nadie, ni siquiera tú: por eso se llama “extremo”',
              why: 'Tan extremo no es: tú y tu contacto sí lo leen.',
            },
            {
              text: 'Solo tú y la persona con quien hablas',
              ok: true,
              why: 'Las llaves viven solo en los dos teléfonos. Ojo: si alguien desbloquea tu celular, lo lee igual.',
            },
          ],
        },
        {
          t: 'spot',
          q: 'PeliMax te “ayuda” a recuperar tu clave. Toca las 3 señales de que guarda mal tus datos.',
          kind: 'email',
          from: 'no-responder@pelimax.cl',
          subject: 'Recuperación de contraseña',
          parts: [
            'Hola, Camila:\nRecibimos tu solicitud para recuperar tu cuenta.\n',
            { f: 'Tu contraseña actual es: Gatito2024', why: 'Si pueden mostrártela, la guardan en texto plano o reversible. Un sitio serio guarda solo un hash y te manda un enlace para crear una nueva.' },
            '\n',
            { f: 'Por tu comodidad, también te la enviamos por SMS al +56 9 1111 2222', why: 'Mandar la clave por SMS o correo la deja copiada en más lugares.' },
            '\n',
            { f: 'Te recomendamos no cambiarla: ¡es muy bonita!', why: 'Si tu clave viajó a la vista, lo correcto es cambiarla, no enmarcarla.' },
            '\nGracias por preferir PeliMax. ¡Buenas películas! 🍿',
          ],
        },
        {
          t: 'match',
          q: 'Une cada concepto con su definición.',
          pairs: [
            ['Cifrado', 'Revuelve el mensaje; con la llave correcta se vuelve a leer'],
            ['Hash', 'Huella de largo fijo: si cambia una coma del archivo, cambia toda la huella'],
            ['Extremo a extremo', 'Solo quien envía y quien recibe tienen las llaves'],
            ['Texto plano', 'Tal cual, legible para cualquiera que lo vea'],
            ['Llave', 'El secreto que permite cifrar y descifrar'],
          ],
        },
        {
          t: 'cipher',
          q: 'Byte dejó una pista sobre los hashes. Descífrala.',
          plain: 'LA HUELLA NO TIENE REVERSA',
          shift: 13,
          why: 'Un hash es de una sola vía: de la clave sale la huella, pero de la huella no sale la clave. Por eso los sitios deben guardar hashes, no tu clave.',
        },
      ],
      lesson:
        'El cifrado de extremo a extremo deja los mensajes solo entre tú y tu contacto. Un hash es la huella de un dato: sirve para comprobar sin guardar la clave real.',
    },
    {
      id: 'w8l3',
      title: 'Doble candado: 2FA y llaves',
      intro:
        'Byte le puso dos candados a su jaula: uno con clave y otro con huella de pata. Exagerado, sí. Hackeado, nunca.',
      challenges: [
        {
          t: 'sort',
          q: '¿Qué tipo de factor de verificación es cada cosa?',
          bins: ['Algo que sabes', 'Algo que tienes', 'Algo que eres'],
          items: [
            { x: 'Tu contraseña', b: 0, why: 'Vive en tu cabeza (y ojalá en un gestor, no en un post-it).' },
            { x: 'App autenticadora en tu celular', b: 1, why: 'Necesitas tener el teléfono en la mano para ver el código.' },
            { x: 'Tu huella digital', b: 2, why: 'Es parte de ti. Literalmente.' },
            { x: 'Llave de seguridad USB', b: 1, why: 'Un objeto físico que tienes que conectar o acercar.' },
            { x: 'Tu PIN de 6 dígitos', b: 0, why: 'Es un dato que memorizas.' },
            { x: 'Reconocimiento de tu cara', b: 2, why: 'Tu cara es tuya, aunque sea lunes por la mañana.' },
            { x: 'Respuesta a “¿Cuál es tu comida favorita?”', b: 0, why: 'Es algo que sabes… y que quizás publicaste. Factor débil.' },
          ],
        },
        {
          t: 'quiz',
          q: '¿Qué segundo factor resiste mejor una página falsa idéntica a la de Banco Cóndor?',
          opts: [
            {
              text: 'Un código por SMS',
              why: 'Es mejor que nada, pero te lo pueden pedir por teléfono o robar duplicando tu chip.',
            },
            {
              text: 'Una pregunta secreta sobre tu comida favorita',
              why: 'Si alguna vez publicaste tu plato favorito, ya no es secreta.',
            },
            {
              text: 'Una llave de seguridad física (USB o NFC)',
              ok: true,
              why: 'La llave revisa el dominio real del sitio: en una página clon simplemente no funciona.',
            },
            {
              text: 'Ninguno: mejor una clave más corta para recordarla bien',
              why: 'Clave corta y sin segundo factor es dejar la puerta abierta con alfombra de bienvenida.',
            },
          ],
        },
        {
          t: 'chat',
          q: 'Un “soporte” te escribe por tu correo. Protege tu segundo factor.',
          who: 'Soporte Correo Pingüino',
          avatar: '🐧',
          steps: [
            {
              them: 'Hola 👋 Detectamos actividad rara en tu cuenta. Te enviamos un código de 6 dígitos por SMS para verificar que eres tú. ¿Nos lo dictas?',
              opts: [
                { text: 'Claro: 482913', why: 'Ese código era la llave de tu cuenta. Se la acabas de entregar.' },
                { text: 'Te doy solo los primeros 3 números', why: 'A medias igual ayuda: y después te pedirán los otros 3.' },
                { text: 'Ese código es para entrar yo, no para dárselo a nadie. No lo comparto', ok: true, why: 'Nadie legítimo te pide un código de verificación. Nadie.' },
              ],
            },
            {
              them: 'Entendemos tu desconfianza 😊 Somos oficiales: tenemos tu nombre y tu correo. Si no nos das el código, borramos tu cuenta en 10 minutos ⏰',
              opts: [
                { text: 'Saber mi nombre no prueba nada. Lo reviso yo desde la app oficial', ok: true, why: 'Tu nombre y correo se consiguen fácil. Y la amenaza con reloj es urgencia falsa.' },
                { text: 'Bueno, si tienen mi nombre deben ser reales', why: 'Tu nombre está en cualquier correo que hayas enviado. No es prueba de nada.' },
              ],
            },
            {
              them: 'Ok. Entonces solo aprueba la notificación que te va a llegar: “Inicio de sesión desde otro país”. Es una prueba 🙏',
              opts: [
                { text: 'La apruebo, total es una prueba', why: 'Aprobar esa notificación es abrirle la puerta al ladrón con tu propio dedo.' },
                { text: 'La rechazo, cambio mi clave y cierro las sesiones abiertas', ok: true, why: 'Si te llega un aviso de inicio que no hiciste, alguien tiene tu clave: cámbiala.' },
              ],
            },
          ],
          end: 'El “soporte” se quedó sin señal. Byte celebra: tu segundo factor sigue siendo SOLO tuyo.',
        },
        {
          t: 'order',
          q: 'Vas a activar la verificación en dos pasos con una app autenticadora. Ordena los pasos.',
          steps: [
            'Entra a Seguridad en la configuración de tu cuenta',
            'Elige “Verificación en dos pasos”',
            'Escanea el código QR con la app autenticadora',
            'Escribe el código de 6 dígitos para confirmar',
            'Guarda los códigos de respaldo en un lugar seguro',
          ],
          why: 'Vinculas la app con el QR, confirmas que funciona y guardas los códigos de respaldo por si pierdes el teléfono.',
        },
      ],
      lesson:
        'La verificación en dos pasos (2FA) suma algo que tienes a algo que sabes. El código es solo tuyo: nadie legítimo te lo pide. Las llaves de seguridad son las más difíciles de engañar.',
    },
    {
      id: 'w8l4',
      title: 'Plan B: respaldos, actualizaciones y emergencias',
      intro:
        'El computador de Byte se reinició solo y él ya redactó su testamento. Con respaldos y un plan no hay drama… bueno, menos drama.',
      challenges: [
        {
          t: 'quiz',
          q: '¿Qué significa la regla de respaldo 3-2-1?',
          opts: [
            {
              text: '3 contraseñas, 2 correos y 1 loro vigilando',
              why: 'Byte agradece el puesto, pero no es eso.',
            },
            {
              text: 'Respaldar 3 veces al año, 2 archivos, en 1 pendrive',
              why: 'Muy poco y en un solo lugar: si el pendrive se pierde, adiós todo.',
            },
            {
              text: '3 copias en el mismo disco, para que estén juntitas',
              why: 'Si ese disco muere, mueren las 3 juntitas también.',
            },
            {
              text: '3 copias de tus datos, en 2 tipos de almacenamiento distintos, y 1 fuera de casa o en la nube',
              ok: true,
              why: 'Así sobrevives a un disco roto, a un robo o a un virus que secuestra archivos.',
            },
          ],
        },
        {
          t: 'cipher',
          q: 'Byte cifró su consejo favorito para que no lo lea Don Clic. Descífralo.',
          plain: 'ACTUALIZA HOY, NO MANANA',
          shift: 4,
          why: 'Las actualizaciones tapan agujeros de seguridad que los atacantes ya conocen. Postergarlas es dejar la puerta abierta “hasta mañana”.',
        },
        {
          t: 'order',
          q: '¡Alguien entró a tu correo! ¿Qué haces, en orden?',
          steps: [
            'Cambia la contraseña desde un dispositivo seguro',
            'Cierra todas las sesiones abiertas',
            'Activa la verificación en dos pasos',
            'Revisa reenvíos automáticos y apps conectadas',
            'Avisa a tus contactos que no abran mensajes raros tuyos',
          ],
          why: 'Primero recuperas el control (clave y sesiones), luego refuerzas (2FA), revisas qué dejó el intruso y avisas para cortar la cadena.',
        },
        {
          t: 'sort',
          q: 'Principio de mínimo privilegio: ¿qué acceso le das a cada uno?',
          bins: ['Acceso completo', 'Acceso limitado', 'Ningún acceso'],
          items: [
            { x: 'Tú, a tu propia cuenta del banco', b: 0, why: 'Es tuya. Eso sí, con 2FA.' },
            { x: 'Tu sobrino que viene a jugar al computador', b: 1, why: 'Una cuenta de invitado basta para jugar, sin tocar tus archivos.' },
            { x: 'La contadora, a la carpeta de boletas de tu pyme', b: 1, why: 'Solo necesita esa carpeta, no tus fotos ni tu correo.' },
            { x: 'Un “técnico” que te llamó sin que lo pidieras y quiere acceso remoto', b: 2, why: 'Si tú no lo llamaste, no entra. Ni un poquito.' },
            { x: 'App de linterna que pide tus contactos', b: 2, why: 'No los necesita para alumbrar. Permiso negado.' },
            { x: 'Practicante nuevo, a la planilla de sueldos de todos', b: 2, why: 'No es parte de su trabajo: datos sensibles solo para quien los necesita.' },
          ],
        },
      ],
      lesson:
        'Respalda con la regla 3-2-1, actualiza apenas puedas y da a cada persona o app solo el acceso que necesita. Si te hackean: cambia la clave, cierra sesiones, activa 2FA, revisa y avisa.',
    },
    {
      id: 'w8l5',
      title: 'Jefe final: Don Clic Supremo',
      boss: true,
      intro:
        'Don Clic volvió con capa, corona y un botón gigante que dice “NO HAGAS CLIC”. Usa todo lo que aprendiste: Byte cuenta contigo (y con sus 14 planes de escape).',
      challenges: [
        {
          t: 'spot',
          q: 'Don Clic Supremo te manda su obra maestra. Toca las 5 señales.',
          kind: 'email',
          from: 'seguridad@bancocondor-alertas.top',
          fromFlag: 'seguridad@bancocondor-alertas.top',
          subject: '⚠️ URGENTE: Su cuenta sera suspendida',
          parts: [
            { f: 'Estimado usuario:', why: 'Saludo genérico: tu banco sabe cómo te llamas.' },
            '\nDetectamos movimientos inusuales en su cuenta.\n',
            { f: 'Si no verifica en 1 hora, su cuenta sera suspendida para sienpre', why: 'Urgencia falsa y errores de ortografía (“sienpre”, “sera” sin tilde).' },
            '.\nPara evitarlo, descargue y abra el archivo adjunto:\n',
            { f: 'Verificacion_Cuenta.exe', why: 'Un .exe es un programa. Ningún banco manda programas por correo: es malware.' },
            '\nO ingrese su clave y su clave dinámica aquí: ',
            { f: 'bancocondor.cl.verifica-ya.top', why: 'El dominio real es lo último antes de la primera barra: verifica-ya.top, no bancocondor.cl.' },
            '\nAtentamente,\nDepartamento de Seguridad',
          ],
        },
        {
          t: 'chat',
          q: 'Te llama un “técnico”. Es Don Clic Supremo con voz de telefonista. Resiste.',
          who: 'Técnico Telefónica Pudú',
          avatar: '🧰',
          steps: [
            {
              them: 'Buenas tardes, le llamo de Telefónica Pudú. Su router está infectado y su Wi-Fi está mandando virus a todo el edificio 😱',
              opts: [
                { text: '¡Qué horror! ¿Qué tengo que hacer?', why: 'El miedo es su herramienta favorita. Si te asustas, te maneja.' },
                { text: 'Voy a cortar y llamar yo al número oficial que sale en mi boleta', ok: true, why: 'Tú eliges el canal: así sabes que hablas con la empresa real.' },
                { text: '¿Cuánto cuesta arreglarlo? Le dicto mi tarjeta', why: 'Le pagas a un desconocido por un problema que probablemente no existe.' },
              ],
            },
            {
              them: '¡No corte, es urgentísimo! Solo instale “AyudaRemota Pro” y dígame el número que aparece, así lo arreglo desde aquí.',
              opts: [
                { text: 'No instalo programas que me pide un desconocido por teléfono', ok: true, why: 'Un programa de acceso remoto le da control total de tu equipo: tus claves, tu banco, todo.' },
                { text: 'Ya, lo instalo y le dicto el número', why: 'Acabas de entregarle el teclado y el mouse de tu vida digital.' },
              ],
            },
            {
              them: 'Ok, ok. Entonces solo dígame el código que le llegó por SMS y quedamos como amigos 😇',
              opts: [
                { text: 'Le digo solo la mitad, para que vea que confío', why: 'Con la mitad y algo de suerte, o insistiendo, consigue el resto.' },
                { text: 'Ya, es 739204', why: 'Ese código abría tu cuenta. Don Clic Supremo agradece.' },
                { text: 'Los códigos SMS son solo míos. Corto y aviso a mi compañía', ok: true, why: 'Tercer truco distinto, misma respuesta: nadie legítimo pide tus códigos.' },
              ],
            },
          ],
          end: 'Don Clic Supremo colgó tan fuerte que se le cayó la corona. Byte la está usando ahora.',
        },
        {
          t: 'swipe',
          q: 'Ronda relámpago con todo lo aprendido: ¿defensa o trampa?',
          labels: ['Defensa', 'Trampa'],
          items: [
            { x: 'Entrar al banco desde el Wi-Fi abierto “Mall_Gratis_100%”', bad: true, why: 'Un Wi-Fi abierto puede ser falso y espiar lo que haces. Para el banco, usa datos móviles.' },
            { x: 'SMS: “Envíos Rayo: paga $1.990 para liberar tu paquete en rayo-envios.top”', bad: true, why: 'Cobro pequeño, dominio raro y urgencia: clásico smishing.' },
            { x: 'Una frase de contraseña distinta en cada sitio, guardada en un gestor', bad: false, why: 'Si un sitio se filtra, las demás cuentas siguen a salvo.' },
            { x: 'Descargar “PeliMax_Premium_Gratis.apk” de un foro', bad: true, why: 'Apps fuera de la tienda oficial suelen traer malware de regalo.' },
            { x: 'Publicar la foto del boleto de avión con el código', bad: true, why: 'El código de reserva permite ver o cambiar tu vuelo.' },
            { x: 'Instalar la actualización que pide Ajustes del teléfono', bad: false, why: 'Las actualizaciones oficiales tapan agujeros de seguridad.' },
            { x: 'Tener tus fotos en el teléfono, en un disco externo y en la nube', bad: false, why: 'Eso es 3-2-1 en acción: 3 copias, 2 medios, 1 fuera de casa.' },
          ],
        },
        {
          t: 'pass',
          q: 'Don Clic Supremo intentará adivinar tu clave maestra con todo lo que sabe de ti. Crea una invencible.',
          checks: ['len16', 'words4', 'noCommon', 'noName', 'noYear'],
          tip: 'Una frase de 4 o más palabras al azar, larga y sin datos personales, es la clave maestra ideal para tu gestor de contraseñas.',
        },
        {
          t: 'quiz',
          q: 'Combo final: estás en el mall conectado al Wi-Fi gratis. Llega un SMS: “Banco Cóndor: compra por $899.990 aprobada. Si no fuiste tú, llama al +56 9 8765 4321”. ¿Qué haces?',
          opts: [
            {
              text: 'Llamo de inmediato a ese número y doy mis datos para anular la compra',
              why: 'El número viene del estafador. Te contesta Don Clic con voz de ejecutivo.',
            },
            {
              text: 'Respondo el SMS con “NO FUI YO” y mi RUT',
              why: 'Le confirmas que tu número está activo y le regalas tu RUT.',
            },
            {
              text: 'Ignoro el número del SMS, apago el Wi-Fi y reviso en la app oficial del banco con datos móviles',
              ok: true,
              why: 'Revisas por un canal que tú elegiste y en una conexión confiable. Si hay algo raro, llamas al número de tu tarjeta.',
            },
            {
              text: 'Saco captura y la publico pidiendo ayuda, con mi número de tarjeta visible',
              why: 'Ahora además de Don Clic, la Chismosa Digital tiene tu tarjeta. Combo perdedor.',
            },
          ],
        },
      ],
      lesson:
        'Tu escudo completo: claves largas y únicas, 2FA, desconfiar de mensajes urgentes, confirmar por canales oficiales, actualizar, respaldar y publicar con cuidado. Don Clic puede volver, pero tú ya sabes qué hacer.',
    },
  ],
  glossary: [
    { term: 'Cifrado', def: 'Revolver un mensaje para que solo quien tiene la llave pueda leerlo. Para el resto, es sopa de letras sin fideos.' },
    { term: 'Cifrado de extremo a extremo', def: 'Solo quien envía y quien recibe pueden leer el mensaje; ni la empresa de la app tiene la llave.' },
    { term: 'Hash', def: 'Huella digital de un archivo o una clave. Sirve para comprobar que algo es igual, pero no se puede “des-hashear”.' },
    { term: 'Verificación en dos pasos (2FA)', def: 'Pedir dos pruebas para entrar: algo que sabes y algo que tienes. Como portero y perro guardián a la vez.' },
    { term: 'Respaldo 3-2-1', def: '3 copias, en 2 tipos de almacenamiento, 1 fuera de casa. La receta contra el drama de perderlo todo.' },
    { term: 'Mínimo privilegio', def: 'Dar a cada persona o app solo el acceso que necesita. Al que viene a regar las plantas no le pasas la clave del banco.' },
  ],
};

export default w;

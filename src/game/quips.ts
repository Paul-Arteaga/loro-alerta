// Lo que dice Byte. Se elige uno al azar.
export const QUIPS = {
  right: [
    '¡Exacto! Mi desconfianza está orgullosa de ti.',
    '¡Bien! Un hacker menos en mi lista de enemigos.',
    'Correcto. Me dan ganas de celebrar con una galleta.',
    '¡Eso! Desconfiar es mi deporte y tú vas al mundial.',
    '¡Pillado! Ni el estafador lo vio venir.',
    'Respuesta digna de un loro detective.',
    '¡Sí señor! Ese clic no lo diste. Aplausos con alas.',
    'Perfecto. Estoy tan feliz que casi confío en alguien. Casi.',
    '¡Bravo! Tu sentido arácnido... digo, lórico, funciona.',
    'Correcto. Anoto: humano inteligente detectado.',
  ],
  wrong: [
    '¡Auch! Eso le alegró el día a un estafador.',
    'Uy. Hasta mi reflejo hizo cara de preocupación.',
    'Casi... no. Respira, lee de nuevo, desconfía más.',
    '¡Graaak! Alerta roja en mi plumaje.',
    'No pasa nada, para eso practicamos aquí y no en tu banco.',
    'Mmm, Don Clic estaría aplaudiendo eso.',
    'Error. Pero aprender de esto vale más que una galleta.',
    'Ese fue un clic peligroso. Te perdono porque eres tú.',
  ],
  perfect: [
    '¡Sin errores! Voy a enmarcar esta partida.',
    '¡Perfecto! Los hackers ya están cambiando de oficio.',
    '¡Tres estrellas! Mi desconfianza llora de emoción.',
  ],
  fail: [
    'Nos quedamos sin corazones. Los estafadores celebran... por ahora.',
    'Perdimos esta ronda, pero yo no me rindo. Ni tú.',
    'Se acabaron los corazones. Revancha, ¿o no?',
  ],
};
export const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

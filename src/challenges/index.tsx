import React from 'react';
import { Challenge } from '../game/types';
import ChatView from './Chat';
import CipherView from './Cipher';
import { CProps } from './common';
import MatchView from './Match';
import OrderView from './Order';
import PassView from './Pass';
import QuizView from './Quiz';
import SortView from './Sort';
import SpotView from './Spot';
import SwipeView from './Swipe';

export const TYPE_LABEL: Record<Challenge['t'], string> = {
  quiz: '🤔 Elige bien', spot: '🔎 Encuentra las señales', swipe: '⚡ ¿Seguro o trampa?', order: '🧩 Ordena los pasos',
  sort: '🗂️ Clasifica', match: '🔗 Une las parejas', pass: '🔐 Laboratorio de claves', cipher: '🕵️ Descifra el mensaje', chat: '💬 Chat con un estafador',
};

export default function ChallengeView(p: CProps<Challenge>) {
  const c = p.c;
  switch (c.t) {
    case 'quiz': return <QuizView {...p} c={c} />;
    case 'spot': return <SpotView {...p} c={c} />;
    case 'swipe': return <SwipeView {...p} c={c} />;
    case 'order': return <OrderView {...p} c={c} />;
    case 'sort': return <SortView {...p} c={c} />;
    case 'match': return <MatchView {...p} c={c} />;
    case 'pass': return <PassView {...p} c={c} />;
    case 'cipher': return <CipherView {...p} c={c} />;
    case 'chat': return <ChatView {...p} c={c} />;
  }
}

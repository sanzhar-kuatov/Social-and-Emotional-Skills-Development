import { img } from '../assets';
import type { ModuleDef } from '../types';
import { findQuestions, type Entry } from './helpers';

const tools: Entry[] = [
  { id: 'ertokym', label: 'Ертоқым', img: img('tools/ertokym'), acc: 'Ертоқымды', note: 'Атқа салатын ер.' },
  { id: 'uzengi', label: 'Үзеңгі', img: img('tools/uzengi'), acc: 'Үзеңгіні', note: 'Атқа мінгенде аяқ салатын темір.' },
  { id: 'taga', label: 'Таға', img: img('tools/taga'), acc: 'Тағаны', note: 'Аттың тұяғына қағылатын темір.' },
  { id: 'kamshy', label: 'Қамшы', img: img('tools/kamshy'), acc: 'Қамшыны', note: 'Былғарыдан өрілген, атты айдайтын құрал.' },
  { id: 'beldeu', label: 'Белбеу', img: img('tools/beldeu'), acc: 'Белбеуді', note: 'Белге байлайтын әшекейлі белдік.' },
  { id: 'torsyk', label: 'Торсық', img: img('tools/torsyk'), acc: 'Торсықты', note: 'Қымыз құятын былғары ыдыс.' },
  { id: 'kubi', label: 'Күбі', img: img('tools/kubi'), acc: 'Күбіні', note: 'Май шайқайтын ағаш ыдыс.' },
  { id: 'urshyk', label: 'Ұршық', img: img('tools/urshyk'), acc: 'Ұршықты', note: 'Жүн иіретін құрал.' },
];

export const toolsModule: ModuleDef = {
  id: 'tools',
  number: 7,
  title: 'Көне жабдықтар',
  english: 'Traditional Kazakh Objects',
  objective:
    'Қазақ халқының көне тұрмыстық заттарымен (ертоқым, үзеңгі, таға, қамшы, белбеу, торсық, күбі, ұршық) таныстыру; сөздік қорды байыту, салт-дәстүрге құрмет тәрбиелеу.',
  source: 'PDF 14–15 беттер',
  cover: img('tools/torsyk'),
  theme: 'tools',
  color: '#8E6BF0',
  activities: [
    {
      kind: 'board',
      id: 'silhouettes',
      title: 'Көлеңкесін тап',
      instruction: 'Әр затты өз көлеңкесіне апарып қой.',
      layout: 'grid',
      columns: 4,
      targetStyle: 'silhouette',
      targets: tools.map((t) => ({ id: t.id, label: t.label, img: t.img, caption: t.note })),
      pieces: tools.map((t) => ({ id: t.id, label: t.label, img: t.img, target: t.id })),
      traySize: 5,
    },
    {
      kind: 'quiz',
      id: 'find',
      title: 'Затты таны',
      instruction: 'Айтылған затты тауып, басып көрсет.',
      optionStyle: 'image',
      optionsCount: 3,
      questions: findQuestions(tools, (e) => `${e.acc} тап`),
    },
  ],
};

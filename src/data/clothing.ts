import { img } from '../assets';
import type { ModuleDef } from '../types';
import { findQuestions, type Entry } from './helpers';

const clothes: Entry[] = [
  { id: 'koilek', label: 'Көйлек', img: img('clothing/koilek'), acc: 'Көйлекті', note: 'Қыздар киетін ұзын, әшекейлі көйлек.' },
  { id: 'kamzol', label: 'Камзол', img: img('clothing/kamzol'), acc: 'Камзолды', note: 'Көйлектің сыртынан киетін жеңсіз киім.' },
  { id: 'borik', label: 'Бөрік', img: img('clothing/borik'), acc: 'Бөрікті', note: 'Аң терісімен көмкерілген жылы бас киім.' },
  { id: 'kimeshek', label: 'Кимешек', img: img('clothing/kimeshek'), acc: 'Кимешекті', note: 'Әжелер киетін әйелдер бас киімі.' },
  { id: 'etik', label: 'Етік', img: img('clothing/etik'), acc: 'Етікті', note: 'Былғарыдан тігілген аяқ киім.' },
  { id: 'shapan', label: 'Шапан', img: img('clothing/shapan'), acc: 'Шапанды', note: 'Ұзын, кең сырт киім. Құрметті қонаққа шапан жабады.' },
];

export const clothingModule: ModuleDef = {
  id: 'clothing',
  number: 6,
  title: 'Ұлттық киімдер',
  english: 'Traditional Kazakh Clothing',
  objective:
    'Қазақтың ұлттық киімдерін (көйлек, камзол, шапан, бөрік, кимешек, етік) танып, атауға үйрету; ұлттық мәдениетке қызығушылық пен құрметті тәрбиелеу.',
  source: 'PDF 10, 13 беттер',
  cover: img('clothing/shapan'),
  theme: 'clothing',
  color: '#2FA6A0',
  activities: [
    {
      kind: 'board',
      id: 'silhouettes',
      title: 'Киімнің көлеңкесі',
      instruction: 'Ұлттық киімдерді өз көлеңкесіне апарып қой.',
      layout: 'grid',
      columns: 3,
      targetStyle: 'silhouette',
      targets: clothes.map((c) => ({ id: c.id, label: c.label, img: c.img, caption: c.note })),
      pieces: clothes.map((c) => ({ id: c.id, label: c.label, img: c.img, target: c.id })),
      traySize: 6,
    },
    {
      kind: 'quiz',
      id: 'find',
      title: 'Киімді таны',
      instruction: 'Айтылған киімді тауып, басып көрсет.',
      optionStyle: 'image',
      optionsCount: 3,
      questions: findQuestions(clothes, (e) => `${e.acc} тап`),
    },
  ],
};

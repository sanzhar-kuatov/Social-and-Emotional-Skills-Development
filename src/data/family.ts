import { img } from '../assets';
import { teenSvg } from '../art/people';
import type { ModuleDef } from '../types';
import { nameQuestions, type Entry } from './helpers';

const members: Entry[] = [
  { id: 'ata', label: 'Ата', img: img('family/ata'), note: 'Атамыз — әулетіміздің ақылшысы. Атаңның әңгімесін тыңда.' },
  { id: 'aje', label: 'Әже', img: img('family/aje'), note: 'Әжеміз мейірімді, ертегі айтады. Әжеңе көмектес.' },
  { id: 'ake', label: 'Әке', img: img('family/ake'), note: 'Әкеміз — отбасының тірегі. Әкеңе көмекші бол.' },
  { id: 'ana', label: 'Ана', img: img('family/ana'), note: 'Анамыз бізді аялайды. Анаңа «рахмет» айт.' },
  { id: 'aga', label: 'Аға', img: teenSvg(false), note: 'Ағамыз бізге қамқор болады, үйретеді.' },
  { id: 'apke', label: 'Әпке', img: teenSvg(true), note: 'Әпкеміз бізге көмектеседі. Оны сыйлаймыз.' },
  { id: 'ini', label: 'Іні', img: img('family/ini'), note: 'Інімізге қамқор боламыз, бірге ойнаймыз.' },
  { id: 'karyndas', label: 'Қарындас', img: img('family/karyndas'), note: 'Қарындасымызды (сіңлімізді) қорғаймыз, ойыншықпен бөлісеміз.' },
];

export const familyModule: ModuleDef = {
  id: 'family',
  number: 4,
  title: 'Менің отбасым',
  english: 'My Family',
  objective:
    'Отбасы мүшелерін (ата, әже, әке, ана, аға, әпке, іні, қарындас/сіңлі) атауға, туыстық қатынастарды түсінуге үйрету; үлкенді сыйлау, кішіге қамқор болу сезімін тәрбиелеу.',
  source: 'PDF 9–10 беттер',
  cover: img('bg/yurt'),
  theme: 'family',
  color: '#F46A9A',
  tips: [
    'Үлкенді сыйла, кішіні қорға!',
    'Отбасың — сенің шаңырағың.',
    'Әжең мен атаңа сәлем бер, көмектес.',
    'Бауырларыңмен ойыншықтарыңды бөліс.',
  ],
  activities: [
    {
      kind: 'board',
      id: 'yurt',
      title: 'Шаңырақ астында',
      instruction: 'Отбасы мүшелерін киіз үйдің айналасындағы өз орнына қой.',
      layout: 'ring',
      targetStyle: 'label',
      center: { img: img('bg/yurt') },
      trayPosition: 'right',
      traySize: 4,
      targets: members.map((m) => ({
        id: m.id,
        label: m.label,
        caption: m.id === 'karyndas' ? 'сіңлі' : undefined,
      })),
      pieces: members.map((m) => ({ id: m.id, label: m.label, img: m.img, target: m.id })),
    },
    {
      kind: 'quiz',
      id: 'who',
      title: 'Бұл кім?',
      instruction: 'Суретке қара. Бұл отбасының қай мүшесі?',
      optionStyle: 'text',
      optionsCount: 3,
      questions: nameQuestions(members, 'Бұл кім?'),
    },
  ],
};

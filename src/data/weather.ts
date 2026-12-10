import { img } from '../assets';
import { cloudySvg } from '../art/misc';
import type { ModuleDef } from '../types';
import { findQuestions, type Entry } from './helpers';

const phenomena: Entry[] = [
  { id: 'ystyk', label: 'Ыстық', img: img('weather/ystyk'), note: 'Күн қатты қыздырады. Бас киім киіп, су ішеміз.' },
  { id: 'zhyly', label: 'Жылы', img: img('weather/zhyly'), note: 'Күн шығып, ауа жылы. Серуенге шығуға болады.' },
  { id: 'bulytty', label: 'Бұлтты', img: cloudySvg, note: 'Аспанды бұлт басып, күн көрінбейді.' },
  { id: 'zhanbyr', label: 'Жаңбыр', img: img('weather/zhanbyr'), note: 'Жаңбыр жауғанда қолшатыр аламыз.' },
  { id: 'naizagai', label: 'Найзағай', img: img('weather/naizagai'), note: 'Найзағай жарқылдағанда үйде боламыз.' },
  { id: 'kempirkosak', label: 'Кемпірқосақ', img: img('weather/kempirkosak'), note: 'Жаңбырдан кейін күн шыққанда кемпірқосақ пайда болады.' },
  { id: 'kar', label: 'Қар', img: img('weather/kar'), note: 'Қыста қар жауады. Жылы киінеміз.' },
  { id: 'kuiyn', label: 'Құйын', img: img('weather/kuiyn'), note: 'Құйын — қатты соққан жел мен дауыл.' },
];

export const weatherModule: ModuleDef = {
  id: 'weather',
  number: 8,
  title: 'Табиғат құбылыстары',
  english: 'Natural Phenomena',
  objective:
    'Ауа райы мен табиғат құбылыстарын (ыстық, жылы, бұлтты, жаңбыр, найзағай, кемпірқосақ, қар, құйын) танып, атауға үйрету; бақылау және сөйлеу қабілетін дамыту.',
  source: 'PDF 15–16 беттер',
  cover: img('weather/kempirkosak'),
  theme: 'weather',
  color: '#4AA8F0',
  activities: [
    {
      kind: 'board',
      id: 'words',
      title: 'Суретті сөзбен сәйкестендір',
      instruction: 'Әр суретті өз атауының үстіне апарып қой.',
      layout: 'grid',
      columns: 4,
      targetStyle: 'label',
      targets: phenomena.map((p) => ({ id: p.id, label: p.label })),
      pieces: phenomena.map((p) => ({ id: p.id, label: p.label, img: p.img, target: p.id })),
      traySize: 5,
    },
    {
      kind: 'quiz',
      id: 'find',
      title: 'Ауа райын таны',
      instruction: 'Айтылған құбылысты бейнелейтін суретті тап.',
      optionStyle: 'image',
      optionsCount: 3,
      questions: findQuestions(phenomena, (e) => `Қай сурет — «${e.label}»?`),
    },
  ],
};

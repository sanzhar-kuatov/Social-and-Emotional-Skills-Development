import { img } from '../assets';
import { mercurySvg } from '../art/misc';
import type { ModuleDef } from '../types';
import { findQuestions, type Entry } from './helpers';

/** In order from the Sun. */
const bodies: Entry[] = [
  { id: 'sun', label: 'Күн', img: img('planets/sun'), acc: 'Күнді', note: 'Күн — жұлдыз. Ол бізге жарық пен жылу береді.' },
  { id: 'mercury', label: 'Меркурий', img: mercurySvg, acc: 'Меркурийді', note: 'Меркурий — Күнге ең жақын, ең кішкентай ғаламшар.' },
  { id: 'venus', label: 'Шолпан', img: img('planets/venus'), acc: 'Шолпанды', note: 'Шолпан — ең ыстық ғаламшар. Оны таңертең аспаннан көруге болады.' },
  { id: 'earth', label: 'Жер', img: img('planets/earth'), acc: 'Жерді', note: 'Жер — біздің ортақ үйіміз. Мұнда су, ауа және тіршілік бар.' },
  { id: 'mars', label: 'Марс', img: img('planets/mars'), acc: 'Марсты', note: 'Марсты «Қызыл ғаламшар» деп атайды.' },
  { id: 'jupiter', label: 'Юпитер', img: img('planets/jupiter'), acc: 'Юпитерді', note: 'Юпитер — ең үлкен ғаламшар.' },
  { id: 'saturn', label: 'Сатурн', img: img('planets/saturn'), acc: 'Сатурнды', note: 'Сатурнның әдемі сақиналары бар.' },
  { id: 'uranus', label: 'Уран', img: img('planets/uranus'), acc: 'Уранды', note: 'Уран — салқын, көгілдір ғаламшар. Ол жантайып айналады.' },
  { id: 'neptune', label: 'Нептун', img: img('planets/neptune'), acc: 'Нептунды', note: 'Нептун — Күннен ең алыс, көк түсті ғаламшар.' },
];

export const planetsModule: ModuleDef = {
  id: 'planets',
  number: 5,
  title: 'Ғаламшар әлемі',
  english: 'World of Planets',
  objective:
    'Күн жүйесі туралы алғашқы түсінік беру: ғаламшарларды атауға және Күннен бастап ретімен орналастыруға үйрету; танымдық қызығушылықты дамыту.',
  source: 'PDF 11–12 беттер',
  cover: img('planets/saturn'),
  theme: 'space',
  color: '#5D3FBF',
  activities: [
    {
      kind: 'quiz',
      id: 'find',
      title: 'Ғаламшарды тап',
      instruction: 'Айтылған ғаламшарды тауып, басып көрсет.',
      optionStyle: 'image',
      optionsCount: 3,
      questions: findQuestions(bodies, (e) => `${e.acc} тап`),
    },
    {
      kind: 'board',
      id: 'order',
      title: 'Ретімен орналастыр',
      instruction: 'Күннен бастап ғаламшарларды ретімен орналастыр.',
      layout: 'row',
      targetStyle: 'slot',
      fixedTargets: true,
      traySize: 5,
      showPieceLabels: true,
      targets: bodies.map((b, i) => ({ id: b.id, label: b.label, caption: String(i + 1) })),
      pieces: bodies.map((b) => ({ id: b.id, label: b.label, img: b.img, target: b.id })),
    },
  ],
};

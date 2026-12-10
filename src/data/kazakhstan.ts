import { img } from '../assets';
import type { ModuleDef } from '../types';
import { findQuestions, type Entry } from './helpers';

const symbols: Entry[] = [
  { id: 'map', label: 'Қазақстан картасы', img: img('kazakhstan/map'), acc: 'Қазақстан картасын',
    note: 'Бұл — біздің Отанымыз Қазақстанның картасы.' },
  { id: 'emblem', label: 'Елтаңба', img: img('kazakhstan/emblem'), acc: 'Елтаңбаны',
    note: 'Елтаңбада шаңырақ пен қанатты пырақтар бейнеленген.' },
  { id: 'flag', label: 'Мемлекеттік Ту', img: img('kazakhstan/flag'), acc: 'Мемлекеттік Туды',
    note: 'Көк ту — ашық аспанның белгісі. Ортасында күн мен қыран бейнеленген.' },
  { id: 'baiterek', label: 'Бәйтерек', img: img('kazakhstan/baiterek'), acc: 'Бәйтеректі',
    note: 'Бәйтерек — Астана қаласының белгісі.' },
  { id: 'yurt', label: 'Киіз үй', img: img('kazakhstan/yurt'), acc: 'Киіз үйді',
    note: 'Киіз үй — қазақ халқының ата-бабадан келе жатқан баспанасы.' },
  { id: 'golden_man', label: 'Алтын адам', img: img('kazakhstan/golden_man'), acc: 'Алтын адамды',
    note: 'Алтын адам — ежелгі сақ батыры. Оның мүсіні Алматыдағы Тәуелсіздік монументінде тұр.' },
];

export const kazakhstanModule: ModuleDef = {
  id: 'kazakhstan',
  number: 2,
  title: 'Менің Қазақстаным',
  english: 'My Kazakhstan',
  objective:
    'Қазақстан Республикасының мемлекеттік рәміздерін (Ту, Елтаңба) және елдің белгілі нышандарын тануға үйрету; Отанға деген сүйіспеншілікті тәрбиелеу.',
  source: 'PDF 6–7 беттер',
  cover: img('kazakhstan/flag'),
  theme: 'kazakh',
  color: '#2FA6E0',
  activities: [
    {
      kind: 'board',
      id: 'silhouettes',
      title: 'Көлеңкесін тап',
      instruction: 'Әр суретті өз көлеңкесіне апарып қой.',
      layout: 'grid',
      columns: 3,
      targetStyle: 'silhouette',
      targets: symbols.map((s) => ({ id: s.id, label: s.label, img: s.img })),
      pieces: symbols.map((s) => ({ id: s.id, label: s.label, img: s.img, target: s.id })),
      traySize: 6,
    },
    {
      kind: 'quiz',
      id: 'find',
      title: 'Рәміздерді таны',
      instruction: 'Айтылған суретті тауып, басып көрсет.',
      optionStyle: 'image',
      optionsCount: 3,
      questions: findQuestions(symbols, (e) => `${e.acc} тап`),
    },
  ],
};

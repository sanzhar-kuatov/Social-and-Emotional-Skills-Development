import { img } from '../assets';
import type { ModuleDef } from '../types';

const pairs = [
  { id: 'doctor', label: 'Дәрігер', tool: 'stethoscope', toolLabel: 'Стетоскоп' },
  { id: 'teacher', label: 'Мұғалім', tool: 'books', toolLabel: 'Кітаптар' },
  { id: 'firefighter', label: 'Өрт сөндіруші', tool: 'extinguisher', toolLabel: 'Өрт сөндіргіш' },
  { id: 'astronaut', label: 'Ғарышкер', tool: 'rocket', toolLabel: 'Зымыран' },
  { id: 'chef', label: 'Аспаз', tool: 'pot', toolLabel: 'Қазан' },
  { id: 'police', label: 'Жол полицейі', tool: 'trafficlight', toolLabel: 'Бағдаршам' },
  { id: 'tailor', label: 'Тігінші', tool: 'sewingmachine', toolLabel: 'Тігін машинасы' },
  { id: 'hairdresser', label: 'Шаштараз', tool: 'scissors', toolLabel: 'Қайшы' },
];

export const professionsModule: ModuleDef = {
  id: 'professions',
  number: 3,
  title: 'Кімге не қажет?',
  english: 'Who Needs What?',
  objective:
    'Мамандықтар және олардың еңбек құралдары туралы түсінік беру; ересектердің еңбегін құрметтеуге, логикалық байланыс орнатуға үйрету.',
  source: 'PDF 8 бет',
  cover: img('professions/doctor'),
  theme: 'professions',
  color: '#FF8F5A',
  activities: [
    {
      kind: 'board',
      id: 'wheel',
      title: 'Мамандықтар дөңгелегі',
      instruction: 'Әр мамандық иесіне керекті затты апарып бер.',
      layout: 'ring',
      targetStyle: 'card',
      center: { label: 'Кімге не қажет?' },
      trayPosition: 'right',
      traySize: 4,
      showPieceLabels: true,
      targets: pairs.map((p) => ({ id: p.id, label: p.label, img: img(`professions/${p.id}`) })),
      pieces: pairs.map((p) => ({ id: p.tool, label: p.toolLabel, img: img(`professions/${p.tool}`), target: p.id })),
    },
    {
      kind: 'quiz',
      id: 'whose',
      title: 'Бұл кімнің құралы?',
      instruction: 'Суреттегі зат кімге керек? Дұрыс мамандықты таңда.',
      optionStyle: 'imageText',
      optionsCount: 3,
      questions: pairs.map((p) => ({
        id: p.tool,
        prompt: `${p.toolLabel} кімге керек?`,
        promptImg: img(`professions/${p.tool}`),
        answer: p.id,
        note: `${p.toolLabel} — ${p.label.toLowerCase()} құралы.`,
        options: pairs.map((o) => ({ id: o.id, label: o.label, img: img(`professions/${o.id}`) })),
      })),
    },
  ],
};

import { img } from '../assets';
import type { ModuleDef } from '../types';

const living = [
  ['fox', 'Түлкі'], ['fish', 'Балық'], ['swallow', 'Қарлығаш'], ['snake', 'Жылан'],
  ['butterfly', 'Көбелек'], ['boy', 'Бала'], ['tree', 'Алма ағашы'], ['mushroom', 'Саңырауқұлақ'],
] as const;
const nonLiving = [
  ['storm', 'Найзағай'], ['sun', 'Күн'], ['mountain', 'Тау'], ['cloud', 'Бұлт'],
  ['rainbow', 'Кемпірқосақ'], ['snowflake', 'Қар ұшқыны'], ['stones', 'Тастар'], ['moon', 'Ай'],
] as const;

const all = [
  ...living.map(([id, label]) => ({ id, label, img: img(`nature/${id}`), target: 'living' })),
  ...nonLiving.map(([id, label]) => ({ id, label, img: img(`nature/${id}`), target: 'nonliving' })),
];

export const natureModule: ModuleDef = {
  id: 'nature',
  number: 1,
  title: 'Жанды және жансыз табиғат',
  english: 'Living and Non-Living Nature',
  objective:
    'Жанды және жансыз табиғат нысандарын ажыратуға, олардың белгілерін (тыныс алады, қоректенеді, өседі) атауға үйрету; бақылау қабілетін дамыту.',
  source: 'PDF 2–5 беттер',
  cover: img('bg/forest'),
  theme: 'forest',
  color: '#3FBF7F',
  activities: [
    {
      kind: 'board',
      id: 'sort',
      title: 'Табиғатты сұрыпта',
      instruction: 'Әр суретті дұрыс себетке апар: жанды ма, әлде жансыз ба?',
      layout: 'baskets',
      targetStyle: 'basket',
      targets: [
        { id: 'living', label: 'Жанды табиғат', bg: img('bg/forest'), caption: 'Тыныс алады, қоректенеді, өседі' },
        { id: 'nonliving', label: 'Жансыз табиғат', bg: img('bg/river'), caption: 'Өспейді, қоректенбейді' },
      ],
      pieces: all,
      traySize: 4,
      showPieceLabels: true,
    },
    {
      kind: 'quiz',
      id: 'quiz',
      title: 'Бұл жанды ма?',
      instruction: 'Суретке қара. Бұл жанды табиғат па, әлде жансыз табиғат па?',
      optionStyle: 'imageText',
      fixedOptions: true,
      count: 8,
      questions: all.map((p) => ({
        id: p.id,
        prompt: p.label,
        say: `${p.label}. Бұл жанды ма, әлде жансыз ба?`,
        promptImg: p.img,
        answer: p.target,
        note:
          p.target === 'living'
            ? `${p.label} — жанды табиғат. Ол тыныс алады, қоректенеді, өседі.`
            : `${p.label} — жансыз табиғат. Ол тыныс алмайды, өспейді.`,
        options: [
          { id: 'living', label: 'Жанды', img: img('bg/forest') },
          { id: 'nonliving', label: 'Жансыз', img: img('bg/river') },
        ],
      })),
    },
  ],
};

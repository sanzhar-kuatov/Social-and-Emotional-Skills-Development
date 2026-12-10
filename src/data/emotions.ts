import { faceSvg, kid, scene, type Expr } from '../art/people';
import type { ModuleDef, QuizQuestion } from '../types';

interface Emotion {
  id: string;
  label: string;
  expr: Expr;
  girl: boolean;
  acc: string;
  note: string;
  situation: { emoji: string; text: string };
}

/** Every emotion is normal; notes describe what helps, never "good" or "bad". */
const emotions: Emotion[] = [
  {
    id: 'joy', label: 'Қуаныш', expr: 'joy', girl: true, acc: 'Қуанып тұрған',
    note: 'Қуанғанда біз күлеміз. Қуанышыңды достарыңмен бөліс!',
    situation: { emoji: '🎁', text: 'Туған күніңде сыйлық алдың' },
  },
  {
    id: 'sad', label: 'Мұң', expr: 'sad', girl: false, acc: 'Мұңайып тұрған',
    note: 'Мұңаю — қалыпты сезім. Мұңайғанда жақын адамыңа айт, ол сені құшақтайды.',
    situation: { emoji: '🎈', text: 'Әуе шарың ұшып кетті' },
  },
  {
    id: 'angry', label: 'Ашу', expr: 'angry', girl: false, acc: 'Ашуланып тұрған',
    note: 'Ашулану да қалыпты. Ашуланғанда терең дем алып, онға дейін сана.',
    situation: { emoji: '🧱', text: 'Біреу сенің құрылысыңды құлатып жіберді' },
  },
  {
    id: 'fear', label: 'Қорқыныш', expr: 'fear', girl: true, acc: 'Қорқып тұрған',
    note: 'Қорқу — қалыпты сезім. Қорыққанда үлкендерге айт, олар көмектеседі.',
    situation: { emoji: '⛈️', text: 'Түнде қатты күн күркіреді' },
  },
  {
    id: 'surprise', label: 'Таңғалу', expr: 'surprise', girl: false, acc: 'Таңғалып тұрған',
    note: 'Таңғалғанда көзіміз бен аузымыз ашылады. Әлемде қызық нәрсе көп!',
    situation: { emoji: '🎩', text: 'Сиқыршы қалпақтан қоян шығарды' },
  },
  {
    id: 'calm', label: 'Сабырлылық', expr: 'calm', girl: true, acc: 'Сабырлы отырған',
    note: 'Сабырлы болғанда біз тынышпыз, жайбарақатпыз.',
    situation: { emoji: '📖', text: 'Әжең саған ертегі оқып отыр' },
  },
];

const faceOf = (e: Emotion) => faceSvg(e.expr, e.girl, e.girl ? '#3A2214' : '#4B2A1A');

// --- Social situations -----------------------------------------------------------------------
const S = {
  fell: scene(
    kid({ x: 300, y: 300, expr: 'cry', shirt: '#FF8F5A', pose: 'fallen', s: 0.85 }) +
      kid({ x: 400, y: 280, expr: 'surprise', shirt: '#4AA8F0', girl: true, s: 0.95, flip: true }),
  ),
  share: scene(
    kid({ x: 170, y: 280, expr: 'smile', shirt: '#3FBF7F', hold: 'bear', s: 0.95 }) +
      kid({ x: 360, y: 280, expr: 'smile', shirt: '#F46A9A', girl: true, pose: 'reach', flip: true, s: 0.95 }),
    '#FFF1DC', '#F6D6A8',
  ),
  crying: scene(
    kid({ x: 160, y: 290, expr: 'cry', shirt: '#8E6BF0', girl: true, pose: 'sit', s: 0.95 }) +
      kid({ x: 370, y: 280, expr: 'smile', shirt: '#FFC21A', s: 0.95, flip: true }),
  ),
  bumped: scene(
    kid({ x: 160, y: 280, expr: 'surprise', shirt: '#4AA8F0', s: 0.95, pose: 'reach' }) +
      kid({ x: 380, y: 290, expr: 'sad', shirt: '#FF8F5A', girl: true, pose: 'sit', s: 0.95, flip: true }),
    '#FFF1DC', '#F6D6A8',
  ),
  angry: scene(
    kid({ x: 170, y: 280, expr: 'angry', shirt: '#E5484D', s: 0.95 }) +
      kid({ x: 360, y: 280, expr: 'calm', shirt: '#3FBF7F', girl: true, s: 0.95, flip: true }),
  ),
};

const situations: QuizQuestion[] = [
  {
    id: 'fell',
    prompt: 'Досың жүгіріп келе жатып құлап қалды. Не істейсің?',
    promptImg: S.fell,
    answer: 'help',
    note: 'Досың құлағанда оған қол беріп, көмектесеміз. Ол саған алғыс айтады!',
    options: [
      { id: 'help', emoji: '🤝', label: 'Қол беріп, көмектесемін' },
      { id: 'pass', emoji: '🏃', label: 'Өтіп кетемін' },
      { id: 'laugh', emoji: '😆', label: 'Күлемін' },
    ],
  },
  {
    id: 'share',
    prompt: 'Досың сенің ойыншығыңмен ойнағысы келеді. Не істейсің?',
    promptImg: S.share,
    answer: 'share',
    note: 'Бөлісіп, бірге ойнасақ — екеуміз де қуанамыз.',
    options: [
      { id: 'share', emoji: '🧸', label: 'Бірге ойнаймыз, бөлісемін' },
      { id: 'keep', emoji: '🙅', label: 'Ешкімге бермеймін' },
      { id: 'hide', emoji: '🙈', label: 'Ойыншықты тығып қоямын' },
    ],
  },
  {
    id: 'crying',
    prompt: 'Досың мұңайып, жылап отыр. Не істейсің?',
    promptImg: S.crying,
    answer: 'comfort',
    note: 'Мұңайған досыңның жанына барып, жұбат. Оған жылы сөз керек.',
    options: [
      { id: 'comfort', emoji: '🤗', label: 'Жанына барып, жұбатамын' },
      { id: 'ignore', emoji: '🙉', label: 'Байқамаған боламын' },
      { id: 'shout', emoji: '📢', label: '«Жылама!» деп айқайлаймын' },
    ],
  },
  {
    id: 'bumped',
    prompt: 'Сен байқамай досыңды итеріп жібердің. Не істейсің?',
    promptImg: S.bumped,
    answer: 'sorry',
    note: 'Қателессек, «Кешір» деп кешірім сұраймыз. Бұл — батылдық!',
    options: [
      { id: 'sorry', emoji: '🙏', label: '«Кешір» деп кешірім сұраймын' },
      { id: 'silent', emoji: '🤐', label: 'Ештеңе демеймін' },
      { id: 'blame', emoji: '👉', label: '«Өзі кінәлі» деймін' },
    ],
  },
  {
    id: 'angry',
    prompt: 'Досың қатты ашуланып тұр. Не істейсің?',
    promptImg: S.angry,
    answer: 'breathe',
    note: 'Ашу — қалыпты сезім. Бірге терең дем алсақ, ашу басылады.',
    options: [
      { id: 'breathe', emoji: '🌬️', label: '«Бірге терең дем алайық» деймін' },
      { id: 'tease', emoji: '😜', label: 'Мазақтаймын' },
      { id: 'shout2', emoji: '📢', label: 'Мен де айқайлаймын' },
    ],
  },
];

export const emotionsModule: ModuleDef = {
  id: 'emotions',
  number: 9,
  title: 'Менің эмоцияларым',
  english: 'My Emotions',
  objective:
    'Негізгі эмоцияларды (қуаныш, мұң, ашу, қорқыныш, таңғалу, сабырлылық) тануға және атауға үйрету; өз сезімін түсініп, басқаларға жанашырлық танытуға, көмектесуге, бөлісуге, кешірім сұрауға баулу.',
  source: 'Қосымша модуль',
  cover: faceSvg('joy', true, '#3A2214'),
  theme: 'emotions',
  color: '#FFB020',
  tips: [
    'Барлық сезім қалыпты. Сезіміңді сөзбен айт!',
    'Досыңа көмектес — ол қуанады.',
    'Бөліскен — жақсы дос.',
  ],
  activities: [
    {
      kind: 'quiz',
      id: 'faces',
      title: 'Сезімді таны',
      instruction: 'Айтылған сезімдегі баланы тауып, басып көрсет.',
      optionStyle: 'image',
      optionsCount: 3,
      questions: emotions.map((e) => ({
        id: e.id,
        prompt: `${e.acc} баланы тап`,
        answer: e.id,
        note: `${e.label}. ${e.note}`,
        options: emotions.map((o) => ({ id: o.id, img: faceOf(o) })),
      })),
    },
    {
      kind: 'board',
      id: 'situations',
      title: 'Қандай сезім?',
      instruction: 'Бала осындайда қандай сезімде болады? Әр суретті сәйкес жағдайға апар.',
      layout: 'grid',
      columns: 3,
      targetStyle: 'scene',
      traySize: 6,
      showPieceLabels: true,
      targets: emotions.map((e) => ({ id: e.id, label: e.situation.text, emoji: e.situation.emoji, caption: e.label })),
      pieces: emotions.map((e) => ({ id: e.id, label: e.label, img: faceOf(e), target: e.id })),
    },
    {
      kind: 'quiz',
      id: 'social',
      title: 'Мен не істеймін?',
      instruction: 'Суретке қара. Досыңа қалай көмектесесің? Дұрыс жауапты таңда.',
      optionStyle: 'text',
      questions: situations,
    },
  ],
};

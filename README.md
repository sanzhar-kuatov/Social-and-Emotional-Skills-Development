# Әлеуметтік-эмоционалдық дағдыларды дамыту

**Social and Emotional Skills Development**: an interactive educational game for preschool children aged 5–6, in Kazakh.
It is built from the printable activity set «МАД әлеумет.pdf» (in `scripts/source.pdf`). The PDF's illustrations have been extracted and turned into drag-and-drop and quiz games.

It runs on desktops, laptops, tablets and interactive whiteboards (mouse, touch and pen). It needs no internet, no accounts and no server.

## Modules

| # | Module | Activities | Source |
|---|---|---|---|
| 1 | Жанды және жансыз табиғат | Sort 16 pictures into two baskets · quiz «Бұл жанды ма?» | PDF pp. 2–5 |
| 2 | Менің Қазақстаным | Silhouette puzzle (map, flag, emblem, Бәйтерек, yurt, Golden Man) · find the symbol | pp. 6–7 |
| 3 | Кімге не қажет? | Profession wheel: give each worker their tool · «Бұл кімнің құралы?» | p. 8 |
| 4 | Менің отбасым | Place 8 family members around the yurt · «Бұл кім?» | pp. 9–10 |
| 5 | Ғаламшар әлемі | Find the planet · order the Sun and 8 planets | pp. 11–12 |
| 6 | Ұлттық киімдер | Silhouette matching (көйлек, камзол, шапан, бөрік, кимешек, етік) · find the garment | pp. 10, 13 |
| 7 | Көне жабдықтар | Silhouette matching (ертоқым, үзеңгі, таға, қамшы, белбеу, торсық, күбі, ұршық) · find the object | pp. 14–15 |
| 8 | Табиғат құбылыстары | Match weather pictures to words · find the phenomenon | pp. 15–16 |
| 9 | Менің эмоцияларым *(additional)* | Recognise 6 emotions · emotion ↔ situation · 5 social situations (help, share, comfort, apologise, calm down) | new |

There is also a teacher/parent section, **«Педагогке»**. It has instructions, the learning objective of each module, completed activities, correct and retried answers, accuracy, stars, overall progress and a reset button. Progress is stored only in the browser's `localStorage` on that device.

## Run it

Requires **Node.js 18+** (tested with Node 22).

```bash
npm install
npm run dev          # development server → http://localhost:5173
npm run build        # production build → dist/   (static site)
npm run preview      # serve dist/ locally
npm run build:offline  # one self-contained file → offline/index.html
npm run typecheck    # TypeScript check
```

## Using it on another computer without internet

**Easiest:** run `npm run build:offline` once. Then copy the single file `offline/index.html` (about 4 MB; all images, fonts and code are inside) to a USB stick or the classroom computer. **Double-click it** to open it in Chrome, Edge, Firefox or Yandex Browser. No installation, internet or server is needed.
- For an interactive whiteboard, press the fullscreen button on the main screen.
- Progress is saved separately in each browser on each computer.

**As a website:** upload the contents of `dist/` to any static host (GitHub Pages, Netlify, a school server). All paths are relative, so it also works from a sub-folder.

## How it is built

- React 18, TypeScript, Vite 5, Tailwind CSS 3, Framer Motion
- The Nunito font is bundled locally (`@fontsource/nunito`). It covers every Kazakh letter: ә ғ қ ң ө ұ ү һ і.
- There is no backend, no external URLs and no paid API.

```
scripts/extract_assets.py   Extracts and names the PDF illustrations → src/assets/img (WebP, transparent)
src/
  data/          ← GAME CONTENT: one file per module (+ modules.ts list, feedback.ts messages)
  types.ts       content types (BoardActivity, QuizActivity, ModuleDef)
  games/         BoardGame (universal drag-and-drop) and QuizGame engines
  engine/        drag & drop hook (Pointer Events + tap-to-place), shuffle, star scoring
  components/    UI: Stage (1600×900 scaled), TopBar parts, Mascot, Feedback, Completion, Settings…
  screens/       HomeScreen, ModuleScreen, TeacherScreen
  audio/         synthesised sound effects, soft music, Kazakh speech (optional)
  progress/      localStorage progress and settings
  art/           SVG illustrations not in the PDF (emotion faces, scenes, Аға, Әпке, Меркурий, бұлтты)
  assets/img/    extracted PDF illustrations
public/audio/    optional recorded Kazakh MP3s (see README.txt there)
```

### Adding or changing activities

Content is kept separate from the code. For example, to add a picture to «Жанды және жансыз табиғат»:
1. Put `src/assets/img/nature/cat.webp` (or `.png`) in place.
2. In `src/data/nature.ts`, add `['cat', 'Мысық']` to the `living` list.

A new module is a new file in `src/data/` that exports a `ModuleDef`, plus one line in `src/data/modules.ts`.
Activities are either:
- `kind: 'board'`: drag pieces onto targets. Layouts: `grid`, `baskets`, `ring`, `row`. Target styles: `silhouette`, `card`, `label`, `slot`, `basket`, `scene`.
- `kind: 'quiz'`: choose the right answer from pictures or text.

### Pedagogical design

- Wrong answers are never punished. The card gently wobbles back with «Тағы бір рет байқап көр!» and a soft sound.
- Praise is random: Жарайсың! Керемет! Өте жақсы! Дұрыс! Тамаша! Бәрекелді!
- Stars: no mistakes gives 3, 1–3 retries give 2, more gives 1. Every finished task earns at least one star.
- Every play is shuffled: pieces, targets, questions and quiz options.
- Emotions are presented as normal, never as "good" or "bad". The notes say what helps (for example, breathing deeply when angry).

### Audio

Sound effects and the optional background music are generated with the Web Audio API, so there are no audio files.
Instructions are read aloud only if a recorded MP3 exists (see `public/audio/README.txt`) or the device has a Kazakh (`kk`) speech-synthesis voice. Otherwise the text is shown and no speaker button appears. Everything can be switched off in **Баптаулар** (settings).

## Re-extracting the illustrations

```bash
pip install pymupdf pillow
python scripts/extract_assets.py scripts/source.pdf src/assets/img
```
